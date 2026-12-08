import { z } from 'zod';
import type { PublicPricingPlan } from '@/types/catalogue';
import type {
  BudgetConstraints,
  CostBucket,
  CostImpactDelta,
  StackCostSummary,
  StackInventoryItem,
} from '@/types/stack-builder';
import type { NormalizedInventoryItem } from './inventory-normalization';
import {
  CostBucketSchema,
  CostImpactDeltaSchema,
  StackCostSummarySchema,
} from './schemas';

// =============================================================================
// 1. Schemas & Domain Contracts for Phase 4.3 Pricing Engine
// =============================================================================

export const PricingEvaluationStateSchema = z.enum([
  'quantified_comparable',
  'free',
  'quote_required',
  'unavailable',
  'unverified',
]);
export type PricingEvaluationState = z.infer<typeof PricingEvaluationStateSchema>;

export const NormalizedBillingIntervalSchema = z.enum([
  'month',
  'quarter',
  'year',
  'other',
  'missing',
]);
export type NormalizedBillingInterval = z.infer<typeof NormalizedBillingIntervalSchema>;

export const NormalizedBillingBasisSchema = z.enum([
  'seat',
  'user',
  'account',
  'flat',
  'usage',
  'other',
  'missing',
]);
export type NormalizedBillingBasis = z.infer<typeof NormalizedBillingBasisSchema>;

export const ExplicitFxRateSchema = z.object({
  from_currency: z.string().trim().min(1, 'Source currency is required'),
  to_currency: z.string().trim().min(1, 'Target currency is required'),
  rate: z.number().finite('FX rate must be finite').positive('FX rate must be strictly positive'),
  source: z.string().trim().min(1, 'FX rate source is required'),
  as_of_timestamp: z
    .string()
    .trim()
    .min(1, 'FX rate timestamp is required')
    .refine(
      (ts) => !Number.isNaN(Date.parse(ts)),
      'FX rate timestamp must be a valid ISO-8601 date/time string'
    ),
});
export type ExplicitFxRate = z.infer<typeof ExplicitFxRateSchema>;

export const NonRecurringFeesSchema = z.object({
  implementation_fee: z.number().finite().min(0).nullish(),
  migration_fee: z.number().finite().min(0).nullish(),
  maintenance_fee: z.number().finite().min(0).nullish(),
  currency: z.string().trim().min(1).nullish(),
});
export type NonRecurringFeesInput = z.infer<typeof NonRecurringFeesSchema>;

export const PricingQuantityContextSchema = z.object({
  confirmed_seats: z.number().int().min(1).nullish(),
  confirmed_users: z.number().int().min(1).nullish(),
  is_account_total_confirmed: z.boolean().nullish(),
});
export type PricingQuantityContext = z.infer<typeof PricingQuantityContextSchema>;

export interface AppliedFxConversion {
  from_currency: string;
  to_currency: string;
  rate: number;
  source: string;
  as_of_timestamp: string;
  converted_recurring_cost: number;
}

export interface ExcludedNonRecurringFeeItem {
  category: 'implementation' | 'migration' | 'maintenance';
  amount: number;
  currency: string | null;
}

export interface EvaluatedPricingItem {
  item_id: string;
  product_slug: string | null;
  product_name: string;
  plan_name: string | null;
  pricing_state: PricingEvaluationState;
  original_unit_price: number | null;
  original_currency: string | null;
  original_billing_interval_raw: string | null;
  normalized_billing_interval: NormalizedBillingInterval;
  original_billing_basis_raw: string | null;
  normalized_billing_basis: NormalizedBillingBasis;
  requested_quantity: number | null;
  minimum_seats: number | null;
  effective_billable_quantity: number | null;
  period_recurring_cost: number | null;
  is_annual_total_amount: boolean | null;
  annual_commitment: boolean | null;
  tax_treatment: string | null;
  fx_conversion: AppliedFxConversion | null;
  fx_missing_for_target: boolean;
  excluded_non_recurring_fees: ExcludedNonRecurringFeeItem[];
  notes: string[];
}

export interface PricingEvaluationOptions {
  target_currency?: string | null;
  fx_rates?: readonly ExplicitFxRate[];
  allow_annual_to_monthly_amortization?: boolean;
}

export interface RecurringSpendAggregation {
  target_currency: string | null;
  target_interval: 'month' | 'year' | 'quarter';
  comparable_total: number | null;
  is_complete: boolean;
  currency_comparable: boolean;
  interval_comparable: boolean;
  unpriced_tool_count: number;
  mixed_currencies: string[];
  mixed_intervals: NormalizedBillingInterval[];
  totals_by_currency_and_interval: Record<string, number>;
  item_evaluations: EvaluatedPricingItem[];
  excluded_non_recurring_fees: ExcludedNonRecurringFeeItem[];
  fx_conversions_applied: AppliedFxConversion[];
  annual_commitment_exposure: {
    has_annual_commitment: boolean;
    unspecified_commitments: boolean;
  };
  tax_qualification: string;
  limitations: string[];
}

// =============================================================================
// 2. Deterministic Normalization & Classification Helpers
// =============================================================================

/**
 * Deterministic 2-decimal currency rounding avoiding binary IEEE 754 noise.
 */
export function roundCurrencyAmount(val: number): number {
  const sign = val < 0 ? -1 : 1;
  const rounded = sign * (Math.round((Math.abs(val) + Number.EPSILON) * 100) / 100);
  return Object.is(rounded, -0) ? 0 : rounded;
}

/**
 * Formats computed monetary quantities for display strings without IEEE-754 artefacts
 * while preserving meaningful decimal precision (up to 2 decimal places).
 */
export function formatCurrencyAmountText(val: number): string {
  return String(roundCurrencyAmount(val));
}

export function normalizeCurrencyCode(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().toUpperCase();
  return trimmed.length > 0 ? trimmed : null;
}

export function normalizeBillingInterval(raw: string | null | undefined): NormalizedBillingInterval {
  if (!raw || raw.trim().length === 0) return 'missing';
  const norm = raw.toLowerCase().trim().replace(/[^a-z0-9\s_]/g, ' ').replace(/\s+/g, ' ');
  if (norm === 'month' || norm === 'monthly' || norm === 'per month' || norm === 'per_month' || norm === 'mo') {
    return 'month';
  }
  if (norm === 'quarter' || norm === 'quarterly' || norm === 'per quarter' || norm === 'per_quarter') {
    return 'quarter';
  }
  if (
    norm === 'year' ||
    norm === 'yearly' ||
    norm === 'annual' ||
    norm === 'annually' ||
    norm === 'per year' ||
    norm === 'per_year' ||
    norm === 'yr'
  ) {
    return 'year';
  }
  return 'other';
}

export function normalizeBillingBasis(raw: string | null | undefined): NormalizedBillingBasis {
  if (!raw || raw.trim().length === 0) return 'missing';
  const norm = raw.toLowerCase().trim().replace(/[^a-z0-9\s_/]/g, ' ').replace(/\s+/g, ' ');

  // Keep seat vs user strictly distinct
  if (norm === 'seat' || norm === 'per seat' || norm === 'per_seat' || norm === 'seats') {
    return 'seat';
  }
  if (norm === 'user' || norm === 'per user' || norm === 'per_user' || norm === 'users') {
    return 'user';
  }
  if (norm === 'account' || norm === 'per account' || norm === 'workspace' || norm === 'per workspace' || norm === 'org' || norm === 'organization') {
    return 'account';
  }
  if (norm === 'flat' || norm === 'flat fee' || norm === 'flat_fee' || norm === 'fixed') {
    return 'flat';
  }
  if (norm === 'usage' || norm === 'usage based' || norm === 'usage_based' || norm === 'metered' || norm === 'credits') {
    return 'usage';
  }
  return 'other';
}

const QUOTE_STATUS_PHRASES = [
  'custom quote',
  'quote based',
  'quote required',
  'contact sales',
  'call for pricing',
  'negotiated',
  'custom pricing',
] as const;

const QUOTE_STATUS_TOKENS = new Set(['quote', 'custom', 'negotiated']);

export function isQuoteRequiredStatus(status: string | null | undefined): boolean {
  if (!status || status.trim().length === 0) return false;
  const normalized = status
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ');

  for (const phrase of QUOTE_STATUS_PHRASES) {
    const regex = new RegExp(`(^|\\s)${phrase}(\\s|$)`);
    if (regex.test(normalized)) return true;
  }

  const tokens = normalized.split(' ').filter(Boolean);
  return tokens.some((t) => QUOTE_STATUS_TOKENS.has(t));
}

export function isExplicitUnavailableStatus(status: string | null | undefined): boolean {
  if (!status || status.trim().length === 0) return false;
  const norm = status.toLowerCase().trim().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ');
  return (
    norm === 'unavailable' ||
    norm === 'not listed' ||
    norm === 'not_listed' ||
    norm === 'unlisted' ||
    norm === 'undisclosed'
  );
}

export function isExplicitUnverifiedStatus(status: string | null | undefined): boolean {
  if (!status || status.trim().length === 0) return false;
  const norm = status.toLowerCase().trim().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ');
  return norm === 'unverified' || norm === 'draft' || norm === 'stale' || norm === 'unknown';
}

// =============================================================================
// 3. Explicit Sourced Currency Conversion
// =============================================================================

export interface FxConversionAttempt {
  converted_amount: number | null;
  fx_conversion: AppliedFxConversion | null;
  fx_missing: boolean;
  explanation: string;
}

/**
 * Converts a numeric amount from originalCurrency into targetCurrency ONLY when an
 * explicit, validated, sourced FX rate with timestamp is supplied.
 * Never invents exchange rates and never replaces original currency values.
 */
export function convertCurrencyWithExplicitFx(
  amount: number,
  originalCurrency: string,
  targetCurrency: string,
  fxRates: readonly ExplicitFxRate[] = []
): FxConversionAttempt {
  const fromNorm = normalizeCurrencyCode(originalCurrency);
  const toNorm = normalizeCurrencyCode(targetCurrency);

  if (!fromNorm || !toNorm) {
    return {
      converted_amount: null,
      fx_conversion: null,
      fx_missing: true,
      explanation: 'Currency conversion skipped: missing original or target currency code.',
    };
  }

  if (fromNorm === toNorm) {
    return {
      converted_amount: amount,
      fx_conversion: null,
      fx_missing: false,
      explanation: `Original currency ${fromNorm} matches target currency ${toNorm}; no FX conversion required.`,
    };
  }

  // Locate explicit matching rate (deterministically validate all rates)
  const matchingRates: ExplicitFxRate[] = [];
  for (const rawRate of fxRates) {
    const parsed = ExplicitFxRateSchema.parse(rawRate);
    if (
      normalizeCurrencyCode(parsed.from_currency) === fromNorm &&
      normalizeCurrencyCode(parsed.to_currency) === toNorm
    ) {
      matchingRates.push(parsed);
    }
  }

  if (matchingRates.length === 0) {
    return {
      converted_amount: null,
      fx_conversion: null,
      fx_missing: true,
      explanation: `Currency conversion from ${fromNorm} to ${toNorm} refused: no explicit sourced FX rate and timestamp supplied.`,
    };
  }

  // Deterministic tie-break by timestamp descending then source if multiple matching rates supplied
  matchingRates.sort((a, b) => {
    const timeDiff = Date.parse(b.as_of_timestamp) - Date.parse(a.as_of_timestamp);
    if (timeDiff !== 0) return timeDiff;
    return a.source.localeCompare(b.source);
  });

  const selected = matchingRates[0]!;
  const converted = roundCurrencyAmount(amount * selected.rate);

  return {
    converted_amount: converted,
    fx_conversion: {
      from_currency: fromNorm,
      to_currency: toNorm,
      rate: selected.rate,
      source: selected.source,
      as_of_timestamp: selected.as_of_timestamp,
      converted_recurring_cost: converted,
    },
    fx_missing: false,
    explanation: `Converted ${amount} ${fromNorm} -> ${converted} ${toNorm} at explicit rate ${selected.rate} (source: ${selected.source}, as of ${selected.as_of_timestamp}). Original ${fromNorm} amount preserved.`,
  };
}

// =============================================================================
// 4. Individual Pricing Record Evaluators
// =============================================================================

export interface PricingRecordInput {
  item_id: string;
  product_slug: string | null;
  product_name: string;
  plan_name: string | null;
  /**
   * Distinguishes per-unit catalog plan rates (multiplied by seats/users)
   * from reported total recurring spend on an inventory item.
   */
  rate_mode: 'unit_rate' | 'reported_total';
  amount: number | null;
  currency: string | null;
  billing_interval: string | null;
  billing_basis: string | null;
  minimum_seats?: number | null;
  annual_commitment?: boolean | null;
  tax_treatment?: string | null;
  pricing_status?: string | null;
  quantity_context?: PricingQuantityContext | null;
  non_recurring_fees?: NonRecurringFeesInput | null;
  /**
   * When billing_interval is 'year' on a catalog plan vs inventory item:
   * Only when true is the numeric amount treated as a full annual bill eligible for /12 amortization;
   * otherwise SaaS "Annual" unit rates (which may be billed annually per monthly-quoted rate)
   * are preserved strictly without guessing 12x or /12 math.
   */
  is_annual_total_amount?: boolean | null;
}

function extractExcludedNonRecurringFees(
  fees: NonRecurringFeesInput | null | undefined,
  fallbackCurrency: string | null
): { items: ExcludedNonRecurringFeeItem[]; notes: string[] } {
  if (!fees) return { items: [], notes: [] };
  const parsed = NonRecurringFeesSchema.parse(fees);
  const feeCurrency = normalizeCurrencyCode(parsed.currency) ?? fallbackCurrency;
  const items: ExcludedNonRecurringFeeItem[] = [];
  const notes: string[] = [];

  if (parsed.implementation_fee !== null && parsed.implementation_fee !== undefined && parsed.implementation_fee > 0) {
    items.push({ category: 'implementation', amount: parsed.implementation_fee, currency: feeCurrency });
    notes.push(`Excluded one-time implementation fee (${parsed.implementation_fee} ${feeCurrency ?? 'unspecified currency'}) from v1 recurring-cost totals.`);
  }
  if (parsed.migration_fee !== null && parsed.migration_fee !== undefined && parsed.migration_fee > 0) {
    items.push({ category: 'migration', amount: parsed.migration_fee, currency: feeCurrency });
    notes.push(`Excluded one-time migration fee (${parsed.migration_fee} ${feeCurrency ?? 'unspecified currency'}) from v1 recurring-cost totals.`);
  }
  if (parsed.maintenance_fee !== null && parsed.maintenance_fee !== undefined && parsed.maintenance_fee > 0) {
    items.push({ category: 'maintenance', amount: parsed.maintenance_fee, currency: feeCurrency });
    notes.push(`Excluded separate maintenance fee (${parsed.maintenance_fee} ${feeCurrency ?? 'unspecified currency'}) from v1 recurring-cost totals.`);
  }

  return { items, notes };
}

/**
 * Evaluates a normalized pricing record strictly preserving original currency,
 * billing interval, billing basis, non-recurring exclusions, and explicit missing/unverified states.
 */
export function evaluatePricingRecord(
  input: PricingRecordInput,
  options?: PricingEvaluationOptions
): EvaluatedPricingItem {
  const original_currency = normalizeCurrencyCode(input.currency);
  const normalized_billing_interval = normalizeBillingInterval(input.billing_interval);
  const normalized_billing_basis = normalizeBillingBasis(input.billing_basis);
  const { items: excluded_non_recurring_fees, notes: feeNotes } = extractExcludedNonRecurringFees(
    input.non_recurring_fees,
    original_currency
  );
  const notes: string[] = [...feeNotes];

  const baseResult = (
    pricing_state: PricingEvaluationState,
    overrides?: Partial<EvaluatedPricingItem>
  ): EvaluatedPricingItem => ({
    item_id: input.item_id,
    product_slug: input.product_slug,
    product_name: input.product_name,
    plan_name: input.plan_name,
    pricing_state,
    original_unit_price: input.amount,
    original_currency,
    original_billing_interval_raw: input.billing_interval,
    normalized_billing_interval,
    original_billing_basis_raw: input.billing_basis,
    normalized_billing_basis,
    requested_quantity: null,
    minimum_seats: input.minimum_seats ?? null,
    effective_billable_quantity: null,
    period_recurring_cost: null,
    is_annual_total_amount: input.is_annual_total_amount ?? null,
    annual_commitment: input.annual_commitment ?? (normalized_billing_interval === 'year' ? true : null),
    tax_treatment: input.tax_treatment ?? null,
    fx_conversion: null,
    fx_missing_for_target: false,
    excluded_non_recurring_fees,
    notes,
    ...overrides,
  });

  // 1. Validate numeric finiteness if provided
  if (input.amount !== null && input.amount !== undefined) {
    if (!Number.isFinite(input.amount) || input.amount < 0) {
      notes.push(`Invalid negative or non-finite pricing amount for ${input.product_name}.`);
      return baseResult('unverified');
    }
  }

  // 2. Quote-required check (must take precedence over missing price when explicitly quote-based)
  if (isQuoteRequiredStatus(input.pricing_status) || (input.amount === null && isQuoteRequiredStatus(input.plan_name))) {
    notes.push(`Pricing for ${input.product_name} requires a custom vendor quote or sales negotiation.`);
    return baseResult('quote_required');
  }

  // 3. Explicit unverified status check
  if (isExplicitUnverifiedStatus(input.pricing_status)) {
    notes.push(`Pricing record status for ${input.product_name} is "${input.pricing_status}"; commercial verification required.`);
    return baseResult('unverified');
  }

  // 4. Unavailable / null price check
  if (input.amount === null || input.amount === undefined || isExplicitUnavailableStatus(input.pricing_status)) {
    notes.push(`Pricing amount is unavailable or unlisted for ${input.product_name}.`);
    return baseResult('unavailable');
  }

  // 5. Explicitly Free ($0) pricing
  if (input.amount === 0) {
    notes.push(`Plan pricing for ${input.product_name} is explicitly listed as $0 / Free.`);
    let fx_conversion: AppliedFxConversion | null = null;
    if (options?.target_currency && original_currency && original_currency !== normalizeCurrencyCode(options.target_currency)) {
      const fx = convertCurrencyWithExplicitFx(0, original_currency, options.target_currency, options.fx_rates);
      fx_conversion = fx.fx_conversion;
    }
    return baseResult('free', {
      period_recurring_cost: 0,
      fx_conversion,
      fx_missing_for_target: false,
    });
  }

  // 6. Paid numeric pricing (> 0): strictly require currency, interval, basis, and required quantity
  if (!original_currency) {
    notes.push(`Currency is missing for ${input.product_name}; cannot establish comparable cost without verified currency.`);
    return baseResult('unverified');
  }

  if (normalized_billing_interval === 'missing' || normalized_billing_interval === 'other') {
    notes.push(
      `Billing interval is missing or unrecognized ("${input.billing_interval ?? 'unspecified'}") for ${input.product_name}; cannot infer billing period.`
    );
    return baseResult('unverified');
  }

  if (
    normalized_billing_basis === 'missing' ||
    normalized_billing_basis === 'other' ||
    normalized_billing_basis === 'usage'
  ) {
    notes.push(
      `Billing basis "${input.billing_basis ?? 'unspecified'}" (${normalized_billing_basis}) cannot be reliably quantified without verified fixed units or usage schedules.`
    );
    return baseResult('unverified');
  }

  // 7. Basis-specific quantity checks (strictly separating per-seat and per-user)
  const qCtx = input.quantity_context ? PricingQuantityContextSchema.parse(input.quantity_context) : {};
  let requested_quantity: number | null = null;
  let effective_billable_quantity: number | null = null;
  let period_recurring_cost: number;

  if (normalized_billing_basis === 'seat') {
    const seats = qCtx.confirmed_seats ?? null;
    if (seats === null || seats === undefined) {
      notes.push(
        `Per-seat pricing (${input.amount} ${original_currency}/seat) requires confirmed seat quantity; cannot substitute user counts or team size.`
      );
      return baseResult('unverified');
    }
    requested_quantity = seats;
    const minSeats = input.minimum_seats ?? 1;
    effective_billable_quantity = Math.max(seats, minSeats);
    if (seats < minSeats) {
      notes.push(
        `Requested ${seats} seats is below minimum seat commitment of ${minSeats}; calculated using minimum ${minSeats} seats.`
      );
    }
    period_recurring_cost =
      input.rate_mode === 'reported_total'
        ? roundCurrencyAmount(input.amount)
        : roundCurrencyAmount(input.amount * effective_billable_quantity);
  } else if (normalized_billing_basis === 'user') {
    const users = qCtx.confirmed_users ?? null;
    if (users === null || users === undefined) {
      notes.push(
        `Per-user pricing (${input.amount} ${original_currency}/user) requires confirmed user quantity; cannot substitute seat counts or team size.`
      );
      return baseResult('unverified');
    }
    requested_quantity = users;
    const minSeats = input.minimum_seats ?? 1;
    effective_billable_quantity = Math.max(users, minSeats);
    if (users < minSeats) {
      notes.push(
        `Requested ${users} users is below minimum quantity of ${minSeats}; calculated using minimum ${minSeats}.`
      );
    }
    period_recurring_cost =
      input.rate_mode === 'reported_total'
        ? roundCurrencyAmount(input.amount)
        : roundCurrencyAmount(input.amount * effective_billable_quantity);
  } else if (normalized_billing_basis === 'account') {
    if (qCtx.is_account_total_confirmed !== true) {
      notes.push(
        `Account-level pricing for ${input.product_name} lacks confirmation that amount is the complete recurring charge without seat or usage add-ons.`
      );
      return baseResult('unverified');
    }
    requested_quantity = 1;
    effective_billable_quantity = 1;
    period_recurring_cost = roundCurrencyAmount(input.amount);
  } else {
    // 'flat'
    requested_quantity = 1;
    effective_billable_quantity = 1;
    period_recurring_cost = roundCurrencyAmount(input.amount);
  }

  // 8. Tax & Discount non-inference warning if tax_treatment is unknown or excluded
  const taxLower = input.tax_treatment?.toLowerCase().trim() ?? 'unknown';
  if (taxLower === 'unknown' || !input.tax_treatment) {
    notes.push('Tax treatment is unknown; unverified taxes and discounts are excluded and not inferred.');
  }

  // 9. Explicit sourced FX conversion when target_currency differs
  let fx_conversion: AppliedFxConversion | null = null;
  let fx_missing_for_target = false;

  if (options?.target_currency) {
    const targetNorm = normalizeCurrencyCode(options.target_currency);
    if (targetNorm && targetNorm !== original_currency) {
      const fxAttempt = convertCurrencyWithExplicitFx(
        period_recurring_cost,
        original_currency,
        targetNorm,
        options.fx_rates
      );
      if (fxAttempt.fx_missing) {
        fx_missing_for_target = true;
        notes.push(fxAttempt.explanation);
      } else {
        fx_conversion = fxAttempt.fx_conversion;
        notes.push(fxAttempt.explanation);
      }
    }
  }

  return baseResult('quantified_comparable', {
    requested_quantity,
    effective_billable_quantity,
    period_recurring_cost,
    fx_conversion,
    fx_missing_for_target,
  });
}

/**
 * Evaluates a Layer 4 published pricing plan (PublicPricingPlan) against explicit quantity context.
 * Unit prices from catalogue plans are NEVER multiplied by unconfirmed team sizes or mismatched bases.
 */
export function evaluatePublishedPlanPricing(
  plan: PublicPricingPlan,
  productName: string,
  quantityContext?: PricingQuantityContext | null,
  options?: PricingEvaluationOptions & {
    non_recurring_fees?: NonRecurringFeesInput | null;
    is_annual_total_amount?: boolean | null;
  }
): EvaluatedPricingItem {
  return evaluatePricingRecord(
    {
      item_id: `${plan.product_slug}::${plan.plan_name}`,
      product_slug: plan.product_slug,
      product_name: productName,
      plan_name: plan.plan_name,
      rate_mode: 'unit_rate',
      amount: plan.listed_price ?? null,
      currency: plan.currency ?? null,
      billing_interval: plan.billing_interval ?? null,
      billing_basis: plan.billing_basis ?? null,
      minimum_seats: plan.minimum_seats ?? null,
      annual_commitment: plan.annual_commitment ?? null,
      tax_treatment: plan.tax_treatment ?? null,
      pricing_status: plan.pricing_status ?? null,
      quantity_context: quantityContext ?? null,
      non_recurring_fees: options?.non_recurring_fees ?? null,
      is_annual_total_amount: options?.is_annual_total_amount ?? null,
    },
    options
  );
}

/**
 * Evaluates a StackInventoryItem / NormalizedInventoryItem into an EvaluatedPricingItem.
 * Preserves user-reported spend provenance, enforces required currency/interval/basis/quantity,
 * and never invents missing prices or FX conversions.
 */
export function evaluateInventoryItemPricing(
  item: StackInventoryItem | NormalizedInventoryItem,
  options?: PricingEvaluationOptions & {
    non_recurring_fees?: NonRecurringFeesInput | null;
    is_account_total_confirmed?: boolean | null;
  }
): EvaluatedPricingItem {
  const normBasis = normalizeBillingBasis(item.billing_basis);

  // Map inventory seat_count strictly matching the item's declared basis (seat -> confirmed_seats, user -> confirmed_users)
  const quantity_context: PricingQuantityContext = {
    confirmed_seats: normBasis === 'seat' ? item.seat_count ?? null : null,
    confirmed_users: normBasis === 'user' ? item.seat_count ?? null : null,
    // For reported user inventory totals on account basis, honor explicit flag or treat reported total as account spend unless contradicted
    is_account_total_confirmed:
      normBasis === 'account' ? options?.is_account_total_confirmed ?? true : null,
  };

  return evaluatePricingRecord(
    {
      item_id: item.id,
      product_slug: item.product_slug ?? null,
      product_name: item.product_name,
      plan_name: item.current_plan ?? null,
      rate_mode: 'reported_total',
      amount: item.recurring_cost ?? null,
      currency: item.currency ?? null,
      billing_interval: item.billing_interval ?? null,
      billing_basis: item.billing_basis ?? null,
      annual_commitment: item.billing_interval === 'year' ? true : item.billing_interval === 'month' ? false : null,
      tax_treatment: null,
      pricing_status: null,
      quantity_context,
      non_recurring_fees: options?.non_recurring_fees ?? null,
      is_annual_total_amount: item.billing_interval === 'year' ? true : null,
    },
    options
  );
}

// =============================================================================
// 5. Multi-Item Aggregation & Comparability Summary
// =============================================================================

/**
 * Aggregates evaluated pricing items without mixing incompatible currencies or intervals.
 * Preserves original currency subtotals and produces comparable totals ONLY when all items
 * are quantified and currency + interval comparable (or explicitly converted with sourced FX).
 */
export function aggregateRecurringCosts(
  evaluatedItems: readonly EvaluatedPricingItem[],
  options?: PricingEvaluationOptions & {
    target_interval?: 'month' | 'year' | 'quarter';
    tax_inclusive_budget?: boolean;
  }
): RecurringSpendAggregation {
  const sortedItems = [...evaluatedItems].sort((a, b) => a.item_id.localeCompare(b.item_id));
  const targetCurrency = normalizeCurrencyCode(options?.target_currency);
  const targetInterval = options?.target_interval ?? 'month';

  const mixedCurrenciesSet = new Set<string>();
  const mixedIntervalsSet = new Set<NormalizedBillingInterval>();
  const totalsByCurrencyAndInterval: Record<string, number> = {};
  const excludedNonRecurringFees: ExcludedNonRecurringFeeItem[] = [];
  const fxConversionsApplied: AppliedFxConversion[] = [];
  const limitations: string[] = [];

  let unpricedToolCount = 0;
  let hasAnnualCommitment = false;
  let unspecifiedCommitments = false;
  let hasTaxUnknownOrExcluded = false;
  let hasTaxIncluded = false;

  let allQuantifiedAndConverted = true;
  let hasIncompatibleInterval = false;
  let convertedSumForTargetCurrencyAndInterval = 0;

  for (const item of sortedItems) {
    excludedNonRecurringFees.push(...item.excluded_non_recurring_fees);

    if (item.annual_commitment === true || item.normalized_billing_interval === 'year') {
      hasAnnualCommitment = true;
    } else if (item.annual_commitment === null || item.annual_commitment === undefined) {
      unspecifiedCommitments = true;
    }

    const taxStr = item.tax_treatment?.toLowerCase().trim();
    if (!taxStr || taxStr === 'unknown' || taxStr.includes('excl')) {
      hasTaxUnknownOrExcluded = true;
    } else if (taxStr.includes('incl')) {
      hasTaxIncluded = true;
    }

    if (item.pricing_state === 'quote_required' || item.pricing_state === 'unavailable' || item.pricing_state === 'unverified') {
      unpricedToolCount++;
      allQuantifiedAndConverted = false;
      limitations.push(...item.notes);
      continue;
    }

    if (item.pricing_state === 'free' || item.period_recurring_cost === 0) {
      if (item.original_currency) {
        mixedCurrenciesSet.add(item.original_currency);
      }
      continue;
    }

    // Quantified paid item
    if (item.original_currency) {
      mixedCurrenciesSet.add(item.original_currency);
    }
    mixedIntervalsSet.add(item.normalized_billing_interval);

    const bucketKey = `${item.original_currency}|${item.normalized_billing_interval}`;
    totalsByCurrencyAndInterval[bucketKey] = roundCurrencyAmount(
      (totalsByCurrencyAndInterval[bucketKey] ?? 0) + (item.period_recurring_cost ?? 0)
    );

    if (item.fx_conversion) {
      fxConversionsApplied.push(item.fx_conversion);
    }

    // Check interval & currency comparability toward targetCurrency / targetInterval
    let amountInTargetInterval: number | null = null;
    if (item.normalized_billing_interval === targetInterval) {
      amountInTargetInterval = item.period_recurring_cost;
    } else if (
      item.normalized_billing_interval === 'year' &&
      targetInterval === 'month' &&
      options?.allow_annual_to_monthly_amortization === true &&
      item.is_annual_total_amount === true &&
      item.period_recurring_cost !== null
    ) {
      amountInTargetInterval = roundCurrencyAmount(item.period_recurring_cost / 12);
      limitations.push(
        `${item.product_name} is billed annually (${item.period_recurring_cost} ${item.original_currency}/year); amortized monthly display (${amountInTargetInterval}/mo) is not cash-flow equivalent to monthly billing.`
      );
    } else {
      allQuantifiedAndConverted = false;
      hasIncompatibleInterval = true;
      limitations.push(
        `${item.product_name} billing interval "${item.normalized_billing_interval}" is not directly comparable with target "${targetInterval}" interval.`
      );
    }

    if (amountInTargetInterval !== null && targetCurrency) {
      if (item.original_currency === targetCurrency) {
        convertedSumForTargetCurrencyAndInterval = roundCurrencyAmount(
          convertedSumForTargetCurrencyAndInterval + amountInTargetInterval
        );
      } else if (item.fx_conversion) {
        // Re-convert amortized amount if needed using exact explicit FX rate
        const convertedPeriodVal =
          item.normalized_billing_interval === targetInterval
            ? item.fx_conversion.converted_recurring_cost
            : roundCurrencyAmount(amountInTargetInterval * item.fx_conversion.rate);
        convertedSumForTargetCurrencyAndInterval = roundCurrencyAmount(
          convertedSumForTargetCurrencyAndInterval + convertedPeriodVal
        );
      } else {
        allQuantifiedAndConverted = false;
      }
    } else if (!targetCurrency) {
      allQuantifiedAndConverted = false;
    }
  }

  const mixed_currencies = Array.from(mixedCurrenciesSet).sort();
  const mixed_intervals = Array.from(mixedIntervalsSet).sort();

  const currency_comparable = targetCurrency
    ? !sortedItems.some(
        (i) =>
          i.pricing_state === 'quantified_comparable' &&
          i.original_currency !== targetCurrency &&
          i.fx_conversion === null
      )
    : mixed_currencies.length <= 1;

  const interval_comparable = !hasIncompatibleInterval;

  const is_complete =
    unpricedToolCount === 0 &&
    allQuantifiedAndConverted &&
    currency_comparable &&
    interval_comparable;

  const comparable_total =
    is_complete && targetCurrency ? roundCurrencyAmount(convertedSumForTargetCurrencyAndInterval) : null;

  let tax_qualification: string;
  if (hasTaxIncluded && !hasTaxUnknownOrExcluded) {
    tax_qualification = 'Confirmed tax-inclusive pricing across evaluated items.';
  } else if (hasTaxUnknownOrExcluded && hasTaxIncluded) {
    tax_qualification =
      'Mixed tax treatment: some items include taxes while others exclude or have unverified tax treatment. Unverified taxes are not inferred.';
  } else {
    tax_qualification =
      'Tax treatment excluded or unverified; recurring figures reflect pre-tax vendor prices without inferred GST/VAT.';
  }

  return {
    target_currency: targetCurrency,
    target_interval: targetInterval,
    comparable_total,
    is_complete,
    currency_comparable,
    interval_comparable,
    unpriced_tool_count: unpricedToolCount,
    mixed_currencies,
    mixed_intervals,
    totals_by_currency_and_interval: totalsByCurrencyAndInterval,
    item_evaluations: sortedItems,
    excluded_non_recurring_fees: excludedNonRecurringFees,
    fx_conversions_applied: fxConversionsApplied,
    annual_commitment_exposure: {
      has_annual_commitment: hasAnnualCommitment,
      unspecified_commitments: unspecifiedCommitments,
    },
    tax_qualification,
    limitations: Array.from(new Set(limitations)).sort(),
  };
}

/**
 * Computes schema-validated CostImpactDelta comparing current vs proposed recurring costs.
 * Never produces a misleading numeric delta across unpriced items, unverified quantities,
 * mismatched intervals, or differing currencies lacking explicit FX rates.
 */
export function calculateCostImpactDelta(
  currentItems: readonly EvaluatedPricingItem[],
  proposedItems: readonly EvaluatedPricingItem[],
  budgetCurrency: string,
  options?: PricingEvaluationOptions
): CostImpactDelta {
  const normBudgetCurr = normalizeCurrencyCode(budgetCurrency) ?? 'USD';
  const evalOpts: PricingEvaluationOptions = {
    target_currency: normBudgetCurr,
    fx_rates: options?.fx_rates ?? [],
    allow_annual_to_monthly_amortization: options?.allow_annual_to_monthly_amortization ?? false,
  };

  const currAgg = aggregateRecurringCosts(currentItems, { ...evalOpts, target_interval: 'month' });
  const propAgg = aggregateRecurringCosts(proposedItems, { ...evalOpts, target_interval: 'month' });

  const unpriced_items = currAgg.unpriced_tool_count > 0 || propAgg.unpriced_tool_count > 0;
  const comparable =
    currAgg.is_complete &&
    propAgg.is_complete &&
    currAgg.comparable_total !== null &&
    propAgg.comparable_total !== null;

  const monthly_delta =
    comparable && currAgg.comparable_total !== null && propAgg.comparable_total !== null
      ? roundCurrencyAmount(propAgg.comparable_total - currAgg.comparable_total)
      : null;

  return CostImpactDeltaSchema.parse({
    currency: normBudgetCurr,
    monthly_delta,
    comparable,
    unpriced_items,
  });
}

/**
 * Computes a complete schema-validated StackCostSummary (Phase 4.1 contract) from
 * current vs proposed recurring pricing evaluations.
 */
export function calculateStackCostSummary(
  currentItems: readonly EvaluatedPricingItem[],
  proposedItems: readonly EvaluatedPricingItem[],
  budget: BudgetConstraints,
  options?: PricingEvaluationOptions
): {
  summary: StackCostSummary;
  current_aggregation: RecurringSpendAggregation;
  proposed_aggregation: RecurringSpendAggregation;
} {
  const targetCurr = normalizeCurrencyCode(budget.currency) ?? 'USD';
  const evalOpts: PricingEvaluationOptions = {
    target_currency: targetCurr,
    fx_rates: options?.fx_rates ?? [],
    allow_annual_to_monthly_amortization: options?.allow_annual_to_monthly_amortization ?? false,
  };

  const currAgg = aggregateRecurringCosts(currentItems, { ...evalOpts, target_interval: 'month' });
  const propAgg = aggregateRecurringCosts(proposedItems, { ...evalOpts, target_interval: 'month' });

  const toCostBucket = (agg: RecurringSpendAggregation): CostBucket =>
    CostBucketSchema.parse({
      amount: agg.comparable_total,
      currency: agg.comparable_total !== null ? targetCurr : agg.mixed_currencies.length === 1 ? agg.mixed_currencies[0] : null,
      is_complete: agg.is_complete,
      unpriced_tool_count: agg.unpriced_tool_count,
      mixed_currencies: agg.mixed_currencies,
    });

  const current_recurring_spend = toCostBucket(currAgg);
  const proposed_recurring_spend = toCostBucket(propAgg);

  const currency_comparable = currAgg.currency_comparable && propAgg.currency_comparable;
  const interval_comparable = currAgg.interval_comparable && propAgg.interval_comparable;
  const diffComparable =
    currAgg.is_complete &&
    propAgg.is_complete &&
    currAgg.comparable_total !== null &&
    propAgg.comparable_total !== null;

  let diffAmount: number | null = null;
  let diffExplanation: string;

  if (diffComparable && currAgg.comparable_total !== null && propAgg.comparable_total !== null) {
    diffAmount = roundCurrencyAmount(propAgg.comparable_total - currAgg.comparable_total);
    diffExplanation =
      diffAmount === 0
        ? `No recurring monthly spend change (${targetCurr}).`
        : diffAmount < 0
        ? `Estimated recurring monthly reduction of ${Math.abs(diffAmount)} ${targetCurr}.`
        : `Estimated recurring monthly increase of ${diffAmount} ${targetCurr}.`;
  } else if (!currency_comparable) {
    diffExplanation =
      'Recurring spend delta cannot be computed: mixed currencies lack explicit sourced FX rates with timestamps.';
  } else if (!interval_comparable) {
    diffExplanation =
      'Recurring spend delta cannot be computed directly: billing intervals differ (e.g. monthly vs annual) without compatible normalization.';
  } else {
    diffExplanation =
      'Recurring spend delta is incomplete due to unpriced, quote-required, or unverified tool pricing.';
  }

  const summary = StackCostSummarySchema.parse({
    current_recurring_spend,
    proposed_recurring_spend,
    potential_recurring_difference: {
      amount: diffAmount,
      currency: diffAmount !== null ? targetCurr : null,
      comparable: diffComparable,
      explanation: diffExplanation,
    },
    currency_comparable,
    tax_qualification: `${currAgg.tax_qualification}${budget.tax_inclusive ? ' User budget expects tax-inclusive ceiling.' : ' User budget is tax-exclusive.'}`,
    annual_commitment_exposure: {
      has_annual_commitment:
        currAgg.annual_commitment_exposure.has_annual_commitment ||
        propAgg.annual_commitment_exposure.has_annual_commitment,
      unspecified_commitments:
        currAgg.annual_commitment_exposure.unspecified_commitments ||
        propAgg.annual_commitment_exposure.unspecified_commitments,
    },
  });

  return {
    summary,
    current_aggregation: currAgg,
    proposed_aggregation: propAgg,
  };
}
