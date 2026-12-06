# Western (tropical) tools — day-60 decision gate

Localization deploy: 2026-12-06. Decision date: **2027-02-04** (day 60) or later.

## How to decide

1. Export Search Console "Performance on Search" for the last 3 months (it must cover at least 8 weeks after the deploy).
2. Run `npm run seo:gsc -- <export-dir>`.
3. Read the **Western-tools gate** table at the end of `seo/gsc-<date>.md`.

A language is **APPROVE** when both hold:

- at least **500** impressions on Western-intent queries (birth/natal chart, moon sign, rising sign, compatibility, horoscope in that language), and
- those queries are at least **30%** of the language's astrology-term impressions (Western + Vedic).

Queries that also contain a Vedic marker (kundli, nakshatra, védica, sideral, Devanagari, インド占星術, 베딕…) count as Vedic. Matrix of Destiny queries are excluded. Thresholds live in `scripts/seo/gsc-by-locale.py` (`WESTERN_GATE_MIN_IMPRESSIONS`, `WESTERN_GATE_MIN_SHARE`).

## If a language is approved

Build tropical tools for that language only, as separate pages that never reuse the sidereal Vedic URLs:

- birth chart (carta natal / mapa astral / thème astral)
- moon sign
- rising sign (ascendant)
- zodiac compatibility

Each needs native title, intro and 3+ FAQs to pass the localization gate, plus links from the language's horoscope hub. ja/ko Western tools ship only if their own row is APPROVE.

## If held

Keep investing in the sidereal pages that already earn clicks and re-run the gate at day 90.

## Baseline (export 2026-11-14 → 2026-12-04)

| Language | Western-intent impressions | Share | Verdict |
|---|---:|---:|---|
| pt | 0 | 0% | HOLD |
| es | 0 | 0% | HOLD |
| en | 39 | 85% | HOLD (mostly synastry calculator queries) |
| fr | 1 | — | HOLD |
| ja | 0 | 0% | HOLD |
| ko | 0 | 0% | HOLD |

Current es/pt/fr/ja/ko demand is for Vedic tools (varshphal, navamsa, shadbala, jaimini, upapada), which is why those were localized first.
