import { describe, it, expect } from 'vitest';
import {
  PAGE_NODES,
  alternates,
  nodeFor,
  relatedArticles,
  relatedTools,
  linkEdges,
} from '@/lib/seo/page-graph';
import { auditGraph } from '@/lib/seo/page-graph/audit';

const audit = auditGraph();

describe('page graph integrity', () => {
  it('has no orphan indexable pages', () => {
    expect(audit.orphans).toEqual([]);
  });

  it('has no broken link targets', () => {
    expect(audit.brokenTargets).toEqual([]);
  });

  it('never links across languages', () => {
    expect(audit.crossLanguage).toEqual([]);
  });

  it('never links content into noindex pages', () => {
    expect(audit.toNoindex).toEqual([]);
  });

  it('keeps hreflang reciprocal with x-default', () => {
    expect(audit.nonReciprocalHreflang).toEqual([]);
    for (const n of PAGE_NODES.filter((p) => p.indexable && p.locale === 'en')) {
      expect(alternates(n.path)['x-default']).toBe(n.url);
    }
  });

  it('does not over-use exact-match anchors', () => {
    expect(audit.anchorOveruse).toEqual([]);
  });
});

describe('link counts follow the editorial rules', () => {
  const enTools = PAGE_NODES.filter((n) => n.locale === 'en' && n.type === 'tool' && n.indexable);
  const enArticles = PAGE_NODES.filter((n) => n.locale === 'en' && n.type === 'article');

  it('every English tool links to at least 2 related tools', () => {
    const thin = enTools.filter((n) => relatedTools('en', n.path).length < 2).map((n) => n.path);
    expect(thin).toEqual([]);
  });

  it('every English article links to 2–3 tools and 3–5 articles', () => {
    for (const a of enArticles) {
      const tools = relatedTools('en', a.path).length;
      const arts = relatedArticles('en', a.path).length;
      expect(tools, a.path).toBeGreaterThanOrEqual(2);
      expect(tools, a.path).toBeLessThanOrEqual(3);
      expect(arts, a.path).toBeGreaterThanOrEqual(3);
      expect(arts, a.path).toBeLessThanOrEqual(5);
    }
  });

  it('tools with articles in their cluster link to at least one', () => {
    const missing = enTools
      .filter((n) => n.cluster && n.cluster !== 'numerology' && relatedArticles('en', n.path).length === 0)
      .map((n) => n.path);
    expect(missing).toEqual([]);
  });
});

describe('localization gate', () => {
  it('non-English pages are indexable only when fully localized or protected by clicks', () => {
    for (const n of PAGE_NODES.filter((p) => p.locale !== 'en')) {
      expect(n.indexable, n.id).toBe(n.localization === 'full' || n.protectedByClicks);
    }
  });

  it('keeps Search Console click-earning locale URLs indexed', () => {
    expect(nodeFor('ko', '/vedic/upapada/')?.indexable).toBe(true);
    expect(nodeFor('ja', '/vedic/shadbala/')?.indexable).toBe(true);
  });

  it('only emits same-locale edges', () => {
    for (const e of linkEdges()) expect(e.from.split(':')[0]).toBe(e.to.split(':')[0]);
  });
});
