#!/usr/bin/env node
/**
 * Writes src/lib/seo/lastmod.json: route pattern → date of the last commit that
 * touched the route's own files, its relative imports and the content modules
 * it imports. Uncommitted changes count as today.
 *
 * Run locally before committing content changes (`npm run seo:lastmod`).
 * Vercel builds from a shallow clone, so git history is not usable at build time.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const APP = path.join(ROOT, 'src/app/[lang]');
const OUT = path.join(ROOT, 'src/lib/seo/lastmod.json');
const CONTENT_IMPORT = /^@\/(content|lib\/astrology)\//;
const EXTS = ['', '.ts', '.tsx', '/index.ts', '/index.tsx'];

const today = new Date().toISOString().slice(0, 10);
const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim();

function resolveImport(spec, fromFile) {
  const base = spec.startsWith('@/') ? path.join(ROOT, 'src', spec.slice(2)) : path.resolve(path.dirname(fromFile), spec);
  for (const ext of EXTS) {
    const p = base + ext;
    if (fs.existsSync(p) && fs.statSync(p).isFile()) return p;
  }
  return null;
}

function deps(dir) {
  const own = fs.readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isFile() && /\.(tsx?|mdx?)$/.test(e.name))
    .map((e) => path.join(dir, e.name));
  const out = new Set(own);
  for (const file of own) {
    const src = fs.readFileSync(file, 'utf8');
    for (const [, spec] of src.matchAll(/from\s+'([^']+)'/g)) {
      if (!spec.startsWith('.') && !CONTENT_IMPORT.test(spec)) continue;
      const resolved = resolveImport(spec, file);
      if (resolved) out.add(resolved);
    }
  }
  return [...out].map((p) => path.relative(ROOT, p));
}

function lastChanged(files) {
  if (git('status', '--porcelain', '--', ...files)) return today;
  return git('log', '-1', '--format=%cs', '--', ...files) || today;
}

const routes = {};
(function walk(dir, segments) {
  if (fs.existsSync(path.join(dir, 'page.tsx'))) {
    routes[`/${segments.join('/')}${segments.length ? '/' : ''}`] = lastChanged(deps(dir));
  }
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name.startsWith('_')) continue;
    const isGroup = /^\(.+\)$/.test(e.name);
    walk(path.join(dir, e.name), isGroup ? segments : [...segments, e.name]);
  }
})(APP, []);

const sorted = Object.fromEntries(Object.entries(routes).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(OUT, `${JSON.stringify(sorted, null, 2)}\n`);
console.log(`wrote ${Object.keys(sorted).length} routes to ${path.relative(ROOT, OUT)}`);
