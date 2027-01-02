'use client';

import * as React from 'react';
import { Download, Printer, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { ClientSafeAuditSuccessResponse } from '@/lib/stack-builder/audit-response';
import {
  buildDecisionBrief,
  formatDecisionBriefMarkdown,
} from '@/lib/stack-builder/decision-brief';

export interface DecisionBriefViewProps {
  result: ClientSafeAuditSuccessResponse;
  onClose: () => void;
}

export function DecisionBriefView({ result, onClose }: DecisionBriefViewProps) {
  const brief = React.useMemo(() => buildDecisionBrief(result), [result]);

  const handlePrint = () => {
    if (typeof window !== 'undefined' && typeof window.print === 'function') {
      window.print();
    }
  };

  const handleDownloadMarkdown = () => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const markdown = formatDecisionBriefMarkdown(brief);
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `stack-decision-brief-${brief.auditId}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const ctx = brief.executiveSummary.businessContext;

  return (
    <article
      data-decision-brief="true"
      aria-labelledby="decision-brief-heading"
      className="rounded-xl border border-border bg-surface p-5 sm:p-8 space-y-6 print:border-0 print:p-0 print:shadow-none"
    >
      {/* Header & Print Actions */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-border pb-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="font-mono text-[13px]">
              Shareable Decision Brief
            </Badge>
            <Badge variant="secondary" className="font-mono text-[13px]">
              Client-side • Zero PII
            </Badge>
          </div>
          <h2
            id="decision-brief-heading"
            className="text-2xl font-bold tracking-tight leading-[1.2] text-foreground"
          >
            GTM Stack Builder — Executive Decision Brief
          </h2>
          <p className="text-[13px] font-mono text-muted-foreground break-all">
            Audit ID: {brief.auditId} • Generated:{' '}
            {new Date(brief.generatedAt).toLocaleString('en-US', {
              dateStyle: 'medium',
              timeStyle: 'short',
              timeZone: 'UTC',
            })}{' '}
            UTC • Engine {brief.engineVersion} • Catalogue {brief.catalogueVersion} •
            Roadmap {brief.roadmapVersion}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 print:hidden shrink-0">
          <Button type="button" size="sm" onClick={handlePrint}>
            <Printer className="h-4 w-4" aria-hidden="true" />
            Print / Save as PDF
          </Button>
          <Button type="button" variant="outline" size="sm" onClick={handleDownloadMarkdown}>
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Markdown
          </Button>
          <Button type="button" variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" aria-hidden="true" />
            Close
          </Button>
        </div>
      </div>

      {/* 1. Executive Summary */}
      <section aria-labelledby="brief-exec-heading" className="space-y-3 break-inside-avoid">
        <h3 id="brief-exec-heading" className="text-base font-semibold text-foreground">
          1. Executive Summary
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[13px]">
          <div className="rounded-md border border-border bg-background/50 p-3.5 space-y-1.5">
            <h4 className="font-semibold text-foreground">Business Context &amp; Scope</h4>
            <p className="text-muted-foreground">
              {ctx.businessModel} • {ctx.industry} • Stage: {ctx.companyStage} •{' '}
              {ctx.employeeRange} employees • Geography: {ctx.primaryGeography}
              {ctx.gtmMotion ? ` • Motion: ${ctx.gtmMotion}` : ''}
              {ctx.gtmTeamSize !== null ? ` • GTM team: ${ctx.gtmTeamSize}` : ''}
            </p>
            <p className="text-muted-foreground">
              Requirements evaluated: {brief.executiveSummary.requirementsCount} • Inventory
              tools: {brief.executiveSummary.inventorySummary.totalTools} (
              {brief.executiveSummary.inventorySummary.publishedCatalogueTools} published,{' '}
              {brief.executiveSummary.inventorySummary.userReportedTools} user-reported)
            </p>
          </div>

          <div className="rounded-md border border-border bg-background/50 p-3.5 space-y-1.5">
            <h4 className="font-semibold text-foreground">
              Recommended Actions &amp; Constraints
            </h4>
            <p className="text-muted-foreground">
              Actions:{' '}
              {Object.entries(brief.executiveSummary.countsByAction)
                .filter(([, count]) => count > 0)
                .map(([act, count]) => `${act.toUpperCase()} (${count})`)
                .join(', ') || 'None'}
            </p>
            <p className="text-muted-foreground">
              Hard constraints:{' '}
              {brief.executiveSummary.keyConstraintsSummary.passCount} pass,{' '}
              {brief.executiveSummary.keyConstraintsSummary.failCount} fail,{' '}
              {brief.executiveSummary.keyConstraintsSummary.requiresVerificationCount}{' '}
              requires verification • Unresolved decisions:{' '}
              {brief.executiveSummary.unresolvedDecisionsCount}
            </p>
          </div>
        </div>

        <div className="rounded-md border border-border bg-background/50 p-3.5 text-[13px] space-y-2">
          <h4 className="font-semibold text-foreground">Requirements Summary</h4>
          {brief.executiveSummary.requirementsSummary.length === 0 ? (
            <p className="text-muted-foreground">No requirements included.</p>
          ) : (
            <ul className="space-y-1.5">
              {brief.executiveSummary.requirementsSummary.map((req) => (
                <li
                  key={req.id}
                  className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-1.5 last:border-b-0 last:pb-0"
                >
                  <div className="space-y-0.5">
                    <span className="font-medium text-foreground">{req.capability}</span>
                    <div className="text-muted-foreground">
                      {req.category ?? 'Uncategorized'}
                      {req.capabilityId ? ` • ${req.capabilityId}` : ''} • Priority:{' '}
                      {req.priority}
                    </div>
                  </div>
                  <Badge variant="outline" className="font-mono text-[13px]">
                    {req.status}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* 2. Recommendation Details */}
      <section aria-labelledby="brief-recs-heading" className="space-y-3">
        <h3 id="brief-recs-heading" className="text-base font-semibold text-foreground">
          2. Recommendation Details
        </h3>
        {brief.recommendations.length === 0 ? (
          <p className="text-[13px] text-muted-foreground">
            No optimization or investigation actions were generated for this audit.
          </p>
        ) : (
          <div className="space-y-3">
            {brief.recommendations.map((rec) => (
              <div
                key={rec.id}
                className="rounded-md border border-border bg-background/50 p-4 text-[13px] space-y-2 break-inside-avoid"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-muted-foreground">#{rec.sequence}</span>
                  <Badge variant="outline" className="font-mono text-[13px] uppercase">
                    {rec.action}
                  </Badge>
                  <span className="font-mono text-[13px] text-muted-foreground">
                    {rec.decisionRuleId}
                  </span>
                  <span className="text-muted-foreground capitalize">
                    • Horizon: {rec.horizon.replace('_', ' ')}
                  </span>
                </div>
                <p className="font-medium text-foreground text-[15px] leading-[1.4]">{rec.expectedOutcome}</p>
                <div className="flex flex-wrap gap-3 text-muted-foreground">
                  {rec.productName && (
                    <span>
                      <strong className="text-foreground">Product/Plan:</strong>{' '}
                      {rec.productName}
                      {rec.planName ? ` (${rec.planName})` : ''}
                    </span>
                  )}
                  {rec.existingToolName && (
                    <span>
                      <strong className="text-foreground">Existing tool:</strong>{' '}
                      {rec.existingToolName} ({rec.existingToolProvenance})
                    </span>
                  )}
                </div>
                <p className="text-[15px] text-muted-foreground leading-[1.6]">{rec.rationale}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-muted-foreground">
                  <div>
                    <strong className="text-foreground">Pricing:</strong> {rec.pricingSummary}
                  </div>
                  <div>
                    <strong className="text-foreground">Cost Impact:</strong>{' '}
                    {rec.costImpact.monthlyLabel} / {rec.costImpact.annualLabel}
                  </div>
                  <div className="sm:col-span-2">
                    <strong className="text-foreground">Integration:</strong>{' '}
                    {rec.integrationSummary}
                  </div>
                </div>
                {rec.risksAndDependencies.length > 0 && (
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Risks &amp; dependencies:</strong>{' '}
                    {rec.risksAndDependencies.join(' | ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {brief.alternatives.length > 0 && (
          <div className="space-y-2 pt-2 break-inside-avoid">
            <h4 className="text-[13px] font-semibold uppercase tracking-wider text-muted-foreground">
              Documented Alternatives &amp; Trade-offs
            </h4>
            <ul className="space-y-2 text-[13px]">
              {brief.alternatives.map((alt) => (
                <li
                  key={alt.id}
                  className="rounded-md border border-border bg-background/50 p-3 space-y-1"
                >
                  <div className="font-medium text-foreground">
                    {alt.productSlug ?? alt.kind}
                    {alt.planName ? ` (${alt.planName})` : ''} —{' '}
                    <span className="font-mono text-[13px] text-muted-foreground">
                      {alt.kind}
                    </span>
                  </div>
                  <p className="text-muted-foreground">{alt.rationale}</p>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Cost:</strong> {alt.costImplication}{' '}
                    • <strong className="text-foreground">Delta:</strong>{' '}
                    {alt.costDelta.monthlyLabel} / {alt.costDelta.annualLabel} •{' '}
                    <strong className="text-foreground">Preferable when:</strong>{' '}
                    {alt.preferableWhen.join('; ')}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* 3. Commercial Assumptions */}
      <section aria-labelledby="brief-commercial-heading" className="space-y-3 break-inside-avoid">
        <h3 id="brief-commercial-heading" className="text-base font-semibold text-foreground">
          3. Commercial Assumptions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px]">
          <Card className="border-border bg-background/50 shadow-none">
            <CardHeader className="p-3 pb-1">
              <CardTitle className="text-[13px] font-medium text-muted-foreground">
                Current Spend
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0 space-y-0.5">
              <p className="font-semibold text-foreground text-sm">
                {brief.commercialAssumptions.currentSpend.monthlyLabel}
              </p>
              <p className="text-muted-foreground">
                {brief.commercialAssumptions.currentSpend.annualLabel}
              </p>
              {!brief.commercialAssumptions.currentSpend.isComplete && (
                <p className="text-amber-800">
                  {brief.commercialAssumptions.currentSpend.unpricedToolCount} item(s) unpriced
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="border-border bg-background/50 shadow-none">
            <CardHeader className="p-3 pb-1">
              <CardTitle className="text-[13px] font-medium text-muted-foreground">
                Proposed Spend
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0 space-y-0.5">
              <p className="font-semibold text-foreground text-sm">
                {brief.commercialAssumptions.proposedSpend.monthlyLabel}
              </p>
              <p className="text-muted-foreground">
                {brief.commercialAssumptions.proposedSpend.annualLabel}
              </p>
              {!brief.commercialAssumptions.proposedSpend.isComplete && (
                <p className="text-amber-800">
                  {brief.commercialAssumptions.proposedSpend.unpricedToolCount} proposed/unverified item(s)
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="border-border bg-background/50 shadow-none">
            <CardHeader className="p-3 pb-1">
              <CardTitle className="text-[13px] font-medium text-muted-foreground">
                Monthly &amp; Annual Difference
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0 space-y-0.5">
              <p className="font-semibold text-foreground text-sm">
                {brief.commercialAssumptions.monthlyDifference.monthlyLabel}
              </p>
              <p className="text-muted-foreground">
                {brief.commercialAssumptions.monthlyDifference.annualLabel}
              </p>
              <p className="text-muted-foreground">
                {brief.commercialAssumptions.monthlyDifference.explanation}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="rounded-md border border-border bg-background/50 p-3.5 text-[13px] space-y-1.5 text-muted-foreground">
          <p>
            <strong className="text-foreground">Tax &amp; Billing:</strong>{' '}
            {brief.commercialAssumptions.taxQualification} •{' '}
            <strong className="text-foreground">Currency comparable:</strong>{' '}
            {brief.commercialAssumptions.currencyComparable ? 'Yes' : 'No'} •{' '}
            <strong className="text-foreground">Commitment exposure:</strong>{' '}
            {brief.commercialAssumptions.annualCommitmentStatus}
          </p>
          {brief.commercialAssumptions.assumptions.length > 0 && (
            <ul className="list-disc list-inside space-y-0.5">
              {brief.commercialAssumptions.assumptions.map((a, idx) => (
                <li key={idx}>{a}</li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* 4. Evidence and Confidence */}
      <section aria-labelledby="brief-evidence-heading" className="space-y-3 break-inside-avoid">
        <h3 id="brief-evidence-heading" className="text-base font-semibold text-foreground">
          4. Evidence &amp; Confidence
        </h3>
        <div className="rounded-md border border-border bg-background/50 p-3.5 text-[13px] space-y-2">
          <p className="text-foreground font-medium">
            {brief.evidenceAndConfidence.evidenceDistinctionNote}
          </p>
          <p className="text-muted-foreground">
            Coverage ({brief.evidenceAndConfidence.coverageCounts.total} requirements):{' '}
            {brief.evidenceAndConfidence.coverageCounts.covered} covered,{' '}
            {brief.evidenceAndConfidence.coverageCounts.partiallyCovered} partially covered,{' '}
            {brief.evidenceAndConfidence.coverageCounts.notCovered} not covered,{' '}
            {brief.evidenceAndConfidence.coverageCounts.unverified} unverified,{' '}
            {brief.evidenceAndConfidence.coverageCounts.unknown} unknown.
          </p>
          {brief.evidenceAndConfidence.rankedCandidatesSummary.length > 0 && (
            <div className="space-y-1.5">
              <strong className="text-foreground block">
                Ranked Candidate Summaries:
              </strong>
              <ul className="space-y-1.5">
                {brief.evidenceAndConfidence.rankedCandidatesSummary.map((cand) => (
                  <li
                    key={cand.slug}
                    className="rounded border border-border/70 bg-surface p-2 text-muted-foreground"
                  >
                    <span className="font-medium text-foreground">
                      {cand.productName ?? cand.slug}
                    </span>
                    {cand.productName ? ` (${cand.slug})` : ''} — Status:{' '}
                    <span className="font-mono">{cand.status}</span> • Score:{' '}
                    {cand.weightedTotal !== null
                      ? `${cand.weightedTotal}/100`
                      : 'Not scored (insufficient evidence)'}{' '}
                    • Evidence: {cand.evidenceCoverageLabel}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {brief.evidenceAndConfidence.unresolvedQuestions.length > 0 && (
            <div className="space-y-1">
              <strong className="text-foreground block">
                Missing Information &amp; Unresolved Verification Questions:
              </strong>
              <ul className="list-disc list-inside text-muted-foreground space-y-0.5">
                {brief.evidenceAndConfidence.unresolvedQuestions.map((q) => (
                  <li key={q.id}>
                    <strong className="text-foreground">{q.subject}</strong> (
                    {q.affectedDimension}): {q.description}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {brief.evidenceAndConfidence.evidenceLimitations.length > 0 && (
            <div className="space-y-1">
              <strong className="text-foreground block">Evidence Limitations:</strong>
              <ul className="list-disc list-inside text-muted-foreground space-y-0.5">
                {brief.evidenceAndConfidence.evidenceLimitations.map((lim, i) => (
                  <li key={i}>{lim}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* 5. Implementation Roadmap */}
      <section aria-labelledby="brief-roadmap-heading" className="space-y-3 break-inside-avoid">
        <h3 id="brief-roadmap-heading" className="text-base font-semibold text-foreground">
          5. Implementation Roadmap
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[13px]">
          {(['immediate', 'near_term', 'long_term'] as const).map((horizon) => {
            const nodes = brief.implementationRoadmap.horizons[horizon];
            return (
              <div
                key={horizon}
                className="rounded-md border border-border bg-background/50 p-3.5 space-y-2"
              >
                <h4 className="font-semibold text-foreground capitalize">
                  {horizon.replace('_', ' ')} ({nodes.length})
                </h4>
                {nodes.length === 0 ? (
                  <p className="text-muted-foreground">No actions scheduled.</p>
                ) : (
                  <ul className="space-y-2">
                    {nodes.map((n) => (
                      <li key={n.id} className="space-y-0.5 text-muted-foreground">
                        <div className="font-medium text-foreground">
                          #{n.sequence} [{n.action.toUpperCase()}] {n.expectedOutcome}
                        </div>
                        {n.prerequisites.length > 0 && (
                          <div>Prerequisites: {n.prerequisites.join(', ')}</div>
                        )}
                        {n.unresolvedBlockers.length > 0 && (
                          <div className="text-amber-800">
                            Verification blockers: {n.unresolvedBlockers.join('; ')}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
        {brief.implementationRoadmap.dependencyWarnings.length > 0 && (
          <div className="rounded-md border border-border bg-background/50 p-3 text-[13px] text-muted-foreground">
            <strong className="text-foreground">Dependency Warnings:</strong>{' '}
            {brief.implementationRoadmap.dependencyWarnings.join(' | ')}
          </div>
        )}
      </section>
    </article>
  );
}
