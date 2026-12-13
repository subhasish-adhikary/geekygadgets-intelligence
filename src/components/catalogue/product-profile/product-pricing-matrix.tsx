import * as React from 'react';
import { Clock, Users } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { PublicPricingPlan } from '@/types/catalogue';
import { formatCurrency } from '@/lib/catalogue/pricing';
import {
  formatPricingStatusLabel,
  getPrimaryCurrencyLabels,
  isQuoteBasedPricingStatus,
} from '@/lib/catalogue/labels';

export interface ProductPricingMatrixProps {
  plans: PublicPricingPlan[];
}

export function ProductPricingMatrix({ plans }: ProductPricingMatrixProps) {
  if (!plans || plans.length === 0) {
    return (
      <section aria-labelledby="pricing-plans-heading" className="space-y-4">
        <h2 id="pricing-plans-heading" className="text-xl font-bold tracking-tight text-foreground">
          Pricing Plans
        </h2>
        <div className="rounded-lg border border-border bg-card p-6 text-center text-sm text-muted-foreground">
          No published pricing plans are currently available for this product.
        </div>
      </section>
    );
  }

  const documentedCurrencies = getPrimaryCurrencyLabels(plans);
  const quoteOnlyCount = plans.filter((p) =>
    isQuoteBasedPricingStatus(p.pricing_status)
  ).length;

  return (
    <section aria-labelledby="pricing-plans-heading" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div className="space-y-1">
          <h2 id="pricing-plans-heading" className="text-xl font-bold tracking-tight text-foreground">
            Pricing Plans
          </h2>
          <p className="text-sm text-muted-foreground">
            Published pricing tiers and terms documented in native listed currency without assumed FX conversion.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {documentedCurrencies.length > 0 && (
            <Badge variant="outline" className="font-mono text-[11px]">
              Currency: {documentedCurrencies.join(', ')}
            </Badge>
          )}
          {quoteOnlyCount > 0 && (
            <Badge
              variant="outline"
              className="text-[11px] border-amber-500/40 bg-amber-50/60 text-amber-800"
            >
              {quoteOnlyCount} quote-based tier{quoteOnlyCount === 1 ? '' : 's'}
            </Badge>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {plans.map((plan, idx) => {
          const isNumeric = typeof plan.listed_price === 'number' && plan.listed_price !== null;
          const isFree = isNumeric && plan.listed_price === 0;
          const isPaid = isNumeric && (plan.listed_price as number) > 0;
          const hasCurrency = typeof plan.currency === 'string' && plan.currency.trim().length > 0;

          // Billing suffix: preserve interval and basis independently
          const suffixParts: string[] = [];
          if (plan.billing_basis?.trim()) {
            suffixParts.push(plan.billing_basis.trim());
          }
          if (plan.billing_interval?.trim()) {
            suffixParts.push(plan.billing_interval.trim());
          }
          const billingSuffix = suffixParts.join(' / ');

          const isQuoteTier = isQuoteBasedPricingStatus(plan.pricing_status);
          const pricingStatusLabel = formatPricingStatusLabel(plan.pricing_status);

          return (
            <Card
              key={`${plan.plan_name}-${idx}`}
              className="flex flex-col justify-between border-border bg-card shadow-sm"
            >
              <CardHeader className="space-y-3 pb-4">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-lg font-semibold text-foreground">
                    {plan.plan_name}
                  </CardTitle>
                  {pricingStatusLabel && (isNumeric || !isQuoteTier) && (
                    <Badge variant="outline" className="text-[11px] font-normal shrink-0 text-muted-foreground">
                      {pricingStatusLabel}
                    </Badge>
                  )}
                </div>

                {/* Price Display */}
                <div className="pt-1 tabular-nums">
                  {isFree ? (
                    <span className="text-2xl font-bold text-foreground">Free</span>
                  ) : isPaid ? (
                    <div className="flex flex-wrap items-baseline gap-1">
                      {hasCurrency ? (
                        <span className="text-2xl font-bold text-foreground">
                          {formatCurrency(plan.currency)}
                          {plan.listed_price!.toLocaleString('en-US')}
                        </span>
                      ) : (
                        <span className="flex flex-wrap items-baseline gap-1">
                          <span className="text-2xl font-bold text-foreground">
                            {plan.listed_price!.toLocaleString('en-US')}
                          </span>
                          <span className="text-xs font-normal text-muted-foreground">
                            (currency not documented)
                          </span>
                        </span>
                      )}
                      {billingSuffix && (
                        <span className="text-xs text-muted-foreground">
                          / {billingSuffix}
                        </span>
                      )}
                    </div>
                  ) : isQuoteTier ? (
                    <span className="text-base font-semibold text-foreground">
                      Custom / quote-based
                    </span>
                  ) : (
                    <span className="text-base font-semibold text-muted-foreground">
                      Price not listed
                    </span>
                  )}
                </div>
              </CardHeader>

              <CardContent className="space-y-3 text-xs pt-0">
                {/* Contract Commitment */}
                {plan.annual_commitment === true && (
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Annual commitment required</span>
                  </div>
                )}
                {plan.annual_commitment === false && (
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>No annual commitment</span>
                  </div>
                )}

                {/* Minimum Seats */}
                {typeof plan.minimum_seats === 'number' && plan.minimum_seats !== null && (
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      Minimum {plan.minimum_seats} {plan.minimum_seats === 1 ? 'seat' : 'seats'}
                    </span>
                  </div>
                )}

                {/* Usage Limits */}
                {plan.usage_limits?.trim() && (
                  <div className="pt-1 border-t border-border/50 text-muted-foreground">
                    <span className="font-medium text-foreground">Usage limits: </span>
                    <span>{plan.usage_limits}</span>
                  </div>
                )}

                {/* Tax Treatment */}
                {plan.tax_treatment?.trim() && (
                  <div className="text-[11px] text-muted-foreground">
                    <span className="font-medium text-foreground">Tax treatment: </span>
                    <span>{plan.tax_treatment}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
