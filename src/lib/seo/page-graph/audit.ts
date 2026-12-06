import { SITE_LOCALES } from '@/lib/i18n/locales';
import { PAGE_NODES, alternates, linkEdges, getNode } from './index';
import type { LinkEdge, PageNode, PageType } from './types';

/** Editorial target ranges from the multilingual linking plan (initial guidelines, not Google rules). */
export const LINK_TARGETS: Record<PageType, { inbound: [number, number]; outbound: [number, number] }> = {
  home: { inbound: [0, Infinity], outbound: [10, Infinity] },
  hub: { inbound: [1, Infinity], outbound: [3, Infinity] },
  pillar: { inbound: [5, 15], outbound: [5, 30] },
  tool: { inbound: [3, 10], outbound: [3, 8] },
  article: { inbound: [2, 15], outbound: [4, 10] },
  programmatic: { inbound: [1, Infinity], outbound: [2, Infinity] },
};

export interface AuditResult {
  nodes: number;
  indexable: number;
  edges: number;
  orphans: string[];
  brokenTargets: LinkEdge[];
  crossLanguage: LinkEdge[];
  toNoindex: LinkEdge[];
  nonReciprocalHreflang: string[];
  anchorOveruse: { locale: string; target: string; anchor: string; count: number }[];
  outOfRange: { id: string; type: PageType; inbound: number; outbound: number }[];
  byLocale: Record<string, { full: number; partial: number; none: number; indexable: number; protected: number }>;
}

const MAX_ANCHOR_REPEATS = 3;
/** One exact anchor may carry at most this share of a target's contextual inbound links. */
const MAX_ANCHOR_SHARE = 0.6;
const MIN_LINKS_FOR_SHARE = 6;

export function auditGraph(): AuditResult {
  const edges = linkEdges();
  const inbound = new Map<string, number>();
  const outbound = new Map<string, number>();
  for (const e of edges) {
    inbound.set(e.to, (inbound.get(e.to) ?? 0) + 1);
    outbound.set(e.from, (outbound.get(e.from) ?? 0) + 1);
  }

  const brokenTargets: LinkEdge[] = [];
  const crossLanguage: LinkEdge[] = [];
  const toNoindex: LinkEdge[] = [];
  const anchorCounts = new Map<string, number>();

  for (const e of edges) {
    const from = getNode(e.from);
    const to = getNode(e.to);
    if (!to) {
      brokenTargets.push(e);
      continue;
    }
    if (from && from.locale !== to.locale) crossLanguage.push(e);
    if (!to.indexable) toNoindex.push(e);
    if (e.placement === 'related-tools' || e.placement === 'related-articles' || e.placement === 'intro') {
      const k = `${to.locale}|${to.path}|${e.anchor}`;
      anchorCounts.set(k, (anchorCounts.get(k) ?? 0) + 1);
    }
  }

  const targetTotals = new Map<string, number>();
  for (const [k, n] of anchorCounts) {
    const t = k.split('|').slice(0, 2).join('|');
    targetTotals.set(t, (targetTotals.get(t) ?? 0) + n);
  }
  const anchorOveruse = [...anchorCounts.entries()]
    .filter(([k, n]) => {
      const total = targetTotals.get(k.split('|').slice(0, 2).join('|')) ?? 0;
      return total >= MIN_LINKS_FOR_SHARE && n / total > MAX_ANCHOR_SHARE && n > MAX_ANCHOR_REPEATS;
    })
    .map(([k, count]) => {
      const [locale, target, anchor] = k.split('|');
      return { locale, target, anchor, count };
    });

  const indexable = PAGE_NODES.filter((n) => n.indexable);
  const orphans = indexable.filter((n) => n.path !== '/' && !inbound.get(n.id)).map((n) => n.id);

  const nonReciprocalHreflang: string[] = [];
  for (const n of indexable) {
    const langs = alternates(n.path);
    if (!langs[n.locale]) nonReciprocalHreflang.push(`${n.id} missing self`);
    for (const [loc, url] of Object.entries(langs)) {
      if (loc === 'x-default') continue;
      const other = PAGE_NODES.find((o) => o.url === url);
      if (!other?.indexable) nonReciprocalHreflang.push(`${n.id} → ${url} not indexable`);
    }
  }

  const outOfRange = indexable
    .map((n: PageNode) => ({ id: n.id, type: n.type, inbound: inbound.get(n.id) ?? 0, outbound: outbound.get(n.id) ?? 0 }))
    .filter((r) => {
      const t = LINK_TARGETS[r.type];
      return r.inbound < t.inbound[0] || r.outbound < t.outbound[0];
    });

  const byLocale: AuditResult['byLocale'] = {};
  for (const locale of SITE_LOCALES) {
    const ns = PAGE_NODES.filter((n) => n.locale === locale);
    byLocale[locale] = {
      full: ns.filter((n) => n.localization === 'full').length,
      partial: ns.filter((n) => n.localization === 'partial').length,
      none: ns.filter((n) => n.localization === 'none').length,
      indexable: ns.filter((n) => n.indexable).length,
      protected: ns.filter((n) => n.protectedByClicks).length,
    };
  }

  return {
    nodes: PAGE_NODES.length,
    indexable: indexable.length,
    edges: edges.length,
    orphans,
    brokenTargets,
    crossLanguage,
    toNoindex,
    nonReciprocalHreflang,
    anchorOveruse,
    outOfRange,
    byLocale,
  };
}

export function auditMarkdown(r: AuditResult, date: string): string {
  const lines: string[] = [
    `# Internal link graph audit — ${date}`,
    '',
    `Pages in graph: ${r.nodes} (${r.indexable} indexable). Links: ${r.edges}.`,
    '',
    '## Summary',
    '',
    '| Check | Count |',
    '|---|---|',
    `| Orphan indexable pages | ${r.orphans.length} |`,
    `| Broken link targets | ${r.brokenTargets.length} |`,
    `| Cross-language content links | ${r.crossLanguage.length} |`,
    `| Links into noindex pages | ${r.toNoindex.length} |`,
    `| Non-reciprocal hreflang | ${r.nonReciprocalHreflang.length} |`,
    `| Over-used exact anchors (>${MAX_ANCHOR_SHARE * 100}% of a target's contextual links) | ${r.anchorOveruse.length} |`,
    `| Pages below target link ranges | ${r.outOfRange.length} |`,
    '',
    '## Localization by language',
    '',
    '| Locale | Full | Partial | None | Indexable | Kept indexed by clicks |',
    '|---|---|---|---|---|---|',
    ...Object.entries(r.byLocale).map(
      ([l, s]) => `| ${l} | ${s.full} | ${s.partial} | ${s.none} | ${s.indexable} | ${s.protected} |`,
    ),
    '',
  ];
  const section = (title: string, items: string[]) => {
    if (!items.length) return;
    lines.push(`## ${title}`, '', ...items.slice(0, 200).map((i) => `- ${i}`), '');
  };
  section('Orphans', r.orphans);
  section('Broken targets', r.brokenTargets.map((e) => `${e.from} → ${e.to}`));
  section('Cross-language links', r.crossLanguage.map((e) => `${e.from} → ${e.to}`));
  section('Links into noindex pages', r.toNoindex.map((e) => `${e.from} → ${e.to}`));
  section('Hreflang problems', r.nonReciprocalHreflang);
  section('Anchor over-use', r.anchorOveruse.map((a) => `${a.locale} ${a.target} "${a.anchor}" ×${a.count}`));
  section(
    'Below target ranges (inbound / outbound)',
    r.outOfRange.map((o) => `${o.id} (${o.type}) in ${o.inbound}, out ${o.outbound}`),
  );
  return lines.join('\n');
}
