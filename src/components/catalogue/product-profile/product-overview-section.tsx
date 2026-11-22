import * as React from 'react';
import { Target, Users, HelpCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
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
    <section aria-labelledby="overview-heading" className="space-y-6">
      <div className="flex items-center gap-2">
        <h2 id="overview-heading" className="text-xl font-semibold tracking-tight text-foreground">
          Capabilities & Target Fit
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Primary Use Cases Card */}
        <Card className="border-border bg-card shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2 text-foreground">
              <Target className="h-4 w-4 text-primary" />
              <span>Primary Use Cases</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {hasUseCases ? (
              <div className="flex flex-wrap gap-2">
                {product.primary_use_cases!.map((useCase) => (
                  <Badge
                    key={useCase}
                    variant="secondary"
                    className="text-xs py-1 px-2.5 font-normal"
                  >
                    {useCase}
                  </Badge>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground italic py-1">
                <HelpCircle className="h-3.5 w-3.5" />
                <span>Primary use cases not documented.</span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Target Customer Segments Card */}
        <Card className="border-border bg-card shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2 text-foreground">
              <Users className="h-4 w-4 text-primary" />
              <span>Target Customer Segments</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {hasSegments ? (
              <div className="flex flex-wrap gap-2">
                {product.target_customer_segments!.map((segment) => (
                  <Badge
                    key={segment}
                    variant="outline"
                    className="text-xs py-1 px-2.5 font-normal"
                  >
                    {segment}
                  </Badge>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground italic py-1">
                <HelpCircle className="h-3.5 w-3.5" />
                <span>Target customer segments not documented.</span>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
