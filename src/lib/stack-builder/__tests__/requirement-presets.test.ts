import { describe, it, expect } from 'vitest';
import { CANONICAL_GTM_CATEGORIES } from '@/types/catalogue';
import {
  PRESET_RULES_VERSION,
  applyRequirementPresetEdit,
  createUserDefinedRequirement,
  generateRequirementPresets,
} from '../requirement-presets';

describe('Phase 4.5 WP1C: Deterministic Context-Derived Requirement Presets', () => {
  it('generates founder-led lightweight CRM preset with conservative priority and zero mandatory defaults', () => {
    const res = generateRequirementPresets({
      gtm_motion: 'founder_led',
      company_stage: 'pre_seed',
      gtm_team_size: 1,
    });

    expect(res.preset_rules_version).toBe(PRESET_RULES_VERSION);
    expect(res.presets).toHaveLength(1);
    const crm = res.presets[0]!;
    expect(crm.requirement.capability).toBe('Pipeline and deal tracking');
    expect(crm.requirement.category).toBe('CRM and Revenue Operations');
    expect(crm.requirement.priority).toBe('important');
    expect(crm.requirement.source).toBe('context_derived');
    expect(crm.requirement.required_integration).toBeNull();
    expect(Object.prototype.hasOwnProperty.call(crm.requirement, 'notes')).toBe(false);
    expect(res.presets.every((p) => p.requirement.priority !== 'mandatory')).toBe(true);
  });

  it('generates outbound + enrichment presets in canonical category order without inferring mandatory priority or integrations', () => {
    const res = generateRequirementPresets({
      business_model: 'b2b_saas',
      company_stage: 'seed',
      gtm_team_size: 4,
      gtm_motion: 'outbound',
    });

    const categories = res.presets.map((p) => p.requirement.category);
    expect(categories).toEqual([
      'CRM and Revenue Operations',
      'Prospecting and Enrichment',
      'Sales Engagement and Outbound',
    ]);

    // Check canonical ordering matches CANONICAL_GTM_CATEGORIES indices
    const indices = categories.map((c) => CANONICAL_GTM_CATEGORIES.indexOf(c!));
    expect(indices).toEqual([...indices].sort((a, b) => a - b));

    // Check core vs secondary priority defaults
    expect(res.presets[0]!.requirement.priority).toBe('important');
    expect(res.presets[1]!.requirement.priority).toBe('optional');
    expect(res.presets[2]!.requirement.priority).toBe('important');

    for (const preset of res.presets) {
      expect(preset.requirement.source).toBe('context_derived');
      expect(preset.requirement.required_integration).toBeNull();
      expect(preset.requirement.priority).not.toBe('mandatory');
      expect(Object.prototype.hasOwnProperty.call(preset.requirement, 'notes')).toBe(false);
    }
  });

  it('evaluates inbound, product_led, account_based, and hybrid motions accurately', () => {
    const hybrid = generateRequirementPresets({
      gtm_motion: 'hybrid',
      company_stage: 'series_a',
      gtm_team_size: 6,
    });
    expect(hybrid.presets).toHaveLength(6);
    expect(hybrid.skipped_rules).toHaveLength(0);

    const productLed = generateRequirementPresets({
      gtm_motion: 'product_led',
      company_stage: 'seed',
      gtm_team_size: 3,
    });
    const plCategories = productLed.presets.map((p) => p.requirement.category);
    expect(plCategories).toEqual([
      'CRM and Revenue Operations',
      'Marketing Automation and ABM',
      'Analytics and Attribution',
    ]);
    expect(productLed.presets[1]!.requirement.priority).toBe('optional');
    expect(productLed.presets[1]!.requirement.capability).toContain('lifecycle');

    const abm = generateRequirementPresets({
      gtm_motion: 'account_based',
      company_stage: 'growth',
      gtm_team_size: 10,
    });
    expect(abm.presets.map((p) => p.requirement.category)).toEqual(CANONICAL_GTM_CATEGORIES);
  });

  it('handles partial context safely by skipping undetermined rules with explicit missing fields and reasons (never guessing)', () => {
    const emptyRes = generateRequirementPresets({});
    expect(emptyRes.presets).toHaveLength(0);
    expect(emptyRes.skipped_rules.length).toBeGreaterThanOrEqual(5);
    expect(
      emptyRes.skipped_rules.some(
        (s) =>
          s.rule_id === 'rule-crm-revenue-ops' &&
          s.missing_fields.includes('gtm_motion') &&
          s.reason.length > 0
      )
    ).toBe(true);

    // Outbound motion with team_size/stage omitted cannot determine enrichment or workflow rules
    const partialOutbound = generateRequirementPresets({ gtm_motion: 'outbound' });
    expect(partialOutbound.presets.map((p) => p.requirement.category)).toEqual([
      'CRM and Revenue Operations',
      'Sales Engagement and Outbound',
    ]);
    const enrichmentSkip = partialOutbound.skipped_rules.find(
      (s) => s.rule_id === 'rule-prospecting-enrichment'
    );
    expect(enrichmentSkip?.missing_fields).toEqual(['gtm_team_size', 'company_stage']);
  });

  it('preserves context_derived provenance across metadata-only edits including priority, category, integration, and additional_context', () => {
    const initial = generateRequirementPresets({
      gtm_motion: 'inbound',
      company_stage: 'seed',
      gtm_team_size: 5,
    }).presets[0]!;

    const afterPriority = applyRequirementPresetEdit(initial, { priority: 'mandatory' });
    expect(afterPriority.requirement.source).toBe('context_derived');
    expect(afterPriority.requirement.priority).toBe('mandatory');

    const afterCategory = applyRequirementPresetEdit(afterPriority, {
      category: 'Workflow Automation',
    });
    expect(afterCategory.requirement.source).toBe('context_derived');

    const afterIntegration = applyRequirementPresetEdit(afterCategory, {
      required_integration: {
        target_tool_name: 'Slack',
        acceptable_mechanisms: ['native', 'webhook'],
      },
    });
    expect(afterIntegration.requirement.source).toBe('context_derived');

    const afterContext = applyRequirementPresetEdit(afterIntegration, {
      additional_context: 'Must sync deal stage updates to finance billing queue',
    });
    expect(afterContext.requirement.source).toBe('context_derived');
    expect(afterContext.requirement.additional_context).toBe(
      'Must sync deal stage updates to finance billing queue'
    );
    expect(Object.prototype.hasOwnProperty.call(afterContext.requirement, 'notes')).toBe(false);
  });

  it('transitions provenance to user_defined when capability text is edited', () => {
    const initial = generateRequirementPresets({
      gtm_motion: 'outbound',
      company_stage: 'series_a',
      gtm_team_size: 6,
    }).presets[0]!;

    const capabilityEdited = applyRequirementPresetEdit(initial, {
      capability: 'Multi-entity revenue forecasting and territory routing',
    });

    expect(capabilityEdited.requirement.source).toBe('user_defined');
    expect(capabilityEdited.requirement.capability).toBe(
      'Multi-entity revenue forecasting and territory routing'
    );
    // Subsequent metadata edits preserve the transitioned 'user_defined' source
    const followupMetaEdit = applyRequirementPresetEdit(capabilityEdited, {
      priority: 'mandatory',
    });
    expect(followupMetaEdit.requirement.source).toBe('user_defined');
  });

  it('creates manual user-defined requirements via factory without emitting internal notes properties', () => {
    const manual = createUserDefinedRequirement({
      id: 'custom-req-1',
      capability: 'SOC 2 audit log webhook streaming',
      category: 'Workflow Automation',
      priority: 'mandatory',
      required_integration: {
        target_tool_name: 'Data Warehouse',
        acceptable_mechanisms: ['webhook', 'public_api'],
      },
      additional_context: 'Compliance requirement for enterprise audits',
    });

    expect(manual.source).toBe('user_defined');
    expect(manual.additional_context).toBe('Compliance requirement for enterprise audits');
    expect(Object.prototype.hasOwnProperty.call(manual, 'notes')).toBe(false);
  });

  it('preserves a valid canonical capability_id', () => {
    const req = createUserDefinedRequirement({
      id: 'custom-cap-id',
      capability: 'CRM pipeline',
      capability_id: 'crm.pipeline',
      category: 'CRM and Revenue Operations',
      priority: 'mandatory',
    });
    expect(req.capability_id).toBe('crm.pipeline');
  });

  it('rejects an invalid canonical capability_id', () => {
    expect(() =>
      createUserDefinedRequirement({
        id: 'custom-bad',
        capability: 'CRM pipeline',
        capability_id: 'not.a.capability' as never,
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
      })
    ).toThrow();
  });

  it('accepts explicit null capability_id', () => {
    const req = createUserDefinedRequirement({
      id: 'custom-null',
      capability: 'CRM pipeline',
      capability_id: null,
      category: 'CRM and Revenue Operations',
      priority: 'mandatory',
    });
    expect(req.capability_id).toBeNull();
  });

  it('omits capability_id when not provided', () => {
    const req = createUserDefinedRequirement({
      id: 'custom-omit',
      capability: 'CRM pipeline',
      category: 'CRM and Revenue Operations',
      priority: 'mandatory',
    });
    expect(Object.prototype.hasOwnProperty.call(req, 'capability_id')).toBe(false);
  });

  it('accepts existing input without capability_id', () => {
    const req = createUserDefinedRequirement({
      id: 'custom-legacy',
      capability: 'SOC 2 audit log webhook streaming',
      category: 'Workflow Automation',
      priority: 'mandatory',
    });
    expect(req.source).toBe('user_defined');
  });

  it('rejects unknown properties under strict validation', () => {
    expect(() =>
      createUserDefinedRequirement({
        id: 'custom-unknown',
        capability: 'CRM pipeline',
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
        foo: 'bar',
      } as never)
    ).toThrow();
  });
  it('produces identical deterministic outputs on repeated calls', () => {
    const ctx = {
      gtm_motion: 'hybrid' as const,
      company_stage: 'growth' as const,
      gtm_team_size: 25,
    };
    const r1 = generateRequirementPresets(ctx);
    const r2 = generateRequirementPresets(ctx);
    expect(r1).toEqual(r2);
  });

});
