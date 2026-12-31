# Sumlator Official MCP Server (`sumlator-mcp`)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-tqpqpqp-sumlator-mcp-bcd4791d/badge.svg)](https://www.tensorblock.co/mcp/servers/github-tqpqpqp-sumlator-mcp-bcd4791d)

Connect **Claude Code, Claude Desktop, Cursor, Windsurf, VS Code Copilot, or Gemini** directly to [Sumlator](https://sumlator.com) — an open raw web stack search engine and domain intelligence platform.

- **Zero API Key Required** — 20 read-only tools work immediately out of the box
- **Raw HTML, Script & HTTP Header Search** across **6.5M+ crawled websites** (`html:"js.stripe.com"`, `header:"content-security-policy"`, `body:"cloud hosting"`, `path:/pricing`, `tech:cloudflare`, `schema:product`, `spf:sendgrid`, `eol:php`)
- **19.3M+ Multi-Source Global Rankings** (Chrome UX Report across 238 countries, Tranco, Majestic, Cisco Umbrella, Open PageRank, Cloudflare Radar, Common Crawl, Host.io, BuiltWith) and **5.9M+ DNS/MX/SPF/DMARC records**
- **126.1M-Domain / 1.53B-Edge Common Crawl Backlink Graph** (`< 3ms` binary CSR lookups)
- **9,200+ Technology Fingerprints**, **6,800+ Web CVEs** (CISA KEV, EPSS, OSV, NVD, `cvelistV5` with OS-backport separation), **4.6M+ Brand Ownership Signals**, and offline **IP/ASN/Cloud/RPKI/PeeringDB** lookups
- **Zero Dependencies** — connect via Streamable HTTP (`https://sumlator.com/mcp`) or local Node 18+ STDIO bridge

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

## 20 Available Read-Only Tools

| Tool | Description | Example Arguments |
|---|---|---|
| `explore_domains` | Raw web stack search (`html:`, `header:`, `body:`, `title:`, `tech:`, `path:`, `schema:`, `server:`, `sec:`, `ca:`, `has:hsts`, `has:csp`, `spf:`, `country:`, `tld:`, `rank:<=50000`) | `{"q": "html:\"js.stripe.com\" tech:next-js", "limit": 10}` |
| `domain_profile` | Multi-source global ranking, DNS/Email/CDN/Hosting, SSL, Security Grade, passive CVE advisories, and `/llms.txt` status | `{"domain": "cloudflare.com"}` |
| `search_domains` | Fast prefix lookup across 19.3M+ ranked global domains | `{"query": "cloudflare", "limit": 10}` |
| `bulk_rank_lookup` | Look up global ranks, CrUX buckets, Open PageRank, DNS/Email, and Security Grade for up to 50 domains in one call | `{"domains": ["vercel.com", "netlify.com", "cloudflare.com"]}` |
| `backlinks_lookup` | Query Common Crawl's 126.1M-domain / 1.53B-edge inbound referring domains or outbound linked domains sorted by PageRank | `{"domain": "stripe.com", "direction": "inbound", "limit": 15}` |
| `reverse_stack_lookup` | Reverse-lookup sites sharing `<script src>`, HTTP header, `/path`, tech, or snippet across 6.5M+ crawled sites | `{"domain": "stripe.com"}` or `{"q": "js.stripe.com", "limit": 15}` |
| `reverse_ip_lookup` | Reverse IP & `/24` subnet neighbors lookup across 5.9M+ DNS records and ASN ownership (SSRF-protected) | `{"q": "1.1.1.1", "subnet": true}` |
| `trace_infra_footprint` | Multi-hop infrastructure pivot (`Domain ↔ Subdomain ↔ IP ↔ /24 Subnet ↔ Custom NS`) with automatic CDN/Shared Super-Node Guard | `{"q": "example.com", "depth": 2}` |
| `lookup_brand_network` | Reverse brand ownership via shared AdSense (`ca-pub-*`), GTM/GA4/Meta Pixel IDs, `ads.txt` sellers, `sameAs` social links, and `favicon_mmh3` hash | `{"domain": "nytimes.com"}` |
| `lookup_ip_infra` | Sub-millisecond IPv4/IPv6 intelligence: ASN, Cloud/CDN service & region, DB-IP city/country, RPKI ROA status, PeeringDB profile, and public network signals | `{"ip": "1.1.1.1"}` |
| `list_web_cves` | List web-relevant CVEs with aggregate exposure counts across 6.5M+ sites (CISA KEV, EPSS, CVSS, `high` vs `advisory` OS-backport tier) | `{"kev_only": true, "limit": 10}` |
| `lookup_cve` | Detailed CVE telemetry (version rules, affected site counts, version/country/ASN distributions, patch velocity — never target domain lists) | `{"cve_id": "CVE-2020-11023"}` |
| `domain_audit` | 5-pillar Technical, AI-SEO (GEO) & Competitor Gap audit (On-Page, JSON-LD, CrUX/TTFB, `/llms.txt`, Security/SPF/DMARC) | `{"domain": "stripe.com"}` |
| `email_exposure` | Live check for harvesting-exposed email addresses on homepage and contact/about pages (returned masked) | `{"domain": "example.com"}` |
| `get_tech_migrations` | Net gainers, net losers, and `From → To` technology switching flows measured across repeat crawls | `{"category": "cms"}` |
| `get_tech_alternatives` | Competing technologies with distinct-site counts, market share, and platform splits by country and rank tier | `{"tech": "shopify"}` |
| `get_infra_ecosystems` | Market share and security posture (SPF, DMARC, DNSSEC, HSTS, CSP) across Email providers, DNS hosts, and TLS CAs | `{"kind": "dns"}` |
| `radar_feed` | Recent infrastructure changes, gaining/losing providers, new CISA KEV exposure counts, and expiring Top-100K TLS certs | `{}` |
| `list_cohorts` | List 125+ curated website cohorts (`/lists/*`) or fetch top ranked domains matching a cohort slug | `{"slug": "cookie-consent-cmp-websites"}` |
| `security_compliance_summary` | Aggregate global adoption statistics for SPF, DMARC, DNSSEC, IPv6, Security Grades (`A+..F`), and `/llms.txt` | `{}` |

---

## Embeddable GitHub README Card (Auto Dark/Light)

Display any domain's live global rank, tech stack, and security grade in a GitHub README with zero JavaScript:

```html
<a href="https://sumlator.com/site/example.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://sumlator.com/badge/card/example.com.svg?theme=dark" />
    <img alt="example.com — Sumlator Profile" src="https://sumlator.com/badge/card/example.com.svg?theme=light" />
  </picture>
</a>
```

Customize cards at https://sumlator.com/badge
