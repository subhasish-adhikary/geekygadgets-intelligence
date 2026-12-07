import type { PublicIntegration } from '@/types/catalogue';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link2, AlertCircle } from 'lucide-react';

interface ProductIntegrationsSectionProps {
  integrations: PublicIntegration[];
  productName: string;
}

const MECHANISM_LABELS: Record<string, string> = {
  native: 'Native Integration',
  public_api: 'Public REST / GraphQL API',
  webhook: 'Webhook',
  third_party_connector: 'Third-party Connector',
  custom: 'Custom Build',
};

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
                const mechanismLabel =
                  (intItem.integration_type &&
                    MECHANISM_LABELS[intItem.integration_type.toLowerCase()]) ||
                  intItem.integration_type ||
                  'Mechanism unverified';
                const directionLabel =
                  (intItem.data_flow_direction &&
                    DIRECTION_LABELS[intItem.data_flow_direction.toLowerCase()]) ||
                  intItem.data_flow_direction ||
                  'Direction unknown';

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
                      <span>
                        Plan tier: {intItem.plan_dependency ? intItem.plan_dependency : 'Not specified'}
                      </span>
                      <span>
                        Status:{' '}
                        {intItem.verification_status === 'verified' ? 'Verified' : 'Unverified'}
                      </span>
                    </div>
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
