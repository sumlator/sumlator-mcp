# Sumlator Official MCP Server (`sumlator-mcp`)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-tqpqpqp-sumlator-mcp-bcd4791d/badge.svg)](https://www.tensorblock.co/mcp/servers/github-tqpqpqp-sumlator-mcp-bcd4791d)

**Live Interactive Docs & 1-Click Client Configs:** https://tqpqpqp.github.io/sumlator-mcp/

**6-Client Copy-Paste Setup Pack (Claude Code CLI, Claude Desktop, Cursor, Windsurf, VS Code Copilot, Gemini CLI):** [`sumlator-mcp-client-configs.md` (Gist)](https://gist.github.com/tqpqpqp/4b8884ecb35ace6c0479d9505ac42635) · Quick remote connect: `claude mcp add --transport http sumlator https://sumlator.com/mcp` (`https://sumlator.com/mcp`)

Connect **Claude Code, Claude Desktop, Cursor, Windsurf, VS Code Copilot, or Gemini** directly to [Sumlator](https://sumlator.com) — the **100% Free & Open Raw Web Stack Search & Domain Intelligence Engine**.

- **Zero API Key Required** (9 read-only tools work immediately out of the box)
- **Raw HTML, Script & HTTP Header Search** across **2.5M+ ZSTD-archived websites** (`html:"js.stripe.com"`, `header:"content-security-policy"`, `body:"cloud hosting"`, `path:/pricing`, `tech:cloudflare`, `kw:analytics`, `spf:sendgrid`, `eol:php`) plus **126.1M** domain archive (`scope=archive`)
- **17.6M+ Multi-Source Global Rankings** (Chrome UX Report across 238 countries, Tranco, Majestic, Cisco Umbrella, Open PageRank) and **2.79M+ queued / 841K+ live-resolved DNS/TXT signals**
- **7,131+ Technology Fingerprints** with exact HTML/header detection proof and **Zero Dependencies** (Streamable HTTP `https://sumlator.com/mcp` OR local Node 18+ STDIO bridge)

---

## Quick Connect (10 Seconds)

### Option A — Streamable HTTP (Claude Code, Cursor, Windsurf, Gemini)

**Claude Code CLI:**
```bash
claude mcp add --transport http sumlator https://sumlator.com/mcp
```

**`mcp.json` (Cursor / Windsurf / VS Code):**
```json
{
  "mcpServers": {
    "sumlator": {
      "type": "streamable-http",
      "url": "https://sumlator.com/mcp"
    }
  }
}
```

### Option B — STDIO Bridge (Claude Desktop / Any STDIO Host)

Requires **Node.js 18+** (zero npm packages installed on top of this lightweight bridge):

```json
{
  "mcpServers": {
    "sumlator": {
      "command": "npx",
      "args": ["-y", "github:tqpqpqp/sumlator-mcp"]
    }
  }
}
```

---

## 9 Available Read-Only Tools

| Tool | Description | Example Arguments |
|---|---|---|
| `explore_domains` | Raw web stack search (`html:`, `header:`, `body:`, `title:`, `tech:`, `kw:`, `path:`, `schema:`, `server:`, `eol:`, `missing:`, `ip:`, `issuer:`, `spf:`, `has:bimi`, `has:ipv6`, `lang:`, `country:`, `tld:`, `source:`, `rank:<=50000`) | `{"q": "html:\"js.stripe.com\" tech:next-js", "limit": 10}` |
| `reverse_stack_lookup` | Reverse-lookup sites sharing `<script src>`, HTTP header, `/path`, tech, or snippet from a domain or query across 2.5M+ live-indexed domains | `{"domain": "stripe.com"}` or `{"q": "js.stripe.com", "limit": 15}` |
| `reverse_ip_lookup` | Reverse IP & `/24` subnet neighbors lookup across 2.79M+ DNS records and ASN ownership (SSRF-protected) | `{"q": "103.48.77.199", "subnet": true}` |
| `domain_audit` | 5-pillar Technical, AI-SEO (GEO) & Competitor Gap audit (On-Page, JSON-LD, CrUX/TTFB, `/llms.txt`, Security/SPF/DMARC) | `{"domain": "stripe.com"}` |
| `domain_profile` | Multi-source global ranking (CrUX, Tranco, Majestic, Umbrella, Open PageRank), DNS/Email/CDN/Hosting, SSL, Security Grade, and `/llms.txt` status | `{"domain": "cloudflare.com"}` |
| `search_domains` | Fast prefix lookup across 17.6M+ ranked global domains | `{"query": "cloudflare", "limit": 10}` |
| `bulk_rank_lookup` | Look up global ranks, CrUX buckets, Open PageRank, DNS/Email, and Security Grade for up to 50 domains in one call | `{"domains": ["vercel.com", "netlify.com", "cloudflare.com"]}` |
| `list_cohorts` | List 125 curated website cohorts (`/lists/*`) or fetch the top 20 ranked domains matching any cohort slug | `{"slug": "cookie-consent-cmp-websites"}` |
| `security_compliance_summary` | Aggregate global adoption statistics for SPF, DMARC, DNSSEC, IPv6, Security Grades (`A+..F`), and `/llms.txt` | `{}` |

---

## Embeddable GitHub README Card (Auto Dark/Light)

Display your domain's live global rank, tech stack, and security grade in any GitHub README with zero JavaScript:

```html
<a href="https://sumlator.com/site/example.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://sumlator.com/badge/card/example.com.svg?theme=dark" />
    <img alt="example.com — Sumlator Profile" src="https://sumlator.com/badge/card/example.com.svg?theme=light" />
  </picture>
</a>
```

Customize cards at https://sumlator.com/badge

## Links

- **Live Web Search Engine (Manticore RT + 2.5M+ ZSTD + 126.1M Archive):** https://sumlator.com/explorer
- **Reverse Script, Header & Stack Lookup:** https://sumlator.com/tools/reverse-stack
- **Expired / Dropped Domain Hunter:** https://sumlator.com/tools/expired-domains
- **80 Stack-vs-Stack Comparisons:** https://sumlator.com/tech-compare
- **125 Curated B2B, Privacy & Tech Cohorts:** https://sumlator.com/lists
- **15 SQL-Verified Research Studies (SHA-256):** https://sumlator.com/reports
- **Open Datasets (Parquet / CSV):** https://sumlator.com/datasets
- **Live Infrastructure Migrations Radar:** https://sumlator.com/radar
- **Companion CLI (with raw ZSTD `evidence`):** https://github.com/tqpqpqp/sumlator-cli
- **GitHub Action Security Audit:** https://github.com/tqpqpqp/sumlator-security-audit
- **Google Sheets Formulas:** https://github.com/tqpqpqp/sumlator-sheets
- **API & MCP Documentation:** https://sumlator.com/developers

## License

MIT
