#!/usr/bin/env node
// Writes seo/link-graph-<date>.md from the typed page graph.
// Usage: npm run seo:audit
import { createJiti } from 'jiti';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const jiti = createJiti(import.meta.url, { alias: { '@': resolve(root, 'src') } });

const { auditGraph, auditMarkdown } = await jiti.import(resolve(root, 'src/lib/seo/page-graph/audit.ts'));

const date = new Date().toISOString().slice(0, 10);
const result = auditGraph();
const out = resolve(root, `seo/link-graph-${date}.md`);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, auditMarkdown(result, date));

console.log(`Wrote ${out}`);
console.log(
  `orphans=${result.orphans.length} broken=${result.brokenTargets.length} cross-language=${result.crossLanguage.length} ` +
    `noindex-targets=${result.toNoindex.length} hreflang=${result.nonReciprocalHreflang.length} below-range=${result.outOfRange.length}`,
);
