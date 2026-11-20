import { describe, it, expect } from 'vitest';
import { validateGovernanceManifest } from '@/lib/governance/manifest';
import { loadSourceRegister } from '@/lib/governance/source_register';
import { loadAllResearchData } from '@/lib/normalization/research_normalizer';
import { VALID_ENTITY_FIELDS } from '@/lib/governance/manifest';

describe('Security Acceptance Gate 4: Missing Commercial Republication Permission', () => {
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

  it('rejects an affirmative clearance supported by any existing research source (100% Dimension 6 Restricted)', () => {
    // ev_batch1_freshsales_001 is supported by developer.freshsales.io which is Restricted on Dimension 6
    const manifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_freshsales',
          field_name: 'name',
          publication_decision: 'approved_for_publication',
          evidence_references: ['evd_batch1_freshsales_desc'],
          authorization_reference: 'AUTH-TEST-RESTRICTED',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, context);
    expect(res.valid).toBe(false);
    expect(res.errors[0]).toContain("Affirmative clearance rejected for 'product::prod_freshsales::name'");
    expect(res.errors[0]).toContain("Commercial Republication 'Restricted'");
    expect(res.errors[0]).toContain("Must be strictly 'Allowed'");
  });

  it('proves that approved_manual_only in Final Decision does NOT grant publication rights', () => {
    // developer.freshsales.io is approved_manual_only in Final Decision, but Restricted on Dimension 6
    const entry = register.get('developer.freshsales.io');
    expect(entry?.finalDecision).toBe('approved_manual_only');
    expect(entry?.commercialRepublication).toBe('Restricted');

    const manifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_freshsales',
          field_name: 'description',
          publication_decision: 'approved_for_publication',
          evidence_references: ['evd_batch1_freshsales_desc'],
          authorization_reference: 'AUTH-TEST-MANUAL-ONLY',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, context);
    expect(res.valid).toBe(false);
    expect(res.errors[0]).toContain("Commercial Republication 'Restricted'");
  });

  it('allows affirmative clearance ONLY when supporting source has Dimension 6 Allowed', () => {
    // Construct a mock context with a hypothetical source explicitly evaluated as Dimension 6 Allowed
    const mockRegister = new Map(register);
    mockRegister.set('open-public-domain-source.gov', {
      rowNumber: 999,
      hostname: 'open-public-domain-source.gov',
      owner: 'Public Data Authority',
      category: 'Official Vendor',
      manualResearch: 'Allowed',
      publicApi: 'Allowed',
      autoMonitoring: 'Allowed',
      autoExtraction: 'Allowed',
      factStorage: 'Allowed',
      commercialRepublication: 'Allowed', // STRICT REQUIREMENT MET
      finalDecision: 'approved_manual_only',
      isSubdomain: false,
    });

    const mockEvidenceMap = new Map(context.evidenceMap);
    mockEvidenceMap.set('ev_allowed_test', {
      evidence_id: 'ev_allowed_test',
      source_id: 'src_allowed_test',
      exact_source_url: 'https://open-public-domain-source.gov/products/freshsales',
      hostname: 'open-public-domain-source.gov',
    });

    const mockContext = {
      ...context,
      sourceRegister: mockRegister,
      evidenceMap: mockEvidenceMap,
    };

    const validManifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_freshsales',
          field_name: 'name',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_allowed_test'],
          authorization_reference: 'AUTH-TEST-ALLOWED',
        },
      ],
    };

    const res = validateGovernanceManifest(validManifest, mockContext);
    expect(res.valid).toBe(true);
    expect(res.errors).toHaveLength(0);
  });
});
