import type { PublicIntegration } from '@/types/catalogue';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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

export function ProductIntegrationsSection({
  integrations,
  productName,
}: ProductIntegrationsSectionProps) {
  return (
    <section aria-labelledby="integrations-heading">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <CardTitle id="integrations-heading" className="text-lg flex items-center gap-2">
              <Link2 className="h-4 w-4 text-primary" aria-hidden="true" />
              Documented Integrations
            </CardTitle>
            <Badge variant="outline">
              {integrations.length} documented{' '}
              {integrations.length === 1 ? 'connection' : 'connections'}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          {integrations.length === 0 ? (
            <div className="rounded-md border border-dashed border-border bg-surface/50 p-4 flex items-start gap-2.5 text-sm text-muted-foreground">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-muted-foreground" aria-hidden="true" />
              <p>
                No verified or documented integration records are currently listed for{' '}
                {productName}. Integration compatibility must be confirmed manually before stack
                adoption.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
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

                return (
                  <div
                    key={`${intItem.product_slug}-${target}-${intItem.integration_type ?? 'unknown'}`}
                    className="rounded-md border border-border bg-surface p-3.5 space-y-2 text-sm"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="font-medium text-foreground">{target}</span>
                      <Badge variant="secondary" className="text-xs">
                        {mechanismLabel}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span>Flow: {directionLabel}</span>
                      <span>Trigger: {triggerLabel}</span>
                      <span>
                        Plan tier: {intItem.plan_dependency ? intItem.plan_dependency : 'Not specified'}
                      </span>
                      <span>
                        Status:{' '}
                        {intItem.verification_status?.toLowerCase() === 'verified'
                          ? 'Verified'
                          : intItem.verification_status === 'Vendor-claimed'
                          ? 'Vendor-claimed'
                          : intItem.verification_status || 'Unverified'}
                      </span>
                    </div>
                    {intItem.api_documentation_url && (
                      <div className="pt-1">
                        {isPlaceholderDocUrl ? (
                          <span className="inline-flex items-center text-[11px] font-mono text-muted-foreground">
                            Illustrative demo reference URL (non-resolvable placeholder)
                          </span>
                        ) : (
                          <a
                            href={intItem.api_documentation_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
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
        </CardContent>
      </Card>
    </section>
  );
}
