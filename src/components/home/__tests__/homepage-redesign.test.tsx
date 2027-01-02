import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import HomePage from '@/app/page';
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
      'What do you need to get done?',
      'Buying from India? Check real pricing and billing facts',
      'Check fit, overlap, and budget before you subscribe',
      'Compare two to four tools on the same criteria',
      'See how the pieces connect before you wire production tools',
      'How we check every fact',
      'Start with the job, then verify the tool',
    ]);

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
    expect(screen.getByRole('link', { name: /Read blueprint/i }).getAttribute('href')).toBe(
      '/workflows/lead-capture-to-crm-to-sales-followup'
    );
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
});
