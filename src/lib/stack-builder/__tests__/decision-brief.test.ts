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
    expect(brief.evidenceAndConfidence.evidenceDistinctionNote).toContain(
      'Vendor-claimed capabilities never satisfy independently verified'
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
});
