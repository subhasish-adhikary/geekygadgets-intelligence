import { z } from 'zod';
import type { CapabilityId } from '@/types/capability';
import { CapabilityIdSchema } from './capability-taxonomy';
import { CANONICAL_GTM_CATEGORIES } from '@/types/catalogue';
import type {
  BusinessContext,
  CompanyStage,
  GtmCategory,
  GtmMotion,
  GtmRequirement,
  RequiredIntegrationSpec,
  RequirementPriority,
  RequirementSource,
} from '@/types/stack-builder';

export const PRESET_RULES_VERSION = '0.1.0-phase4.5-wp1';

export type PresetRuleTriggerField =
  | 'gtm_motion'
  | 'company_stage'
  | 'gtm_team_size';

/**
 * Browser-safe requirement contract matching Phase 4.1 GtmRequirement structure
 * while using `additional_context` instead of `notes` so client bundles never
 * emit internal `notes` object keys.
 */
export type ClientGtmRequirement = Omit<GtmRequirement, 'notes'> & {
  additional_context?: string | null;
};

export interface PresetProvenanceMetadata {
  rule_id: string;
  rationale: string;
  triggered_by_fields: PresetRuleTriggerField[];
  default_priority: RequirementPriority;
  default_capability: string;
  default_capability_id?: CapabilityId | null;
  default_category: GtmCategory;
}

export interface GeneratedRequirementPreset {
  requirement: ClientGtmRequirement;
  metadata: PresetProvenanceMetadata;
}

export interface SkippedPresetRule {
  rule_id: string;
  category: GtmCategory;
  missing_fields: PresetRuleTriggerField[];
  reason: string;
}

export interface RequirementPresetResult {
  preset_rules_version: string;
  presets: GeneratedRequirementPreset[];
  skipped_rules: SkippedPresetRule[];
}

export interface RequirementPresetEditPatch {
  capability?: string;
  category?: GtmCategory | null;
  priority?: RequirementPriority;
  required_integration?: RequiredIntegrationSpec | null;
  additional_context?: string | null;
}

export interface UserDefinedRequirementInput {
  id: string;
  capability: string;
  capability_id?: CapabilityId | null;
  category?: GtmCategory | null;
  priority: RequirementPriority;
  required_integration?: RequiredIntegrationSpec | null;
  additional_context?: string | null;
}

const CANONICAL_CATEGORY_ORDER = new Map<GtmCategory, number>(
  CANONICAL_GTM_CATEGORIES.map((category, index) => [category, index])
);

const ADVANCED_STAGES: ReadonlySet<CompanyStage> = new Set([
  'series_a',
  'growth',
  'established',
]);

const OUTBOUND_MOTIONS: ReadonlySet<GtmMotion> = new Set([
  'outbound',
  'account_based',
  'hybrid',
]);

const ANALYTICS_MOTIONS: ReadonlySet<GtmMotion> = new Set([
  'inbound',
  'product_led',
  'account_based',
  'hybrid',
]);

const ClientGtmCategorySchema = z.enum(
  CANONICAL_GTM_CATEGORIES as [GtmCategory, ...GtmCategory[]]
);

const ClientCompanyStageSchema = z.enum([
  'pre_seed',
  'seed',
  'series_a',
  'growth',
  'established',
]);

const ClientGtmMotionSchema = z.enum([
  'founder_led',
  'inbound',
  'outbound',
  'product_led',
  'account_based',
  'partner_led',
  'hybrid',
]);

const ClientRequirementPrioritySchema = z.enum([
  'mandatory',
  'important',
  'optional',
]);

const ClientIntegrationMechanismSchema = z.enum([
  'native',
  'public_api',
  'webhook',
  'third_party_connector',
  'custom',
]);

const ClientRequiredIntegrationSpecSchema = z.object({
  target_tool_name: z.string().min(1, 'Target tool name is required'),
  acceptable_mechanisms: z
    .array(ClientIntegrationMechanismSchema)
    .min(1, 'At least one acceptable mechanism must be provided'),
});

const PatchValidationSchema = z
  .object({
    capability: z.string().trim().min(1, 'Capability description is required').optional(),
    category: ClientGtmCategorySchema.nullish(),
    priority: ClientRequirementPrioritySchema.optional(),
    required_integration: ClientRequiredIntegrationSpecSchema.nullish(),
    additional_context: z.string().nullish(),
  })
  .strict();

const UserRequirementValidationSchema = z
  .object({
    id: z.string().trim().min(1, 'Requirement ID is required'),
    capability: z.string().trim().min(1, 'Capability description is required'),
    capability_id: CapabilityIdSchema.nullish(),
    category: ClientGtmCategorySchema.nullish(),
    priority: ClientRequirementPrioritySchema,
    required_integration: ClientRequiredIntegrationSpecSchema.nullish(),
    additional_context: z.string().nullish(),
  })
  .strict();

interface NormalizedPartialContext {
  gtm_motion: GtmMotion | null;
  company_stage: CompanyStage | null;
  gtm_team_size: number | null;
}

function normalizePartialContext(context: Partial<BusinessContext>): NormalizedPartialContext {
  const motionParsed =
    context.gtm_motion !== undefined ? ClientGtmMotionSchema.safeParse(context.gtm_motion) : null;
  const stageParsed =
    context.company_stage !== undefined
      ? ClientCompanyStageSchema.safeParse(context.company_stage)
      : null;
  const teamSize =
    typeof context.gtm_team_size === 'number' &&
    Number.isInteger(context.gtm_team_size) &&
    context.gtm_team_size >= 1 &&
    context.gtm_team_size <= 500
      ? context.gtm_team_size
      : null;

  return {
    gtm_motion: motionParsed?.success ? motionParsed.data : null,
    company_stage: stageParsed?.success ? stageParsed.data : null,
    gtm_team_size: teamSize,
  };
}

function normalizeCapabilityForComparison(value: string): string {
  return value.trim().replace(/\s+/g, ' ').toLowerCase();
}

function buildPreset(params: {
  id: string;
  rule_id: string;
  capability: string;
  capability_id: CapabilityId;
  category: GtmCategory;
  priority: 'important' | 'optional';
  rationale: string;
  triggered_by_fields: PresetRuleTriggerField[];
}): GeneratedRequirementPreset {
  return {
    requirement: {
      id: params.id,
      capability: params.capability,
      capability_id: params.capability_id,
      category: params.category,
      priority: params.priority,
      source: 'context_derived',
      required_integration: null,
    },
    metadata: {
      rule_id: params.rule_id,
      rationale: params.rationale,
      triggered_by_fields: [...params.triggered_by_fields],
      default_priority: params.priority,
      default_capability: params.capability,
      default_category: params.category,
    },
  };
}

/**
 * Generates deterministic, editable requirement presets strictly from supplied
 * fields in `Partial<BusinessContext>` without inferring missing values or
 * automatically assigning mandatory priority or integration requirements.
 */
export function generateRequirementPresets(
  context: Partial<BusinessContext>
): RequirementPresetResult {
  const ctx = normalizePartialContext(context ?? {});
  const presets: GeneratedRequirementPreset[] = [];
  const skippedRules: SkippedPresetRule[] = [];

  // 1. CRM and Revenue Operations (core -> 'important')
  if (ctx.gtm_motion === null) {
    skippedRules.push({
      rule_id: 'rule-crm-revenue-ops',
      category: 'CRM and Revenue Operations',
      missing_fields: ['gtm_motion'],
      reason: 'Skipped CRM and Revenue Operations preset because gtm_motion was not supplied.',
    });
  } else if (ctx.gtm_motion === 'founder_led') {
    presets.push(
      buildPreset({
        id: 'preset-crm-revenue-ops',
        rule_id: 'rule-crm-revenue-ops',
        capability: 'Pipeline and deal tracking',
        capability_id: 'crm.pipeline',
        category: 'CRM and Revenue Operations',
        priority: 'important',
        rationale: 'Suggested because gtm_motion is founder_led; lightweight deal visibility helps structure early sales.',
        triggered_by_fields: ['gtm_motion'],
      })
    );
  } else {
    presets.push(
      buildPreset({
        id: 'preset-crm-revenue-ops',
        rule_id: 'rule-crm-revenue-ops',
        capability: 'CRM pipeline and contact management',
        capability_id: 'crm.pipeline',
        category: 'CRM and Revenue Operations',
        priority: 'important',
        rationale: `Suggested because gtm_motion is ${ctx.gtm_motion}; structured pipeline and contact management support repeatable execution.`,
        triggered_by_fields: ['gtm_motion'],
      })
    );
  }

  // 2. Prospecting and Enrichment (secondary -> 'optional')
  if (ctx.gtm_motion === null) {
    skippedRules.push({
      rule_id: 'rule-prospecting-enrichment',
      category: 'Prospecting and Enrichment',
      missing_fields: ['gtm_motion'],
      reason: 'Skipped Prospecting and Enrichment preset because gtm_motion was not supplied.',
    });
  } else if (OUTBOUND_MOTIONS.has(ctx.gtm_motion)) {
    const teamQualified = ctx.gtm_team_size !== null && ctx.gtm_team_size >= 2;
    const stageQualified = ctx.company_stage !== null && ctx.company_stage !== 'pre_seed';

    if (teamQualified || stageQualified) {
      const triggeredFields: PresetRuleTriggerField[] = ['gtm_motion'];
      if (teamQualified) triggeredFields.push('gtm_team_size');
      if (stageQualified) triggeredFields.push('company_stage');

      presets.push(
        buildPreset({
          id: 'preset-prospecting-enrichment',
          rule_id: 'rule-prospecting-enrichment',
          capability: 'Lead prospecting and contact enrichment',
          capability_id: 'prospecting.contact_enrichment',
          category: 'Prospecting and Enrichment',
          priority: 'optional',
          rationale: `Suggested for ${ctx.gtm_motion} motion alongside supplied team size or stage context.`,
          triggered_by_fields: triggeredFields,
        })
      );
    } else if (ctx.gtm_team_size === null || ctx.company_stage === null) {
      const missing: PresetRuleTriggerField[] = [];
      if (ctx.gtm_team_size === null) missing.push('gtm_team_size');
      if (ctx.company_stage === null) missing.push('company_stage');
      skippedRules.push({
        rule_id: 'rule-prospecting-enrichment',
        category: 'Prospecting and Enrichment',
        missing_fields: missing,
        reason: `Skipped Prospecting and Enrichment preset because ${missing.join(', ')} is missing to evaluate team size (>= 2) or non-pre_seed stage.`,
      });
    }
  }

  // 3. Sales Engagement and Outbound (core -> 'important')
  if (ctx.gtm_motion === null) {
    skippedRules.push({
      rule_id: 'rule-sales-engagement-outbound',
      category: 'Sales Engagement and Outbound',
      missing_fields: ['gtm_motion'],
      reason: 'Skipped Sales Engagement and Outbound preset because gtm_motion was not supplied.',
    });
  } else if (OUTBOUND_MOTIONS.has(ctx.gtm_motion)) {
    presets.push(
      buildPreset({
        id: 'preset-sales-engagement-outbound',
        rule_id: 'rule-sales-engagement-outbound',
        capability: 'Outbound sales engagement and sequencing',
        capability_id: 'sales.outbound',
        category: 'Sales Engagement and Outbound',
        priority: 'important',
        rationale: `Suggested because gtm_motion is ${ctx.gtm_motion}.`,
        triggered_by_fields: ['gtm_motion'],
      })
    );
  }

  // 4. Marketing Automation and ABM (core for inbound/ABM/hybrid -> 'important'; product_led nurture -> 'optional')
  if (ctx.gtm_motion === null) {
    skippedRules.push({
      rule_id: 'rule-marketing-automation-abm',
      category: 'Marketing Automation and ABM',
      missing_fields: ['gtm_motion'],
      reason: 'Skipped Marketing Automation and ABM preset because gtm_motion was not supplied.',
    });
  } else if (
    ctx.gtm_motion === 'inbound' ||
    ctx.gtm_motion === 'account_based' ||
    ctx.gtm_motion === 'hybrid'
  ) {
    const capability =
      ctx.gtm_motion === 'account_based'
        ? 'Account-based marketing and campaign orchestration'
        : 'Inbound marketing automation and lead nurturing';
    presets.push(
      buildPreset({
        id: 'preset-marketing-automation-abm',
        rule_id: 'rule-marketing-automation-abm',
        capability,
        capability_id: ctx.gtm_motion === 'account_based' ? 'marketing.abm' : 'marketing.email_automation',
        category: 'Marketing Automation and ABM',
        priority: 'important',
        rationale: `Suggested because gtm_motion is ${ctx.gtm_motion}.`,
        triggered_by_fields: ['gtm_motion'],
      })
    );
  } else if (ctx.gtm_motion === 'product_led') {
    presets.push(
      buildPreset({
        id: 'preset-marketing-automation-abm',
        rule_id: 'rule-marketing-automation-abm',
        capability: 'Product-led lifecycle nurture and messaging',
        capability_id: 'marketing.email_automation',
        category: 'Marketing Automation and ABM',
        priority: 'optional',
        rationale: 'Suggested because gtm_motion is product_led; optional lifecycle messaging supports user activation.',
        triggered_by_fields: ['gtm_motion'],
      })
    );
  }

  // 5. Workflow Automation (secondary -> 'optional')
  const workflowByTeam = ctx.gtm_team_size !== null && ctx.gtm_team_size >= 5;
  const workflowByStage = ctx.company_stage !== null && ADVANCED_STAGES.has(ctx.company_stage);
  const workflowByMotion = ctx.gtm_motion === 'hybrid';

  if (workflowByTeam || workflowByStage || workflowByMotion) {
    const triggeredFields: PresetRuleTriggerField[] = [];
    if (workflowByTeam) triggeredFields.push('gtm_team_size');
    if (workflowByStage) triggeredFields.push('company_stage');
    if (workflowByMotion) triggeredFields.push('gtm_motion');

    presets.push(
      buildPreset({
        id: 'preset-workflow-automation',
        rule_id: 'rule-workflow-automation',
        capability: 'Workflow automation and cross-tool routing',
        capability_id: 'automation.workflow_execution',
        category: 'Workflow Automation',
        priority: 'optional',
        rationale: 'Suggested based on team coordination complexity from supplied team size, stage, or hybrid motion.',
        triggered_by_fields: triggeredFields,
      })
    );
  } else if (
    ctx.gtm_team_size === null ||
    ctx.company_stage === null ||
    ctx.gtm_motion === null
  ) {
    const missing: PresetRuleTriggerField[] = [];
    if (ctx.gtm_team_size === null) missing.push('gtm_team_size');
    if (ctx.company_stage === null) missing.push('company_stage');
    if (ctx.gtm_motion === null) missing.push('gtm_motion');
    skippedRules.push({
      rule_id: 'rule-workflow-automation',
      category: 'Workflow Automation',
      missing_fields: missing,
      reason: `Skipped Workflow Automation preset because ${missing.join(', ')} is missing to evaluate team size (>= 5), stage, or hybrid motion.`,
    });
  }

  // 6. Analytics and Attribution (secondary -> 'optional')
  const analyticsByMotion = ctx.gtm_motion !== null && ANALYTICS_MOTIONS.has(ctx.gtm_motion);
  const analyticsByStage = ctx.company_stage !== null && ADVANCED_STAGES.has(ctx.company_stage);

  if (analyticsByMotion || analyticsByStage) {
    const triggeredFields: PresetRuleTriggerField[] = [];
    if (analyticsByMotion) triggeredFields.push('gtm_motion');
    if (analyticsByStage) triggeredFields.push('company_stage');

    presets.push(
      buildPreset({
        id: 'preset-analytics-attribution',
        rule_id: 'rule-analytics-attribution',
        capability: 'GTM analytics and revenue attribution',
        capability_id: 'analytics.attribution',
        category: 'Analytics and Attribution',
        priority: 'optional',
        rationale: 'Suggested based on supplied GTM motion or scaling stage for funnel visibility.',
        triggered_by_fields: triggeredFields,
      })
    );
  } else if (ctx.gtm_motion === null || ctx.company_stage === null) {
    const missing: PresetRuleTriggerField[] = [];
    if (ctx.gtm_motion === null) missing.push('gtm_motion');
    if (ctx.company_stage === null) missing.push('company_stage');
    skippedRules.push({
      rule_id: 'rule-analytics-attribution',
      category: 'Analytics and Attribution',
      missing_fields: missing,
      reason: `Skipped Analytics and Attribution preset because ${missing.join(', ')} is missing to evaluate motion or stage.`,
    });
  }

  // Canonical sort by category then capability
  presets.sort((a, b) => {
    const catRankA = a.requirement.category ? (CANONICAL_CATEGORY_ORDER.get(a.requirement.category) ?? 99) : 99;
    const catRankB = b.requirement.category ? (CANONICAL_CATEGORY_ORDER.get(b.requirement.category) ?? 99) : 99;
    if (catRankA !== catRankB) return catRankA - catRankB;
    return a.requirement.capability.localeCompare(b.requirement.capability);
  });

  return {
    preset_rules_version: PRESET_RULES_VERSION,
    presets,
    skipped_rules: skippedRules,
  };
}

/**
 * Applies user edits to a context-derived requirement preset with explicit provenance rules:
 * - Changing priority, category, required_integration, or additional_context preserves source.
 * - Changing capability text transitions source to 'user_defined'.
 */
export function applyRequirementPresetEdit(
  preset: GeneratedRequirementPreset,
  patch: RequirementPresetEditPatch
): GeneratedRequirementPreset {
  const validatedPatch = PatchValidationSchema.parse(patch);

  const nextCapability =
    validatedPatch.capability !== undefined
      ? validatedPatch.capability
      : preset.requirement.capability;

  const capabilityChanged =
    normalizeCapabilityForComparison(nextCapability) !==
    normalizeCapabilityForComparison(preset.requirement.capability);

  const nextSource: RequirementSource = capabilityChanged
    ? 'user_defined'
    : preset.requirement.source;

  const nextRequirement: ClientGtmRequirement = {
    id: preset.requirement.id,
    capability: nextCapability,
    category:
      validatedPatch.category !== undefined
        ? validatedPatch.category
        : preset.requirement.category ?? null,
    priority:
      validatedPatch.priority !== undefined
        ? validatedPatch.priority
        : preset.requirement.priority,
    source: nextSource,
    required_integration:
      validatedPatch.required_integration !== undefined
        ? validatedPatch.required_integration
        : preset.requirement.required_integration ?? null,
  };

  if (!capabilityChanged && preset.requirement.capability_id) {
    nextRequirement.capability_id = preset.requirement.capability_id;
  }

  const nextAdditionalContext =
    validatedPatch.additional_context !== undefined
      ? validatedPatch.additional_context
      : preset.requirement.additional_context;

  if (nextAdditionalContext !== undefined) {
    nextRequirement.additional_context = nextAdditionalContext;
  }

  return {
    requirement: nextRequirement,
    metadata: {
      ...preset.metadata,
      triggered_by_fields: [...preset.metadata.triggered_by_fields],
    },
  };
}

/**
 * Creates a manual user-defined requirement row without emitting internal `notes` properties.
 */
export function createUserDefinedRequirement(
  input: UserDefinedRequirementInput
): ClientGtmRequirement {
  const validated = UserRequirementValidationSchema.parse(input);

  const requirement: ClientGtmRequirement = {
    id: validated.id,
    capability: validated.capability,
    capability_id: validated.capability_id ?? null,
    category: validated.category ?? null,
    priority: validated.priority,
    source: 'user_defined',
    required_integration: validated.required_integration ?? null,
  };

  if (validated.additional_context !== undefined) {
    requirement.additional_context = validated.additional_context;
  }
  if (validated.capability_id === undefined) {
    delete requirement.capability_id;
  }

  return requirement;
}
