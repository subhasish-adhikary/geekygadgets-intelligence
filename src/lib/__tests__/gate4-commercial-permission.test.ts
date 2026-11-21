import { describe, it, expect } from 'vitest';
import { validateGovernanceManifest } from '@/lib/governance/manifest';
import { loadSourceRegister } from '@/lib/governance/source_register';
import { loadAllResearchData } from '@/lib/normalization/research_normalizer';
import { SourceRegisterEntry } from '@/lib/governance/source_register';

describe('Security Acceptance Gate 4: Missing Commercial Republication Permission', () => {
  const register = loadSourceRegister();
  const corpus = loadAllResearchData();
  const context = { corpus, sourceRegister: register };

  it('rejects an affirmative clearance supported by existing research source (100% Dimension 6 Restricted in current register)', () => {
    // evd_batch1_freshsales_desc is supported by freshworks.com which has Dimension 6 Restricted
    const manifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_freshsales',
          field_name: 'description',
          publication_decision: 'approved_for_publication',
          evidence_references: ['evd_batch1_freshsales_desc'],
          authorization_reference: 'AUTH-TEST-RESTRICTED',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, context);
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes("Dimension 6 Commercial Republication 'Allowed'"))).toBe(true);
  });

  it('proves that approved_manual_only in Final Decision does NOT grant publication rights', () => {
    // freshworks.com is approved_manual_only in Final Decision, but Restricted on Dimension 6
    const entry = register.get('www.freshworks.com');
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
    expect(res.errors.some((e) => e.includes("Dimension 6 Commercial Republication 'Allowed'"))).toBe(true);
  });

  it('allows affirmative clearance ONLY when supporting source has Dimension 6 Allowed', () => {
    // Construct a mock SourceRegister with a hypothetical source evaluated as Dimension 6 Allowed
    const mockRegister = new Map<string, SourceRegisterEntry>(register);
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
      dimension6: 'Allowed',
      commercialRepublication: 'Allowed', // STRICT REQUIREMENT MET
      finalDecision: 'approved_for_publication',
      isSubdomain: false,
    });

    const modifiedCorpus = {
      ...corpus,
      sourceById: new Map(corpus.sourceById),
      evidenceById: new Map(corpus.evidenceById),
    };

    modifiedCorpus.sourceById.set('src_allowed_test', {
      source_id: 'src_allowed_test',
      hostname: 'open-public-domain-source.gov',
      exact_source_url: 'https://open-public-domain-source.gov/products/freshsales',
      category: 'Official Vendor',
    });

    modifiedCorpus.evidenceById.set('ev_allowed_desc', {
      evidence_id: 'ev_allowed_desc',
      source_id: 'src_allowed_test',
      entity_type: 'Product',
      entity_id: 'prod_freshsales',
      field_name: 'product_description',
      claim_value: corpus.productById.get('prod_freshsales')?.product_description || '',
      publication_status: 'Approved for publication',
    });

    const validManifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_freshsales',
          field_name: 'description',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_allowed_desc'],
          authorization_reference: 'AUTH-TEST-ALLOWED',
        },
      ],
    };

    const res = validateGovernanceManifest(validManifest, { corpus: modifiedCorpus, sourceRegister: mockRegister });
    expect(res.valid).toBe(true);
    expect(res.errors).toHaveLength(0);
  });
});
