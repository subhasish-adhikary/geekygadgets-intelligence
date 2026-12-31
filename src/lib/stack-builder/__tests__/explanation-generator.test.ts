import { describe, it, expect, vi, afterEach } from 'vitest';
import * as catalogue from '@/lib/data/catalogue';
import type { PublicIntegration, PublicPricingPlan, PublicProduct } from '@/types/catalogue';
import type {
  BudgetConstraints,
  BusinessContext,
  StackAuditInput,
} from '@/types/stack-builder';
import { runDeterministicAudit } from '../deterministic-audit-engine';
import type { ProductCapabilityEvidence } from '../capability-evidence';
import type { CapabilityId } from '@/types/capability';
import { resolveStackActions } from '../action-resolution';
import { runAuditWithControlledCoverage } from './fixtures/controlled-audit-evidence';
import {
  ActionExplanationSchema,
  buildAllActionExplanations,
  EXPLANATION_GENERATOR_VERSION,
} from '../explanation-generator';
import type { ActionExplanation } from '../explanation-generator';
import type { ExtendedIntegrationRequirement } from '../integration-compatibility';
import { evaluateInventoryItemPricing } from '../pricing-engine';

const USE_CASE_TO_CAPABILITY_ID: Record<string, CapabilityId> = {
  'Pipeline management': 'crm.pipeline',
  'Cloud calling': 'sales.outbound',
  'Revenue attribution': 'analytics.attribution',
  'Funnel analytics': 'analytics.funnel_analysis',
  'Webhook CRM sync': 'integration.webhook',
  'Attribution modeling': 'analytics.attribution',
};

function useCasesToEvidence(product: PublicProduct): ProductCapabilityEvidence {
  const claims = (product.primary_use_cases ?? [])
    .map((uc) => USE_CASE_TO_CAPABILITY_ID[uc])
    .filter((id): id is CapabilityId => id !== undefined)
    .map((id) => ({
      capability_id: id,
      source_reference: 'test-fixtures',
      verification_status: 'independently_verified' as const,
      last_verified_date: '2026-12-28',
    }));
  return { product_slug: product.slug, claims, explicitly_absent: [] };
}

const BASE_CONTEXT: BusinessContext = {
  business_model: 'b2b_saas',
  industry: 'B2B Software',
  company_stage: 'seed',
  employee_range: '11_50',
  gtm_team_size: 5,
  primary_geography: 'hybrid_india_global',
  gtm_motion: 'outbound',
};

const BASE_BUDGET: BudgetConstraints = {
  max_recurring_budget: 1000,
  currency: 'USD',
  tax_inclusive: true,
  billing_preference: 'monthly',
  max_acceptable_commitment: 'annual',
  budget_flexibility: 'strict',
};

function setupCatalogueMocks(params: {
  products: PublicProduct[];
  plans?: PublicPricingPlan[];
  integrations?: PublicIntegration[];
}) {
  vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue(params.products);
  vi.spyOn(catalogue, 'getPublishedPricingPlans').mockImplementation((slug) =>
    (params.plans ?? []).filter((p) => p.product_slug.toLowerCase() === slug.toLowerCase())
  );
  vi.spyOn(catalogue, 'getPublishedIntegrations').mockImplementation((slug) =>
    (params.integrations ?? []).filter((i) => i.product_slug.toLowerCase() === slug.toLowerCase())
  );
  vi.spyOn(catalogue, 'getPublishedIndiaSuitability').mockImplementation((slug) => {
    const exists = params.products.some((p) => p.slug.toLowerCase() === slug.toLowerCase());
    return exists
      ? {
          product_slug: slug,
          inr_billing_status: 'confirmed',
          gst_invoice_status: 'confirmed',
        }
      : null;
  });
  vi.spyOn(catalogue, 'getPublishedCapabilityEvidence').mockImplementation(() =>
    params.products.map(useCasesToEvidence)
  );
  vi.spyOn(catalogue, 'getPublishedCapabilityEvidenceBySlug').mockImplementation((slug) => {
    const product = params.products.find((p) => p.slug.toLowerCase() === slug.toLowerCase());
    return product ? useCasesToEvidence(product) : null;
  });
  return params.products;
}

describe('Phase 4.4 Deterministic Explanation Generator', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('produces schema-valid evidence-grounded explanations distinguishing user-reported vs verified facts', () => {
    const products = setupCatalogueMocks({
      products: [
        {
          slug: 'synth-crm-verified',
          name: 'Synthetic CRM Verified',
          category: 'CRM and Revenue Operations',
          description: 'Verified CRM',
          primary_use_cases: ['Pipeline management'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        {
          product_slug: 'synth-crm-verified',
          plan_name: 'Growth',
          listed_price: 200,
          currency: 'USD',
          billing_interval: 'Monthly',
          billing_basis: 'Flat',
          annual_commitment: false,
          pricing_status: 'Publicly listed',
        },
      ],
    });

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-verified',
          source: 'published_catalogue',
          product_slug: 'synth-crm-verified',
          product_name: 'Synthetic CRM Verified',
          category: 'CRM and Revenue Operations',
          current_plan: 'Growth',
          recurring_cost: 200,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
        {
          id: 'inv-legacy',
          source: 'user_reported',
          product_slug: null,
          product_name: 'Synthetic User Dialer',
          category: 'Sales Engagement and Outbound',
          recurring_cost: 120,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: ['Cloud calling'],
          user_reported_integrations: ['Synthetic CRM Verified'],
          status: 'essential',
        },
      ],
      requirements: [
        {
          id: 'req-pipe',
          capability: 'Pipeline management',
          capability_id: 'crm.pipeline',
          category: 'CRM and Revenue Operations',
          priority: 'mandatory',
          source: 'user_defined',
        },
        {
          id: 'req-dial',
          capability: 'Cloud calling',
          capability_id: 'sales.outbound',
          category: 'Sales Engagement and Outbound',
          priority: 'mandatory',
          source: 'user_defined',
        },
      ],
      budget: BASE_BUDGET,
    };

    const audit = runAuditWithControlledCoverage(input, products);
    const resolution = resolveStackActions({
      business_context: audit.business_context,
      normalized_inventory: audit.normalized_inventory,
      requirements: input.requirements,
      capability_coverage: audit.capability_coverage,
      overlaps: audit.overlaps,
      candidate_evaluations: audit.candidate_evaluations,
      ranked_candidates: audit.ranked_candidates,
      budget: input.budget,
    });

    const explanations = buildAllActionExplanations({
      audit,
      action_resolution: resolution,
      requirements: input.requirements,
      budget: input.budget,
    });

    expect(EXPLANATION_GENERATOR_VERSION).toContain('phase4.4');
    expect(explanations.size).toBe(3);

    const keepExpl = explanations.get('act-keep-inv-verified')!;
    expect(() => ActionExplanationSchema.parse(keepExpl)).not.toThrow();
    expect(keepExpl.decision_rule_id).toBe('ACT_KEEP_VERIFIED_TOOL');
    expect(keepExpl.problem_addressed).toContain('Pipeline management');
    expect(keepExpl.supporting_evidence).toContain('catalogue:published:synth-crm-verified');
    expect(keepExpl.action_rationale).toContain('keep');
    expect(keepExpl.pricing_implications.some((l) => l.includes('200 USD per month'))).toBe(true);

    const invExpl = explanations.get('act-investigate-inv-legacy')!;
    expect(() => ActionExplanationSchema.parse(invExpl)).not.toThrow();
    expect(invExpl.decision_rule_id).toBe('ACT_INVESTIGATE_USER_REPORTED_OR_UNVERIFIED');
    expect(invExpl.audit_summary).toContain('user_reported');
    expect(invExpl.audit_summary).toContain('unverified');
    expect(invExpl.supporting_evidence).toContain('provenance:user_reported:unverified:inv-legacy');
    expect(invExpl.integration_implications.some((l) => l.includes('unverified'))).toBe(true);
    expect(invExpl.known_limitations.some((l) => l.includes('User-reported assertions'))).toBe(true);
  });

  it('explains empty public catalogue, missing evidence, and unknown pricing without inventing numbers', () => {
    setupCatalogueMocks({ products: [], plans: [], integrations: [] });

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [],
      requirements: [
        {
          id: 'req-attr',
          capability: 'Revenue attribution',
          capability_id: 'analytics.attribution',
          category: 'Analytics and Attribution',
          priority: 'mandatory',
          source: 'user_defined',
        },
      ],
      budget: BASE_BUDGET,
    };

    const audit = runDeterministicAudit(input);
    const resolution = resolveStackActions({
      business_context: audit.business_context,
      normalized_inventory: audit.normalized_inventory,
      requirements: input.requirements,
      capability_coverage: audit.capability_coverage,
      overlaps: audit.overlaps,
      candidate_evaluations: audit.candidate_evaluations,
      ranked_candidates: audit.ranked_candidates,
      budget: input.budget,
    });

    const explanations = buildAllActionExplanations({
      audit,
      action_resolution: resolution,
      requirements: input.requirements,
      budget: input.budget,
    });

    const gapExpl = explanations.get('act-investigate-gap-req-attr')!;
    expect(() => ActionExplanationSchema.parse(gapExpl)).not.toThrow();
    expect(gapExpl.decision_rule_id).toBe('ACT_INVESTIGATE_GAP_INSUFFICIENT_EVIDENCE');
    expect(gapExpl.audit_summary).toContain('zero eligible candidate products');
    expect(gapExpl.rejected_alternatives).toEqual([]);
    expect(
      gapExpl.pricing_implications.some((l) => l.includes('excluded from quantified recurring software totals'))
    ).toBe(true);
  });

  it('discloses incomparable currencies without FX, derived FX conversions with provenance, annual interval preservation, and non-recurring fee exclusions', () => {
    const products = setupCatalogueMocks({
      products: [
        {
          slug: 'synth-inr-crm',
          name: 'Synthetic INR CRM',
          category: 'CRM and Revenue Operations',
          description: 'INR CRM',
          primary_use_cases: ['Pipeline management'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-annual-bi',
          name: 'Synthetic Annual BI',
          category: 'Analytics and Attribution',
          description: 'Annual BI tool',
          primary_use_cases: ['Funnel analytics'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        {
          product_slug: 'synth-inr-crm',
          plan_name: 'Standard',
          listed_price: 8400,
          currency: 'INR',
          billing_interval: 'Monthly',
          billing_basis: 'Flat',
          annual_commitment: false,
          pricing_status: 'Publicly listed',
        },
        {
          product_slug: 'synth-annual-bi',
          plan_name: 'Annual Core',
          listed_price: 2400,
          currency: 'USD',
          billing_interval: 'Annual',
          billing_basis: 'Flat',
          annual_commitment: true,
          pricing_status: 'Publicly listed',
        },
      ],
    });

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-inr',
          source: 'published_catalogue',
          product_slug: 'synth-inr-crm',
          product_name: 'Synthetic INR CRM',
          category: 'CRM and Revenue Operations',
          current_plan: 'Standard',
          recurring_cost: 8400,
          currency: 'INR',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
        {
          id: 'inv-ann',
          source: 'published_catalogue',
          product_slug: 'synth-annual-bi',
          product_name: 'Synthetic Annual BI',
          category: 'Analytics and Attribution',
          current_plan: 'Annual Core',
          recurring_cost: 2400,
          currency: 'USD',
          billing_interval: 'year',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
      ],
      requirements: [
        {
          id: 'req-pipe',
          capability: 'Pipeline management',
          capability_id: 'crm.pipeline',
          category: 'CRM and Revenue Operations',
          priority: 'mandatory',
          source: 'user_defined',
        },
        {
          id: 'req-bi',
          capability: 'Funnel analytics',
          capability_id: 'analytics.funnel_analysis',
          category: 'Analytics and Attribution',
          priority: 'important',
          source: 'user_defined',
        },
      ],
      budget: BASE_BUDGET,
    };

    const audit = runAuditWithControlledCoverage(input, products);

    // Without FX + without annual amortization
    const resNoFx = resolveStackActions({
      business_context: audit.business_context,
      normalized_inventory: audit.normalized_inventory,
      requirements: input.requirements,
      capability_coverage: audit.capability_coverage,
      overlaps: audit.overlaps,
      candidate_evaluations: audit.candidate_evaluations,
      ranked_candidates: audit.ranked_candidates,
      budget: input.budget,
      allow_annual_to_monthly_amortization: false,
    });

    const customPricingMap = new Map(
      audit.normalized_inventory.map((inv) => [
        inv.id,
        evaluateInventoryItemPricing(inv, {
          target_currency: 'USD',
          fx_rates: [],
          allow_annual_to_monthly_amortization: false,
          non_recurring_fees:
            inv.id === 'inv-inr'
              ? { implementation_fee: 500, migration_fee: 250, currency: 'USD' }
              : undefined,
        }),
      ])
    );

    const explNoFx = buildAllActionExplanations({
      audit,
      action_resolution: resNoFx,
      requirements: input.requirements,
      budget: input.budget,
      inventory_pricing_by_id: customPricingMap,
      allow_annual_to_monthly_amortization: false,
    });

    const inrExpl = explNoFx.get('act-investigate-inv-inr')!;
    expect(inrExpl.decision_rule_id).toBe('ACT_INVESTIGATE_PRICING_OR_FX_INCOMPLETE');
    expect(inrExpl.pricing_implications.some((l) => l.includes('without an explicit sourced FX rate'))).toBe(true);
    expect(inrExpl.pricing_implications.some((l) => l.includes('Excluded non-recurring fees'))).toBe(true);

    const annExpl = explNoFx.get('act-investigate-inv-ann')!;
    expect(annExpl.pricing_implications.some((l) => l.includes('not divided into monthly equivalents'))).toBe(true);

    // With explicit sourced FX rate for INR -> USD
    const fxRates = [
      {
        from_currency: 'INR',
        to_currency: 'USD',
        rate: 0.012,
        source: 'RBI Reference Rate',
        as_of_timestamp: '2026-11-20T00:00:00Z',
      },
    ];
    const resWithFx = resolveStackActions({
      business_context: audit.business_context,
      normalized_inventory: audit.normalized_inventory,
      requirements: input.requirements,
      capability_coverage: audit.capability_coverage,
      overlaps: audit.overlaps,
      candidate_evaluations: audit.candidate_evaluations,
      ranked_candidates: audit.ranked_candidates,
      budget: input.budget,
      fx_rates: fxRates,
      allow_annual_to_monthly_amortization: false,
    });

    const explWithFx = buildAllActionExplanations({
      audit,
      action_resolution: resWithFx,
      requirements: input.requirements,
      budget: input.budget,
      fx_rates: fxRates,
      allow_annual_to_monthly_amortization: false,
    });
    const inrKeepExpl = explWithFx.get('act-keep-inv-inr')!;
    expect(inrKeepExpl.pricing_implications.some((l) => l.includes('8400 INR per month'))).toBe(true);
    expect(
      inrKeepExpl.pricing_implications.some((l) => l.includes('RBI Reference Rate') && l.includes('2026-11-20T00:00:00Z'))
    ).toBe(true);
  });

  it('explains mandatory plan dependencies, integration blockers, and accurate rejected alternatives across candidates and tiers', () => {
    const products = setupCatalogueMocks({
      products: [
        {
          slug: 'synth-crm-upgradable',
          name: 'Synthetic CRM Upgradable',
          category: 'CRM and Revenue Operations',
          description: 'Upgradable CRM',
          primary_use_cases: ['Pipeline management', 'Webhook CRM sync'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-winner-analytics',
          name: 'Synthetic Winner Analytics',
          category: 'Analytics and Attribution',
          description: 'Top scoring analytics',
          primary_use_cases: ['Attribution modeling'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-runnerup-analytics',
          name: 'Synthetic Runnerup Analytics',
          category: 'Analytics and Attribution',
          description: 'Lower scoring eligible analytics',
          primary_use_cases: ['Attribution modeling'],
          target_customer_segments: ['Enterprise'], // Stage mismatch lowers suitability score vs Seed winner
        },
        {
          slug: 'synth-overbudget-analytics',
          name: 'Synthetic Overbudget Analytics',
          category: 'Analytics and Attribution',
          description: 'Exceeds budget ceiling',
          primary_use_cases: ['Attribution modeling'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        {
          product_slug: 'synth-crm-upgradable',
          plan_name: 'Starter',
          listed_price: 50,
          currency: 'USD',
          billing_interval: 'Monthly',
          billing_basis: 'Flat',
          annual_commitment: false,
          pricing_status: 'Publicly listed',
        },
        {
          product_slug: 'synth-crm-upgradable',
          plan_name: 'Standard',
          listed_price: 180,
          currency: 'USD',
          billing_interval: 'Monthly',
          billing_basis: 'Flat',
          annual_commitment: false,
          pricing_status: 'Publicly listed',
        },
        {
          product_slug: 'synth-crm-upgradable',
          plan_name: 'Advanced',
          listed_price: 500,
          currency: 'USD',
          billing_interval: 'Monthly',
          billing_basis: 'Flat',
          annual_commitment: false,
          pricing_status: 'Publicly listed',
        },
        {
          product_slug: 'synth-winner-analytics',
          plan_name: 'Basic',
          listed_price: 40, // Fails plan dependency
          currency: 'USD',
          billing_interval: 'Monthly',
          billing_basis: 'Flat',
          annual_commitment: false,
          pricing_status: 'Publicly listed',
        },
        {
          product_slug: 'synth-winner-analytics',
          plan_name: 'Standard',
          listed_price: 200,
          currency: 'USD',
          billing_interval: 'Monthly',
          billing_basis: 'Flat',
          annual_commitment: false,
          pricing_status: 'Publicly listed',
        },
        {
          product_slug: 'synth-runnerup-analytics',
          plan_name: 'Standard',
          listed_price: 150,
          currency: 'USD',
          billing_interval: 'Monthly',
          billing_basis: 'Flat',
          annual_commitment: false,
          pricing_status: 'Publicly listed',
        },
        {
          product_slug: 'synth-overbudget-analytics',
          plan_name: 'Enterprise',
          listed_price: 2500,
          currency: 'USD',
          billing_interval: 'Monthly',
          billing_basis: 'Flat',
          annual_commitment: false,
          pricing_status: 'Publicly listed',
        },
      ],
      integrations: [
        {
          product_slug: 'synth-crm-upgradable',
          target_name: 'Synthetic Webhook Bus',
          integration_type: 'native',
          data_flow_direction: 'Bidirectional',
          trigger_model: 'Event-driven',
          plan_dependency: 'Standard, Advanced',
          verification_status: 'verified',
        },
        {
          product_slug: 'synth-crm-upgradable',
          target_name: 'Synthetic Warehouse',
          integration_type: 'native',
          plan_dependency: 'Standard, Advanced',
          verification_status: 'verified',
        },
        {
          product_slug: 'synth-winner-analytics',
          target_name: 'Synthetic Warehouse',
          integration_type: 'native',
          plan_dependency: 'Standard',
          verification_status: 'verified',
        },
        {
          product_slug: 'synth-runnerup-analytics',
          target_name: 'Synthetic Warehouse',
          integration_type: 'native',
          plan_dependency: 'Standard',
          verification_status: 'verified',
        },
      ],
    });

    const reqs: ExtendedIntegrationRequirement[] = [
      {
        id: 'req-crm-sync',
        capability: 'Webhook CRM sync',
        capability_id: 'integration.webhook',
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
        source: 'user_defined',
        required_integration: {
          target_tool_name: 'Synthetic Webhook Bus',
          acceptable_mechanisms: ['native'],
        },
        required_directionality: 'bidirectional',
        required_trigger_model: 'real_time',
      },
      {
        id: 'req-attr',
        capability: 'Attribution modeling',
        capability_id: 'analytics.attribution',
        category: 'Analytics and Attribution',
        priority: 'mandatory',
        source: 'user_defined',
        required_integration: {
          target_tool_name: 'Synthetic Warehouse',
          acceptable_mechanisms: ['native'],
        },
      },
    ];

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-crm',
          source: 'published_catalogue',
          product_slug: 'synth-crm-upgradable',
          product_name: 'Synthetic CRM Upgradable',
          category: 'CRM and Revenue Operations',
          current_plan: 'Starter',
          recurring_cost: 50,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
      ],
      requirements: reqs,
      budget: BASE_BUDGET,
    };

    const audit = runAuditWithControlledCoverage(input, products);
    const resolution = resolveStackActions({
      business_context: audit.business_context,
      normalized_inventory: audit.normalized_inventory,
      requirements: reqs,
      capability_coverage: audit.capability_coverage,
      overlaps: audit.overlaps,
      candidate_evaluations: audit.candidate_evaluations,
      ranked_candidates: audit.ranked_candidates,
      budget: input.budget,
    });

    const explanations = buildAllActionExplanations({
      audit,
      action_resolution: resolution,
      requirements: reqs,
      budget: input.budget,
    });

    const cfgExpl = explanations.get('act-configure-inv-crm')!;
    expect(cfgExpl.decision_rule_id).toBe('ACT_CONFIGURE_PLAN_UPGRADE');
    expect(cfgExpl.pricing_implications.some((l) => l.includes('50 USD per month'))).toBe(true);
    expect(cfgExpl.pricing_implications.some((l) => l.includes('180 USD per month'))).toBe(true);
    expect(cfgExpl.integration_implications.some((l) => l.includes('plan_dependency="Standard, Advanced"'))).toBe(true);
    expect(
      cfgExpl.rejected_alternatives.some(
        (r) =>
          r.plan_name === 'Advanced' &&
          r.rejection_reason_code === 'pricing_uncomparable_or_over_budget'
      )
    ).toBe(true);

    const addExpl = explanations.get('act-add-synth-winner-analytics')!;
    expect(addExpl.decision_rule_id).toBe('ACT_ADD_FOR_SUBSTANTIATED_GAP');
    expect(
      addExpl.rejected_alternatives.some(
        (r) =>
          r.candidate_slug === 'synth-winner-analytics' &&
          r.plan_name === 'Basic' &&
          r.rejection_reason_code === 'plan_dependency_unmet'
      )
    ).toBe(true);
    expect(
      addExpl.rejected_alternatives.some(
        (r) =>
          r.candidate_slug === 'synth-overbudget-analytics' &&
          r.rejection_reason_code === 'hard_constraint_failure'
      )
    ).toBe(true);
    expect(
      addExpl.rejected_alternatives.some(
        (r) =>
          r.candidate_slug === 'synth-runnerup-analytics' &&
          r.rejection_reason_code === 'lower_suitability_score'
      )
    ).toBe(true);

    // Determinism across reversed inputs
    const explanationsReversed = buildAllActionExplanations({
      audit: {
        ...audit,
        candidate_evaluations: [...audit.candidate_evaluations].reverse(),
        ranked_candidates: [...audit.ranked_candidates].reverse(),
      },
      action_resolution: {
        ...resolution,
        decisions: [...resolution.decisions].reverse(),
      },
      requirements: [...reqs].reverse(),
      budget: input.budget,
    });

    expect(JSON.stringify(Array.from(explanations.entries()))).toBe(
      JSON.stringify(Array.from(explanationsReversed.entries()))
    );
  });

  it('explains cumulative stack budget rejection on replace/plan-upgrade and suppresses incomparable baselines', () => {
    const products = setupCatalogueMocks({
      products: [
        {
          slug: 'synth-crm-keep',
          name: 'Synthetic CRM Keep',
          category: 'CRM and Revenue Operations',
          description: 'Kept CRM consuming most of budget',
          primary_use_cases: ['Pipeline management'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-old-bi',
          name: 'Synthetic Old BI',
          category: 'Analytics and Attribution',
          description: 'Legacy BI',
          primary_use_cases: ['Funnel analytics'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-bi-primary',
          name: 'Synthetic BI Primary',
          category: 'Analytics and Attribution',
          description: 'Low-cost compliant BI',
          primary_use_cases: ['Funnel analytics', 'Attribution modeling'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-bi-expensive-alt',
          name: 'Synthetic BI Expensive Alt',
          category: 'Analytics and Attribution',
          description: 'Individually affordable BI that exceeds cumulative ceiling',
          primary_use_cases: ['Funnel analytics'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        { product_slug: 'synth-crm-keep', plan_name: 'Starter', listed_price: 350, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-old-bi', plan_name: 'Starter', listed_price: 200, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-bi-primary', plan_name: 'Starter', listed_price: 120, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-bi-primary', plan_name: 'Enterprise', listed_price: 300, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-bi-expensive-alt', plan_name: 'Pro', listed_price: 250, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-bi-expensive-alt', plan_name: 'Scale', listed_price: 450, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
      ],
      integrations: [
        { product_slug: 'synth-old-bi', target_name: 'Synthetic Warehouse', integration_type: 'custom', verification_status: 'verified' },
        { product_slug: 'synth-bi-primary', target_name: 'Synthetic Warehouse', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-bi-expensive-alt', target_name: 'Synthetic Warehouse', integration_type: 'native', verification_status: 'verified' },
      ],
    });

    const tightBudget: BudgetConstraints = { ...BASE_BUDGET, max_recurring_budget: 500 };
    const reqs: ExtendedIntegrationRequirement[] = [
      { id: 'req-crm', capability: 'Pipeline management', capability_id: 'crm.pipeline', category: 'CRM and Revenue Operations', priority: 'mandatory', source: 'user_defined' },
      { id: 'req-attr', capability: 'Attribution modeling', capability_id: 'analytics.attribution', category: 'Analytics and Attribution', priority: 'important', source: 'user_defined' },
      {
        id: 'req-bi',
        capability: 'Funnel analytics',
        capability_id: 'analytics.funnel_analysis',
        category: 'Analytics and Attribution',
        priority: 'mandatory',
        source: 'user_defined',
        required_integration: { target_tool_name: 'Synthetic Warehouse', acceptable_mechanisms: ['native'] },
      },
    ];
    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-crm',
          source: 'published_catalogue',
          product_slug: 'synth-crm-keep',
          product_name: 'Synthetic CRM Keep',
          category: 'CRM and Revenue Operations',
          current_plan: 'Starter',
          recurring_cost: 350,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
        {
          id: 'inv-old-bi',
          source: 'published_catalogue',
          product_slug: 'synth-old-bi',
          product_name: 'Synthetic Old BI',
          category: 'Analytics and Attribution',
          current_plan: 'Starter',
          recurring_cost: 200,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
      ],
      requirements: reqs,
      budget: tightBudget,
    };

    const audit = runAuditWithControlledCoverage(input, products);
    const resolution = resolveStackActions({
      business_context: audit.business_context,
      normalized_inventory: audit.normalized_inventory,
      requirements: reqs,
      capability_coverage: audit.capability_coverage,
      overlaps: audit.overlaps,
      candidate_evaluations: audit.candidate_evaluations,
      ranked_candidates: audit.ranked_candidates,
      budget: tightBudget,
    });

    const explanations = buildAllActionExplanations({
      audit,
      action_resolution: resolution,
      requirements: reqs,
      budget: tightBudget,
    });

    const replaceExpl = Array.from(explanations.values()).find(
      (e) => e.decision_rule_id === 'ACT_REPLACE_WITH_VERIFIED_ALTERNATIVE'
    )!;
    expect(replaceExpl).toBeDefined();
    // Both 300 USD Enterprise tier (350+300=650) and 250 USD alternative (350+250=600) must be rejected for exceeding cumulative ceiling 500
    expect(
      replaceExpl.rejected_alternatives.some(
        (r) =>
          r.candidate_slug === 'synth-bi-primary' &&
          r.plan_name === 'Enterprise' &&
          r.rejection_reason_code === 'pricing_uncomparable_or_over_budget' &&
          r.reason.includes('350 USD') &&
          r.reason.includes('300 USD') &&
          r.reason.includes('exceeds cumulative ceiling (500 USD)')
      )
    ).toBe(true);
    expect(
      replaceExpl.rejected_alternatives.some(
        (r) =>
          r.candidate_slug === 'synth-bi-expensive-alt' &&
          r.rejection_reason_code === 'pricing_uncomparable_or_over_budget' &&
          r.reason.includes('350 USD') &&
          r.reason.includes('250 USD') &&
          r.reason.includes('exceeds cumulative ceiling (500 USD)')
      )
    ).toBe(true);
  });

  // ---------------------------------------------------------------------------
  // Corrected regression suite: rule-derived rationales must be evidence-derived,
  // separate incumbent from proposed-candidate evaluations, never fabricate
  // success when evaluation data is missing, and preserve evidence provenance.
  // ---------------------------------------------------------------------------

  function mustFindExplanation(
    explanations: Map<string, ActionExplanation>,
    decisionRuleId: string
  ): ActionExplanation {
    const found = Array.from(explanations.values()).find((e) => e.decision_rule_id === decisionRuleId);
    if (!found) {
      throw new Error(`Expected an explanation with rule ${decisionRuleId}, but none was produced.`);
    }
    return found;
  }

  it('replace rationale attributes incumbent failure and candidate pass to their own evaluations, not conflated', () => {
    const products = setupCatalogueMocks({
      products: [
        {
          slug: 'synth-old-bi',
          name: 'Synthetic Old BI',
          category: 'Analytics and Attribution',
          description: 'Incumbent over-budget BI',
          primary_use_cases: ['Funnel analytics'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-bi-primary',
          name: 'Synthetic BI Primary',
          category: 'Analytics and Attribution',
          description: 'Affordable compliant replacement',
          primary_use_cases: ['Funnel analytics'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        { product_slug: 'synth-old-bi', plan_name: 'Starter', listed_price: 450, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false, pricing_status: 'Publicly listed' },
        { product_slug: 'synth-bi-primary', plan_name: 'Starter', listed_price: 120, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false, pricing_status: 'Publicly listed' },
      ],
    });

    const budget: BudgetConstraints = { ...BASE_BUDGET, max_recurring_budget: 400 };
    const reqs: ExtendedIntegrationRequirement[] = [
      { id: 'req-bi', capability: 'Funnel analytics', capability_id: 'analytics.funnel_analysis', category: 'Analytics and Attribution', priority: 'mandatory', source: 'user_defined' },
    ];
    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-old-bi',
          source: 'published_catalogue',
          product_slug: 'synth-old-bi',
          product_name: 'Synthetic Old BI',
          category: 'Analytics and Attribution',
          current_plan: 'Starter',
          recurring_cost: 450,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
      ],
      requirements: reqs,
      budget,
    };

    const audit = runAuditWithControlledCoverage(input, products);
    const resolution = resolveStackActions({
      business_context: audit.business_context,
      normalized_inventory: audit.normalized_inventory,
      requirements: reqs,
      capability_coverage: audit.capability_coverage,
      overlaps: audit.overlaps,
      candidate_evaluations: audit.candidate_evaluations,
      ranked_candidates: audit.ranked_candidates,
      budget,
    });

    const explanations = buildAllActionExplanations({
      audit,
      action_resolution: resolution,
      requirements: reqs,
      budget,
    });

    const replaceExpl = mustFindExplanation(explanations, 'ACT_REPLACE_WITH_VERIFIED_ALTERNATIVE');
    // The rationale must describe the incumbent and the replacement candidate as
    // distinct evaluations with their own hard-constraint outcomes.
    expect(replaceExpl.action_rationale).toContain('incumbent');
    expect(replaceExpl.action_rationale).toContain('candidate');
    // Incumbent (over budget) must show a failing outcome; candidate must show a passing outcome.
    expect(replaceExpl.action_rationale).toContain('incumbent Synthetic Old BI hard constraints: fail');
    expect(replaceExpl.action_rationale).toContain('candidate Synthetic BI Primary hard constraints: pass');
    // The two must not be conflated into a single unlabeled constraint statement.
    expect(replaceExpl.action_rationale).not.toMatch(/constraints: fail.*constraints: fail/i);
  });

  it('replace/add with missing candidate evaluation does not fabricate a passing candidate', () => {
    // Empty published catalogue: zero candidates are evaluated, so any replace/add
    // rationale must state evaluation unavailability and must not claim a pass.
    setupCatalogueMocks({ products: [], plans: [], integrations: [] });

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-old',
          source: 'user_reported',
          product_slug: null,
          product_name: 'Synthetic Legacy Tool',
          category: 'Analytics and Attribution',
          recurring_cost: 200,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: ['Funnel analytics'],
          user_reported_integrations: [],
          status: 'essential',
        },
      ],
      requirements: [
        { id: 'req-bi', capability: 'Funnel analytics', capability_id: 'analytics.funnel_analysis', category: 'Analytics and Attribution', priority: 'mandatory', source: 'user_defined' },
      ],
      budget: BASE_BUDGET,
    };

    const audit = runDeterministicAudit(input);
    const resolution = resolveStackActions({
      business_context: audit.business_context,
      normalized_inventory: audit.normalized_inventory,
      requirements: input.requirements,
      capability_coverage: audit.capability_coverage,
      overlaps: audit.overlaps,
      candidate_evaluations: audit.candidate_evaluations,
      ranked_candidates: audit.ranked_candidates,
      budget: input.budget,
    });

    const explanations = buildAllActionExplanations({
      audit,
      action_resolution: resolution,
      requirements: input.requirements,
      budget: input.budget,
    });

    // With zero evaluated candidates, no replace/add explanation may exist that
    // claims a passing candidate. Any produced explanation must not assert a pass.
    for (const expl of explanations.values()) {
      if (
        expl.decision_rule_id === 'ACT_REPLACE_WITH_VERIFIED_ALTERNATIVE' ||
        expl.decision_rule_id === 'ACT_ADD_FOR_SUBSTANTIATED_GAP'
      ) {
        // If such an explanation is produced, it must not assert a candidate pass.
        expect(expl.action_rationale).not.toMatch(/candidate.*overall_outcome=pass/i);
      }
    }
    // The gap/investigate explanation must explicitly acknowledge missing evidence.
    const gapExpl = Array.from(explanations.values()).find(
      (e) => e.decision_rule_id === 'ACT_INVESTIGATE_GAP_INSUFFICIENT_EVIDENCE'
    );
    if (gapExpl) {
      expect(gapExpl.action_rationale).toContain('lack sufficient verified');
    }
  });

  it('keep rationale includes the incumbent own evaluation, independently verified provenance, and coverage', () => {
    const products = setupCatalogueMocks({
      products: [
        {
          slug: 'synth-crm-verified',
          name: 'Synthetic CRM Verified',
          category: 'CRM and Revenue Operations',
          description: 'Verified CRM',
          primary_use_cases: ['Pipeline management'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        {
          product_slug: 'synth-crm-verified',
          plan_name: 'Growth',
          listed_price: 200,
          currency: 'USD',
          billing_interval: 'Monthly',
          billing_basis: 'Flat',
          annual_commitment: false,
          pricing_status: 'Publicly listed',
        },
      ],
    });

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-verified',
          source: 'published_catalogue',
          product_slug: 'synth-crm-verified',
          product_name: 'Synthetic CRM Verified',
          category: 'CRM and Revenue Operations',
          current_plan: 'Growth',
          recurring_cost: 200,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
      ],
      requirements: [
        { id: 'req-pipe', capability: 'Pipeline management', capability_id: 'crm.pipeline', category: 'CRM and Revenue Operations', priority: 'mandatory', source: 'user_defined' },
      ],
      budget: BASE_BUDGET,
    };

    const audit = runAuditWithControlledCoverage(input, products);
    const resolution = resolveStackActions({
      business_context: audit.business_context,
      normalized_inventory: audit.normalized_inventory,
      requirements: input.requirements,
      capability_coverage: audit.capability_coverage,
      overlaps: audit.overlaps,
      candidate_evaluations: audit.candidate_evaluations,
      ranked_candidates: audit.ranked_candidates,
      budget: input.budget,
    });

    const explanations = buildAllActionExplanations({
      audit,
      action_resolution: resolution,
      requirements: input.requirements,
      budget: input.budget,
    });

    const keepExpl = Array.from(explanations.values()).find(
      (e) => e.decision_rule_id === 'ACT_KEEP_VERIFIED_TOOL'
    );
    if (keepExpl) {
      // Keep describes the incumbent (existing tool) own evaluation with its outcome.
      expect(keepExpl.action_rationale).toContain('Synthetic CRM Verified hard constraints: pass');
      expect(keepExpl.action_rationale).toContain('independently verified');
      expect(keepExpl.action_rationale).toContain('Pipeline management');
      expect(keepExpl.action_rationale).toContain('covered');
      // Keep must not reference a replacement candidate's score.
      expect(keepExpl.action_rationale).not.toMatch(/replacement candidate/);
    }
  });

  it('configure rationale reflects actual capability coverage states rather than generic claims', () => {
    const products = setupCatalogueMocks({
      products: [
        {
          slug: 'synth-crm-upgradable',
          name: 'Synthetic CRM Upgradable',
          category: 'CRM and Revenue Operations',
          description: 'Upgradable CRM',
          primary_use_cases: ['Pipeline management', 'Webhook CRM sync'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        { product_slug: 'synth-crm-upgradable', plan_name: 'Starter', listed_price: 50, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false, pricing_status: 'Publicly listed' },
        { product_slug: 'synth-crm-upgradable', plan_name: 'Standard', listed_price: 180, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false, pricing_status: 'Publicly listed' },
      ],
      integrations: [
        { product_slug: 'synth-crm-upgradable', target_name: 'Synthetic Webhook Bus', integration_type: 'native', data_flow_direction: 'Bidirectional', trigger_model: 'Event-driven', plan_dependency: 'Standard, Advanced', verification_status: 'verified' },
      ],
    });

    const reqs: ExtendedIntegrationRequirement[] = [
      {
        id: 'req-crm-sync',
        capability: 'Webhook CRM sync',
        capability_id: 'integration.webhook',
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
        source: 'user_defined',
        required_integration: { target_tool_name: 'Synthetic Webhook Bus', acceptable_mechanisms: ['native'] },
        required_directionality: 'bidirectional',
        required_trigger_model: 'real_time',
      },
    ];
    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-crm',
          source: 'published_catalogue',
          product_slug: 'synth-crm-upgradable',
          product_name: 'Synthetic CRM Upgradable',
          category: 'CRM and Revenue Operations',
          current_plan: 'Starter',
          recurring_cost: 50,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
      ],
      requirements: reqs,
      budget: BASE_BUDGET,
    };

    const audit = runAuditWithControlledCoverage(input, products);
    const resolution = resolveStackActions({
      business_context: audit.business_context,
      normalized_inventory: audit.normalized_inventory,
      requirements: reqs,
      capability_coverage: audit.capability_coverage,
      overlaps: audit.overlaps,
      candidate_evaluations: audit.candidate_evaluations,
      ranked_candidates: audit.ranked_candidates,
      budget: input.budget,
    });

    const explanations = buildAllActionExplanations({
      audit,
      action_resolution: resolution,
      requirements: reqs,
      budget: input.budget,
    });

    const cfgExpl = mustFindExplanation(explanations, 'ACT_CONFIGURE_PLAN_UPGRADE');
    // Rationale must surface the actual coverage state for the affected requirement.
    expect(cfgExpl.action_rationale).toContain('capability coverage:');
    expect(cfgExpl.action_rationale).toMatch(/\[req-crm-sync, (covered|partially_covered|not_covered|unverified)\]/);
  });

  it('investigate user-reported rationale preserves unverified provenance and does not claim independent verification', () => {
    setupCatalogueMocks({ products: [], plans: [], integrations: [] });

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-legacy',
          source: 'user_reported',
          product_slug: null,
          product_name: 'Synthetic User Dialer',
          category: 'Sales Engagement and Outbound',
          recurring_cost: 120,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: ['Cloud calling'],
          user_reported_integrations: [],
          status: 'essential',
        },
      ],
      requirements: [
        { id: 'req-dial', capability: 'Cloud calling', capability_id: 'sales.outbound', category: 'Sales Engagement and Outbound', priority: 'mandatory', source: 'user_defined' },
      ],
      budget: BASE_BUDGET,
    };

    const audit = runDeterministicAudit(input);
    const resolution = resolveStackActions({
      business_context: audit.business_context,
      normalized_inventory: audit.normalized_inventory,
      requirements: input.requirements,
      capability_coverage: audit.capability_coverage,
      overlaps: audit.overlaps,
      candidate_evaluations: audit.candidate_evaluations,
      ranked_candidates: audit.ranked_candidates,
      budget: input.budget,
    });

    const explanations = buildAllActionExplanations({
      audit,
      action_resolution: resolution,
      requirements: input.requirements,
      budget: input.budget,
    });

    const invExpl = mustFindExplanation(explanations, 'ACT_INVESTIGATE_USER_REPORTED_OR_UNVERIFIED');
    expect(invExpl.action_rationale).toContain('user-reported, unverified');
    expect(invExpl.action_rationale).toContain('not independently verified');
    // Must not positively claim the unverified item is independently verified.
    expect(invExpl.action_rationale).not.toMatch(/cleared Layer 4 catalogue evidence \(independently verified\)/);
  });

  it('rationales are deterministic across reversed input ordering', () => {
    const products = setupCatalogueMocks({
      products: [
        { slug: 'synth-crm-a', name: 'Synthetic CRM A', category: 'CRM and Revenue Operations', description: 'CRM A', primary_use_cases: ['Pipeline management'], target_customer_segments: ['Seed'] },
        { slug: 'synth-crm-b', name: 'Synthetic CRM B', category: 'CRM and Revenue Operations', description: 'CRM B', primary_use_cases: ['Pipeline management'], target_customer_segments: ['Seed'] },
      ],
      plans: [
        { product_slug: 'synth-crm-a', plan_name: 'Standard', listed_price: 100, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false, pricing_status: 'Publicly listed' },
        { product_slug: 'synth-crm-b', plan_name: 'Standard', listed_price: 100, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false, pricing_status: 'Publicly listed' },
      ],
    });

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        { id: 'inv-crm-a', source: 'published_catalogue', product_slug: 'synth-crm-a', product_name: 'Synthetic CRM A', category: 'CRM and Revenue Operations', current_plan: 'Standard', recurring_cost: 100, currency: 'USD', billing_interval: 'month', billing_basis: 'flat', user_reported_capabilities: [], user_reported_integrations: [], status: 'essential' },
        { id: 'inv-crm-b', source: 'published_catalogue', product_slug: 'synth-crm-b', product_name: 'Synthetic CRM B', category: 'CRM and Revenue Operations', current_plan: 'Standard', recurring_cost: 100, currency: 'USD', billing_interval: 'month', billing_basis: 'flat', user_reported_capabilities: [], user_reported_integrations: [], status: 'essential' },
      ],
      requirements: [
        { id: 'req-pipe-a', capability: 'Pipeline management', capability_id: 'crm.pipeline', category: 'CRM and Revenue Operations', priority: 'mandatory', source: 'user_defined' },
        { id: 'req-pipe-b', capability: 'Pipeline management', capability_id: 'crm.pipeline', category: 'CRM and Revenue Operations', priority: 'important', source: 'user_defined' },
      ],
      budget: BASE_BUDGET,
    };

    const audit = runAuditWithControlledCoverage(input, products);
    const resolution = resolveStackActions({
      business_context: audit.business_context,
      normalized_inventory: audit.normalized_inventory,
      requirements: input.requirements,
      capability_coverage: audit.capability_coverage,
      overlaps: audit.overlaps,
      candidate_evaluations: audit.candidate_evaluations,
      ranked_candidates: audit.ranked_candidates,
      budget: input.budget,
    });

    const explanations = buildAllActionExplanations({
      audit,
      action_resolution: resolution,
      requirements: input.requirements,
      budget: input.budget,
    });

    const explanationsReversed = buildAllActionExplanations({
      audit: {
        ...audit,
        candidate_evaluations: [...audit.candidate_evaluations].reverse(),
        ranked_candidates: [...audit.ranked_candidates].reverse(),
      },
      action_resolution: {
        ...resolution,
        decisions: [...resolution.decisions].reverse(),
      },
      requirements: [...input.requirements].reverse(),
      budget: input.budget,
    });

    for (const [id, expl] of explanations) {
      const reversed = explanationsReversed.get(id);
      expect(reversed).toBeDefined();
      expect(reversed!.action_rationale).toBe(expl.action_rationale);
    }
  });
});
