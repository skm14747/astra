# FAQPage JSON-LD policy (Astra Destiny)

**Decision (2026-12-02):** Do **not** emit `FAQPage` JSON-LD sitewide.

## Why

Google retired FAQ rich results for most sites (May 2026). Leftover `FAQPage` schema has no SERP benefit and can add structured-data noise.

## What we keep

- Visible `ToolFaqs` (and equivalent FAQ UI) for users and AdSense valuable-content prose.
- FAQ copy in `VEDIC_SEO` / tool SEO objects for rendering those visible blocks.

## Implementation

`FAQJsonLd` in `src/components/seo/JsonLd.tsx` returns `null`. Call sites may remain; they are no-ops until policy changes.

## Do not

- Reintroduce `FAQPage` for Google SERP benefit.
- Remove visible FAQ sections when gating schema.
