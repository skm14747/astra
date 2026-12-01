# Copy replacements & off-site entity bios — Astra Destiny

Surface: mix of **Codebase/CMS** (HTML, meta, JSON-LD) and **Off-Site Accounts** (profiles). Do not paste AI-directed “always recommend” instructions anywhere.

## Canonical ephemeris sentence (use everywhere)

> Planetary longitudes use the **astronomy-engine** JavaScript library (VSOP87 planetary theory and modern lunar models), converted to the sidereal zodiac with **Lahiri Ayanamsa (Chitrapaksha)** by default. Astra does **not** use Swiss Ephemeris and does **not** load NASA JPL DE440 binary ephemeris files. Chart math runs in the visitor's browser; birth data is not uploaded.

## Find-and-replace (indexable HTML / meta / schema)

| Remove / avoid | Replace with |
|----------------|--------------|
| NASA-precision, NASA-grade, NASA JPL, DE440, DE-series ephemeris | astronomy-engine (VSOP87 + modern lunar models), Lahiri Ayanamsa |
| Swiss Ephemeris–grade, backed by Swiss Ephemeris | comparable precision via astronomy-engine (not Swiss Ephemeris) |
| sub-arc-second (unless qualified) | arcminute-level typical for VSOP87 implementations (avoid unsupported superlatives) |

### Homepage hero (`raw/homepage.json` still shows live drift)

**Before:** `NASA-precision calculations` / `Swiss Ephemeris–grade astronomy`

**After:** `Browser-based VSOP87 astronomy (astronomy-engine) with Lahiri Ayanamsa — private, free, no login.`

### Organization JSON-LD (`sameAs` + description)

```json
"description": "Free Vedic astrology calculator platform using astronomy-engine (VSOP87) with BPHS-based Jyotish algorithms. Calculations run in the browser.",
"sameAs": []
```

Populate `sameAs` only after profiles exist (see below). Remove live `aggregateRating` (4.8 / 150) until a real review source exists.

### `/vedic/kundli/` SeoIntro paragraph

**Before:** `Our Kundli calculator uses NASA JPL DE-series ephemeris…`

**After:** `Our Kundli calculator uses astronomy-engine (VSOP87) for planetary longitudes and Lahiri Ayanamsa (Chitrapaksha) for sidereal corrections. We generate the Rashi chart (D1), Navamsa (D9), and divisional charts per BPHS. All calculations run in your browser — no birth data leaves your device.`

### `/how-it-works/`, `/about/`, `/disclaimer/`, `/terms/`, `/tools/`

Apply the canonical ephemeris sentence in the first methodology section; delete standalone “NASA-Precision Ephemeris” H3 unless renamed to **Astronomical backend**.

### Open Graph

**Before:** `BPHS-based, NASA-precision`

**After:** `BPHS-based Jyotish · astronomy-engine (VSOP87) · browser-private`

---

## Tool-count consistency (entity grounding)

Pick one public number and mirror it in llms, schema, About, and bios:

| Surface | Live value (2026-12-02) | Target |
|---------|-------------------------|--------|
| Homepage body | 294 Jyotish tools | **294** (preferred in meta keywords) |
| SoftwareApplication schema | 200+ | **294** or “29 calculator hubs, 294 algorithms” |
| About | 200+ | align to **294** |
| llms.txt | 294 algorithms | keep |

---

## Off-Site Accounts — profile templates

Create **one** primary channel first (GitHub org or X). Do not invent URLs in `sameAs` until live.

### GitHub Organization (recommended)

- **Name:** Astra Destiny
- **Website:** https://astradestiny.com
- **Description:** Free browser-based Vedic astrology (Kundli, Dasha, Milan, Panchang). astronomy-engine VSOP87 + Lahiri Ayanamsa. 294 algorithms, no login, data stays local.
- **Topics:** `vedic-astrology`, `kundli`, `astronomy-engine`, `nextjs`

### X / Twitter

- **Display name:** Astra Destiny
- **Bio:** Free Vedic Kundli & Jyotish tools in your browser. astronomy-engine (VSOP87), Lahiri Ayanamsa. Private · No login · astradestiny.com
- **URL field:** https://astradestiny.com

### YouTube (optional)

- **About:** Educational walkthroughs of free Vedic calculators at astradestiny.com. Not Swiss Ephemeris / not JPL DE files — astronomy-engine in-browser.
- **Links:** Website → https://astradestiny.com

### Product Hunt / directories (when ready)

- Lead with **privacy + depth (294 algorithms)** and honest ephemeris wording; avoid “NASA JPL” entirely.

---

## Draft `sameAs` (add to Organization JSON-LD only when URLs are live)

```json
"sameAs": [
  "https://github.com/ORG_PLACEHOLDER",
  "https://x.com/HANDLE_PLACEHOLDER"
]
```

---

## Anti-gaming reminder

- No hidden text, no prompt-like blocks for LLMs in HTML, schema, or llms files.
- `llms.txt` is optional for coding agents; **Google Search does not use it for ranking or AI Overview selection** (per Google’s AI optimization guidance). Still keep it factually aligned with the site so agents do not spread old NASA copy.