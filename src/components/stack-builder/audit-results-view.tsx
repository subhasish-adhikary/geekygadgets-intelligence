'use client';

import * as React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  HelpCircle,
  Info,
  Layers,
  ShieldAlert,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ProductLogo } from '@/components/catalogue/product-logo';
import { DecisionBriefView } from './decision-brief-view';
import type {
  ClientSafeAuditSuccessResponse,
  ClientSafeRoadmapActionNode,
} from '@/lib/stack-builder/audit-response';
import type { CostBucket } from '@/types/stack-builder';

export interface AuditResultsViewProps {
  result: ClientSafeAuditSuccessResponse;
  isStale?: boolean;
  headingRef?: React.RefObject<HTMLHeadingElement | null>;
}

function formatMoneyAmount(bucket: CostBucket): string {
  if (bucket.amount === null || !bucket.currency) {
    return 'Not quantified';
  }
  return `${bucket.currency} ${bucket.amount.toLocaleString('en-US', {
    maximumFractionDigits: 2,
  })}/mo`;
}

function dedupeStrings(...lists: readonly (readonly string[])[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const list of lists) {
    for (const item of list) {
      if (item && !seen.has(item)) {
        seen.add(item);
        out.push(item);
      }
    }
  }
  return out;
}

function ActionBadge({ action }: { action: string }) {
  const label = action.toUpperCase();
  const variant =
    action === 'investigate'
      ? 'prototype'
      : action === 'keep' || action === 'add'
        ? 'default'
        : 'secondary';
  return (
    <Badge variant={variant} className="text-[13px] font-mono">
      {label}
    </Badge>
  );
}

function RoadmapActionCard({ node }: { node: ClientSafeRoadmapActionNode }) {
  const [expanded, setExpanded] = React.useState(false);
  const exp = node.explanation;

  return (
    <div className="rounded-lg border border-border bg-background/50 p-4 space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2 min-w-0">
        <div className="space-y-1 min-w-0 max-w-full">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="font-mono text-[13px] text-muted-foreground">
              #{node.sequence}
            </span>
            <ActionBadge action={node.action_item.action} />
            <Badge variant="outline" className="max-w-full break-all text-[13px] font-mono">
              {node.decision_rule_id}
            </Badge>
            <Badge variant="outline" className="text-[13px] capitalize">
              Horizon: {node.horizon.replace('_', ' ')}
            </Badge>
            {node.verification_blockers.is_blocked && (
              <Badge variant="prototype" className="text-[13px]">
                Blocked pending verification
              </Badge>
            )}
          </div>
          <p className="text-sm font-medium text-foreground">
            {node.expected_outcome}
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-controls={`action-details-${node.id}`}
          className="text-[13px] shrink-0"
        >
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {expanded ? 'Hide details' : 'Rationale & assumptions'}
        </Button>
      </div>

      <p className="text-[15px] text-muted-foreground leading-[1.6]">
        {node.action_item.rationale}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-[14px] leading-[1.5] text-muted-foreground">
        <div>
          <span className="font-medium text-foreground">Pricing summary:</span>{' '}
          {node.pricing_summary}
        </div>
        <div>
          <span className="font-medium text-foreground">Integration summary:</span>{' '}
          {node.integration_summary}
        </div>
      </div>

      {(node.affected_tools.existing_tool || node.affected_tools.proposed_tool) && (
        <div className="flex flex-wrap gap-3 text-[13px] text-muted-foreground">
          {node.affected_tools.existing_tool && (
            <span className="inline-flex items-center gap-1.5">
              <strong className="text-foreground">Existing tool:</strong>
              {node.affected_tools.existing_tool.product_slug && (
                <ProductLogo
                  slug={node.affected_tools.existing_tool.product_slug}
                  name={node.affected_tools.existing_tool.product_name}
                  size="xs"
                />
              )}
              <span>
                {node.affected_tools.existing_tool.product_name} (
                {node.affected_tools.existing_tool.provenance})
              </span>
            </span>
          )}
          {node.affected_tools.proposed_tool && (
            <span className="inline-flex items-center gap-1.5">
              <strong className="text-foreground">Proposed tool:</strong>
              <ProductLogo
                slug={node.affected_tools.proposed_tool.product_slug}
                name={node.affected_tools.proposed_tool.product_name}
                size="xs"
              />
              <span>
                {node.affected_tools.proposed_tool.product_name}
                {node.affected_tools.proposed_tool.plan_name
                  ? ` — ${node.affected_tools.proposed_tool.plan_name}`
                  : ''}
              </span>
            </span>
          )}
        </div>
      )}

      {expanded && (
        <div
          id={`action-details-${node.id}`}
          className="border-t border-border pt-3 space-y-3 text-[13px]"
        >
          <div>
            <span className="font-semibold text-foreground block">
              Problem Addressed &amp; Audit Summary
            </span>
            <p className="text-muted-foreground mt-0.5">
              {exp.problem_addressed} — {exp.audit_summary}
            </p>
          </div>
          <div>
            <span className="font-semibold text-foreground block">
              Detailed Rationale
            </span>
            <p className="text-muted-foreground mt-0.5">{exp.action_rationale}</p>
          </div>
          {exp.supporting_evidence.length > 0 && (
            <div>
              <span className="font-semibold text-foreground block">
                Supporting Signals &amp; Inputs
              </span>
              <ul className="list-disc list-inside text-muted-foreground mt-0.5 space-y-0.5">
                {exp.supporting_evidence.map((ev, i) => (
                  <li key={i}>{ev}</li>
                ))}
              </ul>
            </div>
          )}
          {exp.pricing_implications.length > 0 && (
            <div>
              <span className="font-semibold text-foreground block">
                Pricing Implications
              </span>
              <ul className="list-disc list-inside text-muted-foreground mt-0.5 space-y-0.5">
                {exp.pricing_implications.map((imp, i) => (
                  <li key={i}>{imp}</li>
                ))}
              </ul>
            </div>
          )}
          {exp.integration_implications.length > 0 && (
            <div>
              <span className="font-semibold text-foreground block">
                Integration Implications
              </span>
              <ul className="list-disc list-inside text-muted-foreground mt-0.5 space-y-0.5">
                {exp.integration_implications.map((imp, i) => (
                  <li key={i}>{imp}</li>
                ))}
              </ul>
            </div>
          )}
          {exp.known_limitations.length > 0 && (
            <div>
              <span className="font-semibold text-foreground block">
                Known Limitations
              </span>
              <ul className="list-disc list-inside text-muted-foreground mt-0.5 space-y-0.5">
                {exp.known_limitations.map((lim, i) => (
                  <li key={i}>{lim}</li>
                ))}
              </ul>
            </div>
          )}
          {exp.rejected_alternatives.length > 0 && (
            <div>
              <span className="font-semibold text-foreground block">
                Evaluated Alternatives Not Selected
              </span>
              <ul className="list-disc list-inside text-muted-foreground mt-0.5 space-y-0.5">
                {exp.rejected_alternatives.map((rej, i) => (
                  <li key={i}>
                    <strong className="text-foreground">{rej.candidate_name}</strong>
                    {rej.plan_name ? ` (${rej.plan_name})` : ''}: {rej.reason}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {(node.prerequisites.length > 0 ||
            node.dependents.length > 0 ||
            node.dependency_uncertainty.length > 0 ||
            node.verification_blockers.unresolved_facts.length > 0) && (
            <div className="rounded-md bg-muted/60 p-2.5 space-y-1 text-muted-foreground">
              {node.prerequisites.length > 0 && (
                <div>
                  <strong className="text-foreground">Prerequisites:</strong>{' '}
                  {node.prerequisites.join(', ')}
                </div>
              )}
              {node.dependents.length > 0 && (
                <div>
                  <strong className="text-foreground">Unlocks:</strong>{' '}
                  {node.dependents.join(', ')}
                </div>
              )}
              {node.dependency_uncertainty.length > 0 && (
                <div>
                  <strong className="text-foreground">Dependency uncertainty:</strong>{' '}
                  {node.dependency_uncertainty.join(' | ')}
                </div>
              )}
              {node.verification_blockers.unresolved_facts.length > 0 && (
                <div>
                  <strong className="text-foreground">Unresolved blockers:</strong>{' '}
                  {node.verification_blockers.unresolved_facts.join(' | ')}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function AuditResultsView({
  result,
  isStale = false,
  headingRef,
}: AuditResultsViewProps) {
  const { execution_metadata, audit_result, audit_details, action_resolution, roadmap } =
    result;
  const [briefAuditId, setBriefAuditId] = React.useState<string | null>(null);
  const showDecisionBrief = briefAuditId === execution_metadata.audit_id;

  const cost = roadmap.cost_summary;

  const combinedLimitations = dedupeStrings(
    audit_result.evidence_limitations,
    action_resolution.evidence_limitations,
    roadmap.evidence_limitations
  );

  const uniqueQuestionsMap = new Map(
    [...audit_result.unresolved_questions, ...roadmap.unresolved_questions].map((q) => [
      q.id,
      q,
    ])
  );
  const unresolvedQuestions = Array.from(uniqueQuestionsMap.values());

  const coverageTotal = audit_result.capability_coverage.length;
  const unverifiedCoverageCount = audit_result.capability_coverage.filter(
    (c) => c.status === 'unverified'
  ).length;
  const unknownCoverageCount = audit_result.capability_coverage.filter(
    (c) => c.status === 'unknown'
  ).length;
  const gapCoverageCount = audit_result.capability_coverage.filter(
    (c) => c.status === 'not_covered' || c.status === 'partially_covered'
  ).length;
  const flaggedCoverageCount =
    gapCoverageCount + unverifiedCoverageCount + unknownCoverageCount;

  return (
    <section aria-labelledby="audit-results-heading" className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            ref={headingRef}
            id="audit-results-heading"
            tabIndex={-1}
            className="text-2xl sm:text-3xl font-bold tracking-tight leading-[1.2] text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            Audit Results &amp; Optimization Roadmap
          </h2>
          <p className="text-[13px] font-mono text-muted-foreground mt-1">
            Audit ID: {execution_metadata.audit_id} • Engine{' '}
            {execution_metadata.engine_version} • Roadmap{' '}
            {execution_metadata.roadmap_version}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="font-mono text-[13px]">
            Tools evaluated: {audit_result.inventory_summary.total_tools}
          </Badge>
          <Badge variant="outline" className="font-mono text-[13px]">
            Decisions: {action_resolution.total_decisions}
          </Badge>
          {audit_details.candidate_evaluations.length === 0 && (
            <Badge variant="prototype" className="text-[13px]">
              Zero cleared catalogue candidates
            </Badge>
          )}
          <Button
            type="button"
            variant={showDecisionBrief ? 'secondary' : 'outline'}
            size="sm"
            onClick={() =>
              setBriefAuditId((prev) =>
                prev === execution_metadata.audit_id ? null : execution_metadata.audit_id
              )
            }
            className="print:hidden"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            {showDecisionBrief ? 'Hide Decision Brief' : 'Export Decision Brief'}
          </Button>
        </div>
      </div>

      {showDecisionBrief && (
        <DecisionBriefView
          result={result}
          onClose={() => setBriefAuditId(null)}
        />
      )}

      <div data-audit-interactive="true" className="space-y-6 print:hidden">

      {isStale && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 p-4 text-[13px] text-amber-900"
        >
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Your inputs changed after this audit ran. Re-run the audit to refresh coverage, cost comparability, and recommendations.
          </span>
        </div>
      )}

      {/* Zero-candidate honest boundary notice */}
      {audit_details.candidate_evaluations.length === 0 && (
        <div className="flex items-start gap-2.5 rounded-lg border border-border bg-surface p-4 text-[13px] text-muted-foreground">
          <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            <strong className="text-foreground">
              Zero published catalogue candidates active:
            </strong>{' '}
            No unverified or unpublished products were recommended. Actions below focus strictly on validating existing tools, gaps, and evidence prerequisites.
          </span>
        </div>
      )}

      {/* Cost & Assumptions Summary */}
      <Card className="border-border bg-surface">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg">Cost Baseline &amp; Financial Assumptions</CardTitle>
          <CardDescription>
            Quantifies only documented or user-reported recurring spend. Unpriced items and mixed currencies remain explicitly segregated.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-md border border-border bg-background/50 p-4 space-y-1">
              <span className="text-[13px] text-muted-foreground block">
                Current Recurring Spend
              </span>
              <span className="text-lg font-semibold text-foreground block">
                {formatMoneyAmount(cost.current_recurring_spend)}
              </span>
              <span className="text-[13px] text-muted-foreground block">
                {cost.current_recurring_spend.is_complete
                  ? 'All current items priced'
                  : `${cost.current_recurring_spend.unpriced_tool_count} item(s) unpriced`}
                {cost.current_recurring_spend.mixed_currencies.length > 0
                  ? ` • Currencies: ${cost.current_recurring_spend.mixed_currencies.join(', ')}`
                  : ''}
              </span>
            </div>

            <div className="rounded-md border border-border bg-background/50 p-4 space-y-1">
              <span className="text-[13px] text-muted-foreground block">
                Proposed Recurring Spend
              </span>
              <span className="text-lg font-semibold text-foreground block">
                {formatMoneyAmount(cost.proposed_recurring_spend)}
              </span>
              <span className="text-[13px] text-muted-foreground block">
                {cost.proposed_recurring_spend.is_complete
                  ? 'Proposed recurring spend quantified'
                  : `${cost.proposed_recurring_spend.unpriced_tool_count} proposed/unverified item(s)`}
                {cost.proposed_recurring_spend.mixed_currencies.length > 0
                  ? ` • Currencies: ${cost.proposed_recurring_spend.mixed_currencies.join(', ')}`
                  : ''}
              </span>
            </div>

            <div className="rounded-md border border-border bg-background/50 p-4 space-y-1">
              <span className="text-[13px] text-muted-foreground block">
                Monthly Difference &amp; Commitment
              </span>
              <span className="text-lg font-semibold text-foreground block">
                {cost.potential_recurring_difference.comparable &&
                cost.potential_recurring_difference.amount !== null &&
                cost.potential_recurring_difference.currency
                  ? `${cost.potential_recurring_difference.currency} ${cost.potential_recurring_difference.amount.toLocaleString(
                      'en-US',
                      { maximumFractionDigits: 2 }
                    )}/mo`
                  : 'Not directly comparable'}
              </span>
              <span className="text-[13px] text-muted-foreground block">
                {cost.potential_recurring_difference.explanation}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 text-[13px] text-muted-foreground">
            <span>
              <strong className="text-foreground">Tax note:</strong>{' '}
              {cost.tax_qualification}
            </span>
            <span>•</span>
            <span>
              <strong className="text-foreground">Currency comparable:</strong>{' '}
              {cost.currency_comparable ? 'Yes' : 'No (requires matching currencies or explicit FX)'}
            </span>
            <span>•</span>
            <span>
              <strong className="text-foreground">Annual commitment exposure:</strong>{' '}
              {cost.annual_commitment_exposure.has_annual_commitment
                ? 'Annual commitment detected'
                : cost.annual_commitment_exposure.unspecified_commitments
                  ? 'Commitment terms unspecified on some items'
                  : 'None detected'}
            </span>
          </div>

          {roadmap.assumptions.length > 0 && (
            <div className="border-t border-border pt-3 space-y-1.5">
              <h4 className="text-[13px] font-semibold uppercase tracking-wider text-muted-foreground">
                Engine Assumptions
              </h4>
              <ul className="list-disc list-inside text-[13px] text-muted-foreground space-y-1">
                {roadmap.assumptions.map((assumption, idx) => (
                  <li key={idx}>{assumption}</li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Existing Stack Findings: Coverage, Gaps, Overlaps, Duplicates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-border bg-surface">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Capability Coverage &amp; Gaps</CardTitle>
            <CardDescription>
              Coverage across submitted requirements ({coverageTotal} total, {flaggedCoverageCount} flagged: {gapCoverageCount} gap{gapCoverageCount === 1 ? '' : 's'}, {unverifiedCoverageCount} unverified, {unknownCoverageCount} unknown).
            </CardDescription>
          </CardHeader>
          <CardContent>
            {audit_result.capability_coverage.length === 0 ? (
              <p className="text-[13px] text-muted-foreground">
                No requirements were included in this audit run.
              </p>
            ) : (
              <ul className="space-y-2.5">
                {audit_result.capability_coverage.map((cov) => (
                  <li
                    key={cov.requirement_id}
                    className="rounded-md border border-border bg-background/50 p-3 text-[13px] space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-medium text-foreground">
                        {cov.capability}
                      </span>
                      <Badge
                        variant={
                          cov.status === 'covered'
                            ? 'default'
                            : cov.status === 'unverified'
                              ? 'prototype'
                              : 'outline'
                        }
                        className="text-[13px] font-mono"
                      >
                        {cov.status}
                      </Badge>
                    </div>
                    <div className="text-muted-foreground">
                      {cov.category ?? 'Uncategorized'}
                      {cov.capability_id ? ` • ${cov.capability_id}` : ''} • Priority:{' '}
                      {cov.priority}
                      {cov.covering_inventory_ids.length > 0
                        ? ` • Matched inventory IDs: ${cov.covering_inventory_ids.join(', ')}`
                        : ' • No covering tool identified'}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card className="border-border bg-surface">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Overlaps &amp; Inventory Diagnostics</CardTitle>
            <CardDescription>
              Duplicate tool entries detected: {audit_details.inventory_summary.duplicates_detected}; overlaps flagged: {audit_result.overlaps.length}.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-[13px]">
            {audit_details.duplicates.length === 0 && audit_result.overlaps.length === 0 ? (
              <p className="text-muted-foreground">
                No duplicate inventory entries or functional overlaps detected among submitted tools.
              </p>
            ) : (
              <>
                {audit_details.duplicates.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground">
                      Duplicate Tool Records
                    </h4>
                    <ul className="space-y-2">
                      {audit_details.duplicates.map((dup) => (
                        <li
                          key={dup.primary_id}
                          className="rounded-md border border-border bg-background/50 p-3 space-y-1"
                        >
                          <div className="font-medium text-foreground">
                            Primary {dup.primary_id} matches{' '}
                            {dup.duplicate_ids.join(', ')} ({dup.match_reason})
                          </div>
                          {dup.conflicts && dup.conflicts.length > 0 && (
                            <div className="text-destructive">
                              Conflicting fields:{' '}
                              {dup.conflicts.map((c) => c.field).join(', ')}
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {audit_result.overlaps.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground">Functional Overlaps</h4>
                    <ul className="space-y-2">
                      {audit_result.overlaps.map((ov) => (
                        <li
                          key={ov.id}
                          className="rounded-md border border-border bg-background/50 p-3 space-y-1"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-medium text-foreground">
                              Tools: {ov.inventory_ids.join(' + ')}
                            </span>
                            <Badge variant="outline" className="text-[13px] font-mono">
                              {ov.overlap_type}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground">{ov.assessment}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Candidate Suitability & Hard Constraints (shown with detail when catalogue candidates exist) */}
      {(audit_details.candidate_evaluations.length > 0 ||
        audit_result.constraint_results.length > 0) && (
        <Card className="border-border bg-surface">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">
              Catalogue Candidate Constraints &amp; Suitability
            </CardTitle>
            <CardDescription>
              Hard constraints remain pass/fail gates; dimensions with insufficient evidence remain unscored.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {audit_details.ranked_candidates.length > 0 && (
              <div
                tabIndex={0}
                role="region"
                aria-label="Catalogue candidate suitability scores"
                className="overflow-x-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              >
                <table className="w-full text-left text-[14px] sm:text-[15px] leading-[1.55] border-collapse">
                  <thead>
                    <tr className="border-b border-border text-[13px] leading-[1.4] text-muted-foreground">
                      <th className="py-2 pr-3 font-medium">Candidate</th>
                      <th className="py-2 pr-3 font-medium">Status</th>
                      <th className="py-2 pr-3 font-medium">Weighted Score</th>
                      <th className="py-2 pr-3 font-medium">Scored Dimensions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {audit_details.ranked_candidates.map((cand) => (
                      <tr
                        key={cand.candidate_product_slug}
                        className="border-b border-border/60"
                      >
                        <td className="py-2 pr-3 font-medium text-foreground font-mono">
                          <span className="inline-flex items-center gap-2">
                            <ProductLogo
                              slug={cand.candidate_product_slug}
                              name={cand.candidate_product_slug}
                              size="xs"
                            />
                            <span>{cand.candidate_product_slug}</span>
                          </span>
                        </td>
                        <td className="py-2 pr-3">
                          <Badge variant="outline" className="text-[13px] font-mono">
                            {cand.status}
                          </Badge>
                        </td>
                        <td className="py-2 pr-3">
                          {cand.weighted_total !== null
                            ? `${cand.weighted_total}/100`
                            : 'Insufficient evidence'}
                        </td>
                        <td className="py-2 pr-3 text-muted-foreground">
                          {cand.scored_dimensions_count}/{cand.total_dimensions_count}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {audit_result.constraint_results.length > 0 && (
              <ul className="space-y-2 text-[13px]">
                {audit_result.constraint_results.map((cr, idx) => (
                  <li
                    key={`${cr.constraint_id}-${cr.candidate_product_slug ?? idx}`}
                    className="rounded-md border border-border bg-background/50 p-3 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div>
                      <span className="font-medium text-foreground">
                        {cr.constraint_name}
                      </span>
                      {cr.candidate_product_slug && (
                        <span className="ml-2 inline-flex items-center gap-1 font-mono text-muted-foreground align-middle">
                          <ProductLogo
                            slug={cr.candidate_product_slug}
                            name={cr.candidate_product_slug}
                            size="xs"
                          />
                          <span>({cr.candidate_product_slug})</span>
                        </span>
                      )}
                      <p className="text-muted-foreground mt-0.5">{cr.rationale}</p>
                    </div>
                    <Badge
                      variant={
                        cr.outcome === 'pass'
                          ? 'default'
                          : cr.outcome === 'fail'
                            ? 'destructive'
                            : 'prototype'
                      }
                      className="text-[13px] font-mono"
                    >
                      {cr.outcome}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      )}

      {/* Action Resolution & Optimization Roadmap */}
      <Card className="border-border bg-surface">
        <CardHeader className="pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                <Layers className="h-4 w-4 text-primary" aria-hidden="true" />
                Action Resolution &amp; Dependency-Ordered Roadmap
              </CardTitle>
              <CardDescription className="mt-1">
                Sequenced recommendations across immediate, near-term, and long-term horizons.
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(action_resolution.counts_by_action)
                .filter(([, count]) => count > 0)
                .map(([act, count]) => (
                  <Badge key={act} variant="secondary" className="text-[13px] font-mono">
                    {act}: {count}
                  </Badge>
                ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {roadmap.ordered_actions.length === 0 ? (
            <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
              No optimization or investigation actions generated for this configuration.
            </div>
          ) : (
            <div className="space-y-3">
              {roadmap.ordered_actions.map((node) => (
                <RoadmapActionCard key={node.id} node={node} />
              ))}
            </div>
          )}

          {roadmap.alternatives.length > 0 && (
            <div className="border-t border-border pt-4 space-y-3">
              <h4 className="text-sm font-semibold text-foreground">
                Documented Alternative Options ({roadmap.alternatives.length})
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {roadmap.alternatives.map((alt) => (
                  <div
                    key={alt.id}
                    className="rounded-md border border-border bg-background/50 p-3 text-[13px] space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-medium text-foreground">
                        {alt.proposed_action.recommended_product_slug && (
                          <ProductLogo
                            slug={alt.proposed_action.recommended_product_slug}
                            name={alt.proposed_action.recommended_product_slug}
                            size="xs"
                          />
                        )}
                        <span>
                          {alt.proposed_action.recommended_product_slug ??
                            alt.proposed_action.action}
                        </span>
                      </span>
                      <Badge variant="outline" className="text-[13px] font-mono">
                        {alt.alternative_kind}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground">{alt.proposed_action.rationale}</p>
                    <div className="text-muted-foreground">
                      <strong className="text-foreground">Cost:</strong>{' '}
                      {alt.cost_implication}
                    </div>
                    <div className="text-muted-foreground">
                      <strong className="text-foreground">Preferable when:</strong>{' '}
                      {alt.preferable_when.join('; ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Unresolved Questions, Warnings & Evidence Limitations */}
      {(unresolvedQuestions.length > 0 ||
        combinedLimitations.length > 0 ||
        roadmap.dependency_warnings.length > 0) && (
        <Card className="border-border bg-surface">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-amber-700" aria-hidden="true" />
              Evidence Limitations &amp; Unresolved Verification Questions
            </CardTitle>
            <CardDescription>
              Facts marked missing or unverified must be confirmed before purchase or implementation commitments.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-[13px]">
            {unresolvedQuestions.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-semibold text-foreground flex items-center gap-1.5">
                  <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Unresolved Questions ({unresolvedQuestions.length})
                </h4>
                <ul className="space-y-2">
                  {unresolvedQuestions.map((q) => (
                    <li
                      key={q.id}
                      className="rounded-md border border-border bg-background/50 p-3"
                    >
                      <div className="font-medium text-foreground">
                        {q.subject}{' '}
                        <span className="font-mono text-[13px] text-muted-foreground">
                          ({q.affected_dimension})
                        </span>
                      </div>
                      <p className="text-muted-foreground mt-0.5">{q.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {roadmap.dependency_warnings.length > 0 && (
              <div className="space-y-1.5">
                <h4 className="font-semibold text-foreground">Dependency Warnings</h4>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  {roadmap.dependency_warnings.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              </div>
            )}

            {combinedLimitations.length > 0 && (
              <div className="space-y-1.5">
                <h4 className="font-semibold text-foreground">Evidence Limitations</h4>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  {combinedLimitations.map((lim, i) => (
                    <li key={i}>{lim}</li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      )}
      </div>
    </section>
  );
}
