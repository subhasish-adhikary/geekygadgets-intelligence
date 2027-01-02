import Link from 'next/link';
import { FileEdit, Flag, Mail, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export const PUBLIC_GOVERNANCE_EMAIL = 'logicalnerds@aol.com';

export interface VendorContactPathwayProps {
  variant?: 'inline' | 'panel';
  productName?: string;
  productSlug?: string;
  isDemoMode?: boolean;
}

export function buildGovernanceMailto(
  requestType: 'correction' | 'india-evidence' | 'claim-or-removal',
  productName?: string,
  productSlug?: string
): string {
  const scopeLabel = productName
    ? `${productName}${productSlug ? ` (${productSlug})` : ''}`
    : 'GeekyGadgets Intelligence Listing';

  const subjects: Record<typeof requestType, string> = {
    correction: `Factual Correction Request: ${scopeLabel}`,
    'india-evidence': `India Billing / GST / Entity Documentation: ${scopeLabel}`,
    'claim-or-removal': `Vendor Claim or Content Removal Request: ${scopeLabel}`,
  };

  const bodies: Record<typeof requestType, string> = {
    correction: [
      `Listing or Page: ${scopeLabel}`,
      'Official Source URL(s): ',
      'Specific Field(s) Requiring Correction (pricing, API, integrations, etc.): ',
      'Summary of Verification Context: ',
    ].join('\n'),
    'india-evidence': [
      `Listing or Page: ${scopeLabel}`,
      'Official Documentation URL (INR billing, GST invoice, or Indian contracting entity): ',
      'Verified Status Detail: ',
    ].join('\n'),
    'claim-or-removal': [
      `Listing or Page: ${scopeLabel}`,
      'Request Type (Vendor verification contact / Rights concern / Removal): ',
      'Relevant Terms or Authority Reference URL: ',
      'Details: ',
    ].join('\n'),
  };

  const subject = encodeURIComponent(subjects[requestType]);
  const body = encodeURIComponent(bodies[requestType]);
  return `mailto:${PUBLIC_GOVERNANCE_EMAIL}?subject=${subject}&body=${body}`;
}

/**
 * Zero-PII vendor claim, factual correction, and removal contact pathway.
 * Uses direct static mailto links configured per WP-C3 rather than forms or trackers.
 */
export function VendorContactPathway({
  variant = 'inline',
  productName,
  productSlug,
  isDemoMode = false,
}: VendorContactPathwayProps) {
  const correctionHref = buildGovernanceMailto('correction', productName, productSlug);
  const indiaHref = buildGovernanceMailto('india-evidence', productName, productSlug);
  const removalHref = buildGovernanceMailto('claim-or-removal', productName, productSlug);

  if (variant === 'panel') {
    return (
      <Card className="border-border bg-surface shadow-sm">
        <CardHeader className="space-y-2 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="text-lg font-semibold leading-[1.25] flex items-center gap-2 text-foreground">
              <ShieldCheck className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
              <span>Vendor Claim, Correction &amp; Removal Pathway</span>
            </CardTitle>
            <Badge variant="outline" className="text-[13px] font-normal">
              Zero-PII Static Channel
            </Badge>
          </div>
          <CardDescription className="text-[15px] leading-[1.6]">
            {productName
              ? `Direct governance channel for ${productName}${isDemoMode ? ' (currently rendered using a synthetic demonstration fixture)' : ''}. Corrections and removal requests are reviewed against official documentation and applicable terms.`
              : 'Software vendors and Indian SaaS buyers can submit official documentation updates, report pricing or integration inaccuracies, or request rights review and content removal directly via our static governance channel.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="rounded-md border border-border bg-background/60 p-4 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <div className="text-[15px] font-semibold text-foreground flex items-center gap-1.5">
                  <FileEdit className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Report Inaccuracy</span>
                </div>
                <p className="text-[15px] text-muted-foreground leading-[1.6]">
                  Flag outdated pricing tiers, seat floors, API status, or integration details with an official URL.
                </p>
              </div>
              <Button asChild variant="outline" size="sm" className="w-full text-[13px]">
                <a href={correctionHref}>Email factual correction</a>
              </Button>
            </div>

            <div className="rounded-md border border-border bg-background/60 p-4 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <div className="text-[15px] font-semibold text-foreground flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Submit India Billing Proof</span>
                </div>
                <p className="text-[15px] text-muted-foreground leading-[1.6]">
                  Provide public URLs documenting INR billing, GST invoicing, Indian entity contracting, or IST support.
                </p>
              </div>
              <Button asChild variant="outline" size="sm" className="w-full text-[13px]">
                <a href={indiaHref}>Submit India evidence</a>
              </Button>
            </div>

            <div className="rounded-md border border-border bg-background/60 p-4 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <div className="text-[15px] font-semibold text-foreground flex items-center gap-1.5">
                  <Flag className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Rights Concern / Removal</span>
                </div>
                <p className="text-[15px] text-muted-foreground leading-[1.6]">
                  Request vendor verification review, assert terms restrictions, or ask for listing removal.
                </p>
              </div>
              <Button asChild variant="outline" size="sm" className="w-full text-[13px]">
                <a href={removalHref}>Request claim or removal</a>
              </Button>
            </div>
          </div>

          <div className="pt-2 border-t border-border/60 flex flex-wrap items-center justify-between gap-2 text-[13px] leading-[1.4] text-muted-foreground">
            <span>
              Governance desk:{' '}
              <a
                href={`mailto:${PUBLIC_GOVERNANCE_EMAIL}`}
                className="font-mono text-foreground underline underline-offset-4 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              >
                {PUBLIC_GOVERNANCE_EMAIL}
              </a>
            </span>
            <Link
              href="/corrections"
              className="inline-flex min-h-7 items-center font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              Read verification &amp; takedown process &rarr;
            </Link>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-surface p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-[15px] font-semibold text-foreground">
          <Mail className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
          <span>
            {productName
              ? `Vendor Claims, Corrections & Removal (${productName})`
              : 'Vendor Claims, Factual Corrections & Removal Requests'}
          </span>
        </div>
        <p className="text-[15px] text-muted-foreground leading-[1.6]">
          Editorial independence applies strictly — commercial terms never alter evaluation facts, and unverified attributes remain withheld rather than estimated.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <Button asChild variant="outline" size="sm" className="text-[13px]">
          <a href={correctionHref}>Report inaccuracy</a>
        </Button>
        <Button asChild variant="outline" size="sm" className="text-[13px]">
          <a href={removalHref}>Claim or request removal</a>
        </Button>
        <Button asChild variant="ghost" size="sm" className="text-[13px] text-primary">
          <Link href="/corrections">Process details</Link>
        </Button>
      </div>
    </div>
  );
}
