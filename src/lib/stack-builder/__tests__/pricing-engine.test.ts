import { describe, it, expect } from 'vitest';
import type { PublicPricingPlan } from '@/types/catalogue';
import type { BudgetConstraints, StackInventoryItem } from '@/types/stack-builder';
import {
  ExplicitFxRateSchema,
  aggregateRecurringCosts,
  calculateCostImpactDelta,
  calculateStackCostSummary,
  convertCurrencyWithExplicitFx,
  evaluateInventoryItemPricing,
  evaluatePricingRecord,
  evaluatePublishedPlanPricing,
  normalizeBillingBasis,
  normalizeBillingInterval,
  type ExplicitFxRate,
} from '../pricing-engine';

const BASE_BUDGET: BudgetConstraints = {
  max_recurring_budget: 1000,
  currency: 'USD',
  tax_inclusive: true,
  billing_preference: 'monthly',
  max_acceptable_commitment: 'annual',
  budget_flexibility: 'strict',
};

const VALID_USD_INR_FX: ExplicitFxRate = {
  from_currency: 'USD',
  to_currency: 'INR',
  rate: 84.5,
  source: 'Synthetic Central FX Feed',
  as_of_timestamp: '2026-11-25T00:00:00Z',
};

describe('Phase 4.3 Pricing Engine', () => {
  // ===========================================================================
  // 1. Monthly vs Annual Billing
  // ===========================================================================
  describe('1. Monthly versus annual billing', () => {
    it('evaluates confirmed monthly flat and per-seat costs accurately', () => {
      const monthlyFlatPlan: PublicPricingPlan = {
        product_slug: 'synth-crm',
        plan_name: 'Growth Monthly',
        listed_price: 250,
        currency: 'usd',
        billing_interval: 'Monthly',
        billing_basis: 'Flat',
        annual_commitment: false,
        tax_treatment: 'Exclusive of taxes',
        pricing_status: 'Publicly listed',
      };

      const res = evaluatePublishedPlanPricing(monthlyFlatPlan, 'Synthetic CRM');
      expect(res.pricing_state).toBe('quantified_comparable');
      expect(res.original_currency).toBe('USD');
      expect(res.normalized_billing_interval).toBe('month');
      expect(res.normalized_billing_basis).toBe('flat');
      expect(res.period_recurring_cost).toBe(250);
      expect(res.annual_commitment).toBe(false);
    });

    it('preserves monthly and annual intervals without treating them as interchangeable totals', () => {
      const monthlyItem: StackInventoryItem = {
        id: 'inv-m',
        source: 'published_catalogue',
        product_slug: 'synth-tool-m',
        product_name: 'Synthetic Monthly Tool',
        recurring_cost: 100,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'flat',
        user_reported_capabilities: [],
        user_reported_integrations: [],
        status: 'essential',
      };
      const annualItem: StackInventoryItem = {
        id: 'inv-y',
        source: 'published_catalogue',
        product_slug: 'synth-tool-y',
        product_name: 'Synthetic Annual Tool',
        recurring_cost: 1200,
        currency: 'USD',
        billing_interval: 'year',
        billing_basis: 'flat',
        user_reported_capabilities: [],
        user_reported_integrations: [],
        status: 'essential',
      };

      const evalM = evaluateInventoryItemPricing(monthlyItem);
      const evalY = evaluateInventoryItemPricing(annualItem);

      expect(evalM.period_recurring_cost).toBe(100);
      expect(evalM.normalized_billing_interval).toBe('month');
      expect(evalY.period_recurring_cost).toBe(1200);
      expect(evalY.normalized_billing_interval).toBe('year');
      expect(evalY.annual_commitment).toBe(true);

      // Strict default aggregation MUST NOT blindly add 100 + 1200 = 1300
      const strictAgg = aggregateRecurringCosts([evalM, evalY], {
        target_currency: 'USD',
        target_interval: 'month',
      });
      expect(strictAgg.interval_comparable).toBe(false);
      expect(strictAgg.is_complete).toBe(false);
      expect(strictAgg.comparable_total).toBeNull();
      expect(strictAgg.totals_by_currency_and_interval).toEqual({
        'USD|month': 100,
        'USD|year': 1200,
      });
      expect(strictAgg.annual_commitment_exposure.has_annual_commitment).toBe(true);

      // With explicit amortization authorized on confirmed annual totals, computes amortized display while preserving annual commitment exposure
      const amortizedAgg = aggregateRecurringCosts([evalM, evalY], {
        target_currency: 'USD',
        target_interval: 'month',
        allow_annual_to_monthly_amortization: true,
      });
      expect(amortizedAgg.interval_comparable).toBe(true);
      expect(amortizedAgg.is_complete).toBe(true);
      expect(amortizedAgg.comparable_total).toBe(200); // 100 + (1200 / 12)
      expect(amortizedAgg.annual_commitment_exposure.has_annual_commitment).toBe(true);
    });

    it('refuses to blindly amortize catalog Annual plans whose price period (monthly-billed-annually vs annual total) is unconfirmed', () => {
      const ambiguousAnnualPlan: PublicPricingPlan = {
        product_slug: 'synth-crm',
        plan_name: 'Pro (Annual)',
        listed_price: 39,
        currency: 'USD',
        billing_interval: 'Annual',
        billing_basis: 'Per Seat',
        annual_commitment: true,
        pricing_status: 'Publicly listed',
      };

      const evalPlan = evaluatePublishedPlanPricing(ambiguousAnnualPlan, 'Synthetic CRM', {
        confirmed_seats: 10,
      });
      expect(evalPlan.is_annual_total_amount).toBeNull();

      // Even if amortization is allowed, must NOT divide 390 by 12 unless confirmed annual total
      const agg = aggregateRecurringCosts([evalPlan], {
        target_currency: 'USD',
        target_interval: 'month',
        allow_annual_to_monthly_amortization: true,
      });
      expect(agg.interval_comparable).toBe(false);
      expect(agg.comparable_total).toBeNull();
    });
  });

  // ===========================================================================
  // 2. Per-Seat vs Per-User Pricing
  // ===========================================================================
  describe('2. Per-seat and per-user pricing', () => {
    it('keeps per-seat and per-user billing bases distinct and non-interchangeable', () => {
      expect(normalizeBillingBasis('Per Seat')).toBe('seat');
      expect(normalizeBillingBasis('Per User')).toBe('user');
      expect(normalizeBillingInterval('monthly')).toBe('month');

      const seatPlan: PublicPricingPlan = {
        product_slug: 'synth-seq',
        plan_name: 'Starter',
        listed_price: 45,
        currency: 'USD',
        billing_interval: 'Monthly',
        billing_basis: 'Per Seat',
        pricing_status: 'Publicly listed',
      };

      // Passing confirmed_users for a 'seat' plan MUST NOT treat user count as interchangeable with seats
      const mismatchedUserQty = evaluatePublishedPlanPricing(seatPlan, 'Synthetic Sequencer', {
        confirmed_users: 5,
      });
      expect(mismatchedUserQty.pricing_state).toBe('unverified');
      expect(mismatchedUserQty.period_recurring_cost).toBeNull();

      // Passing confirmed_seats computes exact recurring cost
      const matchedSeats = evaluatePublishedPlanPricing(seatPlan, 'Synthetic Sequencer', {
        confirmed_seats: 5,
      });
      expect(matchedSeats.pricing_state).toBe('quantified_comparable');
      expect(matchedSeats.normalized_billing_basis).toBe('seat');
      expect(matchedSeats.period_recurring_cost).toBe(225);

      // Conversely, a 'user' plan MUST reject confirmed_seats and accept confirmed_users
      const userPlan: PublicPricingPlan = {
        product_slug: 'synth-enr',
        plan_name: 'Team',
        listed_price: 30,
        currency: 'USD',
        billing_interval: 'Monthly',
        billing_basis: 'Per User',
        pricing_status: 'Publicly listed',
      };

      const mismatchedSeatQty = evaluatePublishedPlanPricing(userPlan, 'Synthetic Enricher', {
        confirmed_seats: 4,
      });
      expect(mismatchedSeatQty.pricing_state).toBe('unverified');
      expect(mismatchedSeatQty.period_recurring_cost).toBeNull();

      const matchedUsers = evaluatePublishedPlanPricing(userPlan, 'Synthetic Enricher', {
        confirmed_users: 4,
      });
      expect(matchedUsers.pricing_state).toBe('quantified_comparable');
      expect(matchedUsers.normalized_billing_basis).toBe('user');
      expect(matchedUsers.period_recurring_cost).toBe(120);
    });

    it('enforces minimum_seats commitment floor accurately without silently underpricing', () => {
      const minSeatPlan: PublicPricingPlan = {
        product_slug: 'synth-crm',
        plan_name: 'Team',
        listed_price: 50,
        currency: 'USD',
        billing_interval: 'Monthly',
        billing_basis: 'Per Seat',
        minimum_seats: 5,
        pricing_status: 'Publicly listed',
      };

      const res = evaluatePublishedPlanPricing(minSeatPlan, 'Synthetic CRM', {
        confirmed_seats: 2,
      });
      expect(res.pricing_state).toBe('quantified_comparable');
      expect(res.requested_quantity).toBe(2);
      expect(res.minimum_seats).toBe(5);
      expect(res.effective_billable_quantity).toBe(5);
      expect(res.period_recurring_cost).toBe(250);
      expect(res.notes.some((n) => n.includes('minimum seat commitment of 5'))).toBe(true);
    });
  });

  // ===========================================================================
  // 3. Missing Price, Currency, Interval, Quantity & Implementation Exclusions
  // ===========================================================================
  describe('3. Missing fields, quote-required, unavailable, unverified & fee exclusions', () => {
    it('does not infer missing price, currency, billing interval, or quantity', () => {
      // Missing price -> unavailable
      const noPrice = evaluatePublishedPlanPricing(
        { product_slug: 's1', plan_name: 'Tier', listed_price: null, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat' },
        'Tool Missing Price'
      );
      expect(noPrice.pricing_state).toBe('unavailable');
      expect(noPrice.period_recurring_cost).toBeNull();

      // Missing currency -> unverified
      const noCurr = evaluatePublishedPlanPricing(
        { product_slug: 's2', plan_name: 'Tier', listed_price: 99, currency: null, billing_interval: 'Monthly', billing_basis: 'Flat' },
        'Tool Missing Currency'
      );
      expect(noCurr.pricing_state).toBe('unverified');
      expect(noCurr.period_recurring_cost).toBeNull();

      // Missing interval -> unverified
      const noInterval = evaluatePublishedPlanPricing(
        { product_slug: 's3', plan_name: 'Tier', listed_price: 99, currency: 'USD', billing_interval: undefined, billing_basis: 'Flat' },
        'Tool Missing Interval'
      );
      expect(noInterval.pricing_state).toBe('unverified');
      expect(noInterval.period_recurring_cost).toBeNull();

      // Missing seat quantity -> unverified
      const noQty = evaluatePublishedPlanPricing(
        { product_slug: 's4', plan_name: 'Tier', listed_price: 99, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Per Seat' },
        'Tool Missing Qty'
      );
      expect(noQty.pricing_state).toBe('unverified');
      expect(noQty.period_recurring_cost).toBeNull();

      // Unconfirmed account total -> unverified
      const unconfirmedAcct = evaluatePublishedPlanPricing(
        { product_slug: 's5', plan_name: 'Tier', listed_price: 499, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Account' },
        'Tool Unconfirmed Account',
        { is_account_total_confirmed: false }
      );
      expect(unconfirmedAcct.pricing_state).toBe('unverified');
      expect(unconfirmedAcct.period_recurring_cost).toBeNull();

      // Usage pricing -> unverified
      const usagePlan = evaluatePublishedPlanPricing(
        { product_slug: 's6', plan_name: 'Usage', listed_price: 0.05, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Usage' },
        'Tool Usage'
      );
      expect(usagePlan.pricing_state).toBe('unverified');
    });

    it('represents quote-required, unavailable, unverified, and free pricing distinctly', () => {
      const quotePlan = evaluatePublishedPlanPricing(
        { product_slug: 'q', plan_name: 'Enterprise', listed_price: null, pricing_status: 'Contact sales / Custom quote' },
        'Enterprise Tool'
      );
      const unavailPlan = evaluatePublishedPlanPricing(
        { product_slug: 'u', plan_name: 'Standard', listed_price: null, pricing_status: 'Not listed' },
        'Unlisted Tool'
      );
      const unverifiedPlan = evaluatePublishedPlanPricing(
        { product_slug: 'v', plan_name: 'Draft', listed_price: 100, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', pricing_status: 'unverified' },
        'Unverified Tool'
      );
      const freePlan = evaluatePublishedPlanPricing(
        { product_slug: 'f', plan_name: 'Free Forever', listed_price: 0, pricing_status: 'Publicly listed' },
        'Free Tool'
      );

      expect(quotePlan.pricing_state).toBe('quote_required');
      expect(unavailPlan.pricing_state).toBe('unavailable');
      expect(unverifiedPlan.pricing_state).toBe('unverified');
      expect(freePlan.pricing_state).toBe('free');
      expect(freePlan.period_recurring_cost).toBe(0);

      // Mixing verified $100 with quote_required must NOT fabricate $100 as complete comparable total
      const validMonthly = evaluatePublishedPlanPricing(
        { product_slug: 'ok', plan_name: 'Starter', listed_price: 100, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat' },
        'Valid Tool'
      );
      const agg = aggregateRecurringCosts([validMonthly, quotePlan], { target_currency: 'USD' });
      expect(agg.is_complete).toBe(false);
      expect(agg.unpriced_tool_count).toBe(1);
      expect(agg.comparable_total).toBeNull();
      expect(agg.totals_by_currency_and_interval['USD|month']).toBe(100);
    });

    it('keeps implementation, migration, and maintenance fees strictly outside quantified v1 recurring totals', () => {
      const itemWithOneTimeFees = evaluatePricingRecord({
        item_id: 'tool-with-fees',
        product_slug: 'synth-erp',
        product_name: 'Synthetic ERP',
        plan_name: 'Core',
        rate_mode: 'reported_total',
        amount: 300,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'flat',
        non_recurring_fees: {
          implementation_fee: 4500,
          migration_fee: 1500,
          maintenance_fee: 800,
          currency: 'USD',
        },
      });

      expect(itemWithOneTimeFees.pricing_state).toBe('quantified_comparable');
      expect(itemWithOneTimeFees.period_recurring_cost).toBe(300); // NOT 7100!
      expect(itemWithOneTimeFees.excluded_non_recurring_fees.length).toBe(3);

      const agg = aggregateRecurringCosts([itemWithOneTimeFees], { target_currency: 'USD' });
      expect(agg.comparable_total).toBe(300);
      expect(agg.excluded_non_recurring_fees.map((f) => f.category)).toEqual([
        'implementation',
        'migration',
        'maintenance',
      ]);
    });
  });

  // ===========================================================================
  // 4. Multi-Currency & Sourced FX Conversion
  // ===========================================================================
  describe('4. Multi-currency comparability and explicit sourced FX conversion', () => {
    it('preserves original currencies and refuses totals across USD and INR without explicit FX rate', () => {
      const usdTool = evaluateInventoryItemPricing({
        id: 'inv-usd',
        source: 'published_catalogue',
        product_slug: 'synth-usd',
        product_name: 'Synthetic USD Tool',
        recurring_cost: 100,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'flat',
        user_reported_capabilities: [],
        user_reported_integrations: [],
        status: 'essential',
      }, { target_currency: 'INR' });

      const inrTool = evaluateInventoryItemPricing({
        id: 'inv-inr',
        source: 'published_catalogue',
        product_slug: 'synth-inr',
        product_name: 'Synthetic INR Tool',
        recurring_cost: 5000,
        currency: 'INR',
        billing_interval: 'month',
        billing_basis: 'flat',
        user_reported_capabilities: [],
        user_reported_integrations: [],
        status: 'essential',
      }, { target_currency: 'INR' });

      expect(usdTool.original_currency).toBe('USD');
      expect(usdTool.fx_missing_for_target).toBe(true);
      expect(usdTool.fx_conversion).toBeNull();

      const { summary } = calculateStackCostSummary([usdTool, inrTool], [inrTool], {
        ...BASE_BUDGET,
        currency: 'INR',
      });

      expect(summary.currency_comparable).toBe(false);
      expect(summary.current_recurring_spend.amount).toBeNull();
      expect(summary.current_recurring_spend.is_complete).toBe(false);
      expect(summary.current_recurring_spend.mixed_currencies).toEqual(['INR', 'USD']);
      expect(summary.potential_recurring_difference.comparable).toBe(false);
      expect(summary.potential_recurring_difference.amount).toBeNull();
    });

    it('rejects malformed FX rates missing source or timestamp', () => {
      expect(() =>
        ExplicitFxRateSchema.parse({
          from_currency: 'USD',
          to_currency: 'INR',
          rate: 84,
          source: '',
          as_of_timestamp: '2026-11-25T00:00:00Z',
        })
      ).toThrow();

      expect(() =>
        ExplicitFxRateSchema.parse({
          from_currency: 'USD',
          to_currency: 'INR',
          rate: 84,
          source: 'FX Desk',
          as_of_timestamp: 'not-a-valid-timestamp',
        })
      ).toThrow();

      const attemptNoFx = convertCurrencyWithExplicitFx(100, 'USD', 'INR', []);
      expect(attemptNoFx.fx_missing).toBe(true);
      expect(attemptNoFx.converted_amount).toBeNull();
    });

    it('converts across currencies ONLY when explicit FX rate, source, and timestamp are supplied while preserving original price', () => {
      const fxRates = [VALID_USD_INR_FX];

      const usdTool = evaluateInventoryItemPricing(
        {
          id: 'inv-usd',
          source: 'published_catalogue',
          product_slug: 'synth-usd',
          product_name: 'Synthetic USD Tool',
          recurring_cost: 100,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
        { target_currency: 'INR', fx_rates: fxRates }
      );

      const inrTool = evaluateInventoryItemPricing(
        {
          id: 'inv-inr',
          source: 'published_catalogue',
          product_slug: 'synth-inr',
          product_name: 'Synthetic INR Tool',
          recurring_cost: 5000,
          currency: 'INR',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
        { target_currency: 'INR', fx_rates: fxRates }
      );

      // Original currency & price strictly preserved
      expect(usdTool.original_currency).toBe('USD');
      expect(usdTool.period_recurring_cost).toBe(100);
      expect(usdTool.fx_missing_for_target).toBe(false);
      expect(usdTool.fx_conversion).toEqual({
        from_currency: 'USD',
        to_currency: 'INR',
        rate: 84.5,
        source: 'Synthetic Central FX Feed',
        as_of_timestamp: '2026-11-25T00:00:00Z',
        converted_recurring_cost: 8450,
      });

      const { summary, current_aggregation } = calculateStackCostSummary(
        [usdTool, inrTool],
        [inrTool],
        { ...BASE_BUDGET, currency: 'INR' },
        { fx_rates: fxRates }
      );

      expect(current_aggregation.fx_conversions_applied.length).toBe(1);
      expect(summary.currency_comparable).toBe(true);
      expect(summary.current_recurring_spend.amount).toBe(13450); // 8450 + 5000
      expect(summary.proposed_recurring_spend.amount).toBe(5000);
      expect(summary.potential_recurring_difference.comparable).toBe(true);
      expect(summary.potential_recurring_difference.amount).toBe(-8450);

      const delta = calculateCostImpactDelta([usdTool, inrTool], [inrTool], 'INR', { fx_rates: fxRates });
      expect(delta).toEqual({
        currency: 'INR',
        monthly_delta: -8450,
        comparable: true,
        unpriced_items: false,
      });
    });
  });

  // ===========================================================================
  // 5. Determinism Across Reordered Inputs
  // ===========================================================================
  describe('5. Deterministic outputs across reordered input arrays', () => {
    it('produces byte-for-byte identical aggregations regardless of input ordering', () => {
      const a = evaluatePublishedPlanPricing(
        { product_slug: 'a', plan_name: 'A', listed_price: 100, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat' },
        'Tool A'
      );
      const b = evaluatePublishedPlanPricing(
        { product_slug: 'b', plan_name: 'B', listed_price: 200, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat' },
        'Tool B'
      );
      const c = evaluatePublishedPlanPricing(
        { product_slug: 'c', plan_name: 'C', listed_price: null, pricing_status: 'Custom quote' },
        'Tool C'
      );

      const agg1 = aggregateRecurringCosts([a, b, c], { target_currency: 'USD' });
      const agg2 = aggregateRecurringCosts([c, a, b], { target_currency: 'USD' });
      const agg3 = aggregateRecurringCosts([b, c, a], { target_currency: 'USD' });

      expect(JSON.stringify(agg1)).toBe(JSON.stringify(agg2));
      expect(JSON.stringify(agg2)).toBe(JSON.stringify(agg3));
    });
  });
});
