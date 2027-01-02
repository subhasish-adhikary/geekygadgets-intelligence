import Link from 'next/link';
import { ShieldAlert, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export interface CatalogueStatusBannerProps {
  isDemoMode: boolean;
  context: 'directory' | 'profile' | 'comparison';
  headline?: string;
  description?: string;
}

const DEFAULT_COPY: Record<
  CatalogueStatusBannerProps['context'],
  { headline: string; description: string }
> = {
  directory: {
    headline: 'Synthetic Demonstration Data Active',
    description:
      'Layer 4 published catalogue clearances currently stand at zero. To let you test discovery, filtering, and evaluation safely, these 6 fixtures represent synthetic demonstration records completely separate from internal research files.',
  },
  profile: {
    headline: 'Synthetic Demonstration Profile',
    description:
      'This profile displays an illustrative demonstration fixture because zero Layer 4 commercial republication clearances are currently active. Data shown is separate from private internal research.',
  },
  comparison: {
    headline: 'Synthetic Demonstration Comparison Mode',
    description:
      'Comparing synthetic demonstration fixtures while Layer 4 public catalogue clearances are at zero. Missing pricing, absent integrations, and unknown India compliance states are surfaced honestly rather than estimated.',
  },
};

/**
 * Explicit disclosure banner distinguishing synthetic demonstration fixtures
 * from Layer 4 cleared real vendor records across catalogue, profile, and compare routes.
 */
export function CatalogueStatusBanner({
  isDemoMode,
  context,
  headline,
  description,
}: CatalogueStatusBannerProps) {
  const copy = DEFAULT_COPY[context];

  if (!isDemoMode) {
    return (
      <div
        role="note"
        className="rounded-lg border border-border bg-surface p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[15px]"
      >
        <div className="flex items-start gap-3">
          <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-1" aria-hidden="true" />
          <div className="space-y-1">
            <p className="text-[13px] font-semibold text-foreground uppercase tracking-wide leading-[1.4]">
              Independent Factual Catalogue
            </p>
            <p className="text-[15px] text-muted-foreground leading-[1.6]">
              Original summaries written from traceable public sources with verification dates.
              Unknown, unverified, or vendor-claimed attributes are labelled explicitly.
            </p>
          </div>
        </div>
        <Link
          href="/corrections"
          className="inline-flex min-h-7 items-center text-[13px] sm:text-sm font-medium text-primary hover:underline shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
        >
          Corrections &amp; removal pathway
        </Link>
      </div>
    );
  }

  return (
    <div
      role="note"
      className="rounded-lg border border-amber-500/40 bg-amber-50/70 p-4 flex flex-col md:flex-row md:items-start md:justify-between gap-3 text-[15px]"
    >
      <div className="flex items-start gap-3">
        <ShieldAlert
          className="h-4 w-4 text-amber-800 shrink-0 mt-1"
          aria-hidden="true"
        />
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[13px] font-semibold text-foreground uppercase tracking-wide leading-[1.4]">
              {headline ?? copy.headline}
            </p>
            <Badge variant="prototype" className="text-[13px] py-0 px-1.5 leading-[1.35]">
              SYNTHETIC FIXTURES · 0 LIVE VENDORS
            </Badge>
          </div>
          <p className="text-[15px] text-muted-foreground leading-[1.6]">
            {description ?? copy.description}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3 md:shrink-0 pl-7 md:pl-0">
        <Link
          href="/corrections"
          className="inline-flex min-h-7 items-center text-[13px] sm:text-sm font-medium text-primary hover:underline whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
        >
          Vendor claims &amp; removal &rarr;
        </Link>
      </div>
    </div>
  );
}
