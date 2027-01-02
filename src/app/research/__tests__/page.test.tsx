import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import ResearchPage from '../page';
import { getPublishedProducts } from '@/lib/data/catalogue';

describe('ResearchPage (/research)', () => {
  it('explains research methodology, evidence labels, live profile count, and honest planned status with zero forms or fabricated benchmarks', () => {
    const publishedCount = getPublishedProducts().length;
    const { container } = render(<ResearchPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: /How GeekyGadgets Researches Software/i })
    ).toBeDefined();
    expect(screen.getByText('Source selection')).toBeDefined();
    expect(screen.getByText('Fact verification')).toBeDefined();
    expect(screen.getByText('Pricing verification')).toBeDefined();
    expect(screen.getByText('India-specific commercial checks')).toBeDefined();
    expect(screen.getByText('Evidence labels & uncertainty')).toBeDefined();
    expect(screen.getByText('Updates & correction process')).toBeDefined();
    expect(screen.getByText('None published yet (planned)')).toBeDefined();
    expect(screen.getByText(String(publishedCount))).toBeDefined();

    // Zero PII-collecting forms or fabricated survey statistics
    expect(container.querySelector('form')).toBeNull();
    expect(container.querySelector('input')).toBeNull();
    expect(screen.getByRole('link', { name: /View Corrections & Removal Process/i }).getAttribute('href')).toBe('/corrections');
  });
});
