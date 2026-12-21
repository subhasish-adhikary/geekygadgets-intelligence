import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import * as catalogue from '@/lib/data/catalogue';
import * as deterministicAudit from '../deterministic-audit-engine';
import * as actionResolution from '../action-resolution';
import * as roadmapGenerator from '../roadmap-generator';
import {
  DEFAULT_DETERMINISTIC_AUDIT_ID,
  DEFAULT_DETERMINISTIC_TIMESTAMP,
  ORCHESTRATOR_VERSION,
  runStackAuditWorkflow,
} from '../orchestrator';
import { StackAuditResultSchema } from '../schemas';
import { StackOptimizationRoadmapResultSchema } from '../roadmap-generator';
import type { PublicIntegration, PublicPricingPlan, PublicProduct } from '@/types/catalogue';

const BASE_CONTEXT = {
  business_model: 'b2b_saas' as const,
  industry: 'Fintech',
  company_stage: 'seed' as const,
  employee_range: '11_50' as const,
  gtm_team_size: 8,
  primary_geography: 'hybrid_india_global' as const,
  gtm_motion: 'outbound' as const,
  average_deal_size: '5k_25k' as const,
  sales_cycle: '1_to_3_months' as const,
};

const BASE_BUDGET = {
  max_recurring_budget: 500,
  currency: 'USD',
  tax_inclusive: false,
  billing_preference: 'monthly' as const,
  max_acceptable_commitment: 'annual' as const,
  budget_flexibility: 'strict' as const,
};

function makeValidRequest() {
  return {
    business_context: { ...BASE_CONTEXT },
    existing_stack: [
      {
        id: 'inv-1',
        source: 'user_reported' as const,
        product_slug: null,
        product_name: 'Legacy CRM Sheet',
        category: 'CRM and Revenue Operations' as const,
        current_plan: 'Custom',
        seat_count: 8,
        recurring_cost: 100,
        currency: 'USD',
        billing_interval: 'month' as const,
        billing_basis: 'account' as const,
        primary_usage: 'Deal tracking',
        user_reported_capabilities: ['Pipeline and deal tracking'],
        user_reported_integrations: [],
        status: 'essential' as const,
      },
    ],
    requirements: [
      {
        id: 'req-1',
        capability: 'Pipeline and deal tracking',
        category: 'CRM and Revenue Operations' as const,
        priority: 'important' as const,
        source: 'context_derived' as const,
        required_integration: null,
        additional_context: 'Needs stage progression reports',
        required_directionality: 'bidirectional' as const,
        required_trigger_model: 'event_driven' as const,
      },
    ],
    budget: { ...BASE_BUDGET },
  };
}

describe('Phase 4.5 WP1B: Stateless Stack Builder Orchestration Adapter', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('validates a legitimate request and runs cleanly on an empty public catalogue baseline', () => {
    vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([]);
    const outcome = runStackAuditWorkflow(makeValidRequest());
    expect(outcome.ok).toBe(true);
    if (!outcome.ok) return;

    const { result } = outcome;
    expect(StackAuditResultSchema.safeParse(result.audit_result).success).toBe(true);
    expect(StackOptimizationRoadmapResultSchema.safeParse(result.roadmap).success).toBe(true);

    // Phase 4.1 inventory summary omits Phase 4.2 duplicates_detected
    expect('duplicates_detected' in result.audit_result.inventory_summary).toBe(false);
    expect(result.audit.candidate_evaluations).toEqual([]);
    expect(result.audit_result.constraint_results).toEqual([]);
    expect(result.audit_result.actions).toEqual(result.action_resolution.actions);
    expect(result.audit_result.cost_summary).toEqual(result.roadmap.cost_summary);
    expect(result.audit_result.alternatives).toEqual(result.roadmap.alternative_actions);
    expect(result.audit_result.roadmap).toEqual(result.roadmap.roadmap);

    expect(result.execution_metadata.orchestrator_version).toBe(ORCHESTRATOR_VERSION);
    expect(result.execution_metadata.audit_id).toBe(DEFAULT_DETERMINISTIC_AUDIT_ID);
    expect(result.execution_metadata.executed_at).toBe(DEFAULT_DETERMINISTIC_TIMESTAMP);
  });

  it('rejects invalid requests with structured VALIDATION_ERROR issues', () => {
    const outcome = runStackAuditWorkflow({
      business_context: { ...BASE_CONTEXT, gtm_team_size: 0 },
      existing_stack: [],
      requirements: [{ id: '', capability: '', priority: 'invalid', source: 'user_defined' }],
      budget: { ...BASE_BUDGET, max_recurring_budget: -10 },
    });

    expect(outcome.ok).toBe(false);
    if (outcome.ok) return;
    expect(outcome.error.code).toBe('VALIDATION_ERROR');
    expect(outcome.error.issues && outcome.error.issues.length).toBeGreaterThanOrEqual(3);
  });

  it('rejects all caller-injected candidate, evidence, pricing, or integration overrides', () => {
    const forbiddenFields: Array<[string, unknown]> = [
      ['candidateSlugs', ['synth-crm']],
      ['candidatePool', [{ product_slug: 'synth-crm' }]],
      ['candidateScoringPool', []],
      ['verifiedEvidenceBySlug', {}],
      ['inventory_pricing_by_id', {}],
      ['integration_compatibility_by_inventory_id', {}],
      ['base_requirements', []],
    ];

    for (const [key, value] of forbiddenFields) {
      const req = { ...makeValidRequest(), [key]: value };
      const outcome = runStackAuditWorkflow(req);
      expect(outcome.ok, `Expected ${key} to be rejected`).toBe(false);
      if (outcome.ok) continue;
      expect(outcome.error.code).toBe('VALIDATION_ERROR');
      expect(outcome.error.issues?.some((i) => i.message.includes(key))).toBe(true);
    }
  });

  it('invokes runDeterministicAudit -> resolveStackActions -> generateOptimizationRoadmap in exact order with proper requirement representations', () => {
    const callOrder: string[] = [];

    const realRunAudit = deterministicAudit.runDeterministicAudit;
    const realResolve = actionResolution.resolveStackActions;
    const realRoadmap = roadmapGenerator.generateOptimizationRoadmap;

    vi.spyOn(deterministicAudit, 'runDeterministicAudit').mockImplementation((input, options) => {
      callOrder.push('runDeterministicAudit');
      const req0 = input.requirements[0] as unknown as Record<string, unknown>;
      expect(req0.notes).toBe('Needs stage progression reports');
      expect('additional_context' in req0).toBe(false);
      expect('required_directionality' in req0).toBe(false);
      expect('required_trigger_model' in req0).toBe(false);
      expect(options).toEqual({ auditId: DEFAULT_DETERMINISTIC_AUDIT_ID });
      return realRunAudit(input, options);
    });

    vi.spyOn(actionResolution, 'resolveStackActions').mockImplementation((input) => {
      callOrder.push('resolveStackActions');
      expect(input.requirements[0]?.notes).toBe('Needs stage progression reports');
      expect(input.requirements[0]?.required_directionality).toBe('bidirectional');
      expect(input.requirements[0]?.required_trigger_model).toBe('event_driven');
      return realResolve(input);
    });

    vi.spyOn(roadmapGenerator, 'generateOptimizationRoadmap').mockImplementation((input) => {
      callOrder.push('generateOptimizationRoadmap');
      expect(input.requirements[0]?.required_directionality).toBe('bidirectional');
      expect(input.requirements[0]?.required_trigger_model).toBe('event_driven');
      return realRoadmap(input);
    });

    const outcome = runStackAuditWorkflow(makeValidRequest());
    expect(outcome.ok).toBe(true);
    expect(callOrder).toEqual([
      'runDeterministicAudit',
      'resolveStackActions',
      'generateOptimizationRoadmap',
    ]);
  });

  it('flattens candidate hard_constraints into legacy audit_result.constraint_results when catalogue contains cleared products', () => {
    const synthProducts: PublicProduct[] = [
      {
        name: 'Synth CRM Beta',
        slug: 'synth-crm-beta',
        category: 'CRM and Revenue Operations',
        description: 'Synthetic CRM Beta',
        primary_use_cases: ['Pipeline and deal tracking'],
        target_customer_segments: ['Startups'],
      },
      {
        name: 'Synth CRM Alpha',
        slug: 'synth-crm-alpha',
        category: 'CRM and Revenue Operations',
        description: 'Synthetic CRM Alpha',
        primary_use_cases: ['Pipeline and deal tracking'],
        target_customer_segments: ['Startups'],
      },
    ];
    const synthPlans: PublicPricingPlan[] = [
      {
        product_slug: 'synth-crm-alpha',
        plan_name: 'Starter',
        listed_price: 25,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'seat',
        minimum_seats: 1,
        annual_commitment: false,
      },
      {
        product_slug: 'synth-crm-beta',
        plan_name: 'Starter',
        listed_price: 30,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'seat',
        minimum_seats: 1,
        annual_commitment: false,
      },
    ];
    const synthIntegrations: PublicIntegration[] = [];

    vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue(synthProducts);
    vi.spyOn(catalogue, 'getPublishedPricingPlans').mockImplementation((slug?: string) =>
      slug ? synthPlans.filter((p) => p.product_slug === slug) : synthPlans
    );
    vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue(synthIntegrations);
    vi.spyOn(catalogue, 'getPublishedIndiaSuitability').mockReturnValue(null);

    const outcome = runStackAuditWorkflow({
      ...makeValidRequest(),
      quantity_context_by_slug: {
        'Synth-CRM-Alpha': { confirmed_seats: 8 },
        'synth-crm-beta': { confirmed_seats: 8 },
      },
    });

    expect(outcome.ok).toBe(true);
    if (!outcome.ok) return;

    const { result } = outcome;
    expect(result.audit.candidate_evaluations).toHaveLength(2);
    const expectedCount = result.audit.candidate_evaluations.reduce(
      (sum, c) => sum + c.hard_constraints.results.length,
      0
    );
    expect(result.audit_result.constraint_results).toHaveLength(expectedCount);
    expect(result.audit_result.constraint_results.length).toBeGreaterThan(0);
    expect(StackAuditResultSchema.safeParse(result.audit_result).success).toBe(true);
  });

  it('normalizes quantity_context_by_slug keys case-insensitively and never infers seats from gtm_team_size', () => {
    const spy = vi.spyOn(actionResolution, 'resolveStackActions');
    const req = {
      ...makeValidRequest(),
      business_context: { ...BASE_CONTEXT, gtm_team_size: 42 },
      quantity_context_by_slug: {
        '  HubSpot-CRM  ': { confirmed_seats: 12 },
      },
    };

    const outcome = runStackAuditWorkflow(req);
    expect(outcome.ok).toBe(true);
    expect(spy).toHaveBeenCalledTimes(1);
    const passedMap = spy.mock.calls[0]?.[0].quantity_context_by_slug;
    expect(passedMap?.get('hubspot-crm')).toEqual({ confirmed_seats: 12 });
    // Different product with unprovided quantity must remain unpopulated (never inferred as 42)
    expect(passedMap?.get('unlisted-tool')).toBeUndefined();
  });

  it('rejects case-insensitive duplicate keys in quantity_context_by_slug with VALIDATION_ERROR', () => {
    const outcome = runStackAuditWorkflow({
      ...makeValidRequest(),
      quantity_context_by_slug: {
        hubspot: { confirmed_seats: 5 },
        HubSpot: { confirmed_seats: 10 },
      },
    });

    expect(outcome.ok).toBe(false);
    if (outcome.ok) return;
    expect(outcome.error.code).toBe('VALIDATION_ERROR');
    expect(outcome.error.issues?.[0]?.path).toContain('quantity_context_by_slug');
    expect(outcome.error.issues?.[0]?.message).toContain('Duplicate normalized product slug');
  });

  it('produces byte-identical deterministic outputs across repeated calls and isolates executed_at metadata', () => {
    const run1 = runStackAuditWorkflow({
      ...makeValidRequest(),
      executed_at: '2026-11-26T10:00:00.000Z',
    });
    const run2 = runStackAuditWorkflow({
      ...makeValidRequest(),
      executed_at: '2026-11-26T22:00:00.000Z',
    });

    expect(run1.ok).toBe(true);
    expect(run2.ok).toBe(true);
    if (!run1.ok || !run2.ok) return;

    // Engine outputs must remain identical regardless of executed_at timestamp
    expect(run1.result.audit).toEqual(run2.result.audit);
    expect(run1.result.action_resolution).toEqual(run2.result.action_resolution);
    expect(run1.result.roadmap).toEqual(run2.result.roadmap);

    // Metadata captures executed_at cleanly
    expect(run1.result.execution_metadata.executed_at).toBe('2026-11-26T10:00:00.000Z');
    expect(run2.result.execution_metadata.executed_at).toBe('2026-11-26T22:00:00.000Z');
    expect(run1.result.audit_result.created_at).toBe('2026-11-26T10:00:00.000Z');
    expect(run2.result.audit_result.created_at).toBe('2026-11-26T22:00:00.000Z');
  });

  it('returns explicit INVARIANT_ERROR when projection cannot validate against Phase 4.1 schema', () => {
    const realRunAudit = deterministicAudit.runDeterministicAudit;
    vi.spyOn(deterministicAudit, 'runDeterministicAudit').mockImplementation((input, options) => {
      const res = realRunAudit(input, options);
      // Corrupt inventory summary invariant intentionally
      return {
        ...res,
        inventory_summary: {
          ...res.inventory_summary,
          total_tools: 999,
        },
      };
    });

    const outcome = runStackAuditWorkflow(makeValidRequest());
    expect(outcome.ok).toBe(false);
    if (outcome.ok) return;
    expect(outcome.error.code).toBe('INVARIANT_ERROR');
  });

  it('sanitizes unexpected runtime errors into INTERNAL_ERROR without leaking filesystem paths', () => {
    vi.spyOn(deterministicAudit, 'runDeterministicAudit').mockImplementation(() => {
      throw new Error('Failed reading C:\\Users\\secret\\data\\research\\file.json\n  at stackLine');
    });

    const outcome = runStackAuditWorkflow(makeValidRequest());
    expect(outcome.ok).toBe(false);
    if (outcome.ok) return;
    expect(outcome.error.code).toBe('INTERNAL_ERROR');
    expect(outcome.error.message).not.toContain('C:\\Users');
    expect(outcome.error.message).not.toContain('stackLine');
  });
});
