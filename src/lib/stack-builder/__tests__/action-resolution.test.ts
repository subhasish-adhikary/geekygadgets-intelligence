import { describe, it, expect, vi, afterEach } from 'vitest';
import * as catalogue from '@/lib/data/catalogue';
import type { PublicProduct, PublicPricingPlan, PublicIntegration } from '@/types/catalogue';
import type {
  BudgetConstraints,
  BusinessContext,
  GtmRequirement,
  StackAuditInput,
  StackInventoryItem,
} from '@/types/stack-builder';
import { runDeterministicAudit } from '../deterministic-audit-engine';
import { resolveStackActions } from '../action-resolution';
import { OptimizationActionItemSchema } from '../schemas';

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
}

describe('Phase 4.3 Action Resolution Engine', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  // ===========================================================================
  // Action 1: KEEP
  // ===========================================================================
  it('1. resolves KEEP when existing verified catalogue tool covers requirements cleanly within budget', () => {
    setupCatalogueMocks({
      products: [
        {
          slug: 'synth-crm-core',
          name: 'Synthetic CRM Core',
          category: 'CRM and Revenue Operations',
          description: 'Core CRM',
          primary_use_cases: ['Pipeline management', 'Contact tracking'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        {
          product_slug: 'synth-crm-core',
          plan_name: 'Growth',
          listed_price: 200,
          currency: 'USD',
          billing_interval: 'Monthly',
          billing_basis: 'Flat',
          annual_commitment: false,
          pricing_status: 'Publicly listed',
        },
      ],
      integrations: [],
    });

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-crm',
          source: 'published_catalogue',
          product_slug: 'synth-crm-core',
          product_name: 'Synthetic CRM Core',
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
        {
          id: 'req-pipe',
          capability: 'Pipeline management',
          category: 'CRM and Revenue Operations',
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

    expect(resolution.counts_by_action.keep).toBe(1);
    const keepDecision = resolution.decisions[0]!;
    expect(keepDecision.action_item.action).toBe('keep');
    expect(keepDecision.decision_rule_id).toBe('ACT_KEEP_VERIFIED_TOOL');
    expect(keepDecision.affected_requirement_ids).toEqual(['req-pipe']);
    expect(keepDecision.action_item.estimated_cost_impact?.monthly_delta).toBe(0);
    expect(() => OptimizationActionItemSchema.parse(keepDecision.action_item)).not.toThrow();
  });

  // ===========================================================================
  // Action 2: CONFIGURE OR IMPROVE
  // ===========================================================================
  it('2. resolves CONFIGURE for partial setup / same-product tier upgrade within budget', () => {
    setupCatalogueMocks({
      products: [
        {
          slug: 'synth-crm-core',
          name: 'Synthetic CRM Core',
          category: 'CRM and Revenue Operations',
          description: 'Core CRM',
          primary_use_cases: ['Pipeline management', 'Lead sync'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        {
          product_slug: 'synth-crm-core',
          plan_name: 'Starter',
          listed_price: 100,
          currency: 'USD',
          billing_interval: 'Monthly',
          billing_basis: 'Flat',
          annual_commitment: false,
          pricing_status: 'Publicly listed',
        },
        {
          product_slug: 'synth-crm-core',
          plan_name: 'Pro',
          listed_price: 300,
          currency: 'USD',
          billing_interval: 'Monthly',
          billing_basis: 'Flat',
          annual_commitment: false,
          pricing_status: 'Publicly listed',
        },
      ],
      integrations: [
        {
          product_slug: 'synth-crm-core',
          target_name: 'Synthetic Mailer',
          integration_type: 'native',
          plan_dependency: 'Pro',
          verification_status: 'verified',
        },
      ],
    });

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-crm',
          source: 'published_catalogue',
          product_slug: 'synth-crm-core',
          product_name: 'Synthetic CRM Core',
          category: 'CRM and Revenue Operations',
          current_plan: 'Starter',
          recurring_cost: 100,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
      ],
      requirements: [
        {
          id: 'req-sync',
          capability: 'Lead sync',
          category: 'CRM and Revenue Operations',
          priority: 'mandatory',
          source: 'user_defined',
          required_integration: {
            target_tool_name: 'Synthetic Mailer',
            acceptable_mechanisms: ['native'],
          },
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

    expect(resolution.counts_by_action.configure).toBe(1);
    const cfgDecision = resolution.decisions[0]!;
    expect(cfgDecision.action_item.action).toBe('configure');
    expect(cfgDecision.decision_rule_id).toBe('ACT_CONFIGURE_PLAN_UPGRADE');
    expect(cfgDecision.action_item.recommended_plan_name).toBe('Pro');
    expect(cfgDecision.action_item.estimated_cost_impact?.monthly_delta).toBe(200); // 300 - 100
  });

  // ===========================================================================
  // Action 3: CONSOLIDATE (with strict overlap + capability preservation guards)
  // ===========================================================================
  it('3a. resolves CONSOLIDATE when verified functional overlap exists and all capabilities remain covered', () => {
    setupCatalogueMocks({
      products: [
        {
          slug: 'synth-seq-primary',
          name: 'Synthetic Sequencer Alpha',
          category: 'Sales Engagement and Outbound',
          description: 'Primary sequencer',
          primary_use_cases: ['Email sequencing', 'Cadence tracking'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-seq-redundant',
          name: 'Synthetic Sequencer Beta',
          category: 'Sales Engagement and Outbound',
          description: 'Redundant sequencer',
          primary_use_cases: ['Email sequencing', 'Cadence tracking'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        {
          product_slug: 'synth-seq-primary',
          plan_name: 'Team',
          listed_price: 200,
          currency: 'USD',
          billing_interval: 'Monthly',
          billing_basis: 'Flat',
          annual_commitment: false,
          pricing_status: 'Publicly listed',
        },
        {
          product_slug: 'synth-seq-redundant',
          plan_name: 'Team',
          listed_price: 300,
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
          id: 'inv-seq-1',
          source: 'published_catalogue',
          product_slug: 'synth-seq-primary',
          product_name: 'Synthetic Sequencer Alpha',
          category: 'Sales Engagement and Outbound',
          current_plan: 'Team',
          recurring_cost: 200,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
        {
          id: 'inv-seq-2',
          source: 'published_catalogue',
          product_slug: 'synth-seq-redundant',
          product_name: 'Synthetic Sequencer Beta',
          category: 'Sales Engagement and Outbound',
          current_plan: 'Team',
          recurring_cost: 300,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'optional',
        },
      ],
      requirements: [
        {
          id: 'req-seq',
          capability: 'Email sequencing',
          category: 'Sales Engagement and Outbound',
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

    expect(resolution.counts_by_action.keep).toBe(1);
    expect(resolution.counts_by_action.consolidate).toBe(1);
    const cons = resolution.decisions.find((d) => d.action_item.action === 'consolidate')!;
    expect(cons.action_item.target_inventory_id).toBe('inv-seq-2');
    expect(cons.action_item.recommended_product_slug).toBe('synth-seq-primary');
    expect(cons.decision_rule_id).toBe('ACT_CONSOLIDATE_VERIFIED_OVERLAP');
    expect(cons.action_item.estimated_cost_impact?.monthly_delta).toBe(-300);
  });

  it('3b. refuses CONSOLIDATE when overlap is unverified/user-reported or unique capabilities would be lost', () => {
    setupCatalogueMocks({
      products: [
        {
          slug: 'synth-enr-a',
          name: 'Synthetic Tool A',
          category: 'Prospecting and Enrichment',
          description: 'Tool A',
          primary_use_cases: ['Email discovery', 'Company lookup'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-enr-b',
          name: 'Synthetic Tool B',
          category: 'Prospecting and Enrichment',
          description: 'Tool B',
          primary_use_cases: ['Email discovery', 'Dialer'], // Has unique Dialer!
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        { product_slug: 'synth-enr-a', plan_name: 'Base', listed_price: 100, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-enr-b', plan_name: 'Base', listed_price: 120, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
      ],
    });

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-a',
          source: 'published_catalogue',
          product_slug: 'synth-enr-a',
          product_name: 'Synthetic Tool A',
          category: 'Prospecting and Enrichment',
          recurring_cost: 100,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
        {
          id: 'inv-b',
          source: 'published_catalogue',
          product_slug: 'synth-enr-b',
          product_name: 'Synthetic Tool B',
          category: 'Prospecting and Enrichment',
          recurring_cost: 120,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'optional',
        },
      ],
      requirements: [
        { id: 'r1', capability: 'Email discovery', priority: 'mandatory', source: 'user_defined' },
        { id: 'r2', capability: 'Dialer', priority: 'mandatory', source: 'user_defined' }, // Only B covers Dialer!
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

    expect(resolution.counts_by_action.consolidate).toBe(0);
    expect(resolution.counts_by_action.keep).toBe(2);
  });

  // ===========================================================================
  // Action 4: REPLACE (material failure + verified cleared alternative)
  // ===========================================================================
  it('4a. resolves REPLACE only when material verified failure AND defensible cleared alternative exist', () => {
    setupCatalogueMocks({
      products: [
        {
          slug: 'synth-expensive-crm',
          name: 'Synthetic Expensive CRM',
          category: 'CRM and Revenue Operations',
          description: 'Over budget CRM',
          primary_use_cases: ['Pipeline management'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-lean-crm',
          name: 'Synthetic Lean CRM',
          category: 'CRM and Revenue Operations',
          description: 'Affordable CRM',
          primary_use_cases: ['Pipeline management'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        {
          product_slug: 'synth-expensive-crm',
          plan_name: 'Enterprise',
          listed_price: 2000, // Exceeds $1000 budget ceiling!
          currency: 'USD',
          billing_interval: 'Monthly',
          billing_basis: 'Flat',
          annual_commitment: false,
          pricing_status: 'Publicly listed',
        },
        {
          product_slug: 'synth-lean-crm',
          plan_name: 'Starter',
          listed_price: 150, // Fits within $1000 budget!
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
          id: 'inv-overbudget',
          source: 'published_catalogue',
          product_slug: 'synth-expensive-crm',
          product_name: 'Synthetic Expensive CRM',
          category: 'CRM and Revenue Operations',
          current_plan: 'Enterprise',
          recurring_cost: 2000,
          currency: 'USD',
          billing_interval: 'month',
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
          category: 'CRM and Revenue Operations',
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

    expect(resolution.counts_by_action.replace).toBe(1);
    const rep = resolution.decisions.find((d) => d.action_item.action === 'replace')!;
    expect(rep.action_item.target_inventory_id).toBe('inv-overbudget');
    expect(rep.action_item.recommended_product_slug).toBe('synth-lean-crm');
    expect(rep.decision_rule_id).toBe('ACT_REPLACE_WITH_VERIFIED_ALTERNATIVE');
    expect(rep.action_item.estimated_cost_impact?.monthly_delta).toBe(-1850); // 150 - 2000
    expect(rep.action_item.risks_and_dependencies.some((r) => r.includes('migration'))).toBe(true);
  });

  it('4b. falls back to INVESTIGATE when material failure exists but NO cleared alternative satisfies constraints', () => {
    setupCatalogueMocks({
      products: [
        {
          slug: 'synth-expensive-crm',
          name: 'Synthetic Expensive CRM',
          category: 'CRM and Revenue Operations',
          description: 'Over budget CRM',
          primary_use_cases: ['Pipeline management'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        {
          product_slug: 'synth-expensive-crm',
          plan_name: 'Enterprise',
          listed_price: 2000,
          currency: 'USD',
          billing_interval: 'Monthly',
          billing_basis: 'Flat',
          annual_commitment: false,
        },
      ],
    });

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-overbudget',
          source: 'published_catalogue',
          product_slug: 'synth-expensive-crm',
          product_name: 'Synthetic Expensive CRM',
          category: 'CRM and Revenue Operations',
          recurring_cost: 2000,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
      ],
      requirements: [
        { id: 'req-pipe', capability: 'Pipeline management', category: 'CRM and Revenue Operations', priority: 'mandatory', source: 'user_defined' },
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

    expect(resolution.counts_by_action.replace).toBe(0);
    expect(resolution.counts_by_action.investigate).toBe(1);
    const invDec = resolution.decisions[0]!;
    expect(invDec.decision_rule_id).toBe('ACT_INVESTIGATE_NO_VERIFIED_REPLACEMENT');
    expect(invDec.action_item.recommended_product_slug).toBeNull();
  });

  // ===========================================================================
  // Action 5: ADD (substantiated gap + cleared candidate + cumulative budget)
  // ===========================================================================
  it('5a. resolves ADD for substantiated capability gap with verified cleared candidate within budget', () => {
    setupCatalogueMocks({
      products: [
        {
          slug: 'synth-analytics-pro',
          name: 'Synthetic Analytics Pro',
          category: 'Analytics and Attribution',
          description: 'Attribution engine',
          primary_use_cases: ['Multi-touch attribution'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        {
          product_slug: 'synth-analytics-pro',
          plan_name: 'Growth',
          listed_price: 250,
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
      existing_stack: [],
      requirements: [
        {
          id: 'req-attr',
          capability: 'Multi-touch attribution',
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

    expect(resolution.counts_by_action.add).toBe(1);
    const addDec = resolution.decisions[0]!;
    expect(addDec.action_item.action).toBe('add');
    expect(addDec.decision_rule_id).toBe('ACT_ADD_FOR_SUBSTANTIATED_GAP');
    expect(addDec.action_item.recommended_product_slug).toBe('synth-analytics-pro');
    expect(addDec.action_item.estimated_cost_impact?.monthly_delta).toBe(250);
  });

  it('5b. refuses ADD when cumulative spend (retained + candidate) would breach budget ceiling', () => {
    setupCatalogueMocks({
      products: [
        {
          slug: 'synth-crm',
          name: 'Synthetic CRM',
          category: 'CRM and Revenue Operations',
          description: 'CRM',
          primary_use_cases: ['Pipeline management'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-analytics-pro',
          name: 'Synthetic Analytics Pro',
          category: 'Analytics and Attribution',
          description: 'Analytics',
          primary_use_cases: ['Multi-touch attribution'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        { product_slug: 'synth-crm', plan_name: 'Base', listed_price: 800, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-analytics-pro', plan_name: 'Base', listed_price: 400, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
      ],
    });

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-crm',
          source: 'published_catalogue',
          product_slug: 'synth-crm',
          product_name: 'Synthetic CRM',
          category: 'CRM and Revenue Operations',
          recurring_cost: 800, // Leaves only $200 remaining under $1000 ceiling!
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
      ],
      requirements: [
        { id: 'req-crm', capability: 'Pipeline management', category: 'CRM and Revenue Operations', priority: 'mandatory', source: 'user_defined' },
        { id: 'req-attr', capability: 'Multi-touch attribution', category: 'Analytics and Attribution', priority: 'mandatory', source: 'user_defined' },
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

    // Existing CRM kept ($800); Analytics ($400) would push total to $1200 > $1000 budget -> resolves gap to INVESTIGATE!
    expect(resolution.counts_by_action.keep).toBe(1);
    expect(resolution.counts_by_action.add).toBe(0);
    expect(resolution.counts_by_action.investigate).toBe(1);
  });

  // ===========================================================================
  // Action 6: INVESTIGATE & Governance Boundaries
  // ===========================================================================
  it('6. resolves empty catalogue gaps and user-reported assertions to INVESTIGATE without fabricating products', () => {
    // Production empty catalogue baseline (0 products published)
    setupCatalogueMocks({ products: [], plans: [], integrations: [] });

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-user-tool',
          source: 'user_reported',
          product_slug: null,
          product_name: 'Synthetic Internal Scraper',
          category: 'Prospecting and Enrichment',
          recurring_cost: 0,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: ['Contact discovery'],
          user_reported_integrations: ['Synthetic Mailer'],
          status: 'essential',
        },
      ],
      requirements: [
        { id: 'req-disc', capability: 'Contact discovery', category: 'Prospecting and Enrichment', priority: 'mandatory', source: 'user_defined' },
        { id: 'req-crm', capability: 'Pipeline management', category: 'CRM and Revenue Operations', priority: 'mandatory', source: 'user_defined' },
      ],
      budget: BASE_BUDGET,
    };

    const audit = runDeterministicAudit(input, {
      // Attempted caller injection of arbitrary candidates must be completely ignored!
      candidatePool: [{ product_slug: 'injected-fake-product', name: 'Injected Fake CRM' }],
    });

    const resolution = resolveStackActions({
      business_context: audit.business_context,
      normalized_inventory: audit.normalized_inventory,
      requirements: input.requirements,
      capability_coverage: audit.capability_coverage,
      overlaps: audit.overlaps,
      candidate_evaluations: [
        {
          candidate_product_slug: 'injected-fake-product',
          product_name: 'Injected Fake CRM',
          hard_constraints: { results: [], overall_outcome: 'pass', has_failure: false, has_unverified: false },
        },
      ],
      ranked_candidates: [],
      budget: input.budget,
    });

    expect(resolution.counts_by_action.add).toBe(0);
    expect(resolution.counts_by_action.replace).toBe(0);
    expect(resolution.counts_by_action.keep).toBe(0);
    expect(resolution.counts_by_action.investigate).toBe(2); // 1 user tool + 1 unaddressed CRM gap

    for (const d of resolution.decisions) {
      expect(d.action_item.action).toBe('investigate');
      expect(d.action_item.recommended_product_slug).toBeNull();
    }
  });

  it('6b. resolves capability gap to INVESTIGATE when candidate evidence is insufficient (requires_verification)', () => {
    // Candidate has no verified pricing plans or stage/India data -> suitability status is requires_verification
    setupCatalogueMocks({
      products: [
        {
          slug: 'synth-incomplete-tool',
          name: 'Synthetic Incomplete Tool',
          category: 'Analytics and Attribution',
          description: 'Incomplete tool',
          primary_use_cases: ['Attribution modeling'],
        },
      ],
      plans: [], // Missing pricing -> hard constraint requires_verification
    });

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [],
      requirements: [
        { id: 'req-attr', capability: 'Attribution modeling', category: 'Analytics and Attribution', priority: 'mandatory', source: 'user_defined' },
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

    expect(resolution.counts_by_action.add).toBe(0);
    expect(resolution.counts_by_action.investigate).toBe(1);
    expect(resolution.decisions[0]?.decision_rule_id).toBe('ACT_INVESTIGATE_GAP_INSUFFICIENT_EVIDENCE');
    expect(resolution.decisions[0]?.action_item.recommended_product_slug).toBeNull();
  });

  it('6c. refuses CONSOLIDATE for user-reported duplicate tools relying on unverified assertions', () => {
    setupCatalogueMocks({ products: [], plans: [], integrations: [] });

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-user-seq-1',
          source: 'user_reported',
          product_slug: null,
          product_name: 'Synthetic User Cadence 1',
          category: 'Sales Engagement and Outbound',
          recurring_cost: 100,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: ['Email sequencing', 'Cadences'],
          user_reported_integrations: [],
          status: 'essential',
        },
        {
          id: 'inv-user-seq-2',
          source: 'user_reported',
          product_slug: null,
          product_name: 'Synthetic User Cadence 2',
          category: 'Sales Engagement and Outbound',
          recurring_cost: 120,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: ['Email sequencing', 'Cadences'],
          user_reported_integrations: [],
          status: 'optional',
        },
      ],
      requirements: [
        { id: 'req-seq', capability: 'Email sequencing', category: 'Sales Engagement and Outbound', priority: 'mandatory', source: 'user_defined' },
      ],
      budget: BASE_BUDGET,
    };

    const audit = runDeterministicAudit(input);
    expect(audit.overlaps[0]?.overlap_type).toBe('unverified');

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

    expect(resolution.counts_by_action.consolidate).toBe(0);
    expect(resolution.counts_by_action.investigate).toBe(2);
  });

  // ===========================================================================
  // 7. Determinism Across Permuted Input Records
  // ===========================================================================
  it('7. produces identical resolved action outputs regardless of input record ordering', () => {
    setupCatalogueMocks({
      products: [
        {
          slug: 'synth-crm',
          name: 'Synthetic CRM',
          category: 'CRM and Revenue Operations',
          description: 'CRM',
          primary_use_cases: ['Pipeline management'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-attr',
          name: 'Synthetic Attribution',
          category: 'Analytics and Attribution',
          description: 'Attribution',
          primary_use_cases: ['Revenue attribution'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        { product_slug: 'synth-crm', plan_name: 'Base', listed_price: 200, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-attr', plan_name: 'Base', listed_price: 150, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
      ],
    });

    const inv1: StackInventoryItem = {
      id: 'inv-1',
      source: 'published_catalogue',
      product_slug: 'synth-crm',
      product_name: 'Synthetic CRM',
      category: 'CRM and Revenue Operations',
      recurring_cost: 200,
      currency: 'USD',
      billing_interval: 'month',
      billing_basis: 'flat',
      user_reported_capabilities: [],
      user_reported_integrations: [],
      status: 'essential',
    };
    const inv2: StackInventoryItem = {
      id: 'inv-2',
      source: 'user_reported',
      product_slug: null,
      product_name: 'Synthetic Helper',
      category: 'Workflow Automation',
      recurring_cost: 50,
      currency: 'USD',
      billing_interval: 'month',
      billing_basis: 'flat',
      user_reported_capabilities: ['Webhooks'],
      user_reported_integrations: [],
      status: 'optional',
    };

    const req1: GtmRequirement = { id: 'r1', capability: 'Pipeline management', category: 'CRM and Revenue Operations', priority: 'mandatory', source: 'user_defined' };
    const req2: GtmRequirement = { id: 'r2', capability: 'Revenue attribution', category: 'Analytics and Attribution', priority: 'important', source: 'user_defined' };

    const auditA = runDeterministicAudit({
      business_context: BASE_CONTEXT,
      existing_stack: [inv1, inv2],
      requirements: [req1, req2],
      budget: BASE_BUDGET,
    });
    const resA = resolveStackActions({
      business_context: auditA.business_context,
      normalized_inventory: auditA.normalized_inventory,
      requirements: [req1, req2],
      capability_coverage: auditA.capability_coverage,
      overlaps: auditA.overlaps,
      candidate_evaluations: auditA.candidate_evaluations,
      ranked_candidates: auditA.ranked_candidates,
      budget: BASE_BUDGET,
    });

    const auditB = runDeterministicAudit({
      business_context: BASE_CONTEXT,
      existing_stack: [inv2, inv1],
      requirements: [req2, req1],
      budget: BASE_BUDGET,
    });
    const resB = resolveStackActions({
      business_context: auditB.business_context,
      normalized_inventory: auditB.normalized_inventory,
      requirements: [req2, req1],
      capability_coverage: auditB.capability_coverage,
      overlaps: auditB.overlaps,
      candidate_evaluations: [...auditB.candidate_evaluations].reverse(),
      ranked_candidates: [...auditB.ranked_candidates].reverse(),
      budget: BASE_BUDGET,
    });

    expect(JSON.stringify(resA)).toBe(JSON.stringify(resB));
  });
});
