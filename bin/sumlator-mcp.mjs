#!/usr/bin/env node
/**
 * Official Zero-Dependency STDIO-to-HTTP Bridge for Sumlator MCP Server (`https://sumlator.com/mcp`).
 *
 * Allows any STDIO-based MCP host (Claude Desktop, Cursor, Windsurf, VS Code, Cline, Zed)
 * to call Sumlator's 20 read-only web intelligence tools with ZERO API keys or npm dependencies.
 */

import readline from 'node:readline';
import process from 'node:process';

const ENDPOINT = (process.env.SUMLATOR_MCP_URL || 'https://sumlator.com/mcp').trim();
const API_KEY = (process.env.SUMLATOR_API_KEY || '').trim();

if (process.argv.includes('--help') || process.argv.includes('-h')) {
  process.stderr.write(
    'sumlator-mcp — Official STDIO bridge to https://sumlator.com/mcp (20 read-only tools, zero auth required)\n',
  );
  process.exit(0);
}

const rl = readline.createInterface({
  input: process.stdin,
  terminal: false,
});

async function forwardJsonRpc(rawLine) {
  const trimmed = rawLine.trim();
  if (!trimmed) return;

  let parsed = null;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    process.stdout.write(
      JSON.stringify({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: 'Parse error' },
      }) + '\n',
    );
    return;
  }

  // Notifications without `id` do not expect a response frame in MCP JSON-RPC 2.0
  const isNotification = !Object.prototype.hasOwnProperty.call(parsed, 'id');

  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'User-Agent': 'sumlator-mcp-stdio/1.6.0',
  };
  if (API_KEY) {
    headers['X-API-Key'] = API_KEY;
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers,
      body: JSON.stringify(parsed),
    });
    if (isNotification || res.status === 202 || res.status === 204) {
      return;
    }
    const text = (await res.text()).trim();
    if (text) {
      process.stdout.write(text.replace(/\r?\n/g, ' ') + '\n');
    }
  } catch (err) {
    if (!isNotification) {
      process.stdout.write(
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

let queue = Promise.resolve();
rl.on('line', (line) => {
  queue = queue.then(() => forwardJsonRpc(line));
});
