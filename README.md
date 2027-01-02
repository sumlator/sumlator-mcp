# Sumlator Official MCP Server (`sumlator-mcp`)

[![npm](https://img.shields.io/npm/v/sumlator-mcp?color=09090b)](https://www.npmjs.com/package/sumlator-mcp) [![Glama](https://glama.ai/mcp/servers/@sumlator/sumlator-mcp/badges/score.svg)](https://glama.ai/mcp/servers/@sumlator/sumlator-mcp) [![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25889302.svg)](https://doi.org/10.5281/zenodo.25889302) · [Chrome Web Store](https://chromewebstore.google.com/detail/sumlator-%E2%80%94-web-stack-seo/ebmliplkmomomfbgbibhpoockalhnknl) · [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/sumlator-%E2%80%94-web-stack-seo/pccalmcbdefodgbcmngbmkabijlokago) · [Live Portal](https://sumlator.github.io/sumlator-mcp/)

**100% Free, Zero-Auth Open Web Intelligence MCP (`28` tools · `7` resources · `6` prompts)** backed by **[Sumlator](https://sumlator.com)**: **(1) Multi-Source Website Rankings** (`19.5M+` domains · `9` independent sources · `238` countries), **(2) Raw Web Stack Search** (`8.9M+` crawled sites · `126.1M` archive & `1.53B` backlinks), **(3) Tech Stack & Infrastructure** (`9,200+` / `49K` signatures), and **(4) Live Security, OSINT & AI-Readiness** (`SSL` · `Headers A+..F` · `SPF/DMARC` · `Web CVEs` · `/llms.txt`).

```bash
# Connect in 5 seconds (zero API key — Claude Code, Cursor, Windsurf, VS Code, Cline, Gemini)
claude mcp add --transport http sumlator https://sumlator.com/mcp
```

```json
// Example live response from `domain_profile("cloudflare.com")` (zero auth):
{
  "domain": "cloudflare.com",
  "global_rank": 34,
  "pagerank": 9.78,
  "total_countries": 211,
  "sources": { "tranco_rank": 2, "opr_rank": 11, "umbrella_rank": 84, "majestic_rank": 145, "cf_radar_rank": 200, "crux_rank": 5000 },
  "tech": { "security_grade": "A+", "dns_provider": "Cloudflare", "email_provider": "Cloudflare Email Security", "has_spf": true, "has_dmarc": true }
}
```

![Sumlator MCP and Developer Portal](docs/screenshot-mcp.png)

Connect **Claude Code, Claude Desktop, Cursor, Windsurf, VS Code, Cline, or Gemini** directly to **[Sumlator](https://sumlator.com)** — the 100% free, zero-auth Open Web Intelligence platform uniting 4 pillars:

1. **Multi-Source Website Rankings (`19.5M+` domains · `9` independent sources · `238` countries):** Chrome CrUX, Cloudflare Radar, Tranco, Majestic, Cisco Umbrella, Open PageRank, Common Crawl, Host.io, and BuiltWith (plus `7.8M+` ranked subdomains).
2. **Raw Web Stack Search Engine (`8.9M+` deep-crawled sites · `126.1M` archive & `1.53B` backlink edges):** Query raw HTML, scripts, HTTP headers, and paths with `html:`, `header:`, `body:`, `path:`, `tech:`, `schema:`, `tracker:`, `changed:`, `eol:`, `sec:` plus sub-3ms Common Crawl backlinks & Link Intersect.
3. **Tech Stack & Infrastructure Intelligence (`9,200+` / `49K` signatures):** Automated detection across frameworks, CMS, e-commerce, CDNs, cloud/ASN hosting, DNS/MX providers, SaaS TXT verifications (`7.7M+` domains), and live stack migrations.
4. **Security, OSINT & AI-Readiness (`SSL` · `Headers` · `SPF/DMARC` · `1,487` Web CVEs · `/llms.txt`):** All **28 read-only MCP tools**, **7 live Resources (`sumlator://`)**, and **6 Practitioner Prompts** (MCP 2025-03-26) work immediately over Streamable HTTP (`https://sumlator.com/mcp`) or zero-dep Node.js 18+ STDIO (`npx -y sumlator-mcp`) with zero API keys.

### Try Online & Quality Inspection (Glama)

[![sumlator/sumlator-mcp MCP server](https://glama.ai/mcp/servers/@sumlator/sumlator-mcp/badges/score.svg)](https://glama.ai/mcp/servers/@sumlator/sumlator-mcp)

Inspect tools, view the live quality score, and test `sumlator/sumlator-mcp` online before installing on [Glama MCP Directory](https://glama.ai/mcp/servers/@sumlator/sumlator-mcp).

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

*(You can also run directly from GitHub with `["-y", "github:sumlator/sumlator-mcp"]`.)*

### Option C — Official Multi-Arch Docker Container (GHCR Public, `linux/amd64` & `linux/arm64`)

[![GHCR sumlator-mcp](https://img.shields.io/badge/GHCR-ghcr.io%2Fsumlator%2Fsumlator--mcp%3A2.1.0-09090b?style=flat&logo=docker)](https://github.com/sumlator/sumlator-mcp/pkgs/container/sumlator-mcp) [![Cursor Directory 1-Click MCP](https://img.shields.io/badge/Cursor_Directory-1--Click_MCP-09090b?style=flat)](https://grok-build.directory/plugins/sumlator)

Run the non-root Node 22 Alpine container (`USER node`, zero API keys):

```bash
docker run -i --rm ghcr.io/sumlator/sumlator-mcp:2.1.0
```

```json
{
  "mcpServers": {
    "sumlator": {
      "command": "docker",
      "args": ["run", "-i", "--rm", "ghcr.io/sumlator/sumlator-mcp:2.1.0"]
    }
  }
}
```

- **1-Click Cursor Install:** [https://grok-build.directory/plugins/sumlator](https://grok-build.directory/plugins/sumlator)
- **Public GHCR Package:** [https://github.com/sumlator/sumlator-mcp/pkgs/container/sumlator-mcp](https://github.com/sumlator/sumlator-mcp/pkgs/container/sumlator-mcp)

---

## 28 Available Read-Only Tools

| Tool | Description | Example Arguments |
|---|---|---|
| `domain_profile` | Multi-source global ranking (CrUX, Tranco, Majestic, Umbrella, Open PageRank), infrastructure, DNS/Email, SSL, and security grade for a domain | `{"domain": "cloudflare.com"}` |
| `explore_domains` | Raw web stack search across 7.2M+ crawled sites and 9,200+ technologies (`html:`, `header:`, `body:`, `title:`, `tech:`, `server:`, `schema:`, `path:`, `tracker:`, `changed:`, `sec:`, `country:`, `tld:`, `rank:<=50000`) | `{"q": "html:\"js.stripe.com/v3\" tech:next-js", "limit": 10}` |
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
---

## Sumlator 4-Pillar Open Ecosystem (`sumlator.com` — 100% Free, Zero Auth)

Sumlator unites **Multi-Source Website Rankings (`19.5M+` domains · `9` independent sources · `238` countries)**, **Raw Web Stack Search (`8.9M+` deep-crawled sites & `126.1M` backlinks)**, **Tech Stack & Infrastructure Intelligence (`9,200+` signatures)**, and **Live Security / OSINT / AI-Readiness (`SSL`, `Headers`, `SPF/DMARC`, `Web CVEs`, `/llms.txt`)**:

| Channel | Official Link / Quick Install |
|---|---|
| **Multi-Source Website Rankings & Explorer** | [Top Websites (19.5M+ / 9 Sources)](https://sumlator.com/top) · [Raw Stack Explorer](https://sumlator.com/explorer) · [OpenAPI 3.1 Docs](https://sumlator.com/developers) |
| **Browser Extensions (Official Stores)** | [Chrome Web Store](https://chromewebstore.google.com/detail/sumlator-%E2%80%94-web-stack-seo/ebmliplkmomomfbgbibhpoockalhnknl) · [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/sumlator-%E2%80%94-web-stack-seo/pccalmcbdefodgbcmngbmkabijlokago) |
| **Official SDKs & Packages** | **PyPI:** [`pip install sumlator`](https://pypi.org/project/sumlator/) · **Go:** [`pkg.go.dev/github.com/sumlator/sumlator-go`](https://pkg.go.dev/github.com/sumlator/sumlator-go@v1.0.0) · **TS/Edge:** [`npm sumlator-sdk`](https://www.npmjs.com/package/sumlator-sdk) · **n8n:** [`npm n8n-nodes-sumlator`](https://www.npmjs.com/package/n8n-nodes-sumlator) · **CLI:** [`npx sumlator-cli`](https://www.npmjs.com/package/sumlator-cli) · **MCP:** [`sumlator-mcp`](https://www.npmjs.com/package/sumlator-mcp) |
| **IDE & Agent Tooling** | [VS Code / Cursor Extension](https://github.com/sumlator/sumlator-vscode) · [Raycast Extension](https://github.com/sumlator/sumlator-raycast) · [Agent Skills (`skills.sh`)](https://github.com/sumlator/sumlator-agent-skills) · [AI Agent Starters](https://github.com/sumlator/sumlator-ai-agent-examples) |
| **4 Public Kaggle Notebooks (CC BY 4.0)** | [AI Economy & `/llms.txt`](https://www.kaggle.com/code/sumlator/ai-economy-llms-txt-adoption-3m) · [Email & DNS Centralization](https://www.kaggle.com/code/sumlator/email-dns-infrastructure-centralization-7m) · [Web CVE & Hosting ASN](https://www.kaggle.com/code/sumlator/web-cve-hosting-asn-security-posture) · [B2B SaaS DNS TXT](https://www.kaggle.com/code/sumlator/b2b-saas-dns-txt-verification-share-7m) |
