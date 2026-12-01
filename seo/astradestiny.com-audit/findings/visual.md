# Visual & Above-the-Fold Audit — https://astradestiny.com/

**Captured:** 2026-12-02  
**Engine:** Playwright Chromium (`claude-seo` capture) + Chrome DevTools DOM measurement  
**Sandbox:** `sandbox: true` (Chromium sandbox enabled for render capture)

## Screenshots

| Viewport | File |
|----------|------|
| Desktop 1920×1080 | `screenshots/astradestiny_com_desktop.png` |
| Laptop 1366×768 | `screenshots/astradestiny_com_laptop.png` |
| Tablet 768×1024 | `screenshots/astradestiny_com_tablet.png` |
| Mobile 375×812 | `screenshots/astradestiny_com_mobile.png` |

## Executive summary

The homepage delivers a **clear, high-contrast hero** with a single H1 (“Free Vedic Astrology Calculator & Kundli”), strong value proposition, and two hero CTAs on desktop. **No display ads render on first paint** (only cookie/consent copy references Google AdSense). The **GDPR consent bar is the main ATF friction**: on mobile it covers the bottom ~25% of the viewport and **overlaps the primary hero CTA**; on desktop it sits at the bottom without blocking hero actions. Several **header utility controls and the consent “Privacy Policy” link fall below WCAG 2.2 AA minimum target size (24×24 CSS px)**.

---

## Above-the-fold clarity

### Desktop (1920×1080)

| Element | In viewport? | Notes |
|---------|--------------|-------|
| H1 | Yes | Top ≈243px; full headline visible |
| Supporting copy (294 algorithms…) | Yes | Centered under H1 |
| Primary CTA “✦ Create Your Birth Chart” | Yes | ≈283×60px at y≈654 |
| Secondary CTA “View Today’s Panchang →” | Yes | ≈243×53px beside primary |
| Nav + “Create Birth Profile” | Yes | Full mega-nav visible |
| Cookie consent bar | Yes (footer) | y≈1029; does not cover hero CTAs |
| Ad iframes / `adsbygoogle` | No | 0 ad containers detected at load |

**Assessment:** Strong search-intent alignment and dual CTAs visible without scroll. Visual hierarchy (gradient H1 → body copy → CTAs) is clear on dark starfield background.

### Mobile (375×812)

| Element | In viewport? | Notes |
|---------|--------------|-------|
| H1 | Yes | Top ≈231px; multi-line, readable |
| Hero subcopy | Partial | Truncated by consent overlay at bottom |
| Header “+ ✦ Create Birth Profile” | Yes | Competes with in-hero primary CTA |
| Primary CTA “✦ Create Your Birth Chart” | Partial | y≈739; **obscured/overlapped by consent bar** |
| Secondary “View Today’s Panchang →” | No | y≈815 (just below fold) |
| Hamburger / Settings | Yes | 44×44px touch targets |
| Cookie consent | Yes | Full-width bottom sheet; Allow/Decline + policy text |

**Assessment:** Value prop is clear, but **mobile SXO suffers** because the consent layer hides the main conversion button and pushes the Panchang CTA below the fold.

### Tablet (768×1024)

H1 and both hero CTAs visible; consent bar at bottom (similar to desktop). Nav collapses to hamburger + utilities (see `astradestiny_com_tablet.png`).

---

## Consent / ads overlays

- **Consent:** Persistent bottom banner on all viewports. Copy: cookies, analytics, **Google AdSense**; privacy reassurance about birth data staying in-browser.
- **Controls:** `Allow` (purple filled), `Decline` (outlined), `Privacy Policy` link.
- **Mobile impact:** High — banner height consumes ~180–200px; `consent_obscures_hero_cta: true` in DOM measurement.
- **Desktop impact:** Low — banner is thin footer strip; hero CTAs remain fully clickable.
- **Ads:** No visible ad slots, iframes, or `ins.adsbygoogle` in DOM at first load (pre-consent). AdSense may load only after “Allow” (not tested post-interaction).

---

## WCAG 2.2 AA touch targets (SC 2.5.8 — 24×24 CSS px minimum)

Measurements from live DOM (`getBoundingClientRect`) on in-viewport controls.

### Failures (&lt; 24×24)

| Control | Viewport | Size (W×H) | Location |
|---------|----------|------------|----------|
| Privacy Policy (consent) | Desktop + mobile | 85×**15** | Consent bar |

### Passes WCAG 24×24 but below 48×48 mobile usability guideline

| Control | Viewport | Size (W×H) | Location |
|---------|----------|------------|----------|
| Decrease / Increase font size | Desktop | 30×30 | Header utility cluster |
| Change language | Desktop | 30×30 | Header |
| Switch to light mode | Desktop | 30×30 | Header |
| Settings | Desktop | 35×35 | Header |
| Allow (consent) | Desktop | 69×36 | Consent bar |
| Allow (consent) | Mobile | 69×44 | Consent bar (width &lt; 48) |
| Decline (consent) | Mobile | 83×44 | Acceptable width; height 44 |
| Logo link “✦ Astra” | Desktop | 81×34 | Header (height &lt; 48) |
| Create Birth Profile (header) | Desktop | 189×36 | Header |

### Mobile header (good)

- Settings, menu button: **44×44px** (meets common mobile target size).
- Skip link: **44×44px** (off-screen position top/left −1 is expected for skip pattern).

### Spacing

Desktop utility icon cluster (A− / A+ / EN / theme / settings) is **tightly packed** (~30px controls with minimal gutter). Each control individually meets 24×24, but **adjacent 30px targets** may still be hard to use for motor-impaired users; consider 8px+ spacing or 44px hit areas.

---

## Layout & responsiveness

| Check | Desktop | Mobile |
|-------|---------|--------|
| Horizontal scroll | No (`scrollWidth` 1195 vs 1200) | No (`scrollWidth` 375) |
| H1 readable without zoom | Yes (serif display, high contrast) | Yes |
| Navigation pattern | Full horizontal nav | Hamburger + condensed header CTA |
| Overlapping elements | None observed | Consent overlaps hero CTA |
| Images / zodiac row | Decorative arc above H1 | Same; not interactive (text glyphs) |

---

## Accessibility tree notes (rendered DOM)

- **H1 in AX tree:** `"Free Vedic Astrology Calculator & Kundli"` (`role: heading`).
- **Consent buttons:** `Allow`, `Decline` exposed as buttons; policy as link.
- **Console:** GTM script blocked by CSP (`script-src` does not allow googletagmanager.com) — does not affect visual ATF but may impact analytics loading in strict environments.

---

## Prioritized recommendations

1. **P0 — Mobile consent vs. CTA:** Use a compact consent strip, delay non-essential banner until after first interaction, or add bottom padding to hero so “Create Your Birth Chart” sits fully above the banner; ensure Panchang CTA is visible or moved into header on small screens.
2. **P1 — Privacy Policy link:** Increase clickable area to ≥24px height (e.g. `min-height: 24px`, `padding`, or `inline-block`).
3. **P1 — Header utilities (desktop):** Expand hit targets to 44×44 or add padding; widen spacing between A−/A+/language/theme controls.
4. **P2 — Consent Allow button:** On mobile, widen to ≥48px for Google/mobile-usability alignment.
5. **P2 — Duplicate CTAs on mobile:** “Create Birth Profile” in header + “Create Your Birth Chart” in hero may split attention; consider hiding header CTA on xs breakpoints when hero CTA is present.

---

## Supplementary

Structured metrics for the parent audit bundle: `findings/visual.json`.