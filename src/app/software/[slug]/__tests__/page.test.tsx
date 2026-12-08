import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { notFound } from 'next/navigation';
import ProductProfilePage, {
  dynamicParams,
  generateMetadata,
  generateStaticParams,
} from '../page';
import * as catalogueData from '@/lib/data/catalogue';
import type { PublicProduct } from '@/types/catalogue';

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

describe('Software Product Profile Route Guarding & Metadata (/software/[slug])', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const UNPUBLISHED_TEST_IDENTIFIERS = [
    // 1. Random nonexistent slugs
    { label: 'random nonexistent slug 1', slug: 'nonexistent-software-tool' },
    { label: 'random nonexistent slug 2', slug: 'random-tool-404' },
    { label: 'random nonexistent slug 3', slug: 'fake-gtm-product-xyz' },

    // 2. Candidate IDs from the 30-product candidate universe
    { label: 'candidate ID: CRM (HubSpot)', slug: 'cand_crm_001' },
    { label: 'candidate ID: CRM (Freshsales)', slug: 'cand_crm_003' },
    { label: 'candidate ID: Prospecting (Clay)', slug: 'cand_pro_002' },
    { label: 'candidate ID: Sales Engagement (Instantly)', slug: 'cand_out_002' },
    { label: 'candidate ID: Marketing Automation (Brevo)', slug: 'cand_mkt_003' },
    { label: 'candidate ID: Workflow Automation (Pabbly)', slug: 'cand_wrk_004' },
    { label: 'candidate ID: Analytics (PostHog)', slug: 'cand_ana_001' },
    { label: 'candidate ID: Analytics (Mixpanel)', slug: 'cand_ana_002' },

    // 3. Known candidate slugs (approved universe, currently zero clearance)
    { label: 'known slug: freshsales', slug: 'freshsales' },
    { label: 'known slug: clay', slug: 'clay' },
    { label: 'known slug: instantly', slug: 'instantly' },
    { label: 'known slug: pabbly-connect', slug: 'pabbly-connect' },
    { label: 'known slug: mixpanel', slug: 'mixpanel' },
    { label: 'known slug: posthog', slug: 'posthog' },
    { label: 'known slug: hubspot', slug: 'hubspot' },
    { label: 'known slug: zoho-crm', slug: 'zoho-crm' },
    { label: 'known slug: apollo-io', slug: 'apollo-io' },
    { label: 'known slug: brevo', slug: 'brevo' },

    // 4. Pilot-only products (strictly desk research, outside 30-product universe)
    { label: 'pilot product: Mautic', slug: 'mautic' },
    { label: 'pilot product: Activepieces', slug: 'activepieces' },
    { label: 'pilot product: EspoCRM', slug: 'espocrm' },
    { label: 'pilot product: Umami', slug: 'umami' },

    // 5. Internal research IDs and repository artifacts
    { label: 'internal product ID: prod_freshsales', slug: 'prod_freshsales' },
    { label: 'internal product ID: prod_clay', slug: 'prod_clay' },
    { label: 'internal product ID: prod_instantly', slug: 'prod_instantly' },
    { label: 'internal product ID: prod_mixpanel', slug: 'prod_mixpanel' },
    { label: 'internal product ID: prod_posthog', slug: 'prod_posthog' },
    { label: 'internal vendor ID: ven_freshworks', slug: 'ven_freshworks' },
    { label: 'internal vendor ID: ven_posthog', slug: 'ven_posthog' },
    { label: 'internal source ID: src_posthog_pricing', slug: 'src_posthog_pricing' },
    { label: 'internal source ID: src_mautic_org', slug: 'src_mautic_org' },

    // 6. Malformed, injection, or edge-case strings
    { label: 'script tag injection', slug: '<script>alert(1)</script>' },
    { label: 'directory traversal attempt', slug: '../../software' },
    { label: 'prototype pollution key', slug: '__proto__' },
    { label: 'whitespace string', slug: '   ' },
    { label: 'literal string null', slug: 'null' },
    { label: 'literal string undefined', slug: 'undefined' },
  ];

  describe('Route-Level 404 Enforcement (Default Zero-Clearance Baseline)', () => {
    UNPUBLISHED_TEST_IDENTIFIERS.forEach(({ label, slug }) => {
      it(`invokes notFound() for ${label} ("${slug}")`, async () => {
        const pagePromise = ProductProfilePage({
          params: Promise.resolve({ slug }),
        });

        // Calling notFound() in Next.js throws an error with NEXT_HTTP_ERROR_FALLBACK;404
        await expect(pagePromise).rejects.toThrow('NEXT_HTTP_ERROR_FALLBACK;404');
        expect(notFound).toHaveBeenCalled();
      });
    });
  });

  describe('Metadata Isolation & Zero-Leakage (Default Zero-Clearance Baseline)', () => {
    UNPUBLISHED_TEST_IDENTIFIERS.forEach(({ label, slug }) => {
      it(`returns generic non-reflective metadata for ${label} ("${slug}")`, async () => {
        const metadata = await generateMetadata({
          params: Promise.resolve({ slug }),
        });

        // 1. Generic, constant fallback values (site template adds "| GeekyGadgets Intelligence" once)
        expect(metadata.title).toBe('Product Not Found');
        expect(metadata.title).not.toContain('| GeekyGadgets Intelligence');
        expect(metadata.description).toBe(
          'The requested software product profile is not available or has not been published.'
        );

        // 2. Strict non-reflection: slug must never appear in title or description
        if (slug.trim().length > 0) {
          expect(metadata.title).not.toContain(slug);
          expect(metadata.description).not.toContain(slug);
        }

        // 3. No leakage of candidate IDs or internal research prefixes
        expect(metadata.title).not.toContain('cand_');
        expect(metadata.title).not.toContain('prod_');
        expect(metadata.title).not.toContain('ven_');
        expect(metadata.description).not.toContain('cand_');
      });
    });
  });

  describe('Authorized Published Product Behavior (Isolated Cleared Harness)', () => {
    const syntheticClearedProduct: PublicProduct = {
      name: 'Freshsales CRM',
      slug: 'freshsales-crm-test',
      category: 'CRM and Revenue Operations',
      description: 'AI-powered CRM platform evaluated for Indian B2B sales teams.',
      vendor_slug: 'freshworks',
      product_url: 'https://www.freshworks.com/crm/sales/',
      primary_use_cases: ['Lead Management', 'Deal Tracking'],
      target_customer_segments: ['SMB', 'Mid-Market'],
      deployment_type: 'Cloud / SaaS',
      api_status: 'Documented Public API',
      api_available: true,
      trial_status: 'Free Trial Available',
      free_trial_available: true,
      free_plan_available: true,
    };

    it('generates product-specific metadata when product has affirmative Layer 4 clearance', async () => {
      vi.spyOn(catalogueData, 'getPublishedProductBySlug').mockReturnValue(syntheticClearedProduct);

      const metadata = await generateMetadata({
        params: Promise.resolve({ slug: 'freshsales-crm-test' }),
      });

      expect(metadata.title).toBe('Freshsales CRM');
      expect(metadata.title).not.toContain('| GeekyGadgets Intelligence');
      expect(metadata.description).toBe(syntheticClearedProduct.description);
      expect(notFound).not.toHaveBeenCalled();
    });

    it('disables fallback dynamicParams and emits only allowed demo slugs from generateStaticParams', () => {
      expect(dynamicParams).toBe(false);
      const staticSlugs = generateStaticParams().map((entry) => entry.slug);

      expect(staticSlugs).toContain('demo-pulse-crm');
      expect(staticSlugs).not.toContain('hubspot');
      expect(staticSlugs).not.toContain('freshsales');
      expect(staticSlugs).not.toContain('clay');
      expect(staticSlugs).not.toContain('cand_crm_001');
    });

    it('generates non-duplicated title composition and renders valid demo product profiles', async () => {
      vi.restoreAllMocks();
      vi.spyOn(catalogueData, 'getPublishedProductBySlug').mockReturnValue(null);

      const metadata = await generateMetadata({
        params: Promise.resolve({ slug: 'demo-pulse-crm' }),
      });

      expect(metadata.title).toBe('PulseCRM Cloud (Synthetic Demo)');
      expect(metadata.title).not.toContain('| GeekyGadgets Intelligence');

      const pageJsx = await ProductProfilePage({
        params: Promise.resolve({ slug: 'demo-pulse-crm' }),
      });
      expect(notFound).not.toHaveBeenCalled();

      render(pageJsx);
      expect(screen.getByRole('heading', { level: 1, name: 'PulseCRM Cloud' })).toBeDefined();
    });

    it('renders heading and container without calling notFound() when product is cleared', async () => {
      vi.spyOn(catalogueData, 'getPublishedProductBySlug').mockReturnValue(syntheticClearedProduct);
      vi.spyOn(catalogueData, 'getPublishedVendorBySlug').mockReturnValue({
        name: 'Freshworks Inc.',
        slug: 'freshworks',
        website_url: 'https://www.freshworks.com',
        hq_country: 'India',
      });
      vi.spyOn(catalogueData, 'getPublishedPricingPlans').mockReturnValue([
        {
          product_slug: 'freshsales-crm-test',
          plan_name: 'Growth',
          listed_price: 15,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'user',
          pricing_status: 'Publicly listed',
        },
      ]);
      vi.spyOn(catalogueData, 'getPublishedIndiaSuitability').mockReturnValue({
        product_slug: 'freshsales-crm-test',
        inr_billing_status: 'confirmed',
        inr_billing_supported: true,
        gst_invoice_status: 'confirmed',
        gst_invoice_supported: true,
        legal_contracting_entity: 'Freshworks Technologies India Pvt. Ltd.',
      });

      const pageJsx = await ProductProfilePage({
        params: Promise.resolve({ slug: 'freshsales-crm-test' }),
      });

      expect(notFound).not.toHaveBeenCalled();

      render(pageJsx);

      expect(screen.getByRole('heading', { level: 1, name: 'Freshsales CRM' })).toBeDefined();
      expect(screen.getByText('CRM and Revenue Operations')).toBeDefined();
      expect(screen.getByText(syntheticClearedProduct.description)).toBeDefined();
      expect(screen.getByText('Freshworks Inc.')).toBeDefined();
      expect(screen.getByText('(India)')).toBeDefined();
      expect(screen.getByRole('heading', { level: 2, name: 'Capabilities & Target Fit' })).toBeDefined();
      expect(screen.getByText('Lead Management')).toBeDefined();
      expect(screen.getByText('Deal Tracking')).toBeDefined();
      expect(screen.getByText('SMB')).toBeDefined();
      expect(screen.getByText('Mid-Market')).toBeDefined();
      expect(screen.getByRole('heading', { level: 2, name: 'Pricing Plans' })).toBeDefined();
      expect(screen.getByText('Growth')).toBeDefined();
      expect(screen.getByText('$15')).toBeDefined();
      expect(screen.getByRole('heading', { level: 2, name: 'India Market Suitability' })).toBeDefined();
      expect(screen.getByText('Freshworks Technologies India Pvt. Ltd.')).toBeDefined();
      expect(screen.getByRole('link', { name: /Back to Software Catalogue/i })).toBeDefined();
    });
  });
});
