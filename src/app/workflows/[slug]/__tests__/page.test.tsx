// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { notFound } from 'next/navigation';
import WorkflowsPage, { metadata as workflowsIndexMetadata } from '../../page';
import WorkflowDetailPage, {
  dynamicParams,
  generateMetadata,
  generateStaticParams,
} from '../page';

vi.mock('next/navigation', async () => {
  const actual = await vi.importActual<typeof import('next/navigation')>('next/navigation');
  return {
    ...actual,
    notFound: vi.fn(() => {
      const error = new Error('NEXT_HTTP_ERROR_FALLBACK;404');
      (error as unknown as { digest: string }).digest = 'NEXT_HTTP_ERROR_FALLBACK;404';
      throw error;
    }),
  };
});

describe('Workflow Intelligence Routes & 404 Guarding', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('keeps single-suffix compatible index metadata and renders workflow index page', () => {
    expect(workflowsIndexMetadata.title).toBe('Workflow Intelligence');
    expect(String(workflowsIndexMetadata.title)).not.toContain('GeekyGadgets Intelligence');

    render(<WorkflowsPage />);
    expect(screen.getByText('GTM Workflow Intelligence')).toBeDefined();
    expect(screen.getByText('Lead capture to CRM to sales follow-up')).toBeDefined();
  });

  it('enforces dynamicParams = false and enumerates only the implemented synthetic slug', () => {
    expect(dynamicParams).toBe(false);
    expect(generateStaticParams()).toEqual([
      { slug: 'lead-capture-to-crm-to-sales-followup' },
    ]);
  });

  it('renders the implemented synthetic workflow blueprint page', async () => {
    const element = await WorkflowDetailPage({
      params: Promise.resolve({ slug: 'lead-capture-to-crm-to-sales-followup' }),
    });
    render(element);

    expect(screen.getByText('Lead capture to CRM to sales follow-up')).toBeDefined();
    expect(notFound).not.toHaveBeenCalled();

    const meta = await generateMetadata({
      params: Promise.resolve({ slug: 'lead-capture-to-crm-to-sales-followup' }),
    });
    expect(meta.title).toBe('Lead capture to CRM to sales follow-up (Synthetic Demo)');
    expect(String(meta.title)).not.toContain('GeekyGadgets Intelligence');
  });

  it('invokes notFound() and returns non-reflective metadata for unknown workflow slugs', async () => {
    const unknownSlugs = [
      'unknown-workflow',
      'abm-outbound-enrichment',
      '<script>alert(1)</script>',
      '../../workflows',
      'undefined',
    ];

    for (const slug of unknownSlugs) {
      await expect(
        WorkflowDetailPage({ params: Promise.resolve({ slug }) })
      ).rejects.toThrow('NEXT_HTTP_ERROR_FALLBACK;404');

      const meta = await generateMetadata({ params: Promise.resolve({ slug }) });
      expect(meta.title).toBe('Workflow Blueprint Not Found');
      expect(String(meta.title)).not.toContain(slug);
      expect(String(meta.description)).not.toContain(slug);
      expect(String(meta.title)).not.toContain('GeekyGadgets Intelligence');
    }
  });
});
