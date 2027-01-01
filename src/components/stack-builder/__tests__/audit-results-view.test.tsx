import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import * as catalogue from '@/lib/data/catalogue';
import type { PublicPricingPlan, PublicProduct } from '@/types/catalogue';
import { runStackAuditWorkflow } from '@/lib/stack-builder/orchestrator';
import { projectClientSafeAuditResponse } from '@/lib/stack-builder/audit-response';
import type { ClientSafeAuditSuccessResponse } from '@/lib/stack-builder/audit-response';
import { AuditResultsView } from '../audit-results-view';

function makeZeroClearanceResponse(): ClientSafeAuditSuccessResponse {
  vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([]);
  const outcome = runStackAuditWorkflow({
    business_context: {
      business_model: 'b2b_saas',
      industry: 'Fintech',
      company_stage: 'seed',
      employee_range: '11_50',
      gtm_team_size: 8,
      primary_geography: 'india_domestic',
      gtm_motion: 'outbound',
    },
    existing_stack: [
      {
        id: 'inv-1',
        source: 'user_reported',
        product_slug: null,
        product_name: 'Spreadsheets CRM',
        category: 'CRM and Revenue Operations',
        recurring_cost: null,
        currency: null,
        user_reported_capabilities: ['Pipeline tracking'],
        user_reported_integrations: [],
        status: 'essential',
      },
    ],
    requirements: [
      {
        id: 'req-1',
        capability: 'Pipeline tracking',
        category: 'CRM and Revenue Operations',
        priority: 'important',
        source: 'context_derived',
        required_integration: null,
        additional_context: 'Needs stage conversion tracking',
      },
    ],
    budget: {
      max_recurring_budget: 50000,
      currency: 'INR',
      tax_inclusive: false,
      billing_preference: 'monthly',
      max_acceptable_commitment: 'monthly',
      budget_flexibility: 'strict',
    },
  });

  if (!outcome.ok) {
    throw new Error(`Expected workflow ok: ${outcome.error.message}`);
  }
  const projected = projectClientSafeAuditResponse(outcome.result);
  if (!projected.ok) {
    throw new Error('Expected valid projected response');
  }
  return projected.data;
}

describe('Phase 4.5 WP2B Unit 4: AuditResultsView Component', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders empty zero-clearance results honestly without fabricated candidates or internal notes', () => {
    const result = makeZeroClearanceResponse();
    const { container } = render(<AuditResultsView result={result} />);

    expect(screen.getByText(/Zero cleared catalogue candidates/i)).toBeDefined();
    expect(screen.getAllByText('Not quantified').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Action Resolution & Dependency-Ordered Roadmap/i)).toBeDefined();
    expect(screen.getByText(/Evidence Limitations & Unresolved Verification Questions/i)).toBeDefined();

    // Verify expanding roadmap rationale works via keyboard/click button
    const rationaleBtns = screen.getAllByRole('button', {
      name: /Rationale & assumptions/i,
    });
    fireEvent.click(rationaleBtns[0]!);
    expect(screen.getByText(/Problem Addressed & Audit Summary/i)).toBeDefined();

    // Ensure no internal evidence references or field names leak into visible text
    expect(container.textContent).not.toContain('evidence_references');
  });

  it('formats comparable monthly cost difference consistently with /mo suffix', () => {
    const formattedComparable = makeZeroClearanceResponse();
    formattedComparable.roadmap.cost_summary.potential_recurring_difference = {
      amount: -1250.5,
      currency: 'USD',
      comparable: true,
      explanation: 'Projected monthly reduction.',
    };
    render(<AuditResultsView result={formattedComparable} />);
    expect(screen.getByText('USD -1,250.5/mo')).toBeDefined();
  });

  it('displays stale warning banner when inputs changed after last audit run', () => {
    const result = makeZeroClearanceResponse();
    render(<AuditResultsView result={result} isStale />);

    expect(
      screen.getByText(/Your inputs changed after this audit ran/i)
    ).toBeDefined();
  });

  it('renders populated synthetic catalogue suitability table, hard constraints, and alternatives without leaking server fields', () => {
    const synthProducts: PublicProduct[] = [
      {
        name: 'SynthCRM Pro',
        slug: 'synth-crm-pro',
        category: 'CRM and Revenue Operations',
        description: 'Synthetic CRM product',
        primary_use_cases: ['Pipeline tracking'],
        target_customer_segments: ['Startups'],
      },
    ];
    const synthPlans: PublicPricingPlan[] = [
      {
        product_slug: 'synth-crm-pro',
        plan_name: 'Starter',
        listed_price: 29,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'seat',
        minimum_seats: 1,
        annual_commitment: false,
      },
    ];

    vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue(synthProducts);
    vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue(synthPlans);
    vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue([]);
    vi.spyOn(catalogue, 'getPublishedIndiaSuitability').mockReturnValue(null);

    const outcome = runStackAuditWorkflow({
      business_context: {
        business_model: 'b2b_saas',
        industry: 'Fintech',
        company_stage: 'seed',
        employee_range: '11_50',
        gtm_team_size: 8,
        primary_geography: 'hybrid_india_global',
        gtm_motion: 'outbound',
      },
      existing_stack: [],
      requirements: [
        {
          id: 'req-1',
          capability: 'Pipeline tracking',
          category: 'CRM and Revenue Operations',
          priority: 'mandatory',
          source: 'user_defined',
          required_integration: null,
          additional_context: 'Needs stage tracking',
        },
      ],
      budget: {
        max_recurring_budget: 500,
        currency: 'USD',
        tax_inclusive: false,
        billing_preference: 'monthly',
        max_acceptable_commitment: 'annual',
        budget_flexibility: 'strict',
      },
      quantity_context_by_slug: {
        'synth-crm-pro': { confirmed_seats: 8 },
      },
    });

    expect(outcome.ok).toBe(true);
    if (!outcome.ok) return;
    const projected = projectClientSafeAuditResponse(outcome.result);
    expect(projected.ok).toBe(true);
    if (!projected.ok) return;

    const { container, unmount } = render(<AuditResultsView result={projected.data} />);
    expect(
      screen.getByText(/Catalogue Candidate Constraints & Suitability/i)
    ).toBeDefined();
    expect(screen.getAllByText(/synth-crm-pro/i).length).toBeGreaterThanOrEqual(1);
    expect(container.textContent).not.toContain('evidence_references');
    unmount();

    // Flat monthly pricing over budget + mandatory annual commitment triggers hard-constraint `fail` outcome
    vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue([
      {
        product_slug: 'synth-crm-pro',
        plan_name: 'Enterprise Flat',
        listed_price: 200,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'flat',
        minimum_seats: 1,
        annual_commitment: true,
      },
    ]);
    const failOutcome = runStackAuditWorkflow({
      business_context: {
        business_model: 'b2b_saas',
        industry: 'Fintech',
        company_stage: 'seed',
        employee_range: '11_50',
        gtm_team_size: 8,
        primary_geography: 'hybrid_india_global',
        gtm_motion: 'outbound',
      },
      existing_stack: [],
      requirements: [
        {
          id: 'req-1',
          capability: 'Pipeline tracking',
          category: 'CRM and Revenue Operations',
          priority: 'mandatory',
          source: 'user_defined',
          required_integration: null,
          additional_context: 'Needs stage tracking',
        },
      ],
      budget: {
        max_recurring_budget: 50,
        currency: 'USD',
        tax_inclusive: false,
        billing_preference: 'monthly',
        max_acceptable_commitment: 'monthly',
        budget_flexibility: 'strict',
      },
    });
    expect(failOutcome.ok).toBe(true);
    if (!failOutcome.ok) return;
    const failProjected = projectClientSafeAuditResponse(failOutcome.result);
    expect(failProjected.ok).toBe(true);
    if (!failProjected.ok) return;

    render(<AuditResultsView result={failProjected.data} />);
    expect(screen.getAllByText('fail').length).toBeGreaterThanOrEqual(1);
  });

  it('counts unverified requirements accurately in coverage summary so header matches cards', () => {
    const response = makeZeroClearanceResponse();
    response.audit_result.gaps = [];
    response.audit_result.capability_coverage = [
      {
        requirement_id: 'r1',
        capability: 'CRM pipeline',
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
        status: 'unverified',
        covering_inventory_ids: [],
      },
      {
        requirement_id: 'r2',
        capability: 'Outbound sequencing',
        category: 'Sales Engagement and Outbound',
        priority: 'important',
        status: 'unverified',
        covering_inventory_ids: [],
      },
      {
        requirement_id: 'r3',
        capability: 'Analytics tracking',
        category: 'Analytics and Attribution',
        priority: 'optional',
        status: 'not_covered',
        covering_inventory_ids: [],
      },
      {
        requirement_id: 'r4',
        capability: 'Workflow sync',
        category: 'Workflow Automation',
        priority: 'important',
        status: 'covered',
        covering_inventory_ids: ['inv-1'],
      },
    ];

    render(<AuditResultsView result={response} />);
    expect(
      screen.getByText(
        'Coverage across submitted requirements (4 total, 3 flagged: 1 gap, 2 unverified, 0 unknown).'
      )
    ).toBeDefined();
  });

  it('counts unknown coverage items in flagged summary and renders canonical capability_id when present', () => {
    const response = makeZeroClearanceResponse();
    response.audit_result.capability_coverage = [
      {
        requirement_id: 'r1',
        capability: 'CRM pipeline',
        capability_id: 'crm.pipeline',
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
        status: 'unknown',
        covering_inventory_ids: [],
      },
      {
        requirement_id: 'r2',
        capability: 'Outbound sequencing',
        capability_id: 'sales.email_sequencing',
        category: 'Sales Engagement and Outbound',
        priority: 'important',
        status: 'unknown',
        covering_inventory_ids: [],
      },
    ];

    render(<AuditResultsView result={response} />);
    expect(
      screen.getByText(
        'Coverage across submitted requirements (2 total, 2 flagged: 0 gaps, 0 unverified, 2 unknown).'
      )
    ).toBeDefined();
    expect(screen.getByText(/crm\.pipeline/)).toBeDefined();
    expect(screen.getByText(/sales\.email_sequencing/)).toBeDefined();
  });

  it('makes the candidate suitability table scroll container keyboard-focusable', () => {
    const response = makeZeroClearanceResponse();
    response.audit_details.candidate_evaluations = [
      {
        candidate_product_slug: 'freshsales',
        product_name: 'Freshsales',
        hard_constraints: {
          results: [],
          overall_outcome: 'requires_verification',
          has_failure: false,
          has_unverified: true,
        },
      },
    ];
    response.audit_details.ranked_candidates = [
      {
        candidate_product_slug: 'freshsales',
        scoring_config_version: '0.1.0-phase4.3',
        functional_fit_score: 72,
        integration_fit_score: null,
        budget_fit_score: 80,
        stage_fit_score: null,
        india_fit_score: null,
        weighted_total: 72,
        evidence_completeness: [],
        sufficient_evidence_areas: 2,
        evidence_coverage_label: '2 of 5 dimensions scored',
        status: 'requires_verification',
        actual_normalized_weights: {
          functional_fit: 0.3,
          integration_compatibility: 0.25,
          budget_fit: 0.2,
          company_stage_fit: 0.15,
          india_market_suitability: 0.1,
        },
        scoring_denominator_weight: 0.5,
        scored_dimensions_count: 2,
        total_dimensions_count: 5,
      },
    ];

    render(<AuditResultsView result={response} />);
    const region = screen.getByRole('region', {
      name: /Catalogue candidate suitability scores/i,
    });
    expect(region.getAttribute('tabindex')).toBe('0');
  });
});
