import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeading } from "@/components/layout/page-heading";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock } from "lucide-react";

interface ProductProfilePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: ProductProfilePageProps): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `Product Profile: ${slug}`,
    description: `Structured evidence profile and pricing evaluation for ${slug}.`,
  };
}

export default async function ProductProfilePage({
  params,
}: ProductProfilePageProps) {
  const { slug } = await params;

  return (
    <div className="py-8 md:py-12">
      <PageContainer>
        <div className="mb-6">
          <Button asChild variant="ghost" size="sm" className="gap-1.5 text-muted-foreground hover:text-foreground">
            <Link href="/software">
              <ArrowLeft className="h-4 w-4" />
              Back to Software Catalogue
            </Link>
          </Button>
        </div>

        <PageHeading
          eyebrow="Product Profile Shell"
          title={`Profile: ${slug}`}
          description="Structured product evaluation, pricing basis, and evidence ledger."
        />

        <Card className="border-border bg-surface shadow-sm">
          <CardHeader className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant="prototype" className="text-xs">
                PROFILE IN PREPARATION
              </Badge>
              <span className="text-xs font-mono text-muted-foreground">
                Slug: {slug}
              </span>
            </div>
            <CardTitle className="text-xl font-semibold text-foreground">
              Verified Data Pending
            </CardTitle>
            <CardDescription className="text-sm text-muted-foreground leading-relaxed">
              This product profile route shell is ready to receive structured vendor data,
              pricing tier records, and sourced verification claims. Real product records
              will be populated during Phase 2 (Data Foundation).
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="rounded-md border border-border bg-muted/40 p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Clock className="h-4 w-4 text-primary" />
                <span>Planned Evidence Ledger Structure</span>
              </div>
              <ul className="text-xs space-y-1.5 list-disc list-inside text-muted-foreground">
                <li>Vendor corporate identity and headquarters location</li>
                <li>Supported GTM motions and primary use cases</li>
                <li>Exact pricing tiers with explicit billing currency and seat minimums</li>
                <li>Native vs third-party integration verification</li>
                <li>India-market fit indicators (GST billing, INR availability, regional support)</li>
                <li>Full audit trail of source URLs, verification dates, and confidence ratings</li>
              </ul>
            </div>

            <p className="text-xs text-muted-foreground italic">
              GeekyGadgets Intelligence does not publish unverified marketing claims or fabricated pricing estimates.
            </p>
          </CardContent>
        </Card>
      </PageContainer>
    </div>
  );
}

