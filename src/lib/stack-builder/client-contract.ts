import { CapabilityIdSchema } from './capability-taxonomy';
import { z } from 'zod';
import { CANONICAL_GTM_CATEGORIES } from '@/types/catalogue';
import type {
  BillingBasis,
  BillingInterval,
  BillingPreference,
  BudgetFlexibility,
  BusinessContext,
  BusinessModel,
  CompanyStage,
  DealSizeBand,
  EmployeeRange,
  GtmCategory,
  GtmMotion,
  IntegrationMechanism,
  MaxCommitment,
  RequirementPriority,
  SalesCycleBand,
  StackItemSource,
  StackItemStatus,
  TargetGeography,
} from '@/types/stack-builder';
import type {
  ClientGtmRequirement,
  GeneratedRequirementPreset,
} from './requirement-presets';
import type {
  ClientSafeAuditErrorResponse,
  ClientSafeAuditSuccessResponse,
} from './audit-response';

/**
 * Browser-safe client validation, option descriptors, and API serialization helpers
 * for Phase 4.5 WP2B Stack Builder UI.
 *
 * Security boundary:
 * - Zero runtime imports from server-only Stack Builder engines or `schemas.ts`.
 * - Never emits object keys named `notes` or `evidence_references`.
 * - Preserves `additional_context` across all client-created requirement structures.
 */

export interface OptionDescriptor<T extends string> {
  value: T;
  label: string;
}

export const BUSINESS_MODEL_OPTIONS: readonly OptionDescriptor<BusinessModel>[] = [
  { value: 'b2b_saas', label: 'B2B SaaS' },
  { value: 'agency', label: 'Growth / RevOps Agency' },
  { value: 'services', label: 'B2B Services' },
  { value: 'other', label: 'Other B2B Model' },
];

export const COMPANY_STAGE_OPTIONS: readonly OptionDescriptor<CompanyStage>[] = [
  { value: 'pre_seed', label: 'Pre-seed' },
  { value: 'seed', label: 'Seed' },
  { value: 'series_a', label: 'Series A' },
  { value: 'growth', label: 'Growth / Scale-up' },
  { value: 'established', label: 'Established' },
];

export const EMPLOYEE_RANGE_OPTIONS: readonly OptionDescriptor<EmployeeRange>[] = [
  { value: '1_10', label: '1–10 employees' },
  { value: '11_50', label: '11–50 employees' },
  { value: '51_200', label: '51–200 employees' },
  { value: '201_500', label: '201–500 employees' },
  { value: '501_plus', label: '501+ employees' },
];

export const TARGET_GEOGRAPHY_OPTIONS: readonly OptionDescriptor<TargetGeography>[] = [
  { value: 'india_domestic', label: 'India Domestic' },
  { value: 'global_us_eu', label: 'Global (US / EU / APAC)' },
  { value: 'hybrid_india_global', label: 'Hybrid (India + Global)' },
  { value: 'other', label: 'Other Geography' },
];

export const GTM_MOTION_OPTIONS: readonly OptionDescriptor<GtmMotion>[] = [
  { value: 'founder_led', label: 'Founder-led' },
  { value: 'inbound', label: 'Inbound-led' },
  { value: 'outbound', label: 'Outbound-led' },
  { value: 'product_led', label: 'Product-led' },
  { value: 'account_based', label: 'Account-based (ABM)' },
  { value: 'partner_led', label: 'Partner-led' },
  { value: 'hybrid', label: 'Hybrid' },
];

export const DEAL_SIZE_BAND_OPTIONS: readonly OptionDescriptor<DealSizeBand>[] = [
  { value: 'under_5k', label: 'Under $5k ACV' },
  { value: '5k_25k', label: '$5k–$25k ACV' },
  { value: '25k_100k', label: '$25k–$100k ACV' },
  { value: '100k_plus', label: '$100k+ ACV' },
];

export const SALES_CYCLE_BAND_OPTIONS: readonly OptionDescriptor<SalesCycleBand>[] = [
  { value: 'under_1_month', label: 'Under 1 month' },
  { value: '1_to_3_months', label: '1 to 3 months' },
  { value: '3_to_6_months', label: '3 to 6 months' },
  { value: '6_months_plus', label: '6+ months' },
];

export const STACK_ITEM_SOURCE_OPTIONS: readonly OptionDescriptor<StackItemSource>[] = [
  { value: 'user_reported', label: 'User-reported tool' },
  { value: 'published_catalogue', label: 'Published catalogue product' },
];

export const STACK_ITEM_STATUS_OPTIONS: readonly OptionDescriptor<StackItemStatus>[] = [
  { value: 'essential', label: 'Essential' },
  { value: 'optional', label: 'Optional' },
  { value: 'under_evaluation', label: 'Under evaluation' },
];

export const BILLING_INTERVAL_OPTIONS: readonly OptionDescriptor<BillingInterval>[] = [
  { value: 'month', label: 'Monthly' },
  { value: 'quarter', label: 'Quarterly' },
  { value: 'year', label: 'Annual' },
  { value: 'other', label: 'Other' },
];

export const BILLING_BASIS_OPTIONS: readonly OptionDescriptor<BillingBasis>[] = [
  { value: 'seat', label: 'Per seat' },
  { value: 'user', label: 'Per user' },
  { value: 'account', label: 'Per account' },
  { value: 'usage', label: 'Usage-based' },
  { value: 'flat', label: 'Flat fee' },
  { value: 'other', label: 'Other' },
];

export const REQUIREMENT_PRIORITY_OPTIONS: readonly OptionDescriptor<RequirementPriority>[] = [
  { value: 'mandatory', label: 'Mandatory (Hard Constraint)' },
  { value: 'important', label: 'Important' },
  { value: 'optional', label: 'Optional' },
];

export const INTEGRATION_MECHANISM_OPTIONS: readonly OptionDescriptor<IntegrationMechanism>[] = [
  { value: 'native', label: 'Native integration' },
  { value: 'public_api', label: 'Public API' },
  { value: 'webhook', label: 'Webhook' },
  { value: 'third_party_connector', label: 'Third-party connector (e.g., iPaaS)' },
  { value: 'custom', label: 'Custom build' },
];

export type RequirementDirectionality = 'bidirectional' | 'inbound' | 'outbound' | 'unknown';
export type RequirementTriggerModel =
  | 'real_time'
  | 'event_driven'
  | 'scheduled'
  | 'manual'
  | 'unknown';

export const DIRECTIONALITY_OPTIONS: readonly OptionDescriptor<RequirementDirectionality>[] = [
  { value: 'bidirectional', label: 'Bi-directional' },
  { value: 'inbound', label: 'Inbound' },
  { value: 'outbound', label: 'Outbound' },
  { value: 'unknown', label: 'Unknown / unspecified' },
];

export const TRIGGER_MODEL_OPTIONS: readonly OptionDescriptor<RequirementTriggerModel>[] = [
  { value: 'real_time', label: 'Real-time' },
  { value: 'event_driven', label: 'Event-driven (webhooks)' },
  { value: 'scheduled', label: 'Scheduled / polling' },
  { value: 'manual', label: 'Manual export/import' },
  { value: 'unknown', label: 'Unknown / unspecified' },
];

export const BILLING_PREFERENCE_OPTIONS: readonly OptionDescriptor<BillingPreference>[] = [
  { value: 'monthly', label: 'Monthly billing preferred' },
  { value: 'annual', label: 'Annual billing preferred' },
  { value: 'flexible', label: 'Flexible billing' },
];

export const MAX_COMMITMENT_OPTIONS: readonly OptionDescriptor<MaxCommitment>[] = [
  { value: 'none', label: 'No commitment / month-to-month' },
  { value: 'monthly', label: 'Monthly commitment' },
  { value: 'annual', label: 'Annual contract' },
  { value: 'multi_year', label: 'Multi-year contract' },
];

export const BUDGET_FLEXIBILITY_OPTIONS: readonly OptionDescriptor<BudgetFlexibility>[] = [
  { value: 'strict', label: 'Strict ceiling (0% overage)' },
  { value: 'moderate_10_percent', label: 'Moderate (+10% flexibility)' },
  { value: 'flexible_20_percent', label: 'Flexible (+20% flexibility)' },
];

const ClientGtmCategorySchema = z.enum(
  CANONICAL_GTM_CATEGORIES as [GtmCategory, ...GtmCategory[]]
);

export const ClientBusinessContextSchema = z
  .object({
    business_model: z.enum(['b2b_saas', 'agency', 'services', 'other']),
    industry: z.string().trim().min(1, 'Industry is required'),
    company_stage: z.enum(['pre_seed', 'seed', 'series_a', 'growth', 'established']),
    employee_range: z.enum(['1_10', '11_50', '51_200', '201_500', '501_plus']),
    gtm_team_size: z
      .number()
      .int('GTM team size must be a whole number')
      .min(1, 'GTM team size must be at least 1')
      .max(500, 'GTM team size must not exceed 500'),
    primary_geography: z.enum(['india_domestic', 'global_us_eu', 'hybrid_india_global', 'other']),
    gtm_motion: z.enum([
      'founder_led',
      'inbound',
      'outbound',
      'product_led',
      'account_based',
      'partner_led',
      'hybrid',
    ]),
    average_deal_size: z.enum(['under_5k', '5k_25k', '25k_100k', '100k_plus']).nullish(),
    sales_cycle: z
      .enum(['under_1_month', '1_to_3_months', '3_to_6_months', '6_months_plus'])
      .nullish(),
  })
  .strict();

export const ClientStackInventoryItemSchema = z
  .object({
    id: z.string().trim().min(1, 'Tool entry ID is required'),
    source: z.enum(['published_catalogue', 'user_reported']),
    product_slug: z.string().nullish(),
    product_name: z.string().trim().min(1, 'Product name is required'),
    category: ClientGtmCategorySchema.nullish(),
    current_plan: z.string().nullish(),
    seat_count: z.number().int().min(1, 'Seat count must be at least 1').nullish(),
    recurring_cost: z.number().min(0, 'Recurring cost cannot be negative').nullish(),
    currency: z.string().nullish(),
    billing_interval: z.enum(['month', 'quarter', 'year', 'other']).nullish(),
    billing_basis: z.enum(['user', 'seat', 'account', 'usage', 'flat', 'other']).nullish(),
    primary_usage: z.string().nullish(),
    user_reported_capabilities: z.array(z.string()).default([]),
    user_reported_integrations: z.array(z.string()).default([]),
    status: z.enum(['essential', 'optional', 'under_evaluation']),
  })
  .strict()
  .refine(
    (item) => {
      if (item.source === 'published_catalogue') {
        return typeof item.product_slug === 'string' && item.product_slug.trim().length > 0;
      }
      return true;
    },
    {
      message: 'Select a published catalogue product or mark this tool as user-reported.',
      path: ['product_slug'],
    }
  );

export const ClientRequiredIntegrationSpecSchema = z
  .object({
    target_tool_name: z.string().trim().min(1, 'Target tool name is required'),
    acceptable_mechanisms: z
      .array(z.enum(['native', 'public_api', 'webhook', 'third_party_connector', 'custom']))
      .min(1, 'Select at least one acceptable integration mechanism'),
  })
  .strict();

export const ClientAuditRequirementSchema = z
  .object({
    id: z.string().trim().min(1, 'Requirement ID is required'),
    capability: z.string().trim().min(1, 'Capability description is required'),
    capability_id: CapabilityIdSchema.nullish(),
    category: ClientGtmCategorySchema.nullish(),
    priority: z.enum(['mandatory', 'important', 'optional']),
    source: z.enum(['user_defined', 'context_derived']),
    required_integration: ClientRequiredIntegrationSpecSchema.nullish(),
    additional_context: z.string().nullish(),
    required_directionality: z
      .enum(['bidirectional', 'inbound', 'outbound', 'unknown'])
      .nullish(),
    required_trigger_model: z
      .enum(['real_time', 'event_driven', 'scheduled', 'manual', 'unknown'])
      .nullish(),
  })
  .strict();

export const ClientBudgetConstraintsSchema = z
  .object({
    max_recurring_budget: z
      .number()
      .finite('Maximum recurring budget must be a valid number')
      .min(0, 'Maximum recurring budget cannot be negative'),
    currency: z.string().trim().min(1, 'Budget currency is required'),
    tax_inclusive: z.boolean(),
    billing_preference: z.enum(['monthly', 'annual', 'flexible']),
    max_acceptable_commitment: z.enum(['none', 'monthly', 'annual', 'multi_year']),
    budget_flexibility: z.enum(['strict', 'moderate_10_percent', 'flexible_20_percent']),
  })
  .strict();

export const ClientFxRateSchema = z
  .object({
    from_currency: z.string().trim().min(1, 'Source currency is required'),
    to_currency: z.string().trim().min(1, 'Target currency is required'),
    rate: z.number().finite('FX rate must be finite').positive('FX rate must be strictly positive'),
    source: z.string().trim().min(1, 'FX rate source is required'),
    as_of_timestamp: z
      .string()
      .trim()
      .min(1, 'FX rate date/time is required')
      .refine(
        (ts) => !Number.isNaN(Date.parse(ts)),
        'FX rate timestamp must be a valid ISO-8601 date/time string'
      ),
  })
  .strict();

export const ClientQuantityContextSchema = z
  .object({
    confirmed_seats: z.number().int().min(1).nullish(),
    confirmed_users: z.number().int().min(1).nullish(),
    is_account_total_confirmed: z.boolean().nullish(),
  })
  .strict();

export const ClientExplicitDependencySchema = z
  .object({
    prerequisite_action_id: z.string().trim().min(1, 'Prerequisite action ID is required'),
    dependent_action_id: z.string().trim().min(1, 'Dependent action ID is required'),
    reason: z.string().trim().min(1, 'Dependency reason is required'),
  })
  .strict();

export const ClientAuditRequestSchema = z
  .object({
    business_context: ClientBusinessContextSchema,
    existing_stack: z.array(ClientStackInventoryItemSchema),
    requirements: z.array(ClientAuditRequirementSchema),
    budget: ClientBudgetConstraintsSchema,
    fx_rates: z.array(ClientFxRateSchema).optional(),
    quantity_context_by_slug: z
      .record(z.string().trim().min(1, 'Product slug is required'), ClientQuantityContextSchema)
      .optional(),
    allow_annual_to_monthly_amortization: z.boolean().optional(),
    explicit_dependencies: z.array(ClientExplicitDependencySchema).optional(),
    catalog_mode: z.enum(['published', 'prototype_demo']).optional(),
  })
  .strict();
export type ClientAuditRequestPayload = z.infer<typeof ClientAuditRequestSchema>;

export interface BusinessContextDraft {
  business_model: BusinessModel | '';
  industry: string;
  company_stage: CompanyStage | '';
  employee_range: EmployeeRange | '';
  gtm_team_size: string;
  primary_geography: TargetGeography | '';
  gtm_motion: GtmMotion | '';
  average_deal_size: DealSizeBand | '';
  sales_cycle: SalesCycleBand | '';
}

export interface BudgetConstraintsDraft {
  max_recurring_budget: string;
  currency: string;
  tax_inclusive: '' | 'true' | 'false';
  billing_preference: BillingPreference | '';
  max_acceptable_commitment: MaxCommitment | '';
  budget_flexibility: BudgetFlexibility | '';
}

export interface StackInventoryItemDraft {
  id: string;
  source: StackItemSource;
  product_slug: string;
  product_name: string;
  category: GtmCategory | '';
  current_plan: string;
  seat_count: string;
  recurring_cost: string;
  currency: string;
  billing_interval: BillingInterval | '';
  billing_basis: BillingBasis | '';
  primary_usage: string;
  user_reported_capabilities_text: string;
  user_reported_integrations_text: string;
  status: StackItemStatus;
}

export interface RequirementDraftItem {
  requirement: ClientGtmRequirement;
  preset?: GeneratedRequirementPreset;
  included: boolean;
  required_directionality: RequirementDirectionality | '';
  required_trigger_model: RequirementTriggerModel | '';
}

export interface FxRateDraft {
  id: string;
  from_currency: string;
  to_currency: string;
  rate: string;
  source: string;
  as_of_timestamp: string;
}

export interface QuantityContextDraft {
  id: string;
  product_slug: string;
  confirmed_seats: string;
  confirmed_users: string;
  is_account_total_confirmed: '' | 'true' | 'false';
}

export interface ExplicitDependencyDraft {
  id: string;
  prerequisite_action_id: string;
  dependent_action_id: string;
  reason: string;
}

export type StackCatalogMode = 'published' | 'prototype_demo';

export interface StackBuilderFormDraft {
  business_context: BusinessContextDraft;
  budget: BudgetConstraintsDraft;
  existing_stack: StackInventoryItemDraft[];
  fx_rates: FxRateDraft[];
  quantity_contexts: QuantityContextDraft[];
  allow_annual_to_monthly_amortization: boolean;
  explicit_dependencies: ExplicitDependencyDraft[];
  catalog_mode?: StackCatalogMode;
}

export interface ClientFormIssue {
  path: string;
  message: string;
}

export function createEmptyBusinessContextDraft(): BusinessContextDraft {
  return {
    business_model: '',
    industry: '',
    company_stage: '',
    employee_range: '',
    gtm_team_size: '',
    primary_geography: '',
    gtm_motion: '',
    average_deal_size: '',
    sales_cycle: '',
  };
}

export function createEmptyBudgetDraft(): BudgetConstraintsDraft {
  return {
    max_recurring_budget: '',
    currency: '',
    tax_inclusive: '',
    billing_preference: '',
    max_acceptable_commitment: '',
    budget_flexibility: '',
  };
}

export function createEmptyInventoryDraft(id: string): StackInventoryItemDraft {
  return {
    id,
    source: 'user_reported',
    product_slug: '',
    product_name: '',
    category: '',
    current_plan: '',
    seat_count: '',
    recurring_cost: '',
    currency: '',
    billing_interval: '',
    billing_basis: '',
    primary_usage: '',
    user_reported_capabilities_text: '',
    user_reported_integrations_text: '',
    status: 'essential',
  };
}

export function createEmptyStackBuilderDraft(): StackBuilderFormDraft {
  return {
    business_context: createEmptyBusinessContextDraft(),
    budget: createEmptyBudgetDraft(),
    existing_stack: [],
    fx_rates: [],
    quantity_contexts: [],
    allow_annual_to_monthly_amortization: false,
    explicit_dependencies: [],
  };
}

/**
 * Extracts strictly the genuinely supplied fields from `BusinessContextDraft`
 * so `generateRequirementPresets` never receives guessed/inferred context values.
 */
export function extractPartialBusinessContext(
  draft: BusinessContextDraft
): Partial<BusinessContext> {
  const partial: Partial<BusinessContext> = {};
  if (draft.business_model) partial.business_model = draft.business_model;
  if (draft.industry.trim()) partial.industry = draft.industry.trim();
  if (draft.company_stage) partial.company_stage = draft.company_stage;
  if (draft.employee_range) partial.employee_range = draft.employee_range;
  if (draft.primary_geography) partial.primary_geography = draft.primary_geography;
  if (draft.gtm_motion) partial.gtm_motion = draft.gtm_motion;
  if (draft.average_deal_size) partial.average_deal_size = draft.average_deal_size;
  if (draft.sales_cycle) partial.sales_cycle = draft.sales_cycle;

  const trimmedTeam = draft.gtm_team_size.trim();
  if (trimmedTeam !== '') {
    const parsedTeam = Number(trimmedTeam);
    if (Number.isInteger(parsedTeam) && parsedTeam >= 1 && parsedTeam <= 500) {
      partial.gtm_team_size = parsedTeam;
    }
  }
  return partial;
}

export function parseCommaSeparatedList(raw: string): string[] {
  return raw
    .split(/[\n,]/)
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0);
}

function parseOptionalPositiveInteger(
  raw: string,
  path: string,
  label: string,
  issues: ClientFormIssue[]
): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const num = Number(trimmed);
  if (!Number.isInteger(num) || num < 1) {
    issues.push({ path, message: `${label} must be a whole number of at least 1.` });
    return null;
  }
  return num;
}

function parseOptionalNonNegativeNumber(
  raw: string,
  path: string,
  label: string,
  issues: ClientFormIssue[]
): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num < 0) {
    issues.push({ path, message: `${label} must be zero or a positive number.` });
    return null;
  }
  return num;
}

/**
 * Returns the deterministic UI error key for a specific requirement ID and subpath.
 */
export function getRequirementFieldErrorKey(
  requirementId: string,
  fieldPath: string
): string {
  return `requirements.byId.${requirementId}.${fieldPath}`;
}

/**
 * Rewrites Zod `requirements.<submittedIndex>.<field>` paths back to stable
 * requirement ID keys so excluding/reordering rows never shifts errors.
 */
export function mapRequirementIssuePathToErrorKey(
  issuePath: string,
  includedRequirementIds: readonly string[]
): string {
  const match = /^requirements\.(\d+)\.(.+)$/.exec(issuePath);
  if (!match) return issuePath;
  const idx = Number(match[1]);
  const subPath = match[2];
  const reqId = includedRequirementIds[idx];
  if (!reqId || !subPath) return issuePath;
  return getRequirementFieldErrorKey(reqId, subPath);
}

/**
 * Serializes and validates WP2B draft state into the exact `POST /api/stack-builder/audit`
 * payload contract without emitting internal `notes` fields or guessing omitted fields.
 */
export function buildAuditRequestFromDraft(
  draft: StackBuilderFormDraft,
  requirementRows: readonly RequirementDraftItem[]
):
  | { ok: true; data: ClientAuditRequestPayload }
  | { ok: false; fieldErrors: Record<string, string>; issues: ClientFormIssue[] } {
  const preIssues: ClientFormIssue[] = [];
  const ctx = draft.business_context;
  const bgt = draft.budget;

  if (!ctx.business_model) {
    preIssues.push({
      path: 'business_context.business_model',
      message: 'Select a business model.',
    });
  }
  if (!ctx.company_stage) {
    preIssues.push({
      path: 'business_context.company_stage',
      message: 'Select a company stage.',
    });
  }
  if (!ctx.employee_range) {
    preIssues.push({
      path: 'business_context.employee_range',
      message: 'Select an employee range.',
    });
  }
  if (!ctx.primary_geography) {
    preIssues.push({
      path: 'business_context.primary_geography',
      message: 'Select a target geography.',
    });
  }
  if (!ctx.gtm_motion) {
    preIssues.push({
      path: 'business_context.gtm_motion',
      message: 'Select a GTM motion.',
    });
  }

  const teamSizeRaw = ctx.gtm_team_size.trim();
  const parsedTeamSize = teamSizeRaw === '' ? NaN : Number(teamSizeRaw);
  if (teamSizeRaw === '' || !Number.isInteger(parsedTeamSize)) {
    preIssues.push({
      path: 'business_context.gtm_team_size',
      message: 'Enter a whole number between 1 and 500 for GTM team size.',
    });
  }

  const maxBudgetRaw = bgt.max_recurring_budget.trim();
  const parsedBudget = maxBudgetRaw === '' ? NaN : Number(maxBudgetRaw);
  if (maxBudgetRaw === '' || !Number.isFinite(parsedBudget) || parsedBudget < 0) {
    preIssues.push({
      path: 'budget.max_recurring_budget',
      message: 'Enter a valid non-negative monthly budget ceiling.',
    });
  }

  if (bgt.tax_inclusive !== 'true' && bgt.tax_inclusive !== 'false') {
    preIssues.push({
      path: 'budget.tax_inclusive',
      message: 'Specify whether the budget ceiling is tax-inclusive.',
    });
  }
  if (!bgt.billing_preference) {
    preIssues.push({
      path: 'budget.billing_preference',
      message: 'Select a billing preference.',
    });
  }
  if (!bgt.max_acceptable_commitment) {
    preIssues.push({
      path: 'budget.max_acceptable_commitment',
      message: 'Select the maximum acceptable contract commitment.',
    });
  }
  if (!bgt.budget_flexibility) {
    preIssues.push({
      path: 'budget.budget_flexibility',
      message: 'Select a budget flexibility policy.',
    });
  }

  const normalizedStack = draft.existing_stack.map((item, idx) => {
    const seatCount = parseOptionalPositiveInteger(
      item.seat_count,
      `existing_stack.${idx}.seat_count`,
      'Seat count',
      preIssues
    );
    const recurringCost = parseOptionalNonNegativeNumber(
      item.recurring_cost,
      `existing_stack.${idx}.recurring_cost`,
      'Recurring cost',
      preIssues
    );
    const trimmedCurrency = item.currency.trim().toUpperCase();
    return {
      id: item.id,
      source: item.source,
      product_slug: item.product_slug.trim() || null,
      product_name: item.product_name.trim(),
      category: item.category || null,
      current_plan: item.current_plan.trim() || null,
      seat_count: seatCount,
      recurring_cost: recurringCost,
      currency: trimmedCurrency || null,
      billing_interval: item.billing_interval || null,
      billing_basis: item.billing_basis || null,
      primary_usage: item.primary_usage.trim() || null,
      user_reported_capabilities: parseCommaSeparatedList(
        item.user_reported_capabilities_text
      ),
      user_reported_integrations: parseCommaSeparatedList(
        item.user_reported_integrations_text
      ),
      status: item.status,
    };
  });

  const includedRequirementRows = requirementRows.filter((row) => row.included);
  const includedRequirementIds = includedRequirementRows.map((row) => row.requirement.id);
  const normalizedRequirements = includedRequirementRows.map((row) => {
      const req = row.requirement;
      const item: Record<string, unknown> = {
        id: req.id,
        capability: req.capability.trim(),
        capability_id: req.capability_id ?? null,
        category: req.category ?? null,
        priority: req.priority,
        source: req.source,
        required_integration: req.required_integration
          ? {
              target_tool_name: req.required_integration.target_tool_name.trim(),
              acceptable_mechanisms: [...req.required_integration.acceptable_mechanisms],
            }
          : null,
        additional_context:
          typeof req.additional_context === 'string' && req.additional_context.trim().length > 0
            ? req.additional_context.trim()
            : null,
      };
      if (row.required_directionality) {
        item.required_directionality = row.required_directionality;
      }
      if (row.required_trigger_model) {
        item.required_trigger_model = row.required_trigger_model;
      }
      return item;
    });

  const fxRates = draft.fx_rates.map((fx, idx) => {
    const rateNum = Number(fx.rate.trim());
    if (!fx.rate.trim() || !Number.isFinite(rateNum) || rateNum <= 0) {
      preIssues.push({
        path: `fx_rates.${idx}.rate`,
        message: 'FX rate must be a strictly positive number.',
      });
    }
    return {
      from_currency: fx.from_currency.trim().toUpperCase(),
      to_currency: fx.to_currency.trim().toUpperCase(),
      rate: rateNum,
      source: fx.source.trim(),
      as_of_timestamp: fx.as_of_timestamp.trim(),
    };
  });

  const quantityMap: Record<string, z.infer<typeof ClientQuantityContextSchema>> = {};
  const seenNormalizedSlugs = new Set<string>();
  draft.quantity_contexts.forEach((qc, idx) => {
    const rawSlug = qc.product_slug.trim();
    const normSlug = rawSlug.toLowerCase();
    if (!normSlug) {
      preIssues.push({
        path: `quantity_context_by_slug.${idx}`,
        message: 'Product slug is required for confirmed quantity overrides.',
      });
      return;
    }
    if (seenNormalizedSlugs.has(normSlug)) {
      preIssues.push({
        path: `quantity_context_by_slug.${rawSlug}`,
        message: `Duplicate normalized product slug "${normSlug}".`,
      });
      return;
    }
    seenNormalizedSlugs.add(normSlug);
    const entry: z.infer<typeof ClientQuantityContextSchema> = {};
    const seats = parseOptionalPositiveInteger(
      qc.confirmed_seats,
      `quantity_context_by_slug.${rawSlug}.confirmed_seats`,
      'Confirmed seats',
      preIssues
    );
    const users = parseOptionalPositiveInteger(
      qc.confirmed_users,
      `quantity_context_by_slug.${rawSlug}.confirmed_users`,
      'Confirmed users',
      preIssues
    );
    if (seats !== null) entry.confirmed_seats = seats;
    if (users !== null) entry.confirmed_users = users;
    if (qc.is_account_total_confirmed === 'true') entry.is_account_total_confirmed = true;
    if (qc.is_account_total_confirmed === 'false') entry.is_account_total_confirmed = false;
    quantityMap[rawSlug] = entry;
  });

  const explicitDependencies = draft.explicit_dependencies.map((dep) => ({
    prerequisite_action_id: dep.prerequisite_action_id.trim(),
    dependent_action_id: dep.dependent_action_id.trim(),
    reason: dep.reason.trim(),
  }));

  const rawCandidate: Record<string, unknown> = {
    business_context: {
      business_model: ctx.business_model,
      industry: ctx.industry.trim(),
      company_stage: ctx.company_stage,
      employee_range: ctx.employee_range,
      gtm_team_size: parsedTeamSize,
      primary_geography: ctx.primary_geography,
      gtm_motion: ctx.gtm_motion,
      average_deal_size: ctx.average_deal_size || null,
      sales_cycle: ctx.sales_cycle || null,
    },
    existing_stack: normalizedStack,
    requirements: normalizedRequirements,
    budget: {
      max_recurring_budget: parsedBudget,
      currency: bgt.currency.trim().toUpperCase(),
      tax_inclusive: bgt.tax_inclusive === 'true',
      billing_preference: bgt.billing_preference,
      max_acceptable_commitment: bgt.max_acceptable_commitment,
      budget_flexibility: bgt.budget_flexibility,
    },
  };

  if (fxRates.length > 0) rawCandidate.fx_rates = fxRates;
  if (Object.keys(quantityMap).length > 0) {
    rawCandidate.quantity_context_by_slug = quantityMap;
  }
  if (draft.allow_annual_to_monthly_amortization) {
    rawCandidate.allow_annual_to_monthly_amortization = true;
  }
  if (explicitDependencies.length > 0) {
    rawCandidate.explicit_dependencies = explicitDependencies;
  }
  if (draft.catalog_mode === 'prototype_demo') {
    rawCandidate.catalog_mode = 'prototype_demo';
  }

  const parsed = ClientAuditRequestSchema.safeParse(rawCandidate);
  const combinedIssues: ClientFormIssue[] = [...preIssues];

  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const issuePath = issue.path.map(String).join('.') || '<root>';
      if (!combinedIssues.some((existing) => existing.path === issuePath)) {
        combinedIssues.push({ path: issuePath, message: issue.message });
      }
    }
  }

  if (combinedIssues.length > 0 || !parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of combinedIssues) {
      const mappedPath = mapRequirementIssuePathToErrorKey(
        issue.path,
        includedRequirementIds
      );
      if (!(mappedPath in fieldErrors)) {
        fieldErrors[mappedPath] = issue.message;
      }
    }
    return { ok: false, fieldErrors, issues: combinedIssues };
  }

  return { ok: true, data: parsed.data };
}

export function isClientSafeAuditSuccessResponse(
  value: unknown
): value is ClientSafeAuditSuccessResponse {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    candidate.ok === true &&
    typeof candidate.execution_metadata === 'object' &&
    candidate.execution_metadata !== null &&
    typeof candidate.audit_result === 'object' &&
    candidate.audit_result !== null &&
    typeof candidate.audit_details === 'object' &&
    candidate.audit_details !== null &&
    typeof candidate.action_resolution === 'object' &&
    candidate.action_resolution !== null &&
    typeof candidate.roadmap === 'object' &&
    candidate.roadmap !== null
  );
}

export function isClientSafeAuditErrorResponse(
  value: unknown
): value is ClientSafeAuditErrorResponse {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Record<string, unknown>;
  if (candidate.ok !== false) return false;
  const err = candidate.error as Record<string, unknown> | undefined;
  return (
    typeof err === 'object' &&
    err !== null &&
    (err.code === 'VALIDATION_ERROR' ||
      err.code === 'INVARIANT_ERROR' ||
      err.code === 'INTERNAL_ERROR') &&
    typeof err.message === 'string' &&
    err.message.trim().length > 0
  );
}
