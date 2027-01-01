'use client';

import * as React from 'react';
import { AlertCircle, Loader2, Play, RotateCcw, ShieldAlert, ShieldCheck, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import type { PublicProduct } from '@/types/catalogue';
import type { ClientSafeAuditSuccessResponse } from '@/lib/stack-builder/audit-response';
import {
  generateRequirementPresets,
  type SkippedPresetRule,
} from '@/lib/stack-builder/requirement-presets';
import {
  buildAuditRequestFromDraft,
  createEmptyInventoryDraft,
  createEmptyStackBuilderDraft,
  extractPartialBusinessContext,
  isClientSafeAuditErrorResponse,
  isClientSafeAuditSuccessResponse,
  mapRequirementIssuePathToErrorKey,
  type RequirementDraftItem,
  type StackBuilderFormDraft,
  type StackCatalogMode,
} from '@/lib/stack-builder/client-contract';
import { trackProductEvent } from '@/lib/analytics/events';
import { BusinessContextForm } from './business-context-form';
import { BudgetConstraintsForm } from './budget-constraints-form';
import { ExistingStackEditor } from './existing-stack-editor';
import { RequirementsEditor } from './requirements-editor';
import { AuditResultsView } from './audit-results-view';

export interface StackBuilderWorkspaceProps {
  publishedProducts: PublicProduct[];
  demoProducts?: PublicProduct[];
  initialProductSlug?: string | null;
}

function mergePresetRows(
  prevRows: RequirementDraftItem[],
  nextPresetResult: ReturnType<typeof generateRequirementPresets>
): RequirementDraftItem[] {
  const userDefinedManualRows = prevRows.filter((r) => !r.preset);
  const existingPresetMap = new Map<string, RequirementDraftItem>();
  for (const row of prevRows) {
    if (row.preset) {
      existingPresetMap.set(row.requirement.id, row);
    }
  }

  const nextPresetRows: RequirementDraftItem[] = nextPresetResult.presets.map((freshPreset) => {
    const existing = existingPresetMap.get(freshPreset.requirement.id);
    if (!existing || !existing.preset) {
      return {
        requirement: freshPreset.requirement,
        preset: freshPreset,
        included: true,
        required_directionality: '',
        required_trigger_model: '',
      };
    }

    const oldMeta = existing.preset.metadata;
    const oldReq = existing.requirement;
    const wasCustomized =
      oldReq.source === 'user_defined' ||
      !existing.included ||
      oldReq.priority !== oldMeta.default_priority ||
      (oldReq.category ?? null) !== oldMeta.default_category ||
      oldReq.required_integration !== null ||
      Boolean(oldReq.additional_context) ||
      Boolean(existing.required_directionality) ||
      Boolean(existing.required_trigger_model);

    if (wasCustomized) {
      return {
        ...existing,
        preset: {
          requirement: existing.requirement,
          metadata: freshPreset.metadata,
        },
      };
    }

    return {
      requirement: freshPreset.requirement,
      preset: freshPreset,
      included: true,
      required_directionality: '',
      required_trigger_model: '',
    };
  });

  return [...nextPresetRows, ...userDefinedManualRows];
}

function buildInitialDraft(
  publishedProducts: PublicProduct[],
  demoProducts: PublicProduct[],
  initialProductSlug?: string | null
): {
  catalogMode: StackCatalogMode;
  draft: StackBuilderFormDraft;
  presets: ReturnType<typeof generateRequirementPresets>;
} {
  const catalogMode: StackCatalogMode =
    publishedProducts.length === 0 && demoProducts.length > 0 ? 'prototype_demo' : 'published';
  const activePool = catalogMode === 'prototype_demo' ? demoProducts : publishedProducts;
  const draft = createEmptyStackBuilderDraft();
  draft.catalog_mode = catalogMode;

  if (initialProductSlug) {
    const matched = activePool.find(
      (p) => p.slug.toLowerCase() === initialProductSlug.trim().toLowerCase()
    );
    if (matched) {
      draft.existing_stack = [
        {
          ...createEmptyInventoryDraft('inv-handoff-1'),
          source: 'published_catalogue',
          product_slug: matched.slug,
          product_name: matched.name,
          category: matched.category,
          status: 'essential',
        },
      ];
    }
  }

  return {
    catalogMode,
    draft,
    presets: generateRequirementPresets({}),
  };
}

export function StackBuilderWorkspace({
  publishedProducts,
  demoProducts = [],
  initialProductSlug = null,
}: StackBuilderWorkspaceProps) {
  const isDemoAvailable = publishedProducts.length === 0 && demoProducts.length > 0;
  const initialSetup = React.useMemo(
    () => buildInitialDraft(publishedProducts, demoProducts, initialProductSlug),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const [catalogMode, setCatalogMode] = React.useState<StackCatalogMode>(initialSetup.catalogMode);
  const [draft, setDraft] = React.useState<StackBuilderFormDraft>(initialSetup.draft);
  const [requirementRows, setRequirementRows] = React.useState<RequirementDraftItem[]>([]);
  const [skippedRules, setSkippedRules] = React.useState<SkippedPresetRule[]>(
    initialSetup.presets.skipped_rules
  );
  const activeProducts = React.useMemo(
    () => (catalogMode === 'prototype_demo' ? demoProducts : publishedProducts),
    [catalogMode, demoProducts, publishedProducts]
  );
  const hasTrackedStartRef = React.useRef(false);

  React.useEffect(() => {
    if (hasTrackedStartRef.current) return;
    hasTrackedStartRef.current = true;
    trackProductEvent('stack_builder_started', {
      catalog_mode: initialSetup.catalogMode,
      entry_source: initialProductSlug ? 'profile_handoff' : 'direct',
    });
  }, [initialSetup.catalogMode, initialProductSlug]);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  const [submitError, setSubmitError] = React.useState<{
    message: string;
    issues: Array<{ path: string; message: string }>;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [auditResponse, setAuditResponse] =
    React.useState<ClientSafeAuditSuccessResponse | null>(null);
  const [isResultStale, setIsResultStale] = React.useState(false);

  const inFlightController = React.useRef<AbortController | null>(null);
  const isSubmittingRef = React.useRef(false);
  const resultsHeadingRef = React.useRef<HTMLHeadingElement | null>(null);
  const shouldFocusResultsRef = React.useRef(false);

  React.useEffect(() => {
    return () => {
      inFlightController.current?.abort();
    };
  }, []);

  React.useEffect(() => {
    if (shouldFocusResultsRef.current && auditResponse && !isSubmitting) {
      shouldFocusResultsRef.current = false;
      resultsHeadingRef.current?.focus();
    }
  }, [auditResponse, isSubmitting]);

  const markModified = React.useCallback(() => {
    setSubmitError(null);
    if (auditResponse) {
      setIsResultStale(true);
    }
  }, [auditResponse]);

  const handleContextChange = (nextContext: StackBuilderFormDraft['business_context']) => {
    markModified();
    setDraft((prev) => ({ ...prev, business_context: nextContext }));
    const presetResult = generateRequirementPresets(
      extractPartialBusinessContext(nextContext)
    );
    setSkippedRules(presetResult.skipped_rules);
    setRequirementRows((prev) => mergePresetRows(prev, presetResult));
  };

  const handleResetPreset = (requirementId: string) => {
    markModified();
    const freshResult = generateRequirementPresets(
      extractPartialBusinessContext(draft.business_context)
    );
    const matching = freshResult.presets.find((p) => p.requirement.id === requirementId);
    if (!matching) return;
    setRequirementRows((prev) =>
      prev.map((row) =>
        row.requirement.id === requirementId
          ? {
              requirement: matching.requirement,
              preset: matching,
              included: true,
              required_directionality: '',
              required_trigger_model: '',
            }
          : row
      )
    );
  };

  const handleToggleCatalogMode = (nextMode: StackCatalogMode) => {
    markModified();
    setCatalogMode(nextMode);
    setDraft((prev) => ({
      ...prev,
      catalog_mode: nextMode,
    }));
  };

  const handleLoadSampleScenario = () => {
    markModified();
    const targetMode: StackCatalogMode = isDemoAvailable ? 'prototype_demo' : catalogMode;
    setCatalogMode(targetMode);
    const sampleContext: StackBuilderFormDraft['business_context'] = {
      business_model: 'b2b_saas',
      industry: 'B2B FinTech',
      company_stage: 'seed',
      employee_range: '11_50',
      gtm_team_size: '6',
      primary_geography: 'india_domestic',
      gtm_motion: 'outbound',
      average_deal_size: '5k_25k',
      sales_cycle: '1_to_3_months',
    };
    const presetResult = generateRequirementPresets(extractPartialBusinessContext(sampleContext));
    const sampleCrm = demoProducts.find((p) => p.slug === 'demo-pulse-crm') ?? activeProducts[0];
    const sampleStack = sampleCrm
      ? [
          {
            ...createEmptyInventoryDraft('inv-demo-1'),
            source: 'published_catalogue' as const,
            product_slug: sampleCrm.slug,
            product_name: sampleCrm.name,
            category: sampleCrm.category,
            current_plan: 'Growth',
            seat_count: '4',
            recurring_cost: '116',
            currency: 'USD',
            billing_interval: 'month' as const,
            billing_basis: 'account' as const,
            primary_usage: 'Core CRM deal pipeline and contact management',
            status: 'essential' as const,
          },
        ]
      : [];

    setDraft({
      business_context: sampleContext,
      budget: {
        max_recurring_budget: '450',
        currency: 'USD',
        tax_inclusive: 'false',
        billing_preference: 'monthly',
        max_acceptable_commitment: 'annual',
        budget_flexibility: 'moderate_10_percent',
      },
      existing_stack: sampleStack,
      fx_rates: [],
      quantity_contexts: sampleCrm
        ? [
            {
              id: 'qty-demo-1',
              product_slug: sampleCrm.slug,
              confirmed_seats: '4',
              confirmed_users: '4',
              is_account_total_confirmed: 'false',
            },
          ]
        : [],
      allow_annual_to_monthly_amortization: true,
      explicit_dependencies: [],
      catalog_mode: targetMode,
    });
    setSkippedRules(presetResult.skipped_rules);
    setRequirementRows(
      presetResult.presets.map((preset) => ({
        requirement: preset.requirement,
        preset,
        included: true,
        required_directionality: '',
        required_trigger_model: '',
      }))
    );
    setFieldErrors({});
  };

  const handleResetAll = () => {
    inFlightController.current?.abort();
    isSubmittingRef.current = false;
    shouldFocusResultsRef.current = false;
    setIsSubmitting(false);
    const resetDraft = createEmptyStackBuilderDraft();
    resetDraft.catalog_mode = catalogMode;
    setDraft(resetDraft);
    setRequirementRows([]);
    setSkippedRules(generateRequirementPresets({}).skipped_rules);
    setFieldErrors({});
    setSubmitError(null);
    setAuditResponse(null);
    setIsResultStale(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;

    const validation = buildAuditRequestFromDraft(draft, requirementRows);
    if (!validation.ok) {
      setFieldErrors(validation.fieldErrors);
      setSubmitError({
        message: 'Please resolve the highlighted input errors before running the stack audit.',
        issues: validation.issues,
      });
      return;
    }

    const submittedIncludedRequirementIds = requirementRows
      .filter((row) => row.included)
      .map((row) => row.requirement.id);

    setFieldErrors({});
    setSubmitError(null);
    isSubmittingRef.current = true;
    setIsSubmitting(true);

    inFlightController.current?.abort();
    const controller = new AbortController();
    inFlightController.current = controller;

    try {
      const response = await fetch('/api/stack-builder/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.data),
        signal: controller.signal,
      });

      let payload: unknown;
      try {
        payload = await response.json();
      } catch {
        setSubmitError({
          message: 'Received an unreadable response from the Stack Builder audit service.',
          issues: [],
        });
        return;
      }

      if (!response.ok || isClientSafeAuditErrorResponse(payload)) {
        if (isClientSafeAuditErrorResponse(payload)) {
          const nextFieldErrs: Record<string, string> = {};
          for (const iss of payload.error.issues ?? []) {
            const mappedPath = mapRequirementIssuePathToErrorKey(
              iss.path,
              submittedIncludedRequirementIds
            );
            if (!(mappedPath in nextFieldErrs)) {
              nextFieldErrs[mappedPath] = iss.message;
            }
          }
          setFieldErrors(nextFieldErrs);
          setSubmitError({
            message: payload.error.message,
            issues: payload.error.issues ?? [],
          });
          trackProductEvent('stack_recommendation_completed', {
            catalog_mode: catalogMode,
            total_actions: 0,
            candidate_count: 0,
            gap_count: 0,
            outcome: 'error',
          });
        } else {
          setSubmitError({
            message: 'Unable to complete the stack audit. Please try again.',
            issues: [],
          });
        }
        return;
      }

      if (!isClientSafeAuditSuccessResponse(payload)) {
        setSubmitError({
          message: 'Received an unexpected response format from the audit service.',
          issues: [],
        });
        return;
      }

      shouldFocusResultsRef.current = true;
      setAuditResponse(payload);
      setIsResultStale(false);
      trackProductEvent('stack_recommendation_completed', {
        catalog_mode: catalogMode,
        total_actions: payload.audit_result.actions.length,
        candidate_count: payload.audit_details.ranked_candidates.length,
        gap_count: payload.audit_result.gaps.length,
        outcome: 'success',
      });
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      setSubmitError({
        message: 'Network error while contacting the Stack Builder audit service. Check your connection and retry.',
        issues: [],
      });
    } finally {
      if (inFlightController.current === controller) {
        isSubmittingRef.current = false;
        setIsSubmitting(false);
      }
    }
  };

  const existingToolNames = draft.existing_stack
    .map((item) => item.product_name.trim())
    .filter(Boolean);

  return (
    <div className="space-y-8">
      {/* Governance / Demo Transparency Banner */}
      {catalogMode === 'prototype_demo' ? (
        <div
          role="note"
          className="rounded-lg border border-amber-500/40 bg-amber-50/60 dark:bg-amber-950/20 p-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 text-xs"
        >
          <div className="flex items-start gap-3">
            <ShieldAlert
              className="h-4 w-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="text-foreground font-semibold uppercase tracking-wide">
                Deterministic Stack Engine • Synthetic Demonstration Catalogue Active
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Layer 4 published catalogue currently holds 0 approved products. Prototype Demo Mode
                evaluates 6 separated synthetic GTM tools across budget, hard constraints,
                integrations, and India suitability without touching internal research files.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="h-8 text-xs gap-1.5"
              onClick={handleLoadSampleScenario}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Load Sample Scenario
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 text-xs"
              onClick={() => handleToggleCatalogMode('published')}
            >
              Switch to Zero-Clearance Baseline
            </Button>
          </div>
        </div>
      ) : (
        <div className="rounded-lg border border-border bg-surface p-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 text-xs text-muted-foreground">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <p className="text-foreground font-medium">
                Deterministic, Evidence-Bounded Evaluation (Server Validated)
              </p>
              <p>
                {publishedProducts.length === 0
                  ? 'Published catalogue currently holds 0 approved products (Layer 4 zero-clearance baseline). Audits evaluate your reported stack, requirement coverage, cost baselines, and verification blockers honestly without recommending unverified external tools.'
                  : `${publishedProducts.length} cleared public catalogue product(s) active alongside user-reported inventory assessment.`}
              </p>
            </div>
          </div>
          {isDemoAvailable && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 text-xs shrink-0"
              onClick={() => handleToggleCatalogMode('prototype_demo')}
            >
              Enable Synthetic Demo Catalogue
            </Button>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <h2 className="sr-only">Stack Audit Configuration</h2>
        <BusinessContextForm
          value={draft.business_context}
          onChange={handleContextChange}
          errors={fieldErrors}
        />

        <BudgetConstraintsForm
          budget={draft.budget}
          onBudgetChange={(nextBudget) => {
            markModified();
            setDraft((prev) => ({ ...prev, budget: nextBudget }));
          }}
          fxRates={draft.fx_rates}
          onFxRatesChange={(nextFx) => {
            markModified();
            setDraft((prev) => ({ ...prev, fx_rates: nextFx }));
          }}
          quantityContexts={draft.quantity_contexts}
          onQuantityContextsChange={(nextQty) => {
            markModified();
            setDraft((prev) => ({ ...prev, quantity_contexts: nextQty }));
          }}
          allowAmortization={draft.allow_annual_to_monthly_amortization}
          onAllowAmortizationChange={(nextAmort) => {
            markModified();
            setDraft((prev) => ({
              ...prev,
              allow_annual_to_monthly_amortization: nextAmort,
            }));
          }}
          explicitDependencies={draft.explicit_dependencies}
          onExplicitDependenciesChange={(nextDeps) => {
            markModified();
            setDraft((prev) => ({ ...prev, explicit_dependencies: nextDeps }));
          }}
          publishedProducts={activeProducts}
          errors={fieldErrors}
        />

        <ExistingStackEditor
          items={draft.existing_stack}
          onChange={(nextStack) => {
            markModified();
            setDraft((prev) => ({ ...prev, existing_stack: nextStack }));
          }}
          publishedProducts={activeProducts}
          errors={fieldErrors}
        />

        <RequirementsEditor
          rows={requirementRows}
          onChange={(nextRows) => {
            markModified();
            setRequirementRows(nextRows);
          }}
          skippedRules={skippedRules}
          onResetPreset={handleResetPreset}
          existingToolNames={existingToolNames}
          errors={fieldErrors}
        />

        {submitError && (
          <div
            role="alert"
            className="rounded-lg border border-destructive/40 bg-destructive/5 p-4 text-xs space-y-2"
          >
            <div className="flex items-start gap-2 font-medium text-destructive">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{submitError.message}</span>
            </div>
            {submitError.issues.length > 0 && (
              <ul className="list-disc list-inside text-destructive/90 space-y-0.5 pl-6">
                {submitError.issues.map((issue, idx) => (
                  <li key={`${issue.path}-${idx}`}>
                    <span className="font-mono">{issue.path}:</span> {issue.message}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface p-4">
          <div className="text-xs text-muted-foreground">
            {requirementRows.filter((r) => r.included).length} requirement(s) •{' '}
            {draft.existing_stack.length} existing tool(s) included
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={handleResetAll}
              disabled={isSubmitting}
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset form
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Running deterministic audit...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  {auditResponse ? 'Re-run Stack Audit' : 'Run Stack Audit'}
                </>
              )}
            </Button>
          </div>
        </div>
      </form>

      {isSubmitting && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-lg border border-border bg-surface p-6 text-center text-sm text-muted-foreground"
        >
          Validating inputs and computing deterministic coverage, pricing comparability, and optimization roadmap...
        </div>
      )}

      {auditResponse && !isSubmitting && (
        <div className="space-y-6">
          <Separator />
          <AuditResultsView
            result={auditResponse}
            isStale={isResultStale}
            headingRef={resultsHeadingRef}
          />
        </div>
      )}
    </div>
  );
}
