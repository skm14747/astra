# Backlink profile — astradestiny.com

| Field | Value |
|-------|-------|
| **Target** | https://astradestiny.com/ |
| **Analysis tier** | **Tier 0** — Common Crawl + local verification crawler only (no Moz, Bing, or DataForSEO) |
| **Auth check** | Tier 0 confirmed (`backlinks_auth.py`, 2026-12-01) |
| **Backlink Health Score** | **Not assessed** (INSUFFICIENT DATA — 0/7 weighted factors with measurable data) |

## Data source coverage

| Source | Status | Confidence | Notes |
|--------|--------|------------|-------|
| Common Crawl Web Graph | Success | 0.50 | Release `cc-main-2026-sep-oct-nov` |
| Moz Link Explorer | Not configured | — | No `MOZ_API_KEY` |
| Bing Webmaster inbound links | Not configured | — | No verified-property API key |
| Backlink verification crawl | Not run | — | No candidate inbound URL list provided |
| DataForSEO | Not available | — | Orchestrator did not pass premium data |

## Common Crawl domain metrics

*Source: Common Crawl (domain-level, confidence: 0.50). Freshness: graph release `cc-main-2026-sep-oct-nov` (Sep–Nov 2026 crawl window).*

| Metric | Value | Rating |
|--------|-------|--------|
| In crawl graph | No | info |
| In rankings file | No | info |
| PageRank | n/a | — |
| PageRank rank | n/a | — |
| Harmonic centrality | n/a | — |
| Harmonic centrality rank | n/a | — |
| Host count (`n_hosts`) | n/a | — |

**Interpretation (CC, confidence: 0.50):** `astradestiny.com` does not appear in this Common Crawl hyperlink-graph release. That means CC did not assign rank/presence metrics here—not that the domain has been proven to have zero backlinks. Newer, smaller, or low-in-degree sites are often missing from CC (~25–40% of the web is represented in CC graphs vs commercial indexes).

## Scoring factors (7-factor model)

| Factor | Weight | Data? | Source |
|--------|--------|-------|--------|
| Referring domain count | 20% | No | Requires Moz / DataForSEO |
| Domain quality distribution | 20% | No | Requires Moz / DataForSEO |
| Anchor text naturalness | 15% | No | Requires Moz / anchors API |
| Toxic link ratio | 20% | No | Requires Moz spam / DataForSEO |
| Link velocity trend | 10% | No | DataForSEO only |
| Follow/nofollow ratio | 5% | No | Requires Bing / DataForSEO |
| Geographic relevance | 10% | No | Requires Bing / DataForSEO |

**CC-only signal (non-scoring):** graph presence = **not found** (confidence: 0.50).

## On-site signals relevant to links

*Parsed from audit cache `raw/homepage.html` (confidence: 0.95).*

| Signal | Finding | Rating |
|--------|---------|--------|
| Platform | Next.js on Vercel (`Server: Vercel`, `/_next/static/`) | — |
| Homepage external `<a href>` | **0** (no editorial outbound links in anchor tags) | warn |
| Third-party resources | Google AdSense, GTM, Google Fonts (script/link tags) | — |
| Organization `sameAs` | **Empty array** in JSON-LD | warn |

## Priority findings

| Priority | Finding | Source |
|----------|---------|--------|
| **High** | No referring-domain, anchor, or toxicity metrics at Tier 0 | not-assessed |
| **Medium** | Domain absent from Common Crawl rankings for current release | CC (0.50) |
| **Medium** | No `sameAs` social/profile URLs in Organization schema | Parsed (0.95) |
| **Low** | Homepage is internally focused; no citation-style outbound links | Parsed (0.95) |

## Recommendations

1. **High** — Upgrade to **Tier 1** (free Moz API) or Tier 3 (DataForSEO) for referring domains, anchors, and spam signals.
2. **High** — Build India-first editorial links (directories, guest guides, tool roundups) aligned with Vedic calculator intent.
3. **Medium** — Verify the property in Bing Webmaster Tools for inbound-link samples (Tier 2).
4. **Medium** — Add verified profile URLs to `Organization.sameAs` when accounts exist.

## Upgrade path

```bash
# Tier 1 after Moz key in ~/.config/claude-seo/backlinks-api.json
"$HOME/.claude/skills/seo/scripts/claude-seo" run moz_api.py metrics https://astradestiny.com/ --json
"$HOME/.claude/skills/seo/scripts/claude-seo" run moz_api.py domains https://astradestiny.com/ --json
```

---

**Pre-delivery validation:** `validate_backlink_report.py` → **PASS** (1 info: CC absence ≠ low authority).