import { ArrowDown, ArrowRight, Radio, Zap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { WorkflowStage } from '@/lib/workflows/prototype-workflows';

export interface WorkflowArchitectureDiagramProps {
  triggerSummary: string;
  stages: readonly WorkflowStage[];
  architectureDisclaimer: string;
}

export function WorkflowArchitectureDiagram({
  triggerSummary,
  stages,
  architectureDisclaimer,
}: WorkflowArchitectureDiagramProps) {
  return (
    <section aria-labelledby="workflow-architecture-heading" className="border border-border bg-surface">
      <div className="border-b border-border bg-muted/20 p-5 sm:p-6 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            id="workflow-architecture-heading"
            className="text-2xl font-bold tracking-tight leading-[1.2] text-foreground"
          >
            Architecture &amp; End-to-End Data Flow
          </h2>
          <Badge variant="prototype" className="rounded-sm text-[13px]">
            Illustrative Schematic (Synthetic)
          </Badge>
        </div>
        <p className="text-[15px] text-muted-foreground leading-[1.6] max-w-3xl">
          {architectureDisclaimer}
        </p>
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        {/* Trigger Block */}
        <div className="border border-primary/30 bg-accent/40 p-4 flex flex-col sm:flex-row sm:items-center gap-2.5">
          <div className="inline-flex items-center gap-1.5 text-[13px] font-mono font-semibold uppercase tracking-wider leading-[1.4] text-primary shrink-0">
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Workflow Trigger</span>
          </div>
          <p className="text-[15px] text-foreground leading-[1.6]">{triggerSummary}</p>
        </div>

        {/* Responsive Stage-by-Stage Diagram */}
        <figure className="space-y-3" aria-label="Six-stage inbound GTM workflow diagram">
          <ol className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 border-t border-l border-border bg-background">
            {stages.map((stage, idx) => {
              const hasNextStage = idx < stages.length - 1;
              return (
                <li
                  key={stage.id}
                  className="relative flex flex-col border-r border-b border-border p-5 gap-3 bg-surface"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex shrink-0 whitespace-nowrap items-center border border-primary/25 bg-accent/40 px-2 py-0.5 text-[13px] font-mono font-semibold text-primary">
                      Stage 0{stage.stageNumber}
                    </span>
                    <Badge
                      variant="outline"
                      className="rounded-sm text-[13px] font-normal text-muted-foreground whitespace-normal text-right"
                    >
                      {stage.categoryRole}
                    </Badge>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-foreground leading-[1.25]">
                      {stage.title}
                    </h3>
                    <p className="text-[13px] font-mono leading-[1.4] text-muted-foreground">
                      {stage.actorSystem}
                    </p>
                  </div>

                  <p className="text-[15px] text-muted-foreground leading-[1.6] flex-1">
                    {stage.actionSummary}
                  </p>

                  <div className="pt-3 border-t border-border/70 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <Radio className="h-3 w-3 text-emerald-700 shrink-0" aria-hidden="true" />
                      <span className="text-[13px] font-mono text-foreground break-words">
                        {stage.outputSignal}
                      </span>
                    </div>
                    {hasNextStage ? (
                      <span className="inline-flex items-center gap-1 text-[13px] font-mono text-muted-foreground shrink-0">
                        <ArrowRight className="hidden md:inline h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        <ArrowDown className="md:hidden h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        <span className="sr-only">Flows into Stage </span>
                        <span>0{stage.stageNumber + 1}</span>
                      </span>
                    ) : (
                      <span className="text-[13px] font-mono font-medium text-emerald-900 shrink-0">
                        Complete
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
          <figcaption className="text-[13px] text-muted-foreground leading-relaxed">
            Sequential data flow from Stage 01 (Website Enquiry) through Stage 06
            (Funnel Reporting). Retries and fallback routing decouple Stage 02 enrichment
            failures from Stage 03 CRM record creation.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
