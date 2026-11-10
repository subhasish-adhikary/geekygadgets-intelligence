import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeading } from "@/components/layout/page-heading";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, GitFork } from "lucide-react";

interface WorkflowDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: WorkflowDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `Workflow Blueprint: ${slug}`,
    description: `Implementation architecture, tool dependencies, and failure modes for ${slug}.`,
  };
}

export default async function WorkflowDetailPage({
  params,
}: WorkflowDetailPageProps) {
  const { slug } = await params;

  return (
    <div className="py-8 md:py-12">
      <PageContainer>
        <div className="mb-6">
          <Button asChild variant="ghost" size="sm" className="gap-1.5 text-muted-foreground hover:text-foreground">
            <Link href="/workflows">
              <ArrowLeft className="h-4 w-4" />
              Back to Workflow Library
            </Link>
          </Button>
        </div>

        <PageHeading
          eyebrow="Workflow Blueprint Shell"
          title={`Blueprint: ${slug}`}
          description="Detailed technical architecture, tool dependencies, and execution steps."
        />

        <Card className="border-border bg-surface shadow-sm">
          <CardHeader className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant="prototype" className="text-xs">
                BLUEPRINT IN PREPARATION
              </Badge>
              <span className="text-xs font-mono text-muted-foreground">
                Slug: {slug}
              </span>
            </div>
            <CardTitle className="text-xl font-semibold text-foreground">
              Implementation Blueprint Pending
            </CardTitle>
            <CardDescription className="text-sm text-muted-foreground leading-relaxed">
              This workflow blueprint shell is designed to present end-to-end implementation
              steps once hands-on integration testing is completed during Phase 5.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="rounded-md border border-border bg-muted/40 p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <GitFork className="h-4 w-4 text-primary" />
                <span>Planned Blueprint Specifications</span>
              </div>
              <ul className="text-xs space-y-1.5 list-disc list-inside text-muted-foreground">
                <li>Problem definition and expected operational outcome</li>
                <li>Participating tools, minimum required plans, and licensing costs</li>
                <li>Step-by-step trigger, action, and payload transformation logic</li>
                <li>Known edge cases, sync latency thresholds, and failure recovery protocols</li>
                <li>Pre-flight testing checklist before production deployment</li>
              </ul>
            </div>

            <p className="text-xs text-muted-foreground italic">
              Blueprints will only be published after verification in live test environments.
            </p>
          </CardContent>
        </Card>
      </PageContainer>
    </div>
  );
}

