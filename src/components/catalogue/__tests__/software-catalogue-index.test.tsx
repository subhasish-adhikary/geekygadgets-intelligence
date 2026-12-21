import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import * as React from 'react';
import { SoftwareCatalogueIndex } from '../software-catalogue-index';
import type {
  PublicProduct,
  PublicVendor,
  PublicPricingPlan,
  PublicIndiaSuitability,
} from '@/types/catalogue';

describe('SoftwareCatalogueIndex Component', () => {
  const syntheticVendors: PublicVendor[] = [
    {
      name: 'Freshworks Inc.',
      slug: 'freshworks',
      website_url: 'https://www.freshworks.com',
      hq_country: 'India',
    },
    {
      name: 'Apollo Technologies',
      slug: 'apollo',
      website_url: 'https://www.apollo.io',
      hq_country: 'United States',
    },
  ];

  const syntheticProducts: PublicProduct[] = [
    {
      name: 'Freshsales CRM',
      slug: 'freshsales',
      category: 'CRM and Revenue Operations',
      description: 'AI-powered CRM for high-velocity sales teams with built-in telephony.',
      vendor_slug: 'freshworks',
      primary_use_cases: ['Lead Scoring', 'Pipeline Management', 'Built-in Telephony'],
      target_customer_segments: ['Mid-Market', 'SMB'],
      free_plan_available: true,
    },
    {
      name: 'Apollo Lead Intelligence',
      slug: 'apollo-io',
      category: 'Prospecting and Enrichment',
      description: 'B2B contact database and sales intelligence platform.',
      vendor_slug: 'apollo',
      primary_use_cases: ['Contact Search', 'Email Verification', 'Sequencing'],
      target_customer_segments: ['Startups', 'Agencies'],
      free_plan_available: false,
    },
  ];

  const syntheticPricingPlans: PublicPricingPlan[] = [
    {
      product_slug: 'freshsales',
      plan_name: 'Growth',
      listed_price: 15,
      currency: 'USD',
      billing_interval: 'month',
      billing_basis: 'user',
    },
    {
      product_slug: 'freshsales',
      plan_name: 'Pro',
      listed_price: 39,
      currency: 'USD',
      billing_interval: 'month',
      billing_basis: 'user',
    },
    {
      product_slug: 'apollo-io',
      plan_name: 'Basic',
      listed_price: 49,
      currency: 'USD',
      billing_interval: 'month',
      billing_basis: 'user',
    },
  ];

  const syntheticIndiaSuitability: PublicIndiaSuitability[] = [
    {
      product_slug: 'freshsales',
      inr_billing_status: 'confirmed',
      gst_invoice_status: 'confirmed',
    },
    {
      product_slug: 'apollo-io',
      inr_billing_status: 'not_supported',
      gst_invoice_status: 'unknown',
    },
  ];

  describe('Empty Catalogue State (Production Baseline)', () => {
    it('displays mandatory intentional empty state when no products are approved', () => {
      render(
        <SoftwareCatalogueIndex
          initialProducts={[]}
          initialVendors={[]}
          initialPricingPlans={[]}
          initialIndiaSuitability={[]}
        />
      );

      // Exact required headline
      expect(
        screen.getByText('No software products are currently approved for publication.')
      ).toBeDefined();

      // Explanation regarding Dimension 6 clearances and source verification
      expect(
        screen.getByText(/Dimension 6 \(Commercial Republication\) permissions/i)
      ).toBeDefined();

      // Zero-clearance baseline explanation
      expect(
        screen.getByText(/Zero-Clearance Governance Baseline/i)
      ).toBeDefined();

      // Assert zero product cards exist
      expect(screen.queryByText('Freshsales CRM')).toBeNull();
      expect(screen.queryByText('Apollo Lead Intelligence')).toBeNull();

      // Verify category tabs render with 0 count
      expect(screen.getByText('All Categories')).toBeDefined();
      expect(screen.getByText('0 products published')).toBeDefined();
    });

    it('renders the 19 published products by default under D-024 independent factual reporting', () => {
      render(<SoftwareCatalogueIndex />);

      expect(screen.getByText(/Showing/i)).toBeDefined();
      expect(screen.getByText(/published products/i)).toBeDefined();
      expect(screen.getByText('Freshsales')).toBeDefined();
      expect(screen.queryByText('June.so')).toBeNull();
    });
  });

  describe('Product Grid & Attribute Rendering', () => {
    it('renders approved products with vendor, pricing, and India suitability attributes', () => {
      render(
        <SoftwareCatalogueIndex
          initialProducts={syntheticProducts}
          initialVendors={syntheticVendors}
          initialPricingPlans={syntheticPricingPlans}
          initialIndiaSuitability={syntheticIndiaSuitability}
        />
      );

      // Products rendered
      expect(screen.getByText('Freshsales CRM')).toBeDefined();
      expect(screen.getByText('Apollo Lead Intelligence')).toBeDefined();

      // Category badges
      expect(screen.getAllByText('CRM and Revenue Operations').length).toBeGreaterThan(0);
      expect(screen.getAllByText('Prospecting and Enrichment').length).toBeGreaterThan(0);

      // Vendor info
      expect(screen.getByText(/Freshworks Inc\./)).toBeDefined();
      expect(screen.getByText(/HQ: India/)).toBeDefined();

      // Free tier badge
      expect(screen.getByText('Free tier available')).toBeDefined();

      // Starting prices
      expect(screen.getByText('$15 / user / month')).toBeDefined();
      expect(screen.getByText('$49 / user / month')).toBeDefined();

      // India suitability badges
      expect(screen.getByText('INR Billing: Supported')).toBeDefined();
      expect(screen.getByText('GST Invoices: Available')).toBeDefined();
      expect(screen.getByText('INR Billing: Not supported')).toBeDefined();
      expect(screen.getByText('GST Invoices: Unknown')).toBeDefined();

      // Primary use cases
      expect(screen.getByText('Lead Scoring')).toBeDefined();
      expect(screen.getByText('Contact Search')).toBeDefined();

      // View profile link
      const links = screen.getAllByRole('link', { name: /View Profile/i });
      expect(links.length).toBe(2);
      expect(links[0]?.getAttribute('href')).toBe('/software/freshsales');
      expect(links[1]?.getAttribute('href')).toBe('/software/apollo-io');
    });
  });

  describe('Search Functionality', () => {
    it('filters products by name (case-insensitive)', () => {
      render(
        <SoftwareCatalogueIndex
          initialProducts={syntheticProducts}
          initialVendors={syntheticVendors}
          initialPricingPlans={syntheticPricingPlans}
          initialIndiaSuitability={syntheticIndiaSuitability}
        />
      );

      const searchInput = screen.getByRole('searchbox');
      fireEvent.change(searchInput, { target: { value: 'freshsales' } });

      expect(screen.getByText('Freshsales CRM')).toBeDefined();
      expect(screen.queryByText('Apollo Lead Intelligence')).toBeNull();
    });

    it('filters products by description text', () => {
      render(
        <SoftwareCatalogueIndex
          initialProducts={syntheticProducts}
          initialVendors={syntheticVendors}
          initialPricingPlans={syntheticPricingPlans}
          initialIndiaSuitability={syntheticIndiaSuitability}
        />
      );

      const searchInput = screen.getByRole('searchbox');
      fireEvent.change(searchInput, { target: { value: 'telephony' } });

      expect(screen.getByText('Freshsales CRM')).toBeDefined();
      expect(screen.queryByText('Apollo Lead Intelligence')).toBeNull();
    });

    it('filters products by primary use cases capability', () => {
      render(
        <SoftwareCatalogueIndex
          initialProducts={syntheticProducts}
          initialVendors={syntheticVendors}
          initialPricingPlans={syntheticPricingPlans}
          initialIndiaSuitability={syntheticIndiaSuitability}
        />
      );

      const searchInput = screen.getByRole('searchbox');
      fireEvent.change(searchInput, { target: { value: 'Sequencing' } });

      expect(screen.queryByText('Freshsales CRM')).toBeNull();
      expect(screen.getByText('Apollo Lead Intelligence')).toBeDefined();
    });

    it('filters products by target customer segment', () => {
      render(
        <SoftwareCatalogueIndex
          initialProducts={syntheticProducts}
          initialVendors={syntheticVendors}
          initialPricingPlans={syntheticPricingPlans}
          initialIndiaSuitability={syntheticIndiaSuitability}
        />
      );

      const searchInput = screen.getByRole('searchbox');
      fireEvent.change(searchInput, { target: { value: 'SMB' } });

      expect(screen.getByText('Freshsales CRM')).toBeDefined();
      expect(screen.queryByText('Apollo Lead Intelligence')).toBeNull();
    });

    it('displays no-matching-results state and allows resetting filters', () => {
      render(
        <SoftwareCatalogueIndex
          initialProducts={syntheticProducts}
          initialVendors={syntheticVendors}
          initialPricingPlans={syntheticPricingPlans}
          initialIndiaSuitability={syntheticIndiaSuitability}
        />
      );

      const searchInput = screen.getByRole('searchbox');
      fireEvent.change(searchInput, { target: { value: 'NonExistentProductQuery123' } });

      expect(screen.getByText('No matching software products found')).toBeDefined();
      expect(screen.queryByText('Freshsales CRM')).toBeNull();
      expect(screen.queryByText('Apollo Lead Intelligence')).toBeNull();

      // Reset filters button restores all items
      const resetButton = screen.getByRole('button', { name: /Reset filters/i });
      fireEvent.click(resetButton);

      expect(screen.getByText('Freshsales CRM')).toBeDefined();
      expect(screen.getByText('Apollo Lead Intelligence')).toBeDefined();
    });
  });

  describe('Category Filtering & Tab Counts', () => {
    it('isolates products by selected category', () => {
      render(
        <SoftwareCatalogueIndex
          initialProducts={syntheticProducts}
          initialVendors={syntheticVendors}
          initialPricingPlans={syntheticPricingPlans}
          initialIndiaSuitability={syntheticIndiaSuitability}
        />
      );

      const prospectingTab = screen.getByRole('tab', { name: /Prospecting and Enrichment/i });
      fireEvent.click(prospectingTab);

      expect(screen.queryByText('Freshsales CRM')).toBeNull();
      expect(screen.getByText('Apollo Lead Intelligence')).toBeDefined();

      const allTab = screen.getByRole('tab', { name: /All Categories/i });
      fireEvent.click(allTab);

      expect(screen.getByText('Freshsales CRM')).toBeDefined();
      expect(screen.getByText('Apollo Lead Intelligence')).toBeDefined();
    });

    it('combines category filter and search query correctly', () => {
      render(
        <SoftwareCatalogueIndex
          initialProducts={syntheticProducts}
          initialVendors={syntheticVendors}
          initialPricingPlans={syntheticPricingPlans}
          initialIndiaSuitability={syntheticIndiaSuitability}
        />
      );

      // Select CRM category
      const crmTab = screen.getByRole('tab', { name: /CRM and Revenue Operations/i });
      fireEvent.click(crmTab);

      // Search for Apollo (which is in Prospecting)
      const searchInput = screen.getByRole('searchbox');
      fireEvent.change(searchInput, { target: { value: 'Apollo' } });

      // No matches because Apollo is not CRM
      expect(screen.getByText('No matching software products found')).toBeDefined();
    });
  });

  describe('Zero Fallback & Zero Leakage Enforcement', () => {
    it('ensures no candidate_id, evidence excerpts, or internal notes are rendered in the DOM', () => {
      const { container } = render(
        <SoftwareCatalogueIndex
          initialProducts={syntheticProducts}
          initialVendors={syntheticVendors}
          initialPricingPlans={syntheticPricingPlans}
          initialIndiaSuitability={syntheticIndiaSuitability}
        />
      );

      const html = container.innerHTML;
      expect(html).not.toContain('cand_crm');
      expect(html).not.toContain('cand_pro');
      expect(html).not.toContain('evidence_excerpt');
      expect(html).not.toContain('evidence_reference');
      expect(html).not.toContain('reviewer_status');
    });
  });

  describe('Synthetic Demo Terminology & Unclipped India Suitability Badges', () => {
    it('labels counts as synthetic demonstration products in demo mode and renders unclipped India suitability labels', () => {
      const { container } = render(
        <SoftwareCatalogueIndex
          initialProducts={syntheticProducts}
          initialVendors={syntheticVendors}
          initialPricingPlans={syntheticPricingPlans}
          initialIndiaSuitability={syntheticIndiaSuitability}
          isDemoMode
        />
      );

      expect(screen.getByText(/synthetic demonstration products/i)).toBeDefined();
      expect(screen.queryByText(/approved products/i)).toBeNull();

      const badgeLabels = [
        screen.getByText('INR Billing: Supported'),
        screen.getByText('GST Invoices: Available'),
        screen.getByText('INR Billing: Not supported'),
        screen.getByText('GST Invoices: Unknown'),
      ];
      for (const labelEl of badgeLabels) {
        expect(labelEl.className).not.toContain('truncate');
      }

      const indiaGrids = container.querySelectorAll('.grid.grid-cols-2');
      expect(indiaGrids.length).toBe(0);
    });

    it('uses opaque high-contrast design tokens for active category count badges instead of translucent white overlays', () => {
      const { container } = render(
        <SoftwareCatalogueIndex
          initialProducts={syntheticProducts}
          initialVendors={syntheticVendors}
          initialPricingPlans={syntheticPricingPlans}
          initialIndiaSuitability={syntheticIndiaSuitability}
          isDemoMode
        />
      );

      const activeTab = screen.getByRole('tab', { name: /All Categories/i });
      const activeBadge = activeTab.querySelector('span');
      expect(activeBadge).not.toBeNull();
      expect(activeBadge?.className).toContain('bg-accent');
      expect(activeBadge?.className).toContain('text-accent-foreground');
      expect(activeBadge?.className).not.toContain('bg-primary-foreground/20');
      expect(container.querySelector('.bg-primary-foreground\\/20')).toBeNull();
    });
  });

  describe('India Operational Quick Filters, Sort & Initial Category', () => {
    it('filters strictly by confirmed INR Billing and GST Invoices without inferring unknown records', () => {
      render(
        <SoftwareCatalogueIndex
          initialProducts={syntheticProducts}
          initialVendors={syntheticVendors}
          initialPricingPlans={syntheticPricingPlans}
          initialIndiaSuitability={syntheticIndiaSuitability}
        />
      );

      const inrBtn = screen.getByRole('button', { name: 'INR Billing Supported' });
      fireEvent.click(inrBtn);
      expect(inrBtn.getAttribute('aria-pressed')).toBe('true');
      expect(screen.getByText('Freshsales CRM')).toBeDefined();
      expect(screen.queryByText('Apollo Lead Intelligence')).toBeNull();

      const gstBtn = screen.getByRole('button', { name: 'GST Invoice Available' });
      fireEvent.click(gstBtn);
      expect(screen.getByText('Freshsales CRM')).toBeDefined();
    });

    it('honors initialCategory prop and allows alphabetical sorting', () => {
      render(
        <SoftwareCatalogueIndex
          initialProducts={syntheticProducts}
          initialVendors={syntheticVendors}
          initialPricingPlans={syntheticPricingPlans}
          initialIndiaSuitability={syntheticIndiaSuitability}
          initialCategory="Prospecting and Enrichment"
        />
      );

      expect(screen.queryByText('Freshsales CRM')).toBeNull();
      expect(screen.getByText('Apollo Lead Intelligence')).toBeDefined();

      fireEvent.click(screen.getByRole('button', { name: /Reset all filters/i }));
      expect(screen.getByText('Freshsales CRM')).toBeDefined();

      const sortSelect = screen.getByLabelText('Sort software directory');
      fireEvent.change(sortSelect, { target: { value: 'name_asc' } });
      const headings = screen.getAllByRole('heading', { level: 3 }).map((el) => el.textContent);
      expect(headings[0]).toBe('Apollo Lead Intelligence');
      expect(headings[1]).toBe('Freshsales CRM');
    });
  });
});
