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
        className="rounded-lg border border-border bg-surface p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs"
      >
        <div className="flex items-start gap-3">
          <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-semibold text-foreground uppercase tracking-wide">
              Verified Public Catalogue Scope
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Showing affirmatively cleared fields verified against official public vendor
              documentation. Any withheld or unavailable attributes are labelled explicitly.
            </p>
          </div>
        </div>
        <Link
          href="/corrections"
          className="font-medium text-primary hover:underline shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
        >
          Corrections &amp; removal pathway
        </Link>
      </div>
    );
  }

  return (
    <div
      role="note"
      className="rounded-lg border border-amber-500/40 bg-amber-50/70 p-4 flex flex-col md:flex-row md:items-start md:justify-between gap-3 text-xs"
    >
      <div className="flex items-start gap-3">
        <ShieldAlert
          className="h-4 w-4 text-amber-800 shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-semibold text-foreground uppercase tracking-wide">
              {headline ?? copy.headline}
            </p>
            <Badge variant="prototype" className="text-[10px] py-0 px-1.5">
              SYNTHETIC FIXTURES · 0 LIVE VENDORS
            </Badge>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            {description ?? copy.description}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3 md:shrink-0 pl-7 md:pl-0">
        <Link
          href="/corrections"
          className="font-medium text-primary hover:underline whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
        >
          Vendor claims &amp; removal &rarr;
        </Link>
      </div>
    </div>
  );
}
