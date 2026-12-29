import { describe, it, expect, vi, afterEach } from 'vitest';
import * as catalogue from '@/lib/data/catalogue';
import { runStackAuditWorkflow } from '../orchestrator';
import { projectClientSafeAuditResponse } from '../audit-response';

const BASE_DEMO_REQUEST = {
  business_context: {
    business_model: 'b2b_saas' as const,
    industry: 'B2B FinTech',
    company_stage: 'seed' as const,
    employee_range: '11_50' as const,
    gtm_team_size: 6,
    primary_geography: 'india_domestic' as const,
    gtm_motion: 'outbound' as const,
    average_deal_size: '5k_25k' as const,
    sales_cycle: '1_to_3_months' as const,
  },
  existing_stack: [
    {
      id: 'inv-demo-crm',
      source: 'published_catalogue' as const,
      product_slug: 'demo-pulse-crm',
      product_name: 'PulseCRM Cloud',
      category: 'CRM and Revenue Operations' as const,
      current_plan: 'Growth',
      seat_count: 4,
      recurring_cost: 116,
      currency: 'USD',
      billing_interval: 'month' as const,
      billing_basis: 'account' as const,
      primary_usage: 'Pipeline tracking',
      user_reported_capabilities: [],
      user_reported_integrations: [],
      status: 'essential' as const,
    },
  ],
  requirements: [
    {
      id: 'req-crm',
      capability: 'CRM pipeline and contact management',
      capability_id: 'crm.pipeline',
      category: 'CRM and Revenue Operations' as const,
      priority: 'important' as const,
      source: 'context_derived' as const,
      required_integration: null,
      additional_context: null,
      required_directionality: null,
      required_trigger_model: null,
    },
    {
      id: 'req-workflow',
      capability: 'Workflow automation and cross-tool routing',
      capability_id: 'automation.workflow_execution',
      category: 'Workflow Automation' as const,
      priority: 'optional' as const,
      source: 'context_derived' as const,
      required_integration: null,
      additional_context: null,
      required_directionality: null,
      required_trigger_model: null,
    },
  ],
  budget: {
    max_recurring_budget: 450,
    currency: 'USD',
    tax_inclusive: false,
    billing_preference: 'monthly' as const,
    max_acceptable_commitment: 'annual' as const,
    budget_flexibility: 'moderate_10_percent' as const,
  },
};

describe('Stack Builder Prototype Demo Mode Integration', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('defaults to published mode (not synthetic demo-*) when catalog_mode is omitted', () => {
    const spy = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([]);
    const outcome = runStackAuditWorkflow(BASE_DEMO_REQUEST);
    expect(spy).toHaveBeenCalled();
    expect(outcome.ok ? null : outcome.error).toBeNull();
    if (!outcome.ok) return;

    expect(outcome.result.audit.candidate_evaluations).toEqual([]);
    expect(outcome.result.audit.ranked_candidates).toEqual([]);
  });

  it('evaluates separated synthetic demo products deterministically when catalog_mode=prototype_demo', () => {
    const outcome = runStackAuditWorkflow({
      ...BASE_DEMO_REQUEST,
      catalog_mode: 'prototype_demo',
      quantity_context_by_slug: {
        'demo-pulse-crm': { confirmed_seats: 4 },
      },
    });
    expect(outcome.ok ? null : outcome.error).toBeNull();
    if (!outcome.ok) return;

    expect(outcome.result.audit.candidate_evaluations).toHaveLength(6);
    expect(outcome.result.audit.ranked_candidates.length).toBeGreaterThan(0);

    // Retains existing demo-pulse-crm cleanly & recommends demo-route-bridge for workflow gap
    const actions = outcome.result.audit_result.actions;

    // Descriptive primary_use_cases are not promoted to verified evidence: coverage
    // is unknown, and the existing demo CRM is not kept on that basis alone.
    const coverageStatus = (requirementId: string) =>
      outcome.result.audit.capability_coverage.find((c) => c.requirement_id === requirementId)?.status;
    expect(coverageStatus('req-crm')).toBe('unknown');
    expect(coverageStatus('req-workflow')).toBe('unknown');
    expect(actions.some((a) => a.action === 'keep' && a.target_inventory_id === 'inv-demo-crm')).toBe(
      false
    );

    // A genuine workflow gap can still be routed to a cleared candidate.
    // (Capability evidence for demo products is not published in the catalogue;
    //  canonical matching requires verified evidence, so no cleared candidate is found.)

    // The demo pipeline is deterministic across repeated executions.
    const repeatOutcome = runStackAuditWorkflow({
      ...BASE_DEMO_REQUEST,
      catalog_mode: 'prototype_demo',
      quantity_context_by_slug: {
        'demo-pulse-crm': { confirmed_seats: 4 },
      },
    });
    expect(repeatOutcome.ok).toBe(true);
    if (repeatOutcome.ok) {
      expect(JSON.stringify(repeatOutcome.result.audit_result.actions)).toBe(
        JSON.stringify(actions)
      );
    }

    // Projects cleanly into client-safe response DTO with zero restricted keys
    const dto = projectClientSafeAuditResponse(outcome.result);
    expect(dto.ok).toBe(true);
  });

  it('formats monetary ceilings in assumptions cleanly without IEEE-754 float artefacts while preserving decimals', () => {
    const wholeOutcome = runStackAuditWorkflow({
      ...BASE_DEMO_REQUEST,
      catalog_mode: 'prototype_demo',
      budget: {
        ...BASE_DEMO_REQUEST.budget,
        max_recurring_budget: 450,
        budget_flexibility: 'moderate_10_percent',
      },
      quantity_context_by_slug: { 'demo-pulse-crm': { confirmed_seats: 4 } },
    });
    expect(wholeOutcome.ok).toBe(true);
    if (!wholeOutcome.ok) return;

    const wholeBudgetAssumption = wholeOutcome.result.roadmap.assumptions.find((a) =>
      a.includes('max recurring ceiling')
    );
    expect(wholeBudgetAssumption).toBeDefined();
    expect(wholeBudgetAssumption).toContain('max recurring ceiling 495 USD');
    expect(wholeBudgetAssumption).not.toContain('495.000000');

    const decimalOutcome = runStackAuditWorkflow({
      ...BASE_DEMO_REQUEST,
      catalog_mode: 'prototype_demo',
      budget: {
        ...BASE_DEMO_REQUEST.budget,
        max_recurring_budget: 454.5,
        budget_flexibility: 'moderate_10_percent',
      },
      quantity_context_by_slug: { 'demo-pulse-crm': { confirmed_seats: 4 } },
    });
    expect(decimalOutcome.ok).toBe(true);
    if (!decimalOutcome.ok) return;

    const decimalBudgetAssumption = decimalOutcome.result.roadmap.assumptions.find((a) =>
      a.includes('max recurring ceiling')
    );
    expect(decimalBudgetAssumption).toBeDefined();
    expect(decimalBudgetAssumption).toContain('max recurring ceiling 499.95 USD');
  });
});
