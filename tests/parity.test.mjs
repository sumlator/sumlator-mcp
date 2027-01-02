import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

process.env.SUMLATOR_MCP_NO_AUTO_RUN = '1';
const PKG_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO_ROOT = path.resolve(PKG_DIR, '..', '..');

const {
  API_KEY_URL,
  TOOL_COUNT,
  VERSION,
  formatHelpText,
  forwardJsonRpc,
  parseRetryAfterSeconds,
  parseSseJsonRpcFrames,
} = await import('../bin/sumlator-mcp.mjs');

function extractSectionLines(readmeText, headingRegex) {
  const lines = readmeText.split(/\r?\n/);
  const out = [];
  let inSection = false;
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (/^##\s+/.test(line)) {
      if (!inSection && headingRegex.test(line)) {
        inSection = true;
        continue;
      }
      if (inSection) break;
    }
    if (inSection) out.push(line);
  }
  return out;
}

function extractReadmeTools(readmeText) {
  const names = [];
  for (const line of extractSectionLines(readmeText, /^##\s+28 Available Read-Only Tools\b/)) {
    const m = /^\|\s*`([a-z0-9_]+)`\s*\|/.exec(line);
    if (m) names.push(m[1]);
  }
  return names;
}

function extractReadmeResources(readmeText) {
  const uris = [];
  for (const line of extractSectionLines(readmeText, /^##\s+MCP Resources\b/)) {
    const m = /^\|\s*`(sumlator:\/\/[^`]+)`\s*\|/.exec(line);
    if (m) uris.push(m[1]);
  }
  return uris;
}

function extractReadmePrompts(readmeText) {
  const names = [];
  for (const line of extractSectionLines(readmeText, /^##\s+MCP Prompts\b/)) {
    const m = /^\|\s*`([a-z0-9_]+)`\s*\|/.exec(line);
    if (m) names.push(m[1]);
  }
  return names;
}

function extractSourceBlock(tsSource, constName) {
  const startIdx = tsSource.indexOf(`export const ${constName}`);
  assert.ok(startIdx >= 0, `${constName} declaration not found`);
  const endIdx = tsSource.indexOf('\n];', startIdx);
  assert.ok(endIdx > startIdx, `${constName} closing bracket not found`);
  return tsSource.slice(startIdx, endIdx);
}

function extractMcpToolsFromSource(tsSource) {
  const block = extractSourceBlock(tsSource, 'SUMLATOR_MCP_TOOLS');
  return [...block.matchAll(/^\s{4}name:\s*'([a-z0-9_]+)',/gm)].map((m) => m[1]);
}

function extractMcpResourcesFromSource(tsSource) {
  const staticBlock = extractSourceBlock(tsSource, 'SUMLATOR_MCP_RESOURCES');
  const templateBlock = extractSourceBlock(tsSource, 'SUMLATOR_MCP_RESOURCE_TEMPLATES');
  return [
    ...[...staticBlock.matchAll(/^\s{4}uri:\s*'([^']+)',/gm)].map((m) => m[1]),
    ...[...templateBlock.matchAll(/^\s{4}uriTemplate:\s*'([^']+)',/gm)].map((m) => m[1]),
  ];
}

function extractMcpPromptsFromSource(tsSource) {
  const block = extractSourceBlock(tsSource, 'SUMLATOR_MCP_PROMPTS');
  return [...block.matchAll(/^\s{4}name:\s*'([a-z0-9_]+)',/gm)].map((m) => m[1]);
}

test('packages/mcp-server metadata files are valid v2.1.1 and aligned (0 dependencies)', () => {
  const pkg = JSON.parse(readFileSync(path.join(PKG_DIR, 'package.json'), 'utf8'));
  const serverJson = JSON.parse(readFileSync(path.join(PKG_DIR, 'server.json'), 'utf8'));
  const glamaJson = JSON.parse(readFileSync(path.join(PKG_DIR, 'glama.json'), 'utf8'));
  const smitheryYaml = readFileSync(path.join(PKG_DIR, 'smithery.yaml'), 'utf8');
  const dockerfile = readFileSync(path.join(PKG_DIR, 'Dockerfile'), 'utf8');

  assert.equal(pkg.version, '2.1.1');
  assert.equal(pkg.dependencies, undefined, 'packages/mcp-server must remain zero-dependency');
  assert.equal(serverJson.version, '2.1.1');
  assert.equal(serverJson.packages?.[0]?.version, '2.1.1');
  assert.equal(VERSION, '2.1.1');
  assert.equal(TOOL_COUNT, 28);

  assert.match(pkg.description, /28 zero-auth/);
  assert.match(pkg.description, /Resources & Prompts/i);
  assert.match(serverJson.description, /28 zero-auth/);
  assert.match(serverJson.description, /Resources & Prompts/i);
  assert.match(serverJson.description, /backlinks/i);
  assert.match(serverJson.description, /CVE/i);
  assert.match(smitheryYaml, /28 read-only tools/);
  assert.match(dockerfile, /28 zero-auth/);
  assert.ok(Array.isArray(glamaJson.maintainers) && glamaJson.maintainers.includes('sumlator-team'));

  const help = formatHelpText();
  assert.match(help, /v2\.1\.1/);
  assert.match(help, /28 read-only tools, resources & prompts/);
  assert.doesNotMatch(help, /\b(9|20) read-only tools\b/);

  for (const [label, text] of [
    ['package.json', JSON.stringify(pkg)],
    ['server.json', JSON.stringify(serverJson)],
    ['smithery.yaml', smitheryYaml],
    ['Dockerfile', dockerfile],
    ['helpText', help],
  ]) {
    assert.doesNotMatch(text, /\b2\.0\.[12]\b/, `Stale version found in ${label}`);
    assert.doesNotMatch(text, /\b20 (read-only tools|zero-auth)\b/i, `Stale 20-tool count found in ${label}`);
  }
});

test('packages/mcp-server README documents all 28 tools, Resources & Prompts with 100% parity to web/src/lib/mcpTools.ts', () => {
  const readme = readFileSync(path.join(PKG_DIR, 'README.md'), 'utf8');
  const readmeTools = extractReadmeTools(readme);
  const readmeResources = extractReadmeResources(readme);
  const readmePrompts = extractReadmePrompts(readme);

  assert.equal(readmeTools.length, 28, `Expected 28 tools in README, got ${readmeTools.length}`);
  assert.equal(new Set(readmeTools).size, 28, 'Duplicate tool names found in README');
  assert.equal(readmeResources.length, 7, `Expected 7 resource URIs/templates in README, got ${readmeResources.length}`);
  assert.equal(readmePrompts.length, 6, `Expected 6 prompts in README, got ${readmePrompts.length}`);

  assert.match(readme, /## 28 Available Read-Only Tools/);
  assert.match(readme, /## MCP Resources \(`sumlator:\/\/`\)/);
  assert.match(readme, /## MCP Prompts \(6 Practitioner Workflows\)/);
  assert.doesNotMatch(readme, /\b(9|20) read-only tools\b/i);
  assert.doesNotMatch(readme, /\b20 zero-auth\b/i);

  // Required preserved badges, screenshot, portal link, and 5-second connect command
  assert.doesNotMatch(readme, /tqpqpqp|quyphap/i, 'README must not leak legacy personal handles');
  assert.match(readme, /glama\.ai\/mcp\/servers\/sumlator\/sumlator-mcp\/badges\/score\.svg/);
  assert.match(readme, /https:\/\/sumlator\.github\.io\/sumlator-mcp\//);
  assert.match(readme, /claude mcp add --transport http sumlator https:\/\/sumlator\.com\/mcp/);
  assert.match(readme, /!\[Sumlator MCP and Developer Portal\]\(docs\/screenshot-mcp\.png\)/);
  assert.match(readme, /"sumlator-mcp"/);

  const mcpToolsPath = path.join(REPO_ROOT, 'web', 'src', 'lib', 'mcpTools.ts');
  if (existsSync(mcpToolsPath)) {
    const tsSource = readFileSync(mcpToolsPath, 'utf8');
    assert.deepEqual(
      readmeTools,
      extractMcpToolsFromSource(tsSource),
      'README tool list must match web/src/lib/mcpTools.ts 100% (order and names)',
    );
    assert.deepEqual(
      readmeResources,
      extractMcpResourcesFromSource(tsSource),
      'README resources/templates must match web/src/lib/mcpTools.ts 100%',
    );
    assert.deepEqual(
      readmePrompts,
      extractMcpPromptsFromSource(tsSource),
      'README prompts must match web/src/lib/mcpTools.ts 100%',
    );
  }
});

test('sumlator-mcp STDIO bridge forwards all 3 MCP pillars and protocol methods transparently', async () => {
  const methods = [
    'initialize',
    'ping',
    'tools/list',
    'tools/call',
    'resources/list',
    'resources/templates/list',
    'resources/read',
    'prompts/list',
    'prompts/get',
    'server/discover',
    'logging/setLevel',
    'completion/complete',
  ];

  let reqIndex = 0;
  for (const method of methods) {
    const writes = [];
    let capturedHeaders = null;
    let capturedBody = null;
    const id = reqIndex; // includes id: 0 to verify falsy JSON-RPC IDs
    reqIndex += 1;

    await forwardJsonRpc(JSON.stringify({ jsonrpc: '2.0', id, method, params: {} }), {
      endpoint: 'http://127.0.0.1:1/mcp',
      apiKey: 'test-key',
      fetchImpl: async (_url, init) => {
        capturedHeaders = init.headers;
        capturedBody = JSON.parse(init.body);
        return {
          status: 200,
          headers: new Headers({ 'content-type': 'application/json' }),
          text: async () => JSON.stringify({ jsonrpc: '2.0', id, result: { ok: true, method } }),
        };
      },
      write: (s) => writes.push(s),
    });

    assert.equal(capturedHeaders['User-Agent'], 'sumlator-mcp-stdio/2.1.1');
    assert.equal(capturedHeaders.Accept, 'application/json, text/event-stream');
    assert.equal(capturedHeaders['X-API-Key'], 'test-key');
    assert.equal(capturedBody.method, method);
    assert.equal(writes.length, 1);
    const out = JSON.parse(writes[0]);
    assert.equal(out.id, id);
    assert.equal(out.result.method, method);
  }

  // Notification (no `id`) must be forwarded but write nothing to stdout
  const notifWrites = [];
  let notifSeen = false;
  await forwardJsonRpc(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }), {
    fetchImpl: async () => {
      notifSeen = true;
      return { status: 202, headers: new Headers(), text: async () => '' };
    },
    write: (s) => notifWrites.push(s),
  });
  assert.equal(notifSeen, true);
  assert.equal(notifWrites.length, 0);
});

test('sumlator-mcp decodes SSE text/event-stream responses cleanly without leaking data: prefixes', async () => {
  const sseBody = [
    ': keep-alive',
    'event: message',
    'data: {"jsonrpc":"2.0","id":10,"result":{"resources":[{"uri":"sumlator://index/metrics"}]}}',
    '',
    'event: message',
    'data: {"jsonrpc":"2.0","id":11,"result":{"prompts":[{"name":"security_audit_domain"}]}}',
    '',
    'data: [DONE]',
    '',
  ].join('\n');

  const directFrames = parseSseJsonRpcFrames(sseBody);
  assert.equal(directFrames.length, 2);

  const writes = [];
  await forwardJsonRpc(JSON.stringify({ jsonrpc: '2.0', id: 10, method: 'resources/list' }), {
    fetchImpl: async () => ({
      status: 200,
      headers: new Headers({ 'content-type': 'text/event-stream; charset=utf-8' }),
      text: async () => sseBody,
    }),
    write: (s) => writes.push(s),
  });

  assert.equal(writes.length, 2);
  assert.doesNotMatch(writes[0], /^data:/);
  assert.equal(JSON.parse(writes[0]).id, 10);
  assert.equal(JSON.parse(writes[1]).id, 11);
});

test('sumlator-mcp handles HTTP 429 (JSON & plain-text Retry-After) with JSON-RPC -32029 and API key URL', async () => {
  // Case 1: JSON 429 body with error.data.retry_after_seconds
  const writes1 = [];
  await forwardJsonRpc(JSON.stringify({ jsonrpc: '2.0', id: 42, method: 'tools/call', params: { name: 'domain_profile' } }), {
    fetchImpl: async () => ({
      status: 429,
      headers: new Headers({ 'content-type': 'application/json', 'retry-after': '15' }),
      text: async () =>
        JSON.stringify({
          jsonrpc: '2.0',
          id: null,
          error: { code: -32029, message: 'Rate limit exceeded (60 req/min).', data: { retry_after_seconds: 19 } },
        }),
    }),
    write: (s) => writes1.push(s),
  });
  const res1 = JSON.parse(writes1[0]);
  assert.equal(res1.id, 42);
  assert.equal(res1.error.code, -32029);
  assert.equal(res1.error.data.retry_after_seconds, 19);
  assert.equal(res1.error.data.api_key_url, API_KEY_URL);
  assert.match(res1.error.message, /19s/);
  assert.match(res1.error.message, /https:\/\/sumlator\.com\/developers#api-keys/);

  // Case 2: Plain-text 429 with Retry-After header only
  const writes2 = [];
  await forwardJsonRpc(JSON.stringify({ jsonrpc: '2.0', id: 'req-429', method: 'prompts/get' }), {
    fetchImpl: async () => ({
      status: 429,
      headers: new Headers({ 'content-type': 'text/plain', 'retry-after': '30' }),
      text: async () => 'Too Many Requests',
    }),
    write: (s) => writes2.push(s),
  });
  const res2 = JSON.parse(writes2[0]);
  assert.equal(res2.id, 'req-429');
  assert.equal(res2.error.code, -32029);
  assert.equal(res2.error.data.retry_after_seconds, 30);
  assert.match(res2.error.message, /30s/);
  assert.match(res2.error.message, /https:\/\/sumlator\.com\/developers#api-keys/);

  // Case 3: Notification receiving 429 writes nothing
  const writes3 = [];
  await forwardJsonRpc(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }), {
    fetchImpl: async () => ({
      status: 429,
      headers: new Headers({ 'retry-after': '10' }),
      text: async () => 'Too Many Requests',
    }),
    write: (s) => writes3.push(s),
  });
  assert.equal(writes3.length, 0);

  assert.equal(parseRetryAfterSeconds('45'), 45);
});

test('sumlator-mcp wraps 502 HTML proxy errors into JSON-RPC -32603 and handles parse/network errors', async () => {
  const writes = [];
  await forwardJsonRpc('not-json', { write: (s) => writes.push(s) });
  assert.equal(JSON.parse(writes[0]).error.code, -32700);

  writes.length = 0;
  await forwardJsonRpc('null', { write: (s) => writes.push(s) });
  assert.equal(JSON.parse(writes[0]).error.code, -32600);

  // 502 HTML proxy error must NOT leak raw HTML to STDIO stdout
  writes.length = 0;
  await forwardJsonRpc(JSON.stringify({ jsonrpc: '2.0', id: 502, method: 'tools/list' }), {
    fetchImpl: async () => ({
      status: 502,
      statusText: 'Bad Gateway',
      headers: new Headers({ 'content-type': 'text/html' }),
      text: async () => '<!doctype html><html><body><h1>502 Bad Gateway</h1></body></html>',
    }),
    write: (s) => writes.push(s),
  });
  assert.equal(writes.length, 1);
  assert.doesNotMatch(writes[0], /<html/i);
  const htmlErr = JSON.parse(writes[0]);
  assert.equal(htmlErr.id, 502);
  assert.equal(htmlErr.error.code, -32603);
  assert.equal(htmlErr.error.data.http_status, 502);
  assert.match(htmlErr.error.message, /502/);

  // Valid JSON-RPC 400 error from upstream is forwarded intact
  writes.length = 0;
  await forwardJsonRpc(JSON.stringify({ jsonrpc: '2.0', id: 400, method: 'unknown/method' }), {
    fetchImpl: async () => ({
      status: 400,
      headers: new Headers({ 'content-type': 'application/json' }),
      text: async () => JSON.stringify({ jsonrpc: '2.0', id: 400, error: { code: -32601, message: 'Method not found' } }),
    }),
    write: (s) => writes.push(s),
  });
  const rpc400 = JSON.parse(writes[0]);
  assert.equal(rpc400.id, 400);
  assert.equal(rpc400.error.code, -32601);

  // Network transport error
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
