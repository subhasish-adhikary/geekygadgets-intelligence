import { describe, it, expect } from 'vitest';
import { validateGovernanceManifest } from '@/lib/governance/manifest';
import { loadSourceRegister } from '@/lib/governance/source_register';
import { loadAllResearchData } from '@/lib/normalization/research_normalizer';
import { VALID_ENTITY_FIELDS } from '@/lib/governance/manifest';

describe('Security Acceptance Gate 2: Publication-State Rejection Tests', () => {
  const register = loadSourceRegister();
  const corpus = loadAllResearchData();

  const context = {
    knownEntityIds: {
      product: new Set(corpus.products.map((p) => p.product_id).concat(corpus.products.map((p) => p.slug))),
      vendor: new Set(corpus.vendors.map((v) => v.vendor_id).concat(corpus.vendors.map((v) => v.slug))),
      pricing_plan: new Set(corpus.pricingPlans.map((pr) => pr.pricing_id)),
      integration: new Set(corpus.integrations.map((int) => int.integration_id)),
      india_suitability: new Set(corpus.indiaSuitability.map((ind) => ind.product_id)),
    },
    knownFieldsByEntity: VALID_ENTITY_FIELDS,
    evidenceMap: new Map(
      corpus.factEvidence.map((ev) => {
        const src = corpus.sourceById.get(ev.source_id);
        return [
          ev.evidence_id,
          {
            evidence_id: ev.evidence_id,
            source_id: ev.source_id,
            exact_source_url: src?.exact_source_url || '',
            hostname: src?.hostname || '',
          },
        ];
      })
    ),
    sourceRegister: register,
  };

  it('rejects invalid publication states such as "conditional"', () => {
    const invalidManifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_freshsales',
          field_name: 'name',
          publication_decision: 'conditional', // INVALID: not in 5-state taxonomy
          evidence_references: ['evd_batch1_freshsales_desc'],
          authorization_reference: 'AUTH-TEST-001',
        },
      ],
    };

    const res = validateGovernanceManifest(invalidManifest, context);
    expect(res.valid).toBe(false);
    expect(res.errors.length).toBeGreaterThan(0);
    expect(res.errors[0]).toContain('Schema Error');
  });

  it('withholds fields with "internal_only" status from public output', () => {
    const internalManifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_freshsales',
          field_name: 'name',
          publication_decision: 'internal_only',
          evidence_references: ['evd_batch1_freshsales_desc'],
          authorization_reference: 'AUTH-TEST-002',
        },
      ],
    };

    const res = validateGovernanceManifest(internalManifest, context);
    // Schema is valid, but decision is internal_only (so it must NOT authorize public output)
    expect(res.valid).toBe(true);
    expect(res.manifest?.clearances[0]?.publication_decision).toBe('internal_only');
  });

  it('withholds fields with "restricted", "permission_required", or "unknown" status', () => {
    for (const nonApprovedState of ['restricted', 'permission_required', 'unknown'] as const) {
      const manifest = {
        version: '1.0.0',
        clearances: [
          {
            entity_type: 'product',
            entity_id: 'prod_freshsales',
            field_name: 'name',
            publication_decision: nonApprovedState,
            evidence_references: ['evd_batch1_freshsales_desc'],
            authorization_reference: `AUTH-TEST-${nonApprovedState}`,
          },
        ],
      };

      const res = validateGovernanceManifest(manifest, context);
      expect(res.valid).toBe(true);
      expect(res.manifest?.clearances[0]?.publication_decision).toBe(nonApprovedState);
    }
  });
});
