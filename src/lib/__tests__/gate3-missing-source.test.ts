import { describe, it, expect } from 'vitest';
import { validateGovernanceManifest } from '@/lib/governance/manifest';
import { loadSourceRegister } from '@/lib/governance/source_register';
import { loadAllResearchData } from '@/lib/normalization/research_normalizer';

describe('Security Acceptance Gate 3: Missing Source Reference Rejection', () => {
  const register = loadSourceRegister();
  const corpus = loadAllResearchData();
  const context = { corpus, sourceRegister: register };

  it('rejects clearances with missing / empty evidence references', () => {
    const invalidManifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_freshsales',
          field_name: 'name',
          publication_decision: 'approved_for_publication',
          evidence_references: [], // INVALID: must contain at least one ID
          authorization_reference: 'AUTH-TEST-EMPTY',
        },
      ],
    };

    const res = validateGovernanceManifest(invalidManifest, context);
    expect(res.valid).toBe(false);
    expect(res.errors[0]).toContain('at least one evidence ID');
  });

  it('rejects clearances referencing unknown/nonexistent evidence IDs', () => {
    const invalidManifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_freshsales',
          field_name: 'name',
          publication_decision: 'approved_for_publication',
          evidence_references: ['nonexistent_evidence_id_99999'],
          authorization_reference: 'AUTH-TEST-NONEXISTENT',
        },
      ],
    };

    const res = validateGovernanceManifest(invalidManifest, context);
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes("Evidence ID 'nonexistent_evidence_id_99999' not found"))).toBe(true);
  });

  it('rejects clearances where evidence entity_id mismatches target entity_id', () => {
    // evd_batch1_freshsales_desc belongs to prod_freshsales, not prod_zoho_crm
    const invalidManifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_zoho_crm',
          field_name: 'name',
          publication_decision: 'approved_for_publication',
          evidence_references: ['evd_batch1_freshsales_desc'],
          authorization_reference: 'AUTH-TEST-MISMATCH-ENTITY',
        },
      ],
    };

    const res = validateGovernanceManifest(invalidManifest, context);
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes('belongs to entity'))).toBe(true);
  });

  it('rejects clearances where evidence entity_type mismatches target entity_type', () => {
    // Construct modified corpus with an evidence item pointing to ven_freshworks with entity_type Product
    const modifiedCorpus = {
      ...corpus,
      evidenceById: new Map(corpus.evidenceById),
    };

    modifiedCorpus.evidenceById.set('ev_mismatched_type', {
      evidence_id: 'ev_mismatched_type',
      source_id: 'src_batch1_freshsales_pricing',
      entity_type: 'Product', // Mismatch: target is Vendor
      entity_id: 'ven_freshworks',
      field_name: 'vendor_name',
      claim_value: 'Freshworks Inc.',
      publication_status: 'Approved for publication',
    });

    const invalidManifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'vendor',
          entity_id: 'ven_freshworks',
          field_name: 'name',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_mismatched_type'],
          authorization_reference: 'AUTH-TEST-MISMATCH-TYPE',
        },
      ],
    };

    const res = validateGovernanceManifest(invalidManifest, { corpus: modifiedCorpus, sourceRegister: register });
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes('expected \'Vendor\''))).toBe(true);
  });

  it('rejects clearances where evidence field does not map to authorized field', () => {
    // evd_batch1_freshsales_desc is for product_description, not product_name
    const invalidManifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_freshsales',
          field_name: 'name',
          publication_decision: 'approved_for_publication',
          evidence_references: ['evd_batch1_freshsales_desc'],
          authorization_reference: 'AUTH-TEST-MISMATCH-FIELD',
        },
      ],
    };

    const res = validateGovernanceManifest(invalidManifest, context);
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes('does not map to public field'))).toBe(true);
  });

  it('rejects clearances supported by unregistered source hostnames', () => {
    // Construct modified corpus with an evidence item pointing to an unregistered hostname
    const modifiedCorpus = {
      ...corpus,
      sourceById: new Map(corpus.sourceById),
      evidenceById: new Map(corpus.evidenceById),
    };

    modifiedCorpus.sourceById.set('src_unregistered', {
      source_id: 'src_unregistered',
      hostname: 'unregistered-foreign-domain.com',
      exact_source_url: 'https://unregistered-foreign-domain.com/data',
      category: 'Official Vendor',
    });

    modifiedCorpus.evidenceById.set('ev_unreg', {
      evidence_id: 'ev_unreg',
      source_id: 'src_unregistered',
      entity_type: 'Product',
      entity_id: 'prod_freshsales',
      field_name: 'product_name',
      claim_value: 'Freshsales',
      publication_status: 'Approved for publication',
    });

    const manifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_freshsales',
          field_name: 'name',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_unreg'],
          authorization_reference: 'AUTH-TEST-UNREG',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: register });
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes('is not registered in Source Register Section 6'))).toBe(true);
  });

  it('rejects clearances when recorded source hostname mismatches parsed URL hostname', () => {
    const modifiedCorpus = {
      ...corpus,
      sourceById: new Map(corpus.sourceById),
      evidenceById: new Map(corpus.evidenceById),
    };

    modifiedCorpus.sourceById.set('src_mismatch', {
      source_id: 'src_mismatch',
      hostname: 'www.different-domain.com', // Mismatch with parsed zoho.com
      exact_source_url: 'https://www.zoho.com/crm/pricing.html',
      category: 'Official Vendor',
    });

    modifiedCorpus.evidenceById.set('ev_mismatch', {
      evidence_id: 'ev_mismatch',
      source_id: 'src_mismatch',
      entity_type: 'Product',
      entity_id: 'prod_freshsales',
      field_name: 'product_name',
      claim_value: 'Freshsales',
      publication_status: 'Approved for publication',
    });

    const manifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_freshsales',
          field_name: 'name',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_mismatch'],
          authorization_reference: 'AUTH-TEST-MISMATCH',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: register });
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes('Source \'src_mismatch\' hostname mismatch'))).toBe(true);
  });
});
