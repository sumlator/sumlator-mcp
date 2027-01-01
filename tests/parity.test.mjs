import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

process.env.SUMLATOR_MCP_NO_AUTO_RUN = '1';
const PKG_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO_ROOT = path.resolve(PKG_DIR, '..', '..');

const { TOOL_COUNT, VERSION, formatHelpText, forwardJsonRpc } = await import('../bin/sumlator-mcp.mjs');

function extractReadmeTools(readmeText) {
  const names = [];
  for (const line of readmeText.split(/\r?\n/)) {
    const m = /^\|\s*`([a-z0-9_]+)`\s*\|/.exec(line.trim());
    if (m) names.push(m[1]);
  }
  return names;
}

function extractMcpToolsFromSource(tsSource) {
  const startIdx = tsSource.indexOf('export const SUMLATOR_MCP_TOOLS');
  assert.ok(startIdx >= 0, 'SUMLATOR_MCP_TOOLS declaration not found');
  const endIdx = tsSource.indexOf('\n];', startIdx);
  assert.ok(endIdx > startIdx, 'SUMLATOR_MCP_TOOLS closing bracket not found');
  const block = tsSource.slice(startIdx, endIdx);
  const names = [];
  for (const match of block.matchAll(/^\s{4}name:\s*'([a-z0-9_]+)',/gm)) {
    names.push(match[1]);
  }
  return names;
}

test('packages/mcp-server metadata files are valid v2.0.1 and aligned', () => {
  const pkg = JSON.parse(readFileSync(path.join(PKG_DIR, 'package.json'), 'utf8'));
  const serverJson = JSON.parse(readFileSync(path.join(PKG_DIR, 'server.json'), 'utf8'));
  const glamaJson = JSON.parse(readFileSync(path.join(PKG_DIR, 'glama.json'), 'utf8'));
  const smitheryYaml = readFileSync(path.join(PKG_DIR, 'smithery.yaml'), 'utf8');

  assert.equal(pkg.version, '2.0.1');
  assert.equal(serverJson.version, '2.0.1');
  assert.equal(VERSION, '2.0.1');
  assert.equal(TOOL_COUNT, 20);
  assert.match(pkg.description, /20 zero-auth/);
  assert.match(serverJson.description, /20 zero-auth/);
  assert.match(serverJson.description, /backlinks/i);
  assert.match(serverJson.description, /CVE/i);
  assert.match(smitheryYaml, /20 read-only tools/);
  assert.ok(Array.isArray(glamaJson.maintainers) && glamaJson.maintainers.includes('sumlator-team'));
  assert.match(formatHelpText(), /20 read-only tools/);
  assert.doesNotMatch(formatHelpText(), /\b9 read-only tools\b/);
});

test('packages/mcp-server README documents all 20 tools with 100% parity to web/src/lib/mcpTools.ts', () => {
  const readme = readFileSync(path.join(PKG_DIR, 'README.md'), 'utf8');
  const readmeTools = extractReadmeTools(readme);

  assert.equal(readmeTools.length, 20, `Expected 20 tools in README, got ${readmeTools.length}`);
  assert.equal(new Set(readmeTools).size, 20, 'Duplicate tool names found in README');
  assert.match(readme, /## 20 Available Read-Only Tools/);
  assert.doesNotMatch(readme, /\b9 read-only tools\b/i);

  const mcpToolsPath = path.join(REPO_ROOT, 'web', 'src', 'lib', 'mcpTools.ts');
  if (existsSync(mcpToolsPath)) {
    const sourceTools = extractMcpToolsFromSource(readFileSync(mcpToolsPath, 'utf8'));
    assert.deepEqual(
      readmeTools,
      sourceTools,
      'README tool list must match web/src/lib/mcpTools.ts 100% (order and names)',
    );
  }
});

test('sumlator-mcp STDIO bridge forwards JSON-RPC and handles parse/network errors', async () => {
  const writes = [];
  await forwardJsonRpc('not-json', { write: (s) => writes.push(s) });
  assert.equal(JSON.parse(writes[0]).error.code, -32700);

  writes.length = 0;
  await forwardJsonRpc('null', { write: (s) => writes.push(s) });
  assert.equal(JSON.parse(writes[0]).error.code, -32600);

  writes.length = 0;
  let capturedHeaders = null;
  await forwardJsonRpc(JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }), {
    endpoint: 'http://127.0.0.1:1/mcp',
    apiKey: 'test-key',
    fetchImpl: async (_url, init) => {
      capturedHeaders = init.headers;
      return {
        status: 200,
        text: async () => JSON.stringify({ jsonrpc: '2.0', id: 1, result: { tools: [] } }),
      };
    },
    write: (s) => writes.push(s),
  });
  assert.equal(capturedHeaders['User-Agent'], 'sumlator-mcp-stdio/2.0.1');
  assert.equal(capturedHeaders['X-API-Key'], 'test-key');
  assert.equal(JSON.parse(writes[0]).id, 1);

  writes.length = 0;
  await forwardJsonRpc(JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/list' }), {
    fetchImpl: async () => {
      throw new Error('ECONNREFUSED');
    },
    write: (s) => writes.push(s),
  });
  const errPayload = JSON.parse(writes[0]);
  assert.equal(errPayload.id, 2);
  assert.equal(errPayload.error.code, -32603);
  assert.match(errPayload.error.message, /ECONNREFUSED/);
});
