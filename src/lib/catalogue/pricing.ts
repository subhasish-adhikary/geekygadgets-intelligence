import type { PublicPricingPlan, PublicProduct } from '@/types/catalogue';

export interface StartingPriceInfo {
  display: string;
  hasFreePlan: boolean;
  isQuoteOnly: boolean;
  isIncomparable: boolean;
  numericPrice: number | null;
  currency: string | null;
  interval: string | null;
  basis: string | null;
}

/**
 * Maps standard currency codes to common display symbols.
 */
export function formatCurrency(currency?: string | null): string {
  if (!currency) return '';
  const upper = currency.toUpperCase().trim();
  switch (upper) {
    case 'USD':
      return '$';
    case 'INR':
      return '₹';
    case 'EUR':
      return '€';
    case 'GBP':
      return '£';
    default:
      return `${upper} `;
  }
}

/**
 * Formats a starting price for a product based on its published pricing plans and product metadata.
 * 
 * Rules:
 * 1. Preserves interval and billing basis.
 * 2. Formats starting price only when cleared numeric price and currency are available.
 * 3. Never combines incomparable currencies or intervals into one price (returns neutral "Pricing varies").
 * 4. Never estimates missing prices.
 * 5. Identifies free plan availability when present.
 * 6. Identifies quote-based / contact sales plans when no numeric prices are listed.
 */
export function formatStartingPrice(
  plans: PublicPricingPlan[] = [],
  product?: PublicProduct | null
): StartingPriceInfo {
  const hasFreePlan = Boolean(
    product?.free_plan_available === true ||
    plans.some((p) => p.listed_price === 0 || p.plan_name.toLowerCase().includes('free'))
  );

  // Filter numeric paid plans (price > 0)
  const numericPaidPlans = plans.filter(
    (p): p is PublicPricingPlan & { listed_price: number } =>
      typeof p.listed_price === 'number' && p.listed_price !== null && p.listed_price > 0
  );

  // Case 1: No numeric paid plans
  if (numericPaidPlans.length === 0) {
    // If there is a free tier and zero paid plans
    const allFree = plans.length > 0 && plans.every((p) => p.listed_price === 0);
    if (allFree) {
      return {
        display: 'Free',
        hasFreePlan: true,
        isQuoteOnly: false,
        isIncomparable: false,
        numericPrice: 0,
        currency: null,
        interval: null,
        basis: null,
      };
    }

    if (hasFreePlan) {
      return {
        display: 'Free plan available',
        hasFreePlan: true,
        isQuoteOnly: false,
        isIncomparable: false,
        numericPrice: 0,
        currency: null,
        interval: null,
        basis: null,
      };
    }

    // Check if plans exist with quote/contact sales designations
    const isQuoteOnly =
      plans.length > 0 &&
      plans.some(
        (p) =>
          p.listed_price === null ||
          p.pricing_status?.toLowerCase().includes('quote') ||
          p.pricing_status?.toLowerCase().includes('contact')
      );

    if (isQuoteOnly) {
      return {
        display: 'Contact sales / Custom quote',
        hasFreePlan: false,
        isQuoteOnly: true,
        isIncomparable: false,
        numericPrice: null,
        currency: null,
        interval: null,
        basis: null,
      };
    }

    return {
      display: 'Pricing not listed',
      hasFreePlan: false,
      isQuoteOnly: false,
      isIncomparable: false,
      numericPrice: null,
      currency: null,
      interval: null,
      basis: null,
    };
  }

  // Case 2: Numeric paid plans exist
  // Requirement: Every numeric paid plan being compared must have a known currency, billing interval, and billing basis.
  // If any required comparison attribute is missing from a numeric paid plan, return "Pricing varies" rather than selecting a misleading starting price.
  const hasIncompletePlan = numericPaidPlans.some(
    (p) =>
      !p.currency ||
      !p.currency.trim() ||
      !p.billing_interval ||
      !p.billing_interval.trim() ||
      !p.billing_basis ||
      !p.billing_basis.trim()
  );

  if (hasIncompletePlan) {
    return {
      display: 'Pricing varies',
      hasFreePlan,
      isQuoteOnly: false,
      isIncomparable: true,
      numericPrice: null,
      currency: null,
      interval: null,
      basis: null,
    };
  }

  // Check currencies across all numeric paid plans
  const currencies = Array.from(
    new Set(
      numericPaidPlans
        .map((p) => p.currency!.toUpperCase().trim())
        .filter(Boolean)
    )
  );

  if (currencies.length > 1) {
    // Incomparable currencies (e.g. USD and INR)
    return {
      display: 'Pricing varies',
      hasFreePlan,
      isQuoteOnly: false,
      isIncomparable: true,
      numericPrice: null,
      currency: null,
      interval: null,
      basis: null,
    };
  }

  // Check intervals and bases
  const intervals = Array.from(
    new Set(
      numericPaidPlans
        .map((p) => p.billing_interval?.toLowerCase().trim())
        .filter((i): i is string => Boolean(i))
    )
  );

  const bases = Array.from(
    new Set(
      numericPaidPlans
        .map((p) => p.billing_basis?.toLowerCase().trim())
        .filter((b): b is string => Boolean(b))
    )
  );

  if (intervals.length > 1 || bases.length > 1) {
    // Incomparable billing intervals or bases without standardisation
    return {
      display: 'Pricing varies',
      hasFreePlan,
      isQuoteOnly: false,
      isIncomparable: true,
      numericPrice: null,
      currency: currencies[0] ?? null,
      interval: null,
      basis: null,
    };
  }

  // Standard uniform plans: determine lowest plan
  const firstPlan = numericPaidPlans[0];
  if (!firstPlan) {
    return {
      display: 'Pricing not listed',
      hasFreePlan,
      isQuoteOnly: false,
      isIncomparable: false,
      numericPrice: null,
      currency: null,
      interval: null,
      basis: null,
    };
  }

  const lowestPlan = numericPaidPlans.reduce((min, p) =>
    p.listed_price < min.listed_price ? p : min
  , firstPlan);

  const currSym = formatCurrency(lowestPlan.currency);
  const formattedAmount = lowestPlan.listed_price.toLocaleString('en-US');

  const parts: string[] = [];
  if (lowestPlan.billing_basis) {
    parts.push(lowestPlan.billing_basis.toLowerCase().trim());
  }
  if (lowestPlan.billing_interval) {
    parts.push(lowestPlan.billing_interval.toLowerCase().trim());
  }

  const suffix = parts.length > 0 ? ` / ${parts.join(' / ')}` : '';
  const display = `${currSym}${formattedAmount}${suffix}`;

  return {
    display,
    hasFreePlan,
    isQuoteOnly: false,
    isIncomparable: false,
    numericPrice: lowestPlan.listed_price,
    currency: lowestPlan.currency ?? null,
    interval: lowestPlan.billing_interval ?? null,
    basis: lowestPlan.billing_basis ?? null,
  };
}
