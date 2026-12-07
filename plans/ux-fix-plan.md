# UX fix plan — correctness, reading, navigation, languages

Source: live review of astradestiny.com on 2026-12-06 (desktop 1440, English and `/hi`, `/ja`, `/es`), plus a comparison of all 996 interface strings across 8 locales. The review findings are in the canvas `ux-review.canvas.tsx`.

Not covered by the review and still to test: Kundli Milan end to end, real phone widths (390 and 360), light theme, and Nepali, Portuguese, French, and Korean pages in a browser.

## Order of work

| Phase | Theme | Priority | Size | Depends on |
|---|---|---|---|---|
| 0 | Guardrail tests | P0 | S | — |
| 1 | Correct birth time and today's place | P0 | L | 0 |
| 2 | Birth form and kundli result | P1 | L | 1 |
| 3 | Navigation by job and homepage | P1 | M | — |
| 4 | Cross-language | P1 | L | 0 (4.1–4.2 can run beside 1) |
| 5 | Visual pass | P2 | M | 2, 3 |

Sizes: S is under half a day, M is 1–2 days, L is 3–5 days.

Suggested PRs, each shippable alone: (1) timezone and profile migration, (2) today's place, (3) birth form, (4) domain names and date formatting, (5) leftover strings and fonts, (6) kundli result, (7) navigation and homepage, (8) visual pass.

## SEO guardrails for every phase

- The server-rendered `<h1>` from each tool `layout.tsx` (`ToolSsrHeading`) stays unchanged. Only the duplicate client `<h2>` page title is removed (Phase 2.4). This is a deliberate exception to the "no heading changes" rule in `UNSLOP_IMPLEMENTATION_PLAN.md`.
- `SeoIntro`, `ToolFaqs`, the "what you get" sections, breadcrumbs, and JSON-LD stay server-visible.
- No URL, canonical, or hreflang changes. Western and numerology pages keep their current indexing until the day-60 gate in `seo/western-gate.md` (2027-02-04).
- The homepage `ItemList` JSON-LD must keep matching links that are visible on the page (Phase 3.3).
- `npm test` (including `seo-regression.test.ts`) and `npm run build` pass for each PR.

---

## Phase 0 — Guardrail tests

Write these first so later phases fail loudly.

| Test file | Asserts |
|---|---|
| `src/__tests__/zoned-time.test.ts` | Birth time conversion returns the same UTC instant under `TZ=Asia/Kolkata`, `TZ=Europe/London`, and `TZ=America/New_York` (see 1.1 cases) |
| `src/__tests__/domain-names.test.ts` | Tithi (30), yoga (27), karana (11), paksha (2), masa (12), and rashi abbreviation (12) tables exist for all 8 locales, and `hi`/`ne` values contain Devanagari |
| `src/__tests__/i18n-parity.test.ts` | Any locale value identical to English is in an explicit allowlist (brand, Sanskrit proper nouns, Western-gated keys) |
| `src/__tests__/nav-labels.test.ts` | Header labels stay within a 16-character budget in every locale |

Add a `test:tz` script that runs the zoned-time suite under all three `TZ` values.

---

## Phase 1 — Correct birth time and today's place (P0)

### 1.1 Birth time in the birth city's timezone

**Problem.** `profileToBirthData` and `profileToDate` in `src/hooks/useProfileChart.ts`, and the two `generateKundli` calls at lines 34–35 of `src/app/[lang]/vedic/compatibility/page.tsx`, build `new Date(y, m - 1, d, hr, min)`. That interprets the time in the viewer's zone. `ProfileModal` stores `Intl…timeZone` (the browser) in `profile.timezone`, and nothing reads it. The Matrix pages use the date only and are unaffected.

**Changes**

1. Add a coordinate-to-zone lookup that runs in the browser, such as `@photostructure/tz-lookup` (MIT, about 70 KB, offline). Load it lazily inside the profile form so it stays out of the main bundle.
2. New `src/lib/time/zoned.ts`:
   - `zonedWallTimeToUtc(dateISO, timeHHMM, timeZone): Date`, which applies the `Intl.DateTimeFormat` offset twice so DST and historical offsets resolve from the browser's IANA data
   - `zoneLabel(timeZone, at: Date, lang): string`, for example "India Standard Time (UTC+5:30)", using `timeZoneName: 'longGeneric'`
3. `src/lib/profile/types.ts`: add `birthTimeZone: string`, `timeKnown: boolean`, and `schemaVersion: 2`. Keep `timezone` read-only for migration.
4. `useProfileChart.ts`: both helpers use `zonedWallTimeToUtc(profile.dateOfBirth, profile.timeOfBirth, profile.birthTimeZone)`. Export one `profileInstant(profile)` and use it from `compatibility/page.tsx` as well.
5. Profile form: when a city is selected, resolve `birthTimeZone` and show the zone label under the city field, replacing the raw `25.3719°N, 82.9414°E` line.

**Migration.** In `src/lib/profile/context.tsx`, on load, fill `birthTimeZone` for any profile that lacks it, using its latitude and longitude. If the new zone differs from the stored `timezone`, compute the lagna both ways. If the lagna changed, set `needsReview` and show a one-time notice on the kundli and in the profile menu that names the birth city's zone and the old and new lagna, for example "This chart now uses Varanasi's time zone. Lagna changed from Capricorn to Sagittarius." The notice is dismissible and the data is never silently rewritten.

**Acceptance cases**

| Input | Expected UTC |
|---|---|
| Varanasi, 1990-01-15 06:00 | 1990-01-15 00:30 |
| Kolkata, 1943-06-01 06:00 (war time, +6:30) | 1943-05-31 23:30 |
| Kathmandu, 2000-03-01 06:00 (+5:45) | 2000-03-01 00:15 |
| New York, 1995-07-04 06:00 (DST) | 1995-07-04 10:00 |

The same lagna must render in a browser set to London and one set to India.

### 1.2 Today's place separate from the birth place

**Problem.** Panchang, muhurta, hora, and choghadiya use `activeProfile.latitude/longitude/city` when a profile exists, so today's Rahu Kaal follows the birth city. Times are formatted in the browser zone, which is wrong whenever the place and viewer differ. The label renders the city twice ("Varanasi, Uttar Pradesh · Varanasi, Uttar Pradesh").

**Changes**

1. New `src/lib/place/context.tsx` exposing `todayPlace { label, latitude, longitude, timeZone, source: 'manual' | 'geo' | 'default' }`, stored in `astra-today-place`. Resolution order is manual, then geolocation, then `panchangPlace(locale)` from `src/lib/seo/panchang-locale.ts`, which already gives Delhi, or Kathmandu for `ne`.
2. Switch these pages from `activeProfile` to `todayPlace`: `vedic/panchang`, `vedic/muhurta`, `vedic/hora`, `vedic/choghadiya`, `components/shared/TopBar.tsx`, and the homepage "today" strip (3.3). `embed/panchang` keeps its query parameters. Transits and sade sati keep using the natal chart.
3. A place chip on those pages: "Today in New Delhi · Change", which opens the city search plus "Use my location". Show one label, never the city twice.
4. Every time on those pages is formatted with `timeZone: todayPlace.timeZone` (via 4.2), not the browser zone.

**Acceptance.** Creating a Varanasi profile leaves panchang on the geolocated or default place. Changing today's place leaves the profile unchanged. A browser in London viewing New Delhi shows New Delhi sunrise times.

### 1.3 Honest form defaults and unknown birth time

1. Date and time start empty, not 15 Jan 1990 and 06:00. The submit button explains what is missing instead of only greying out.
2. "I don't know my birth time" sets `timeKnown: false` and stores 12:00 local time.
3. When `timeKnown` is false, the kundli renders a Chandra kundli (Moon sign as the first house, a standard Jyotish fallback), labeled as such. The lagna card says the lagna needs a birth time. Lagna-dependent pages (navamsa, divisional, KP, houses, arudha, upapada, sthira/shoola/mandooka dashas, career by the 10th house) show a short notice with an "Add birth time" link.

---

## Phase 2 — Birth form and kundli result (P1)

### 2.1 Inline profile form

- Extract `src/components/shared/ProfileForm.tsx` from `ProfileModal.tsx`. The modal wraps the form for the header entry point.
- `EmptyState` on chart pages renders the form inline instead of a button that opens a modal. One create action per screen.
- Restyle `CitySearch` to match the other inputs. It currently uses `bg-zinc-800` and a 4 px radius while the rest of the form uses 12 px glass inputs.

### 2.2 City search results

- Build labels from `address.city || town || village`, then state, then country. Do not slice `display_name`, which shows postcodes.
- Send `Accept-Language` from the current locale (also 4.4). The placeholder comes from the dictionary.
- Keyboard: arrow keys move through results, Enter selects, Escape closes, and the list has `role="listbox"` and `aria-activedescendant`.

### 2.3 Kundli result as a reading

`src/app/[lang]/vedic/kundli/page.tsx`, `SouthIndianChart.tsx`, `NorthIndianChart.tsx`:

1. Show one chart at a time with an inline North/South toggle. The default `chartStyle` changes from `both` to `north-indian`. The `both` setting stays available.
2. Chart titles use `t('kundli.d1Title')` instead of the hardcoded `"D1 Rashi (South)"` and `"D1 Rashi (North)"`. Sign labels use a new `getRashiAbbr(index, lang)` instead of `RASHI_NAMES[i].slice(0, 3)`. "Asc" becomes a localized lagna marker (for example ल in Hindi).
3. The summary badges name the grahas: "Retrograde: Saturn" and "Combust: Saturn". Rahu and Ketu are always retrograde, so they are excluded from the count. The sample chart's "2 Retrograde" was only Rahu and Ketu.
4. Replace the `🔥` combust marker in the dignity column with a text badge from `t('kundli.combust')`.
5. Add a "Where to look next" block under the chart. It shows the current mahadasha and antardasha with end dates from `getCurrentDashaPeriod` (`src/lib/vedic/dashas.ts`) linked to `/vedic/dashas`, the 10th lord linked to `/vedic/career`, and navamsa linked to `/vedic/navamsa`.
6. The export buttons ("📥 Download PNG", "📋 Copy") use dictionary labels without emoji.

### 2.4 Remove repeated titles

- Remove the client `<h2>` that repeats the page name under the server `<h1>` on kundli (and the empty-state `<h2>` "Kundli"), and apply the same rule on panchang ("Daily Panchang" under "Today's Panchang"). Audit the other tool pages for the same pattern.
- `EmptyState` gets a `showTitle={false}` path for pages that already have a server heading.

---

## Phase 3 — Navigation by job and homepage (P1)

### 3.1 Header

- Replace the six hover groups in `Navbar.tsx` (`NAV_GROUPS`, 46 links) with four destinations that match `BottomTabs`: Chart (`/vedic/kundli`), Today (`/vedic/panchang`), Match (`/vedic/compatibility`), and All tools (`/tools`), plus search.
- If any dropdown remains, it opens on click and keyboard (`aria-expanded`, `aria-controls`, Escape closes, focus returns to the trigger). Today the trigger `<button>` has no `onClick` and opens only on `onMouseEnter`.
- The `⌘K` hint uses `t('app.kbHint')`, shows "Ctrl K" off macOS, and is hidden on touch devices.
- Delete `src/components/shared/Sidebar.tsx`. Nothing imports it.

### 3.2 Tools directory

- `/tools` becomes the one complete catalog, grouped by job, with a filter input.
- In non-English locales, Western, numerology, and Matrix tools appear only here, marked "English" (localized word) and kept out of the header and footer. This matches the Western gate. Confirm their locale routes use `englishOnlyPageMetadata` or the equivalent noindex rule.

### 3.3 Homepage

- Remove the inline `<footer>` in `src/app/[lang]/(home)/page.tsx` (lines 255–300). `SiteFooter` already renders from `[lang]/layout.tsx`, so the page currently has two footers.
- Replace the six equal feature cards, the 19-pill cloud, and the four Matrix cards with: the hero, three job cards (Chart, Today, Match), a live "today" strip (tithi, nakshatra, Rahu Kaal for `todayPlace`), and a compact text list of every tool.
- That compact list keeps all `ALL_TOOLS` links visible so the `ItemList` JSON-LD still matches the page.
- Hero subtitle: lead with what the reader gets. Move the algorithm count and VSOP87 to the methodology link.

---

## Phase 4 — Cross-language (P1)

### 4.1 One set of domain name tables

In `src/lib/vedic/domain-i18n.ts`, add `getTithiName`, `getPakshaName`, `getYogaName`, `getKaranaName`, `getMasaName`, and `getRashiAbbr`, using the existing `getWeekdayName` for vara.

- Merge the existing copies: `HI_TITHI_BASE` in `src/components/rashifal/Rashifal.tsx` and `NE_TITHI_BASE`/`neTithiName` in `src/lib/seo/panchang-locale.ts` both call the shared functions.
- Script per locale: Devanagari for `hi`/`ne`, IAST transliteration for `pt`/`es`/`fr`/`en`, katakana for `ja` (クリシュナ・トラヨーダシー), Hangul for `ko`. Nakshatra already follows this through `getNakshatraName`.
- Apply on `vedic/panchang`, `DatePanchangView`, `MonthPanchangView`, `vedic/muhurta`, `vedic/choghadiya`, `vedic/hora`, `embed/panchang`, and `PanchangSsrContent`. Today the panchang cards render `panchang.tithi.name`, `.paksha`, `.nakshatra.name`, and `.yoga.name` straight from the English constants.

### 4.2 Locale-aware dates and times

- New `src/lib/i18n/format.ts` with `intlLocale(lang)` (`en-IN`, `hi-IN`, `ne-NP`, `pt-BR`, `es-419`, `fr-FR`, `ja-JP`, `ko-KR`) and `fmtDate`, `fmtDateShort`, and `fmtTime(date, lang, timeZone)`.
- Digits: Latin digits for Hindi; Devanagari digits for Nepali, matching `toDevanagariDigits` on the Nepali date pages.
- Replace every hardcoded `'en-IN'`/`'en-US'` call: `vedic/panchang`, `muhurta`, `hora`, `choghadiya`, `report`, `predictions`, `saturn-return`, `embed/panchang`, `blog`, `blog/[slug]`, `DashaTimeline`, `TopBar`, `Navbar` (profile dates), `DatePanchangView`, and `PanchangSsrContent`.
- Add an ESLint `no-restricted-syntax` rule against `toLocale(Date|Time)?String('en-` so it does not come back.

### 4.3 Leftover hardcoded strings

Add keys to all 8 dictionaries with native phrasing (per `.cursor/rules/multilingual-content-style.mdc`) and use them in:

| Location | Current |
|---|---|
| `Navbar.tsx:394` | `⌘K search` (key `app.kbHint` already exists) |
| `Navbar.tsx:330`, `:426` | `More` |
| `Navbar.tsx:268` | `+ New Profile` (key `profile.createShort` already exists) |
| `Navbar.tsx:407` and aria labels | `Text`, `Open menu`, `Close menu`, `Site menu`, `Decrease font size`, `Change language`, `Switch to light mode` |
| `CitySearch.tsx:75` | `Search city...` |
| `DateTimePicker.tsx:35` | `Name` |
| `ExportButton` | `Download PNG`, `Copy` |
| Chart components | `D1 Rashi (South/North)`, `Asc`, `South Indian chart:` aria label |

### 4.4 Place names in the reader's language

`CitySearch` sends `Accept-Language` for the current locale and stores the label as shown. A profile created in Hindi keeps its Hindi label if the reader switches language later. This is acceptable for now and should be documented in code.

### 4.5 Type for each script

In `src/app/globals.css`:

- `[lang="ne"]` uses the same Devanagari stack as `[lang="hi"]`. Nepali currently falls through to Inter, which is loaded with only the Latin subset.
- `[lang="ja"]`: `"Hiragino Sans", "Yu Gothic UI", "Noto Sans JP", sans-serif`, plus `word-break: auto-phrase` so loanwords such as マトリックス stop breaking mid-word.
- `[lang="ko"]`: `"Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif`, plus `word-break: keep-all`.
- `.font-display` under `ja` and `ko` switches to the sans stack at weight 600. Playfair has no CJK glyphs.
- Body line height 1.8 for Devanagari, Japanese, and Korean.

### 4.6 Say which zodiac the chart uses

Japanese, Korean, Portuguese, Spanish, and French navigation promises a 星座チャート, ホロスコープ, 사주, mapa astral, carta natal, or thème astral. The chart is a Lahiri sidereal kundli.

- Add one sentence under the homepage hero and on the kundli result in those locales saying the chart uses the sidereal (Vedic) zodiac, where signs often fall one sign earlier than newspaper horoscopes. Keep the existing search terms and add the clarification next to them.
- Korean `home.hero.cta` "무료 사주 보기" promises Four Pillars (사주), which the site does not offer. Change it to a Vedic birth chart wording reviewed by a native speaker.
- Native-speaker review for `ja`, `ko`, `fr`, `es`, and `pt` before release.

### 4.7 Homepage title per locale

`src/app/[lang]/(home)/layout.tsx` returns only alternates and robots, so `/hi`, `/ja`, and `/es` keep the English document title. Add a localized `title` and `description` (Hindi with Devanagari, per the market rules), and extend `seo-regression.test.ts` to check them.

### 4.8 Header length

The four-item header from 3.1 uses new short keys (`nav.short.chart`, `nav.short.today`, `nav.short.match`, `nav.short.all`) so Spanish and Portuguese no longer render labels like "Carta Natal (Kundli)" and "Predicciones & Ciclos" in the bar. Covered by `nav-labels.test.ts`.

---

## Phase 5 — Visual pass (P2)

Follow `UNSLOP_IMPLEMENTATION_PLAN.md` and the Astra overrides in `.cursor/skills/unslop/SKILL.md`. Keep the night sky, nebula, gold accent, and Playfair. Additions from this review:

- The hero shows a real chart: today's sky (gochar) for `todayPlace` as a North Indian chart, computed client-side. No sample or invented data.
- Remove the `cosmic-orb` decorations, the `gradient-border` shimmer on cards, and the `drop-shadow` glow on feature-card and bottom-tab icons.
- Put the richness on the chart instead: heavier grid strokes, larger planet glyphs, a gold lagna house, and readable sign labels at 11 px or larger.
- Check every changed screen at 390 and 360 px.

---

## QA matrix before each release

| Flow | en | hi | ne | ja | es | pt | fr | ko |
|---|---|---|---|---|---|---|---|---|
| Create profile, view kundli | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Today's panchang without a profile | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Kundli Milan with two profiles | ✓ | ✓ | ✓ | — | ✓ | — | — | — |
| Keyboard-only navigation | ✓ | ✓ | — | — | — | — | — | — |

Also run each flow with the OS timezone set to Europe/London and to Asia/Kolkata, and run Lighthouse accessibility on the homepage, kundli, and panchang.

## Decisions

Settled on 2026-12-06:

1. **Default chart style.** North Indian for every locale. The `both` setting stays available.
2. **Timezone lookup.** `@photostructure/tz-lookup` in the browser, loaded only by the profile form.
3. **Hindi digits.** Latin digits. Nepali keeps Devanagari digits.
4. **Unknown birth time.** Chandra kundli, labeled as such.

Still open:

5. **Profile migration notice.** Show it only when the lagna changes (recommended), or for every migrated profile.
