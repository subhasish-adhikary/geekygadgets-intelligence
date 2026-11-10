import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeading } from "@/components/layout/page-heading";
import { ModulePlaceholder } from "@/components/layout/module-placeholder";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "GTM Stack Builder",
  description:
    "Deterministic, rules-based GTM tech stack recommendations based on company context, motion, budget, and integration constraints.",
};

export default function StackBuilderPage() {
  return (
    <div className="py-8 md:py-12 space-y-12">
      <PageContainer>
        <PageHeading
          eyebrow="Module 03 . Flagship"
          title="GTM Stack Builder"
          description="A deterministic recommendation engine designed to assemble cohesive, budget-aware software stacks tailored to your company's growth motion."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Inputs Overview */}
          <Card className="border-border bg-surface">
            <CardHeader className="space-y-1.5">
              <span className="text-xs font-mono font-medium uppercase tracking-wider text-muted-foreground">
                Engine Inputs
              </span>
              <CardTitle className="text-lg font-semibold text-foreground">
                Context & Constraints Collected
              </CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                The parameters that guide deterministic tool selection:
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-xs space-y-2 text-foreground/80 list-disc list-inside">
                <li><strong className="text-foreground">Business Context:</strong> Model, company stage, team size, target geography.</li>
                <li><strong className="text-foreground">GTM Motion:</strong> Inbound, Outbound, Product-Led, Account-Based, or Hybrid.</li>
                <li><strong className="text-foreground">Budget Envelope:</strong> Monthly spend ceiling, billing currency, tax treatment.</li>
                <li><strong className="text-foreground">Existing Stack:</strong> Pre-existing tools to keep and integrate with.</li>
                <li><strong className="text-foreground">Hard Constraints:</strong> Mandatory capabilities, required native integrations, GST invoice requirements.</li>
              </ul>
            </CardContent>
          </Card>

          {/* Outputs Overview */}
          <Card className="border-border bg-surface">
            <CardHeader className="space-y-1.5">
              <span className="text-xs font-mono font-medium uppercase tracking-wider text-muted-foreground">
                Engine Outputs
              </span>
              <CardTitle className="text-lg font-semibold text-foreground">
                Explainable Stack Architecture
              </CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                The structured recommendations produced by the engine:
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-xs space-y-2 text-foreground/80 list-disc list-inside">
                <li><strong className="text-foreground">Role Assignments:</strong> Specific tools assigned to CRM, prospecting, enrichment, engagement, and workflow roles.</li>
                <li><strong className="text-foreground">Three Scenarios:</strong> Lean, Balanced, and Advanced stack options where supported by evidence.</li>
                <li><strong className="text-foreground">True Cost Breakdown:</strong> Itemized monthly software expenditure based on verified plan assumptions.</li>
                <li><strong className="text-foreground">Selection Rationale:</strong> Clear explanations for why each tool fits and what trade-offs exist.</li>
                <li><strong className="text-foreground">Phased Implementation:</strong> Suggested order of software adoption to prevent operational churn.</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <ModulePlaceholder
          moduleName="Interactive Stack Builder"
          statusBadge="Planned for Phase 4"
          plannedPhase="Phase 4 (Stack Builder MVP)"
          description="The interactive wizard and deterministic recommendation engine are planned for Phase 4. Recommendations will be strictly rules-based and explainable without unverified composite scores or fabricated pricing."
          plannedFeatures={[
            "Multi-step context collection wizard with input validation.",
            "Hard constraint gatekeeper enforcing strict budget caps and mandatory capabilities.",
            "Deterministic suitability scoring across functional, integration, budget, and India-market dimensions.",
            "Transparent calculation engine accounting for per-seat pricing, minimum commitments, and FX rates.",
            "Exportable stack evaluation reports for internal RevOps and leadership reviews.",
          ]}
        />
      </PageContainer>
    </div>
  );
}

