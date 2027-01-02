import type { PublicIntegration } from '@/types/catalogue';
import { Badge } from '@/components/ui/badge';
import {
  formatIntegrationMechanism,
  formatTriggerModel,
  isExampleDemoUrl,
} from '@/lib/catalogue/labels';
import { Link2, AlertCircle, ExternalLink } from 'lucide-react';

interface ProductIntegrationsSectionProps {
  integrations: PublicIntegration[];
  productName: string;
}

const DIRECTION_LABELS: Record<string, string> = {
  bidirectional: 'Bi-directional sync',
  inbound: 'Inbound only',
  outbound: 'Outbound only',
};

function getVerificationBadge(status: string | null | undefined) {
  const normalized = status?.trim().toLowerCase();
  if (normalized === 'verified') {
    return {
      label: 'Verified',
      className: 'border-emerald-700/35 bg-emerald-50 text-emerald-900',
    };
  }
  if (normalized === 'vendor-claimed') {
    return {
      label: 'Vendor-claimed',
      className: 'border-amber-700/35 bg-amber-50 text-amber-900',
    };
  }
  return {
    label: status?.trim() || 'Unverified',
    className: 'border-slate-300 bg-slate-100 text-slate-700',
  };
}

export function ProductIntegrationsSection({
  integrations,
  productName,
}: ProductIntegrationsSectionProps) {
  return (
    <section aria-labelledby="integrations-heading" className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div className="space-y-1">
          <h2
            id="integrations-heading"
            className="text-2xl font-bold tracking-tight leading-[1.2] text-foreground flex items-center gap-2"
          >
            <Link2 className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
            Documented Integrations
          </h2>
          <p className="text-[15px] leading-[1.6] text-muted-foreground">
            Recorded connections preserve their verification status without assuming native parity.
          </p>
        </div>
        <Badge
          variant="outline"
          className="rounded-sm border-border bg-surface font-mono text-[13px] font-medium text-foreground w-fit"
        >
          {integrations.length} documented{' '}
          {integrations.length === 1 ? 'connection' : 'connections'}
        </Badge>
      </div>

      {integrations.length === 0 ? (
        <div className="border border-dashed border-border bg-surface p-6 flex items-start gap-2.5 text-[15px] leading-[1.6] text-muted-foreground">
          <AlertCircle className="h-4 w-4 shrink-0 mt-1 text-muted-foreground" aria-hidden="true" />
          <p>
            No verified or documented integration records are currently listed for{' '}
            {productName}. Integration compatibility must be confirmed manually before stack
            adoption.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-border bg-surface">
          {integrations.map((intItem) => {
            const target = intItem.target_product_name || intItem.target_name;
            const mechanismLabel = formatIntegrationMechanism(intItem.integration_type);
            const triggerLabel = formatTriggerModel(intItem.trigger_model);
            const directionLabel =
              (intItem.data_flow_direction &&
                DIRECTION_LABELS[intItem.data_flow_direction.toLowerCase()]) ||
              intItem.data_flow_direction ||
              'Direction unknown';
            const isPlaceholderDocUrl = isExampleDemoUrl(intItem.api_documentation_url);
            const verificationBadge = getVerificationBadge(intItem.verification_status);

            return (
              <div
                key={`${intItem.product_slug}-${target}-${intItem.integration_type ?? 'unknown'}`}
                className="border-r border-b border-border bg-surface p-5 space-y-3 text-[15px]"
              >
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <span className="font-semibold text-foreground">{target}</span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge
                      variant="outline"
                      className="rounded-sm border-border bg-muted/40 text-[13px] font-medium text-foreground"
                    >
                      {mechanismLabel}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={`rounded-sm text-[13px] font-medium ${verificationBadge.className}`}
                    >
                      {verificationBadge.label}
                    </Badge>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-[13px] leading-[1.5] text-muted-foreground">
                  <span>
                    Flow: <strong className="font-medium text-foreground">{directionLabel}</strong>
                  </span>
                  <span>
                    Trigger: {triggerLabel}
                  </span>
                  <span className="sm:col-span-2">
                    Plan tier:{' '}
                    <strong className="font-medium text-foreground">
                      {intItem.plan_dependency ? intItem.plan_dependency : 'Not specified'}
                    </strong>
                  </span>
                </div>
                {intItem.api_documentation_url && (
                  <div className="pt-1 border-t border-border/60">
                    {isPlaceholderDocUrl ? (
                      <span className="inline-flex items-center text-[13px] font-mono leading-[1.4] text-muted-foreground">
                        Illustrative demo reference URL (non-resolvable placeholder)
                      </span>
                    ) : (
                      <a
                        href={intItem.api_documentation_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-7 items-center gap-1 text-[13px] leading-[1.4] font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                      >
                        <span>Integration documentation</span>
                        <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
