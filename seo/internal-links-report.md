# Internal links report

Run: 2026-12-07 | Method: Ahrefs-style link opportunities (unlinked mentions of each page's terms on other indexable pages), crawled from the production build | Pages crawled: 306 (en + hi indexable)

Unlinked-mention opportunities: **606 before → 390 after**.

Links are added by `createProseLinker` (`src/lib/seo/prose-links.tsx`): first mention of a curated term per page, one link per target, at most 4 per page, never to the page itself, only to targets indexable in the page's locale. Applied to:

- `/astrology/[planet-in-house]/` (108 pages)
- `/nakshatras/[slug]/` (27 pages)
- `/learn/[cluster]/` (pillar guides, skips tools/articles the page already lists)
- `/rashifal/[rashi]/` FAQ answers and `/rashifal/2027/[rashi]/` summary + FAQs (en + hi)

| Target | In-content inbound before | After |
| --- | --- | --- |
| /vedic/navamsa/ | 10 | 61 |
| /vedic/sade-sati/ | 28 | 59 |
| /vedic/muhurta/ | 11 | 39 |
| /vedic/dashas/ | 133 | 161 |
| /vedic/mangal-dosha/ | 9 | 21 |
| /hi/vedic/transits/ | 18 | 42 |

## Left unlinked on purpose

- Generic words: "remedies" (49), "longevity"/"Maraka" → /vedic/health/ (41), "transits" (40). Most mentions are not about the target page.
- "north node" on Rahu pages → Western North Node calculator: mixes Vedic and Western systems.
- Rashifal "Jupiter in the 8th house" → planet-in-house articles: rashifal counts houses from the Moon sign for transits; the articles are natal placements from the lagna.
- "Kundli / Kundli Milan / Panchang" in the shared "Every Astra Destiny calculator (…)" boilerplate on Western and numerology tools.

## Next

- Tool-page education (`SeoIntro`, `LocalizedEducation`) is client-rendered; adding the linker there needs a client-safe indexable-target list.
- Re-run: start a production server on :3456 and run the crawler (`/tmp/linkopp.py` during this run).
