import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Database, GitCompare, Layers, Workflow } from "lucide-react";

export default function HomePage() {
  return (
    <div className="py-10 md:py-16 space-y-16">
      {/* Hero Section */}
      <PageContainer>
        <div className="max-w-3xl space-y-6">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-medium tracking-wider uppercase text-muted-foreground">
              GTM Technology Intelligence
            </span>
            <Badge variant="prototype" className="text-[10px]">
              PROTOTYPE
            </Badge>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-[1.15]">
            Discover. Evaluate. Build. Implement.
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            GeekyGadgets Intelligence helps India-based B2B SaaS companies, growth teams,
            and agencies choose go-to-market software, evaluate total cost and fit, design
            practical tech stacks, and implement connected workflows.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button asChild size="default">
              <Link href="/software">
                Explore Software Catalogue
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="default">
              <Link href="/stack-builder">Stack Builder Overview</Link>
            </Button>
          </div>
        </div>
      </PageContainer>

      {/* Product Pillars Section */}
      <PageContainer>
        <div className="space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-mono font-medium uppercase tracking-wider text-muted-foreground">
              Core Pillars
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Four Connected Intelligence Modules
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pillar 1 */}
            <Card className="border-border bg-surface hover:border-slate-300 transition-colors">
              <CardHeader className="space-y-3">
                <div className="p-2 w-fit rounded-md bg-muted text-foreground">
                  <Database className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg font-semibold text-foreground">
                  Software Intelligence
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground leading-relaxed">
                  Structured, evidence-backed profiles across six core GTM categories: CRM
                  and Revenue Operations, Prospecting and Enrichment, Sales Engagement and
                  Outbound, Marketing Automation and ABM, Workflow Automation, and Analytics
                  and Attribution.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <Link
                  href="/software"
                  className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  Explore software catalogue <ArrowRight className="h-3 w-3" />
                </Link>
              </CardContent>
            </Card>

            {/* Pillar 2 */}
            <Card className="border-border bg-surface hover:border-slate-300 transition-colors">
              <CardHeader className="space-y-3">
                <div className="p-2 w-fit rounded-md bg-muted text-foreground">
                  <GitCompare className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg font-semibold text-foreground">
                  Product Comparisons
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground leading-relaxed">
                  Side-by-side product evaluations grounded in verifiable plan limits,
                  pricing assumptions, integration depth, and ideal customer profile fit.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <Link
                  href="/compare"
                  className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  Compare products side by side <ArrowRight className="h-3 w-3" />
                </Link>
              </CardContent>
            </Card>

            {/* Pillar 3 */}
            <Card className="border-border bg-surface hover:border-slate-300 transition-colors">
              <CardHeader className="space-y-3">
                <div className="p-2 w-fit rounded-md bg-muted text-foreground">
                  <Layers className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg font-semibold text-foreground">
                  GTM Stack Builder
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground leading-relaxed">
                  Deterministic, budget-aware stack recommendations based on company stage,
                  sales motion, team headcount, existing software, and hard constraints.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <Link
                  href="/stack-builder"
                  className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  Launch Stack Builder <ArrowRight className="h-3 w-3" />
                </Link>
              </CardContent>
            </Card>

            {/* Pillar 4 */}
            <Card className="border-border bg-surface hover:border-slate-300 transition-colors">
              <CardHeader className="space-y-3">
                <div className="p-2 w-fit rounded-md bg-muted text-foreground">
                  <Workflow className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg font-semibold text-foreground">
                  Workflow Intelligence
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground leading-relaxed">
                  Practical blueprints detailing data flow, required plans, implementation
                  sequences, setup effort, and failure modes across integrated GTM tools.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <Link
                  href="/workflows"
                  className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  View workflow library <ArrowRight className="h-3 w-3" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </PageContainer>

      {/* India-Aware Evaluation Lens Section */}
      <PageContainer>
        <Card className="border-border bg-muted/30">
          <CardHeader className="space-y-2">
            <span className="text-xs font-mono font-medium uppercase tracking-wider text-muted-foreground">
              Evaluation Methodology
            </span>
            <CardTitle className="text-xl font-bold text-foreground">
              The India-Aware Evaluation Lens
            </CardTitle>
            <CardDescription className="text-sm text-muted-foreground leading-relaxed">
              Software decisions for India-based teams often encounter unique operational
              realities that global review sites overlook. Our planned editorial methodology
              is designed to evaluate software across these practical dimensions:
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
              <div className="rounded-md border border-border bg-surface p-4 space-y-1.5">
                <h3 className="text-sm font-semibold text-foreground">
                  Billing Currency & FX Exposure
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Distinguishing vendor-listed INR pricing from USD billing with currency conversion
                  and bank transaction fees.
                </p>
              </div>

              <div className="rounded-md border border-border bg-surface p-4 space-y-1.5">
                <h3 className="text-sm font-semibold text-foreground">
                  GST Invoicing Compliance
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Verifying whether vendors issue valid GST invoices required for Indian input tax
                  credit reconciliation.
                </p>
              </div>

              <div className="rounded-md border border-border bg-surface p-4 space-y-1.5">
                <h3 className="text-sm font-semibold text-foreground">
                  Seat Minimums & True Cost
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Accounting for annual contract commitments, seat floors, and add-on costs before
                  calculating monthly expenditure.
                </p>
              </div>

              <div className="rounded-md border border-border bg-surface p-4 space-y-1.5">
                <h3 className="text-sm font-semibold text-foreground">
                  Regional Support Hours
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Confirming IST working-hour support availability versus US/EU timezone-delayed
                  response times.
                </p>
              </div>

              <div className="rounded-md border border-border bg-surface p-4 space-y-1.5">
                <h3 className="text-sm font-semibold text-foreground">
                  Local & Global Data Coverage
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Evaluating enrichment accuracy for domestic Indian company registries alongside
                  global contact databases.
                </p>
              </div>

              <div className="rounded-md border border-border bg-surface p-4 space-y-1.5">
                <h3 className="text-sm font-semibold text-foreground">
                  Integration Architecture
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Categorizing integration mechanisms as native bidirectional sync, webhook/API,
                  or third-party iPaaS connectors.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </PageContainer>
    </div>
  );
}
