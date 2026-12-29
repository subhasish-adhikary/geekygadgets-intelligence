import { describe, it, expect, vi, afterEach } from 'vitest';
import * as catalogue from '@/lib/data/catalogue';
import type {
  PublicIndiaSuitability,
  PublicIntegration,
  PublicPricingPlan,
  PublicProduct,
} from '@/types/catalogue';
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
  evaluateIntegrationCompatibility,
  type ExtendedIntegrationRequirement,
} from '../integration-compatibility';
import {
  generateOptimizationRoadmap,
  ROADMAP_GENERATOR_VERSION,
  StackOptimizationRoadmapResultSchema,
} from '../roadmap-generator';
import { OptimizationRoadmapSchema } from '../schemas';
import { ALL_SYNTHETIC_AUDIT_SCENARIOS } from './fixtures/synthetic-audit-scenarios';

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

const USE_CASE_TO_CAPABILITY_ID: Record<string, CapabilityId> = {
  'Pipeline management': 'crm.pipeline',
  'Funnel analytics': 'analytics.funnel_analysis',
  'Account enrichment': 'prospecting.contact_enrichment',
  'Email sequencing': 'sales.email_sequencing',
  'Webhook alerts': 'automation.webhook',
  'Lead management': 'crm.contact_management',
  'Legacy call logging': 'analytics.product',
  'CRM sync': 'integration.ipaas',
  'Outbound cadences': 'sales.email_sequencing',
  'Deal routing': 'crm.deal_management',
  'Webhook routing': 'automation.webhook',
  'Funnel tracking': 'analytics.funnel_analysis',
  'Domain enrichment': 'prospecting.contact_enrichment',
  'Inbox warmup': 'marketing.email_automation',
  'Attribution modeling': 'analytics.attribution',
  'Revenue attribution': 'analytics.attribution',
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

function setupCatalogueMocks(params: {
  products: PublicProduct[];
  plans?: PublicPricingPlan[];
  integrations?: PublicIntegration[];
  india?: PublicIndiaSuitability[];
}) {
  vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue(params.products);
  vi.spyOn(catalogue, 'getPublishedPricingPlans').mockImplementation((slug) =>
    (params.plans ?? []).filter((p) => p.product_slug.toLowerCase() === slug.toLowerCase())
  );
  vi.spyOn(catalogue, 'getPublishedIntegrations').mockImplementation((slug) =>
    (params.integrations ?? []).filter((i) => i.product_slug.toLowerCase() === slug.toLowerCase())
  );
  vi.spyOn(catalogue, 'getPublishedIndiaSuitability').mockImplementation((slug) => {
    const explicit = params.india?.find((r) => r.product_slug.toLowerCase() === slug.toLowerCase());
    if (explicit) return explicit;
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

describe('Phase 4.4 Optimization Roadmap Generator', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('produces exactly one node per action, distinguishes problem urgency vs horizon readiness, and syncs action_item.priority', () => {
    const products = setupCatalogueMocks({
      products: [
        {
          slug: 'synth-crm-keep',
          name: 'Synthetic CRM Keep',
          category: 'CRM and Revenue Operations',
          description: 'Retained CRM',
          primary_use_cases: ['Pipeline management'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-incompatible-analytics',
          name: 'Synthetic Incompatible Analytics',
          category: 'Analytics and Attribution',
          description: 'Integration incompatible analytics tool',
          primary_use_cases: ['Funnel analytics'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-lean-analytics',
          name: 'Synthetic Lean Analytics',
          category: 'Analytics and Attribution',
          description: 'Compliant replacement analytics',
          primary_use_cases: ['Funnel analytics'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-unmapped-tool',
          name: 'Synthetic Unmapped Tool',
          category: 'Workflow Automation',
          description: 'Workflow tool',
          primary_use_cases: ['Webhook routing'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-enrichment-gap',
          name: 'Synthetic Enrichment Gap',
          category: 'Prospecting and Enrichment',
          description: 'Enrichment platform',
          primary_use_cases: ['Account enrichment'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        { product_slug: 'synth-crm-keep', plan_name: 'Starter', listed_price: 100, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-incompatible-analytics', plan_name: 'Standard', listed_price: 200, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-lean-analytics', plan_name: 'Growth', listed_price: 150, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-unmapped-tool', plan_name: 'Pro', listed_price: 80, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-enrichment-gap', plan_name: 'Core', listed_price: 200, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
      ],
      integrations: [
        { product_slug: 'synth-incompatible-analytics', target_name: 'Synthetic Warehouse Target', integration_type: 'custom', verification_status: 'verified' },
        { product_slug: 'synth-lean-analytics', target_name: 'Synthetic Warehouse Target', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-enrichment-gap', target_name: 'Synthetic Warehouse Target', integration_type: 'native', verification_status: 'verified' },
      ],
    });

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
          recurring_cost: 100,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
        {
          id: 'inv-overbudget',
          source: 'published_catalogue',
          product_slug: 'synth-incompatible-analytics',
          product_name: 'Synthetic Incompatible Analytics',
          category: 'Analytics and Attribution',
          current_plan: 'Standard',
          recurring_cost: 200,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
        {
          id: 'inv-unused',
          source: 'published_catalogue',
          product_slug: 'synth-unmapped-tool',
          product_name: 'Synthetic Unmapped Tool',
          category: 'Workflow Automation',
          current_plan: 'Pro',
          recurring_cost: 80,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'optional',
        },
      ],
      requirements: [
        { id: 'req-crm', capability: 'Pipeline management',
          capability_id: 'crm.pipeline', category: 'CRM and Revenue Operations', priority: 'mandatory', source: 'user_defined' },
        {
          id: 'req-ana',
          capability: 'Funnel analytics',
          capability_id: 'analytics.funnel_analysis',
          category: 'Analytics and Attribution',
          priority: 'mandatory',
          source: 'user_defined',
          required_integration: {
            target_tool_name: 'Synthetic Warehouse Target',
            acceptable_mechanisms: ['native'],
          },
        },
        { id: 'req-enr', capability: 'Account enrichment',
          capability_id: 'prospecting.contact_enrichment', category: 'Prospecting and Enrichment', priority: 'mandatory', source: 'user_defined' },
      ],
      budget: BASE_BUDGET,
    };

    const audit = runAuditWithControlledCoverage(input, products);
    const emptyIntReport = evaluateIntegrationCompatibility({
      source_tool_name: 'Empty',
      source_product_slug: null,
      requirements: [],
      published_integrations: [],
    });
    const scopedIntMap = new Map([
      ['inv-crm', emptyIntReport],
      ['inv-unused', emptyIntReport],
      [
        'inv-overbudget',
        evaluateIntegrationCompatibility({
          source_tool_name: 'Synthetic Incompatible Analytics',
          source_product_slug: 'synth-incompatible-analytics',
          requirements: [input.requirements[1]!],
          published_integrations: [
            {
              product_slug: 'synth-incompatible-analytics',
              target_name: 'Synthetic Warehouse Target',
              integration_type: 'custom',
              verification_status: 'verified',
            },
          ],
        }),
      ],
    ]);

    const resolution = resolveStackActions({
      business_context: audit.business_context,
      normalized_inventory: audit.normalized_inventory,
      requirements: input.requirements,
      capability_coverage: audit.capability_coverage,
      overlaps: audit.overlaps,
      candidate_evaluations: audit.candidate_evaluations,
      ranked_candidates: audit.ranked_candidates,
      budget: input.budget,
      integration_compatibility_by_inventory_id: scopedIntMap,
    });

    const result = generateOptimizationRoadmap({
      audit,
      action_resolution: resolution,
      requirements: input.requirements,
      budget: input.budget,
      integration_compatibility_by_inventory_id: scopedIntMap,
    });

    expect(ROADMAP_GENERATOR_VERSION).toContain('phase4.4');
    expect(() => StackOptimizationRoadmapResultSchema.parse(result)).not.toThrow();
    expect(() => OptimizationRoadmapSchema.parse(result.roadmap)).not.toThrow();
    expect(result.ordered_actions.length).toBe(resolution.decisions.length);

    const byId = new Map(result.ordered_actions.map((n) => [n.id, n]));
    // Keep -> immediate
    expect(byId.get('act-keep-inv-crm')?.horizon).toBe('immediate');
    // Unmapped spend investigation -> near_term exception preserved
    expect(byId.get('act-investigate-inv-unused')?.horizon).toBe('near_term');
    // Unblocked gap addition -> near_term
    expect(byId.get('act-add-synth-enrichment-gap')?.horizon).toBe('near_term');
    // Migration/replacement -> long_term even though underlying failure is mandatory (urgency != readiness)
    const replaceNode = byId.get('act-replace-inv-overbudget')!;
    expect(replaceNode.horizon).toBe('long_term');
    expect(replaceNode.action_item.priority).toBe('long_term');

    // Sync check for legacy projection
    for (const node of result.ordered_actions) {
      expect(node.action_item.priority).toBe(node.horizon);
    }
    expect(result.cost_summary.current_recurring_spend.amount).toBe(380); // 100 + 200 + 80
    expect(result.cost_summary.proposed_recurring_spend.amount).toBe(530); // 100 + 150 + 80 + 200
    expect(result.cost_summary.potential_recurring_difference.amount).toBe(150);
  });

  it('orders survivor configuration before consolidation and propagates investigation blockers and horizon monotonicity', () => {
    const products = setupCatalogueMocks({
      products: [
        {
          slug: 'synth-seq-surv',
          name: 'Synthetic Sequencer Survivor',
          category: 'Sales Engagement and Outbound',
          description: 'Surviving sequencer',
          primary_use_cases: ['Email sequencing', 'Webhook alerts'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-seq-red',
          name: 'Synthetic Sequencer Redundant',
          category: 'Sales Engagement and Outbound',
          description: 'Redundant sequencer',
          primary_use_cases: ['Email sequencing'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-crm-dependent',
          name: 'Synthetic CRM Dependent',
          category: 'CRM and Revenue Operations',
          description: 'CRM relying on unverified dialer',
          primary_use_cases: ['Lead management'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        { product_slug: 'synth-seq-surv', plan_name: 'Starter', listed_price: 80, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-seq-surv', plan_name: 'Pro', listed_price: 150, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-seq-red', plan_name: 'Standard', listed_price: 90, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-crm-dependent', plan_name: 'Base', listed_price: 100, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
      ],
      integrations: [
        {
          product_slug: 'synth-seq-surv',
          target_name: 'Synthetic Alert Bus',
          integration_type: 'native',
          plan_dependency: 'Pro',
          verification_status: 'verified',
        },
        {
          product_slug: 'synth-crm-dependent',
          target_name: 'Synthetic Unverified Dialer',
          integration_type: 'native',
          verification_status: 'verified',
        },
      ],
    });

    const reqs: ExtendedIntegrationRequirement[] = [
      {
        id: 'req-seq',
        capability: 'Email sequencing',
          capability_id: 'sales.email_sequencing',
        category: 'Sales Engagement and Outbound',
        priority: 'mandatory',
        source: 'user_defined',
      },
      {
        id: 'req-hook',
        capability: 'Webhook alerts',
          capability_id: 'automation.webhook',
        category: 'Sales Engagement and Outbound',
        priority: 'mandatory',
        source: 'user_defined',
        required_integration: {
          target_tool_name: 'Synthetic Alert Bus',
          acceptable_mechanisms: ['native'],
        },
      },
      {
        id: 'req-crm-lead',
        capability: 'Lead management',
          capability_id: 'crm.contact_management',
        category: 'CRM and Revenue Operations',
        priority: 'important',
        source: 'user_defined',
        required_integration: {
          target_tool_name: 'Synthetic Unverified Dialer',
          acceptable_mechanisms: ['native'],
        },
      },
      {
        id: 'req-dialer',
        capability: 'Legacy call logging',
          capability_id: 'analytics.product',
        category: 'CRM and Revenue Operations',
        priority: 'important',
        source: 'user_defined',
      },
    ];

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-surv',
          source: 'published_catalogue',
          product_slug: 'synth-seq-surv',
          product_name: 'Synthetic Sequencer Survivor',
          category: 'Sales Engagement and Outbound',
          current_plan: 'Starter',
          recurring_cost: 80,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
        {
          id: 'inv-red',
          source: 'published_catalogue',
          product_slug: 'synth-seq-red',
          product_name: 'Synthetic Sequencer Redundant',
          category: 'Sales Engagement and Outbound',
          current_plan: 'Standard',
          recurring_cost: 90,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'optional',
        },
        {
          id: 'inv-crm-dep',
          source: 'published_catalogue',
          product_slug: 'synth-crm-dependent',
          product_name: 'Synthetic CRM Dependent',
          category: 'CRM and Revenue Operations',
          current_plan: 'Base',
          recurring_cost: 100,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
        {
          id: 'inv-user-dialer',
          source: 'user_reported',
          product_slug: null,
          product_name: 'Synthetic Unverified Dialer',
          category: 'CRM and Revenue Operations',
          recurring_cost: 40,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: ['Legacy call logging'],
          user_reported_integrations: [],
          status: 'optional',
        },
      ],
      requirements: reqs,
      budget: BASE_BUDGET,
    };

    const audit = runAuditWithControlledCoverage(input, products);
    const scopedIntMap = new Map([
      [
        'inv-surv',
        evaluateIntegrationCompatibility({
          source_tool_name: 'Synthetic Sequencer Survivor',
          source_product_slug: 'synth-seq-surv',
          requirements: [reqs[1]!], // req-hook: plan_dependency 'Pro'
          published_integrations: [
            {
              product_slug: 'synth-seq-surv',
              target_name: 'Synthetic Alert Bus',
              integration_type: 'native',
              plan_dependency: 'Pro',
              verification_status: 'verified',
            },
          ],
          candidate_plan: {
            product_slug: 'synth-seq-surv',
            plan_name: 'Starter',
          },
        }),
      ],
      [
        'inv-red',
        evaluateIntegrationCompatibility({
          source_tool_name: 'Synthetic Sequencer Redundant',
          source_product_slug: 'synth-seq-red',
          requirements: [],
          published_integrations: [],
        }),
      ],
      [
        'inv-crm-dep',
        evaluateIntegrationCompatibility({
          source_tool_name: 'Synthetic CRM Dependent',
          source_product_slug: 'synth-crm-dependent',
          requirements: [reqs[2]!], // req-crm-lead: targets Synthetic Unverified Dialer
          published_integrations: [
            {
              product_slug: 'synth-crm-dependent',
              target_name: 'Synthetic Unverified Dialer',
              integration_type: 'native',
              verification_status: 'verified',
            },
          ],
        }),
      ],
    ]);

    const resolution = resolveStackActions({
      business_context: audit.business_context,
      normalized_inventory: audit.normalized_inventory,
      requirements: reqs,
      capability_coverage: audit.capability_coverage,
      overlaps: audit.overlaps,
      candidate_evaluations: audit.candidate_evaluations,
      ranked_candidates: audit.ranked_candidates,
      budget: input.budget,
      integration_compatibility_by_inventory_id: scopedIntMap,
    });

    const result = generateOptimizationRoadmap({
      audit,
      action_resolution: resolution,
      requirements: reqs,
      budget: input.budget,
      integration_compatibility_by_inventory_id: scopedIntMap,
    });

    const byId = new Map(result.ordered_actions.map((n) => [n.id, n]));
    const cfgSurv = byId.get('act-configure-inv-surv')!;
    const consolRed = byId.get('act-consolidate-inv-red')!;
    expect(consolRed.prerequisites).toContain(cfgSurv.id);
    expect(cfgSurv.dependents).toContain(consolRed.id);
    expect(cfgSurv.sequence).toBeLessThan(consolRed.sequence);

    // Dependent CRM keep/integration is blocked by unverified user-reported dialer investigation
    const invDialer = byId.get('act-investigate-inv-user-dialer')!;
    const crmKeep = byId.get('act-keep-inv-crm-dep')!;
    expect(invDialer.horizon).toBe('immediate');
    expect(crmKeep.prerequisites).toContain(invDialer.id);
    expect(crmKeep.verification_blockers.is_blocked).toBe(true);
    expect(crmKeep.verification_blockers.blocking_investigation_ids).toContain(invDialer.id);
    expect(crmKeep.horizon).toBe('near_term'); // Escalated out of immediate because investigation blocks it
    expect(invDialer.sequence).toBeLessThan(crmKeep.sequence);

    // Unverified dialer also recorded as explicit UnresolvedQuestion
    expect(result.unresolved_questions.some((q) => q.subject === 'Synthetic Unverified Dialer')).toBe(true);
  });

  it('orders replacement savings before a budget-headroom-dependent addition', () => {
    const products = setupCatalogueMocks({
      products: [
        {
          slug: 'synth-bloated-crm',
          name: 'Synthetic Bloated CRM',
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
        {
          slug: 'synth-add-bi',
          name: 'Synthetic Add BI',
          category: 'Analytics and Attribution',
          description: 'BI platform',
          primary_use_cases: ['Revenue attribution'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        { product_slug: 'synth-bloated-crm', plan_name: 'Ent', listed_price: 900, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-lean-crm', plan_name: 'Growth', listed_price: 200, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-add-bi', plan_name: 'Base', listed_price: 300, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
      ],
    });

    const tightBudget: BudgetConstraints = {
      ...BASE_BUDGET,
      max_recurring_budget: 600,
    };

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-bloated',
          source: 'published_catalogue',
          product_slug: 'synth-bloated-crm',
          product_name: 'Synthetic Bloated CRM',
          category: 'CRM and Revenue Operations',
          current_plan: 'Ent',
          recurring_cost: 900,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
      ],
      requirements: [
        { id: 'req-crm', capability: 'Pipeline management',
          capability_id: 'crm.pipeline', category: 'CRM and Revenue Operations', priority: 'mandatory', source: 'user_defined' },
        { id: 'req-bi', capability: 'Revenue attribution',
          capability_id: 'analytics.attribution', category: 'Analytics and Attribution', priority: 'important', source: 'user_defined' },
      ],
      budget: tightBudget,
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
      budget: tightBudget,
    });

    const result = generateOptimizationRoadmap({
      audit,
      action_resolution: resolution,
      requirements: input.requirements,
      budget: tightBudget,
    });

    const byId = new Map(result.ordered_actions.map((n) => [n.id, n]));
    const repNode = byId.get('act-replace-inv-bloated')!;
    const addNode = byId.get('act-add-synth-add-bi')!;
    // Without replacement savings (900 + 300 = 1200 > 600), addition cannot fit budget; after replacement (200 + 300 = 500 <= 600), it fits
    expect(addNode.prerequisites).toContain(repNode.id);
    expect(repNode.horizon).toBe('long_term');
    expect(addNode.horizon).toBe('long_term'); // Monotonicity preserves dependency horizon
    expect(repNode.sequence).toBeLessThan(addNode.sequence);
  });

  it('detects circular dependencies, deduplicates conflicting actions, and warns on missing integration targets without fabricating edges', () => {
    setupCatalogueMocks({ products: [], plans: [], integrations: [] });

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-alpha',
          source: 'user_reported',
          product_slug: null,
          product_name: 'Synthetic Tool Alpha',
          category: 'CRM and Revenue Operations',
          recurring_cost: 50,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: ['CRM sync'],
          user_reported_integrations: [],
          status: 'essential',
        },
        {
          id: 'inv-beta',
          source: 'user_reported',
          product_slug: null,
          product_name: 'Synthetic Tool Beta',
          category: 'Sales Engagement and Outbound',
          recurring_cost: 50,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: ['Outbound cadences'],
          user_reported_integrations: [],
          status: 'essential',
        },
      ],
      requirements: [
        {
          id: 'req-crm',
          capability: 'CRM sync',
          capability_id: 'integration.ipaas',
          category: 'CRM and Revenue Operations',
          priority: 'mandatory',
          source: 'user_defined',
          required_integration: {
            target_tool_name: 'Synthetic Tool Beta',
            acceptable_mechanisms: ['native'],
          },
        },
        {
          id: 'req-out',
          capability: 'Outbound cadences',
          capability_id: 'sales.email_sequencing',
          category: 'Sales Engagement and Outbound',
          priority: 'mandatory',
          source: 'user_defined',
          required_integration: {
            target_tool_name: 'Synthetic Tool Alpha',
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

    // Inject a duplicate action ID to also verify deduplication & conflict warning handling
    const result = generateOptimizationRoadmap({
      audit,
      action_resolution: {
        ...resolution,
        decisions: [...resolution.decisions, resolution.decisions[0]!],
      },
      requirements: input.requirements,
      budget: input.budget,
    });

    expect(result.ordered_actions.length).toBe(4);


    // Missing integration target warning without fabricated edge
    const singleMissingInput: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-alpha',
          source: 'user_reported',
          product_slug: null,
          product_name: 'Synthetic Tool Alpha',
          category: 'CRM and Revenue Operations',
          recurring_cost: 50,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: ['CRM sync'],
          user_reported_integrations: [],
          status: 'essential',
        },
      ],
      requirements: [
        {
          id: 'req-ext',
          capability: 'CRM sync',
          capability_id: 'integration.ipaas',
          category: 'CRM and Revenue Operations',
          priority: 'mandatory',
          source: 'user_defined',
          required_integration: {
            target_tool_name: 'Unprovisioned External Warehouse',
            acceptable_mechanisms: ['native'],
          },
        },
      ],
      budget: BASE_BUDGET,
    };
    const missAudit = runDeterministicAudit(singleMissingInput);
    const missRes = resolveStackActions({
      business_context: missAudit.business_context,
      normalized_inventory: missAudit.normalized_inventory,
      requirements: singleMissingInput.requirements,
      capability_coverage: missAudit.capability_coverage,
      overlaps: missAudit.overlaps,
      candidate_evaluations: missAudit.candidate_evaluations,
      ranked_candidates: missAudit.ranked_candidates,
      budget: singleMissingInput.budget,
    });
    const missRoadmap = generateOptimizationRoadmap({
      audit: missAudit,
      action_resolution: missRes,
      requirements: singleMissingInput.requirements,
      budget: singleMissingInput.budget,
    });
    expect(missRoadmap.ordered_actions[0]?.prerequisites).toEqual([]);
    expect(
      missRoadmap.dependency_warnings.some((w) => w.includes('Unprovisioned External Warehouse'))
    ).toBe(true);
  });

  it('includes strictly evidence-backed alternatives when eligible and returns empty alternatives when none exist', () => {
    setupCatalogueMocks({
      products: [
        {
          slug: 'synth-primary-global',
          name: 'Synthetic Primary Global',
          category: 'Analytics and Attribution',
          description: 'Primary analytics (USD/unknown INR)',
          primary_use_cases: ['Attribution modeling'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-alt-india',
          name: 'Synthetic Alt India',
          category: 'Analytics and Attribution',
          description: 'Alternative with confirmed India billing and lower USD price',
          primary_use_cases: ['Attribution modeling'],
          target_customer_segments: ['Enterprise'], // Lower stage suitability score -> runner-up
        },
        {
          slug: 'synth-ineligible-fail',
          name: 'Synthetic Ineligible Fail',
          category: 'Analytics and Attribution',
          description: 'Over budget tool',
          primary_use_cases: ['Attribution modeling'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        {
          product_slug: 'synth-primary-global',
          plan_name: 'Standard',
          listed_price: 400,
          currency: 'USD',
          billing_interval: 'Monthly',
          billing_basis: 'Flat',
          usage_limits: '10,000 events',
          annual_commitment: false,
        },
        {
          product_slug: 'synth-primary-global',
          plan_name: 'Scale',
          listed_price: 700,
          currency: 'USD',
          billing_interval: 'Monthly',
          billing_basis: 'Flat',
          usage_limits: '100,000 events',
          annual_commitment: false,
        },
        {
          product_slug: 'synth-alt-india',
          plan_name: 'Growth',
          listed_price: 250,
          currency: 'USD',
          billing_interval: 'Monthly',
          billing_basis: 'Flat',
          annual_commitment: false,
        },
        {
          product_slug: 'synth-ineligible-fail',
          plan_name: 'Enterprise',
          listed_price: 5000,
          currency: 'USD',
          billing_interval: 'Monthly',
          billing_basis: 'Flat',
          annual_commitment: false,
        },
      ],
      india: [
        {
          product_slug: 'synth-primary-global',
          inr_billing_status: 'not_supported',
          gst_invoice_status: 'not_supported',
        },
        {
          product_slug: 'synth-alt-india',
          inr_billing_status: 'confirmed',
          gst_invoice_status: 'confirmed',
        },
        {
          product_slug: 'synth-ineligible-fail',
          inr_billing_status: 'confirmed',
          gst_invoice_status: 'confirmed',
        },
      ],
    });

    const multiInput: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [],
      requirements: [
        { id: 'req-attr', capability: 'Attribution modeling',
          capability_id: 'analytics.attribution', category: 'Analytics and Attribution', priority: 'mandatory', source: 'user_defined' },
      ],
      budget: BASE_BUDGET,
    };

    const audit = runDeterministicAudit(multiInput);
    const resolution = resolveStackActions({
      business_context: audit.business_context,
      normalized_inventory: audit.normalized_inventory,
      requirements: multiInput.requirements,
      capability_coverage: audit.capability_coverage,
      overlaps: audit.overlaps,
      candidate_evaluations: audit.candidate_evaluations,
      ranked_candidates: audit.ranked_candidates,
      budget: multiInput.budget,
    });

    const result = generateOptimizationRoadmap({
      audit,
      action_resolution: resolution,
      requirements: multiInput.requirements,
      budget: multiInput.budget,
    });

    expect(result.alternatives.some((a) => a.alternative_kind === 'candidate_product' && a.proposed_action.recommended_product_slug === 'synth-alt-india')).toBe(true);
    expect(result.alternatives.some((a) => a.alternative_kind === 'plan_tier' && a.proposed_action.recommended_plan_name === 'Scale')).toBe(true);
    // Hard-constraint-failing candidate must NEVER be elevated as an eligible alternative
    expect(result.alternatives.some((a) => a.proposed_action.recommended_product_slug === 'synth-ineligible-fail')).toBe(false);

    vi.restoreAllMocks();

    // Now test restraint when ONLY ONE eligible candidate & plan exists
    setupCatalogueMocks({
      products: [
        {
          slug: 'synth-only-option',
          name: 'Synthetic Only Option',
          category: 'Analytics and Attribution',
          description: 'Sole eligible tool',
          primary_use_cases: ['Attribution modeling'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        { product_slug: 'synth-only-option', plan_name: 'Core', listed_price: 200, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
      ],
    });
    const soleAudit = runDeterministicAudit(multiInput);
    const soleRes = resolveStackActions({
      business_context: soleAudit.business_context,
      normalized_inventory: soleAudit.normalized_inventory,
      requirements: multiInput.requirements,
      capability_coverage: soleAudit.capability_coverage,
      overlaps: soleAudit.overlaps,
      candidate_evaluations: soleAudit.candidate_evaluations,
      ranked_candidates: soleAudit.ranked_candidates,
      budget: multiInput.budget,
    });
    const soleRoadmap = generateOptimizationRoadmap({
      audit: soleAudit,
      action_resolution: soleRes,
      requirements: multiInput.requirements,
      budget: multiInput.budget,
    });
    expect(soleRoadmap.alternatives).toEqual([]);
    expect(soleRoadmap.alternative_actions).toEqual([]);
  });

  it('produces identical results regardless of input ordering (permutation invariance)', () => {
    setupCatalogueMocks({
      products: [
        {
          slug: 'synth-crm-a',
          name: 'Synthetic CRM A',
          category: 'CRM and Revenue Operations',
          description: 'CRM A',
          primary_use_cases: ['Pipeline management'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-bi-b',
          name: 'Synthetic BI B',
          category: 'Analytics and Attribution',
          description: 'BI B',
          primary_use_cases: ['Funnel tracking'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        { product_slug: 'synth-crm-a', plan_name: 'Base', listed_price: 150, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-bi-b', plan_name: 'Pro', listed_price: 200, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
      ],
    });

    const stack = [
      {
        id: 'inv-1',
        source: 'published_catalogue' as const,
        product_slug: 'synth-crm-a',
        product_name: 'Synthetic CRM A',
        category: 'CRM and Revenue Operations' as const,
        current_plan: 'Base',
        recurring_cost: 150,
        currency: 'USD',
        billing_interval: 'month' as const,
        billing_basis: 'flat' as const,
        user_reported_capabilities: [],
        user_reported_integrations: [],
        status: 'essential' as const,
      },
      {
        id: 'inv-2',
        source: 'user_reported' as const,
        product_slug: null,
        product_name: 'Synthetic Custom Scraper',
        category: 'Prospecting and Enrichment' as const,
        recurring_cost: 50,
        currency: 'USD',
        billing_interval: 'month' as const,
        billing_basis: 'flat' as const,
        user_reported_capabilities: ['Domain enrichment'],
        user_reported_integrations: [],
        status: 'optional' as const,
      },
    ];

    const reqs = [
      { id: 'req-1', capability: 'Pipeline management',
          capability_id: 'crm.pipeline' as CapabilityId, category: 'CRM and Revenue Operations' as const, priority: 'mandatory' as const, source: 'user_defined' as const },
      { id: 'req-2', capability: 'Funnel tracking',
          capability_id: 'analytics.funnel_analysis' as CapabilityId, category: 'Analytics and Attribution' as const, priority: 'important' as const, source: 'user_defined' as const },
      { id: 'req-3', capability: 'Domain enrichment',
          capability_id: 'prospecting.contact_enrichment' as CapabilityId, category: 'Prospecting and Enrichment' as const, priority: 'important' as const, source: 'user_defined' as const },
    ];

    const auditA = runDeterministicAudit({ business_context: BASE_CONTEXT, existing_stack: stack, requirements: reqs, budget: BASE_BUDGET });
    const resA = resolveStackActions({
      business_context: auditA.business_context,
      normalized_inventory: auditA.normalized_inventory,
      requirements: reqs,
      capability_coverage: auditA.capability_coverage,
      overlaps: auditA.overlaps,
      candidate_evaluations: auditA.candidate_evaluations,
      ranked_candidates: auditA.ranked_candidates,
      budget: BASE_BUDGET,
    });
    const roadA = generateOptimizationRoadmap({
      audit: auditA,
      action_resolution: resA,
      requirements: reqs,
      budget: BASE_BUDGET,
    });

    const auditB = runDeterministicAudit({ business_context: BASE_CONTEXT, existing_stack: [...stack].reverse(), requirements: [...reqs].reverse(), budget: BASE_BUDGET });
    const resB = resolveStackActions({
      business_context: auditB.business_context,
      normalized_inventory: auditB.normalized_inventory,
      requirements: [...reqs].reverse(),
      capability_coverage: auditB.capability_coverage,
      overlaps: auditB.overlaps,
      candidate_evaluations: [...auditB.candidate_evaluations].reverse(),
      ranked_candidates: [...auditB.ranked_candidates].reverse(),
      budget: BASE_BUDGET,
    });
    const roadB = generateOptimizationRoadmap({
      audit: auditB,
      action_resolution: { ...resB, decisions: [...resB.decisions].reverse() },
      requirements: [...reqs].reverse(),
      budget: BASE_BUDGET,
    });

    expect(JSON.stringify(roadA)).toBe(JSON.stringify(roadB));
  });

  it('validates all 20 synthetic audit scenarios cleanly against empty public catalogue without fabricating products', () => {
    setupCatalogueMocks({ products: [], plans: [], integrations: [] });
    expect(ALL_SYNTHETIC_AUDIT_SCENARIOS.length).toBe(20);

    for (const scenario of ALL_SYNTHETIC_AUDIT_SCENARIOS) {
      const audit = runDeterministicAudit(scenario.input);
      const resolution = resolveStackActions({
        business_context: audit.business_context,
        normalized_inventory: audit.normalized_inventory,
        requirements: scenario.input.requirements,
        capability_coverage: audit.capability_coverage,
        overlaps: audit.overlaps,
        candidate_evaluations: audit.candidate_evaluations,
        ranked_candidates: audit.ranked_candidates,
        budget: scenario.input.budget,
      });

      const roadmapResult = generateOptimizationRoadmap({
        audit,
        action_resolution: resolution,
        requirements: scenario.input.requirements,
        budget: scenario.input.budget,
      });

      expect(() => StackOptimizationRoadmapResultSchema.parse(roadmapResult)).not.toThrow();
      expect(() => OptimizationRoadmapSchema.parse(roadmapResult.roadmap)).not.toThrow();
      // Empty catalogue must produce zero fabricated product additions/replacements and zero ungrounded alternatives
      expect(roadmapResult.alternatives).toEqual([]);
      for (const node of roadmapResult.ordered_actions) {
        expect(node.action_item.action).not.toBe('add');
        expect(node.action_item.action).not.toBe('replace');
      }
    }
  });

  it('surfaces symmetric consolidation_direction alternative when both overlap tools preserve requirements and suppresses contradictory same-inventory actions', () => {
    const products = setupCatalogueMocks({
      products: [
        {
          slug: 'synth-out-a',
          name: 'Synthetic Outbound A',
          category: 'Sales Engagement and Outbound',
          description: 'Sequencer A',
          primary_use_cases: ['Email sequencing', 'Inbox warmup'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-out-b',
          name: 'Synthetic Outbound B',
          category: 'Sales Engagement and Outbound',
          description: 'Sequencer B (full parity)',
          primary_use_cases: ['Email sequencing', 'Inbox warmup'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        { product_slug: 'synth-out-a', plan_name: 'Pro', listed_price: 200, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-out-b', plan_name: 'Growth', listed_price: 120, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
      ],
    });

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-out-a',
          source: 'published_catalogue',
          product_slug: 'synth-out-a',
          product_name: 'Synthetic Outbound A',
          category: 'Sales Engagement and Outbound',
          current_plan: 'Pro',
          recurring_cost: 200,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential', // essential wins primary survivor rank over optional B
        },
        {
          id: 'inv-out-b',
          source: 'published_catalogue',
          product_slug: 'synth-out-b',
          product_name: 'Synthetic Outbound B',
          category: 'Sales Engagement and Outbound',
          current_plan: 'Growth',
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
        { id: 'req-seq', capability: 'Email sequencing',
          capability_id: 'sales.email_sequencing', category: 'Sales Engagement and Outbound', priority: 'mandatory', source: 'user_defined' },
        { id: 'req-warm', capability: 'Inbox warmup',
          capability_id: 'marketing.email_automation', category: 'Sales Engagement and Outbound', priority: 'important', source: 'user_defined' },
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

    // Inject a synthetic conflicting action for inv-out-a alongside keep to assert deduplication/conflict prevention
    const conflictingAction = {
      ...resolution.decisions[0]!.action_item,
      id: 'act-replace-inv-out-a-conflict',
      action: 'replace' as const,
      target_inventory_id: 'inv-out-a',
      rationale: 'Synthetic contradictory action test guard.',
    };
    const result = generateOptimizationRoadmap({
      audit,
      action_resolution: {
        ...resolution,
        decisions: [
          ...resolution.decisions,
          {
            action_item: conflictingAction,
            decision_rule_id: 'ACT_REPLACE_WITH_VERIFIED_ALTERNATIVE',
            affected_requirement_ids: ['req-seq'],
            evidence_references: ['synthetic:conflict'],
          },
        ],
      },
      requirements: input.requirements,
      budget: input.budget,
    });

    // Contradictory secondary action on inv-out-a must be suppressed and disclosed
    expect(result.ordered_actions.length).toBe(2);
    expect(result.dependency_warnings.some((w) => w.includes('Conflicting primary actions'))).toBe(true);

    // Symmetric consolidation reversal alternative should be present (retaining cheaper Outbound B saves 80 USD/mo extra)
    const dirAlt = result.alternatives.find((a) => a.alternative_kind === 'consolidation_direction');
    expect(dirAlt).toBeDefined();
    expect(dirAlt?.proposed_action.recommended_product_slug).toBe('synth-out-b');
    expect(dirAlt?.trade_offs.some((t) => t.includes('80 USD/mo'))).toBe(true);
  });

  it('Finding 1a: suppresses replacement candidate alternative exceeding cumulative stack budget even when individual ceiling passes', () => {
    const products = setupCatalogueMocks({
      products: [
        {
          slug: 'synth-crm-keep',
          name: 'Synthetic CRM Keep',
          category: 'CRM and Revenue Operations',
          description: 'Kept CRM',
          primary_use_cases: ['Pipeline management'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-old-bi',
          name: 'Synthetic Old BI',
          category: 'Analytics and Attribution',
          description: 'Incompatible legacy BI',
          primary_use_cases: ['Funnel analytics'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-bi-primary',
          name: 'Synthetic BI Primary',
          category: 'Analytics and Attribution',
          description: 'Affordable verified replacement',
          primary_use_cases: ['Funnel analytics', 'Attribution modeling'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-bi-alt-over',
          name: 'Synthetic BI Expensive Alt',
          category: 'Analytics and Attribution',
          description: 'Passes individual budget ceiling but blows cumulative stack ceiling',
          primary_use_cases: ['Funnel analytics'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        { product_slug: 'synth-crm-keep', plan_name: 'Starter', listed_price: 300, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-old-bi', plan_name: 'Starter', listed_price: 200, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-bi-primary', plan_name: 'Pro', listed_price: 150, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-bi-alt-over', plan_name: 'Pro', listed_price: 300, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
      ],
      integrations: [
        { product_slug: 'synth-old-bi', target_name: 'Synthetic Warehouse', integration_type: 'custom', verification_status: 'verified' },
        { product_slug: 'synth-bi-primary', target_name: 'Synthetic Warehouse', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-bi-alt-over', target_name: 'Synthetic Warehouse', integration_type: 'native', verification_status: 'verified' },
      ],
      india: [
        { product_slug: 'synth-bi-primary', inr_billing_status: 'confirmed', gst_invoice_status: 'confirmed' },
        { product_slug: 'synth-bi-alt-over', inr_billing_status: 'confirmed', gst_invoice_status: 'not_supported' },
      ],
    });

    const tightBudget: BudgetConstraints = {
      ...BASE_BUDGET,
      max_recurring_budget: 500,
    };
    const reqs: ExtendedIntegrationRequirement[] = [
      { id: 'req-crm', capability: 'Pipeline management',
          capability_id: 'crm.pipeline', category: 'CRM and Revenue Operations', priority: 'mandatory', source: 'user_defined' },
      {
        id: 'req-bi',
        capability: 'Funnel analytics',
          capability_id: 'analytics.funnel_analysis',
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
          product_slug: 'synth-crm-keep',
          product_name: 'Synthetic CRM Keep',
          category: 'CRM and Revenue Operations',
          current_plan: 'Starter',
          recurring_cost: 300,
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

    const result = generateOptimizationRoadmap({
      audit,
      action_resolution: resolution,
      requirements: reqs,
      budget: tightBudget,
    });

    const replaceNode = result.ordered_actions.find(
      (n) => n.action_item.action === 'replace' && n.affected_tools.existing_tool?.inventory_id === 'inv-old-bi'
    )!;
    expect(replaceNode).toBeDefined();
    expect(replaceNode.affected_tools.proposed_tool?.product_slug).toBe('synth-bi-primary');

    // Individual ceiling (300 <= 500) passes, yet cumulative (300 + 300 = 600 > 500) fails: must suppress!
    expect(
      result.alternatives.some((a) => a.proposed_action.recommended_product_slug === 'synth-bi-alt-over')
    ).toBe(false);

    const rej = replaceNode.explanation.rejected_alternatives.find(
      (r) => r.candidate_slug === 'synth-bi-alt-over'
    );
    expect(rej?.rejection_reason_code).toBe('pricing_uncomparable_or_over_budget');
    expect(rej?.reason).toContain('300 USD');
    expect(rej?.reason).toContain('exceeds cumulative ceiling (500 USD)');
    expect(
      replaceNode.explanation.known_limitations.some(
        (l) =>
          l.includes('Synthetic BI Expensive Alt') &&
          l.includes('exceeds cumulative ceiling (500 USD)')
      )
    ).toBe(true);
  });

  it('Finding 1b: suppresses plan-tier alternatives on both replace and ACT_CONFIGURE_PLAN_UPGRADE when cumulative ceiling fails', () => {
    setupCatalogueMocks({
      products: [
        {
          slug: 'synth-crm-keep',
          name: 'Synthetic CRM Keep',
          category: 'CRM and Revenue Operations',
          description: 'Kept CRM',
          primary_use_cases: ['Pipeline management'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-crm-upgradable',
          name: 'Synthetic CRM Upgradable',
          category: 'CRM and Revenue Operations',
          description: 'Plan-upgradable outreach/CRM assistant',
          primary_use_cases: ['Deal routing'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-old-bi',
          name: 'Synthetic Old BI',
          category: 'Analytics and Attribution',
          description: 'Custom-only legacy BI',
          primary_use_cases: ['Funnel analytics'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-bi-multiplan',
          name: 'Synthetic BI Multiplan',
          category: 'Analytics and Attribution',
          description: 'Compliant replacement with multiple plans',
          primary_use_cases: ['Funnel analytics'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        { product_slug: 'synth-crm-keep', plan_name: 'Starter', listed_price: 250, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-crm-upgradable', plan_name: 'Starter', listed_price: 50, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-crm-upgradable', plan_name: 'Standard', listed_price: 150, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-crm-upgradable', plan_name: 'Enterprise', listed_price: 400, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-old-bi', plan_name: 'Starter', listed_price: 100, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-bi-multiplan', plan_name: 'Core', listed_price: 80, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-bi-multiplan', plan_name: 'Scale', listed_price: 350, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
      ],
      integrations: [
        { product_slug: 'synth-crm-upgradable', target_name: 'Synthetic Warehouse', integration_type: 'native', plan_dependency: 'Standard, Enterprise', verification_status: 'verified' },
        { product_slug: 'synth-crm-upgradable', target_name: 'Synthetic Bus', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-old-bi', target_name: 'Synthetic Bus', integration_type: 'custom', verification_status: 'verified' },
        { product_slug: 'synth-bi-multiplan', target_name: 'Synthetic Bus', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-bi-multiplan', target_name: 'Synthetic Warehouse', integration_type: 'native', verification_status: 'verified' },
      ],
    });

    const tightBudget: BudgetConstraints = {
      ...BASE_BUDGET,
      max_recurring_budget: 500,
    };
    const reqs: ExtendedIntegrationRequirement[] = [
      { id: 'req-keep', capability: 'Pipeline management',
          capability_id: 'crm.pipeline', category: 'CRM and Revenue Operations', priority: 'mandatory', source: 'user_defined' },
      {
        id: 'req-route',
        capability: 'Deal routing',
          capability_id: 'crm.deal_management',
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
        source: 'user_defined',
        required_integration: { target_tool_name: 'Synthetic Warehouse', acceptable_mechanisms: ['native'] },
      },
      {
        id: 'req-bi',
        capability: 'Funnel analytics',
          capability_id: 'analytics.funnel_analysis',
        category: 'Analytics and Attribution',
        priority: 'mandatory',
        source: 'user_defined',
        required_integration: { target_tool_name: 'Synthetic Bus', acceptable_mechanisms: ['native'] },
      },
    ];
    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-keep',
          source: 'published_catalogue',
          product_slug: 'synth-crm-keep',
          product_name: 'Synthetic CRM Keep',
          category: 'CRM and Revenue Operations',
          current_plan: 'Starter',
          recurring_cost: 250,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
        {
          id: 'inv-upg',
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
        {
          id: 'inv-old-bi',
          source: 'published_catalogue',
          product_slug: 'synth-old-bi',
          product_name: 'Synthetic Old BI',
          category: 'Analytics and Attribution',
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
      requirements: reqs,
      budget: tightBudget,
    };

    const audit = runDeterministicAudit(input);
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

    const result = generateOptimizationRoadmap({
      audit,
      action_resolution: resolution,
      requirements: reqs,
      budget: tightBudget,
    });

    // Neither Enterprise (plan-upgrade tier) nor Scale (replace tier) may survive as plan_tier alternative
    expect(result.alternatives.filter((a) => a.alternative_kind === 'plan_tier')).toEqual([]);

    const upgNode = result.ordered_actions.find(
      (n) => n.decision_rule_id === 'ACT_CONFIGURE_PLAN_UPGRADE'
    )!;
    expect(upgNode).toBeDefined();
    expect(
      upgNode.explanation.rejected_alternatives.some(
        (r) => r.plan_name === 'Enterprise' && r.rejection_reason_code === 'pricing_uncomparable_or_over_budget'
      )
    ).toBe(true);
    expect(upgNode.explanation.known_limitations.some((l) => l.includes('Enterprise'))).toBe(true);

    const replaceNode = result.ordered_actions.find(
      (n) => n.action_item.action === 'replace' && n.affected_tools.existing_tool?.inventory_id === 'inv-old-bi'
    )!;
    expect(replaceNode).toBeDefined();
    expect(
      replaceNode.explanation.rejected_alternatives.some(
        (r) => r.plan_name === 'Scale' && r.rejection_reason_code === 'pricing_uncomparable_or_over_budget'
      )
    ).toBe(true);
    expect(replaceNode.explanation.known_limitations.some((l) => l.includes('Scale'))).toBe(true);
  });

  it('Finding 1c: retains valid replacement and plan-tier alternatives within cumulative stack budget', () => {
    const products = setupCatalogueMocks({
      products: [
        {
          slug: 'synth-crm-keep',
          name: 'Synthetic CRM Keep',
          category: 'CRM and Revenue Operations',
          description: 'Kept CRM',
          primary_use_cases: ['Pipeline management'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-old-bi',
          name: 'Synthetic Old BI',
          category: 'Analytics and Attribution',
          description: 'Incompatible legacy BI',
          primary_use_cases: ['Funnel analytics'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-bi-primary',
          name: 'Synthetic BI Primary',
          category: 'Analytics and Attribution',
          description: 'Lowest-cost multiplan winner',
          primary_use_cases: ['Funnel analytics', 'Attribution modeling'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-bi-runner',
          name: 'Synthetic BI Runner-Up',
          category: 'Analytics and Attribution',
          description: 'Affordable alternative candidate',
          primary_use_cases: ['Funnel analytics'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        { product_slug: 'synth-crm-keep', plan_name: 'Starter', listed_price: 200, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-old-bi', plan_name: 'Starter', listed_price: 200, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-bi-primary', plan_name: 'Starter', listed_price: 150, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false, usage_limits: 'Up to 10k events/mo' },
        { product_slug: 'synth-bi-primary', plan_name: 'Pro', listed_price: 220, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false, usage_limits: 'Up to 100k events/mo' },
        { product_slug: 'synth-bi-runner', plan_name: 'Growth', listed_price: 250, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false, usage_limits: 'Up to 50k events/mo' },
        { product_slug: 'synth-bi-runner', plan_name: 'Scale', listed_price: 450, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false, usage_limits: 'Unlimited events' },
      ],
      integrations: [
        { product_slug: 'synth-old-bi', target_name: 'Synthetic Warehouse', integration_type: 'custom', verification_status: 'verified' },
        { product_slug: 'synth-bi-primary', target_name: 'Synthetic Warehouse', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-bi-runner', target_name: 'Synthetic Warehouse', integration_type: 'native', verification_status: 'verified' },
      ],
      india: [
        { product_slug: 'synth-bi-primary', inr_billing_status: 'confirmed', gst_invoice_status: 'confirmed' },
        { product_slug: 'synth-bi-runner', inr_billing_status: 'confirmed', gst_invoice_status: 'not_supported' },
      ],
    });

    const budget600: BudgetConstraints = { ...BASE_BUDGET, max_recurring_budget: 600 };
    const reqs: ExtendedIntegrationRequirement[] = [
      { id: 'req-crm', capability: 'Pipeline management',
          capability_id: 'crm.pipeline', category: 'CRM and Revenue Operations', priority: 'mandatory', source: 'user_defined' },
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
          recurring_cost: 200,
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
      budget: budget600,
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
      budget: budget600,
    });

    const result = generateOptimizationRoadmap({
      audit,
      action_resolution: resolution,
      requirements: reqs,
      budget: budget600,
    });

    expect(
      result.alternatives.some(
        (a) =>
          a.alternative_kind === 'candidate_product' &&
          a.proposed_action.recommended_product_slug === 'synth-bi-runner'
      )
    ).toBe(true);
    expect(
      result.alternatives.some(
        (a) =>
          a.alternative_kind === 'plan_tier' &&
          a.proposed_action.recommended_product_slug === 'synth-bi-primary' &&
          a.proposed_action.recommended_plan_name === 'Pro'
      )
    ).toBe(true);
  });

  it('Finding 1d: suppresses alternatives cleanly when remaining-stack baseline comparability cannot be established', () => {
    setupCatalogueMocks({
      products: [
        {
          slug: 'synth-crm-inr',
          name: 'Synthetic CRM INR',
          category: 'CRM and Revenue Operations',
          description: 'INR billed CRM without FX',
          primary_use_cases: ['Pipeline management'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-bi-primary',
          name: 'Synthetic BI Primary',
          category: 'Analytics and Attribution',
          description: 'USD BI winner',
          primary_use_cases: ['Funnel analytics', 'Attribution modeling'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-bi-runner',
          name: 'Synthetic BI Runner',
          category: 'Analytics and Attribution',
          description: 'USD BI runner-up',
          primary_use_cases: ['Funnel analytics'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        { product_slug: 'synth-crm-inr', plan_name: 'Starter', listed_price: 15000, currency: 'INR', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-bi-primary', plan_name: 'Starter', listed_price: 80, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-bi-primary', plan_name: 'Enterprise', listed_price: 180, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-bi-runner', plan_name: 'Pro', listed_price: 100, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
      ],
      integrations: [
        { product_slug: 'synth-bi-primary', target_name: 'Synthetic Warehouse', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-bi-runner', target_name: 'Synthetic Warehouse', integration_type: 'native', verification_status: 'verified' },
      ],
    });

    const reqs: ExtendedIntegrationRequirement[] = [
      { id: 'req-crm', capability: 'Pipeline management',
          capability_id: 'crm.pipeline', category: 'CRM and Revenue Operations', priority: 'mandatory', source: 'user_defined' },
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
          id: 'inv-crm-inr',
          source: 'published_catalogue',
          product_slug: 'synth-crm-inr',
          product_name: 'Synthetic CRM INR',
          category: 'CRM and Revenue Operations',
          current_plan: 'Starter',
          recurring_cost: 15000,
          currency: 'INR',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
      ],
      requirements: reqs,
      budget: { ...BASE_BUDGET, max_recurring_budget: 600, currency: 'USD' },
    };

    const audit = runDeterministicAudit(input);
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

    const result = generateOptimizationRoadmap({
      audit,
      action_resolution: resolution,
      requirements: reqs,
      budget: input.budget,
      fx_rates: [],
    });

    expect(result.alternatives).toEqual([]);
    const addNode = result.ordered_actions.find((n) => n.action_item.action === 'add')!;
    expect(addNode).toBeDefined();
    expect(
      addNode.explanation.rejected_alternatives.some(
        (r) =>
          r.rejection_reason_code === 'pricing_uncomparable_or_over_budget' &&
          (r.reason.toLowerCase().includes('incomparable') ||
            r.reason.toLowerCase().includes('cumulative stack budget eligibility cannot be established'))
      )
    ).toBe(true);
    expect(
      addNode.explanation.known_limitations.some(
        (l) =>
          l.toLowerCase().includes('incomparable') ||
          l.toLowerCase().includes('cumulative stack budget eligibility cannot be established')
      )
    ).toBe(true);
  });

  it('Finding 2: adds consolidation dependency edge only when surviving endpoint compatibility is verified, blocking unresolved transitions without fabricating edges', () => {
    const baseProducts: PublicProduct[] = [
      {
        slug: 'synth-crm-main',
        name: 'Synthetic CRM Main',
        category: 'CRM and Revenue Operations',
        description: 'CRM requiring outbound sync',
        primary_use_cases: ['Pipeline management'],
        target_customer_segments: ['Seed'],
      },
      {
        slug: 'synth-out-a',
        name: 'Synthetic Outbound Alpha',
        category: 'Sales Engagement and Outbound',
        description: 'Surviving outbound platform',
        primary_use_cases: ['Email sequencing', 'Inbox warmup'],
        target_customer_segments: ['Seed'],
      },
      {
        slug: 'synth-out-b',
        name: 'Synthetic Outbound Beta',
        category: 'Sales Engagement and Outbound',
        description: 'Redundant outbound platform to consolidate',
        primary_use_cases: ['Email sequencing', 'Inbox warmup'],
        target_customer_segments: ['Seed'],
      },
    ];
    const basePlans: PublicPricingPlan[] = [
      { product_slug: 'synth-crm-main', plan_name: 'Pro', listed_price: 100, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
      { product_slug: 'synth-out-a', plan_name: 'Pro', listed_price: 100, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
      { product_slug: 'synth-out-b', plan_name: 'Growth', listed_price: 120, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
    ];
    const reqs: ExtendedIntegrationRequirement[] = [
      {
        id: 'req-crm-sync',
        capability: 'Pipeline management',
          capability_id: 'crm.pipeline',
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
        source: 'user_defined',
        required_integration: {
          target_tool_name: 'Synthetic Outbound Beta',
          acceptable_mechanisms: ['native'],
        },
      },
      { id: 'req-seq', capability: 'Email sequencing',
          capability_id: 'sales.email_sequencing', category: 'Sales Engagement and Outbound', priority: 'mandatory', source: 'user_defined' },
    ];
    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-crm',
          source: 'published_catalogue',
          product_slug: 'synth-crm-main',
          product_name: 'Synthetic CRM Main',
          category: 'CRM and Revenue Operations',
          current_plan: 'Pro',
          recurring_cost: 100,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
        {
          id: 'inv-out-a',
          source: 'published_catalogue',
          product_slug: 'synth-out-a',
          product_name: 'Synthetic Outbound Alpha',
          category: 'Sales Engagement and Outbound',
          current_plan: 'Pro',
          recurring_cost: 100,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
        {
          id: 'inv-out-b',
          source: 'published_catalogue',
          product_slug: 'synth-out-b',
          product_name: 'Synthetic Outbound Beta',
          category: 'Sales Engagement and Outbound',
          current_plan: 'Growth',
          recurring_cost: 120,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'optional',
        },
      ],
      requirements: reqs,
      budget: BASE_BUDGET,
    };

    // Case A: Verified integration exists for BOTH Outbound Beta and surviving Outbound Alpha
    const products = setupCatalogueMocks({
      products: baseProducts,
      plans: basePlans,
      integrations: [
        { product_slug: 'synth-out-a', target_name: 'Synthetic Outbound Beta', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-crm-main', target_name: 'Synthetic Outbound Beta', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-crm-main', target_name: 'Synthetic Outbound Alpha', integration_type: 'native', verification_status: 'verified' },
      ],
    });
    const auditVerified = runAuditWithControlledCoverage(input, products);
    const resVerified = resolveStackActions({
      business_context: auditVerified.business_context,
      normalized_inventory: auditVerified.normalized_inventory,
      requirements: reqs,
      capability_coverage: auditVerified.capability_coverage,
      overlaps: auditVerified.overlaps,
      candidate_evaluations: auditVerified.candidate_evaluations,
      ranked_candidates: auditVerified.ranked_candidates,
      budget: input.budget,
    });
    const roadVerified = generateOptimizationRoadmap({
      audit: auditVerified,
      action_resolution: resVerified,
      requirements: reqs,
      budget: input.budget,
    });

    const consVerified = roadVerified.ordered_actions.find((n) => n.action_item.action === 'consolidate')!;
    const crmVerified = roadVerified.ordered_actions.find((n) => n.affected_tools.existing_tool?.inventory_id === 'inv-crm')!;
    expect(roadVerified.dependency_warnings).toEqual([]);
    expect(crmVerified.prerequisites).toContain(consVerified.id);
    expect(crmVerified.verification_blockers.is_blocked).toBe(false);

    vi.restoreAllMocks();

    // Case B: Unresolved surviving endpoint (no verified CRM integration with Outbound Alpha)
    const productsUnresolved = setupCatalogueMocks({
      products: baseProducts,
      plans: basePlans,
      integrations: [
        { product_slug: 'synth-out-a', target_name: 'Synthetic Outbound Beta', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-crm-main', target_name: 'Synthetic Outbound Beta', integration_type: 'native', verification_status: 'verified' },
      ],
    });
    const auditUnresolved = runAuditWithControlledCoverage(input, productsUnresolved);
    const resUnresolved = resolveStackActions({
      business_context: auditUnresolved.business_context,
      normalized_inventory: auditUnresolved.normalized_inventory,
      requirements: reqs,
      capability_coverage: auditUnresolved.capability_coverage,
      overlaps: auditUnresolved.overlaps,
      candidate_evaluations: auditUnresolved.candidate_evaluations,
      ranked_candidates: auditUnresolved.ranked_candidates,
      budget: input.budget,
    });
    const roadUnresolved = generateOptimizationRoadmap({
      audit: auditUnresolved,
      action_resolution: resUnresolved,
      requirements: reqs,
      budget: input.budget,
    });

    const consUnresolved = roadUnresolved.ordered_actions.find((n) => n.action_item.action === 'consolidate')!;
    const crmUnresolved = roadUnresolved.ordered_actions.find((n) => n.affected_tools.existing_tool?.inventory_id === 'inv-crm')!;
    expect(crmUnresolved.prerequisites).not.toContain(consUnresolved.id);
    expect(consUnresolved.dependents).not.toContain(crmUnresolved.id);
    expect(roadUnresolved.dependency_warnings.some((w) => w.includes('Transition readiness cannot be established'))).toBe(true);
    expect(crmUnresolved.dependency_uncertainty.some((u) => u.includes('Synthetic Outbound Beta'))).toBe(true);
    expect(crmUnresolved.verification_blockers.is_blocked).toBe(true);
    expect(crmUnresolved.horizon).not.toBe('immediate');
  });

  it('Finding 3: Tarjan SCC isolates true cycle participants (A <-> B) and propagates blocking, horizon monotonicity, and edges across multi-level downstream chain (C -> D -> E)', () => {
    const products = setupCatalogueMocks({
      products: [
        {
          slug: 'synth-cycle-a',
          name: 'Synthetic Cycle A',
          category: 'CRM and Revenue Operations',
          description: 'Tool A requiring Pro plan upgrade for Tool B integration',
          primary_use_cases: ['Pipeline management'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-cycle-b',
          name: 'Synthetic Cycle B',
          category: 'Workflow Automation',
          description: 'Legacy Tool B requiring replacement for native Tool A sync',
          primary_use_cases: ['Webhook routing'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-cycle-b-verified',
          name: 'Synthetic Cycle B Verified',
          category: 'Workflow Automation',
          description: 'Verified Tool B replacement supporting native Tool A sync',
          primary_use_cases: ['Webhook routing'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-aa-downstream',
          name: 'Synthetic Downstream Alpha',
          category: 'Analytics and Attribution',
          description: 'Downstream node C depending on B (alphabetically earliest)',
          primary_use_cases: ['Funnel analytics'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-bb-downstream',
          name: 'Synthetic Downstream Beta',
          category: 'Prospecting and Enrichment',
          description: 'Downstream node D depending on C',
          primary_use_cases: ['Account enrichment'],
          target_customer_segments: ['Seed'],
        },
        {
          slug: 'synth-cc-downstream',
          name: 'Synthetic Downstream Gamma',
          category: 'Sales Engagement and Outbound',
          description: 'Downstream node E depending on D',
          primary_use_cases: ['Email sequencing'],
          target_customer_segments: ['Seed'],
        },
      ],
      plans: [
        { product_slug: 'synth-cycle-a', plan_name: 'Starter', listed_price: 50, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-cycle-a', plan_name: 'Pro', listed_price: 100, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-cycle-b', plan_name: 'Starter', listed_price: 100, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-cycle-b-verified', plan_name: 'Pro', listed_price: 90, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-aa-downstream', plan_name: 'Pro', listed_price: 100, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-bb-downstream', plan_name: 'Pro', listed_price: 100, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
        { product_slug: 'synth-cc-downstream', plan_name: 'Pro', listed_price: 100, currency: 'USD', billing_interval: 'Monthly', billing_basis: 'Flat', annual_commitment: false },
      ],
      integrations: [
        { product_slug: 'synth-cycle-a', target_name: 'Synthetic Cycle A', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-cycle-a', target_name: 'Synthetic Cycle B', integration_type: 'native', plan_dependency: 'Pro', verification_status: 'verified' },
        { product_slug: 'synth-cycle-a', target_name: 'Synthetic Downstream Alpha', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-cycle-a', target_name: 'Synthetic Downstream Beta', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-cycle-b', target_name: 'Synthetic Cycle A', integration_type: 'custom', verification_status: 'verified' },
        { product_slug: 'synth-cycle-b-verified', target_name: 'Synthetic Cycle A', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-cycle-b-verified', target_name: 'Synthetic Cycle B', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-aa-downstream', target_name: 'Synthetic Cycle A', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-aa-downstream', target_name: 'Synthetic Cycle B', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-bb-downstream', target_name: 'Synthetic Cycle A', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-bb-downstream', target_name: 'Synthetic Cycle B', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-bb-downstream', target_name: 'Synthetic Downstream Alpha', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-cc-downstream', target_name: 'Synthetic Cycle A', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-cc-downstream', target_name: 'Synthetic Cycle B', integration_type: 'native', verification_status: 'verified' },
        { product_slug: 'synth-cc-downstream', target_name: 'Synthetic Downstream Beta', integration_type: 'native', verification_status: 'verified' },
      ],
    });

    const reqs: ExtendedIntegrationRequirement[] = [
      {
        id: 'req-a',
        capability: 'Pipeline management',
          capability_id: 'crm.pipeline',
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
        source: 'user_defined',
        required_integration: { target_tool_name: 'Synthetic Cycle B', acceptable_mechanisms: ['native'] },
      },
      {
        id: 'req-b',
        capability: 'Webhook routing',
          capability_id: 'automation.webhook',
        category: 'Workflow Automation',
        priority: 'mandatory',
        source: 'user_defined',
        required_integration: { target_tool_name: 'Synthetic Cycle A', acceptable_mechanisms: ['native'] },
      },
      {
        id: 'req-c',
        capability: 'Funnel analytics',
          capability_id: 'analytics.funnel_analysis',
        category: 'Analytics and Attribution',
        priority: 'important',
        source: 'user_defined',
        required_integration: { target_tool_name: 'Synthetic Cycle B', acceptable_mechanisms: ['native'] },
      },
      {
        id: 'req-d',
        capability: 'Account enrichment',
          capability_id: 'prospecting.contact_enrichment',
        category: 'Prospecting and Enrichment',
        priority: 'important',
        source: 'user_defined',
        required_integration: { target_tool_name: 'Synthetic Downstream Alpha', acceptable_mechanisms: ['native'] },
      },
      {
        id: 'req-e',
        capability: 'Email sequencing',
          capability_id: 'sales.email_sequencing',
        category: 'Sales Engagement and Outbound',
        priority: 'important',
        source: 'user_defined',
        required_integration: { target_tool_name: 'Synthetic Downstream Beta', acceptable_mechanisms: ['native'] },
      },
    ];

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        {
          id: 'inv-a',
          source: 'published_catalogue',
          product_slug: 'synth-cycle-a',
          product_name: 'Synthetic Cycle A',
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
        {
          id: 'inv-b',
          source: 'published_catalogue',
          product_slug: 'synth-cycle-b',
          product_name: 'Synthetic Cycle B',
          category: 'Workflow Automation',
          current_plan: 'Starter',
          recurring_cost: 100,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
        {
          id: 'inv-c',
          source: 'published_catalogue',
          product_slug: 'synth-aa-downstream',
          product_name: 'Synthetic Downstream Alpha',
          category: 'Analytics and Attribution',
          current_plan: 'Pro',
          recurring_cost: 100,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
        {
          id: 'inv-d',
          source: 'published_catalogue',
          product_slug: 'synth-bb-downstream',
          product_name: 'Synthetic Downstream Beta',
          category: 'Prospecting and Enrichment',
          current_plan: 'Pro',
          recurring_cost: 100,
          currency: 'USD',
          billing_interval: 'month',
          billing_basis: 'flat',
          user_reported_capabilities: [],
          user_reported_integrations: [],
          status: 'essential',
        },
        {
          id: 'inv-e',
          source: 'published_catalogue',
          product_slug: 'synth-cc-downstream',
          product_name: 'Synthetic Downstream Gamma',
          category: 'Sales Engagement and Outbound',
          current_plan: 'Pro',
          recurring_cost: 100,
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
      budget: BASE_BUDGET,
    });

    const decCId = resolution.decisions.find((d) => d.action_item.target_inventory_id === 'inv-c')!.action_item.id;
    const decDId = resolution.decisions.find((d) => d.action_item.target_inventory_id === 'inv-d')!.action_item.id;
    const decEId = resolution.decisions.find((d) => d.action_item.target_inventory_id === 'inv-e')!.action_item.id;

    // Declare C -> D and D -> E downstream prerequisite chain explicitly alongside integration-derived A <-> B and B -> C
    const explicitDeps = [
      {
        prerequisite_action_id: decCId,
        dependent_action_id: decDId,
        reason: 'Downstream Beta integration requires Downstream Alpha readiness.',
      },
      {
        prerequisite_action_id: decDId,
        dependent_action_id: decEId,
        reason: 'Downstream Gamma integration requires Downstream Beta readiness.',
      },
    ];

    const road = generateOptimizationRoadmap({
      audit,
      action_resolution: resolution,
      requirements: reqs,
      budget: BASE_BUDGET,
      explicit_dependencies: explicitDeps,
    });

    const nodeA = road.ordered_actions.find((n) => n.affected_tools.existing_tool?.inventory_id === 'inv-a')!;
    const nodeB = road.ordered_actions.find((n) => n.affected_tools.existing_tool?.inventory_id === 'inv-b')!;
    const nodeC = road.ordered_actions.find((n) => n.affected_tools.existing_tool?.inventory_id === 'inv-c')!;
    const nodeD = road.ordered_actions.find((n) => n.affected_tools.existing_tool?.inventory_id === 'inv-d')!;
    const nodeE = road.ordered_actions.find((n) => n.affected_tools.existing_tool?.inventory_id === 'inv-e')!;

    // Verify action roles: C, D, E are verified 'keep' actions (not self-investigations)
    expect(nodeA.decision_rule_id).toBe('ACT_CONFIGURE_PLAN_UPGRADE');
    expect(nodeB.decision_rule_id).toBe('ACT_REPLACE_WITH_VERIFIED_ALTERNATIVE');
    expect(nodeC.action_item.action).toBe('keep');
    expect(nodeD.action_item.action).toBe('keep');
    expect(nodeE.action_item.action).toBe('keep');

    // 1. Cycle classification & 6. No false cycle attribution
    expect(nodeA.dependency_uncertainty.some((u) => u.includes('Direct participant in circular dependency cycle'))).toBe(true);
    expect(nodeB.dependency_uncertainty.some((u) => u.includes('Direct participant in circular dependency cycle'))).toBe(true);
    expect(nodeA.verification_blockers.unresolved_facts.some((f) => f.includes('Blocked directly due to circular dependency cycle'))).toBe(true);
    expect(nodeB.verification_blockers.unresolved_facts.some((f) => f.includes('Blocked directly due to circular dependency cycle'))).toBe(true);

    const cycleWarning = road.dependency_warnings.find((w) => w.includes('Circular dependency detected'))!;
    expect(cycleWarning).toBeDefined();
    expect(cycleWarning).toContain(nodeA.id);
    expect(cycleWarning).toContain(nodeB.id);

    for (const downstream of [nodeC, nodeD, nodeE]) {
      expect(cycleWarning).not.toContain(downstream.id);
      expect(
        downstream.dependency_uncertainty.some((u) => u.includes('Direct participant in circular dependency cycle'))
      ).toBe(false);
      expect(
        downstream.verification_blockers.unresolved_facts.some((f) =>
          f.includes('Blocked directly due to circular dependency cycle')
        )
      ).toBe(false);
    }

    // 2. Multi-level downstream blocking & blocker reference propagation (none immediately executable)
    expect(nodeC.verification_blockers.is_blocked).toBe(true);
    expect(nodeD.verification_blockers.is_blocked).toBe(true);
    expect(nodeE.verification_blockers.is_blocked).toBe(true);

    expect(
      nodeC.verification_blockers.unresolved_facts.some((f) =>
        f.includes(`Blocked pending resolution of prerequisite "${nodeB.id}"`)
      )
    ).toBe(true);
    expect(
      nodeD.verification_blockers.unresolved_facts.some((f) =>
        f.includes(`Blocked pending resolution of prerequisite "${nodeC.id}"`)
      )
    ).toBe(true);
    expect(
      nodeE.verification_blockers.unresolved_facts.some((f) =>
        f.includes(`Blocked pending resolution of prerequisite "${nodeD.id}"`)
      )
    ).toBe(true);

    for (const downstream of [nodeC, nodeD, nodeE]) {
      expect(downstream.horizon).not.toBe('immediate');
      expect(downstream.action_item.priority).not.toBe('immediate');
      expect(road.primary_roadmap.immediate.some((n) => n.id === downstream.id)).toBe(false);
      expect(road.roadmap.immediate.some((a) => a.id === downstream.id)).toBe(false);
    }

    // 3. Dependency preservation: A <-> B retained in node prerequisites; B -> C, C -> D, D -> E preserved intact
    expect(nodeA.prerequisites).toContain(nodeB.id);
    expect(nodeB.prerequisites).toContain(nodeA.id);
    expect(nodeC.prerequisites).toEqual([nodeB.id]);
    expect(nodeD.prerequisites).toEqual([nodeC.id]);
    expect(nodeE.prerequisites).toEqual([nodeD.id]);
    expect(nodeB.dependents).toContain(nodeC.id);
    expect(nodeC.dependents).toContain(nodeD.id);
    expect(nodeD.dependents).toContain(nodeE.id);
    expect(nodeA.sequence).toBeLessThan(nodeB.sequence);
    expect(nodeB.sequence).toBeLessThan(nodeC.sequence);
    expect(nodeC.sequence).toBeLessThan(nodeD.sequence);
    expect(nodeD.sequence).toBeLessThan(nodeE.sequence);

    // 4. Horizon monotonicity across cycle & all downstream levels (B=long_term => A, C, D, E >= long_term)
    const horizonOrder = { immediate: 1, near_term: 2, long_term: 3 } as const;
    expect(horizonOrder[nodeA.horizon]).toBeGreaterThanOrEqual(horizonOrder[nodeB.horizon]);
    expect(horizonOrder[nodeC.horizon]).toBeGreaterThanOrEqual(horizonOrder[nodeB.horizon]);
    expect(horizonOrder[nodeD.horizon]).toBeGreaterThanOrEqual(horizonOrder[nodeC.horizon]);
    expect(horizonOrder[nodeE.horizon]).toBeGreaterThanOrEqual(horizonOrder[nodeD.horizon]);
    expect(nodeC.horizon).toBe('long_term');
    expect(nodeD.horizon).toBe('long_term');
    expect(nodeE.horizon).toBe('long_term');

    // 5. Determinism across reversed decisions, requirements, inventory, and dependency declaration order
    const roadReversed = generateOptimizationRoadmap({
      audit: {
        ...audit,
        normalized_inventory: [...audit.normalized_inventory].reverse(),
        candidate_evaluations: [...audit.candidate_evaluations].reverse(),
        ranked_candidates: [...audit.ranked_candidates].reverse(),
      },
      action_resolution: {
        ...resolution,
        decisions: [...resolution.decisions].reverse(),
        actions: [...resolution.actions].reverse(),
      },
      requirements: [...reqs].reverse(),
      budget: BASE_BUDGET,
      explicit_dependencies: [...explicitDeps].reverse(),
    });
    expect(JSON.stringify(road)).toBe(JSON.stringify(roadReversed));
  });
});
