import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Database,
  Layers,
  Lock,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PageHeading } from '@/components/layout/page-heading';
import { ProductLogo } from '@/components/catalogue/product-logo';
import { WorkflowArchitectureDiagram } from '@/components/workflows/workflow-architecture-diagram';
import type {
  ResolvedWorkflowDemoProfile,
  WorkflowBlueprint,
} from '@/lib/workflows/prototype-workflows';

export interface WorkflowDetailViewProps {
  blueprint: WorkflowBlueprint;
  relatedDemoProfiles: readonly ResolvedWorkflowDemoProfile[];
  publishedSlugs?: readonly string[];
}

export function WorkflowDetailView({
  blueprint,
  relatedDemoProfiles,
  publishedSlugs = [],
}: WorkflowDetailViewProps) {
  const publishedSlugSet = new Set(publishedSlugs);
  return (
    <article className="space-y-10">
      {/* Back navigation */}
      <div>
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="min-h-8 gap-1.5 text-muted-foreground hover:text-foreground -ml-2"
        >
          <Link href="/workflows">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Workflow Library</span>
          </Link>
        </Button>
      </div>

      {/* Synthetic Prototype Notice */}
      <div
        role="note"
        aria-label="Synthetic workflow blueprint disclaimer"
        className="border border-amber-700/35 bg-amber-50 p-4 flex items-start gap-3 text-[15px]"
      >
        <ShieldAlert
          className="h-4 w-4 text-amber-900 shrink-0 mt-1"
          aria-hidden="true"
        />
        <div className="space-y-1">
          <p className="text-[13px] font-semibold text-amber-950 uppercase tracking-wide leading-[1.4]">
            Synthetic Demonstration Blueprint — Illustrative Architecture Only
          </p>
          <p className="text-[15px] text-amber-950/85 leading-[1.6]">
            This blueprint illustrates GTM workflow mechanics using synthetic
            architecture examples and anonymized payload tokens.{' '}
            <strong className="font-semibold text-amber-950">
              Distinction from verified implementation:
            </strong>{' '}
            No live vendor connector, real product plan guarantee, or verified client
            benchmark is asserted here; verify field limits, webhook quotas, and API
            permissions against official vendor documentation before production build.
          </p>
        </div>
      </div>

      {/* Blueprint Hero Heading */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="prototype" className="rounded-sm text-[13px]">
            {blueprint.prototypeBadgeLabel}
          </Badge>
          <Badge
            variant="outline"
            className="rounded-sm border-border bg-surface text-[13px] gap-1 font-normal text-foreground"
          >
            <Clock className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
            <span>Indicative Complexity: {blueprint.indicativeComplexity}</span>
          </Badge>
          <Badge
            variant="outline"
            className="rounded-sm border-border bg-surface text-[13px] gap-1 font-normal text-foreground"
          >
            <Layers className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
            <span>{blueprint.stages.length} Process Stages</span>
          </Badge>
          <Badge
            variant="outline"
            className="rounded-sm border-border bg-surface text-[13px] gap-1 font-mono font-normal text-muted-foreground"
          >
            <span>Last reviewed: {blueprint.lastReviewedDate}</span>
          </Badge>
          <Badge
            variant="outline"
            className="rounded-sm border-emerald-700/35 bg-emerald-50 text-[13px] font-medium text-emerald-900"
          >
            Zero-PII Prototype
          </Badge>
        </div>

        <PageHeading
          eyebrow={blueprint.eyebrow}
          title={blueprint.title}
          description={blueprint.summary}
          className="mb-4"
        />

        {/* At-a-Glance Blueprint Spec Strip */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-border bg-surface divide-y sm:divide-y-0 sm:divide-x divide-border text-sm">
          <div className="p-4 space-y-1">
            <dt className="text-[13px] font-mono uppercase tracking-wider text-muted-foreground">
              Trigger
            </dt>
            <dd className="text-[13px] font-medium text-foreground leading-relaxed">
              {blueprint.triggerSummary}
            </dd>
          </div>
          <div className="p-4 space-y-1">
            <dt className="text-[13px] font-mono uppercase tracking-wider text-muted-foreground">
              Effort &amp; Complexity
            </dt>
            <dd className="text-[13px] font-semibold text-foreground leading-relaxed">
              {blueprint.indicativeComplexity} · {blueprint.stages.length} stages
            </dd>
          </div>
          <div className="p-4 space-y-1">
            <dt className="text-[13px] font-mono uppercase tracking-wider text-muted-foreground">
              Cost Assumptions
            </dt>
            <dd className="text-[13px] text-muted-foreground leading-relaxed">
              Not estimated here. Tool and API costs depend on vendor plans, volume, and tier limits.
            </dd>
          </div>
          <div className="p-4 space-y-1">
            <dt className="text-[13px] font-mono uppercase tracking-wider text-muted-foreground">
              Integration Basis
            </dt>
            <dd className="text-[13px] text-foreground leading-relaxed">
              Illustrative pattern only — check vendor profiles for documented integrations.
            </dd>
          </div>
        </dl>
      </div>

      {/* Section 1: Objective, Outcome, Intended User, Preconditions & Assumptions */}
      <section aria-labelledby="workflow-overview-heading" className="border border-border bg-surface">
        <h2 id="workflow-overview-heading" className="sr-only">
          Business Objective, Intended User, Preconditions and Assumptions
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-border">
          <div className="divide-y divide-border/70">
            <div className="bg-muted/20 px-6 py-4 space-y-1">
              <h3 className="text-base font-semibold text-foreground">
                Objective, Expected Outcome &amp; Scope
              </h3>
              <p className="text-[13px] text-muted-foreground">
                Target operational impact and team persona for this prototype workflow.
              </p>
            </div>
            <div className="p-6 space-y-5 text-[13px]">
              <div className="space-y-1.5">
                <p className="font-mono text-[13px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Business Objective
                </p>
                <p className="text-foreground leading-relaxed">
                  {blueprint.businessObjective}
                </p>
              </div>
              <div className="pt-4 border-t border-border/70 space-y-1.5">
                <p className="font-mono text-[13px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Expected Outcome
                </p>
                <p className="text-foreground leading-relaxed">
                  {blueprint.expectedOutcome}
                </p>
              </div>
              <div className="pt-4 border-t border-border/70 space-y-1.5">
                <p className="font-mono text-[13px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Intended User &amp; Complexity Basis
                </p>
                <p className="text-foreground leading-relaxed">{blueprint.intendedUser}</p>
                <p className="text-muted-foreground leading-relaxed pt-1">
                  {blueprint.complexityRationale}
                </p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-border/70">
            <div className="bg-muted/20 px-6 py-4 space-y-1">
              <h3 className="text-base font-semibold text-foreground">
                Preconditions &amp; Operational Assumptions
              </h3>
              <p className="text-[13px] text-muted-foreground">
                Prerequisites and operational boundaries assumed prior to implementation.
              </p>
            </div>
            <div className="p-6 space-y-5 text-[13px]">
              <div className="space-y-2">
                <p className="font-mono text-[13px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Preconditions
                </p>
                <ul className="space-y-1.5 list-disc list-outside pl-4 text-foreground leading-relaxed">
                  {blueprint.preconditions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="pt-4 border-t border-border/70 space-y-2">
                <p className="font-mono text-[13px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Assumptions
                </p>
                <ul className="space-y-1.5 list-disc list-outside pl-4 text-muted-foreground leading-relaxed">
                  {blueprint.assumptions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Architecture & Data Flow Diagram */}
      <WorkflowArchitectureDiagram
        triggerSummary={blueprint.triggerSummary}
        stages={blueprint.stages}
        architectureDisclaimer={blueprint.architectureDisclaimer}
      />

      {/* Section 3: Data Passed Between Stages (Synthetic Field Examples) */}
      <section aria-labelledby="workflow-data-contracts-heading" className="border border-border bg-surface">
        <div className="border-b border-border bg-muted/20 p-5 sm:p-6 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="workflow-data-contracts-heading"
              className="text-2xl font-bold tracking-tight leading-[1.2] text-foreground flex items-center gap-2"
            >
              <Database className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
              Data Passed Between Stages (Synthetic Field Examples)
            </h2>
            <Badge
              variant="outline"
              className="rounded-sm border-border bg-surface text-[13px] font-mono text-foreground"
            >
              Zero-PII Tokenized Examples
            </Badge>
          </div>
          <p className="text-[15px] text-muted-foreground leading-[1.6] max-w-3xl">
            Minimal data payloads carried between stages. All example fields use
            synthetic identifiers and non-personal domain hints rather than live PII.
          </p>
        </div>

        <div className="divide-y divide-border">
          {blueprint.dataHandoffs.map((handoff) => (
            <div key={handoff.id} className="p-5 sm:p-6 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant="outline"
                  className="rounded-sm border-primary/25 bg-accent/40 text-[13px] font-mono text-primary"
                >
                  Stage 0{handoff.fromStageNumber} → Stage 0{handoff.toStageNumber}
                </Badge>
                <span className="text-[13px] font-semibold text-foreground">
                  {handoff.transportMechanism}
                </span>
              </div>

              <p className="text-[13px] text-muted-foreground leading-relaxed">
                {handoff.payloadPurpose}
              </p>

              <div className="divide-y divide-border border border-border sm:hidden">
                {handoff.syntheticExampleFields.map((field) => (
                  <div key={field.fieldName} className="bg-background p-3 text-[13px] space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="font-mono font-semibold text-foreground break-all">
                        {field.fieldName}
                      </span>
                      <span className="font-mono text-primary break-all">
                        {field.syntheticValue}
                      </span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {field.fieldRule}
                    </p>
                  </div>
                ))}
              </div>

              <div className="hidden sm:block overflow-x-auto border border-border">
                <table className="w-full text-left border-collapse text-[14px] sm:text-[15px] leading-[1.55]">
                  <thead>
                    <tr className="border-b border-border bg-muted/30 text-[13px] font-mono uppercase tracking-wider leading-[1.4] text-muted-foreground">
                      <th scope="col" className="px-3.5 py-2.5 font-semibold">
                        Synthetic Field
                      </th>
                      <th scope="col" className="px-3.5 py-2.5 font-semibold">
                        Example Value
                      </th>
                      <th scope="col" className="px-3.5 py-2.5 font-semibold">
                        Handling Rule
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/70 bg-surface">
                    {handoff.syntheticExampleFields.map((field) => (
                      <tr key={field.fieldName}>
                        <td className="px-3.5 py-2.5 font-mono text-foreground whitespace-nowrap">
                          {field.fieldName}
                        </td>
                        <td className="px-3.5 py-2.5 font-mono text-primary break-all">
                          {field.syntheticValue}
                        </td>
                        <td className="px-3.5 py-2.5 text-muted-foreground">
                          {field.fieldRule}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Step-by-Step Implementation Guidance */}
      <section aria-labelledby="workflow-guidance-heading" className="border border-border bg-surface">
        <div className="border-b border-border bg-muted/20 p-5 sm:p-6 space-y-1.5">
          <h2
            id="workflow-guidance-heading"
            className="text-2xl font-bold tracking-tight leading-[1.2] text-foreground flex items-center gap-2"
          >
            <Wrench className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
            Step-by-Step Implementation Guidance
          </h2>
          <p className="text-[15px] leading-[1.6] text-muted-foreground">
            Recommended build and verification order when configuring this pattern in a
            staging workspace.
          </p>
        </div>

        <ol className="divide-y divide-border">
          {blueprint.implementationGuidance.map((step) => (
            <li key={step.stepNumber} className="p-5 sm:p-6">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center border border-primary/30 bg-accent/40 text-[13px] font-mono font-semibold text-primary">
                  {step.stepNumber}
                </span>
                <div className="space-y-2 min-w-0 flex-1">
                  <h3 className="text-base font-semibold leading-[1.25] text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-[15px] text-muted-foreground leading-[1.6]">
                    {step.guidance}
                  </p>
                  <p className="text-[15px] leading-[1.6] text-foreground bg-muted/30 px-3.5 py-2.5 border border-border/70">
                    <span className="font-semibold">Sandbox check: </span>
                    {step.verificationHint}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Section 5: Failure Modes & Recovery Considerations */}
      <section aria-labelledby="workflow-failure-modes-heading" className="border border-border bg-surface">
        <div className="border-b border-border bg-muted/20 p-5 sm:p-6 space-y-1.5">
          <h2
            id="workflow-failure-modes-heading"
            className="text-2xl font-bold tracking-tight leading-[1.2] text-foreground flex items-center gap-2"
          >
            <AlertTriangle className="h-5 w-5 text-amber-800 shrink-0" aria-hidden="true" />
            Failure Modes &amp; Recovery Considerations
          </h2>
          <p className="text-[15px] leading-[1.6] text-muted-foreground">
            Common operational breaks across inbound capture, enrichment, and routing—and
            how to recover cleanly without losing buyer intent.
          </p>
        </div>

        <div className="divide-y divide-border">
          {blueprint.failureModes.map((mode) => (
            <div key={mode.id} className="p-5 sm:p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-foreground">
                  {mode.failureScenario}
                </h3>
                <Badge
                  variant="outline"
                  className="rounded-sm border-border bg-muted/30 text-[13px] font-mono text-foreground"
                >
                  {mode.affectedStage}
                </Badge>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 border border-border divide-y md:divide-y-0 md:divide-x divide-border text-[13px]">
                <div className="bg-muted/15 p-3.5 space-y-1">
                  <p className="font-mono font-semibold text-muted-foreground uppercase tracking-wider text-[13px]">
                    Detection Signal
                  </p>
                  <p className="text-foreground leading-relaxed">{mode.detectionSignal}</p>
                </div>
                <div className="bg-muted/15 p-3.5 space-y-1">
                  <p className="font-mono font-semibold text-muted-foreground uppercase tracking-wider text-[13px]">
                    Recovery &amp; Mitigation
                  </p>
                  <p className="text-foreground leading-relaxed">
                    {mode.recoveryMitigation}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 6: Testing Checklist & Zero-PII Security Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-2 border border-border bg-surface divide-y lg:divide-y-0 lg:divide-x divide-border">
        <section aria-labelledby="workflow-checklist-heading">
          <div className="border-b border-border bg-muted/20 p-5 space-y-1">
            <h2
              id="workflow-checklist-heading"
              className="text-2xl font-bold leading-[1.2] text-foreground flex items-center gap-2"
            >
              <ClipboardCheck className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
              Testing &amp; Acceptance Checklist
            </h2>
            <p className="text-[15px] leading-[1.6] text-muted-foreground">
              Minimum verification cases to run in sandbox before go-live.
            </p>
          </div>

          <div className="divide-y divide-border/70">
            {blueprint.acceptanceChecklist.map((check) => (
              <div key={check.id} className="flex items-start gap-2.5 p-4 text-[13px]">
                <CheckCircle2
                  className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="font-semibold text-foreground">{check.checkTitle}</p>
                  <p className="text-muted-foreground leading-relaxed">
                    {check.expectedBehavior}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="workflow-security-heading">
          <div className="border-b border-border bg-muted/20 p-5 space-y-1">
            <h2
              id="workflow-security-heading"
              className="text-2xl font-bold leading-[1.2] text-foreground flex items-center gap-2"
            >
              <Lock className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
              Security &amp; Privacy Considerations (Zero-PII)
            </h2>
            <p className="text-[15px] leading-[1.6] text-muted-foreground">
              Guardrails keeping secrets, routing integrity, and personal data isolated.
            </p>
          </div>

          <div className="divide-y divide-border/70">
            {blueprint.securityAndPrivacyControls.map((control) => (
              <div key={control.id} className="p-4 text-[13px] space-y-1">
                <p className="font-semibold text-foreground">{control.controlArea}</p>
                <p className="text-muted-foreground leading-relaxed">
                  {control.requirement}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Section 7: Related Synthetic Software Profiles */}
      <section aria-labelledby="workflow-related-software-heading" className="border border-border bg-surface">
        <div className="border-b border-border bg-muted/20 p-5 sm:p-6 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="workflow-related-software-heading"
              className="text-2xl font-bold tracking-tight leading-[1.2] text-foreground"
            >
              Related Synthetic Software Profiles
            </h2>
            <Badge variant="prototype" className="rounded-sm text-[13px]">
              Synthetic Catalogue Fixtures
            </Badge>
          </div>
          <p className="text-[15px] text-muted-foreground leading-[1.6] max-w-3xl">
            These links point to synthetic demonstration profiles in our prototype
            catalogue to illustrate how component categories map onto workflow stages.
            They do not claim verified live vendor integrations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-border -mt-px -ml-px">
          {relatedDemoProfiles.map(({ product, workflowRole, illustrativeUsage }) => (
            <div
              key={product.slug}
              className="border-r border-b border-border bg-surface p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <Badge
                    variant="outline"
                    className="rounded-sm border-border bg-muted/40 text-[13px] font-normal text-foreground"
                  >
                    {product.category}
                  </Badge>
                  <span className="text-[13px] font-mono text-amber-900">
                    Synthetic Demo
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ProductLogo slug={product.slug} name={product.name} size="sm" />
                  <h3 className="text-sm font-semibold text-foreground">{product.name}</h3>
                </div>
                <p className="text-[13px] font-medium text-primary">{workflowRole}</p>
                <p className="text-[13px] text-muted-foreground leading-relaxed">
                  {illustrativeUsage}
                </p>
              </div>

              {publishedSlugSet.has(product.slug) ? (
                <Link
                  href={`/software/${product.slug}`}
                  className="inline-flex min-h-6 items-center gap-1 text-[13px] font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm w-fit"
                >
                  <span>Inspect product profile</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              ) : (
                <span className="inline-flex items-center text-[13px] font-medium text-muted-foreground">
                  Synthetic role reference (unpublished demo profile)
                </span>
              )}
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
