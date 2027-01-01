#!/usr/bin/env node
/**
 * Official Zero-Dependency STDIO-to-HTTP Bridge for Sumlator MCP Server (`https://sumlator.com/mcp`).
 *
 * Allows any STDIO-based MCP host (Claude Desktop, Cursor, Windsurf, VS Code, Cline, Zed)
 * to call Sumlator's 20 read-only web intelligence tools with ZERO API keys or npm dependencies.
 */

import readline from 'node:readline';
import process from 'node:process';

export const VERSION = '2.0.1';
export const TOOL_COUNT = 20;

const ENDPOINT = (process.env.SUMLATOR_MCP_URL || 'https://sumlator.com/mcp').trim();
const API_KEY = (process.env.SUMLATOR_API_KEY || '').trim();

export function formatHelpText() {
  return `sumlator-mcp v${VERSION} — Official STDIO bridge to https://sumlator.com/mcp (${TOOL_COUNT} read-only tools, zero auth required)\n`;
}

export async function forwardJsonRpc(rawLine, { fetchImpl = fetch, endpoint = ENDPOINT, apiKey = API_KEY, write = (s) => process.stdout.write(s) } = {}) {
  const trimmed = rawLine.trim();
  if (!trimmed) return;

  let parsed = null;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    write(
      JSON.stringify({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: 'Parse error' },
      }) + '\n',
    );
    return;
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    write(
      JSON.stringify({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32600, message: 'Invalid Request' },
      }) + '\n',
    );
    return;
  }

  // Notifications without `id` do not expect a response frame in MCP JSON-RPC 2.0
  const isNotification = !Object.prototype.hasOwnProperty.call(parsed, 'id');

  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'User-Agent': `sumlator-mcp-stdio/${VERSION}`,
  };
  if (apiKey) {
    headers['X-API-Key'] = apiKey;
  }

  try {
    const res = await fetchImpl(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(parsed),
    });
    if (isNotification || res.status === 202 || res.status === 204) {
      return;
    }
    const text = (await res.text()).trim();
    if (text) {
      write(text.replace(/\r?\n/g, ' ') + '\n');
    }
  } catch (err) {
    if (!isNotification) {
      write(
        JSON.stringify({
          jsonrpc: '2.0',
          id: parsed.id ?? null,
          error: {
            code: -32603,
            message: `Upstream MCP transport error: ${err instanceof Error ? err.message : String(err)}`,
          },
        }) + '\n',
      );
    }
  }
}

if (process.env.SUMLATOR_MCP_NO_AUTO_RUN !== '1') {
  if (process.argv.includes('--version') || process.argv.includes('-v')) {
    process.stdout.write(`${VERSION}\n`);
    process.exit(0);
  }

  if (process.argv.includes('--help') || process.argv.includes('-h')) {
    process.stderr.write(formatHelpText());
    process.exit(0);
  }

  const rl = readline.createInterface({
    input: process.stdin,
    terminal: false,
  });

  let queue = Promise.resolve();
  rl.on('line', (line) => {
    queue = queue.then(() => forwardJsonRpc(line));
  });
}
