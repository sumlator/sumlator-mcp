# Sumlator Official MCP Server (`sumlator-mcp`)

[![Official MCP Registry](https://img.shields.io/badge/Official_MCP_Registry-io.github.tqpqpqp%2Fsumlator--mcp_v1.7.2-09090b?style=flat)](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.tqpqpqp%2Fsumlator-mcp/versions/latest)
[![npm version](https://img.shields.io/npm/v/sumlator-mcp?style=flat&color=09090b)](https://www.npmjs.com/package/sumlator-mcp)
[![Glama MCP](https://img.shields.io/badge/Glama_MCP-Listed-09090b?style=flat)](https://glama.ai/mcp/servers/tqpqpqp/sumlator-mcp)
[![PulseMCP](https://img.shields.io/badge/PulseMCP-Submitted-18181b?style=flat)](https://www.pulsemcp.com/submit/kQo9smMGmfoyh2Rh3Aus7JMC)
[![GHCR Container](https://img.shields.io/badge/GHCR-ghcr.io%2Ftqpqpqp%2Fsumlator--mcp-27272a?style=flat)](https://github.com/tqpqpqp/sumlator-mcp/pkgs/container/sumlator-mcp)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-tqpqpqp-sumlator-mcp-bcd4791d/badge.svg)](https://www.tensorblock.co/mcp/servers/github-tqpqpqp-sumlator-mcp-bcd4791d)

> Live docs & interactive setup portal: https://tqpqpqp.github.io/sumlator-mcp/
> Official MCP Registry ID: `io.github.tqpqpqp/sumlator-mcp` (`v1.7.2` — [live API entry](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.tqpqpqp%2Fsumlator-mcp/versions/latest))

Connect **Claude Code, Claude Desktop, Cursor, Windsurf, VS Code Copilot, or Gemini CLI** directly to [Sumlator](https://sumlator.com) — the **100% Free & Open Raw Web Stack Search, OSINT, Backlinks & Web CVE Intelligence Engine**.

- **Zero API Key Required** — all **20 read-only MCP tools** work immediately out of the box
- **Raw HTML, Script & HTTP Header Search** across **7.0M+ passively crawled websites** (`html:"js.stripe.com"`, `header:"content-security-policy"`, `body:"cloud hosting"`, `path:/pricing`, `tech:cloudflare`, `spf:sendgrid`, `eol:php`) plus **126.1M-domain / 1.53B-edge** Common Crawl backlink graph
- **19.39M+ Multi-Source Global Rankings** (CrUX 238 countries, Tranco, Majestic, Cisco Umbrella, Open PageRank) and **6.0M+ live-resolved DNS/MX/SPF/DMARC/IPv6** signals
- **9,200+ Technology Fingerprints** & **6,824 Web CVEs** (aggregate telemetry with OS-backport separation, zero per-CVE target lists)
- **Zero Dependencies** — connect directly via Streamable HTTP (`https://sumlator.com/mcp`), Node 18+ STDIO bridge (`npx`), or Docker (`ghcr.io/tqpqpqp/sumlator-mcp:latest`)

---

## Quick Connect (10 Seconds)

### Option A — Streamable HTTP (Claude Code, Cursor, Windsurf, VS Code)

**Claude Code CLI:**
```bash
claude mcp add --transport http sumlator https://sumlator.com/mcp
```

**Cursor / Windsurf / VS Code (`mcp.json`):**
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

### Option B — Claude Desktop (STDIO Bridge, Node.js 18+)

Add to `claude_desktop_config.json` (zero external npm dependencies):

```json
{
  "mcpServers": {
    "sumlator": {
      "command": "npx",
      "args": ["-y", "sumlator-mcp"]
    }
  }
}
```

### Option C — Docker / GHCR (`ghcr.io/tqpqpqp/sumlator-mcp`)

```json
{
  "mcpServers": {
    "sumlator": {
      "command": "docker",
      "args": ["run", "-i", "--rm", "ghcr.io/tqpqpqp/sumlator-mcp:latest"]
    }
  }
}
```

### Option D — Gemini CLI (`~/.gemini/settings.json`)

```json
{
  "mcpServers": {
    "sumlator": {
      "httpUrl": "https://sumlator.com/mcp"
    }
  }
}
```

---

## 20 Available Read-Only Tools

| Tool | Category | Description | Example Arguments |
|---|---|---|---|
| `explore_domains` | Raw Search | Raw web stack search (`html:`, `header:`, `body:`, `title:`, `tech:`, `path:`, `schema:`, `server:`, `sec:`, `ca:`, `has:hsts`, `has:csp`, `spf:`, `country:`, `tld:`, `rank:<=50000`) | `{"q": "html:"js.stripe.com" tech:next-js", "limit": 10}` |
| `domain_profile` | Domain Intel | Multi-source global ranking (19.39M+ domains), DNS/Email/CDN/Hosting, SSL, Security Grade, passive CVE advisories, and `/llms.txt` status | `{"domain": "cloudflare.com"}` |
| `search_domains` | Domain Intel | Fast prefix lookup across 19.39M+ ranked global domains | `{"query": "cloudflare", "limit": 10}` |
| `bulk_rank_lookup` | Domain Intel | Batch lookup of global ranks, CrUX buckets, Open PageRank, DNS/Email, and Security Grade for up to 50 domains | `{"domains": ["vercel.com", "netlify.com", "cloudflare.com"]}` |
| `backlinks_lookup` | Graph & Links | Common Crawl 126.1M-domain / 1.53B-edge inbound referring or outbound linked domains sorted by PageRank (`< 3ms` CSR) | `{"domain": "stripe.com", "direction": "inbound", "limit": 15}` |
| `reverse_stack_lookup` | OSINT & Recon | Reverse-lookup sites sharing `<script src>`, HTTP header, `/path`, technology, or raw snippet across 7.0M+ crawled sites | `{"q": "js.stripe.com", "limit": 15}` |
| `reverse_ip_lookup` | OSINT & Recon | Reverse IP and `/24` subnet neighbor lookup across 6.0M+ DNS records and ASN ownership (SSRF-protected) | `{"q": "1.1.1.1", "subnet": true}` |
| `trace_infra_footprint` | OSINT & Recon | Multi-hop infrastructure pivot (Domain <-> Subdomain <-> IP <-> `/24` Subnet <-> Custom NS) with CDN Super-Node Guard | `{"q": "example.com", "depth": 2}` |
| `lookup_brand_network` | OSINT & Recon | Reverse brand ownership via shared AdSense (`ca-pub-*`), GTM/GA4/Meta Pixel IDs, `ads.txt` sellers, `sameAs`, and `favicon_mmh3` | `{"domain": "nytimes.com"}` |
| `lookup_ip_infra` | OSINT & Recon | Sub-millisecond IPv4/IPv6 intelligence: ASN, Cloud/CDN service & region, DB-IP city/country, RPKI ROA, PeeringDB | `{"ip": "1.1.1.1"}` |
| `list_web_cves` | CVE & AppSec | List web-relevant CVEs with aggregate exposure counts across 7.0M+ sites (CISA KEV, EPSS, CVSS, OS-backport separation) | `{"kev_only": true, "limit": 10}` |
| `lookup_cve` | CVE & AppSec | Detailed CVE telemetry (version rules, affected counts, version/country/ASN distributions, patch velocity — zero target lists) | `{"cve_id": "CVE-2020-11023"}` |
| `domain_audit` | CVE & AppSec | 5-pillar Technical, AI-SEO (GEO) & Competitor Gap audit (On-Page, JSON-LD, CrUX/TTFB, `/llms.txt`, Security/SPF/DMARC) | `{"domain": "stripe.com"}` |
| `email_exposure` | CVE & AppSec | Live check for harvesting-exposed email addresses on homepage and contact/about pages (returned masked) | `{"domain": "example.com"}` |
| `get_tech_migrations` | Market Intel | Net gainers, net losers, and From -> To technology switching flows measured across repeat crawls | `{"category": "cms"}` |
| `get_tech_alternatives` | Market Intel | Competing technologies with distinct-site counts, market share, and platform splits by country and rank tier | `{"tech": "shopify"}` |
| `get_infra_ecosystems` | Market Intel | Market share and security posture (SPF, DMARC, DNSSEC, HSTS, CSP) across Email providers, DNS hosts, and TLS CAs | `{"kind": "dns"}` |
| `radar_feed` | Market Intel | Recent infrastructure changes, gaining/losing providers, new CISA KEV exposure counts, and expiring Top-100K TLS certs | `{}` |
| `list_cohorts` | Market Intel | List 125+ curated website cohorts (`/lists/*`) or fetch top ranked domains matching any cohort slug | `{"slug": "cookie-consent-cmp-websites"}` |
| `security_compliance_summary` | Market Intel | Aggregate global adoption statistics for SPF, DMARC, DNSSEC, IPv6, Security Grades (`A+..F`), and `/llms.txt` | `{}` |

---

## Discovery & Machine Metadata

- **Official MCP Registry (`v0.1`):** https://registry.modelcontextprotocol.io/v0.1/servers/io.github.tqpqpqp%2Fsumlator-mcp/versions/latest
- **MCP Server Card (`/.well-known`):** https://sumlator.com/.well-known/mcp/server-card.json
- **ARD 1.0 AI Catalog:** https://sumlator.com/.well-known/ai-catalog.json
- **RFC 9727 API Catalog:** https://sumlator.com/.well-known/api-catalog
- **OpenAPI 3.1 Spec:** https://sumlator.com/api/v1/openapi.json
- **6-Client Setup Gist:** https://gist.github.com/tqpqpqp/4b8884ecb35ace6c0479d9505ac42635

---

## Embeddable GitHub README Card (Auto Dark/Light)

```html
<a href="https://sumlator.com/site/example.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://sumlator.com/badge/card/example.com.svg?theme=dark" />
    <img alt="example.com — Sumlator Profile" src="https://sumlator.com/badge/card/example.com.svg?theme=light" />
  </picture>
</a>
```

Customize cards at https://sumlator.com/badge

## Companion Open-Source Tools & Portals

- **Interactive MCP Portal:** https://tqpqpqp.github.io/sumlator-mcp/
- **Open Datasets Portal (18 CC BY 4.0 Parquet Sets):** https://tqpqpqp.github.io/sumlator-open-datasets/
- **Companion CLI (`sumlator-cli`):** https://tqpqpqp.github.io/sumlator-cli/ ([GitHub](https://github.com/tqpqpqp/sumlator-cli))
- **GitHub Action Security Audit (`@v1`):** https://tqpqpqp.github.io/sumlator-security-audit/ ([GitHub](https://github.com/tqpqpqp/sumlator-security-audit))
- **Google Sheets Formulas (`sumlator-sheets`):** https://tqpqpqp.github.io/sumlator-sheets/ ([GitHub](https://github.com/tqpqpqp/sumlator-sheets))
- **Live Web Search Engine:** https://sumlator.com/explorer
- **API & MCP Documentation:** https://sumlator.com/developers

## License

MIT
