import { describe, it, expect } from 'vitest';
import {
  getPlannedWorkflowSlots,
  getSyntheticWorkflowBlueprints,
  getSyntheticWorkflowBySlug,
  resolveRelatedDemoProfiles,
  WorkflowBlueprintSchema,
} from '../prototype-workflows';

const RESTRICTED_KEYS = [
  'candidate_id',
  'evidence_excerpt',
  'pricing_source',
  'source_section',
  'reviewer_status',
  'associated_legal_entities',
  'evidence_reference',
  'evidence_references',
  'source_id',
  'evidence_id',
  'vendor_id',
  'product_id',
  'pricing_id',
  'integration_id',
  'publication_status',
  'company_type',
  'vendor_status',
  'notes',
  'confidence',
];

describe('Synthetic Workflow Prototype Data Layer', () => {
  it('validates the bounded first synthetic workflow blueprint against Zod schema', () => {
    const blueprints = getSyntheticWorkflowBlueprints();
    expect(blueprints).toHaveLength(1);

    const [firstBlueprint] = blueprints;
    if (!firstBlueprint) {
      throw new Error('Expected at least one synthetic workflow blueprint');
    }

    const parsed = WorkflowBlueprintSchema.safeParse(firstBlueprint);
    expect(parsed.success).toBe(true);
    expect(firstBlueprint.slug).toBe('lead-capture-to-crm-to-sales-followup');
    expect(firstBlueprint.isSyntheticPrototype).toBe(true);
    expect(firstBlueprint.stages).toHaveLength(6);
  });

  it('resolves valid blueprint slug and rejects unknown or malformed slugs', () => {
    const valid = getSyntheticWorkflowBySlug('lead-capture-to-crm-to-sales-followup');
    expect(valid).not.toBeNull();
    expect(valid?.title).toBe('Lead capture to CRM to sales follow-up');

    expect(getSyntheticWorkflowBySlug('LEAD-CAPTURE-TO-CRM-TO-SALES-FOLLOWUP')).not.toBeNull();
    expect(getSyntheticWorkflowBySlug('unknown-workflow-slug')).toBeNull();
    expect(getSyntheticWorkflowBySlug('')).toBeNull();
    expect(getSyntheticWorkflowBySlug('../workflows')).toBeNull();
    expect(getSyntheticWorkflowBySlug('<script>alert(1)</script>')).toBeNull();
  });

  it('resolves related synthetic demo profiles strictly from demo-* fixtures', () => {
    const blueprint = getSyntheticWorkflowBySlug('lead-capture-to-crm-to-sales-followup');
    expect(blueprint).not.toBeNull();

    const related = resolveRelatedDemoProfiles(blueprint!);
    expect(related.length).toBeGreaterThanOrEqual(4);
    for (const entry of related) {
      expect(entry.product.slug.startsWith('demo-')).toBe(true);
    }
  });

  it('keeps planned roadmap slots clearly marked as unavailable', () => {
    const planned = getPlannedWorkflowSlots();
    expect(planned.length).toBeGreaterThanOrEqual(4);
    for (const slot of planned) {
      expect(slot.availabilityLabel).toBe('Planned — Not Yet Available');
    }
  });

  it('contains zero Gate 6 restricted keys, sentinel tokens, or personal emails', () => {
    const serialized = JSON.stringify({
      blueprints: getSyntheticWorkflowBlueprints(),
      planned: getPlannedWorkflowSlots(),
    });

    for (const key of RESTRICTED_KEYS) {
      expect(serialized).not.toContain(`"${key}":`);
    }
    expect(serialized).not.toMatch(/"(?:ev|evd)_/);
    // Zero real/personal email strings in synthetic data examples
    expect(serialized).not.toMatch(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  });
});
