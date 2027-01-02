import type { PrototypeDemoVerificationMeta } from '@/lib/prototype/demo-catalogue';
import { Badge } from '@/components/ui/badge';
import { VendorContactPathway } from '@/components/governance/vendor-contact-pathway';
import { ExternalLink, ShieldAlert, ShieldCheck } from 'lucide-react';

interface ProductVerificationSectionProps {
  isDemoMode: boolean;
  lastCheckedAt: string;
  availabilityBadge: string;
  sourceAttribution: string;
  officialReferenceUrl?: string | null;
  sourceUrls?: string[];
  verificationMeta?: PrototypeDemoVerificationMeta | null;
  productName?: string;
  productSlug?: string;
}

export function ProductVerificationSection({
  isDemoMode,
  lastCheckedAt,
  availabilityBadge,
  sourceAttribution,
  officialReferenceUrl,
  sourceUrls,
  verificationMeta,
  productName,
  productSlug,
}: ProductVerificationSectionProps) {
  const missingFields = verificationMeta?.missing_fields ?? [];
  const publicSourceUrls = (sourceUrls ?? []).filter((url) => /^https?:\/\//i.test(url));

  return (
    <section aria-labelledby="verification-heading" className="space-y-6">
      <div className="border border-border bg-surface">
        <div className="flex items-center justify-between gap-3 flex-wrap border-b border-border bg-muted/20 px-5 sm:px-6 py-4">
          <h2
            id="verification-heading"
            className="text-2xl font-bold tracking-tight leading-[1.2] text-foreground flex items-center gap-2"
          >
            {isDemoMode ? (
              <ShieldAlert className="h-5 w-5 text-amber-800 shrink-0" aria-hidden="true" />
            ) : (
              <ShieldCheck className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
            )}
            Source &amp; Verification Transparency
          </h2>
          <Badge
            variant="outline"
            className="rounded-sm border-border bg-surface text-[13px] font-medium text-foreground"
          >
            {availabilityBadge}
          </Badge>
        </div>

        <div className="space-y-5 p-5 sm:p-6 text-[15px] leading-[1.6]">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="space-y-1">
              <dt className="text-[13px] font-mono font-medium uppercase tracking-wide leading-[1.4] text-muted-foreground">
                Last Checked Date
              </dt>
              <dd className="font-mono text-foreground">{lastCheckedAt}</dd>
            </div>
            <div className="space-y-1">
              <dt className="text-[13px] font-mono font-medium uppercase tracking-wide leading-[1.4] text-muted-foreground">
                Source Attribution
              </dt>
              <dd className="text-foreground">{sourceAttribution}</dd>
            </div>
            <div className="space-y-1">
              <dt className="text-[13px] font-mono font-medium uppercase tracking-wide leading-[1.4] text-muted-foreground">
                Reference Link
              </dt>
              <dd>
                {officialReferenceUrl ? (
                  <a
                    href={officialReferenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-7 items-center gap-1 text-primary hover:underline break-all"
                  >
                    <span>{isDemoMode ? 'Illustrative demo reference' : 'Official product docs'}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-muted-foreground">Unavailable</span>
                )}
              </dd>
            </div>
          </dl>

          {publicSourceUrls.length > 0 && (
            <div className="pt-4 border-t border-border/70 space-y-2 text-[13px] leading-[1.4]">
              <div className="font-mono text-[13px] font-medium uppercase tracking-wide text-muted-foreground">
                Traceable Public Sources ({publicSourceUrls.length})
              </div>
              <ul className="space-y-1.5">
                {publicSourceUrls.map((url) => (
                  <li key={url}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-7 items-center gap-1 text-primary hover:underline break-all"
                    >
                      <span>{url}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {missingFields.length > 0 && (
            <div className="border border-amber-700/30 bg-amber-50/50 p-4 text-[13px] leading-[1.5] space-y-1.5">
              <div className="font-medium text-amber-950">
                Unverified or Missing Fields ({missingFields.length})
              </div>
              <ul className="list-disc list-inside text-amber-950/80 space-y-0.5">
                {missingFields.map((field) => (
                  <li key={field}>{field}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <VendorContactPathway
        variant="panel"
        productName={productName}
        productSlug={productSlug}
        isDemoMode={isDemoMode}
      />
    </section>
  );
}
