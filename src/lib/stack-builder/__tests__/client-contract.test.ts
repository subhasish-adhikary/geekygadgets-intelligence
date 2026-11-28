/**
 * @vitest-environment node
 */
import { describe, expect, it } from 'vitest';
import {
  buildAuditRequestFromDraft,
  createEmptyInventoryDraft,
  createEmptyStackBuilderDraft,
  extractPartialBusinessContext,
  getRequirementFieldErrorKey,
} from '../client-contract';
import {
  createUserDefinedRequirement,
  generateRequirementPresets,
} from '../requirement-presets';
import { StackBuilderOrchestrationRequestSchema } from '../orchestrator';

function collectKeys(value: unknown, acc = new Set<string>()): Set<string> {
  if (Array.isArray(value)) {
    for (const item of value) collectKeys(item, acc);
    return acc;
  }
  if (value !== null && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      acc.add(k);
      collectKeys(v, acc);
    }
  }
  return acc;
}

describe('Phase 4.5 WP2B Unit 1: Browser-Safe Client Contract & Request Builder', () => {
  it('starts with explicitly unselected business context and budget fields without inferring defaults', () => {
    const emptyDraft = createEmptyStackBuilderDraft();
    expect(emptyDraft.business_context.business_model).toBe('');
    expect(emptyDraft.business_context.gtm_motion).toBe('');
    expect(emptyDraft.budget.tax_inclusive).toBe('');
    expect(extractPartialBusinessContext(emptyDraft.business_context)).toEqual({});

    const validation = buildAuditRequestFromDraft(emptyDraft, []);
    expect(validation.ok).toBe(false);
    if (validation.ok) return;

    expect(validation.fieldErrors['business_context.business_model']).toBeDefined();
    expect(validation.fieldErrors['business_context.industry']).toBeDefined();
    expect(validation.fieldErrors['business_context.gtm_team_size']).toBeDefined();
    expect(validation.fieldErrors['budget.max_recurring_budget']).toBeDefined();
    expect(validation.fieldErrors['budget.tax_inclusive']).toBeDefined();
  });

  it('extracts only genuinely provided partial business context for deterministic presets', () => {
    const draft = createEmptyStackBuilderDraft();
    draft.business_context.gtm_motion = 'outbound';
    draft.business_context.gtm_team_size = '4';
    const partial = extractPartialBusinessContext(draft.business_context);
    expect(partial).toEqual({
      gtm_motion: 'outbound',
      gtm_team_size: 4,
    });

    const presetResult = generateRequirementPresets(partial);
    expect(presetResult.presets.length).toBeGreaterThan(0);
    expect(presetResult.skipped_rules.length).toBeGreaterThan(0);
  });

  it('produces valid POST /api/stack-builder/audit payloads passing server StackBuilderOrchestrationRequestSchema without emitting `notes` keys', () => {
    const draft = createEmptyStackBuilderDraft();
    draft.business_context = {
      business_model: 'b2b_saas',
      industry: 'Fintech',
      company_stage: 'seed',
      employee_range: '11_50',
      gtm_team_size: '8',
      primary_geography: 'hybrid_india_global',
      gtm_motion: 'outbound',
      average_deal_size: '5k_25k',
      sales_cycle: '1_to_3_months',
    };
    draft.budget = {
      max_recurring_budget: '1500',
      currency: 'usd',
      tax_inclusive: 'false',
      billing_preference: 'monthly',
      max_acceptable_commitment: 'annual',
      budget_flexibility: 'strict',
    };

    const inv = createEmptyInventoryDraft('inv-1');
    inv.product_name = 'Legacy CRM';
    inv.category = 'CRM and Revenue Operations';
    inv.recurring_cost = '200';
    inv.currency = 'usd';
    inv.billing_interval = 'month';
    inv.billing_basis = 'account';
    inv.user_reported_capabilities_text = 'Pipeline tracking, Contact sync';
    inv.user_reported_integrations_text = 'Slack';
    draft.existing_stack.push(inv);

    const presetResult = generateRequirementPresets(
      extractPartialBusinessContext(draft.business_context)
    );
    const customReq = createUserDefinedRequirement({
      id: 'req-custom-1',
      capability: 'Automated email sequencing',
      category: 'Sales Engagement and Outbound',
      priority: 'mandatory',
      required_integration: {
        target_tool_name: 'Legacy CRM',
        acceptable_mechanisms: ['native', 'public_api'],
      },
      additional_context: 'Needs CRM activity sync',
    });

    const built = buildAuditRequestFromDraft(draft, [
      ...presetResult.presets.map((p) => ({
        requirement: p.requirement,
        preset: p,
        included: true,
        required_directionality: '' as const,
        required_trigger_model: '' as const,
      })),
      {
        requirement: customReq,
        included: true,
        required_directionality: 'bidirectional',
        required_trigger_model: 'event_driven',
      },
    ]);

    expect(built.ok).toBe(true);
    if (!built.ok) return;

    // Must match authoritative server strict schema 100%
    const serverCheck = StackBuilderOrchestrationRequestSchema.safeParse(built.data);
    expect(serverCheck.success).toBe(true);

    // Uppercase currency normalization
    expect(built.data.budget.currency).toBe('USD');
    expect(built.data.existing_stack[0]?.currency).toBe('USD');

    // Never emits internal `notes` or `evidence_references` object properties
    const allKeys = collectKeys(built.data);
    expect(allKeys.has('notes')).toBe(false);
    expect(allKeys.has('evidence_references')).toBe(false);
    expect(built.data.requirements.at(-1)?.additional_context).toBe('Needs CRM activity sync');
  });

  it('rejects duplicate normalized product slugs in quantity_context_by_slug and invalid numeric entries cleanly', () => {
    const draft = createEmptyStackBuilderDraft();
    draft.business_context = {
      business_model: 'agency',
      industry: 'SaaS Marketing',
      company_stage: 'series_a',
      employee_range: '11_50',
      gtm_team_size: '12',
      primary_geography: 'india_domestic',
      gtm_motion: 'inbound',
      average_deal_size: '',
      sales_cycle: '',
    };
    draft.budget = {
      max_recurring_budget: '50000',
      currency: 'INR',
      tax_inclusive: 'true',
      billing_preference: 'annual',
      max_acceptable_commitment: 'annual',
      budget_flexibility: 'moderate_10_percent',
    };
    draft.quantity_contexts = [
      {
        id: 'qc-1',
        product_slug: 'HubSpot',
        confirmed_seats: '5',
        confirmed_users: '',
        is_account_total_confirmed: '',
      },
      {
        id: 'qc-2',
        product_slug: 'hubspot',
        confirmed_seats: '8',
        confirmed_users: '',
        is_account_total_confirmed: '',
      },
    ];

    const built = buildAuditRequestFromDraft(draft, []);
    expect(built.ok).toBe(false);
    if (built.ok) return;
    expect(built.issues.some((i) => i.message.includes('Duplicate normalized product slug'))).toBe(
      true
    );
  });

  it('maps requirement fieldErrors by stable requirement ID even when earlier presets are excluded', () => {
    const draft = createEmptyStackBuilderDraft();
    draft.business_context = {
      business_model: 'b2b_saas',
      industry: 'Fintech',
      company_stage: 'seed',
      employee_range: '11_50',
      gtm_team_size: '8',
      primary_geography: 'india_domestic',
      gtm_motion: 'outbound',
      average_deal_size: '',
      sales_cycle: '',
    };
    draft.budget = {
      max_recurring_budget: '1000',
      currency: 'USD',
      tax_inclusive: 'false',
      billing_preference: 'monthly',
      max_acceptable_commitment: 'monthly',
      budget_flexibility: 'strict',
    };

    const presetResult = generateRequirementPresets(
      extractPartialBusinessContext(draft.business_context)
    );
    const firstPreset = presetResult.presets[0]!;
    const invalidCustom = createUserDefinedRequirement({
      id: 'req-user-invalid',
      capability: 'CRM activity sync',
      category: 'CRM and Revenue Operations',
      priority: 'mandatory',
      required_integration: null,
    });
    invalidCustom.required_integration = {
      target_tool_name: '   ',
      acceptable_mechanisms: ['native'],
    };

    const built = buildAuditRequestFromDraft(draft, [
      {
        requirement: firstPreset.requirement,
        preset: firstPreset,
        included: false,
        required_directionality: '',
        required_trigger_model: '',
      },
      {
        requirement: invalidCustom,
        included: true,
        required_directionality: '',
        required_trigger_model: '',
      },
    ]);

    expect(built.ok).toBe(false);
    if (built.ok) return;

    expect(
      built.fieldErrors[
        getRequirementFieldErrorKey(
          firstPreset.requirement.id,
          'required_integration.target_tool_name'
        )
      ]
    ).toBeUndefined();
    expect(
      built.fieldErrors[
        getRequirementFieldErrorKey(
          'req-user-invalid',
          'required_integration.target_tool_name'
        )
      ]
    ).toBeDefined();
  });
});
