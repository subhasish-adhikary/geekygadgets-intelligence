import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import * as React from 'react';
import * as catalogue from '@/lib/data/catalogue';
import { runStackAuditWorkflow } from '@/lib/stack-builder/orchestrator';
import { projectClientSafeAuditResponse } from '@/lib/stack-builder/audit-response';
import type { ClientSafeAuditSuccessResponse } from '@/lib/stack-builder/audit-response';
import { AuditResultsView } from '../audit-results-view';

function makeResponse(): ClientSafeAuditSuccessResponse {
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
    existing_stack: [],
    requirements: [
      {
        id: 'req-1',
        capability: 'CRM pipeline',
        capability_id: 'crm.pipeline',
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
        source: 'context_derived',
        required_integration: null,
      },
    ],
    budget: {
      max_recurring_budget: 500,
      currency: 'USD',
      tax_inclusive: false,
      billing_preference: 'monthly',
      max_acceptable_commitment: 'monthly',
      budget_flexibility: 'strict',
    },
  });
  if (!outcome.ok) throw new Error(outcome.error.message);
  const projected = projectClientSafeAuditResponse(outcome.result);
  if (!projected.ok) throw new Error('Expected valid projected response');
  return projected.data;
}

describe('DecisionBriefView & Export Decision Brief UX', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('toggles DecisionBriefView from AuditResultsView, triggers window.print, and hides sensitive internal fields', () => {
    const result = makeResponse();
    const printSpy = vi.spyOn(window, 'print').mockImplementation(() => {});

    const { container } = render(<AuditResultsView result={result} />);

    expect(screen.queryByRole('article', { name: /GTM Stack Builder — Executive Decision Brief/i })).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Export Decision Brief/i }));

    const briefArticle = container.querySelector('[data-decision-brief="true"]') as HTMLElement;
    expect(briefArticle).not.toBeNull();

    const briefQueries = within(briefArticle);
    expect(briefQueries.getByText(/1\. Executive Summary/i)).toBeDefined();
    expect(briefQueries.getByText(/2\. Recommendation Details/i)).toBeDefined();
    expect(briefQueries.getByText(/3\. Commercial Assumptions/i)).toBeDefined();
    expect(briefQueries.getByText(/4\. Evidence & Confidence/i)).toBeDefined();
    expect(briefQueries.getByText(/5\. Implementation Roadmap/i)).toBeDefined();
    expect(briefQueries.getByText(/Client-side • Zero PII/i)).toBeDefined();

    // Print / Save as PDF triggers window.print()
    fireEvent.click(briefQueries.getByRole('button', { name: /Print \/ Save as PDF/i }));
    expect(printSpy).toHaveBeenCalledTimes(1);

    // Interactive audit panel is marked print:hidden while brief is open
    const interactivePanel = container.querySelector('[data-audit-interactive="true"]') as HTMLElement;
    expect(interactivePanel).not.toBeNull();
    expect(interactivePanel.className).toContain('print:hidden');

    // No sensitive internal fields
    expect(briefArticle.textContent).not.toContain('evidence_references');

    // Close brief
    fireEvent.click(briefQueries.getByRole('button', { name: /Close/i }));
    expect(container.querySelector('[data-decision-brief="true"]')).toBeNull();
  });

  it('renders requirements summary and ranked candidate summaries in the HTML brief', () => {
    const result = makeResponse();
    result.audit_details.candidate_evaluations = [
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
    result.audit_details.ranked_candidates = [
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

    const { container } = render(<AuditResultsView result={result} />);
    fireEvent.click(screen.getByRole('button', { name: /Export Decision Brief/i }));

    const briefArticle = container.querySelector('[data-decision-brief="true"]') as HTMLElement;
    const briefQueries = within(briefArticle);

    expect(briefQueries.getByText(/Requirements Summary/i)).toBeDefined();
    expect(briefQueries.getAllByText('CRM pipeline').length).toBeGreaterThanOrEqual(1);
    expect(briefQueries.getAllByText(/crm\.pipeline/).length).toBeGreaterThanOrEqual(1);
    expect(briefQueries.getByText(/Ranked Candidate Summaries/i)).toBeDefined();
    expect(briefQueries.getByText('Freshsales')).toBeDefined();
    expect(briefQueries.getByText(/75\/100/)).toBeDefined();
    expect(briefQueries.getByText(/2 of 5 dimensions scored/)).toBeDefined();
    expect(briefQueries.getAllByText(/Cost Impact:/i).length).toBeGreaterThanOrEqual(1);
  });
});
