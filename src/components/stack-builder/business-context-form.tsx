'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  BUSINESS_MODEL_OPTIONS,
  COMPANY_STAGE_OPTIONS,
  DEAL_SIZE_BAND_OPTIONS,
  EMPLOYEE_RANGE_OPTIONS,
  GTM_MOTION_OPTIONS,
  SALES_CYCLE_BAND_OPTIONS,
  TARGET_GEOGRAPHY_OPTIONS,
  type BusinessContextDraft,
} from '@/lib/stack-builder/client-contract';
import { FormField, NativeSelect, buildDescribedBy } from './form-field';

export interface BusinessContextFormProps {
  value: BusinessContextDraft;
  onChange: (next: BusinessContextDraft) => void;
  errors: Record<string, string>;
}

export function BusinessContextForm({
  value,
  onChange,
  errors,
}: BusinessContextFormProps) {
  const updateField = <K extends keyof BusinessContextDraft>(
    field: K,
    nextVal: BusinessContextDraft[K]
  ) => {
    onChange({ ...value, [field]: nextVal });
  };

  return (
    <Card className="rounded-none border-border bg-surface shadow-none">
      <CardHeader className="border-b border-border bg-muted/20 pb-4 space-y-1.5">
        <CardTitle className="text-xl sm:text-2xl leading-[1.2] tracking-tight">1. Business Context</CardTitle>
        <CardDescription className="text-[15px] leading-[1.6]">
          Tell us about your company, team size, target geography, and GTM motion. This shapes deterministic requirement suggestions on Step 2—missing optional fields stay unset and are never guessed.
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-5">
        <fieldset className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 border-0 p-0 m-0">
          <legend className="sr-only">Company and Go-To-Market Context</legend>

          <FormField
            id="ctx-business-model"
            label="Business Model"
            required
            error={errors['business_context.business_model']}
          >
            <NativeSelect
              id="ctx-business-model"
              value={value.business_model}
              onChange={(e) =>
                updateField(
                  'business_model',
                  e.target.value as BusinessContextDraft['business_model']
                )
              }
              aria-invalid={Boolean(errors['business_context.business_model'])}
              aria-describedby={buildDescribedBy(
                'ctx-business-model',
                false,
                Boolean(errors['business_context.business_model'])
              )}
            >
              <option value="">Select business model...</option>
              {BUSINESS_MODEL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </NativeSelect>
          </FormField>

          <FormField
            id="ctx-industry"
            label="Industry / Vertical"
            required
            error={errors['business_context.industry']}
          >
            <Input
              id="ctx-industry"
              type="text"
              placeholder="e.g., B2B Fintech SaaS"
              value={value.industry}
              onChange={(e) => updateField('industry', e.target.value)}
              aria-invalid={Boolean(errors['business_context.industry'])}
              aria-describedby={buildDescribedBy(
                'ctx-industry',
                false,
                Boolean(errors['business_context.industry'])
              )}
            />
          </FormField>

          <FormField
            id="ctx-company-stage"
            label="Company Stage"
            required
            error={errors['business_context.company_stage']}
          >
            <NativeSelect
              id="ctx-company-stage"
              value={value.company_stage}
              onChange={(e) =>
                updateField(
                  'company_stage',
                  e.target.value as BusinessContextDraft['company_stage']
                )
              }
              aria-invalid={Boolean(errors['business_context.company_stage'])}
              aria-describedby={buildDescribedBy(
                'ctx-company-stage',
                false,
                Boolean(errors['business_context.company_stage'])
              )}
            >
              <option value="">Select company stage...</option>
              {COMPANY_STAGE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </NativeSelect>
          </FormField>

          <FormField
            id="ctx-employee-range"
            label="Total Company Size"
            required
            error={errors['business_context.employee_range']}
          >
            <NativeSelect
              id="ctx-employee-range"
              value={value.employee_range}
              onChange={(e) =>
                updateField(
                  'employee_range',
                  e.target.value as BusinessContextDraft['employee_range']
                )
              }
              aria-invalid={Boolean(errors['business_context.employee_range'])}
              aria-describedby={buildDescribedBy(
                'ctx-employee-range',
                false,
                Boolean(errors['business_context.employee_range'])
              )}
            >
              <option value="">Select employee range...</option>
              {EMPLOYEE_RANGE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </NativeSelect>
          </FormField>

          <FormField
            id="ctx-gtm-team-size"
            label="GTM Team Size"
            required
            hint="Whole number between 1 and 500."
            error={errors['business_context.gtm_team_size']}
          >
            <Input
              id="ctx-gtm-team-size"
              type="number"
              min={1}
              max={500}
              step={1}
              placeholder="e.g., 8"
              value={value.gtm_team_size}
              onChange={(e) => updateField('gtm_team_size', e.target.value)}
              aria-invalid={Boolean(errors['business_context.gtm_team_size'])}
              aria-describedby={buildDescribedBy(
                'ctx-gtm-team-size',
                true,
                Boolean(errors['business_context.gtm_team_size'])
              )}
            />
          </FormField>

          <FormField
            id="ctx-geography"
            label="Primary Target Geography"
            required
            error={errors['business_context.primary_geography']}
          >
            <NativeSelect
              id="ctx-geography"
              value={value.primary_geography}
              onChange={(e) =>
                updateField(
                  'primary_geography',
                  e.target.value as BusinessContextDraft['primary_geography']
                )
              }
              aria-invalid={Boolean(errors['business_context.primary_geography'])}
              aria-describedby={buildDescribedBy(
                'ctx-geography',
                false,
                Boolean(errors['business_context.primary_geography'])
              )}
            >
              <option value="">Select primary geography...</option>
              {TARGET_GEOGRAPHY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </NativeSelect>
          </FormField>

          <FormField
            id="ctx-gtm-motion"
            label="Primary GTM Motion"
            required
            hint="Drives deterministic requirement preset suggestions."
            error={errors['business_context.gtm_motion']}
          >
            <NativeSelect
              id="ctx-gtm-motion"
              value={value.gtm_motion}
              onChange={(e) =>
                updateField(
                  'gtm_motion',
                  e.target.value as BusinessContextDraft['gtm_motion']
                )
              }
              aria-invalid={Boolean(errors['business_context.gtm_motion'])}
              aria-describedby={buildDescribedBy(
                'ctx-gtm-motion',
                true,
                Boolean(errors['business_context.gtm_motion'])
              )}
            >
              <option value="">Select GTM motion...</option>
              {GTM_MOTION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </NativeSelect>
          </FormField>

          <FormField id="ctx-deal-size" label="Average Deal Size (Optional)">
            <NativeSelect
              id="ctx-deal-size"
              value={value.average_deal_size}
              onChange={(e) =>
                updateField(
                  'average_deal_size',
                  e.target.value as BusinessContextDraft['average_deal_size']
                )
              }
            >
              <option value="">Not specified</option>
              {DEAL_SIZE_BAND_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </NativeSelect>
          </FormField>

          <FormField id="ctx-sales-cycle" label="Typical Sales Cycle (Optional)">
            <NativeSelect
              id="ctx-sales-cycle"
              value={value.sales_cycle}
              onChange={(e) =>
                updateField(
                  'sales_cycle',
                  e.target.value as BusinessContextDraft['sales_cycle']
                )
              }
            >
              <option value="">Not specified</option>
              {SALES_CYCLE_BAND_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </NativeSelect>
          </FormField>
        </fieldset>
      </CardContent>
    </Card>
  );
}
