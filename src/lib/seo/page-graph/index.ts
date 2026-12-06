import { SITE_LOCALES, type SiteLocale } from '@/lib/i18n/locales';
import { VEDIC_SEO } from '@/app/[lang]/vedic/seo';
import { CLUSTERS, CLUSTER_BY_ID } from './clusters';
import { CURATED_LINKS } from './links';
import { ANCHOR_VARIANTS, toolAnchor } from './anchors';
import { NODE_BY_ID, PAGE_NODES, localeUrl, nodeFor, shortTitle } from './nodes';
import type { LinkEdge, LinkPlacement, PageNode } from './types';
import { RASHIFAL_YEAR } from '@/lib/vedic/rashi-slugs';
import { VIVAH_YEAR } from '@/lib/vedic/vivah-year';

export type { ClusterId, LinkEdge, Localization, PageNode, PageType } from './types';
export { CLUSTERS, CLUSTER_BY_ID, clusterForPath } from './clusters';
export { PAGE_NODES, nodeFor, localeUrl } from './nodes';
export { GSC_PROTECTED_URLS, toolKeyForPath, toolLocalization, toolLocalizationParts } from './localization';
export { toolAnchor } from './anchors';

const MAX_RELATED_TOOLS = 5;
const MAX_TOOL_ARTICLES = 3;
const MAX_ARTICLE_TOOLS = 3;
const MAX_RELATED_ARTICLES = 5;

export interface GraphLink {
  path: string;
  url: string;
  anchor: string;
  description?: string;
}

function linkable(locale: SiteLocale, path: string, self?: string): PageNode | null {
  if (path === self) return null;
  const node = nodeFor(locale, path);
  return node && node.indexable ? node : null;
}

/** Natural anchor variants for a target: native short label, short title, full title. */
export function anchorVariants(node: PageNode): string[] {
  const variants = [
    toolAnchor(node.locale, node.path),
    shortTitle(node.title),
    ...(ANCHOR_VARIANTS[node.path]?.[node.locale] ?? []),
  ]
    .filter((v): v is string => Boolean(v))
    .map((v) => v.trim());
  return [...new Set(variants)];
}

/** Primary anchor (native short label, else short title) for navigation-style links. */
export function anchorFor(node: PageNode): string {
  return anchorVariants(node)[0];
}

function pickTargets(locale: SiteLocale, paths: string[], self: string, max: number): PageNode[] {
  const out: PageNode[] = [];
  const seen = new Set<string>();
  for (const p of paths) {
    if (seen.has(p)) continue;
    seen.add(p);
    const node = linkable(locale, p, self);
    if (!node) continue;
    out.push(node);
    if (out.length >= max) break;
  }
  return out;
}

function toLinks(locale: SiteLocale, paths: string[], self: string, max: number): GraphLink[] {
  return pickTargets(locale, paths, self, max).map((n) => ({ path: n.path, url: n.url, anchor: anchorFor(n), description: n.description }));
}

function vedicRelated(path: string): string[] {
  const seo = Object.values(VEDIC_SEO).find((s) => `${s.canonical}/` === path || s.canonical === path);
  return (seo?.relatedTools ?? []).map((t) => (t.href.endsWith('/') ? t.href : `${t.href}/`));
}

function clusterOf(path: string) {
  const node = nodeFor('en', path);
  return node?.cluster ? CLUSTER_BY_ID[node.cluster] : undefined;
}

const ARTICLE_TOOL_REVERSE: Map<string, string[]> = (() => {
  const map = new Map<string, string[]>();
  for (const [article, links] of Object.entries(CURATED_LINKS)) {
    for (const tool of links.tools ?? []) {
      if (!tool.startsWith('/vedic/') && !tool.startsWith('/matrix/') && !tool.startsWith('/tools/')) continue;
      if (!article.startsWith('/blog/') && !article.startsWith('/astrology/')) continue;
      map.set(tool, [...(map.get(tool) ?? []), article]);
    }
  }
  return map;
})();

function rawRelatedTools(locale: SiteLocale, path: string): PageNode[] {
  const curated = CURATED_LINKS[path]?.tools ?? [];
  const cluster = clusterOf(path);
  const isArticle = nodeFor('en', path)?.type === 'article';
  const candidates = [...curated, ...vedicRelated(path), ...(cluster?.tools ?? [])];
  return pickTargets(locale, candidates, path, isArticle ? MAX_ARTICLE_TOOLS : MAX_RELATED_TOOLS);
}

function rawRelatedArticles(locale: SiteLocale, path: string): PageNode[] {
  const curated = CURATED_LINKS[path]?.articles ?? [];
  const cluster = clusterOf(path);
  const isTool = nodeFor('en', path)?.type === 'tool';
  const reverse = ARTICLE_TOOL_REVERSE.get(path) ?? [];
  const candidates = [...curated, ...reverse, ...(cluster?.articles ?? [])];
  return pickTargets(locale, candidates, path, isTool ? MAX_TOOL_ARTICLES : MAX_RELATED_ARTICLES);
}

let anchorAssignments: Map<string, string> | null = null;

/**
 * Round-robin anchor variants per target across every source page (sorted by id),
 * so no single exact phrase dominates a target's contextual inbound links.
 */
function contextualAnchor(source: string, target: PageNode): string {
  if (!anchorAssignments) {
    const pairs = new Map<string, string[]>();
    const sources = PAGE_NODES.filter((n) => n.type === 'tool' || n.type === 'article').sort((a, b) => a.id.localeCompare(b.id));
    for (const s of sources) {
      for (const t of [...rawRelatedTools(s.locale, s.path), ...rawRelatedArticles(s.locale, s.path)]) {
        pairs.set(t.id, [...(pairs.get(t.id) ?? []), s.id]);
      }
    }
    anchorAssignments = new Map();
    for (const [targetId, srcs] of pairs) {
      const t = NODE_BY_ID.get(targetId);
      if (!t) continue;
      const variants = anchorVariants(t);
      srcs.forEach((s, i) => anchorAssignments!.set(`${s}>${targetId}`, variants[i % variants.length]));
    }
  }
  return anchorAssignments.get(`${source}>${target.id}`) ?? anchorFor(target);
}

function contextualLinks(locale: SiteLocale, path: string, targets: PageNode[]): GraphLink[] {
  const source = `${locale}:${path}`;
  return targets.map((t) => ({ path: t.path, url: t.url, anchor: contextualAnchor(source, t) }));
}

/** Same-language related calculators for a tool or article. */
export function relatedTools(locale: SiteLocale, path: string): GraphLink[] {
  return contextualLinks(locale, path, rawRelatedTools(locale, path));
}

/** Same-language explanatory articles for a tool, or related reading for an article. */
export function relatedArticles(locale: SiteLocale, path: string): GraphLink[] {
  return contextualLinks(locale, path, rawRelatedArticles(locale, path));
}

/** Pillar hub of the page's cluster, when indexable in this locale. */
export function pillarFor(locale: SiteLocale, path: string): GraphLink | null {
  const cluster = clusterOf(path);
  if (!cluster || cluster.hub === path) return null;
  const node = linkable(locale, cluster.hub);
  return node ? { path: node.path, url: node.url, anchor: CLUSTER_BY_ID[cluster.id].name[locale] } : null;
}

/** Tools and articles listed on a cluster pillar page. */
export function clusterMembers(locale: SiteLocale, clusterId: PageNode['cluster']): { tools: GraphLink[]; articles: GraphLink[] } {
  if (!clusterId) return { tools: [], articles: [] };
  const c = CLUSTER_BY_ID[clusterId];
  return {
    tools: toLinks(locale, c.tools, c.hub, Infinity),
    articles: toLinks(locale, c.articles, c.hub, Infinity),
  };
}

/** Indexable pillar hubs in this locale, in cluster order. */
export function pillarLinks(locale: SiteLocale): GraphLink[] {
  return toLinks(locale, CLUSTERS.map((c) => c.hub), '', Infinity).map((l) => ({
    ...l,
    anchor: CLUSTERS.find((c) => c.hub === l.path)?.name[locale] ?? l.anchor,
  }));
}

export interface Crumb {
  name: string;
  /** English (locale-free) path; renderers add the locale prefix. */
  path: string;
}

/**
 * Breadcrumb trail for a tool: Home → /vedic/ hub (Vedic tools) → cluster pillar → page.
 * Hub and pillar levels appear only when indexable in the locale.
 */
export function breadcrumbTrail(locale: SiteLocale, path: string, label: string, labels: { home: string; vedicHub: string }): Crumb[] {
  const trail: Crumb[] = [{ name: labels.home, path: '/' }];
  if (path.startsWith('/vedic/') && path !== '/vedic/' && linkable(locale, '/vedic/')) {
    trail.push({ name: labels.vedicHub, path: '/vedic/' });
  }
  const pillar = pillarFor(locale, path);
  if (pillar) trail.push({ name: pillar.anchor, path: pillar.path });
  trail.push({ name: label, path });
  return trail;
}

/** Whether a page should be indexed in a locale. Unknown pages fall back to English-only. */
export function isIndexable(locale: SiteLocale, path: string): boolean {
  const node = nodeFor(locale, path);
  if (node) return node.indexable;
  return locale === 'en';
}

/** hreflang map containing only indexable equivalents (plus x-default → English). */
export function alternates(path: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of SITE_LOCALES) {
    const node = nodeFor(locale, path);
    if (node?.indexable) languages[locale] = node.url;
  }
  if (languages.en) languages['x-default'] = languages.en;
  return languages;
}

function edge(from: PageNode, to: GraphLink, placement: LinkPlacement): LinkEdge {
  return { from: from.id, to: `${from.locale}:${to.path}`, anchor: to.anchor, placement };
}

/**
 * Paths linked from the site-wide Navbar and SiteFooter (rendered on every page).
 * Keep in sync with `NAV_GROUPS` in Navbar.tsx and the lists in SiteFooter.tsx.
 */
export const SITE_NAV_PATHS: readonly string[] = [
  '/vedic/kundli/', '/vedic/compatibility/', '/vedic/dashas/', '/vedic/panchang/', '/vedic/nakshatra/',
  '/vedic/mangal-dosha/', '/vedic/kaal-sarp-dosha/', '/vedic/navamsa/', '/vedic/sade-sati/',
  '/vedic/choghadiya/', '/vedic/yogas/', '/vedic/muhurta/', '/vedic/divisional/', '/vedic/transits/',
  '/tools/', '/blog/', '/how-it-works/', '/horoscope/today/', '/rashifal/', '/vedic/',
  '/astrology/', '/nakshatras/', '/tools/numerology/',
];

const PROGRAMMATIC_TOOL_LINKS: Record<string, string[]> = {
  '/astrology/': ['/vedic/kundli/', '/vedic/shadbala/', '/vedic/dashas/'],
  '/nakshatras/': ['/vedic/nakshatra/', '/vedic/compatibility/', '/vedic/kundli/'],
};

const yearHub = `/rashifal/${RASHIFAL_YEAR}/`;
const vivahPage = `/vivah-muhurat/${VIVAH_YEAR}/`;

function rashifalKindOf(path: string): 'daily' | 'yearly' | null {
  if (path.startsWith(yearHub) && path !== yearHub) return 'yearly';
  if (/^\/rashifal\/[a-z]+\/$/.test(path)) return 'daily';
  return null;
}

function rashifalPaths(locale: SiteLocale, kind: 'daily' | 'yearly'): string[] {
  return PAGE_NODES.filter((n) => n.locale === locale && n.type === 'programmatic' && rashifalKindOf(n.path) === kind).map((n) => n.path);
}

function buildEdges(): LinkEdge[] {
  const edges: LinkEdge[] = [];
  for (const node of PAGE_NODES) {
    const { locale, path } = node;
    if (node.type === 'tool' || node.type === 'article') {
      for (const l of relatedTools(locale, path)) edges.push(edge(node, l, 'related-tools'));
      for (const l of relatedArticles(locale, path)) edges.push(edge(node, l, 'related-articles'));
      const pillar = pillarFor(locale, path);
      if (pillar) edges.push(edge(node, pillar, 'breadcrumb'));
    }
    if (node.type === 'pillar' && node.cluster) {
      const m = clusterMembers(locale, node.cluster);
      for (const l of [...m.tools, ...m.articles]) edges.push(edge(node, l, 'hub'));
    }
    if (path === '/') {
      for (const l of pillarLinks(locale)) edges.push(edge(node, l, 'hub'));
      for (const l of toLinks(locale, [...SITE_NAV_PATHS], path, Infinity)) edges.push(edge(node, l, 'nav'));
    }
    if (path === '/vedic/') {
      const vedicTools = PAGE_NODES.filter((n) => n.locale === locale && n.path.startsWith('/vedic/') && n.type === 'tool').map((n) => n.path);
      for (const l of [...pillarLinks(locale), ...toLinks(locale, vedicTools, path, Infinity)]) edges.push(edge(node, l, 'hub'));
    }
    if (path === '/tools/') {
      const tools = PAGE_NODES.filter((n) => n.locale === locale && n.type === 'tool').map((n) => n.path);
      for (const l of toLinks(locale, tools, path, Infinity)) edges.push(edge(node, l, 'hub'));
      for (const l of toLinks(locale, ['/astrology/', '/nakshatras/'], path, 2)) edges.push(edge(node, l, 'hub'));
    }
    if (path === '/blog/') {
      const posts = PAGE_NODES.filter((n) => n.locale === locale && n.path.startsWith('/blog/') && n.type === 'article').map((n) => n.path);
      for (const l of toLinks(locale, posts, path, Infinity)) edges.push(edge(node, l, 'hub'));
    }
    if (path === '/rashifal/' || path === '/horoscope/today/') {
      for (const l of toLinks(locale, [...rashifalPaths(locale, 'daily'), yearHub, '/vedic/kundli/'], path, Infinity)) edges.push(edge(node, l, 'hub'));
    }
    if (path === yearHub) {
      for (const l of toLinks(locale, [...rashifalPaths(locale, 'yearly'), '/rashifal/', '/vedic/sade-sati/', vivahPage], path, Infinity)) edges.push(edge(node, l, 'hub'));
    }
    if (path === '/vedic/muhurta/') {
      for (const l of toLinks(locale, [vivahPage], path, 1)) edges.push(edge(node, l, 'body'));
    }
    const rashifalKind = node.type === 'programmatic' ? rashifalKindOf(path) : null;
    if (path === vivahPage) {
      for (const l of toLinks(locale, ['/vedic/muhurta/', '/vedic/compatibility/', '/vedic/mangal-dosha/', '/vedic/panchang/'], path, 4)) edges.push(edge(node, l, 'body'));
    } else if (rashifalKind === 'daily') {
      const slug = path.split('/')[2];
      for (const l of toLinks(locale, ['/rashifal/', `${yearHub}${slug}/`, '/vedic/kundli/', '/vedic/sade-sati/'], path, 4)) edges.push(edge(node, l, 'body'));
      for (const l of toLinks(locale, rashifalPaths(locale, 'daily'), path, Infinity)) edges.push(edge(node, l, 'nav'));
    } else if (rashifalKind === 'yearly') {
      const slug = path.split('/')[3];
      for (const l of toLinks(locale, [yearHub, `/rashifal/${slug}/`, '/vedic/sade-sati/', '/vedic/kundli/'], path, 4)) edges.push(edge(node, l, 'body'));
      for (const l of toLinks(locale, rashifalPaths(locale, 'yearly'), path, Infinity)) edges.push(edge(node, l, 'nav'));
    } else if (node.type === 'programmatic') {
      const hub = path.startsWith('/astrology/') ? '/astrology/' : '/nakshatras/';
      for (const l of toLinks(locale, [hub, ...PROGRAMMATIC_TOOL_LINKS[hub]], path, 4)) edges.push(edge(node, l, 'body'));
    }
    if (path === '/astrology/' || path === '/nakshatras/') {
      const kids = PAGE_NODES.filter((n) => n.locale === locale && n.path.startsWith(path) && n.path !== path).map((n) => n.path);
      for (const l of toLinks(locale, kids, path, Infinity)) edges.push(edge(node, l, 'hub'));
    }
  }
  return edges;
}

let cachedEdges: LinkEdge[] | null = null;

export function linkEdges(): LinkEdge[] {
  cachedEdges ??= buildEdges();
  return cachedEdges;
}

export function inboundCount(id: string): number {
  return linkEdges().filter((e) => e.to === id).length;
}

export function getNode(id: string): PageNode | undefined {
  return NODE_BY_ID.get(id);
}

export { localeUrl as urlFor };
