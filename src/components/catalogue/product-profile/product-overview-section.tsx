import * as React from 'react';
import { Target, Users, HelpCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { PublicProduct } from '@/types/catalogue';

export interface ProductOverviewSectionProps {
  product: PublicProduct;
}

export function ProductOverviewSection({ product }: ProductOverviewSectionProps) {
  const hasUseCases = Boolean(product.primary_use_cases && product.primary_use_cases.length > 0);
  const hasSegments = Boolean(
    product.target_customer_segments && product.target_customer_segments.length > 0
  );

  return (
    <section aria-labelledby="overview-heading" className="space-y-4">
      <div className="flex items-center gap-2">
        <h2 id="overview-heading" className="text-2xl font-bold tracking-tight leading-[1.2] text-foreground">
          Capabilities &amp; Target Fit
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 border border-border bg-surface divide-y md:divide-y-0 md:divide-x divide-border">
        {/* Primary Use Cases */}
        <div className="p-5 sm:p-6 space-y-3">
          <h3 className="text-[13px] font-mono font-semibold uppercase tracking-wider leading-[1.4] flex items-center gap-2 text-foreground">
            <Target className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
            <span>Primary Use Cases</span>
          </h3>
          {hasUseCases ? (
            <div className="flex flex-wrap gap-2">
              {product.primary_use_cases!.map((useCase) => (
                <Badge
                  key={useCase}
                  variant="secondary"
                  className="text-[13px] py-1 px-2.5 font-normal"
                >
                  {useCase}
                </Badge>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-[15px] text-muted-foreground italic py-1">
              <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Primary use cases not documented.</span>
            </div>
          )}
        </div>

        {/* Target Customer Segments */}
        <div className="p-5 sm:p-6 space-y-3">
          <h3 className="text-[13px] font-mono font-semibold uppercase tracking-wider leading-[1.4] flex items-center gap-2 text-foreground">
            <Users className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
            <span>Target Customer Segments</span>
          </h3>
          {hasSegments ? (
            <div className="flex flex-wrap gap-2">
              {product.target_customer_segments!.map((segment) => (
                <Badge
                  key={segment}
                  variant="outline"
                  className="text-[13px] py-1 px-2.5 font-normal"
                >
                  {segment}
                </Badge>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-[15px] text-muted-foreground italic py-1">
              <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Target customer segments not documented.</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
