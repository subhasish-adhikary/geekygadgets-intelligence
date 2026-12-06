import type { PrototypeDemoVerificationMeta } from '@/lib/prototype/demo-catalogue';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, ShieldAlert, ShieldCheck } from 'lucide-react';

interface ProductVerificationSectionProps {
  isDemoMode: boolean;
  lastCheckedAt: string;
  availabilityBadge: string;
  sourceAttribution: string;
  officialReferenceUrl?: string | null;
  verificationMeta?: PrototypeDemoVerificationMeta | null;
}

export function ProductVerificationSection({
  isDemoMode,
  lastCheckedAt,
  availabilityBadge,
  sourceAttribution,
  officialReferenceUrl,
  verificationMeta,
}: ProductVerificationSectionProps) {
  const missingFields = verificationMeta?.missing_fields ?? [];

  return (
    <section aria-labelledby="verification-heading">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <CardTitle id="verification-heading" className="text-lg flex items-center gap-2">
              {isDemoMode ? (
                <ShieldAlert className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              ) : (
                <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
              )}
              Source &amp; Verification Transparency
            </CardTitle>
            <Badge variant="outline">{availabilityBadge}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-1">
              <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Last Checked Date
              </div>
              <div className="font-mono text-foreground">{lastCheckedAt}</div>
            </div>
            <div className="space-y-1">
              <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Source Attribution
              </div>
              <div className="text-foreground">{sourceAttribution}</div>
            </div>
            <div className="space-y-1">
              <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Reference Link
              </div>
              {officialReferenceUrl ? (
                <a
                  href={officialReferenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:underline break-all"
                >
                  <span>{isDemoMode ? 'Illustrative demo reference' : 'Official product docs'}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <div className="text-muted-foreground">Unavailable</div>
              )}
            </div>
          </div>

          {missingFields.length > 0 && (
            <div className="rounded-md border border-border bg-surface/60 p-3 text-xs space-y-1.5">
              <div className="font-medium text-foreground">
                Unverified or Missing Fields ({missingFields.length})
              </div>
              <ul className="list-disc list-inside text-muted-foreground space-y-0.5">
                {missingFields.map((field) => (
                  <li key={field}>{field}</li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
