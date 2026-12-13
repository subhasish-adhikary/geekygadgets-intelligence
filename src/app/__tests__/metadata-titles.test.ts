import { describe, it, expect, vi } from 'vitest';

vi.mock('next/font/google', () => ({
  Geist: () => ({ variable: '--font-geist-sans' }),
  Geist_Mono: () => ({ variable: '--font-geist-mono' }),
}));

import { metadata as rootMetadata } from '../layout';
import { metadata as softwareMetadata } from '../software/page';
import { metadata as compareMetadata } from '../compare/page';
import { metadata as correctionsMetadata } from '../corrections/page';

function resolveTitleTemplate(
  pageTitle: typeof softwareMetadata.title,
  rootTitle: typeof rootMetadata.title
): string {
  const raw = typeof pageTitle === 'string' ? pageTitle : '';
  if (
    rootTitle &&
    typeof rootTitle === 'object' &&
    'template' in rootTitle &&
    typeof rootTitle.template === 'string'
  ) {
    return rootTitle.template.replace('%s', raw);
  }
  return raw;
}

describe('Route Metadata Title Composition', () => {
  it('avoids duplicate "| GeekyGadgets Intelligence" suffix on /software, /compare, and /corrections', () => {
    expect(softwareMetadata.title).toBe('Software Intelligence Catalogue');
    expect(compareMetadata.title).toBe('Product Comparison Engine');
    expect(correctionsMetadata.title).toBe('Vendor Claims, Corrections & Removal Pathway');

    const renderedSoftware = resolveTitleTemplate(softwareMetadata.title, rootMetadata.title);
    const renderedCompare = resolveTitleTemplate(compareMetadata.title, rootMetadata.title);
    const renderedCorrections = resolveTitleTemplate(correctionsMetadata.title, rootMetadata.title);

    expect(renderedSoftware).toBe('Software Intelligence Catalogue | GeekyGadgets Intelligence');
    expect(renderedCompare).toBe('Product Comparison Engine | GeekyGadgets Intelligence');
    expect(renderedCorrections).toBe(
      'Vendor Claims, Corrections & Removal Pathway | GeekyGadgets Intelligence'
    );

    expect(renderedSoftware.match(/\| GeekyGadgets Intelligence/g)).toHaveLength(1);
    expect(renderedCompare.match(/\| GeekyGadgets Intelligence/g)).toHaveLength(1);
    expect(renderedCorrections.match(/\| GeekyGadgets Intelligence/g)).toHaveLength(1);
  });
});
