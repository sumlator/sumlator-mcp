#!/usr/bin/env node
/**
 * Official Zero-Dependency STDIO-to-HTTP Bridge for Sumlator MCP Server (`https://sumlator.com/mcp`).
 *
 * Allows any STDIO-based MCP host (Claude Desktop, Cursor, Windsurf, VS Code, Cline, Zed)
 * to call Sumlator's 28 read-only web intelligence tools, MCP Resources, and Prompts
 * (MCP 2025-03-26) with ZERO API keys or npm dependencies.
 */

import readline from 'node:readline';
import process from 'node:process';

export const VERSION = '2.1.1';
export const TOOL_COUNT = 28;
export const API_KEY_URL = 'https://sumlator.com/developers#api-keys';

const ENDPOINT = (process.env.SUMLATOR_MCP_URL || 'https://sumlator.com/mcp').trim();
const API_KEY = (process.env.SUMLATOR_API_KEY || '').trim();

export function formatHelpText() {
  return `sumlator-mcp v${VERSION} — Official STDIO bridge to https://sumlator.com/mcp (${TOOL_COUNT} read-only tools, resources & prompts, zero auth required)\n`;
}

function getHeader(headers, name) {
  if (!headers) return null;
  if (typeof headers.get === 'function') {
    return headers.get(name);
  }
  const lower = name.toLowerCase();
  for (const [k, v] of Object.entries(headers)) {
    if (k.toLowerCase() === lower) return String(v);
  }
  return null;
}

export function parseRetryAfterSeconds(headerValue, bodyObj = null) {
  const candidates = [
    bodyObj?.error?.data?.retry_after_seconds,
    bodyObj?.retry_after_seconds,
    bodyObj?.retryAfter,
  ];
  for (const val of candidates) {
    if (typeof val === 'number' && Number.isFinite(val) && val >= 0) {
      return Math.ceil(val);
    }
    if (typeof val === 'string' && /^\d+(\.\d+)?$/.test(val.trim())) {
      return Math.ceil(Number(val.trim()));
    }
  }
  if (typeof headerValue === 'string' && headerValue.trim()) {
    const trimmed = headerValue.trim();
    if (/^\d+(\.\d+)?$/.test(trimmed)) {
      return Math.ceil(Number(trimmed));
    }
    const parsedDate = Date.parse(trimmed);
    if (!Number.isNaN(parsedDate)) {
      return Math.max(0, Math.ceil((parsedDate - Date.now()) / 1000));
    }
  }
  return null;
}

export function parseSseJsonRpcFrames(sseText) {
  const frames = [];
  const blocks = sseText.split(/\r?\n\r?\n/);
  for (const block of blocks) {
    const dataLines = [];
    for (const rawLine of block.split(/\r?\n/)) {
      if (rawLine.startsWith('data:')) {
        const payload = rawLine.slice(5).replace(/^ /, '');
        dataLines.push(payload);
      }
    }
    if (dataLines.length === 0) continue;

    const joined = dataLines.join('\n').trim();
    if (!joined || joined === '[DONE]') continue;

    try {
      const obj = JSON.parse(joined);
      if (obj && typeof obj === 'object') {
        frames.push(JSON.stringify(obj));
        continue;
      }
    } catch {
      // Fallback: handle streams that emit multiple `data: {...}` lines without blank-line separators
      for (const line of dataLines) {
        const t = line.trim();
        if (!t || t === '[DONE]') continue;
        try {
          const obj = JSON.parse(t);
          if (obj && typeof obj === 'object') {
            frames.push(JSON.stringify(obj));
          }
        } catch {
          // Ignore non-JSON SSE keep-alive/event payloads
        }
      }
    }
  }
  return frames;
}

function buildRateLimitRpcError(id, retryAfterSeconds, upstreamMessage) {
  const baseMsg = (upstreamMessage && String(upstreamMessage).trim()) || 'Rate limit exceeded';
  const parts = [baseMsg];
  if (retryAfterSeconds !== null && !/retry after/i.test(baseMsg)) {
    parts.push(`(retry after ${retryAfterSeconds}s)`);
  }
  let message = parts.join(' ');
  if (!message.includes(API_KEY_URL)) {
    message += `. Get a free API key at ${API_KEY_URL} (set SUMLATOR_API_KEY) for higher limits.`;
  }
  const data = {
    http_status: 429,
    api_key_url: API_KEY_URL,
  };
  if (retryAfterSeconds !== null) {
    data.retry_after_seconds = retryAfterSeconds;
  }
  return {
    jsonrpc: '2.0',
    id: id ?? null,
    error: {
      code: -32029,
      message,
      data,
    },
  };
}

export async function forwardJsonRpc(
  rawLine,
  { fetchImpl = fetch, endpoint = ENDPOINT, apiKey = API_KEY, write = (s) => process.stdout.write(s) } = {},
) {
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
  const reqId = isNotification ? null : (parsed.id ?? null);

  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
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

    const contentType = (getHeader(res.headers, 'content-type') || '').toLowerCase();
    const text = (await res.text()).trim();

    if (res.status === 429) {
      let bodyObj = null;
      if (text) {
        try {
          bodyObj = JSON.parse(text);
        } catch {
          bodyObj = null;
        }
      }
      const retryAfterSeconds = parseRetryAfterSeconds(getHeader(res.headers, 'retry-after'), bodyObj);
      const upstreamMsg = bodyObj?.error?.message || bodyObj?.message || null;
      write(JSON.stringify(buildRateLimitRpcError(reqId, retryAfterSeconds, upstreamMsg)) + '\n');
      return;
    }

    if (res.status >= 400) {
      if (text) {
        try {
          const obj = JSON.parse(text);
          if (obj && typeof obj === 'object' && obj.jsonrpc === '2.0' && ('error' in obj || 'result' in obj)) {
            write(JSON.stringify(obj) + '\n');
            return;
          }
        } catch {
          // Non-JSON upstream error (e.g. HTML 502/503 proxy page) -> wrap safely below
        }
      }
      write(
        JSON.stringify({
          jsonrpc: '2.0',
          id: reqId,
          error: {
            code: -32603,
            message: `Upstream MCP HTTP ${res.status}${res.statusText ? ` ${res.statusText}` : ''} error`,
            data: { http_status: res.status },
          },
        }) + '\n',
      );
      return;
    }

    if (!text) return;

    if (contentType.includes('text/event-stream')) {
      const frames = parseSseJsonRpcFrames(text);
      for (const frame of frames) {
        write(frame + '\n');
      }
      return;
    }

    write(text.replace(/\r?\n/g, ' ') + '\n');
  } catch (err) {
    if (!isNotification) {
      write(
        JSON.stringify({
          jsonrpc: '2.0',
          id: reqId,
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
