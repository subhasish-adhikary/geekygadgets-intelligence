import { describe, it, expect } from 'vitest';
import { formatStartingPrice, formatCurrency } from '../pricing';
import pricingPlansData from '@/data/catalogue/pricing_plans.json';
import type { PublicPricingPlan, PublicProduct } from '@/types/catalogue';

describe('formatCurrency', () => {
  it('formats standard currency codes to symbols', () => {
    expect(formatCurrency('USD')).toBe('$');
    expect(formatCurrency('INR')).toBe('₹');
    expect(formatCurrency('EUR')).toBe('€');
    expect(formatCurrency('GBP')).toBe('£');
  });

  it('formats unknown currencies by preserving code with trailing space', () => {
    expect(formatCurrency('CAD')).toBe('CAD ');
    expect(formatCurrency('AUD')).toBe('AUD ');
  });

  it('handles null and undefined gracefully', () => {
    expect(formatCurrency(null)).toBe('');
    expect(formatCurrency(undefined)).toBe('');
  });
});

describe('formatStartingPrice', () => {
  const dummyProduct: PublicProduct = {
    name: 'Test Tool',
    slug: 'test-tool',
    category: 'CRM and Revenue Operations',
    description: 'A test CRM tool.',
  };

  it('formats uniform numeric price with interval and basis', () => {
    const plans: PublicPricingPlan[] = [
      {
        product_slug: 'test-tool',
        plan_name: 'Starter',
        listed_price: 50,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'user',
      },
      {
        product_slug: 'test-tool',
        plan_name: 'Professional',
        listed_price: 100,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'user',
      },
    ];

    const result = formatStartingPrice(plans, dummyProduct);
    expect(result.display).toBe('$50 / user / month');
    expect(result.numericPrice).toBe(50);
    expect(result.currency).toBe('USD');
    expect(result.interval).toBe('month');
    expect(result.basis).toBe('user');
    expect(result.isIncomparable).toBe(false);
  });

  it('formats uniform INR pricing correctly', () => {
    const plans: PublicPricingPlan[] = [
      {
        product_slug: 'test-tool',
        plan_name: 'Standard',
        listed_price: 1500,
        currency: 'INR',
        billing_interval: 'month',
        billing_basis: 'user',
      },
    ];

    const result = formatStartingPrice(plans, dummyProduct);
    expect(result.display).toBe('₹1,500 / user / month');
    expect(result.numericPrice).toBe(1500);
    expect(result.currency).toBe('INR');
  });

  it('returns neutral "Pricing varies" when plans have multiple incomparable currencies', () => {
    const plans: PublicPricingPlan[] = [
      {
        product_slug: 'test-tool',
        plan_name: 'US Plan',
        listed_price: 50,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'user',
      },
      {
        product_slug: 'test-tool',
        plan_name: 'India Plan',
        listed_price: 3500,
        currency: 'INR',
        billing_interval: 'month',
        billing_basis: 'user',
      },
    ];

    const result = formatStartingPrice(plans, dummyProduct);
    expect(result.display).toBe('Pricing varies');
    expect(result.isIncomparable).toBe(true);
    expect(result.numericPrice).toBeNull();
  });

  it('returns neutral "Pricing varies" when plans have mixed billing intervals without standardisation', () => {
    const plans: PublicPricingPlan[] = [
      {
        product_slug: 'test-tool',
        plan_name: 'Monthly Tier',
        listed_price: 25,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'user',
      },
      {
        product_slug: 'test-tool',
        plan_name: 'Annual Tier',
        listed_price: 250,
        currency: 'USD',
        billing_interval: 'year',
        billing_basis: 'user',
      },
    ];

    const result = formatStartingPrice(plans, dummyProduct);
    expect(result.display).toBe('Pricing varies');
    expect(result.isIncomparable).toBe(true);
  });

  it('returns neutral "Pricing varies" when plans have mixed billing bases', () => {
    const plans: PublicPricingPlan[] = [
      {
        product_slug: 'test-tool',
        plan_name: 'Per User',
        listed_price: 20,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'user',
      },
      {
        product_slug: 'test-tool',
        plan_name: 'Flat Rate',
        listed_price: 200,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'workspace',
      },
    ];

    const result = formatStartingPrice(plans, dummyProduct);
    expect(result.display).toBe('Pricing varies');
    expect(result.isIncomparable).toBe(true);
  });

  it('detects free plan when free_plan_available is true on product', () => {
    const productWithFree: PublicProduct = {
      ...dummyProduct,
      free_plan_available: true,
    };
    const plans: PublicPricingPlan[] = [
      {
        product_slug: 'test-tool',
        plan_name: 'Growth',
        listed_price: 50,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'user',
      },
    ];

    const result = formatStartingPrice(plans, productWithFree);
    expect(result.hasFreePlan).toBe(true);
    expect(result.display).toBe('$50 / user / month');
  });

  it('detects free plan when a plan has listed_price === 0', () => {
    const plans: PublicPricingPlan[] = [
      {
        product_slug: 'test-tool',
        plan_name: 'Free Forever',
        listed_price: 0,
        currency: 'USD',
      },
      {
        product_slug: 'test-tool',
        plan_name: 'Pro',
        listed_price: 30,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'user',
      },
    ];

    const result = formatStartingPrice(plans, dummyProduct);
    expect(result.hasFreePlan).toBe(true);
    expect(result.display).toBe('$30 / user / month');
  });

  it('returns "Free" when all plans are free tier', () => {
    const plans: PublicPricingPlan[] = [
      {
        product_slug: 'test-tool',
        plan_name: 'Community',
        listed_price: 0,
        currency: 'USD',
      },
    ];

    const result = formatStartingPrice(plans, dummyProduct);
    expect(result.display).toBe('Free');
    expect(result.hasFreePlan).toBe(true);
    expect(result.numericPrice).toBe(0);
  });

  it('returns "Free plan available" when free_plan_available is true and no paid numeric plans exist', () => {
    const productWithFree: PublicProduct = {
      ...dummyProduct,
      free_plan_available: true,
    };

    const result = formatStartingPrice([], productWithFree);
    expect(result.display).toBe('Free plan available');
    expect(result.hasFreePlan).toBe(true);
  });

  it('returns "Contact sales / Custom quote" when plans exist without numeric price', () => {
    const plans: PublicPricingPlan[] = [
      {
        product_slug: 'test-tool',
        plan_name: 'Enterprise',
        listed_price: null,
        pricing_status: 'Custom quote required',
      },
    ];

    const result = formatStartingPrice(plans, dummyProduct);
    expect(result.display).toBe('Contact sales / Custom quote');
    expect(result.isQuoteOnly).toBe(true);
  });

  it('returns "Pricing not listed" when plans array is empty and free tier is not indicated', () => {
    const result = formatStartingPrice([], dummyProduct);
    expect(result.display).toBe('Pricing not listed');
    expect(result.hasFreePlan).toBe(false);
    expect(result.numericPrice).toBeNull();
  });

  describe('pricing comparability and missing attributes', () => {
    it('returns "Pricing varies" when a numeric plan is missing currency', () => {
      const plans: PublicPricingPlan[] = [
        {
          product_slug: 'test-tool',
          plan_name: 'Starter',
          listed_price: 29,
          billing_interval: 'month',
          billing_basis: 'user',
        },
      ];

      const result = formatStartingPrice(plans, dummyProduct);
      expect(result.display).toBe('Pricing varies');
      expect(result.isIncomparable).toBe(true);
      expect(result.numericPrice).toBeNull();
    });

    it('returns "Pricing varies" when a numeric plan is missing billing_interval', () => {
      const plans: PublicPricingPlan[] = [
        {
          product_slug: 'test-tool',
          plan_name: 'Starter',
          listed_price: 29,
          currency: 'USD',
          billing_basis: 'user',
        },
      ];

      const result = formatStartingPrice(plans, dummyProduct);
      expect(result.display).toBe('Pricing varies');
      expect(result.isIncomparable).toBe(true);
      expect(result.numericPrice).toBeNull();
    });

    it('returns "Pricing varies" when a numeric plan is missing billing_basis', () => {
      const plans: PublicPricingPlan[] = [
        {
          product_slug: 'test-tool',
          plan_name: 'Starter',
          listed_price: 29,
          currency: 'USD',
          billing_interval: 'month',
        },
      ];

      const result = formatStartingPrice(plans, dummyProduct);
      expect(result.display).toBe('Pricing varies');
      expect(result.isIncomparable).toBe(true);
      expect(result.numericPrice).toBeNull();
    });

    it('returns "Pricing varies" when one of multiple numeric plans has a missing comparison attribute', () => {
      const plans: PublicPricingPlan[] = [
        {
          product_slug: 'test-tool',
          plan_name: 'Starter',
          listed_price: 29,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'user',
        },
        {
          product_slug: 'test-tool',
          plan_name: 'Pro',
          listed_price: 59,
          currency: 'USD',
          billing_interval: 'month',
          // billing_basis omitted
        },
      ];

      const result = formatStartingPrice(plans, dummyProduct);
      expect(result.display).toBe('Pricing varies');
      expect(result.isIncomparable).toBe(true);
      expect(result.numericPrice).toBeNull();
    });
  });
});

describe('Zapier annual/monthly plan split', () => {
  const zapierPlans = pricingPlansData.filter((p) => p.product_slug === 'zapier');

  const plan = (name: string) => {
    const found = zapierPlans.find((p) => p.plan_name === name);
    if (!found) throw new Error(`Missing Zapier plan: ${name}`);
    return found;
  };

  it('exposes separate annual and monthly records for Professional and Team', () => {
    expect(plan('Professional (annual)').listed_price).toBe(19.99);
    expect(plan('Professional (annual)').billing_interval).toBe('Annual');
    expect(plan('Professional (annual)').annual_commitment).toBe(true);
    expect(plan('Professional (monthly)').listed_price).toBe(29.99);
    expect(plan('Professional (monthly)').billing_interval).toBe('Monthly');
    expect(plan('Professional (monthly)').annual_commitment).toBe(false);
    expect(plan('Team (annual)').listed_price).toBe(69);
    expect(plan('Team (annual)').billing_interval).toBe('Annual');
    expect(plan('Team (annual)').annual_commitment).toBe(true);
    expect(plan('Team (monthly)').listed_price).toBe(103.5);
    expect(plan('Team (monthly)').billing_interval).toBe('Monthly');
    expect(plan('Team (monthly)').annual_commitment).toBe(false);
  });

  it('does not present the annual monthly-equivalent as the monthly price', () => {
    expect(plan('Professional (monthly)').listed_price).not.toBe(19.99);
    expect(plan('Team (monthly)').listed_price).not.toBe(69);
  });

  it('preserves task volumes and Team user limits on both cadence records', () => {
    expect(plan('Professional (annual)').usage_limits).toContain('750 tasks/month');
    expect(plan('Professional (monthly)').usage_limits).toContain('750 tasks/month');
    expect(plan('Team (annual)').usage_limits).toContain('2,000 tasks/month');
    expect(plan('Team (monthly)').usage_limits).toContain('2,000 tasks/month');
    expect(plan('Team (annual)').usage_limits).toContain('25 users');
    expect(plan('Team (monthly)').usage_limits).toContain('25 users');
  });

  it('retains free and quote-only records', () => {
    expect(plan('Free').listed_price).toBe(0);
    expect(plan('Enterprise').listed_price).toBeNull();
    expect(plan('Enterprise').billing_interval).toBe('Usage-based');
  });
});
