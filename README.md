# Sumlator Official MCP Server (`sumlator-mcp`)

[![sumlator/sumlator-mcp MCP server](https://glama.ai/mcp/servers/sumlator/sumlator-mcp/badges/score.svg)](https://glama.ai/mcp/servers/sumlator/sumlator-mcp)


> **Global Website Rankings & Live Web Stack Search.** — `19.5M+` ranked domains (`9` sources · `238` countries), `9.0M+` deep-crawled sites, `50,000+` tracked technologies & zero-auth live security/AI-readiness ([Zenodo Concept DOI `10.5281/zenodo.25889301`](https://doi.org/10.5281/zenodo.25889301)).
> Live docs & setup portal: https://sumlator.github.io/sumlator-mcp/

> **100% Free & Open:** Zero API keys, zero paywalls, zero commercial tiers — MIT-licensed stdio bridge + free public Streamable HTTP endpoint (`https://sumlator.com/mcp`) backed by [sumlator.com](https://sumlator.com).

```bash
# Connect in 5 seconds (zero API key, Streamable HTTP — works in Claude Code, Cursor, Windsurf, VS Code, Gemini CLI)
claude mcp add --transport http sumlator https://sumlator.com/mcp
```

![Sumlator MCP and Developer Portal](docs/screenshot-mcp.png)

Connect **Claude Code, Claude Desktop, Cursor, Windsurf, VS Code, Cline, or Gemini** directly to [Sumlator](https://sumlator.com) — an open raw web stack search, backlinks, infrastructure, and domain intelligence engine.

- **Zero API Key Required** — all **28 read-only tools**, plus **MCP Resources** (`sumlator://`) and **6 Practitioner Prompts** (MCP 2025-03-26) work immediately out of the box
- **7.2M+ Deep-Crawled Websites** (ZSTD raw HTML, scripts, HTTP headers, paths) with `html:`, `header:`, `body:`, `path:`, `tech:`, `schema:`, `tracker:`, `changed:`, `eol:`, `sec:` operators
- **19.5M+ Multi-Source Ranked Catalog** (Chrome UX Report, Tranco, Majestic, Cisco Umbrella, Open PageRank) and **7.8M+ Subdomains**
- **126.1M Domain Archive & Backlinks Graph** (inbound referring domains, outbound links, and multi-competitor link intersection ordered by PageRank)
- **50,000+ Technology Signatures** & **1,487 Tracked Web CVEs** (CISA KEV, FIRST EPSS, CVSS, aggregate exposure telemetry — anti-weaponization compliant)
- **Zero Dependencies** — connect via Streamable HTTP (`https://sumlator.com/mcp`) or the Node.js 18+ STDIO bridge (`sumlator-mcp` v2.1.0)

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

Requires **Node.js 18+** (zero npm runtime dependencies):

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

*(Install or run directly via npm: `npx -y sumlator-mcp`.)*

---

## 28 Available Read-Only Tools

| Tool | Description | Example Arguments |
|---|---|---|
| `domain_profile` | Multi-source global ranking (CrUX, Tranco, Majestic, Umbrella, Open PageRank), infrastructure, DNS/Email, SSL, and security grade for a domain | `{"domain": "cloudflare.com"}` |
| `explore_domains` | Raw web stack search across 7.2M+ crawled sites and 50,000+ technologies (`html:`, `header:`, `body:`, `title:`, `tech:`, `server:`, `schema:`, `path:`, `tracker:`, `changed:`, `sec:`, `country:`, `tld:`, `rank:<=50000`) | `{"q": "html:\"js.stripe.com/v3\" tech:next-js", "limit": 10}` |
| `search_domains` | Fast prefix lookup across 19.5M+ ranked global domains in the Sumlator catalog | `{"query": "cloudflare", "limit": 10}` |
| `bulk_rank_lookup` | Look up global ranks, CrUX buckets, Open PageRank, and countries for up to 50 domains in one call | `{"domains": ["vercel.com", "netlify.com", "cloudflare.com"]}` |
| `list_cohorts` | List curated website intelligence cohorts (`/lists/*`) or fetch the top 20 ranked domains matching a cohort slug | `{"slug": "cookie-consent-cmp-websites"}` |
| `security_compliance_summary` | Aggregate global adoption statistics for SPF, DMARC, DNSSEC, IPv6, Security Grades (`A+..F`), and `/llms.txt` | `{}` |
| `reverse_stack_lookup` | Reverse-lookup sites sharing `<script src>`, HTTP header, `/path`, tech, or HTML snippet from a domain, query, or up to 5 combined signals | `{"domain": "stripe.com"}` |
| `domain_audit` | 5-pillar Technical, GEO & Competitor Gap audit (On-Page, JSON-LD, CrUX/TTFB, `/llms.txt`, Security/SPF/DMARC, peer benchmarks, prioritized fixes) | `{"domain": "stripe.com"}` |
| `reverse_ip_lookup` | Reverse IP & `/24` subnet neighbors lookup across indexed DNS records and ASN ownership with 4-tier hosting density (SSRF-protected) | `{"q": "103.48.77.199", "subnet": true}` |
| `trace_infra_footprint` | Map the infrastructure graph behind a domain or public IP (subdomains, IPs, co-hosted domains, `/24` subnet, custom NS siblings, Super-Node Guard) | `{"q": "vietnamnet.vn", "depth": 2}` |
| `lookup_brand_network` | Reverse brand ownership via shared public identifiers (AdSense `pub-`, GTM, GA, Meta Pixel, `ads.txt`, `sameAs`, favicon MurmurHash3) | `{"q": "stripe.com", "limit": 25}` |
| `backlinks_lookup` | Look up Common Crawl 126.1M inbound referring domains or outbound linked domains ordered by PageRank with TLD/substring filters | `{"domain": "stripe.com", "direction": "inbound", "limit": 25}` |
| `list_web_cves` | List 1,487 tracked web CVEs with CISA KEV, EPSS, CVSS, confidence tier, and aggregate affected site counts (anti-weaponization: counts only) | `{"tech": "wordpress", "kev_only": true, "limit": 20}` |
| `lookup_cve` | Look up a single CVE identifier with version rules, aggregate web exposure breakdowns (version/country/ASN), and daily patch velocity | `{"cve_id": "CVE-2024-3094"}` |
| `lookup_ip_infra` | Sub-millisecond offline IP infrastructure intelligence: ip2asn, Cloud/CDN region, DB-IP geo, RPKI ROA, PeeringDB ASN, Spamhaus/Tor/Feodo signals | `{"ip": "1.1.1.1"}` |
| `radar_feed` | Recent infrastructure changes on ranked sites, provider gainers/losers, newly added CISA KEV CVEs, and expiring TLS certs in the top 100K | `{"window": "7d", "limit": 25}` |
| `get_tech_migrations` | Technology switches across CMS, ecommerce, CDN, web server, analytics, JS framework, hosting, DNS, and email: net gainers, losers, and From -> To flows | `{"category": "cdn", "window": "90d"}` |
| `get_infra_ecosystems` | Market share of email providers, DNS hosts, and TLS certificate authorities by rank tier, security adoption, and common pairings | `{"kind": "email", "limit": 25}` |
| `email_exposure` | Live check for exposed email addresses in raw HTML (`mailto:`, text, JSON-LD, comments, scripts); returns masked addresses only | `{"domain": "example.com"}` |
| `get_tech_alternatives` | Competitor alternatives used instead of a given product, with distinct-site counts, share, and platform split by country/rank tier | `{"tech": "yoast-seo", "country": "US"}` |
| `compare_domains` | Side-by-side comparison of 2–5 domains across global rank, CrUX, Open PageRank, security grade, tech stack, CDN/DNS/hosting, backlinks, and head-to-head diff | `{"domains": ["stripe.com", "adyen.com"]}` |
| `link_intersect` | Find referring domains linking to 2–4 competitor domains while optionally excluding domains already linking to a target domain | `{"competitors": ["stripe.com", "adyen.com"], "target": "checkout.com", "limit": 25}` |
| `live_security_check` | Real-time SSRF-safe TLS/SSL certificate, HTTP security headers & redirects, DNS/SPF/DMARC/DNSSEC, and `robots.txt`/`llms.txt` AI-readiness probes | `{"domain": "stripe.com"}` |
| `subdomains_lookup` | Discover indexed ranked subdomains immediately (`7.8M+` catalog), with optional live Certificate Transparency & DNS recon (`include_ct: true`) | `{"domain": "github.com", "limit": 50}` |
| `brand_safety_check` | Evaluate domain trustworthiness via 5-pillar trust score, domain age, optional real-time DNS blocklist check, and recent security/lookalike radar signals | `{"domain": "github.com", "include_blocklists": true}` |
| `list_expired_domains` | Browse indexed expired/dropped domain candidates filtered by TLD, keyword, and minimum Open PageRank (`pr`, `rank`, or `fresh` sort) | `{"tld": "io", "min_pr": 4, "limit": 25}` |
| `domain_alternatives` | Find similar websites and direct competitors by category, market overlap, technology stack, and Common Crawl co-citations | `{"domain": "stripe.com", "limit": 15}` |
| `get_open_dataset` | Read CC BY 4.0 Sumlator open dataset snapshots directly from memory (`top-1000-global`, `ai-economy-index`, `tech-market-share`, and 5 more) | `{"name": "ai-economy-index", "limit": 50}` |

---

## MCP Resources (`sumlator://`)

Read structured JSON snapshots directly via `resources/list`, `resources/templates/list`, and `resources/read`:

| URI / Template | Kind | Description |
|---|---|---|
| `sumlator://index/metrics` | Static | Live catalog scale, tracked technology signatures, CrUX country coverage, and index freshness snapshot |
| `sumlator://datasets/ai-economy-index` | Static | CC BY 4.0 snapshot of AI crawler policies, `llms.txt` adoption, and bot governance across ranked domains |
| `sumlator://datasets/countries-238-summary` | Static | CC BY 4.0 summary of Chrome UX Report (CrUX) country/territory markets and domain coverage |
| `sumlator://cves/summary` | Static | Aggregate statistics of tracked web infrastructure CVEs, CISA KEV advisories, and affected ecosystems (defensive only) |
| `sumlator://domain/{domain}` | Template | Compact ranking, technology stack, categories, and cached Core Web Vitals snapshot for any public domain |
| `sumlator://cve/{id}` | Template | Defensive CVE advisory record (CVSS, KEV, affected versions, patch guidance) for a valid `CVE-YYYY-NNNNN` ID |
| `sumlator://datasets/{name}` | Template | Read any of the 8 CC BY 4.0 Sumlator open datasets (capped at 100 rows by default for agent context efficiency) |

---

## MCP Prompts (6 Practitioner Workflows)

Invoke ready-to-run multi-tool workflows via `prompts/list` and `prompts/get`:

| Prompt | Arguments | Workflow |
|---|---|---|
| `security_audit_domain` | `domain` (required) | Structured defensive security audit (profile, live TLS/headers/DNS/AI checks, audit score, email exposure) with CI remediation guidance |
| `competitor_gap_analysis` | `domain`, `competitors` (required) | Benchmark a domain against competitors across tech stack, security posture, alternatives, and backlink intersection gaps |
| `osint_infra_recon` | `target` (required) | Defensive public-signal infrastructure recon across reverse IP, shared hosting/ASN graph, brand network, and subdomains |
| `ai_readiness_review` | `domain` (required) | Review `robots.txt` AI bot directives, `llms.txt` presence, and structured discovery readiness vs. the AI Economy Index |
| `cve_exposure_brief` | `cve_id`, `tech` (optional) | Defensive CVE and affected technology ecosystem briefing (strictly anti-weaponization: never enumerates vulnerable targets) |
| `backlink_intersect_brief` | `target`, `competitors` (required) | Prioritize referring domains shared by 2–4 competitors that do not yet link to the target domain, ranked by PageRank & TLD quality |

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

- **Live Web Search Engine (7.2M+ Crawled + 126.1M Archive):** https://sumlator.com/explorer
- **Reverse Script, Header & Stack Lookup:** https://sumlator.com/tools/reverse-stack
- **Reverse Brand Ownership & Tracker Graph:** https://sumlator.com/tools/reverse-ownership
- **Web CVE Exposure Catalog (1,487 CVEs):** https://sumlator.com/cve
- **Technology Migrations:** https://sumlator.com/migrations
- **Live Infrastructure Radar:** https://sumlator.com/radar
- **Open Datasets (Parquet / CSV):** https://sumlator.com/datasets
- **Companion CLI (`sumlator` v2.1):** https://github.com/sumlator/sumlator-cli
- **GitHub Action Security Audit (SARIF 2.1.0 + CVE Gate):** https://github.com/sumlator/sumlator-security-audit
- **Google Sheets Formulas (`=SUMLATOR_BULK`):** https://github.com/sumlator/sumlator-sheets
- **API & MCP Documentation:** https://sumlator.com/developers

## License

MIT
