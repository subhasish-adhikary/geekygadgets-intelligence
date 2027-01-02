import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import ResearchPage from '../page';
import { getCatalogueMetadata, getPublishedProducts } from '@/lib/data/catalogue';

describe('ResearchPage (/research)', () => {
  it('presents the requested methodology structure with honest evidence distinctions', () => {
    const { container } = render(<ResearchPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: /How we research and evaluate software/i })
    ).toBeDefined();

    for (const heading of [
      /What we research/i,
      /How research works/i,
      /Understanding evidence/i,
      /Pricing and India-specific checks/i,
      /Limitations/i,
      /Corrections and updates/i,
      /Original research/i,
    ]) {
      expect(screen.getByRole('heading', { level: 2, name: heading })).toBeDefined();
    }

    for (const label of [
      'Verified',
      'Vendor-claimed',
      'Unverified',
      'Unknown',
      'Explicitly absent / Not supported',
    ]) {
      expect(screen.getByText(label)).toBeDefined();
    }

    expect(screen.getByText('Select relevant software')).toBeDefined();
    expect(screen.getByText('Apply publication and source controls')).toBeDefined();
    expect(screen.getByText(/₹1,799/)).toBeDefined();
    expect(screen.getByText(/Freshsales/)).toBeDefined();
    expect(screen.getByText(/Planned · Not yet published/)).toBeDefined();

    expect(container.querySelector('form')).toBeNull();
    expect(container.querySelector('input')).toBeNull();
    expect(screen.getByRole('link', { name: /Browse the software directory/i }).getAttribute('href')).toBe('/software');
    expect(
      screen.getByRole('link', { name: /View the correction & removal process/i }).getAttribute('href')
    ).toBe('/corrections');
  });

  it('reports live catalogue counts without inventing research findings', () => {
    const metadata = getCatalogueMetadata();
    const publishedCount = getPublishedProducts().length;
    const { container } = render(<ResearchPage />);

    expect(
      screen.getByText(
        new RegExp(
          `${metadata.total_products} products, ${metadata.total_pricing_plans} pricing plans, ${metadata.total_integrations} integrations and ${metadata.total_india_suitability} India evaluations`
        )
      )
    ).toBeDefined();
    expect(publishedCount).toBe(metadata.total_products);
    expect(container.textContent).not.toMatch(/\b\d+(\.\d+)?% (of|sample|respondents)/i);
  });
});