import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ModulePlaceholderProps {
  moduleName: string;
  statusBadge?: string;
  description: string;
  plannedFeatures: string[];
  plannedPhase?: string;
}

export function ModulePlaceholder({
  moduleName,
  statusBadge = "Planned",
  description,
  plannedFeatures,
  plannedPhase = "Phase 2-4",
}: ModulePlaceholderProps) {
  return (
    <Card className="border-border bg-surface shadow-sm">
      <CardHeader className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="prototype" className="shrink-0 whitespace-nowrap text-xs">
            {statusBadge}
          </Badge>
          <span className="text-xs font-mono text-muted-foreground">
            Target: {plannedPhase}
          </span>
        </div>
        <h2 className="font-semibold leading-none tracking-tight text-xl text-foreground">
          {moduleName} Shell
        </h2>
        <CardDescription className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="rounded-md border border-border bg-muted/40 p-4 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Planned Capabilities
          </h3>
          <ul className="text-xs space-y-2 text-foreground/80">
            {plannedFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span className="text-primary font-bold select-none">&bull;</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-xs text-muted-foreground pt-2 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p>
            No mock records, fabricated ratings, or simulated vendor claims are populated.
          </p>
          <Button asChild variant="outline" size="sm">
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

