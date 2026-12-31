import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  claimedCapabilityIds,
  productSupports,
  catalogueEvidence,
  evaluateProductCapabilitySupport,
  getCapabilityEvidenceStatus,
} from '../capability-evidence-provider';
import { generateRequirementPresets } from '../requirement-presets';
import * as catalogue from '@/lib/data/catalogue';
import { getPublishedProducts, getPublishedCapabilityEvidenceBySlug } from '@/lib/data/catalogue';
import { runStackAuditWorkflow } from '../orchestrator';
import { POST } from '@/app/api/stack-builder/audit/route';
import type { PublicProduct, PublicPricingPlan } from '@/types/catalogue';
import type { ProductCapabilityEvidence } from '../capability-evidence';

afterEach(() => {
  vi.restoreAllMocks();
});

const published = getPublishedProducts().map((p) => p.slug);
const motions = ['founder_led', 'inbound', 'outbound', 'product_led', 'account_based', 'partner_led', 'hybrid'] as const;

describe('sourced capability claims on the published catalogue', () => {
  it('only holds claims for published products', () => {
    for (const slug of catalogueEvidence().keys()) expect(published).toContain(slug);
  });

  it('preserves vendor_claimed status and never promotes vendor claims to independently_verified', () => {
    for (const e of catalogueEvidence().values()) {
      for (const claim of e.claims) {
        expect(claim.verification_status).not.toBe('independently_verified');
      }
    }
  });

  it('separates capability matching from evidence sufficiency', () => {
    const row = { capability: 'anything at all', capability_id: 'crm.pipeline' };
    // Default requireVerified=true must reject vendor_claimed CRM claims
    expect(productSupports('zoho-crm', row.capability, [row])).toBe(false);
    // Explicit potential-match mode allows vendor_claimed while preserving evidenceStatus
    const evalPotential = evaluateProductCapabilitySupport('zoho-crm', row.capability, [row], {
      requireVerified: false,
    });
    expect(evalPotential.matchesCapability).toBe(true);
    expect(evalPotential.isPotentialMatch).toBe(true);
    expect(evalPotential.isVerified).toBe(false);
    expect(evalPotential.evidenceStatus).toBe('vendor_claimed');

    // Free-text without capability_id never matches
    const free = { capability: 'Omnichannel lead and deal management', capability_id: null };
    expect(productSupports('zoho-crm', free.capability, [free], { requireVerified: false })).toBe(false);
  });

  it('keeps unknown, unverified, and explicitly_absent distinct', () => {
    vi.spyOn(catalogue, 'getPublishedCapabilityEvidenceBySlug').mockReturnValue({
      product_slug: 'test-crm',
      claims: [
        {
          capability_id: 'crm.pipeline',
          source_reference: 'https://example.com/crm',
          verification_status: 'unverified',
          last_verified_date: '2026-12-31',
        },
        {
          capability_id: 'crm.deal_management',
          source_reference: 'https://example.com/crm',
          verification_status: 'vendor_claimed',
          last_verified_date: '2026-12-31',
        },
        {
          capability_id: 'crm.contact_management',
          source_reference: 'https://example.com/crm',
          verification_status: 'independently_verified',
          last_verified_date: '2026-12-31',
        },
      ],
      explicitly_absent: ['sales.outbound'],
    } satisfies ProductCapabilityEvidence);

    expect(getCapabilityEvidenceStatus('test-crm', 'crm.contact_management')).toBe('independently_verified');
    expect(getCapabilityEvidenceStatus('test-crm', 'crm.deal_management')).toBe('vendor_claimed');
    expect(getCapabilityEvidenceStatus('test-crm', 'crm.pipeline')).toBe('unverified');
    expect(getCapabilityEvidenceStatus('test-crm', 'sales.outbound')).toBe('explicitly_absent');
    expect(getCapabilityEvidenceStatus('test-crm', 'analytics.attribution')).toBe('unknown');

    expect(
      productSupports('test-crm', 'contact', [{ capability: 'contact', capability_id: 'crm.contact_management' }])
    ).toBe(true);
    expect(
      productSupports('test-crm', 'deal', [{ capability: 'deal', capability_id: 'crm.deal_management' }])
    ).toBe(false);
    expect(
      productSupports('test-crm', 'pipe', [{ capability: 'pipe', capability_id: 'crm.pipeline' }], {
        requireVerified: false,
      })
    ).toBe(false);
    expect(
      productSupports('test-crm', 'out', [{ capability: 'out', capability_id: 'sales.outbound' }], {
        requireVerified: false,
      })
    ).toBe(false);
  });

  it.each(motions)('gives every %s preset an ID, and the CRM preset a candidate', (gtm_motion) => {
    const { presets } = generateRequirementPresets({ gtm_motion, company_stage: 'seed', gtm_team_size: 8 });
    for (const p of presets) expect(p.requirement.capability_id).toBeTruthy();
    const crm = presets.find((p) => p.requirement.category === 'CRM and Revenue Operations');
    expect(crm).toBeDefined();
    expect(published.some((s) => claimedCapabilityIds(s).includes(crm!.requirement.capability_id!))).toBe(true);
  });
});

describe('verified-evidence threshold regression for replacement and consolidation', () => {
  it('prevents vendor_claimed evidence from satisfying replacement (verified-evidence rule)', () => {
    const existingProd: PublicProduct = {
      slug: 'expensive-crm',
      name: 'Expensive CRM',
      category: 'CRM and Revenue Operations',
      description: 'Existing CRM',
      primary_use_cases: ['Pipeline'],
      target_customer_segments: ['Seed'],
    };
    const vendorClaimedAlt: PublicProduct = {
      slug: 'vendor-only-crm',
      name: 'Vendor Only CRM',
      category: 'CRM and Revenue Operations',
      description: 'Vendor-claimed CRM',
      primary_use_cases: ['Pipeline'],
      target_customer_segments: ['Seed'],
    };
    const plans: PublicPricingPlan[] = [
      {
        product_slug: 'expensive-crm',
        plan_name: 'Pro',
        billing_interval: 'Monthly',
        billing_basis: 'Per User',
        currency: 'USD',
        listed_price: 200,
        annual_commitment: false,
      },
      {
        product_slug: 'vendor-only-crm',
        plan_name: 'Starter',
        billing_interval: 'Monthly',
        billing_basis: 'Per User',
        currency: 'USD',
        listed_price: 10,
        annual_commitment: false,
      },
    ];

    vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([existingProd, vendorClaimedAlt]);
    vi.spyOn(catalogue, 'getPublishedPricingPlans').mockImplementation((slug) =>
      plans.filter((p) => p.product_slug === slug)
    );
    vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue([]);
    vi.spyOn(catalogue, 'getPublishedIndiaSuitability').mockReturnValue({
      product_slug: 'vendor-only-crm',
      inr_billing_status: 'confirmed',
      gst_invoice_status: 'confirmed',
    });

    const evidenceList: ProductCapabilityEvidence[] = [
      {
        product_slug: 'expensive-crm',
        claims: [
          {
            capability_id: 'crm.pipeline',
            source_reference: 'https://example.com/indep',
            verification_status: 'independently_verified',
            last_verified_date: '2026-12-31',
          },
        ],
        explicitly_absent: [],
      },
      {
        product_slug: 'vendor-only-crm',
        claims: [
          {
            capability_id: 'crm.pipeline',
            source_reference: 'https://example.com/vendor',
            verification_status: 'vendor_claimed',
            last_verified_date: '2026-12-31',
          },
        ],
        explicitly_absent: [],
      },
    ];
    vi.spyOn(catalogue, 'getPublishedCapabilityEvidence').mockReturnValue(evidenceList);
    vi.spyOn(catalogue, 'getPublishedCapabilityEvidenceBySlug').mockImplementation(
      (slug) => evidenceList.find((e) => e.product_slug === slug) ?? null
    );

    const audit = runStackAuditWorkflow({
      business_context: {
        business_model: 'b2b_saas',
        industry: 'Software',
        company_stage: 'seed',
        employee_range: '11_50',
        gtm_team_size: 10,
        primary_geography: 'global_us_eu',
        gtm_motion: 'outbound',
      },
      existing_stack: [
        {
          id: 'inv-1',
          product_name: 'Expensive CRM',
          product_slug: 'expensive-crm',
          category: 'CRM and Revenue Operations',
          current_plan: 'Pro',
          recurring_cost: 2000,
          currency: 'USD',
          source: 'published_catalogue',
          status: 'essential',
        },
      ],
      requirements: [
        {
          id: 'req-crm',
          capability: 'Pipeline tracking',
          capability_id: 'crm.pipeline',
          category: 'CRM and Revenue Operations',
          priority: 'mandatory',
          source: 'context_derived',
        },
      ],
      budget: {
        max_recurring_budget: 200,
        currency: 'USD',
        tax_inclusive: true,
        billing_preference: 'monthly',
        max_acceptable_commitment: 'annual',
        budget_flexibility: 'strict',
      },
    });

    expect(audit.ok).toBe(true);
    if (!audit.ok) throw new Error('Expected audit to succeed');
    const replaceActions = audit.result.audit_result.actions.filter((a) => a.action === 'replace');
    expect(replaceActions).toHaveLength(0);
  });
});

it('carries the capability ID from a browser request through to a CRM recommendation', async () => {
  const request = {
    business_context: {
      business_model: 'b2b_saas',
      industry: 'Software',
      company_stage: 'seed',
      employee_range: '11_50',
      gtm_team_size: 8,
      primary_geography: 'india_domestic',
      gtm_motion: 'founder_led',
      average_deal_size: null,
      sales_cycle: null,
    },
    existing_stack: [],
    requirements: [
      {
        id: 'preset-crm-revenue-ops',
        capability: 'Pipeline and deal tracking',
        capability_id: 'crm.pipeline',
        category: 'CRM and Revenue Operations',
        priority: 'important',
        source: 'context_derived',
        required_integration: null,
        additional_context: null,
      },
      {
        id: 'preset-workflow-automation',
        capability: 'Workflow automation and cross-tool routing',
        capability_id: 'automation.workflow_execution',
        category: 'Workflow Automation',
        priority: 'optional',
        source: 'context_derived',
        required_integration: null,
        additional_context: null,
      },
    ],
    budget: {
      max_recurring_budget: 100000,
      currency: 'INR',
      tax_inclusive: false,
      billing_preference: 'flexible',
      max_acceptable_commitment: 'annual',
      budget_flexibility: 'strict',
    },
  };
  const res = await POST(
    new Request('http://localhost/api/stack-builder/audit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    })
  );
  expect(res.status).toBe(200);
  const body = await res.json();

  // 1. The CRM requirement retains crm.pipeline
  const crmReq = body.audit_result.capability_coverage.find(
    (c: { requirement_id: string }) => c.requirement_id === 'preset-crm-revenue-ops'
  );
  expect(crmReq).toBeDefined();
  expect(crmReq.capability_id).toBe('crm.pipeline');

  // 2. The correct add action is produced for the CRM gap
  const crmAction = body.action_resolution.decisions
    .map((d: { action_item: { id: string; action: string; affected_capabilities?: string[]; recommended_product_slug?: string; rationale: string; risks_and_dependencies: string[] }; decision_rule_id: string }) => d)
    .find(
      (d: { action_item: { action: string; affected_capabilities?: string[] } }) =>
        d.action_item.action === 'add' && d.action_item.affected_capabilities?.includes('Pipeline and deal tracking')
    );
  expect(crmAction).toBeDefined();
  expect(crmAction.decision_rule_id).toBe('ACT_ADD_FOR_SUBSTANTIATED_GAP');
  expect(crmAction.action_item.recommended_product_slug).toBeTruthy();

  // 3. The actual recommended product has a sourced crm.pipeline claim
  const recEvidence = getPublishedCapabilityEvidenceBySlug(crmAction.action_item.recommended_product_slug);
  const pipelineClaim = recEvidence?.claims.find((c) => c.capability_id === 'crm.pipeline');
  expect(pipelineClaim).toBeDefined();
  expect(pipelineClaim?.source_reference).toBeTruthy();

  // 4. The evidence status is correctly preserved as vendor_claimed
  expect(pipelineClaim?.verification_status).toBe('vendor_claimed');

  // 5. The recommendation does not falsely claim independent verification or substantiated gaps
  expect(crmAction.action_item.rationale.toLowerCase()).not.toContain('independently verified');
  expect(crmAction.action_item.rationale.toLowerCase()).not.toContain('substantiated capability gap');
  expect(crmAction.action_item.risks_and_dependencies).toContain(
    'Capability fit rests on vendor claims, not independent verification.'
  );

  const crmRoadmapNode = body.roadmap.ordered_actions.find(
    (n: { action_item: { id: string } }) => n.action_item.id === crmAction.action_item.id
  );
  expect(crmRoadmapNode).toBeDefined();
  expect(crmRoadmapNode.expected_outcome.toLowerCase()).not.toContain('substantiated capability gap');
  expect(crmRoadmapNode.explanation.action_rationale.toLowerCase()).not.toContain(
    'substantiated capability gap'
  );
});
