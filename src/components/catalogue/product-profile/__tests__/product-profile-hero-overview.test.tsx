import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProductProfileHero } from '../product-profile-hero';
import { ProductOverviewSection } from '../product-overview-section';
import type { PublicProduct, PublicVendor } from '@/types/catalogue';

describe('ProductProfileHero Component', () => {
  const baseVendor: PublicVendor = {
    name: 'Freshworks Inc.',
    slug: 'freshworks',
    website_url: 'https://www.freshworks.com',
    hq_country: 'India',
  };

  const baseProduct: PublicProduct = {
    name: 'Freshsales CRM',
    slug: 'freshsales',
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

  it('renders product name, category, and vendor details correctly', () => {
    render(<ProductProfileHero product={baseProduct} vendor={baseVendor} />);

    // Product Title
    expect(screen.getByRole('heading', { level: 1, name: 'Freshsales CRM' })).toBeDefined();

    // Category
    expect(screen.getByText('CRM and Revenue Operations')).toBeDefined();

    // Vendor details
    expect(screen.getByText('Freshworks Inc.')).toBeDefined();
    expect(screen.getByText('(India)')).toBeDefined();

    // Vendor website link
    const vendorLink = screen.getByRole('link', { name: /Freshworks Inc\./i });
    expect(vendorLink.getAttribute('href')).toBe('https://www.freshworks.com');
    expect(vendorLink.getAttribute('rel')).toBe('noopener noreferrer');
    expect(vendorLink.getAttribute('target')).toBe('_blank');

    // Official product link
    const productLink = screen.getByRole('link', { name: /Visit official website for Freshsales CRM/i });
    expect(productLink.getAttribute('href')).toBe('https://www.freshworks.com/crm/sales/');
    expect(productLink.getAttribute('rel')).toBe('noopener noreferrer');

    // Back link
    const backLink = screen.getByRole('link', { name: /Back to Software Catalogue/i });
    expect(backLink.getAttribute('href')).toBe('/software');
  });

  it('renders operational badges for deployment, API, free plan, and trial', () => {
    render(<ProductProfileHero product={baseProduct} vendor={baseVendor} />);

    expect(screen.getByText('Cloud / SaaS')).toBeDefined();
    expect(screen.getByText('Public API Documented')).toBeDefined();
    expect(screen.getByText('Free Plan Available')).toBeDefined();
    expect(screen.getByText('Free Trial Available')).toBeDefined();
  });

  it('handles missing vendor and missing product URL gracefully', () => {
    const minimalProduct: PublicProduct = {
      name: 'Minimal Tool',
      slug: 'minimal-tool',
      category: 'Analytics and Attribution',
      description: 'A minimal product record without vendor or external URL.',
    };

    render(<ProductProfileHero product={minimalProduct} vendor={null} />);

    expect(screen.getByRole('heading', { level: 1, name: 'Minimal Tool' })).toBeDefined();
    expect(screen.queryByText('Visit Official Website')).toBeNull();
    expect(screen.queryByText('Freshworks Inc.')).toBeNull();
  });

  it('renders alternative API status badges accurately', () => {
    const partnerApiProduct: PublicProduct = {
      ...baseProduct,
      api_status: 'Private / Partner API only',
    };
    const { rerender } = render(<ProductProfileHero product={partnerApiProduct} />);
    expect(screen.getByText('Partner API Only')).toBeDefined();

    const noApiProduct: PublicProduct = {
      ...baseProduct,
      api_status: 'No API / Undocumented',
      api_available: false,
    };
    rerender(<ProductProfileHero product={noApiProduct} />);
    expect(screen.getByText('No Public API')).toBeDefined();
  });

  it('renders alternative trial status badges accurately', () => {
    const ccTrialProduct: PublicProduct = {
      ...baseProduct,
      trial_status: 'Credit Card Required Trial',
    };
    const { rerender } = render(<ProductProfileHero product={ccTrialProduct} />);
    expect(screen.getByText('Trial (Credit Card Required)')).toBeDefined();

    const noTrialProduct: PublicProduct = {
      ...baseProduct,
      trial_status: 'No Trial',
      free_trial_available: false,
    };
    rerender(<ProductProfileHero product={noTrialProduct} />);
    expect(screen.getByText('No Free Trial')).toBeDefined();

    const unknownTrialProduct: PublicProduct = {
      ...baseProduct,
      trial_status: 'Unknown',
      free_trial_available: null,
    };
    rerender(<ProductProfileHero product={unknownTrialProduct} />);
    expect(screen.getByText('Trial Status Unknown')).toBeDefined();
  });
});

describe('ProductOverviewSection Component', () => {
  const completeProduct: PublicProduct = {
    name: 'Apollo Lead Intelligence',
    slug: 'apollo-io',
    category: 'Prospecting and Enrichment',
    description: 'B2B contact database and sales intelligence platform.',
    primary_use_cases: ['Contact Search', 'Email Verification', 'Sequencing'],
    target_customer_segments: ['Startups', 'Agencies', 'Mid-Market'],
  };

  it('renders primary use case and target segment chips when documented', () => {
    render(<ProductOverviewSection product={completeProduct} />);

    expect(screen.getByRole('heading', { level: 2, name: 'Capabilities & Target Fit' })).toBeDefined();

    // Use cases
    expect(screen.getByText('Contact Search')).toBeDefined();
    expect(screen.getByText('Email Verification')).toBeDefined();
    expect(screen.getByText('Sequencing')).toBeDefined();

    // Target segments
    expect(screen.getByText('Startups')).toBeDefined();
    expect(screen.getByText('Agencies')).toBeDefined();
    expect(screen.getByText('Mid-Market')).toBeDefined();
  });

  it('renders clean fallback notices when use cases and segments are missing', () => {
    const emptyProduct: PublicProduct = {
      name: 'Unspecified Tool',
      slug: 'unspecified-tool',
      category: 'Workflow Automation',
      description: 'A product with no documented use cases or customer segments.',
      primary_use_cases: [],
      target_customer_segments: [],
    };

    render(<ProductOverviewSection product={emptyProduct} />);

    expect(screen.getByText('Primary use cases not documented.')).toBeDefined();
    expect(screen.getByText('Target customer segments not documented.')).toBeDefined();
  });
});
