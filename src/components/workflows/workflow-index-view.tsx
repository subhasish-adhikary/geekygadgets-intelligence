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
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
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
    <div className="space-y-10">
      {/* Synthetic Prototype Disclosure Banner */}
      <div
        role="note"
        aria-label="Synthetic workflow prototype notice"
        className="rounded-lg border border-amber-500/40 bg-amber-50/60 dark:bg-amber-950/20 p-4 flex items-start gap-3 text-xs"
      >
        <ShieldAlert
          className="h-4 w-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="space-y-1">
          <p className="font-semibold text-foreground uppercase tracking-wide">
            Synthetic Workflow Prototype Active
          </p>
          <p className="text-muted-foreground leading-relaxed">
            This module currently publishes{' '}
            <strong className="font-medium text-foreground">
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
      <section aria-labelledby="available-workflows-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2
              id="available-workflows-heading"
              className="text-lg font-semibold tracking-tight text-foreground"
            >
              Available Prototype Blueprint
            </h2>
            <p className="text-xs text-muted-foreground">
              Bounded first slice demonstrating end-to-end inbound GTM execution logic.
            </p>
          </div>
          <Badge variant="outline" className="w-fit text-xs font-mono">
            {workflows.length} Active Synthetic Blueprint
          </Badge>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {workflows.map((workflow) => (
            <article key={workflow.slug}>
              <Card className="border-border bg-surface shadow-sm">
                <CardHeader className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="prototype" className="text-xs">
                      {workflow.prototypeBadgeLabel}
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="text-xs border-emerald-500/20 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
                    >
                      Available for Walkthrough
                    </Badge>
                    <Badge variant="outline" className="text-xs gap-1 font-normal">
                      <Layers className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
                      <span>{workflow.stages.length} Process Stages</span>
                    </Badge>
                    <Badge variant="outline" className="text-xs gap-1 font-normal">
                      <Clock className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
                      <span>Indicative Complexity: {workflow.indicativeComplexity}</span>
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <CardTitle className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                      <Link
                        href={`/workflows/${workflow.slug}`}
                        className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                      >
                        {workflow.title}
                      </Link>
                    </CardTitle>
                    <CardDescription className="text-sm text-muted-foreground leading-relaxed max-w-3xl">
                      {workflow.summary}
                    </CardDescription>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Objective & Intended User */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-md border border-border bg-muted/30 p-4 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-foreground">
                        <WorkflowIcon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        <span>Business Objective</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {workflow.businessObjective}
                      </p>
                    </div>

                    <div className="rounded-md border border-border bg-muted/30 p-4 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-foreground">
                        <UserCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        <span>Intended User</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {workflow.intendedUser}
                      </p>
                    </div>
                  </div>

                  {/* 6-Stage Flow Preview */}
                  <div className="space-y-2.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      End-to-End Stage Sequence
                    </p>
                    <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5">
                      {workflow.stages.map((stage) => (
                        <li
                          key={stage.id}
                          className="rounded-md border border-border bg-background p-3 flex flex-col justify-between gap-1.5"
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
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      GTM Categories Involved
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {workflow.categories.map((category) => (
                        <Badge
                          key={category}
                          variant="secondary"
                          className="text-xs font-normal whitespace-normal text-left"
                        >
                          {category}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="border-t border-border/60 pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <p className="text-xs text-muted-foreground">
                    Includes synthetic stage-to-stage data contracts, failure modes,
                    and zero-PII acceptance checks.
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Button asChild size="sm" className="gap-1.5">
                      <Link href={`/workflows/${workflow.slug}`}>
                        <span>Open Blueprint</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline" size="sm">
                      <Link href="/stack-builder">Run Stack Builder</Link>
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            </article>
          ))}
        </div>
      </section>

      {/* Planned Roadmap Workflows (Explicitly Unavailable) */}
      <section aria-labelledby="planned-workflows-heading" className="space-y-4">
        <div className="space-y-1">
          <h2
            id="planned-workflows-heading"
            className="text-lg font-semibold tracking-tight text-foreground"
          >
            Planned Roadmap Workflows (Not Yet Available)
          </h2>
          <p className="text-xs text-muted-foreground max-w-3xl leading-relaxed">
            Future Phase 5 workflow blueprints remain unbuilt until their step-by-step
            assumptions, plan prerequisites, and failure modes are authored and verified.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {plannedSlots.map((slot) => (
            <Card key={slot.id} className="border-dashed border-border bg-muted/20 shadow-none">
              <CardHeader className="pb-2 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="outline" className="text-[11px] font-mono text-muted-foreground">
                    {slot.availabilityLabel}
                  </Badge>
                  <span className="text-[11px] text-muted-foreground font-mono">
                    {slot.targetPhase}
                  </span>
                </div>
                <CardTitle className="text-base font-semibold text-foreground">
                  {slot.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {slot.plannedScopeSummary}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
