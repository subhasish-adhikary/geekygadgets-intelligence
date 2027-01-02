'use client';

import * as React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { CANONICAL_GTM_CATEGORIES, type PublicProduct } from '@/types/catalogue';
import {
  BILLING_BASIS_OPTIONS,
  BILLING_INTERVAL_OPTIONS,
  STACK_ITEM_SOURCE_OPTIONS,
  STACK_ITEM_STATUS_OPTIONS,
  createEmptyInventoryDraft,
  type StackInventoryItemDraft,
} from '@/lib/stack-builder/client-contract';
import { FormField, NativeSelect, buildDescribedBy } from './form-field';

export interface ExistingStackEditorProps {
  items: StackInventoryItemDraft[];
  onChange: (next: StackInventoryItemDraft[]) => void;
  publishedProducts: PublicProduct[];
  errors: Record<string, string>;
}

export function ExistingStackEditor({
  items,
  onChange,
  publishedProducts,
  errors,
}: ExistingStackEditorProps) {
  const nextCounter = React.useRef(1);

  const handleAddTool = () => {
    const idx = nextCounter.current++;
    onChange([...items, createEmptyInventoryDraft(`inv-${idx}-${Date.now()}`)]);
  };

  const handleUpdate = (
    idx: number,
    patch: Partial<StackInventoryItemDraft>
  ) => {
    const next = [...items];
    const current = next[idx];
    if (!current) return;
    next[idx] = { ...current, ...patch };
    onChange(next);
  };

  const handleRemove = (idx: number) => {
    onChange(items.filter((_, i) => i !== idx));
  };

  return (
    <Card className="rounded-none border-border bg-surface shadow-none">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-border bg-muted/20 pb-4">
        <div className="space-y-1">
          <CardTitle className="text-xl sm:text-2xl leading-[1.2] tracking-tight">Existing GTM Stack (Optional)</CardTitle>
          <CardDescription>
            List current tools to detect capability coverage, overlaps, duplicate entries, and spend baseline.
            {publishedProducts.length === 0
              ? ' Published catalogue has 0 cleared products today, so entries are logged as user-reported claims.'
              : ''}
          </CardDescription>
        </div>
        <Button type="button" variant="outline" size="sm" className="min-h-9" onClick={handleAddTool}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add existing tool
        </Button>
      </CardHeader>
      <CardContent className="space-y-4 pt-5">
        {items.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border bg-background/50 p-6 text-center text-sm text-muted-foreground">
            No existing tools added. Add tools above to audit current spend and integration overlaps, or leave empty to audit greenfield requirements.
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-lg border border-border bg-background/40 p-4 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-foreground">
                      Tool #{idx + 1}
                    </span>
                    <Badge
                      variant={
                        item.source === 'published_catalogue' ? 'default' : 'outline'
                      }
                      className="text-[13px]"
                    >
                      {item.source === 'published_catalogue'
                        ? 'Catalogue reference'
                        : 'User-reported claim'}
                    </Badge>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemove(idx)}
                    aria-label={`Remove existing tool ${idx + 1}`}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Remove
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <FormField
                    id={`inv-source-${item.id}`}
                    label="Record Provenance"
                    hint={
                      publishedProducts.length === 0
                        ? 'Catalogue selector activates when cleared products exist.'
                        : undefined
                    }
                  >
                    <NativeSelect
                      id={`inv-source-${item.id}`}
                      value={item.source}
                      onChange={(e) => {
                        const source = e.target.value as StackInventoryItemDraft['source'];
                        handleUpdate(idx, {
                          source,
                          product_slug: '',
                        });
                      }}
                    >
                      {STACK_ITEM_SOURCE_OPTIONS.map((opt) => (
                        <option
                          key={opt.value}
                          value={opt.value}
                          disabled={
                            opt.value === 'published_catalogue' &&
                            publishedProducts.length === 0
                          }
                        >
                          {opt.label}
                        </option>
                      ))}
                    </NativeSelect>
                  </FormField>

                  {item.source === 'published_catalogue' && publishedProducts.length > 0 && (
                    <FormField
                      id={`inv-slug-${item.id}`}
                      label="Published Product"
                      required
                      error={errors[`existing_stack.${idx}.product_slug`]}
                    >
                      <NativeSelect
                        id={`inv-slug-${item.id}`}
                        value={item.product_slug}
                        onChange={(e) => {
                          const selected = publishedProducts.find(
                            (p) => p.slug === e.target.value
                          );
                          handleUpdate(idx, {
                            product_slug: e.target.value,
                            product_name: selected?.name ?? item.product_name,
                            category: selected?.category ?? item.category,
                          });
                        }}
                        aria-invalid={Boolean(errors[`existing_stack.${idx}.product_slug`])}
                        aria-describedby={buildDescribedBy(
                          `inv-slug-${item.id}`,
                          false,
                          Boolean(errors[`existing_stack.${idx}.product_slug`])
                        )}
                      >
                        <option value="">Select published product...</option>
                        {publishedProducts.map((p) => (
                          <option key={p.slug} value={p.slug}>
                            {p.name}
                          </option>
                        ))}
                      </NativeSelect>
                    </FormField>
                  )}

                  <FormField
                    id={`inv-name-${item.id}`}
                    label="Product Name"
                    required
                    error={errors[`existing_stack.${idx}.product_name`]}
                  >
                    <Input
                      id={`inv-name-${item.id}`}
                      placeholder="e.g., HubSpot CRM or Spreadsheets"
                      value={item.product_name}
                      onChange={(e) => handleUpdate(idx, { product_name: e.target.value })}
                      aria-invalid={Boolean(errors[`existing_stack.${idx}.product_name`])}
                      aria-describedby={buildDescribedBy(
                        `inv-name-${item.id}`,
                        false,
                        Boolean(errors[`existing_stack.${idx}.product_name`])
                      )}
                    />
                  </FormField>

                  <FormField id={`inv-category-${item.id}`} label="GTM Category">
                    <NativeSelect
                      id={`inv-category-${item.id}`}
                      value={item.category}
                      onChange={(e) =>
                        handleUpdate(idx, {
                          category: e.target.value as StackInventoryItemDraft['category'],
                        })
                      }
                    >
                      <option value="">Unspecified</option>
                      {CANONICAL_GTM_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </NativeSelect>
                  </FormField>

                  <FormField id={`inv-status-${item.id}`} label="Retention Status">
                    <NativeSelect
                      id={`inv-status-${item.id}`}
                      value={item.status}
                      onChange={(e) =>
                        handleUpdate(idx, {
                          status: e.target.value as StackInventoryItemDraft['status'],
                        })
                      }
                    >
                      {STACK_ITEM_STATUS_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </NativeSelect>
                  </FormField>

                  <FormField id={`inv-plan-${item.id}`} label="Current Plan (Optional)">
                    <Input
                      id={`inv-plan-${item.id}`}
                      placeholder="e.g., Starter"
                      value={item.current_plan}
                      onChange={(e) => handleUpdate(idx, { current_plan: e.target.value })}
                    />
                  </FormField>

                  <FormField
                    id={`inv-seats-${item.id}`}
                    label="Seat Count (Optional)"
                    error={errors[`existing_stack.${idx}.seat_count`]}
                  >
                    <Input
                      id={`inv-seats-${item.id}`}
                      type="number"
                      min={1}
                      step={1}
                      placeholder="e.g., 5"
                      value={item.seat_count}
                      onChange={(e) => handleUpdate(idx, { seat_count: e.target.value })}
                      aria-invalid={Boolean(errors[`existing_stack.${idx}.seat_count`])}
                      aria-describedby={buildDescribedBy(
                        `inv-seats-${item.id}`,
                        false,
                        Boolean(errors[`existing_stack.${idx}.seat_count`])
                      )}
                    />
                  </FormField>

                  <FormField
                    id={`inv-cost-${item.id}`}
                    label="Recurring Cost (Optional)"
                    error={errors[`existing_stack.${idx}.recurring_cost`]}
                  >
                    <Input
                      id={`inv-cost-${item.id}`}
                      type="number"
                      min={0}
                      step="any"
                      placeholder="e.g., 99"
                      value={item.recurring_cost}
                      onChange={(e) => handleUpdate(idx, { recurring_cost: e.target.value })}
                      aria-invalid={Boolean(errors[`existing_stack.${idx}.recurring_cost`])}
                      aria-describedby={buildDescribedBy(
                        `inv-cost-${item.id}`,
                        false,
                        Boolean(errors[`existing_stack.${idx}.recurring_cost`])
                      )}
                    />
                  </FormField>

                  <FormField
                    id={`inv-currency-${item.id}`}
                    label="Cost Currency (Optional)"
                    error={errors[`existing_stack.${idx}.currency`]}
                  >
                    <Input
                      id={`inv-currency-${item.id}`}
                      placeholder="e.g., USD or INR"
                      value={item.currency}
                      onChange={(e) => handleUpdate(idx, { currency: e.target.value })}
                      aria-invalid={Boolean(errors[`existing_stack.${idx}.currency`])}
                      aria-describedby={buildDescribedBy(
                        `inv-currency-${item.id}`,
                        false,
                        Boolean(errors[`existing_stack.${idx}.currency`])
                      )}
                    />
                  </FormField>

                  <FormField id={`inv-interval-${item.id}`} label="Billing Interval">
                    <NativeSelect
                      id={`inv-interval-${item.id}`}
                      value={item.billing_interval}
                      onChange={(e) =>
                        handleUpdate(idx, {
                          billing_interval: e.target.value as StackInventoryItemDraft['billing_interval'],
                        })
                      }
                    >
                      <option value="">Unspecified</option>
                      {BILLING_INTERVAL_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </NativeSelect>
                  </FormField>

                  <FormField id={`inv-basis-${item.id}`} label="Billing Basis">
                    <NativeSelect
                      id={`inv-basis-${item.id}`}
                      value={item.billing_basis}
                      onChange={(e) =>
                        handleUpdate(idx, {
                          billing_basis: e.target.value as StackInventoryItemDraft['billing_basis'],
                        })
                      }
                    >
                      <option value="">Unspecified</option>
                      {BILLING_BASIS_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </NativeSelect>
                  </FormField>

                  <FormField
                    id={`inv-caps-${item.id}`}
                    label="User-Reported Capabilities"
                    hint="Comma-separated assertions (treated as unverified user claims)."
                    className="md:col-span-2"
                  >
                    <Input
                      id={`inv-caps-${item.id}`}
                      placeholder="e.g., Pipeline and deal tracking, Contact scoring"
                      value={item.user_reported_capabilities_text}
                      onChange={(e) =>
                        handleUpdate(idx, {
                          user_reported_capabilities_text: e.target.value,
                        })
                      }
                    />
                  </FormField>

                  <FormField
                    id={`inv-ints-${item.id}`}
                    label="User-Reported Integrations"
                    hint="Comma-separated tool names connected today."
                    className="md:col-span-2"
                  >
                    <Input
                      id={`inv-ints-${item.id}`}
                      placeholder="e.g., Slack, Webhook router"
                      value={item.user_reported_integrations_text}
                      onChange={(e) =>
                        handleUpdate(idx, {
                          user_reported_integrations_text: e.target.value,
                        })
                      }
                    />
                  </FormField>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
