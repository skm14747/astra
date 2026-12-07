import { describe, it, expect } from 'vitest';
import { isValidElement, type ReactElement, type ReactNode } from 'react';
import { createProseLinker } from '@/lib/seo/prose-links';

type Anchor = ReactElement<{ href: string; children: string }>;

const anchors = (node: ReactNode): Anchor[] =>
  (Array.isArray(node) ? node : [node]).filter((n): n is Anchor => isValidElement(n));

describe('createProseLinker', () => {
  it('links the first mention of each target once per page', () => {
    const link = createProseLinker('en', '/astrology/saturn-in-7th-house/');
    const first = anchors(link('Check the Navamsa and the Ashtakavarga score; the Navamsa confirms it.'));
    expect(first.map((a) => [a.props.children, a.props.href])).toEqual([
      ['Navamsa', '/vedic/navamsa/'],
      ['Ashtakavarga', '/vedic/ashtakavarga/'],
    ]);
    expect(anchors(link('Navamsa again in a later paragraph.'))).toHaveLength(0);
  });

  it('never links to itself or to skipped targets, and respects the cap', () => {
    const link = createProseLinker('en', '/vedic/navamsa/', { max: 2, skip: ['/vedic/sade-sati/'] });
    const out = anchors(link('Navamsa, Sade Sati, Shadbala, Darakaraka and Upapada.'));
    expect(out.map((a) => a.props.href)).toEqual(['/vedic/shadbala/', '/vedic/darakaraka/']);
  });

  it('matches whole words only', () => {
    const link = createProseLinker('en', '/x/');
    expect(link('Navamsas and pre-muhurta are not whole-word matches.')).toBe('Navamsas and pre-muhurta are not whole-word matches.');
  });

  it('links Hindi prose to Hindi URLs', () => {
    const link = createProseLinker('hi', '/rashifal/mesh/');
    const out = anchors(link('आपकी कुंडली की महादशा और गोचर देखें।'));
    expect(out.map((a) => a.props.href)).toEqual(['/hi/vedic/dashas/', '/hi/vedic/transits/']);
  });
});
