import * as React from 'react';
import { Clock, Users } from 'lucide-react';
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
        <h2
          id="pricing-plans-heading"
          className="text-2xl font-bold tracking-tight leading-[1.2] text-foreground"
        >
          Pricing Plans
        </h2>
        <div className="border border-border bg-surface p-8 text-center text-[15px] leading-[1.6] text-muted-foreground">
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
    <section aria-labelledby="pricing-plans-heading" className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div className="space-y-1">
          <h2
            id="pricing-plans-heading"
            className="text-2xl font-bold tracking-tight leading-[1.2] text-foreground"
          >
            Pricing Plans
          </h2>
          <p className="text-[15px] leading-[1.6] text-muted-foreground">
            Published pricing tiers and terms documented in native listed currency without assumed FX conversion.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[13px]">
          {documentedCurrencies.length > 0 && (
            <Badge
              variant="outline"
              className="rounded-sm border-border bg-surface font-mono text-[13px] font-medium text-foreground"
            >
              Currency: {documentedCurrencies.join(', ')}
            </Badge>
          )}
          {quoteOnlyCount > 0 && (
            <Badge
              variant="outline"
              className="rounded-sm border-amber-700/35 bg-amber-50 text-[13px] font-medium text-amber-900"
            >
              {quoteOnlyCount} quote-based tier{quoteOnlyCount === 1 ? '' : 's'}
            </Badge>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-border bg-surface">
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
            <article
              key={`${plan.plan_name}-${idx}`}
              className="flex flex-col justify-between border-r border-b border-border bg-surface"
            >
              <div className="space-y-3 p-5 sm:p-6">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold tracking-tight leading-[1.25] text-foreground">
                    {plan.plan_name}
                  </h3>
                  {pricingStatusLabel && (isNumeric || !isQuoteTier) && (
                    <Badge
                      variant="outline"
                      className="rounded-sm border-border bg-muted/40 text-[13px] font-medium shrink-0 text-muted-foreground"
                    >
                      {pricingStatusLabel}
                    </Badge>
                  )}
                </div>

                {/* Price Display */}
                <div className="pt-1 tabular-nums">
                  {isFree ? (
                    <span className="font-mono text-2xl font-bold text-foreground">Free</span>
                  ) : isPaid ? (
                    <div className="flex flex-wrap items-baseline gap-1.5">
                      {hasCurrency ? (
                        <span className="font-mono text-2xl font-bold text-foreground">
                          {formatCurrency(plan.currency)}
                          {plan.listed_price!.toLocaleString('en-US')}
                        </span>
                      ) : (
                        <span className="flex flex-wrap items-baseline gap-1.5">
                          <span className="font-mono text-2xl font-bold text-foreground">
                            {plan.listed_price!.toLocaleString('en-US')}
                          </span>
                          <span className="text-[13px] font-normal text-muted-foreground">
                            (currency not documented)
                          </span>
                        </span>
                      )}
                      {billingSuffix && (
                        <span className="text-[13px] text-muted-foreground">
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
              </div>

              <div className="space-y-2.5 border-t border-border/70 bg-muted/20 p-5 sm:px-6 text-[13px] leading-[1.5]">
                {/* Contract Commitment */}
                {plan.annual_commitment === true && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Annual commitment required</span>
                  </div>
                )}
                {plan.annual_commitment === false && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>No annual commitment</span>
                  </div>
                )}

                {/* Minimum Seats */}
                {typeof plan.minimum_seats === 'number' && plan.minimum_seats !== null && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      Minimum {plan.minimum_seats} {plan.minimum_seats === 1 ? 'seat' : 'seats'}
                    </span>
                  </div>
                )}

                {/* Usage Limits */}
                {plan.usage_limits?.trim() && (
                  <div className="pt-1.5 border-t border-border/60 leading-[1.55] text-muted-foreground">
                    <span className="font-medium text-foreground">Usage limits: </span>
                    <span>{plan.usage_limits}</span>
                  </div>
                )}

                {/* Tax Treatment */}
                {plan.tax_treatment?.trim() && (
                  <div className="text-[13px] leading-[1.4] text-muted-foreground">
                    <span className="font-medium text-foreground">Tax treatment: </span>
                    <span>{plan.tax_treatment}</span>
                  </div>
                )}

                {plan.annual_commitment === null &&
                  plan.minimum_seats === null &&
                  !plan.usage_limits?.trim() &&
                  !plan.tax_treatment?.trim() && (
                    <p className="text-muted-foreground">
                      Additional tier terms not documented.
                    </p>
                  )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
