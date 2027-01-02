import { describe, it, expect, vi, afterEach } from 'vitest';
import * as catalogue from '@/lib/data/catalogue';
import { runStackAuditWorkflow } from '@/lib/stack-builder/orchestrator';
import { projectClientSafeAuditResponse } from '@/lib/stack-builder/audit-response';
import type { ClientSafeAuditSuccessResponse } from '@/lib/stack-builder/audit-response';
import {
  buildDecisionBrief,
  formatDecisionBriefMarkdown,
} from '@/lib/stack-builder/decision-brief';

function makeBaseAuditResponse(): ClientSafeAuditSuccessResponse {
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
        capability_id: 'crm.pipeline',
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
        source: 'context_derived',
        required_integration: null,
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

describe('Stack Builder Decision Brief', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('handles missing pricing, unknown coverage, and incomplete audit data honestly', () => {
    const response = makeBaseAuditResponse();
    const brief = buildDecisionBrief(response, '2027-01-01T10:00:00.000Z');
    const md = formatDecisionBriefMarkdown(brief);

    expect(brief.generatedAt).toBe('2027-01-01T10:00:00.000Z');
    expect(brief.engineVersion).toBe(response.execution_metadata.engine_version);
    expect(brief.commercialAssumptions.currentSpend.monthlyLabel).toBe('Not quantified');
    expect(brief.commercialAssumptions.currentSpend.annualLabel).toBe('Not quantified');
    expect(brief.commercialAssumptions.currentSpend.unpricedToolCount).toBeGreaterThanOrEqual(1);
    expect(brief.evidenceAndConfidence.coverageCounts.unknown).toBe(1);
    expect(brief.evidenceAndConfidence.evidenceDistinctionNote).toMatch(
      /vendor-claimed capabilities never satisfy independently verified/i
    );
    expect(md).toContain('## 1. Executive Summary');
    expect(md).toContain('## 2. Recommendation Details');
    expect(md).toContain('## 3. Commercial Assumptions');
    expect(md).toContain('## 4. Evidence & Confidence');
    expect(md).toContain('## 5. Implementation Roadmap');
  });

  it('computes monthly and annualized totals when comparable spend is quantified', () => {
    const response = makeBaseAuditResponse();
    response.roadmap.cost_summary.current_recurring_spend = {
      amount: 100,
      currency: 'USD',
      is_complete: true,
      unpriced_tool_count: 0,
      mixed_currencies: ['USD'],
    };
    response.roadmap.cost_summary.proposed_recurring_spend = {
      amount: 150,
      currency: 'USD',
      is_complete: true,
      unpriced_tool_count: 0,
      mixed_currencies: ['USD'],
    };
    response.roadmap.cost_summary.potential_recurring_difference = {
      amount: 50,
      currency: 'USD',
      comparable: true,
      explanation: 'Projected monthly increase of USD 50.',
    };

    const brief = buildDecisionBrief(response, '2027-01-01T10:00:00.000Z');
    expect(brief.commercialAssumptions.currentSpend.monthlyLabel).toBe('USD 100/mo');
    expect(brief.commercialAssumptions.currentSpend.annualLabel).toContain('USD 1,200/yr');
    expect(brief.commercialAssumptions.proposedSpend.monthlyLabel).toBe('USD 150/mo');
    expect(brief.commercialAssumptions.proposedSpend.annualLabel).toContain('USD 1,800/yr');
    expect(brief.commercialAssumptions.monthlyDifference.monthlyLabel).toBe('USD 50/mo');
    expect(brief.commercialAssumptions.monthlyDifference.annualLabel).toContain('USD 600/yr');
  });

  it('includes all recommendation action types (add, keep, replace, consolidate, investigate) and preserves vendor-claimed warnings', () => {
    const response = makeBaseAuditResponse();
    const baseNode = response.roadmap.ordered_actions[0]!;
    const makeNode = (
      action: 'add' | 'keep' | 'replace' | 'consolidate' | 'investigate',
      seq: number,
      extraRisks: string[] = []
    ) => ({
      ...baseNode,
      id: `node-${action}-${seq}`,
      sequence: seq,
      action_item: {
        ...baseNode.action_item,
        id: `act-${action}-${seq}`,
        action,
        recommended_product_slug: action === 'add' ? 'freshsales' : null,
        recommended_plan_name: action === 'add' ? 'Growth (Monthly)' : null,
        risks_and_dependencies: extraRisks,
      },
      expected_outcome: `Action ${action} outcome`,
    });

    response.roadmap.ordered_actions = [
      makeNode('add', 1, ['Capability fit rests on vendor claims, not independent verification.']),
      makeNode('keep', 2),
      makeNode('replace', 3),
      makeNode('consolidate', 4),
      makeNode('investigate', 5),
    ];

    const brief = buildDecisionBrief(response);
    const md = formatDecisionBriefMarkdown(brief);

    expect(brief.recommendations.map((r) => r.action)).toEqual([
      'add',
      'keep',
      'replace',
      'consolidate',
      'investigate',
    ]);
    expect(md).toContain('[ADD]');
    expect(md).toContain('[KEEP]');
    expect(md).toContain('[REPLACE]');
    expect(md).toContain('[CONSOLIDATE]');
    expect(md).toContain('[INVESTIGATE]');
    expect(md).toContain('Capability fit rests on vendor claims, not independent verification.');
  });

  it('never leaks sensitive internal fields into the brief object or Markdown output', () => {
    const response = makeBaseAuditResponse();
    const brief = buildDecisionBrief(response);
    const serialized = JSON.stringify(brief);
    const md = formatDecisionBriefMarkdown(brief);

    for (const forbidden of ['evidence_references', 'raw_source', 'internal_rationale']) {
      expect(serialized).not.toContain(forbidden);
      expect(md).not.toContain(forbidden);
    }
    expect(Object.prototype.hasOwnProperty.call(brief, 'notes')).toBe(false);
  });

  it('renders requirements summary and ranked candidate summaries in Markdown output', () => {
    const response = makeBaseAuditResponse();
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
        weighted_total: 75,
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

    const brief = buildDecisionBrief(response);
    const md = formatDecisionBriefMarkdown(brief);

    expect(md).toContain('### Requirements Summary');
    expect(md).toContain(
      '**Pipeline tracking** (crm.pipeline) — Category: CRM and Revenue Operations | Priority: mandatory | Coverage: unknown'
    );
    expect(md).toContain('### Ranked Candidate Summaries');
    expect(md).toContain(
      '**Freshsales (freshsales)** — Status: requires_verification | Score: 75/100 | Evidence: 2 of 5 dimensions scored'
    );
    expect(brief.evidenceAndConfidence.evidenceDistinctionNote).toContain(
      'does not by itself establish independent verification'
    );
  });

  it('distinguishes all annual commitment states accurately without claiming none without supporting data', () => {
    const confirmed = makeBaseAuditResponse();
    confirmed.roadmap.cost_summary.annual_commitment_exposure = {
      has_annual_commitment: true,
      unspecified_commitments: false,
    };
    expect(buildDecisionBrief(confirmed).commercialAssumptions.annualCommitmentStatus).toBe(
      'Confirmed annual commitment detected'
    );

    const confirmedPlusUnspecified = makeBaseAuditResponse();
    confirmedPlusUnspecified.roadmap.cost_summary.annual_commitment_exposure = {
      has_annual_commitment: true,
      unspecified_commitments: true,
    };
    expect(
      buildDecisionBrief(confirmedPlusUnspecified).commercialAssumptions.annualCommitmentStatus
    ).toBe('Confirmed annual commitment detected; additional item(s) have unspecified commitment terms');

    const unspecified = makeBaseAuditResponse();
    unspecified.roadmap.cost_summary.annual_commitment_exposure = {
      has_annual_commitment: false,
      unspecified_commitments: true,
    };
    expect(buildDecisionBrief(unspecified).commercialAssumptions.annualCommitmentStatus).toBe(
      'Commitment terms unspecified on one or more items'
    );

    const quantifiedNone = makeBaseAuditResponse();
    quantifiedNone.roadmap.cost_summary.annual_commitment_exposure = {
      has_annual_commitment: false,
      unspecified_commitments: false,
    };
    quantifiedNone.roadmap.cost_summary.current_recurring_spend.amount = 100;
    expect(buildDecisionBrief(quantifiedNone).commercialAssumptions.annualCommitmentStatus).toBe(
      'No annual commitment detected among quantified items'
    );

    const unquantified = makeBaseAuditResponse();
    unquantified.audit_result.inventory_summary.total_tools = 0;
    unquantified.roadmap.cost_summary.current_recurring_spend.amount = null;
    unquantified.roadmap.cost_summary.proposed_recurring_spend.amount = null;
    unquantified.roadmap.cost_summary.annual_commitment_exposure = {
      has_annual_commitment: false,
      unspecified_commitments: false,
    };
    expect(buildDecisionBrief(unquantified).commercialAssumptions.annualCommitmentStatus).toBe(
      'Commitment terms not evaluated (no priced tools or plans quantified)'
    );
  });

  it('surfaces comparable monthly and annualized costImpact and alternative costDelta without fabricating uncomparable deltas', () => {
    const response = makeBaseAuditResponse();
    const baseNode = response.roadmap.ordered_actions[0]!;
    baseNode.action_item.estimated_cost_impact = {
      monthly_delta: 25,
      currency: 'USD',
      comparable: true,
      unpriced_items: false,
    };

    response.roadmap.alternatives = [
      {
        id: 'alt-comparable',
        replaces_or_modifies_action_id: baseNode.action_item.id,
        alternative_kind: 'candidate_product',
        viability: 'viable_alternative',
        proposed_action: {
          ...baseNode.action_item,
          id: 'act-alt-1',
          recommended_product_slug: 'pipedrive',
          recommended_plan_name: 'Essential',
          estimated_cost_impact: {
            monthly_delta: 14,
            currency: 'USD',
            comparable: true,
            unpriced_items: false,
          },
        },
        cost_implication: 'Saves USD 11/mo compared to primary.',
        integration_implication: 'Native integration supported.',
        trade_offs: ['Lower suitability score'],
        preferable_when: ['Lower recurring cost is prioritized.'],
        evidence: ['catalogue:published:pipedrive'],
      },
      {
        id: 'alt-uncomparable',
        replaces_or_modifies_action_id: baseNode.action_item.id,
        alternative_kind: 'plan_tier',
        viability: 'requires_verification',
        proposed_action: {
          ...baseNode.action_item,
          id: 'act-alt-2',
          recommended_product_slug: 'hubspot-crm',
          recommended_plan_name: 'Enterprise',
          estimated_cost_impact: {
            monthly_delta: null,
            currency: 'USD',
            comparable: false,
            unpriced_items: true,
          },
        },
        cost_implication: 'Quote required.',
        integration_implication: 'Requires verification.',
        trade_offs: ['Pricing unverified'],
        preferable_when: ['Enterprise governance is required.'],
        evidence: ['catalogue:published:hubspot-crm'],
      },
    ];

    const brief = buildDecisionBrief(response);
    const md = formatDecisionBriefMarkdown(brief);

    expect(brief.recommendations[0]!.costImpact).toEqual({
      monthlyLabel: '+USD 25/mo',
      annualLabel: '+USD 300/yr (annualized)',
      comparable: true,
    });
    expect(brief.alternatives[0]!.costDelta).toEqual({
      monthlyLabel: '+USD 14/mo',
      annualLabel: '+USD 168/yr (annualized)',
      comparable: true,
    });
    expect(brief.alternatives[1]!.costDelta).toEqual({
      monthlyLabel: 'Not directly comparable',
      annualLabel: 'Not directly comparable',
      comparable: false,
    });

    expect(md).toContain('**Cost Impact:** +USD 25/mo / +USD 300/yr (annualized)');
    expect(md).toContain('Delta: +USD 14/mo / +USD 168/yr (annualized)');
    expect(md).toContain('Delta: Not directly comparable / Not directly comparable');
  });
});
