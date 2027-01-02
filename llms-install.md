# Installing Sumlator MCP Server (`sumlator-mcp` v2.1.0)

This guide is designed for autonomous AI agent installers (including Cline, Claude Code, Cursor, Windsurf, and VS Code).

**Sumlator (`https://sumlator.com`)** is a 100% free, zero-auth Open Web Intelligence platform uniting 4 pillars:
1. **Multi-Source Website Rankings (`19.5M+` domains · `9` independent sources · `238` countries):** Chrome CrUX, Cloudflare Radar, Tranco, Majestic, Cisco Umbrella, Open PageRank, Common Crawl, Host.io, BuiltWith.
2. **Raw Web Stack Search Engine (`8.9M+` deep-crawled sites · `126.1M` archive & backlinks):** query `html:`, `header:`, `body:`, `path:`, `tech:`, `schema:`, `spf:`, `eol:`.
3. **Tech Stack & Infrastructure Intelligence (`9,200+` / `49K` signatures, DNS/CDN/Email/ASN/Migrations).**
4. **Security, OSINT & AI-Readiness (`SSL`, `Headers`, `SPF/DMARC`, `Web CVEs`, `/llms.txt`)** via 28 read-only MCP tools, 7 live resources, and 6 workflow prompts.

## Prerequisites
- **Zero API keys or credentials required.** No environment variables or login steps are needed.
- **Preferred transport (Streamable HTTP — zero local dependencies):** `https://sumlator.com/mcp`
- **STDIO fallback (requires Node.js 18+):** `npx -y sumlator-mcp`

## Option 1: Remote Streamable HTTP (Recommended — Instant Setup)

Add this entry to the client's MCP settings JSON (`cline_mcp_settings.json`, `mcp.json`, or `.mcp.json`):

```json
{
  "mcpServers": {
    "sumlator": {
      "url": "https://sumlator.com/mcp",
      "type": "streamableHttp",
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

*(For clients expecting `"type": "streamable-http"` or `"transport": "http"`, use `"url": "https://sumlator.com/mcp"` with no authentication headers.)*

## Option 2: Local STDIO Bridge (Node.js 18+, Zero Dependencies)

```json
{
  "mcpServers": {
    "sumlator": {
      "command": "npx",
      "args": ["-y", "sumlator-mcp"],
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

## Post-Install Verification

Call the read-only tool `domain_profile` with `{"domain": "cloudflare.com"}` or `search_domains` with `{"query": "stripe", "limit": 5}`. You should immediately receive structured JSON with multi-source rankings, detected technology stack, DNS/CDN/email providers, and HTTP/TLS security grade.
