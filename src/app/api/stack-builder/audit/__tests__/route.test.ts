/**
 * @vitest-environment node
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as catalogue from '@/lib/data/catalogue';
import * as deterministicAudit from '@/lib/stack-builder/deterministic-audit-engine';
import * as orchestrator from '@/lib/stack-builder/orchestrator';
import type {
  PublicIndiaSuitability,
  PublicIntegration,
  PublicPricingPlan,
  PublicProduct,
} from '@/types/catalogue';
import {
  ClientSafeAuditErrorResponseSchema,
  ClientSafeAuditSuccessResponseSchema,
} from '@/lib/stack-builder/audit-response';
import { POST, runtime } from '../route';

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

function makeValidPayload() {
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
      {
        id: 'req-2',
        capability: 'Automated outbound email sequencing',
        category: 'Sales Engagement and Outbound' as const,
        priority: 'mandatory' as const,
        source: 'user_defined' as const,
        required_integration: {
          target_tool_name: 'Legacy CRM Sheet',
          acceptable_mechanisms: ['native', 'public_api'],
        },
        additional_context: 'Must sync reply events',
      },
    ],
    budget: { ...BASE_BUDGET },
  };
}

function makeJsonPostRequest(body: unknown): Request {
  return new Request('http://localhost/api/stack-builder/audit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

function collectAllObjectKeys(value: unknown, keys = new Set<string>()): Set<string> {
  if (Array.isArray(value)) {
    for (const item of value) {
      collectAllObjectKeys(item, keys);
    }
    return keys;
  }
  if (value !== null && typeof value === 'object') {
    for (const [key, nested] of Object.entries(value)) {
      keys.add(key);
      collectAllObjectKeys(nested, keys);
    }
  }
  return keys;
}

describe('Phase 4.5 WP2A: POST /api/stack-builder/audit Route Handler', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('uses explicit nodejs server runtime and handles a valid request through runStackAuditWorkflow', async () => {
    expect(runtime).toBe('nodejs');

    const workflowSpy = vi.spyOn(orchestrator, 'runStackAuditWorkflow');
    const auditSpy = vi.spyOn(deterministicAudit, 'runDeterministicAudit');

    const response = await POST(makeJsonPostRequest(makeValidPayload()));
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('no-store');

    expect(workflowSpy).toHaveBeenCalledTimes(1);
    expect(auditSpy).toHaveBeenCalledTimes(1);
    // Verify client additional_context mapped into engine notes at server boundary
    const passedAuditInput = auditSpy.mock.calls[0]?.[0];
    expect(passedAuditInput?.requirements[0]?.notes).toBe('Needs stage progression reports');

    const body = await response.json();
    const parsed = ClientSafeAuditSuccessResponseSchema.safeParse(body);
    expect(parsed.success).toBe(true);
    if (!parsed.success) return;

    expect(parsed.data.ok).toBe(true);
    expect(parsed.data.execution_metadata.orchestrator_version).toBe(
      orchestrator.ORCHESTRATOR_VERSION
    );
    expect(parsed.data.execution_metadata.audit_id).toBe(
      orchestrator.DEFAULT_DETERMINISTIC_AUDIT_ID
    );
  });

  it('rejects invalid request schema payloads without inferring missing business context', async () => {
    const workflowSpy = vi.spyOn(orchestrator, 'runStackAuditWorkflow');

    const response = await POST(
      makeJsonPostRequest({
        business_context: {
          business_model: 'b2b_saas',
          industry: '',
          company_stage: 'seed',
          gtm_team_size: 0,
        },
        existing_stack: [],
        requirements: [{ id: '', capability: '', priority: 'invalid', source: 'user_defined' }],
        budget: { ...BASE_BUDGET, max_recurring_budget: -1 },
      })
    );

    expect(response.status).toBe(400);
    expect(workflowSpy).not.toHaveBeenCalled();

    const body = await response.json();
    const parsed = ClientSafeAuditErrorResponseSchema.safeParse(body);
    expect(parsed.success).toBe(true);
    if (!parsed.success) return;

    expect(parsed.data.error.code).toBe('VALIDATION_ERROR');
    expect(parsed.data.error.issues?.length).toBeGreaterThanOrEqual(3);
  });

  it('rejects unknown top-level and nested request fields', async () => {
    const workflowSpy = vi.spyOn(orchestrator, 'runStackAuditWorkflow');

    const topUnknown = await POST(
      makeJsonPostRequest({
        ...makeValidPayload(),
        unexpected_top_field: true,
      })
    );
    expect(topUnknown.status).toBe(400);
    const topBody = await topUnknown.json();
    expect(topBody.ok).toBe(false);
    expect(topBody.error.code).toBe('VALIDATION_ERROR');

    const nestedPayload = makeValidPayload();
    const reqWithUnknown = {
      ...nestedPayload,
      requirements: [
        {
          ...nestedPayload.requirements[0],
          extra_requirement_flag: 'forbidden',
        },
      ],
    };
    const nestedUnknown = await POST(makeJsonPostRequest(reqWithUnknown));
    expect(nestedUnknown.status).toBe(400);
    const nestedBody = await nestedUnknown.json();
    expect(nestedBody.ok).toBe(false);
    expect(nestedBody.error.code).toBe('VALIDATION_ERROR');
    expect(workflowSpy).not.toHaveBeenCalled();
  });

  it('rejects caller-supplied candidate pool, scoring pool, and verified evidence overrides', async () => {
    const workflowSpy = vi.spyOn(orchestrator, 'runStackAuditWorkflow');
    const overrideFields: Array<[string, unknown]> = [
      ['candidateSlugs', ['synth-crm']],
      ['candidatePool', [{ product_slug: 'synth-crm' }]],
      ['candidateScoringPool', []],
      ['verifiedEvidenceBySlug', {}],
    ];

    for (const [key, value] of overrideFields) {
      const response = await POST(
        makeJsonPostRequest({
          ...makeValidPayload(),
          [key]: value,
        })
      );
      expect(response.status, `Expected HTTP 400 for ${key}`).toBe(400);
      const body = await response.json();
      expect(body.ok).toBe(false);
      expect(body.error.code).toBe('VALIDATION_ERROR');
      expect(
        body.error.issues?.some((issue: { message: string }) => issue.message.includes(key))
      ).toBe(true);
    }

    expect(workflowSpy).not.toHaveBeenCalled();
  });

  it('rejects caller-supplied pricing and integration compatibility overrides', async () => {
    const workflowSpy = vi.spyOn(orchestrator, 'runStackAuditWorkflow');
    const overrideFields: Array<[string, unknown]> = [
      ['inventory_pricing_by_id', { 'inv-1': { amount: 1 } }],
      ['integration_compatibility_by_inventory_id', { 'inv-1': [] }],
    ];

    for (const [key, value] of overrideFields) {
      const response = await POST(
        makeJsonPostRequest({
          ...makeValidPayload(),
          [key]: value,
        })
      );
      expect(response.status, `Expected HTTP 400 for ${key}`).toBe(400);
      const body = await response.json();
      expect(body.ok).toBe(false);
      expect(body.error.code).toBe('VALIDATION_ERROR');
      expect(
        body.error.issues?.some((issue: { message: string }) => issue.message.includes(key))
      ).toBe(true);
    }

    expect(workflowSpy).not.toHaveBeenCalled();
  });

  it('rejects malformed, empty, and non-object JSON request bodies safely with HTTP 400', async () => {
    const invalidBodies = ['{"business_context":', '', '   ', '[]', '"hello"', 'null', '42'];

    for (const raw of invalidBodies) {
      const response = await POST(makeJsonPostRequest(raw));
      expect(response.status).toBe(400);
      const body = await response.json();
      const parsed = ClientSafeAuditErrorResponseSchema.safeParse(body);
      expect(parsed.success).toBe(true);
      if (!parsed.success) continue;
      expect(parsed.data.error.code).toBe('VALIDATION_ERROR');
      expect(parsed.data.error.message).not.toContain('SyntaxError');
    }
  });

  it('maps orchestration VALIDATION_ERROR to HTTP 400 (real duplicate slug key and mocked boundary)', async () => {
    // 1. Real orchestrator validation error (case-insensitive duplicate quantity slug passes Zod)
    const realDupResponse = await POST(
      makeJsonPostRequest({
        ...makeValidPayload(),
        quantity_context_by_slug: {
          hubspot: { confirmed_seats: 5 },
          HubSpot: { confirmed_seats: 8 },
        },
      })
    );
    expect(realDupResponse.status).toBe(400);
    const realDupBody = await realDupResponse.json();
    expect(realDupBody.ok).toBe(false);
    expect(realDupBody.error.code).toBe('VALIDATION_ERROR');
    expect(realDupBody.error.issues?.[0]?.path).toContain('quantity_context_by_slug');

    // 2. Mocked orchestrator VALIDATION_ERROR boundary
    vi.spyOn(orchestrator, 'runStackAuditWorkflow').mockReturnValue({
      ok: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Invalid workflow quantity rule.',
        issues: [{ path: 'fx_rates', message: 'Missing FX rate entry.' }],
      },
    });
    const mockedResponse = await POST(makeJsonPostRequest(makeValidPayload()));
    expect(mockedResponse.status).toBe(400);
    const mockedBody = await mockedResponse.json();
    expect(mockedBody.error.code).toBe('VALIDATION_ERROR');
    expect(mockedBody.error.issues).toEqual([
      { path: 'fx_rates', message: 'Missing FX rate entry.' },
    ]);

    // 3. Empty / leading-newline error messages fall back safely to HTTP 400 (never throw ZodError min(1))
    vi.spyOn(orchestrator, 'runStackAuditWorkflow').mockReturnValueOnce({
      ok: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: '\n   ',
        issues: [{ path: 'business_context.industry', message: '   ' }],
      },
    });
    const emptyMsgResponse = await POST(makeJsonPostRequest(makeValidPayload()));
    expect(emptyMsgResponse.status).toBe(400);
    const emptyMsgBody = await emptyMsgResponse.json();
    expect(emptyMsgBody.error.code).toBe('VALIDATION_ERROR');
    expect(emptyMsgBody.error.message).toBe('Validation failed.');
    expect(emptyMsgBody.error.issues).toEqual([
      { path: 'business_context.industry', message: 'Validation failed.' },
    ]);
  });

  it('maps orchestration INVARIANT_ERROR to HTTP 500 without exposing internal schema details', async () => {
    vi.spyOn(orchestrator, 'runStackAuditWorkflow').mockReturnValue({
      ok: false,
      error: {
        code: 'INVARIANT_ERROR',
        message: 'Internal detail at C:\\Users\\admin\\secret\\roadmap-generator.ts',
        issues: [{ path: 'roadmap.ordered_actions.0.evidence_references', message: 'secret detail' }],
      },
    });

    const response = await POST(makeJsonPostRequest(makeValidPayload()));
    expect(response.status).toBe(500);

    const body = await response.json();
    const parsed = ClientSafeAuditErrorResponseSchema.safeParse(body);
    expect(parsed.success).toBe(true);
    if (!parsed.success) return;

    expect(parsed.data.error.code).toBe('INVARIANT_ERROR');
    expect(parsed.data.error.issues).toBeUndefined();
    const serialized = JSON.stringify(parsed.data);
    expect(serialized).not.toContain('C:\\Users');
    expect(serialized).not.toContain('roadmap-generator');
    expect(serialized).not.toContain('secret detail');
  });

  it('maps orchestration INTERNAL_ERROR and unexpected exceptions to generic HTTP 500 with zero sensitive leaks', async () => {
    vi.spyOn(orchestrator, 'runStackAuditWorkflow').mockReturnValueOnce({
      ok: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'ENOENT reading /Users/private/data/research/batch-1/vendors.json at line 99',
      },
    });

    const internalResp = await POST(makeJsonPostRequest(makeValidPayload()));
    expect(internalResp.status).toBe(500);
    const internalBody = await internalResp.json();
    const parsedInternal = ClientSafeAuditErrorResponseSchema.safeParse(internalBody);
    expect(parsedInternal.success).toBe(true);
    if (parsedInternal.success) {
      expect(parsedInternal.data.error.code).toBe('INTERNAL_ERROR');
      expect(parsedInternal.data.error.issues).toBeUndefined();
      const raw = JSON.stringify(parsedInternal.data);
      expect(raw).not.toContain('ENOENT');
      expect(raw).not.toContain('/Users/private');
      expect(raw).not.toContain('vendors.json');
      expect(raw).not.toContain('line 99');
    }

    vi.spyOn(orchestrator, 'runStackAuditWorkflow').mockImplementationOnce(() => {
      throw new Error('EACCES C:\\Users\\dev\\secret-key.json\n  at internalFn (route.ts:42)');
    });

    const thrownResp = await POST(makeJsonPostRequest(makeValidPayload()));
    expect(thrownResp.status).toBe(500);
    const thrownBody = await thrownResp.json();
    const rawThrown = JSON.stringify(thrownBody);
    expect(thrownBody.error.code).toBe('INTERNAL_ERROR');
    expect(rawThrown).not.toContain('EACCES');
    expect(rawThrown).not.toContain('C:\\Users');
    expect(rawThrown).not.toContain('secret-key');
    expect(rawThrown).not.toContain('internalFn');
  });

  it('strips server-only notes and evidence_references while preserving rich roadmap and action resolution across populated catalogue fixtures', async () => {
    const synthProducts: PublicProduct[] = [
      {
        name: 'SynthCRM Pro',
        slug: 'synth-crm-pro',
        category: 'CRM and Revenue Operations',
        description: 'Synthetic CRM product',
        primary_use_cases: ['Pipeline and deal tracking'],
        target_customer_segments: ['Startups'],
      },
      {
        name: 'SynthReach Outbound',
        slug: 'synth-reach-outbound',
        category: 'Sales Engagement and Outbound',
        description: 'Synthetic Outbound product',
        primary_use_cases: ['Automated outbound email sequencing'],
        target_customer_segments: ['Startups'],
      },
    ];
    const synthPlans: PublicPricingPlan[] = [
      {
        product_slug: 'synth-crm-pro',
        plan_name: 'Growth',
        listed_price: 25,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'seat',
        minimum_seats: 1,
        annual_commitment: false,
      },
      {
        product_slug: 'synth-reach-outbound',
        plan_name: 'Starter',
        listed_price: 49,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'account',
        minimum_seats: 1,
        annual_commitment: false,
      },
    ];
    const synthIntegrations: PublicIntegration[] = [
      {
        product_slug: 'synth-reach-outbound',
        target_name: 'Legacy CRM Sheet',
        target_product_name: 'Legacy CRM Sheet',
        integration_type: 'native',
        data_flow_direction: 'bidirectional',
        trigger_model: 'real_time',
        verification_status: 'verified',
      },
    ];
    const synthIndia: PublicIndiaSuitability = {
      product_slug: 'synth-reach-outbound',
      inr_billing_status: 'confirmed',
      gst_invoice_status: 'confirmed',
    };

    vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue(synthProducts);
    vi.spyOn(catalogue, 'getPublishedPricingPlans').mockImplementation((slug?: string) =>
      slug ? synthPlans.filter((p) => p.product_slug === slug) : synthPlans
    );
    vi.spyOn(catalogue, 'getPublishedIntegrations').mockImplementation((slug?: string) =>
      slug ? synthIntegrations.filter((i) => i.product_slug === slug) : synthIntegrations
    );
    vi.spyOn(catalogue, 'getPublishedIndiaSuitability').mockImplementation((slug: string) =>
      slug === 'synth-reach-outbound' ? synthIndia : null
    );

    const payload = {
      ...makeValidPayload(),
      quantity_context_by_slug: {
        'synth-crm-pro': { confirmed_seats: 8 },
      },
    };

    const response = await POST(makeJsonPostRequest(payload));
    expect(response.status).toBe(200);
    const body = await response.json();

    const parsed = ClientSafeAuditSuccessResponseSchema.safeParse(body);
    expect(parsed.success).toBe(true);
    if (!parsed.success) return;

    // 1. Recursive check: zero `notes` or `evidence_references` keys anywhere in serialized payload
    const allKeys = collectAllObjectKeys(body);
    expect(allKeys.has('notes')).toBe(false);
    expect(allKeys.has('evidence_references')).toBe(false);
    expect(allKeys.has('confidence')).toBe(false);
    expect(allKeys.has('evidence_excerpt')).toBe(false);
    expect(allKeys.has('candidate_id')).toBe(false);

    // 2. Meaningful engine outputs preserved
    expect(parsed.data.audit_details.candidate_evaluations).toHaveLength(2);
    expect(parsed.data.audit_result.constraint_results.length).toBeGreaterThan(0);
    expect(parsed.data.action_resolution.total_decisions).toBeGreaterThan(0);
    expect(parsed.data.action_resolution.decisions.length).toBeGreaterThan(0);
    expect(parsed.data.roadmap.ordered_actions.length).toBeGreaterThan(0);
    expect(parsed.data.roadmap.ordered_actions[0]?.explanation.action_rationale.length).toBeGreaterThan(0);
    expect(parsed.data.roadmap.assumptions.length).toBeGreaterThan(0);
    expect(parsed.data.roadmap.cost_summary.tax_qualification.length).toBeGreaterThan(0);
    expect(parsed.data.roadmap.unresolved_questions.length).toBeGreaterThan(0);
  });

  it('handles an empty public catalogue without fabricated recommendations or leaked server keys', async () => {
    vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([]);
    const response = await POST(makeJsonPostRequest(makeValidPayload()));
    expect(response.status).toBe(200);

    const body = await response.json();
    const parsed = ClientSafeAuditSuccessResponseSchema.safeParse(body);
    expect(parsed.success).toBe(true);
    if (!parsed.success) return;

    const allKeys = collectAllObjectKeys(body);
    expect(allKeys.has('notes')).toBe(false);
    expect(allKeys.has('evidence_references')).toBe(false);

    // Zero published candidates -> zero fabricated product recommendations or replacements
    expect(parsed.data.audit_details.candidate_evaluations).toEqual([]);
    expect(parsed.data.audit_details.ranked_candidates).toEqual([]);
    expect(parsed.data.audit_result.constraint_results).toEqual([]);
    const fabricatedToolAddsOrReplaces = parsed.data.action_resolution.actions.filter(
      (a) => (a.action === 'add' || a.action === 'replace') && Boolean(a.recommended_product_slug)
    );
    expect(fabricatedToolAddsOrReplaces).toEqual([]);

    // Preserves investigation actions, cost summary, assumptions, and evidence limitations
    expect(parsed.data.action_resolution.actions.length).toBeGreaterThan(0);
    expect(parsed.data.audit_result.evidence_limitations.length).toBeGreaterThan(0);
    expect(parsed.data.roadmap.ordered_actions.length).toBeGreaterThan(0);
    expect(parsed.data.roadmap.unresolved_questions.length).toBeGreaterThan(0);
  });
});
