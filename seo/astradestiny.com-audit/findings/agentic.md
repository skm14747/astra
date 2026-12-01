# Agentic Browsing Readiness — astradestiny.com

**Audit date:** 2026-12-02  
**Target:** https://astradestiny.com/  
**Checks run:** `agentic_check.py`, `agent_ux_check.py`, local `lighthouse_agentic.py` (Lighthouse 13.5.0)  
**PSI:** not measured (HTTP 429 quota exceeded; no API key on shared quota)

## Summary

| Signal | Result |
|--------|--------|
| Lighthouse Agentic Browsing (mobile) | **1/3** (Lighthouse 13.5.0, lab local) |
| Lighthouse Agentic Browsing (desktop) | **2/3** (Lighthouse 13.5.0, lab local) |
| Agent-UX heuristic | **100/100** (complete) |
| Measured P0 failures | **1** (mobile `agent-accessibility-tree`) |

**Headline:** Strong SSR and accessibility-tree coverage for agents, but **mobile Lighthouse still fails** on an unlabeled hamburger control, and **`/llms.txt` fails Lighthouse** because it has no parseable Markdown links (plain `URL` lines). PSI field fraction was unavailable; local lab scores above are the measured baseline.

`raw/homepage.json` was consulted for a cached accessibility tree; **`accessibility_tree` is null** (homepage was fetched in raw/HTML mode). Agent-UX used a live Chromium render instead.

---

## Lighthouse Agentic Browsing

Tested with Lighthouse **13.5.0** via local Chromium (2026-12-01 UTC). PageSpeed Insights returned **429** for both strategies.

### Mobile — 1/3 counted audits passed

| Audit | Status | Counted | Notes |
|-------|--------|---------|-------|
| `agent-accessibility-tree` | **fail** | yes | Axe: “Buttons must have discernible text” on `button.lg:hidden` (mobile nav toggle) |
| `cumulative-layout-shift` | pass | yes | CLS **0.054** (≤ 0.1) |
| `llms-txt` | **fail** | yes | “File does not appear to contain any links.” |
| `ard-schema` | N/A | no | No `/.well-known/ai-catalog.json` (404) |
| `webmcp-*` | N/A | no | No WebMCP tools; no forms in static scan |

### Desktop — 2/3 counted audits passed

| Audit | Status | Counted | Notes |
|-------|--------|---------|-------|
| `agent-accessibility-tree` | pass | yes | All axe rules passed |
| `cumulative-layout-shift` | pass | yes | CLS **0.04** |
| `llms-txt` | **fail** | yes | Same link-format issue |
| `ard-schema` | N/A | no | Catalog absent |
| `webmcp-*` | N/A | no | No tools registered |

### Paths that add counted audits (optional upgrades)

- **`agent-accessibility-tree` (mobile):** Add discernible name to the mobile menu button (`aria-label="Open navigation menu"` or visible text).
- **`llms-txt`:** Add at least one valid `[title](https://...)` Markdown link in `/llms.txt` (H1 + 50+ chars already satisfied).
- **`ard-schema`:** Publishing `/.well-known/ai-catalog.json` would **add** a counted audit (pass only if schema-valid). Not required for a content/tools site with no agent APIs.

---

## Agent-UX heuristic (separate from Lighthouse fraction)

**Score:** 100/100 · **Status:** complete  

| Metric | Value |
|--------|-------|
| Accessibility tree | present, 708 nodes |
| Interactive nodes | 102 (14 button, 88 link) |
| Unnamed interactive | **0** |
| Inputs missing label/aria | 0 |
| Real anchors / buttons | 93 / 15 |
| Semantic landmarks | 15 |

**Note:** The local heuristic reported no unnamed interactives while **mobile Lighthouse** failed the hamburger button—likely viewport-specific (control visible only below `lg`). Treat Lighthouse mobile as authoritative for that P0 on small viewports.

---

## Findings by priority

### P0 — Critical for agents

#### 1. Mobile menu button lacks accessible name (Lighthouse fail)

- **Evidence:** Lighthouse `agent-accessibility-tree` (mobile), selector `header.sticky > div.mx-auto > div.flex > button.lg:hidden`; snippet is icon-only `<button class="lg:hidden ...">`.
- **Fix:** Add `aria-label="Open menu"` (and `aria-expanded` when toggling) or include visible “Menu” text. Re-run `lighthouse_agentic.py --strategy mobile --local`.
- **Unblocks:** Mobile Agentic Browsing fraction (1/3 → up to 2/3 before llms.txt fix).

#### 2. Primary content without JavaScript — pass

- **Evidence:** `server-rendered`: **854 words** in no-JS fetch; `js_shell_marker`: false.
- **Corpus:** Live homepage HTML includes full hero, tool grid, footer links, and JSON-LD (see `raw/homepage.json` status 200, `is_spa`: false).

#### 3. robots.txt reachable — pass

- **Evidence:** HTTP 200, **1** group (`User-agent: *`), `Allow: /`, `Disallow: /api/`, `/private/`, sitemap declared (`raw/robots.txt`).

#### 4. Deliberate per-AI robots groups — informational

- **Evidence:** No named `GPTBot`, `ClaudeBot`, etc. groups; all listed agents fall through to `*` with root allowed.
- **Fix (optional):** Add purpose-specific groups only if policy differs (e.g. `ai-train=no` via Content-Signal).

#### 5. WAF / agent user-agent matrix — not tested

- No `--ua-matrix` (third-party site; not authorized). Do not infer block/allow from this audit.

---

### P1 — High value

#### 6. `llms.txt` fails Lighthouse rules

- **Evidence:** HTTP 200, `text/plain`, 3815 bytes; `llms-full.txt` 200; Lighthouse error: **no Markdown links**. `format_notes`: 26 `malformed-link` lines (e.g. `- Homepage: https://astradestiny.com` instead of `[Homepage](https://astradestiny.com)`).
- **Fix:** Rewrite `## Pages` (and tool lists) using `[name](url)` syntax; proposed draft in `fixes/03-llms.txt` still needs link conversion on the Pages section.
- **Verify:** `agentic_check.py` → `llms-txt` status pass; `lighthouse_agentic.py` → `llms-txt` pass.

#### 7. Content-Signal absent — informational

- **Evidence:** No `Content-Signal:` lines in robots.txt.
- **Fix (optional, draft policy):** e.g. `Content-Signal: search=yes, ai-input=yes, ai-train=no` per group after you choose a training stance (not decided in this audit).

#### 8. Markdown delivery absent — opportunity

- **Evidence:** `Accept: text/markdown` returns HTML; no `Vary: Accept`; `/index.md` → 404; no `rel="alternate" type="text/markdown"`.
- **Fix (optional):** Content negotiation or documented `.md` siblings for key tool pages.

#### 9. Real 404 for unknown URLs — pass

- **Evidence:** Probe `https://astradestiny.com/claude-seo-404-probe-3e0b658b` → **404**, not soft-200.

#### 10. User-triggered agents vs robots — pass (default allow)

- **Evidence:** No paths blocked at root for documented tokens; behaviour notes from vendor matrix (e.g. Perplexity-User may ignore robots).

---

### P2 / P3 — Optional discovery & actions

| Item | Status | Evidence |
|------|--------|----------|
| WebMCP imperative tools | absent (info) | 0 `registerTool` call sites, 0 forms in static scan |
| WebMCP entry points | N/A | No `navigator.modelContext` / `document.modelContext` |
| `/.well-known/ai-catalog.json` | N/A (404) | Not signalled; Lighthouse `ard-schema` N/A |
| API Catalog / OAuth well-known | N/A | All probed paths 404 (expected for a static tools app) |
| `agent-card.json`, UCP | N/A | 404 |

**WebMCP:** W3C Community Group **draft** (checked 2026-09-23); optional for calculator flows unless you want ChatGPT desktop “site tools” to submit birth-data forms without DOM scripting.

---

## Access policy (inferred from robots + vendor behaviour)

| Purpose | Effective access on astradestiny.com |
|---------|--------------------------------------|
| **Training** | `*` allows `/`; no `Google-Extended` / `CCBot` deny lines → default fetch allowed; honouring bots (e.g. GPTBot, ClaudeBot) typically respect Allow. Declare training preference explicitly with Content-Signal if you add it. |
| **Search / citation** | Same default allow; AI search bots (OAI-SearchBot, Claude-SearchBot, PerplexityBot) map to `*` → root allowed. |
| **User-triggered** | Robots does not block content paths; some user agents (e.g. Perplexity-User, Google-Agent) **may not honour** disallow rules—do not rely on robots alone for `/api/` or authenticated areas; use auth, not Disallow. |

---

## Standards status (check dates)

Facts below use `vendor-matrix.md` **last full check 2026-09-23** (>60 days before this audit—recheck before contractual claims).

| Standard / proposal | Label | Notes |
|----------------------|-------|-------|
| Content-Signal | **Draft / preference** (Cloudflare CC0 + expired IETF individual draft) | Not acted on by Google Search per matrix |
| llms.txt | **Community proposal** (llmstxt.org v2) | Lighthouse enforces a subset; not a ratified web standard |
| ARD / `ai-catalog.json` | **Proposal** | Lighthouse 13.5 `ard-schema` when catalog exists |
| WebMCP | **W3C CG draft** | WebKit opposed, Mozilla neutral (2026-09-23) |
| Web Bot Auth | **IETF draft** (2026-09-01) | Signed agent traffic emerging |

---

## Recommendations (ordered)

1. **Label mobile nav button** — P0 mobile Lighthouse; one attribute on the existing navbar component.
2. **Fix `/llms.txt` Markdown links** — Restructure Pages/tools as `[Name](url)` lists; keeps `llms-full.txt` for prose. Confirm with `agentic_check.py` + local Lighthouse.
3. **Optional: Content-Signal** — After policy decision on `ai-train`, add to robots groups via `agentic_fix.py robots`.
4. **Optional: WebMCP** — Only if product goal is agent-driven Kundli generation; register tools bound to existing client-side handlers with confirmation for birth-data entry.
5. **Optional: PSI API key** — Configure Google PSI key for production monitoring of Agentic Browsing fraction (`/seo google setup`).

---

## Raw artifacts

| File | Description |
|------|-------------|
| `raw/lighthouse-agentic.json` | Local Lighthouse 13.5.0 mobile + desktop |
| `raw/agentic-check.json` | robots, llms, markdown, well-known, WebMCP |
| `raw/agent-ux-check.json` | Accessibility-tree heuristic |
| `raw/homepage.json` | Cached fetch (no a11y tree); SSR corroboration |