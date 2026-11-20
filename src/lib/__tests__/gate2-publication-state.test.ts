import { describe, it, expect } from 'vitest';
import { validateGovernanceManifest } from '@/lib/governance/manifest';
import { loadSourceRegister } from '@/lib/governance/source_register';
import { loadAllResearchData } from '@/lib/normalization/research_normalizer';
import { buildCatalogueDataset } from '@/lib/sanitizer/build_catalogue';

describe('Security Acceptance Gate 2: Publication-State Rejection Tests', () => {
  const register = loadSourceRegister();
  const corpus = loadAllResearchData();
  const context = { corpus, sourceRegister: register };

  it('rejects invalid publication states such as "conditional" at schema parse level', () => {
    const invalidManifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_freshsales',
          field_name: 'name',
          publication_decision: 'conditional', // INVALID: not in permitted enum
          evidence_references: ['evd_batch1_freshsales_desc'],
          authorization_reference: 'AUTH-TEST-001',
        },
      ],
    };

    const res = validateGovernanceManifest(invalidManifest, context);
    expect(res.valid).toBe(false);
    expect(res.errors.length).toBeGreaterThan(0);
    expect(res.errors[0]).toContain('Manifest Schema Error');
  });

  it('rejects clearances with "internal_only" decision and prevents publication', () => {
    const internalManifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product' as const,
          entity_id: 'prod_freshsales',
          field_name: 'name',
          publication_decision: 'internal_only' as const,
          evidence_references: ['evd_batch1_freshsales_desc'],
          authorization_reference: 'AUTH-TEST-002',
        },
      ],
    };

    const res = validateGovernanceManifest(internalManifest, context);
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes("Non-approved publication decision 'internal_only'"))).toBe(true);

    const buildRes = buildCatalogueDataset({ manifestContent: internalManifest, skipFileWrite: true });
    expect(buildRes.success).toBe(false);
    expect(buildRes.dataset.products).toHaveLength(0);
  });

  it('rejects clearances with "restricted", "permission_required", or "unknown" decisions', () => {
    for (const nonApprovedState of ['restricted', 'permission_required', 'unknown'] as const) {
      const manifest = {
        version: '1.0.0',
        clearances: [
          {
            entity_type: 'product' as const,
            entity_id: 'prod_freshsales',
            field_name: 'name',
            publication_decision: nonApprovedState,
            evidence_references: ['evd_batch1_freshsales_desc'],
            authorization_reference: `AUTH-TEST-${nonApprovedState}`,
          },
        ],
      };

      const res = validateGovernanceManifest(manifest, context);
      expect(res.valid).toBe(false);
      expect(res.errors.some((e) => e.includes(`Non-approved publication decision '${nonApprovedState}'`))).toBe(true);

      const buildRes = buildCatalogueDataset({ manifestContent: manifest, skipFileWrite: true });
      expect(buildRes.success).toBe(false);
      expect(buildRes.dataset.products).toHaveLength(0);
    }
  });
});
