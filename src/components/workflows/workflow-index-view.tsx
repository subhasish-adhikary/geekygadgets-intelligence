import Link from 'next/link';
import {
  ArrowRight,
  Clock,
  Layers,
  ShieldAlert,
  UserCheck,
  Workflow as WorkflowIcon,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type {
  PlannedWorkflowSlot,
  WorkflowBlueprint,
} from '@/lib/workflows/prototype-workflows';

export interface WorkflowIndexViewProps {
  workflows: readonly WorkflowBlueprint[];
  plannedSlots: readonly PlannedWorkflowSlot[];
}

export function WorkflowIndexView({
  workflows,
  plannedSlots,
}: WorkflowIndexViewProps) {
  return (
    <div className="space-y-12">
      {/* What Workflow Blueprints Are & Why You Need Them */}
      <section
        aria-labelledby="why-workflows-heading"
        className="border border-border bg-surface border-t-2 border-t-primary"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border">
          <div className="lg:col-span-5 p-6 sm:p-8 space-y-2.5">
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-primary">
              Why workflow blueprints matter
            </p>
            <h2
              id="why-workflows-heading"
              className="text-xl font-bold tracking-tight text-foreground"
            >
              Tools alone do not run a GTM process
            </h2>
            <p className="text-[15px] text-muted-foreground leading-relaxed">
              Buying a CRM, enrichment tool, and automation layer does not guarantee leads
              get assigned or followed up. Blueprints map how data moves, what triggers each
              step, where handoffs break, and what to check before building in production.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border bg-muted/15 text-sm">
            <div className="p-5 space-y-1.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                01 · Outcome first
              </p>
              <p className="font-semibold text-foreground">Clear business goal</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                States the operational problem, owner, and target outcome before tools or API steps.
              </p>
            </div>
            <div className="p-5 space-y-1.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                02 · Risk visible
              </p>
              <p className="font-semibold text-foreground">Failure points mapped</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Flags missing fields, retries, rate limits, and routing gaps before leads are lost.
              </p>
            </div>
            <div className="p-5 space-y-1.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                03 · Honest boundary
              </p>
              <p className="font-semibold text-foreground">Illustrative vs documented</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Separates general GTM patterns from verified vendor-specific integration docs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Synthetic Prototype Disclosure Banner */}
      <div
        role="note"
        aria-label="Synthetic workflow prototype notice"
        className="border border-amber-700/35 bg-amber-50 p-4 flex items-start gap-3 text-xs"
      >
        <ShieldAlert
          className="h-4 w-4 text-amber-900 shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="space-y-1">
          <p className="font-semibold text-amber-950 uppercase tracking-wide">
            Synthetic Workflow Prototype Active
          </p>
          <p className="text-amber-950/85 leading-relaxed">
            This module currently publishes{' '}
            <strong className="font-semibold text-amber-950">
              one synthetic demonstration workflow blueprint
            </strong>{' '}
            to illustrate how GeekyGadgets Intelligence bridges recommended software
            stacks to practical implementation steps. Stages, data handoffs, and
            linked demo tools represent illustrative architecture—not verified
            vendor documentation, live connectors, or empirical SLA benchmarks.
          </p>
        </div>
      </div>

      {/* Available Synthetic Workflow Blueprints */}
      <section aria-labelledby="available-workflows-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div className="space-y-1">
            <h2
              id="available-workflows-heading"
              className="text-xl font-bold tracking-tight text-foreground"
            >
              Available Prototype Blueprint
            </h2>
            <p className="text-sm text-muted-foreground">
              Bounded first slice demonstrating end-to-end inbound GTM execution logic.
            </p>
          </div>
          <Badge
            variant="outline"
            className="w-fit rounded-sm border-border bg-surface text-xs font-mono font-medium text-foreground"
          >
            {workflows.length} Active Synthetic Blueprint
          </Badge>
        </div>

        <div className="space-y-6">
          {workflows.map((workflow) => (
            <article
              key={workflow.slug}
              className="border border-border bg-surface border-t-2 border-t-primary"
            >
              <div className="space-y-4 border-b border-border bg-muted/15 p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="prototype" className="rounded-sm text-xs">
                    {workflow.prototypeBadgeLabel}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="rounded-sm border-emerald-700/35 bg-emerald-50 text-xs font-medium text-emerald-900"
                  >
                    Available for Walkthrough
                  </Badge>
                  <Badge
                    variant="outline"
                    className="rounded-sm border-border bg-surface text-xs gap-1 font-normal text-foreground"
                  >
                    <Layers className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
                    <span>{workflow.stages.length} Process Stages</span>
                  </Badge>
                  <Badge
                    variant="outline"
                    className="rounded-sm border-border bg-surface text-xs gap-1 font-normal text-foreground"
                  >
                    <Clock className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
                    <span>Indicative Complexity: {workflow.indicativeComplexity}</span>
                  </Badge>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                    <Link
                      href={`/workflows/${workflow.slug}`}
                      className="inline-flex min-h-6 items-center hover:text-primary hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                    >
                      {workflow.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">
                    {workflow.summary}
                  </p>
                </div>
              </div>

              <div className="divide-y divide-border">
                {/* Objective & Intended User */}
                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
                  <div className="p-6 space-y-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground">
                      <WorkflowIcon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span>Business Objective</span>
                    </div>
                    <p className="text-sm text-foreground leading-relaxed">
                      {workflow.businessObjective}
                    </p>
                  </div>

                  <div className="p-6 space-y-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground">
                      <UserCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span>Intended User</span>
                    </div>
                    <p className="text-sm text-foreground leading-relaxed">
                      {workflow.intendedUser}
                    </p>
                  </div>
                </div>

                {/* 6-Stage Flow Preview */}
                <div className="p-6 space-y-3">
                  <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground">
                    End-to-End Stage Sequence
                  </p>
                  <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 border-t border-l border-border bg-background">
                    {workflow.stages.map((stage) => (
                      <li
                        key={stage.id}
                        className="border-r border-b border-border p-3.5 flex flex-col justify-between gap-2"
                      >
                        <span className="text-[11px] font-mono font-semibold text-primary">
                          Stage 0{stage.stageNumber}
                        </span>
                        <span className="text-xs font-medium text-foreground leading-snug">
                          {stage.title}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Canonical Categories */}
                <div className="p-6 space-y-2.5">
                  <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground">
                    GTM Categories Involved
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {workflow.categories.map((category) => (
                      <Badge
                        key={category}
                        variant="outline"
                        className="rounded-sm border-border bg-muted/40 text-xs font-normal text-foreground whitespace-normal text-left"
                      >
                        {category}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-border bg-muted/20 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <p className="text-xs text-muted-foreground">
                  Includes synthetic stage-to-stage data contracts, failure modes,
                  and zero-PII acceptance checks.
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Button asChild size="sm" className="min-h-9 gap-1.5">
                    <Link href={`/workflows/${workflow.slug}`}>
                      <span>Open Blueprint</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="sm" className="min-h-9 bg-surface">
                    <Link href="/stack-builder">Run Stack Builder</Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Planned Roadmap Workflows (Explicitly Unavailable) */}
      <section aria-labelledby="planned-workflows-heading" className="space-y-4">
        <div className="space-y-1">
          <h2
            id="planned-workflows-heading"
            className="text-xl font-bold tracking-tight text-foreground"
          >
            Planned Roadmap Workflows (Not Yet Available)
          </h2>
          <p className="text-sm text-muted-foreground max-w-3xl leading-relaxed">
            Future Phase 5 workflow blueprints remain unbuilt until their step-by-step
            assumptions, plan prerequisites, and failure modes are authored and verified.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-border border-dashed bg-muted/15">
          {plannedSlots.map((slot) => (
            <div
              key={slot.id}
              className="border-r border-b border-dashed border-border p-5 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge
                  variant="outline"
                  className="rounded-sm border-slate-300 bg-slate-100 text-[11px] font-mono font-medium text-slate-700"
                >
                  {slot.availabilityLabel}
                </Badge>
                <span className="text-[11px] text-muted-foreground font-mono">
                  {slot.targetPhase}
                </span>
              </div>
              <h3 className="text-base font-semibold text-foreground">
                {slot.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {slot.plannedScopeSummary}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
