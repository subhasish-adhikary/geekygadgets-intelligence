import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProductIndiaSuitabilitySection } from '../product-india-suitability-section';
import type { PublicIndiaSuitability } from '@/types/catalogue';

describe('ProductIndiaSuitabilitySection Component', () => {
  it('renders clean empty state when no India suitability data is available', () => {
    render(<ProductIndiaSuitabilitySection suitability={null} />);

    expect(
      screen.getByRole('heading', { level: 2, name: 'India Market Suitability' })
    ).toBeDefined();
    expect(
      screen.getByText('No verified India-market operational data has been published for this product.')
    ).toBeDefined();
  });

  it('renders confirmed operational attributes with verified badges and factual descriptions', () => {
    const suitability: PublicIndiaSuitability = {
      product_slug: 'freshsales',
      inr_billing_status: 'confirmed',
      inr_billing_supported: true,
      gst_invoice_status: 'confirmed',
      gst_invoice_supported: true,
      legal_contracting_entity: 'Freshworks Technologies India Pvt. Ltd.',
      support_region: 'India / APAC',
      support_hours: '24x5 IST',
      india_data_coverage: 'Verified pan-India B2B coverage',
      data_residency_options: 'AWS Mumbai (ap-south-1)',
      local_availability: 'Direct Indian Legal Entity',
    };

    render(<ProductIndiaSuitabilitySection suitability={suitability} />);

    expect(screen.getByText('Supported')).toBeDefined();
    expect(screen.getByText('Available')).toBeDefined();
    expect(screen.getByText('INR billing is documented as supported.')).toBeDefined();
    expect(screen.getByText('GST invoice availability is documented as available.')).toBeDefined();
    expect(screen.getByText('Freshworks Technologies India Pvt. Ltd.')).toBeDefined();
    expect(screen.getByText('India / APAC (24x5 IST)')).toBeDefined();
    expect(screen.getByText('Verified pan-India B2B coverage')).toBeDefined();
    expect(screen.getByText('AWS Mumbai (ap-south-1)')).toBeDefined();
    expect(screen.getByText('Direct Indian Legal Entity')).toBeDefined();

    // Verify absence of unverified operational assertions
    expect(screen.queryByText(/native inr pricing and invoicing/i)).toBeNull();
    expect(screen.queryByText(/gstin recognition/i)).toBeNull();
  });

  it('renders not_supported status accurately without inferring foreign-currency processing or tax restrictions', () => {
    const suitability: PublicIndiaSuitability = {
      product_slug: 'foreign-tool',
      inr_billing_status: 'not_supported',
      inr_billing_supported: false,
      gst_invoice_status: 'not_supported',
      gst_invoice_supported: false,
    };

    render(<ProductIndiaSuitabilitySection suitability={suitability} />);

    expect(screen.getByText('Not supported')).toBeDefined();
    expect(screen.getByText('Not available')).toBeDefined();
    expect(screen.getByText('INR billing is documented as not supported.')).toBeDefined();
    expect(screen.getByText('GST invoices are documented as not available.')).toBeDefined();

    // Must NOT infer foreign-currency processing or subscription invoice bans
    expect(screen.queryByText(/foreign currency/i)).toBeNull();
    expect(screen.queryByText(/subscriptions/i)).toBeNull();
  });

  it('resolves contradictory enum and boolean data to Unknown with neutral descriptions', () => {
    const suitability: PublicIndiaSuitability = {
      product_slug: 'contradictory-tool',
      inr_billing_status: 'confirmed',
      inr_billing_supported: false, // Contradicts status enum!
      gst_invoice_status: 'unknown',
      gst_invoice_supported: null,
    };

    render(<ProductIndiaSuitabilitySection suitability={suitability} />);

    // Both should display Unknown
    const unknownBadges = screen.getAllByText('Unknown');
    expect(unknownBadges.length).toBe(2);
    expect(screen.getByText('INR billing support is not documented or unverified.')).toBeDefined();
    expect(screen.getByText('GST invoice availability is not documented or unverified.')).toBeDefined();
  });

  it('renders "Not documented" for missing string fields without fabricating facts like "Global only"', () => {
    const partialSuitability: PublicIndiaSuitability = {
      product_slug: 'minimal-suitability',
      inr_billing_status: 'unknown',
      gst_invoice_status: 'unknown',
      // None of the optional string fields provided
    };

    render(<ProductIndiaSuitabilitySection suitability={partialSuitability} />);

    const notDocumentedItems = screen.getAllByText('Not documented');
    // legal_contracting_entity, support, data_coverage, data_residency, local_availability
    expect(notDocumentedItems.length).toBe(5);

    // Explicit check: must NOT fabricate "Global only"
    expect(screen.queryByText(/global only/i)).toBeNull();
  });

  it('does NOT render any aggregate or composite suitability score or rating', () => {
    const suitability: PublicIndiaSuitability = {
      product_slug: 'scoring-check',
      inr_billing_status: 'confirmed',
      inr_billing_supported: true,
      gst_invoice_status: 'confirmed',
      gst_invoice_supported: true,
    };

    render(<ProductIndiaSuitabilitySection suitability={suitability} />);

    expect(screen.queryByText(/score/i)).toBeNull();
    expect(screen.queryByText(/rating/i)).toBeNull();
    expect(screen.queryByText(/grade/i)).toBeNull();
    expect(screen.queryByText(/%/)).toBeNull();
  });
});
