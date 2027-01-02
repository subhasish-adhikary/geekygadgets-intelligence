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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { PageHeading } from '@/components/layout/page-heading';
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
    <article className="space-y-8">
      {/* Back navigation */}
      <div>
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="gap-1.5 text-muted-foreground hover:text-foreground -ml-2"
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
        className="rounded-lg border border-amber-500/40 bg-amber-50/60 dark:bg-amber-950/20 p-4 flex items-start gap-3 text-xs"
      >
        <ShieldAlert
          className="h-4 w-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="space-y-1">
          <p className="font-semibold text-foreground uppercase tracking-wide">
            Synthetic Demonstration Blueprint — Illustrative Architecture Only
          </p>
          <p className="text-muted-foreground leading-relaxed">
            This blueprint illustrates GTM workflow mechanics using synthetic
            architecture examples and anonymized payload tokens.{' '}
            <strong className="font-medium text-foreground">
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
          <Badge variant="prototype" className="text-xs">
            {blueprint.prototypeBadgeLabel}
          </Badge>
          <Badge variant="outline" className="text-xs gap-1 font-normal">
            <Clock className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
            <span>Indicative Complexity: {blueprint.indicativeComplexity}</span>
          </Badge>
          <Badge variant="outline" className="text-xs gap-1 font-normal">
            <Layers className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
            <span>{blueprint.stages.length} Process Stages</span>
          </Badge>
          <Badge variant="outline" className="text-xs gap-1 font-mono font-normal text-muted-foreground">
            <span>Last reviewed: {blueprint.lastReviewedDate}</span>
          </Badge>
          <Badge
            variant="secondary"
            className="text-xs border-emerald-500/20 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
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
      </div>

      {/* Section 1: Objective, Outcome, Intended User, Preconditions & Assumptions */}
      <section aria-labelledby="workflow-overview-heading" className="space-y-4">
        <h2 id="workflow-overview-heading" className="sr-only">
          Business Objective, Intended User, Preconditions and Assumptions
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-border bg-surface shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold text-foreground">
                Objective, Expected Outcome &amp; Scope
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground">
                Target operational impact and team persona for this prototype workflow.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="space-y-1">
                <p className="font-semibold uppercase tracking-wider text-muted-foreground">
                  Business Objective
                </p>
                <p className="text-foreground leading-relaxed">
                  {blueprint.businessObjective}
                </p>
              </div>
              <Separator />
              <div className="space-y-1">
                <p className="font-semibold uppercase tracking-wider text-muted-foreground">
                  Expected Outcome
                </p>
                <p className="text-foreground leading-relaxed">
                  {blueprint.expectedOutcome}
                </p>
              </div>
              <Separator />
              <div className="space-y-1">
                <p className="font-semibold uppercase tracking-wider text-muted-foreground">
                  Intended User &amp; Complexity Basis
                </p>
                <p className="text-foreground leading-relaxed">{blueprint.intendedUser}</p>
                <p className="text-muted-foreground leading-relaxed pt-1">
                  {blueprint.complexityRationale}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-surface shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold text-foreground">
                Preconditions &amp; Operational Assumptions
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground">
                Prerequisites and operational boundaries assumed prior to implementation.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="space-y-2">
                <p className="font-semibold uppercase tracking-wider text-muted-foreground">
                  Preconditions
                </p>
                <ul className="space-y-1.5 list-disc list-outside pl-4 text-foreground leading-relaxed">
                  {blueprint.preconditions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <Separator />
              <div className="space-y-2">
                <p className="font-semibold uppercase tracking-wider text-muted-foreground">
                  Assumptions
                </p>
                <ul className="space-y-1.5 list-disc list-outside pl-4 text-muted-foreground leading-relaxed">
                  {blueprint.assumptions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Section 2: Architecture & Data Flow Diagram */}
      <WorkflowArchitectureDiagram
        triggerSummary={blueprint.triggerSummary}
        stages={blueprint.stages}
        architectureDisclaimer={blueprint.architectureDisclaimer}
      />

      {/* Section 3: Data Passed Between Stages (Synthetic Field Examples) */}
      <section aria-labelledby="workflow-data-contracts-heading">
        <Card className="border-border bg-surface shadow-sm">
          <CardHeader className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Database className="h-4 w-4 text-primary" aria-hidden="true" />
                <CardTitle
                  id="workflow-data-contracts-heading"
                  className="text-lg font-semibold text-foreground"
                >
                  Data Passed Between Stages (Synthetic Field Examples)
                </CardTitle>
              </div>
              <Badge variant="outline" className="text-xs font-mono">
                Zero-PII Tokenized Examples
              </Badge>
            </div>
            <CardDescription className="text-xs text-muted-foreground leading-relaxed">
              Minimal data payloads carried between stages. All example fields use
              synthetic identifiers and non-personal domain hints rather than live PII.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {blueprint.dataHandoffs.map((handoff) => (
              <div
                key={handoff.id}
                className="rounded-lg border border-border bg-background p-4 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary" className="text-xs font-mono">
                      Stage 0{handoff.fromStageNumber} → Stage 0{handoff.toStageNumber}
                    </Badge>
                    <span className="text-xs font-medium text-foreground">
                      {handoff.transportMechanism}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  {handoff.payloadPurpose}
                </p>

                <div className="space-y-2 sm:hidden">
                  {handoff.syntheticExampleFields.map((field) => (
                    <div
                      key={field.fieldName}
                      className="rounded border border-border/70 bg-muted/20 p-2.5 text-xs space-y-1"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="font-mono font-medium text-foreground break-all">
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

                <div className="hidden sm:block overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-border text-[11px] uppercase tracking-wider text-muted-foreground">
                        <th scope="col" className="py-2 pr-4 font-semibold">
                          Synthetic Field
                        </th>
                        <th scope="col" className="py-2 pr-4 font-semibold">
                          Example Value
                        </th>
                        <th scope="col" className="py-2 font-semibold">
                          Handling Rule
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {handoff.syntheticExampleFields.map((field) => (
                        <tr key={field.fieldName}>
                          <td className="py-2 pr-4 font-mono text-foreground whitespace-nowrap">
                            {field.fieldName}
                          </td>
                          <td className="py-2 pr-4 font-mono text-primary break-all">
                            {field.syntheticValue}
                          </td>
                          <td className="py-2 text-muted-foreground">
                            {field.fieldRule}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      {/* Section 4: Step-by-Step Implementation Guidance */}
      <section aria-labelledby="workflow-guidance-heading">
        <Card className="border-border bg-surface shadow-sm">
          <CardHeader className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Wrench className="h-4 w-4 text-primary" aria-hidden="true" />
              <CardTitle
                id="workflow-guidance-heading"
                className="text-lg font-semibold text-foreground"
              >
                Step-by-Step Implementation Guidance
              </CardTitle>
            </div>
            <CardDescription className="text-xs text-muted-foreground">
              Recommended build and verification order when configuring this pattern in a
              staging workspace.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <ol className="space-y-4">
              {blueprint.implementationGuidance.map((step) => (
                <li
                  key={step.stepNumber}
                  className="rounded-lg border border-border bg-background p-4 space-y-2"
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-mono font-semibold text-primary">
                      {step.stepNumber}
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="text-sm font-semibold text-foreground">
                        {step.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {step.guidance}
                      </p>
                      <p className="text-xs text-foreground/90 bg-muted/40 rounded px-2.5 py-1.5 border border-border/60">
                        <span className="font-semibold">Sandbox check: </span>
                        {step.verificationHint}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </section>

      {/* Section 5: Failure Modes & Recovery Considerations */}
      <section aria-labelledby="workflow-failure-modes-heading">
        <Card className="border-border bg-surface shadow-sm">
          <CardHeader className="space-y-1.5">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <CardTitle
                id="workflow-failure-modes-heading"
                className="text-lg font-semibold text-foreground"
              >
                Failure Modes &amp; Recovery Considerations
              </CardTitle>
            </div>
            <CardDescription className="text-xs text-muted-foreground">
              Common operational breaks across inbound capture, enrichment, and routing—and
              how to recover cleanly without losing buyer intent.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-3">
            {blueprint.failureModes.map((mode) => (
              <div
                key={mode.id}
                className="rounded-lg border border-border bg-background p-4 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-foreground">
                    {mode.failureScenario}
                  </h3>
                  <Badge variant="outline" className="text-[11px] font-mono">
                    {mode.affectedStage}
                  </Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1">
                  <div className="rounded bg-muted/30 p-2.5 border border-border/50">
                    <p className="font-semibold text-muted-foreground uppercase tracking-wider text-[11px] mb-1">
                      Detection Signal
                    </p>
                    <p className="text-foreground leading-relaxed">{mode.detectionSignal}</p>
                  </div>
                  <div className="rounded bg-muted/30 p-2.5 border border-border/50">
                    <p className="font-semibold text-muted-foreground uppercase tracking-wider text-[11px] mb-1">
                      Recovery &amp; Mitigation
                    </p>
                    <p className="text-foreground leading-relaxed">
                      {mode.recoveryMitigation}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      {/* Section 6: Testing Checklist & Zero-PII Security Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section aria-labelledby="workflow-checklist-heading">
          <Card className="h-full border-border bg-surface shadow-sm">
            <CardHeader className="space-y-1.5">
              <div className="flex items-center gap-2">
                <ClipboardCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                <CardTitle
                  id="workflow-checklist-heading"
                  className="text-base font-semibold text-foreground"
                >
                  Testing &amp; Acceptance Checklist
                </CardTitle>
              </div>
              <CardDescription className="text-xs text-muted-foreground">
                Minimum verification cases to run in sandbox before go-live.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-3">
              {blueprint.acceptanceChecklist.map((check) => (
                <div
                  key={check.id}
                  className="flex items-start gap-2.5 rounded-md border border-border bg-background p-3 text-xs"
                >
                  <CheckCircle2
                    className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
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
            </CardContent>
          </Card>
        </section>

        <section aria-labelledby="workflow-security-heading">
          <Card className="h-full border-border bg-surface shadow-sm">
            <CardHeader className="space-y-1.5">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-primary" aria-hidden="true" />
                <CardTitle
                  id="workflow-security-heading"
                  className="text-base font-semibold text-foreground"
                >
                  Security &amp; Privacy Considerations (Zero-PII)
                </CardTitle>
              </div>
              <CardDescription className="text-xs text-muted-foreground">
                Guardrails keeping secrets, routing integrity, and personal data isolated.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-3">
              {blueprint.securityAndPrivacyControls.map((control) => (
                <div
                  key={control.id}
                  className="rounded-md border border-border bg-background p-3 text-xs space-y-1"
                >
                  <p className="font-semibold text-foreground">{control.controlArea}</p>
                  <p className="text-muted-foreground leading-relaxed">
                    {control.requirement}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      </div>

      {/* Section 7: Related Synthetic Software Profiles */}
      <section aria-labelledby="workflow-related-software-heading">
        <Card className="border-border bg-surface shadow-sm">
          <CardHeader className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle
                id="workflow-related-software-heading"
                className="text-lg font-semibold text-foreground"
              >
                Related Synthetic Software Profiles
              </CardTitle>
              <Badge variant="prototype" className="text-xs">
                Synthetic Catalogue Fixtures
              </Badge>
            </div>
            <CardDescription className="text-xs text-muted-foreground leading-relaxed">
              These links point to synthetic demonstration profiles in our prototype
              catalogue to illustrate how component categories map onto workflow stages.
              They do not claim verified live vendor integrations.
            </CardDescription>
          </CardHeader>

          <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedDemoProfiles.map(({ product, workflowRole, illustrativeUsage }) => (
              <div
                key={product.slug}
                className="rounded-lg border border-border bg-background p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <Badge variant="secondary" className="text-[11px] font-normal">
                      {product.category}
                    </Badge>
                    <span className="text-[11px] font-mono text-amber-700 dark:text-amber-400">
                      Synthetic Demo
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-foreground">{product.name}</h3>
                  <p className="text-xs font-medium text-primary">{workflowRole}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {illustrativeUsage}
                  </p>
                </div>

                {publishedSlugSet.has(product.slug) ? (
                  <Link
                    href={`/software/${product.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm w-fit"
                  >
                    <span>Inspect product profile</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                ) : (
                  <span className="inline-flex items-center text-xs font-medium text-muted-foreground">
                    Synthetic role reference (unpublished demo profile)
                  </span>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </article>
  );
}
