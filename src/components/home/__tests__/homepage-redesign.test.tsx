import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import HomePage from '@/app/page';
import { buildCatalogueUpdateSummary } from '@/components/home/homepage-data';
import * as catalogue from '@/lib/data/catalogue';
import { CANONICAL_GTM_CATEGORIES } from '@/types/catalogue';

describe('Homepage Redesign (/)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders the 9-section editorial flow with repeated "Find tools by job" primary CTA and live counts', () => {
    const published = catalogue.getPublishedProducts();
    const { container } = render(<HomePage />);

    // Section 1: Hero H1 and single primary CTA wording
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /SaaS tools for Indian startups, evaluated on facts/i,
      })
    ).toBeDefined();

    const primaryCtas = screen.getAllByRole('link', { name: /Find tools by job/i });
    expect(primaryCtas).toHaveLength(2);
    for (const cta of primaryCtas) {
      expect(cta.getAttribute('href')).toBe('#jobs');
    }

    // Verify section ordering via heading sequence
    const headings = Array.from(container.querySelectorAll('h1, h2')).map(
      (el) => el.textContent?.trim() ?? ''
    );
    expect(headings).toEqual([
      'SaaS tools for Indian startups, evaluated on facts.',
      'Total published tools',
      'What do you need to get done?',
      'Buying from India? Check real pricing and billing facts',
      'Check fit, overlap, and budget before you subscribe',
      'Compare two to four tools on the same criteria',
      'How we check every fact',
      'Start with the job, then verify the tool',
    ]);

    // Section 1b: Tool directory counter uses customer-facing copy with live count and formatted date
    const updateRegion = screen.getByRole('region', { name: /Total published tools/i });
    expect(updateRegion.textContent).toContain(`${published.length}`);
    expect(updateRegion.textContent).toContain('tools available');
    expect(updateRegion.textContent).toContain('Tool directory launched: 21 December 2026');
    expect(updateRegion.textContent).toContain(
      'Our first collection of reviewed software tools.'
    );
    expect(updateRegion.textContent).not.toMatch(/catalogue/i);
    expect(updateRegion.textContent).not.toMatch(/initial publication batch/i);
    expect(updateRegion.textContent).not.toMatch(/\bPR\s*#\d+/i);
    expect(updateRegion.textContent).not.toMatch(/june\.so/i);
    expect(updateRegion.textContent).not.toContain('demo-');

    // Public-facing homepage copy must never expose internal PR references or repo history
    expect(container.textContent).not.toMatch(/\bPR\s*#\d+/i);
    expect(container.textContent).not.toMatch(/initial publication batch/i);
    expect(container.textContent).not.toMatch(/june\.so/i);

    // Section 2: All six canonical categories link to filtered /software views with live counts
    const jobsSection = container.querySelector('#jobs');
    expect(jobsSection).not.toBeNull();
    const jobs = within(jobsSection as HTMLElement);
    for (const category of CANONICAL_GTM_CATEGORIES) {
      const link = jobs.getByRole('link', { name: new RegExp(category, 'i') });
      expect(link.getAttribute('href')).toBe(`/software?category=${encodeURIComponent(category)}`);
    }

    // Section 3: Separate INR billing and GST invoice counts derived from live catalogue
    const indiaSection = container.querySelector('#india');
    expect(indiaSection).not.toBeNull();
    expect(indiaSection!.textContent).toContain(`3 of ${published.length}`);
    expect(indiaSection!.textContent).toContain(`4 of ${published.length}`);
    expect(indiaSection!.textContent).toContain('separate catalogue-wide attributes');
    expect(indiaSection!.textContent).toContain('INR billing');
    expect(indiaSection!.textContent).toContain('GST invoices');
    expect(indiaSection!.textContent).toContain('Unknown');
    expect(indiaSection!.textContent).toContain('USD');
    expect(indiaSection!.textContent).toContain(
      'Listed in USD; separate INR billing confirmed by vendor.'
    );

    // Section 5: Keyboard-focusable labelled comparison scroll region
    const compareRegion = screen.getByRole('region', { name: /Live comparison example:/i });
    expect(compareRegion.getAttribute('tabindex')).toBe('0');

    // Sections 4–7 links
    expect(screen.getByRole('link', { name: /Open Stack Builder/i }).getAttribute('href')).toBe(
      '/stack-builder'
    );
    expect(screen.getByRole('link', { name: /^Compare tools$/i }).getAttribute('href')).toBe(
      '/compare'
    );
    expect(screen.queryByRole('link', { name: /Read blueprint/i })).toBeNull();
    expect(screen.queryByRole('link', { name: /Browse workflows index/i })).toBeNull();
    expect(screen.queryByRole('link', { name: /workflows page/i })).toBeNull();
    expect(
      screen.getByRole('link', { name: /Corrections & removal process/i }).getAttribute('href')
    ).toBe('/corrections');

    // No synthetic demo products leaked as published catalogue items
    expect(container.textContent).not.toContain('PulseCRM Cloud');
    expect(container.textContent).not.toContain('demo-pulse-crm');
  });

  it('never exposes synthetic demo products when the published catalogue is empty', () => {
    vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([]);
    const { container } = render(<HomePage />);

    expect(screen.getByText(/No live vendor profiles are currently published/i)).toBeDefined();
    expect(container.textContent).not.toContain('PulseCRM Cloud');
    expect(container.textContent).not.toContain('demo-pulse-crm');
    expect(container.textContent).toContain('0 CRM tools');
  });

  it('counts only unique published real slugs in latest catalogue update summary', () => {
    const published = catalogue.getPublishedProducts();
    const summary = buildCatalogueUpdateSummary([
      {
        id: 'older-entry',
        updatedAt: '2026-12-21',
        reportingPeriod: 'Older batch',
        headlineLabel: 'Older batch',
        addedProductSlugs: ['freshsales'],
      },
      {
        id: 'newer-entry',
        updatedAt: '2027-01-05',
        reportingPeriod: 'Week of 2027-01-04',
        headlineLabel: 'New tools added this week',
        addedProductSlugs: [
          'freshsales',
          'freshsales', // duplicate ignored
          'zoho-crm',
          'june', // discontinued / unpublished ignored
          'demo-pulse-crm', // synthetic demo ignored
          'nonexistent-tool', // unpublished ignored
        ],
      },
    ]);

    expect(summary.totalPublishedTools).toBe(published.length);
    expect(summary.latestBatchAddedCount).toBe(2);
    expect(summary.updatedAt).toBe('2027-01-05');
    expect(summary.reportingPeriod).toBe('Week of 2027-01-04');
    expect(summary.historyCount).toBe(2);
  });

  it('reports zero additions and zero total when published catalogue is empty', () => {
    vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([]);
    const summary = buildCatalogueUpdateSummary();

    expect(summary.totalPublishedTools).toBe(0);
    expect(summary.latestBatchAddedCount).toBe(0);
  });
});
