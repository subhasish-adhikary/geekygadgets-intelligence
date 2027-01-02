'use client';

import * as React from 'react';
import { ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import type { PublicProduct } from '@/types/catalogue';
import {
  BILLING_PREFERENCE_OPTIONS,
  BUDGET_FLEXIBILITY_OPTIONS,
  MAX_COMMITMENT_OPTIONS,
  type BudgetConstraintsDraft,
  type ExplicitDependencyDraft,
  type FxRateDraft,
  type QuantityContextDraft,
} from '@/lib/stack-builder/client-contract';
import { FormField, NativeSelect, buildDescribedBy } from './form-field';

export interface BudgetConstraintsFormProps {
  budget: BudgetConstraintsDraft;
  onBudgetChange: (next: BudgetConstraintsDraft) => void;
  fxRates: FxRateDraft[];
  onFxRatesChange: (next: FxRateDraft[]) => void;
  quantityContexts: QuantityContextDraft[];
  onQuantityContextsChange: (next: QuantityContextDraft[]) => void;
  allowAmortization: boolean;
  onAllowAmortizationChange: (next: boolean) => void;
  explicitDependencies: ExplicitDependencyDraft[];
  onExplicitDependenciesChange: (next: ExplicitDependencyDraft[]) => void;
  publishedProducts: PublicProduct[];
  errors: Record<string, string>;
}

function hasAdvancedBudgetErrors(errors: Record<string, string>): boolean {
  return Object.keys(errors).some(
    (key) =>
      key === 'fx_rates' ||
      key.startsWith('fx_rates.') ||
      key === 'quantity_context_by_slug' ||
      key.startsWith('quantity_context_by_slug.') ||
      key === 'explicit_dependencies' ||
      key.startsWith('explicit_dependencies.') ||
      key === 'allow_annual_to_monthly_amortization'
  );
}

export function BudgetConstraintsForm({
  budget,
  onBudgetChange,
  fxRates,
  onFxRatesChange,
  quantityContexts,
  onQuantityContextsChange,
  allowAmortization,
  onAllowAmortizationChange,
  explicitDependencies,
  onExplicitDependenciesChange,
  publishedProducts,
  errors,
}: BudgetConstraintsFormProps) {
  const [prevErrors, setPrevErrors] = React.useState(errors);
  const [showAdvanced, setShowAdvanced] = React.useState(() =>
    hasAdvancedBudgetErrors(errors)
  );

  if (errors !== prevErrors) {
    setPrevErrors(errors);
    if (hasAdvancedBudgetErrors(errors)) {
      setShowAdvanced(true);
    }
  }

  const updateBudget = <K extends keyof BudgetConstraintsDraft>(
    field: K,
    nextVal: BudgetConstraintsDraft[K]
  ) => {
    onBudgetChange({ ...budget, [field]: nextVal });
  };

  const addFxRate = () => {
    onFxRatesChange([
      ...fxRates,
      {
        id: `fx-${fxRates.length + 1}-${Date.now()}`,
        from_currency: '',
        to_currency: budget.currency || '',
        rate: '',
        source: '',
        as_of_timestamp: new Date().toISOString(),
      },
    ]);
  };

  const addQuantityContext = () => {
    onQuantityContextsChange([
      ...quantityContexts,
      {
        id: `qty-${quantityContexts.length + 1}-${Date.now()}`,
        product_slug: publishedProducts[0]?.slug ?? '',
        confirmed_seats: '',
        confirmed_users: '',
        is_account_total_confirmed: '',
      },
    ]);
  };

  const addExplicitDependency = () => {
    onExplicitDependenciesChange([
      ...explicitDependencies,
      {
        id: `dep-${explicitDependencies.length + 1}-${Date.now()}`,
        prerequisite_action_id: '',
        dependent_action_id: '',
        reason: '',
      },
    ]);
  };

  return (
    <Card className="rounded-none border-border bg-surface shadow-none">
      <CardHeader className="border-b border-border bg-muted/20 pb-4">
        <CardTitle className="text-xl sm:text-2xl leading-[1.2] tracking-tight">Budget &amp; Commercial Constraints</CardTitle>
        <CardDescription>
          Define your monthly spend cap, currency, tax treatment, and contract commitment limits.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5 pt-5">
        <fieldset className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 border-0 p-0 m-0">
          <legend className="sr-only">Budget and Commercial Constraints</legend>

          <FormField
            id="budget-max"
            label="Max Recurring Monthly Budget"
            required
            error={errors['budget.max_recurring_budget']}
          >
            <Input
              id="budget-max"
              type="number"
              min={0}
              step="any"
              placeholder="e.g., 1500 or 120000"
              value={budget.max_recurring_budget}
              onChange={(e) => updateBudget('max_recurring_budget', e.target.value)}
              aria-invalid={Boolean(errors['budget.max_recurring_budget'])}
              aria-describedby={buildDescribedBy(
                'budget-max',
                false,
                Boolean(errors['budget.max_recurring_budget'])
              )}
            />
          </FormField>

          <FormField
            id="budget-currency"
            label="Budget Currency"
            required
            hint="Enter 3-letter currency code (e.g., INR, USD, EUR)."
            error={errors['budget.currency']}
          >
            <>
              <Input
                id="budget-currency"
                type="text"
                list="common-currency-options"
                placeholder="e.g., INR or USD"
                value={budget.currency}
                onChange={(e) => updateBudget('currency', e.target.value)}
                aria-invalid={Boolean(errors['budget.currency'])}
                aria-describedby={buildDescribedBy(
                  'budget-currency',
                  true,
                  Boolean(errors['budget.currency'])
                )}
              />
              <datalist id="common-currency-options">
                <option value="INR" />
                <option value="USD" />
                <option value="EUR" />
                <option value="GBP" />
                <option value="SGD" />
              </datalist>
            </>
          </FormField>

          <FormField
            id="budget-tax"
            label="Tax Treatment"
            required
            error={errors['budget.tax_inclusive']}
          >
            <NativeSelect
              id="budget-tax"
              value={budget.tax_inclusive}
              onChange={(e) =>
                updateBudget(
                  'tax_inclusive',
                  e.target.value as BudgetConstraintsDraft['tax_inclusive']
                )
              }
              aria-invalid={Boolean(errors['budget.tax_inclusive'])}
              aria-describedby={buildDescribedBy(
                'budget-tax',
                false,
                Boolean(errors['budget.tax_inclusive'])
              )}
            >
              <option value="">Select tax treatment...</option>
              <option value="false">Excludes GST / sales taxes</option>
              <option value="true">Includes GST / applicable taxes</option>
            </NativeSelect>
          </FormField>

          <FormField
            id="budget-billing-pref"
            label="Billing Preference"
            required
            error={errors['budget.billing_preference']}
          >
            <NativeSelect
              id="budget-billing-pref"
              value={budget.billing_preference}
              onChange={(e) =>
                updateBudget(
                  'billing_preference',
                  e.target.value as BudgetConstraintsDraft['billing_preference']
                )
              }
              aria-invalid={Boolean(errors['budget.billing_preference'])}
              aria-describedby={buildDescribedBy(
                'budget-billing-pref',
                false,
                Boolean(errors['budget.billing_preference'])
              )}
            >
              <option value="">Select billing preference...</option>
              {BILLING_PREFERENCE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </NativeSelect>
          </FormField>

          <FormField
            id="budget-commitment"
            label="Max Acceptable Commitment"
            required
            error={errors['budget.max_acceptable_commitment']}
          >
            <NativeSelect
              id="budget-commitment"
              value={budget.max_acceptable_commitment}
              onChange={(e) =>
                updateBudget(
                  'max_acceptable_commitment',
                  e.target.value as BudgetConstraintsDraft['max_acceptable_commitment']
                )
              }
              aria-invalid={Boolean(errors['budget.max_acceptable_commitment'])}
              aria-describedby={buildDescribedBy(
                'budget-commitment',
                false,
                Boolean(errors['budget.max_acceptable_commitment'])
              )}
            >
              <option value="">Select max commitment...</option>
              {MAX_COMMITMENT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </NativeSelect>
          </FormField>

          <FormField
            id="budget-flexibility"
            label="Budget Flexibility"
            required
            error={errors['budget.budget_flexibility']}
          >
            <NativeSelect
              id="budget-flexibility"
              value={budget.budget_flexibility}
              onChange={(e) =>
                updateBudget(
                  'budget_flexibility',
                  e.target.value as BudgetConstraintsDraft['budget_flexibility']
                )
              }
              aria-invalid={Boolean(errors['budget.budget_flexibility'])}
              aria-describedby={buildDescribedBy(
                'budget-flexibility',
                false,
                Boolean(errors['budget.budget_flexibility'])
              )}
            >
              <option value="">Select budget flexibility...</option>
              {BUDGET_FLEXIBILITY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </NativeSelect>
          </FormField>
        </fieldset>

        {/* Optional Advanced Controls */}
        <div className="border-t border-border pt-4">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setShowAdvanced((prev) => !prev)}
            aria-expanded={showAdvanced}
            aria-controls="advanced-financial-panel"
            className="h-auto min-h-8 max-w-full flex-wrap justify-start whitespace-normal px-2 py-1.5 text-left text-[13px] text-muted-foreground hover:text-foreground"
          >
            <span className="inline-flex min-w-0 items-start gap-2">
              {showAdvanced ? (
                <ChevronUp className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                Advanced financial, FX, seat-count, and dependency controls (optional)
              </span>
            </span>
            {!showAdvanced && hasAdvancedBudgetErrors(errors) && (
              <span className="ml-1 shrink-0 rounded bg-destructive/10 px-1.5 py-0.5 text-[13px] font-medium text-destructive">
                Errors present
              </span>
            )}
          </Button>

          {showAdvanced && (
            <div
              id="advanced-financial-panel"
              className="mt-4 space-y-6 rounded-lg border border-border bg-background/60 p-4"
            >
              <div className="flex items-start gap-2.5">
                <input
                  id="budget-allow-amortization"
                  type="checkbox"
                  checked={allowAmortization}
                  onChange={(e) => onAllowAmortizationChange(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-input text-primary focus:ring-2 focus:ring-ring"
                />
                <label
                  htmlFor="budget-allow-amortization"
                  className="text-[15px] leading-[1.5] text-foreground"
                >
                  <span className="font-medium">
                    Allow annual-to-monthly cost amortization
                  </span>
                  <span className="block text-muted-foreground">
                    Divides annual prices by 12 when comparing monthly spend; multi-year contracts remain explicitly flagged.
                  </span>
                </label>
              </div>

              {/* Explicit FX Rates */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-medium text-foreground">
                      Explicit Exchange Rates
                    </h4>
                    <p className="text-[13px] text-muted-foreground">
                      Optional. Without explicit rates and timestamps, multi-currency totals remain segregated without guessed conversions.
                    </p>
                  </div>
                  <Button type="button" variant="outline" size="sm" onClick={addFxRate}>
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Add FX rate
                  </Button>
                </div>

                {fxRates.map((fx, idx) => {
                  const fromErr = errors[`fx_rates.${idx}.from_currency`];
                  const toErr = errors[`fx_rates.${idx}.to_currency`];
                  const rateErr = errors[`fx_rates.${idx}.rate`];
                  const sourceErr = errors[`fx_rates.${idx}.source`];
                  const tsErr = errors[`fx_rates.${idx}.as_of_timestamp`];
                  return (
                    <div
                      key={fx.id}
                      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2 items-end rounded-md border border-border bg-surface p-3"
                    >
                      <FormField
                        id={`fx-from-${fx.id}`}
                        label="From"
                        error={fromErr}
                      >
                        <Input
                          id={`fx-from-${fx.id}`}
                          placeholder="USD"
                          value={fx.from_currency}
                          onChange={(e) => {
                            const next = [...fxRates];
                            next[idx] = { ...fx, from_currency: e.target.value };
                            onFxRatesChange(next);
                          }}
                          aria-invalid={Boolean(fromErr)}
                          aria-describedby={buildDescribedBy(
                            `fx-from-${fx.id}`,
                            false,
                            Boolean(fromErr)
                          )}
                        />
                      </FormField>
                      <FormField
                        id={`fx-to-${fx.id}`}
                        label="To"
                        error={toErr}
                      >
                        <Input
                          id={`fx-to-${fx.id}`}
                          placeholder="INR"
                          value={fx.to_currency}
                          onChange={(e) => {
                            const next = [...fxRates];
                            next[idx] = { ...fx, to_currency: e.target.value };
                            onFxRatesChange(next);
                          }}
                          aria-invalid={Boolean(toErr)}
                          aria-describedby={buildDescribedBy(
                            `fx-to-${fx.id}`,
                            false,
                            Boolean(toErr)
                          )}
                        />
                      </FormField>
                      <FormField
                        id={`fx-rate-${fx.id}`}
                        label="Rate"
                        error={rateErr}
                      >
                        <Input
                          id={`fx-rate-${fx.id}`}
                          type="number"
                          step="any"
                          min={0}
                          placeholder="84.5"
                          value={fx.rate}
                          onChange={(e) => {
                            const next = [...fxRates];
                            next[idx] = { ...fx, rate: e.target.value };
                            onFxRatesChange(next);
                          }}
                          aria-invalid={Boolean(rateErr)}
                          aria-describedby={buildDescribedBy(
                            `fx-rate-${fx.id}`,
                            false,
                            Boolean(rateErr)
                          )}
                        />
                      </FormField>
                      <FormField
                        id={`fx-source-${fx.id}`}
                        label="Source"
                        error={sourceErr}
                      >
                        <Input
                          id={`fx-source-${fx.id}`}
                          placeholder="RBI / ECB reference"
                          value={fx.source}
                          onChange={(e) => {
                            const next = [...fxRates];
                            next[idx] = { ...fx, source: e.target.value };
                            onFxRatesChange(next);
                          }}
                          aria-invalid={Boolean(sourceErr)}
                          aria-describedby={buildDescribedBy(
                            `fx-source-${fx.id}`,
                            false,
                            Boolean(sourceErr)
                          )}
                        />
                      </FormField>
                      <FormField
                        id={`fx-ts-${fx.id}`}
                        label="As-of ISO Date"
                        error={tsErr}
                      >
                        <Input
                          id={`fx-ts-${fx.id}`}
                          placeholder="2026-11-28T00:00:00Z"
                          value={fx.as_of_timestamp}
                          onChange={(e) => {
                            const next = [...fxRates];
                            next[idx] = { ...fx, as_of_timestamp: e.target.value };
                            onFxRatesChange(next);
                          }}
                          aria-invalid={Boolean(tsErr)}
                          aria-describedby={buildDescribedBy(
                            `fx-ts-${fx.id}`,
                            false,
                            Boolean(tsErr)
                          )}
                        />
                      </FormField>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          onFxRatesChange(fxRates.filter((_, i) => i !== idx))
                        }
                        aria-label={`Remove FX rate row ${idx + 1}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Remove
                      </Button>
                    </div>
                  );
                })}
              </div>

              {/* Confirmed Seat Quantities (when published products exist) */}
              {publishedProducts.length > 0 && (
                <div className="space-y-3 border-t border-border pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-medium text-foreground">
                        Confirmed Seat / User Counts by Catalogue Product
                      </h4>
                      <p className="text-[13px] text-muted-foreground">
                        Optional. Unit-priced catalogue plans only quantify totals when you explicitly confirm seat or user counts.
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={addQuantityContext}
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      Add quantity rule
                    </Button>
                  </div>

                  {quantityContexts.map((qc, idx) => {
                    const rawSlug = qc.product_slug.trim();
                    const slugErr =
                      errors[`quantity_context_by_slug.${idx}`] ??
                      (rawSlug ? errors[`quantity_context_by_slug.${rawSlug}`] : undefined);
                    const seatsErr = rawSlug
                      ? errors[`quantity_context_by_slug.${rawSlug}.confirmed_seats`]
                      : undefined;
                    const usersErr = rawSlug
                      ? errors[`quantity_context_by_slug.${rawSlug}.confirmed_users`]
                      : undefined;
                    const acctErr = rawSlug
                      ? errors[
                          `quantity_context_by_slug.${rawSlug}.is_account_total_confirmed`
                        ]
                      : undefined;

                    return (
                      <div
                        key={qc.id}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 items-end rounded-md border border-border bg-surface p-3"
                      >
                        <FormField
                          id={`qc-slug-${qc.id}`}
                          label="Catalogue Product"
                          error={slugErr}
                        >
                          <NativeSelect
                            id={`qc-slug-${qc.id}`}
                            value={qc.product_slug}
                            onChange={(e) => {
                              const next = [...quantityContexts];
                              next[idx] = { ...qc, product_slug: e.target.value };
                              onQuantityContextsChange(next);
                            }}
                            aria-invalid={Boolean(slugErr)}
                            aria-describedby={buildDescribedBy(
                              `qc-slug-${qc.id}`,
                              false,
                              Boolean(slugErr)
                            )}
                          >
                            {publishedProducts.map((p) => (
                              <option key={p.slug} value={p.slug}>
                                {p.name} ({p.slug})
                              </option>
                            ))}
                          </NativeSelect>
                        </FormField>
                        <FormField
                          id={`qc-seats-${qc.id}`}
                          label="Confirmed Seats"
                          error={seatsErr}
                        >
                          <Input
                            id={`qc-seats-${qc.id}`}
                            type="number"
                            min={1}
                            step={1}
                            value={qc.confirmed_seats}
                            onChange={(e) => {
                              const next = [...quantityContexts];
                              next[idx] = { ...qc, confirmed_seats: e.target.value };
                              onQuantityContextsChange(next);
                            }}
                            aria-invalid={Boolean(seatsErr)}
                            aria-describedby={buildDescribedBy(
                              `qc-seats-${qc.id}`,
                              false,
                              Boolean(seatsErr)
                            )}
                          />
                        </FormField>
                        <FormField
                          id={`qc-users-${qc.id}`}
                          label="Confirmed Users"
                          error={usersErr}
                        >
                          <Input
                            id={`qc-users-${qc.id}`}
                            type="number"
                            min={1}
                            step={1}
                            value={qc.confirmed_users}
                            onChange={(e) => {
                              const next = [...quantityContexts];
                              next[idx] = { ...qc, confirmed_users: e.target.value };
                              onQuantityContextsChange(next);
                            }}
                            aria-invalid={Boolean(usersErr)}
                            aria-describedby={buildDescribedBy(
                              `qc-users-${qc.id}`,
                              false,
                              Boolean(usersErr)
                            )}
                          />
                        </FormField>
                        <FormField
                          id={`qc-acct-${qc.id}`}
                          label="Account Total Confirmed"
                          error={acctErr}
                        >
                          <NativeSelect
                            id={`qc-acct-${qc.id}`}
                            value={qc.is_account_total_confirmed}
                            onChange={(e) => {
                              const next = [...quantityContexts];
                              next[idx] = {
                                ...qc,
                                is_account_total_confirmed: e.target.value as
                                  | ''
                                  | 'true'
                                  | 'false',
                              };
                              onQuantityContextsChange(next);
                            }}
                            aria-invalid={Boolean(acctErr)}
                            aria-describedby={buildDescribedBy(
                              `qc-acct-${qc.id}`,
                              false,
                              Boolean(acctErr)
                            )}
                          >
                            <option value="">Unspecified</option>
                            <option value="true">Confirmed</option>
                            <option value="false">Not confirmed</option>
                          </NativeSelect>
                        </FormField>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            onQuantityContextsChange(
                              quantityContexts.filter((_, i) => i !== idx)
                            )
                          }
                          aria-label={`Remove quantity override ${idx + 1}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Remove
                        </Button>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Explicit Action Dependencies */}
              <div className="space-y-3 border-t border-border pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-medium text-foreground">
                      Explicit Action Ordering Constraints
                    </h4>
                    <p className="text-[13px] text-muted-foreground">
                      Optional. Supply prerequisite/dependent action IDs on re-runs to enforce custom implementation sequencing.
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addExplicitDependency}
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Add dependency constraint
                  </Button>
                </div>

                {explicitDependencies.map((dep, idx) => {
                  const preErr =
                    errors[`explicit_dependencies.${idx}.prerequisite_action_id`];
                  const postErr =
                    errors[`explicit_dependencies.${idx}.dependent_action_id`];
                  const reasonErr = errors[`explicit_dependencies.${idx}.reason`];
                  return (
                    <div
                      key={dep.id}
                      className="grid grid-cols-1 md:grid-cols-4 gap-2 items-end rounded-md border border-border bg-surface p-3"
                    >
                      <FormField
                        id={`dep-pre-${dep.id}`}
                        label="Prerequisite Action ID"
                        error={preErr}
                      >
                        <Input
                          id={`dep-pre-${dep.id}`}
                          placeholder="e.g., act-crm-keep"
                          value={dep.prerequisite_action_id}
                          onChange={(e) => {
                            const next = [...explicitDependencies];
                            next[idx] = { ...dep, prerequisite_action_id: e.target.value };
                            onExplicitDependenciesChange(next);
                          }}
                          aria-invalid={Boolean(preErr)}
                          aria-describedby={buildDescribedBy(
                            `dep-pre-${dep.id}`,
                            false,
                            Boolean(preErr)
                          )}
                        />
                      </FormField>
                      <FormField
                        id={`dep-post-${dep.id}`}
                        label="Dependent Action ID"
                        error={postErr}
                      >
                        <Input
                          id={`dep-post-${dep.id}`}
                          placeholder="e.g., act-outbound-setup"
                          value={dep.dependent_action_id}
                          onChange={(e) => {
                            const next = [...explicitDependencies];
                            next[idx] = { ...dep, dependent_action_id: e.target.value };
                            onExplicitDependenciesChange(next);
                          }}
                          aria-invalid={Boolean(postErr)}
                          aria-describedby={buildDescribedBy(
                            `dep-post-${dep.id}`,
                            false,
                            Boolean(postErr)
                          )}
                        />
                      </FormField>
                      <FormField
                        id={`dep-reason-${dep.id}`}
                        label="Reason"
                        error={reasonErr}
                      >
                        <Input
                          id={`dep-reason-${dep.id}`}
                          placeholder="CRM schema must be live first"
                          value={dep.reason}
                          onChange={(e) => {
                            const next = [...explicitDependencies];
                            next[idx] = { ...dep, reason: e.target.value };
                            onExplicitDependenciesChange(next);
                          }}
                          aria-invalid={Boolean(reasonErr)}
                          aria-describedby={buildDescribedBy(
                            `dep-reason-${dep.id}`,
                            false,
                            Boolean(reasonErr)
                          )}
                        />
                      </FormField>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          onExplicitDependenciesChange(
                            explicitDependencies.filter((_, i) => i !== idx)
                          )
                        }
                        aria-label={`Remove dependency constraint ${idx + 1}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Remove
                      </Button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
