import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProductPricingMatrix } from '../product-pricing-matrix';
import type { PublicPricingPlan } from '@/types/catalogue';

describe('ProductPricingMatrix Component', () => {
  it('renders clean empty state when no plans are provided', () => {
    render(<ProductPricingMatrix plans={[]} />);

    expect(screen.getByRole('heading', { level: 2, name: 'Pricing Plans' })).toBeDefined();
    expect(
      screen.getByText('No published pricing plans are currently available for this product.')
    ).toBeDefined();
  });

  it('renders numeric paid plans with currency, interval, and basis preserved', () => {
    const plans: PublicPricingPlan[] = [
      {
        product_slug: 'freshsales',
        plan_name: 'Growth Plan',
        listed_price: 15,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'user',
        pricing_status: 'Publicly listed',
        annual_commitment: true,
        minimum_seats: 1,
        usage_limits: '1,000 marketing contacts',
        tax_treatment: 'Exclusive of applicable taxes',
      },
    ];

    render(<ProductPricingMatrix plans={plans} />);

    expect(screen.getByRole('heading', { level: 3, name: 'Growth Plan' })).toBeDefined();
    expect(screen.getByText('$15')).toBeDefined();
    expect(screen.getByText('/ user / month')).toBeDefined();
    expect(screen.getByText('Publicly listed')).toBeDefined();
    expect(screen.getByText('Annual commitment required')).toBeDefined();
    expect(screen.getByText('Minimum 1 seat')).toBeDefined();
    expect(screen.getByText('1,000 marketing contacts')).toBeDefined();
    expect(screen.getByText('Tax treatment:')).toBeDefined();
    expect(screen.getByText('Exclusive of applicable taxes')).toBeDefined();
  });

  it('renders Free plan accurately when listed_price is 0', () => {
    const freePlan: PublicPricingPlan[] = [
      {
        product_slug: 'freshsales',
        plan_name: 'Free Plan',
        listed_price: 0,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'user',
        pricing_status: 'Publicly listed',
        annual_commitment: false,
      },
    ];

    render(<ProductPricingMatrix plans={freePlan} />);

    expect(screen.getByRole('heading', { level: 3, name: 'Free Plan' })).toBeDefined();
    expect(screen.getByText('Free')).toBeDefined();
    expect(screen.getByText('No annual commitment')).toBeDefined();
    expect(screen.queryByText('$0')).toBeNull();
  });

  it('renders Custom / quote-based only when source pricing_status explicitly declares it', () => {
    const quotePlan: PublicPricingPlan[] = [
      {
        product_slug: 'freshsales',
        plan_name: 'Enterprise Plan',
        listed_price: null,
        currency: null,
        pricing_status: 'Custom / quote-based',
      },
    ];

    render(<ProductPricingMatrix plans={quotePlan} />);

    expect(screen.getByRole('heading', { level: 3, name: 'Enterprise Plan' })).toBeDefined();
    expect(screen.getByText('Custom / quote-based')).toBeDefined();
  });

  it('does NOT infer quote-based pricing from a null price alone without explicit pricing_status', () => {
    // When price is null and status is not "Custom / quote-based", must render neutral "Price not listed"
    const unlistedPlan: PublicPricingPlan[] = [
      {
        product_slug: 'tool-x',
        plan_name: 'Custom Tier',
        listed_price: null,
        currency: null,
        pricing_status: 'Requires verification',
      },
    ];

    render(<ProductPricingMatrix plans={unlistedPlan} />);

    expect(screen.getByText('Price not listed')).toBeDefined();
    expect(screen.getByText('Requires verification')).toBeDefined();
  });

  it('renders neutral price fallback when both listed_price and pricing_status are absent', () => {
    const minimalPlan: PublicPricingPlan[] = [
      {
        product_slug: 'tool-y',
        plan_name: 'Standard Tier',
        listed_price: null,
      },
    ];

    render(<ProductPricingMatrix plans={minimalPlan} />);

    expect(screen.getByText('Price not listed')).toBeDefined();
    expect(screen.queryByText('Custom / quote-based')).toBeNull();
  });

  it('preserves native currencies across incomparable plans without converting', () => {
    const mixedPlans: PublicPricingPlan[] = [
      {
        product_slug: 'tool-z',
        plan_name: 'US Plan',
        listed_price: 29,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'user',
        pricing_status: 'Publicly listed',
      },
      {
        product_slug: 'tool-z',
        plan_name: 'India Plan',
        listed_price: 1999,
        currency: 'INR',
        billing_interval: 'month',
        billing_basis: 'account',
        pricing_status: 'Publicly listed',
      },
    ];

    render(<ProductPricingMatrix plans={mixedPlans} />);

    expect(screen.getByText('$29')).toBeDefined();
    expect(screen.getByText('/ user / month')).toBeDefined();
    expect(screen.getByText('₹1,999')).toBeDefined();
    expect(screen.getByText('/ account / month')).toBeDefined();
  });

  it('preserves source amount and indicates currency is not documented when currency is missing', () => {
    const missingCurrencyPlan: PublicPricingPlan[] = [
      {
        product_slug: 'tool-no-curr',
        plan_name: 'Plan Without Currency',
        listed_price: 49,
        currency: null,
        billing_interval: 'month',
        billing_basis: 'user',
        pricing_status: 'Publicly listed',
      },
    ];

    render(<ProductPricingMatrix plans={missingCurrencyPlan} />);

    // Preserves numerical amount
    expect(screen.getByText('49')).toBeDefined();
    // Indicates currency is not documented
    expect(screen.getByText('(currency not documented)')).toBeDefined();
    // Preserves interval and basis suffix
    expect(screen.getByText('/ user / month')).toBeDefined();
  });

  it('preserves billing interval and billing basis independently', () => {
    const intervalOnlyPlan: PublicPricingPlan[] = [
      {
        product_slug: 'tool-interval',
        plan_name: 'Annual Flat Plan',
        listed_price: 120,
        currency: 'USD',
        billing_interval: 'year',
        // billing_basis omitted
      },
    ];

    const { rerender } = render(<ProductPricingMatrix plans={intervalOnlyPlan} />);
    expect(screen.getByText('$120')).toBeDefined();
    expect(screen.getByText('/ year')).toBeDefined();

    const basisOnlyPlan: PublicPricingPlan[] = [
      {
        product_slug: 'tool-basis',
        plan_name: 'Per Seat License',
        listed_price: 50,
        currency: 'USD',
        billing_basis: 'seat',
        // billing_interval omitted
      },
    ];

    rerender(<ProductPricingMatrix plans={basisOnlyPlan} />);
    expect(screen.getByText('$50')).toBeDefined();
    expect(screen.getByText('/ seat')).toBeDefined();
  });
});
