#!/usr/bin/env node
// Prints the page graph's cluster lookup as JSON for scripts/seo/gsc-by-locale.py:
// { locales: [...], clusters: { [id]: { name, tools, articles, hub, programmaticPrefixes } } }
import { createJiti } from 'jiti';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const jiti = createJiti(import.meta.url, { alias: { '@': resolve(root, 'src') } });

const { CLUSTERS } = await jiti.import(resolve(root, 'src/lib/seo/page-graph/clusters.ts'));
const { SITE_LOCALES } = await jiti.import(resolve(root, 'src/lib/i18n/locales.ts'));

const clusters = Object.fromEntries(
  CLUSTERS.map((c) => [
    c.id,
    { name: c.name.en, hub: c.hub, tools: c.tools, articles: c.articles, programmaticPrefixes: c.programmaticPrefixes },
  ]),
);

process.stdout.write(JSON.stringify({ locales: SITE_LOCALES, clusters }));
