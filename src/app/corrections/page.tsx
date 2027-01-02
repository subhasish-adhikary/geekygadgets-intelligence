import type { Metadata } from 'next';
import Link from 'next/link';
import { PageContainer } from '@/components/layout/page-container';
import { PageHeading } from '@/components/layout/page-heading';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  PUBLIC_GOVERNANCE_EMAIL,
  VendorContactPathway,
} from '@/components/governance/vendor-contact-pathway';
import { getPublishedProducts } from '@/lib/data/catalogue';
import { ArrowRight, CheckCircle2, Lock, Scale, ShieldAlert } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Vendor Claims, Corrections & Removal Pathway',
  description:
    'How software vendors and Indian SaaS practitioners submit official factual updates, challenge inaccurate claims, or request rights-based content removal.',
};

export default function CorrectionsPage() {
  const publishedCount = getPublishedProducts().length;
  return (
    <div className="py-8 md:py-12">
      <PageContainer>
        <PageHeading
          eyebrow="Editorial & Rights Governance"
          title="Vendor Claims, Corrections & Removal"
          description="Transparent static pathways for submitting verifiable official documentation, flagging factual discrepancies, or requesting content removal without user accounts or tracking forms."
        />

        <div className="space-y-8">
          <div
            role="note"
            className="rounded-lg border border-border bg-surface p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[15px]"
          >
            <div className="flex items-start gap-3">
              <Lock className="h-4 w-4 text-primary shrink-0 mt-1" aria-hidden="true" />
              <div className="space-y-1">
                <p className="text-[13px] font-semibold text-foreground uppercase tracking-wide leading-[1.4]">
                  Zero-PII Static Contact Channel &amp; Zero Pay-for-Placement Policy
                </p>
                <p className="text-[15px] text-muted-foreground leading-[1.6]">
                  To uphold strict zero-PII and zero-cookie boundaries, this site collects no web form
                  submissions, analytics cookies, or account logins. All vendor and correction notices
                  go directly to{' '}
                  <span className="font-mono text-foreground">{PUBLIC_GOVERNANCE_EMAIL}</span>.
                </p>
              </div>
            </div>
            <Badge variant="outline" className="w-fit shrink-0 text-[13px]">
              {publishedCount} Published {publishedCount === 1 ? 'Product' : 'Products'}
            </Badge>
          </div>

          <h2 className="text-2xl font-bold tracking-tight leading-[1.2] text-foreground">
            Correction, Verification &amp; Removal Process
          </h2>

          <VendorContactPathway variant="panel" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-border bg-surface">
              <CardHeader className="pb-3">
                <Badge variant="secondary" className="w-fit text-[13px] font-mono mb-2">
                  STEP 01 · NOTICE
                </Badge>
                <CardTitle className="text-lg font-semibold leading-[1.25]">
                  Submit Official Reference
                </CardTitle>
              </CardHeader>
              <CardContent className="text-[15px] text-muted-foreground leading-[1.6] space-y-2.5">
                <p>
                  Send the affected product route or claim together with the public vendor
                  documentation, pricing page, legal entity notice, or terms clause URL.
                </p>
                <p>
                  During prototype operation, listings marked <strong className="text-foreground">Synthetic Demonstration Fixture</strong> use non-commercial placeholder records rather than live vendor claims.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-surface">
              <CardHeader className="pb-3">
                <Badge variant="secondary" className="w-fit text-[13px] font-mono mb-2">
                  STEP 02 · EVIDENCE CHECK
                </Badge>
                <CardTitle className="text-lg font-semibold leading-[1.25]">
                  Verify Against Primary Sources
                </CardTitle>
              </CardHeader>
              <CardContent className="text-[15px] text-muted-foreground leading-[1.6] space-y-2.5">
                <p>
                  Claims are verified strictly against public primary documentation and checked for
                  INR billing, GST invoicing, contracting entities, pricing tiers, and API access.
                </p>
                <p>
                  Undocumented or contradictory attributes are withheld honestly as <strong className="text-foreground">Unknown</strong> or <strong className="text-foreground">Not documented</strong> instead of estimated.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-surface">
              <CardHeader className="pb-3">
                <Badge variant="secondary" className="w-fit text-[13px] font-mono mb-2">
                  STEP 03 · ACTION
                </Badge>
                <CardTitle className="text-lg font-semibold leading-[1.25]">
                  Correct, Withhold, or Remove
                </CardTitle>
              </CardHeader>
              <CardContent className="text-[15px] text-muted-foreground leading-[1.6] space-y-2.5">
                <p>
                  Verified updates enter governance review prior to any public release manifest change.
                  Credible rights concerns or disputed items are withheld or removed upon verification.
                </p>
                <p>
                  Paid sponsorships or vendor outreach never buy higher suitability indicators or override documented caveats.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-border bg-surface">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold leading-[1.25] flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>What Vendors Can Request to Update</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-[15px] text-muted-foreground leading-[1.6] list-disc list-inside">
                  <li>Public pricing plan currencies, seat minimums, and annual commitment terms</li>
                  <li>Indian legal contracting entity details, INR billing availability, and GST invoice issuance</li>
                  <li>Documented public API / webhook documentation URLs and integration mechanisms</li>
                  <li>Data residency regions, IST support hours, and corrections to discontinued plans</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border bg-surface">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold leading-[1.25] flex items-center gap-2">
                  <Scale className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Rights, Terms &amp; Synthetic Fixture Boundaries</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-[15px] text-muted-foreground leading-[1.6]">
                <div className="flex items-start gap-2">
                  <ShieldAlert className="h-4 w-4 text-amber-800 shrink-0 mt-1" aria-hidden="true" />
                  <p>
                    {publishedCount > 0
                      ? `Published catalogue profiles (${publishedCount} active ${
                          publishedCount === 1 ? 'product' : 'products'
                        }) contain independently written summaries grounded in linked public sources with verification dates. Unknown or vendor-claimed attributes are labelled explicitly, and substantiated factual or rights concerns are reviewed and withheld or removed promptly.`
                      : 'No live vendor product profiles are currently published. When profiles are published, they are grounded in linked public sources with verification dates, and substantiated factual or rights concerns are reviewed promptly.'}
                  </p>
                </div>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Button asChild variant="outline" size="sm" className="text-[13px]">
                    <Link href="/software">
                      Inspect Directory
                      <ArrowRight className="h-3.5 w-3.5 ml-1" aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button asChild variant="ghost" size="sm" className="text-[13px]">
                    <Link href="/compare">Compare Workspace</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </PageContainer>
    </div>
  );
}
