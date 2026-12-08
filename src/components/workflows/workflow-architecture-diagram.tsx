import { ArrowDown, ArrowRight, Radio, Zap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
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
    <section aria-labelledby="workflow-architecture-heading">
      <Card className="border-border bg-surface shadow-sm">
        <CardHeader className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle
              id="workflow-architecture-heading"
              className="text-lg font-semibold text-foreground"
            >
              Architecture &amp; End-to-End Data Flow
            </CardTitle>
            <Badge variant="prototype" className="text-xs">
              Illustrative Schematic (Synthetic)
            </Badge>
          </div>
          <CardDescription className="text-xs text-muted-foreground leading-relaxed">
            {architectureDisclaimer}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-5">
          {/* Trigger Block */}
          <div className="rounded-md border border-primary/25 bg-primary/5 p-3.5 flex flex-col sm:flex-row sm:items-center gap-2.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary shrink-0">
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Workflow Trigger</span>
            </div>
            <p className="text-xs text-foreground leading-relaxed">{triggerSummary}</p>
          </div>

          {/* Responsive Stage-by-Stage Diagram */}
          <figure className="space-y-3" aria-label="Six-stage inbound GTM workflow diagram">
            <ol className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {stages.map((stage, idx) => {
                const hasNextStage = idx < stages.length - 1;
                return (
                  <li
                    key={stage.id}
                    className="relative flex flex-col rounded-lg border border-border bg-background p-4 gap-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex shrink-0 whitespace-nowrap items-center rounded bg-muted px-2 py-0.5 text-[11px] font-mono font-semibold text-primary">
                        Stage 0{stage.stageNumber}
                      </span>
                      <Badge
                        variant="outline"
                        className="text-[11px] font-normal text-muted-foreground whitespace-normal text-right"
                      >
                        {stage.categoryRole}
                      </Badge>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-sm font-semibold text-foreground leading-snug">
                        {stage.title}
                      </h3>
                      <p className="text-xs font-mono text-muted-foreground">
                        {stage.actorSystem}
                      </p>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed flex-1">
                      {stage.actionSummary}
                    </p>

                    <div className="pt-2.5 border-t border-border/60 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <Radio className="h-3 w-3 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                        <span className="text-[11px] font-mono text-foreground break-words">
                          {stage.outputSignal}
                        </span>
                      </div>
                      {hasNextStage ? (
                        <span
                          className="inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground shrink-0"
                          aria-label={`Flows into Stage 0${stage.stageNumber + 1}`}
                        >
                          <ArrowRight className="hidden md:inline h-3.5 w-3.5 text-primary" aria-hidden="true" />
                          <ArrowDown className="md:hidden h-3.5 w-3.5 text-primary" aria-hidden="true" />
                          <span>0{stage.stageNumber + 1}</span>
                        </span>
                      ) : (
                        <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-300 shrink-0">
                          Complete
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
            <figcaption className="text-xs text-muted-foreground">
              Sequential data flow from Stage 01 (Website Enquiry) through Stage 06
              (Funnel Reporting). Retries and fallback routing decouple Stage 02 enrichment
              failures from Stage 03 CRM record creation.
            </figcaption>
          </figure>
        </CardContent>
      </Card>
    </section>
  );
}
