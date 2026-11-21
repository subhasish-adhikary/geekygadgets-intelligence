import { describe, it, expect } from 'vitest';
import {
  validateGovernanceManifest,
  validateFieldSpecificNullClaim,
  containsConcretePriceToken,
} from '@/lib/governance/manifest';
import { loadSourceRegister, SourceRegisterEntry } from '@/lib/governance/source_register';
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

  it('rejects clearances with null, empty, or whitespace-only evidence claim values', () => {
    const modifiedCorpus = {
      ...corpus,
      evidenceById: new Map(corpus.evidenceById),
    };

    modifiedCorpus.evidenceById.set('ev_null_claim', {
      evidence_id: 'ev_null_claim',
      source_id: 'src_batch1_freshsales_pricing',
      entity_type: 'Product',
      entity_id: 'prod_freshsales',
      field_name: 'product_name',
      claim_value: null,
      publication_status: 'Approved for publication',
    });

    modifiedCorpus.evidenceById.set('ev_empty_claim', {
      evidence_id: 'ev_empty_claim',
      source_id: 'src_batch1_freshsales_pricing',
      entity_type: 'Product',
      entity_id: 'prod_freshsales',
      field_name: 'product_name',
      claim_value: '',
      publication_status: 'Approved for publication',
    });

    modifiedCorpus.evidenceById.set('ev_whitespace_claim', {
      evidence_id: 'ev_whitespace_claim',
      source_id: 'src_batch1_freshsales_pricing',
      entity_type: 'Product',
      entity_id: 'prod_freshsales',
      field_name: 'product_name',
      claim_value: '    ',
      publication_status: 'Approved for publication',
    });

    for (const evId of ['ev_null_claim', 'ev_empty_claim', 'ev_whitespace_claim']) {
      const manifest = {
        version: '1.0.0',
        clearances: [
          {
            entity_type: 'product',
            entity_id: 'prod_freshsales',
            field_name: 'name',
            publication_decision: 'approved_for_publication',
            evidence_references: [evId],
            authorization_reference: 'AUTH-TEST-EMPTY-CLAIM',
          },
        ],
      };
      const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: register });
      expect(res.valid).toBe(false);
      expect(res.errors.some((e) => e.includes('empty or missing claim value'))).toBe(true);
    }
  });

  it('rejects partial substring matches in scalar evidence claims', () => {
    const modifiedCorpus = {
      ...corpus,
      evidenceById: new Map(corpus.evidenceById),
    };

    // target primary_category is "CRM and Revenue Operations"
    // partial substring "CRM" must be rejected
    modifiedCorpus.evidenceById.set('ev_partial_cat', {
      evidence_id: 'ev_partial_cat',
      source_id: 'src_batch1_freshsales_pricing',
      entity_type: 'Product',
      entity_id: 'prod_freshsales',
      field_name: 'primary_category',
      claim_value: 'CRM',
      publication_status: 'Approved for publication',
    });

    const manifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_freshsales',
          field_name: 'category',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_partial_cat'],
          authorization_reference: 'AUTH-TEST-PARTIAL-SUBSTRING',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: register });
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes('does not match target entity value'))).toBe(true);
  });

  it('rejects unrelated evidence claims for scalar fields', () => {
    const modifiedCorpus = {
      ...corpus,
      evidenceById: new Map(corpus.evidenceById),
    };

    modifiedCorpus.evidenceById.set('ev_unrelated', {
      evidence_id: 'ev_unrelated',
      source_id: 'src_batch1_freshsales_pricing',
      entity_type: 'Product',
      entity_id: 'prod_freshsales',
      field_name: 'product_name',
      claim_value: 'Unrelated Product Name',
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
          evidence_references: ['ev_unrelated'],
          authorization_reference: 'AUTH-TEST-UNRELATED',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: register });
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes('does not match target entity value'))).toBe(true);
  });

  it('rejects contradictory evidence claims for derived boolean fields', () => {
    const modifiedCorpus = {
      ...corpus,
      evidenceById: new Map(corpus.evidenceById),
    };

    // prod_freshsales has api_available === true.
    // An evidence claim with 'No API / Undocumented' evaluates to false under derivation rule.
    modifiedCorpus.evidenceById.set('ev_contradictory_api', {
      evidence_id: 'ev_contradictory_api',
      source_id: 'src_batch1_freshsales_pricing',
      entity_type: 'Product',
      entity_id: 'prod_freshsales',
      field_name: 'API_status',
      claim_value: 'No API / Undocumented',
      publication_status: 'Approved for publication',
    });

    const manifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_freshsales',
          field_name: 'api_available',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_contradictory_api'],
          authorization_reference: 'AUTH-TEST-CONTRADICTORY',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: register });
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes('under derivation rule, which contradicts target entity value'))).toBe(true);
  });

  it('rejects numeric substring false positives (e.g. 5 matching 50 or 15)', () => {
    const modifiedCorpus = {
      ...corpus,
      pricingPlans: [
        ...corpus.pricingPlans,
        {
          pricing_id: 'prc_test_five',
          product_id: 'prod_freshsales',
          plan_name: 'Test Five Plan',
          listed_price: 5, // target price is 5
          currency: 'USD',
          billing_interval: 'Monthly',
          billing_basis: 'Per User',
          minimum_seats: null,
          usage_limits: null,
          annual_commitment: 'false',
          tax_treatment: 'Unknown',
          pricing_status: 'Publicly listed',
          pricing_source: 'https://www.freshworks.com/crm/pricing/',
        },
      ],
      pricingById: new Map(corpus.pricingById),
      evidenceById: new Map(corpus.evidenceById),
    };

    modifiedCorpus.pricingById.set('prc_test_five', modifiedCorpus.pricingPlans[modifiedCorpus.pricingPlans.length - 1]!);

    // Evidence claim is $50.00 (substring '5' exists, but numeric value is 50, not 5)
    modifiedCorpus.evidenceById.set('ev_false_num_50', {
      evidence_id: 'ev_false_num_50',
      source_id: 'src_batch1_freshsales_pricing',
      entity_type: 'Pricing',
      entity_id: 'prc_test_five',
      field_name: 'listed_price',
      claim_value: 'Plan is listed at $50.00 USD per month',
      publication_status: 'Approved for publication',
    });

    const manifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'pricing_plan',
          entity_id: 'prc_test_five',
          field_name: 'listed_price',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_false_num_50'],
          authorization_reference: 'AUTH-TEST-NUM-SUBSTRING',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: register });
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes('does not support target numeric value \'5\''))).toBe(true);
  });

  it('rejects partial array matches where evidence claim is missing elements', () => {
    const modifiedCorpus = {
      ...corpus,
      evidenceById: new Map(corpus.evidenceById),
    };

    // prod_freshsales has 5 use cases. A claim providing only 1 element must fail.
    modifiedCorpus.evidenceById.set('ev_partial_array', {
      evidence_id: 'ev_partial_array',
      source_id: 'src_batch1_freshsales_pricing',
      entity_type: 'Product',
      entity_id: 'prod_freshsales',
      field_name: 'primary_use_cases',
      claim_value: 'Lead and contact management',
      publication_status: 'Approved for publication',
    });

    const manifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_freshsales',
          field_name: 'primary_use_cases',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_partial_array'],
          authorization_reference: 'AUTH-TEST-PARTIAL-ARRAY',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: register });
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes('does not match target array elements'))).toBe(true);
  });

  it('rejects inconsistent derived values for trial status', () => {
    const modifiedCorpus = {
      ...corpus,
      evidenceById: new Map(corpus.evidenceById),
    };

    // prod_freshsales has trial_status === 'Free Trial Available' -> free_trial_available === true.
    // Evidence claiming 'No Trial' evaluates to false under derivation rule.
    modifiedCorpus.evidenceById.set('ev_inconsistent_trial', {
      evidence_id: 'ev_inconsistent_trial',
      source_id: 'src_batch1_freshsales_pricing',
      entity_type: 'Product',
      entity_id: 'prod_freshsales',
      field_name: 'trial_status',
      claim_value: 'No Trial',
      publication_status: 'Approved for publication',
    });

    const manifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_freshsales',
          field_name: 'free_trial_available',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_inconsistent_trial'],
          authorization_reference: 'AUTH-TEST-INCONSISTENT-TRIAL',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: register });
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes('under derivation rule, which contradicts target entity value'))).toBe(true);
  });

  it('rejects multi-evidence clearance when any single evidence reference is invalid', () => {
    const modifiedCorpus = {
      ...corpus,
      evidenceById: new Map(corpus.evidenceById),
    };

    // Valid evidence for prod_freshsales product_name
    modifiedCorpus.evidenceById.set('ev_valid_name', {
      evidence_id: 'ev_valid_name',
      source_id: 'src_batch1_freshsales_pricing',
      entity_type: 'Product',
      entity_id: 'prod_freshsales',
      field_name: 'product_name',
      claim_value: 'Freshsales',
      publication_status: 'Approved for publication',
    });

    // Invalid evidence (contradictory name)
    modifiedCorpus.evidenceById.set('ev_invalid_name', {
      evidence_id: 'ev_invalid_name',
      source_id: 'src_batch1_freshsales_pricing',
      entity_type: 'Product',
      entity_id: 'prod_freshsales',
      field_name: 'product_name',
      claim_value: 'Wrong Name',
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
          evidence_references: ['ev_valid_name', 'ev_invalid_name'], // Multi-source with one invalid
          authorization_reference: 'AUTH-TEST-MULTI-FAIL-CLOSED',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: register });
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes("Evidence 'ev_invalid_name' claim value ('Wrong Name') does not match"))).toBe(true);
  });

  it('fails closed when non-empty manifest is validated without complete context', () => {
    const nonEmptyManifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_freshsales',
          field_name: 'name',
          publication_decision: 'approved_for_publication',
          evidence_references: ['evd_batch1_freshsales_desc'],
          authorization_reference: 'AUTH-TEST-NO-CONTEXT',
        },
      ],
    };

    const resNoContext = validateGovernanceManifest(nonEmptyManifest);
    expect(resNoContext.valid).toBe(false);
    expect(resNoContext.errors.some((e) => e.includes('Manifest validation requires complete context'))).toBe(true);

    const resEmptyContext = validateGovernanceManifest(nonEmptyManifest, {} as unknown as Parameters<typeof validateGovernanceManifest>[1]);
    expect(resEmptyContext.valid).toBe(false);
    expect(resEmptyContext.errors.some((e) => e.includes('Manifest validation requires complete context'))).toBe(true);
  });

  it('permits empty manifest without context under the zero-clearance baseline', () => {
    const emptyManifest = {
      version: '1.0.0',
      clearances: [],
    };

    const res = validateGovernanceManifest(emptyManifest);
    expect(res.valid).toBe(true);
    expect(res.errors).toHaveLength(0);
    expect(res.manifest).not.toBeNull();
  });

  it('enforces explicit verification_metadata_authorized === true for integration verification_status', () => {
    const mockAllowedRegister = new Map<string, SourceRegisterEntry>(register);
    mockAllowedRegister.set('allowed-integration.com', {
      rowNumber: 999,
      hostname: 'allowed-integration.com',
      owner: 'Allowed Integration Vendor',
      category: 'Official Vendor',
      manualResearch: 'Allowed',
      publicApi: 'Allowed',
      autoMonitoring: 'Allowed',
      autoExtraction: 'Allowed',
      factStorage: 'Allowed',
      dimension6: 'Allowed',
      commercialRepublication: 'Allowed',
      finalDecision: 'approved_for_publication',
      isSubdomain: false,
    });

    const modifiedCorpus = {
      ...corpus,
      sourceById: new Map(corpus.sourceById),
      evidenceById: new Map(corpus.evidenceById),
    };

    modifiedCorpus.sourceById.set('src_allowed_intg', {
      source_id: 'src_allowed_intg',
      hostname: 'allowed-integration.com',
      exact_source_url: 'https://allowed-integration.com/docs',
      category: 'Official Vendor',
    });

    const intg = corpus.integrations[0]!;
    modifiedCorpus.evidenceById.set('ev_intg_ver', {
      evidence_id: 'ev_intg_ver',
      source_id: 'src_allowed_intg',
      entity_type: 'Integration',
      entity_id: intg.integration_id,
      field_name: 'verification_status',
      claim_value: intg.verification_status,
      publication_status: 'Approved for publication',
    });

    // 1. Missing verification_metadata_authorized
    const manifestMissing = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'integration',
          entity_id: intg.integration_id,
          field_name: 'verification_status',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_intg_ver'],
          authorization_reference: 'AUTH-TEST-INTG-VER-MISSING',
        },
      ],
    };
    const resMissing = validateGovernanceManifest(manifestMissing, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
    expect(resMissing.valid).toBe(false);
    expect(resMissing.errors.some((e) => e.includes('requires explicit verification_metadata_authorized === true'))).toBe(true);

    // 2. verification_metadata_authorized: false
    const manifestFalse = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'integration',
          entity_id: intg.integration_id,
          field_name: 'verification_status',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_intg_ver'],
          authorization_reference: 'AUTH-TEST-INTG-VER-FALSE',
          verification_metadata_authorized: false,
        },
      ],
    };
    const resFalse = validateGovernanceManifest(manifestFalse, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
    expect(resFalse.valid).toBe(false);
    expect(resFalse.errors.some((e) => e.includes('requires explicit verification_metadata_authorized === true'))).toBe(true);

    // 3. verification_metadata_authorized: true
    const manifestTrue = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'integration',
          entity_id: intg.integration_id,
          field_name: 'verification_status',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_intg_ver'],
          authorization_reference: 'AUTH-TEST-INTG-VER-TRUE',
          verification_metadata_authorized: true,
        },
      ],
    };
    const resTrue = validateGovernanceManifest(manifestTrue, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
    expect(resTrue.valid).toBe(true);
    expect(resTrue.errors).toHaveLength(0);
  });

  it('rejects clearances where target entity value is undefined (missing mapped target value)', () => {
    const modifiedCorpus = {
      ...corpus,
      products: corpus.products.map((p) => ({ ...p })),
      productById: new Map(corpus.productById),
      evidenceById: new Map(corpus.evidenceById),
    };

    const targetProd = { ...modifiedCorpus.products[0]! };
    delete (targetProd as Record<string, unknown>).primary_category;
    delete (targetProd as Record<string, unknown>).category;
    modifiedCorpus.productById.set(targetProd.product_id, targetProd);

    modifiedCorpus.evidenceById.set('ev_test_cat_undef', {
      evidence_id: 'ev_test_cat_undef',
      source_id: 'src_batch1_freshsales_pricing',
      entity_type: 'Product',
      entity_id: targetProd.product_id,
      field_name: 'primary_category',
      claim_value: 'CRM and Revenue Operations',
      publication_status: 'Approved for publication',
    });

    const manifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: targetProd.product_id,
          field_name: 'category',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_test_cat_undef'],
          authorization_reference: 'AUTH-TEST-UNDEFINED-TARGET',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: register });
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes("missing required value for field 'category'"))).toBe(true);

    // Also test derived field rejection when targetVal is undefined
    delete (targetProd as Record<string, unknown>).api_available;
    modifiedCorpus.evidenceById.set('ev_test_api_undef', {
      evidence_id: 'ev_test_api_undef',
      source_id: 'src_batch1_freshsales_pricing',
      entity_type: 'Product',
      entity_id: targetProd.product_id,
      field_name: 'API_status',
      claim_value: 'Documented Public API',
      publication_status: 'Approved for publication',
    });

    const manifestDerived = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: targetProd.product_id,
          field_name: 'api_available',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_test_api_undef'],
          authorization_reference: 'AUTH-TEST-UNDEFINED-DERIVED',
        },
      ],
    };

    const resDerived = validateGovernanceManifest(manifestDerived, { corpus: modifiedCorpus, sourceRegister: register });
    expect(resDerived.valid).toBe(false);
    expect(resDerived.errors.some((e) => e.includes("missing required value for derived field 'api_available'"))).toBe(true);
  });

  it('rejects clearances where target entity value is null on a non-nullable field', () => {
    const modifiedCorpus = {
      ...corpus,
      products: corpus.products.map((p) => ({ ...p })),
      productById: new Map(corpus.productById),
      evidenceById: new Map(corpus.evidenceById),
    };

    const targetProd = { ...modifiedCorpus.products[0]! };
    (targetProd as Record<string, unknown>).primary_category = null;
    (targetProd as Record<string, unknown>).category = null;
    modifiedCorpus.productById.set(targetProd.product_id, targetProd);

    modifiedCorpus.evidenceById.set('ev_test_cat_null', {
      evidence_id: 'ev_test_cat_null',
      source_id: 'src_batch1_freshsales_pricing',
      entity_type: 'Product',
      entity_id: targetProd.product_id,
      field_name: 'primary_category',
      claim_value: 'CRM and Revenue Operations',
      publication_status: 'Approved for publication',
    });

    const manifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: targetProd.product_id,
          field_name: 'category',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_test_cat_null'],
          authorization_reference: 'AUTH-TEST-NULL-NON-NULLABLE',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: register });
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes("has null value for non-nullable field 'category'"))).toBe(true);
  });

  it('allows clearance for legitimate null target values when evidence claim confirms null/unspecified state', () => {
    const mockAllowedRegister = new Map(register);
    mockAllowedRegister.set('allowed-pricing.com', {
      rowNumber: 997,
      hostname: 'allowed-pricing.com',
      owner: 'Allowed Pricing Inc.',
      category: 'Official Vendor',
      manualResearch: 'Allowed',
      publicApi: 'Allowed',
      autoMonitoring: 'Allowed',
      autoExtraction: 'Allowed',
      factStorage: 'Allowed',
      dimension6: 'Allowed',
      commercialRepublication: 'Allowed',
      finalDecision: 'approved_for_publication',
      isSubdomain: false,
    });

    const modifiedCorpus = {
      ...corpus,
      pricingPlans: corpus.pricingPlans.map((p) => ({ ...p })),
      pricingById: new Map(corpus.pricingById),
      evidenceSources: [...corpus.evidenceSources],
      sourceById: new Map(corpus.sourceById),
      factEvidence: [...corpus.factEvidence],
      evidenceById: new Map(corpus.evidenceById),
    };

    modifiedCorpus.sourceById.set('src_allowed_pricing', {
      source_id: 'src_allowed_pricing',
      hostname: 'allowed-pricing.com',
      exact_source_url: 'https://allowed-pricing.com/pricing',
      category: 'Official Vendor',
    });

    const targetPlan = { ...modifiedCorpus.pricingPlans[0]! };
    targetPlan.pricing_id = 'plan_test_enterprise';
    targetPlan.listed_price = null; // legitimate null (custom quote)
    modifiedCorpus.pricingById.set(targetPlan.pricing_id, targetPlan);

    modifiedCorpus.evidenceById.set('ev_valid_null_price', {
      evidence_id: 'ev_valid_null_price',
      source_id: 'src_allowed_pricing',
      entity_type: 'Pricing',
      entity_id: targetPlan.pricing_id,
      field_name: 'listed_price',
      claim_value: 'Enterprise tier requires contact sales for custom quote pricing',
      publication_status: 'Approved for publication',
    });

    const manifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'pricing_plan',
          entity_id: targetPlan.pricing_id,
          field_name: 'listed_price',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_valid_null_price'],
          authorization_reference: 'AUTH-TEST-VALID-NULL',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
    expect(res.valid).toBe(true);
    expect(res.errors).toHaveLength(0);
  });

  it('rejects pricing claims containing "contact" that also document a concrete listed price', () => {
    const mockAllowedRegister = new Map(register);
    mockAllowedRegister.set('allowed-pricing.com', {
      rowNumber: 997,
      hostname: 'allowed-pricing.com',
      owner: 'Allowed Pricing Inc.',
      category: 'Official Vendor',
      manualResearch: 'Allowed',
      publicApi: 'Allowed',
      autoMonitoring: 'Allowed',
      autoExtraction: 'Allowed',
      factStorage: 'Allowed',
      dimension6: 'Allowed',
      commercialRepublication: 'Allowed',
      finalDecision: 'approved_for_publication',
      isSubdomain: false,
    });

    const modifiedCorpus = {
      ...corpus,
      pricingPlans: corpus.pricingPlans.map((p) => ({ ...p })),
      pricingById: new Map(corpus.pricingById),
      sourceById: new Map(corpus.sourceById),
      evidenceById: new Map(corpus.evidenceById),
    };

    modifiedCorpus.sourceById.set('src_allowed_pricing', {
      source_id: 'src_allowed_pricing',
      hostname: 'allowed-pricing.com',
      exact_source_url: 'https://allowed-pricing.com/pricing',
      category: 'Official Vendor',
    });

    const targetPlan = { ...modifiedCorpus.pricingPlans[0]! };
    targetPlan.pricing_id = 'plan_test_contact_with_price';
    targetPlan.listed_price = null;
    modifiedCorpus.pricingById.set(targetPlan.pricing_id, targetPlan);

    // Negative test: Claim contains "contact" but also documents a concrete listed price
    modifiedCorpus.evidenceById.set('ev_contact_with_price', {
      evidence_id: 'ev_contact_with_price',
      source_id: 'src_allowed_pricing',
      entity_type: 'Pricing',
      entity_id: targetPlan.pricing_id,
      field_name: 'listed_price',
      claim_value: 'Contact sales for bulk discounts, base plan listed at $50/mo',
      publication_status: 'Approved for publication',
    });

    const manifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'pricing_plan',
          entity_id: targetPlan.pricing_id,
          field_name: 'listed_price',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_contact_with_price'],
          authorization_reference: 'AUTH-TEST-CONTACT-PRICE',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'listed_price'"))).toBe(true);
  });

  it('rejects pricing claims containing "custom" while documenting an exact price', () => {
    const mockAllowedRegister = new Map(register);
    mockAllowedRegister.set('allowed-pricing.com', {
      rowNumber: 997,
      hostname: 'allowed-pricing.com',
      owner: 'Allowed Pricing Inc.',
      category: 'Official Vendor',
      manualResearch: 'Allowed',
      publicApi: 'Allowed',
      autoMonitoring: 'Allowed',
      autoExtraction: 'Allowed',
      factStorage: 'Allowed',
      dimension6: 'Allowed',
      commercialRepublication: 'Allowed',
      finalDecision: 'approved_for_publication',
      isSubdomain: false,
    });

    const modifiedCorpus = {
      ...corpus,
      pricingPlans: corpus.pricingPlans.map((p) => ({ ...p })),
      pricingById: new Map(corpus.pricingById),
      sourceById: new Map(corpus.sourceById),
      evidenceById: new Map(corpus.evidenceById),
    };

    modifiedCorpus.sourceById.set('src_allowed_pricing', {
      source_id: 'src_allowed_pricing',
      hostname: 'allowed-pricing.com',
      exact_source_url: 'https://allowed-pricing.com/pricing',
      category: 'Official Vendor',
    });

    const targetPlan = { ...modifiedCorpus.pricingPlans[0]! };
    targetPlan.pricing_id = 'plan_test_custom_with_price';
    targetPlan.listed_price = null;
    modifiedCorpus.pricingById.set(targetPlan.pricing_id, targetPlan);

    // Negative test: Claim contains "custom" but documents an exact price
    modifiedCorpus.evidenceById.set('ev_custom_with_price', {
      evidence_id: 'ev_custom_with_price',
      source_id: 'src_allowed_pricing',
      entity_type: 'Pricing',
      entity_id: targetPlan.pricing_id,
      field_name: 'listed_price',
      claim_value: 'Custom branding included with Pro plan at $79/mo',
      publication_status: 'Approved for publication',
    });

    const manifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'pricing_plan',
          entity_id: targetPlan.pricing_id,
          field_name: 'listed_price',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_custom_with_price'],
          authorization_reference: 'AUTH-TEST-CUSTOM-PRICE',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'listed_price'"))).toBe(true);
  });

  it('rejects pricing claims containing "none" in an unrelated context', () => {
    const mockAllowedRegister = new Map(register);
    mockAllowedRegister.set('allowed-pricing.com', {
      rowNumber: 997,
      hostname: 'allowed-pricing.com',
      owner: 'Allowed Pricing Inc.',
      category: 'Official Vendor',
      manualResearch: 'Allowed',
      publicApi: 'Allowed',
      autoMonitoring: 'Allowed',
      autoExtraction: 'Allowed',
      factStorage: 'Allowed',
      dimension6: 'Allowed',
      commercialRepublication: 'Allowed',
      finalDecision: 'approved_for_publication',
      isSubdomain: false,
    });

    const modifiedCorpus = {
      ...corpus,
      pricingPlans: corpus.pricingPlans.map((p) => ({ ...p })),
      pricingById: new Map(corpus.pricingById),
      sourceById: new Map(corpus.sourceById),
      evidenceById: new Map(corpus.evidenceById),
    };

    modifiedCorpus.sourceById.set('src_allowed_pricing', {
      source_id: 'src_allowed_pricing',
      hostname: 'allowed-pricing.com',
      exact_source_url: 'https://allowed-pricing.com/pricing',
      category: 'Official Vendor',
    });

    const targetPlan = { ...modifiedCorpus.pricingPlans[0]! };
    targetPlan.pricing_id = 'plan_test_none_unrelated';
    targetPlan.listed_price = null;
    modifiedCorpus.pricingById.set(targetPlan.pricing_id, targetPlan);

    // Negative test: Claim contains "none" in an unrelated context with numeric price
    modifiedCorpus.evidenceById.set('ev_none_unrelated', {
      evidence_id: 'ev_none_unrelated',
      source_id: 'src_allowed_pricing',
      entity_type: 'Pricing',
      entity_id: targetPlan.pricing_id,
      field_name: 'listed_price',
      claim_value: 'None of the competitors match this at $29/mo',
      publication_status: 'Approved for publication',
    });

    const manifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'pricing_plan',
          entity_id: targetPlan.pricing_id,
          field_name: 'listed_price',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_none_unrelated'],
          authorization_reference: 'AUTH-TEST-NONE-UNRELATED',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'listed_price'"))).toBe(true);
  });

  it('rejects pricing claims mentioning a quote while still documenting a numeric price', () => {
    const mockAllowedRegister = new Map(register);
    mockAllowedRegister.set('allowed-pricing.com', {
      rowNumber: 997,
      hostname: 'allowed-pricing.com',
      owner: 'Allowed Pricing Inc.',
      category: 'Official Vendor',
      manualResearch: 'Allowed',
      publicApi: 'Allowed',
      autoMonitoring: 'Allowed',
      autoExtraction: 'Allowed',
      factStorage: 'Allowed',
      dimension6: 'Allowed',
      commercialRepublication: 'Allowed',
      finalDecision: 'approved_for_publication',
      isSubdomain: false,
    });

    const modifiedCorpus = {
      ...corpus,
      pricingPlans: corpus.pricingPlans.map((p) => ({ ...p })),
      pricingById: new Map(corpus.pricingById),
      sourceById: new Map(corpus.sourceById),
      evidenceById: new Map(corpus.evidenceById),
    };

    modifiedCorpus.sourceById.set('src_allowed_pricing', {
      source_id: 'src_allowed_pricing',
      hostname: 'allowed-pricing.com',
      exact_source_url: 'https://allowed-pricing.com/pricing',
      category: 'Official Vendor',
    });

    const targetPlan = { ...modifiedCorpus.pricingPlans[0]! };
    targetPlan.pricing_id = 'plan_test_quote_with_price';
    targetPlan.listed_price = null;
    modifiedCorpus.pricingById.set(targetPlan.pricing_id, targetPlan);

    // Negative test: Claim mentions a quote while documenting a numeric price
    modifiedCorpus.evidenceById.set('ev_quote_with_price', {
      evidence_id: 'ev_quote_with_price',
      source_id: 'src_allowed_pricing',
      entity_type: 'Pricing',
      entity_id: targetPlan.pricing_id,
      field_name: 'listed_price',
      claim_value: 'Get a quote or purchase directly online for $99/mo',
      publication_status: 'Approved for publication',
    });

    const manifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'pricing_plan',
          entity_id: targetPlan.pricing_id,
          field_name: 'listed_price',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_quote_with_price'],
          authorization_reference: 'AUTH-TEST-QUOTE-PRICE',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'listed_price'"))).toBe(true);
  });

  it('rejects nullable fields with an unrelated null-state explanation', () => {
    const mockAllowedRegister = new Map(register);
    mockAllowedRegister.set('allowed-integration.com', {
      rowNumber: 994,
      hostname: 'allowed-integration.com',
      owner: 'Allowed Integration Inc.',
      category: 'Official Vendor',
      manualResearch: 'Allowed',
      publicApi: 'Allowed',
      autoMonitoring: 'Allowed',
      autoExtraction: 'Allowed',
      factStorage: 'Allowed',
      dimension6: 'Allowed',
      commercialRepublication: 'Allowed',
      finalDecision: 'approved_for_publication',
      isSubdomain: false,
    });

    const modifiedCorpus = {
      ...corpus,
      integrations: corpus.integrations.map((i) => ({ ...i })),
      integrationById: new Map(corpus.integrationById),
      sourceById: new Map(corpus.sourceById),
      evidenceById: new Map(corpus.evidenceById),
    };

    modifiedCorpus.sourceById.set('src_allowed_intg', {
      source_id: 'src_allowed_intg',
      hostname: 'allowed-integration.com',
      exact_source_url: 'https://allowed-integration.com/docs',
      category: 'Official Vendor',
    });

    const targetIntg = { ...modifiedCorpus.integrations[0]! };
    targetIntg.integration_id = 'intg_test_unrelated_null';
    targetIntg.target_product_name = null;
    targetIntg.trigger_model = null;
    targetIntg.api_documentation_url = null;
    modifiedCorpus.integrationById.set(targetIntg.integration_id, targetIntg);

    // Negative test 1: target_product_name using a quote-only pricing explanation
    modifiedCorpus.evidenceById.set('ev_unrelated_target_prod', {
      evidence_id: 'ev_unrelated_target_prod',
      source_id: 'src_allowed_intg',
      entity_type: 'Integration',
      entity_id: targetIntg.integration_id,
      field_name: 'target_product_name',
      claim_value: 'Enterprise tier requires contact sales for custom quote pricing',
      publication_status: 'Approved for publication',
    });

    const manifestTargetProd = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'integration',
          entity_id: targetIntg.integration_id,
          field_name: 'target_product_name',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_unrelated_target_prod'],
          authorization_reference: 'AUTH-TEST-UNRELATED-PROD',
        },
      ],
    };

    const resTargetProd = validateGovernanceManifest(manifestTargetProd, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
    expect(resTargetProd.valid).toBe(false);
    expect(resTargetProd.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'target_product_name'"))).toBe(true);

    // Negative test 2: trigger_model using a currency explanation
    modifiedCorpus.evidenceById.set('ev_unrelated_trigger', {
      evidence_id: 'ev_unrelated_trigger',
      source_id: 'src_allowed_intg',
      entity_type: 'Integration',
      entity_id: targetIntg.integration_id,
      field_name: 'trigger_model',
      claim_value: 'Currency is unspecified for quote-based enterprise plan',
      publication_status: 'Approved for publication',
    });

    const manifestTrigger = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'integration',
          entity_id: targetIntg.integration_id,
          field_name: 'trigger_model',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_unrelated_trigger'],
          authorization_reference: 'AUTH-TEST-UNRELATED-TRIGGER',
        },
      ],
    };

    const resTrigger = validateGovernanceManifest(manifestTrigger, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
    expect(resTrigger.valid).toBe(false);
    expect(resTrigger.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'trigger_model'"))).toBe(true);

    // Negative test 3: api_documentation_url contains an active URL
    modifiedCorpus.evidenceById.set('ev_active_doc_url', {
      evidence_id: 'ev_active_doc_url',
      source_id: 'src_allowed_intg',
      entity_type: 'Integration',
      entity_id: targetIntg.integration_id,
      field_name: 'API_documentation_url',
      claim_value: 'Documentation available at https://api.example.com/docs',
      publication_status: 'Approved for publication',
    });

    const manifestDocUrl = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'integration',
          entity_id: targetIntg.integration_id,
          field_name: 'api_documentation_url',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_active_doc_url'],
          authorization_reference: 'AUTH-TEST-ACTIVE-URL',
        },
      ],
    };

    const resDocUrl = validateGovernanceManifest(manifestDocUrl, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
    expect(resDocUrl.valid).toBe(false);
    expect(resDocUrl.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'api_documentation_url'"))).toBe(true);
  });

  it('accepts legitimate null-state confirmations for nullable integration and pricing fields', () => {
    const mockAllowedRegister = new Map(register);
    mockAllowedRegister.set('allowed-integration.com', {
      rowNumber: 994,
      hostname: 'allowed-integration.com',
      owner: 'Allowed Integration Inc.',
      category: 'Official Vendor',
      manualResearch: 'Allowed',
      publicApi: 'Allowed',
      autoMonitoring: 'Allowed',
      autoExtraction: 'Allowed',
      factStorage: 'Allowed',
      dimension6: 'Allowed',
      commercialRepublication: 'Allowed',
      finalDecision: 'approved_for_publication',
      isSubdomain: false,
    });

    const modifiedCorpus = {
      ...corpus,
      pricingPlans: corpus.pricingPlans.map((p) => ({ ...p })),
      pricingById: new Map(corpus.pricingById),
      integrations: corpus.integrations.map((i) => ({ ...i })),
      integrationById: new Map(corpus.integrationById),
      sourceById: new Map(corpus.sourceById),
      evidenceById: new Map(corpus.evidenceById),
    };

    modifiedCorpus.sourceById.set('src_allowed_intg', {
      source_id: 'src_allowed_intg',
      hostname: 'allowed-integration.com',
      exact_source_url: 'https://allowed-integration.com/docs',
      category: 'Official Vendor',
    });

    const targetIntg = { ...modifiedCorpus.integrations[0]! };
    targetIntg.integration_id = 'intg_test_legit_nulls';
    targetIntg.target_product_name = null;
    targetIntg.trigger_model = null;
    targetIntg.api_documentation_url = null;
    modifiedCorpus.integrationById.set(targetIntg.integration_id, targetIntg);

    modifiedCorpus.evidenceById.set('ev_legit_target_prod', {
      evidence_id: 'ev_legit_target_prod',
      source_id: 'src_allowed_intg',
      entity_type: 'Integration',
      entity_id: targetIntg.integration_id,
      field_name: 'target_product_name',
      claim_value: 'Integration has no separate target product',
      publication_status: 'Approved for publication',
    });

    modifiedCorpus.evidenceById.set('ev_legit_trigger', {
      evidence_id: 'ev_legit_trigger',
      source_id: 'src_allowed_intg',
      entity_type: 'Integration',
      entity_id: targetIntg.integration_id,
      field_name: 'trigger_model',
      claim_value: 'Trigger model is unknown and undocumented by vendor',
      publication_status: 'Approved for publication',
    });

    modifiedCorpus.evidenceById.set('ev_legit_doc_url', {
      evidence_id: 'ev_legit_doc_url',
      source_id: 'src_allowed_intg',
      entity_type: 'Integration',
      entity_id: targetIntg.integration_id,
      field_name: 'API_documentation_url',
      claim_value: 'Public API documentation URL is unavailable',
      publication_status: 'Approved for publication',
    });

    const manifestIntg = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'integration',
          entity_id: targetIntg.integration_id,
          field_name: 'target_product_name',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_legit_target_prod'],
          authorization_reference: 'AUTH-TEST-LEGIT-TARGET-PROD',
        },
        {
          entity_type: 'integration',
          entity_id: targetIntg.integration_id,
          field_name: 'trigger_model',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_legit_trigger'],
          authorization_reference: 'AUTH-TEST-LEGIT-TRIGGER',
        },
        {
          entity_type: 'integration',
          entity_id: targetIntg.integration_id,
          field_name: 'api_documentation_url',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_legit_doc_url'],
          authorization_reference: 'AUTH-TEST-LEGIT-DOC-URL',
        },
      ],
    };

    const resIntg = validateGovernanceManifest(manifestIntg, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
    expect(resIntg.valid).toBe(true);
    expect(resIntg.errors).toHaveLength(0);
  });

  it('rejects clearance for legitimate nullable field when evidence claim contradicts null state', () => {
    const mockAllowedRegister = new Map(register);
    mockAllowedRegister.set('allowed-pricing-contradict.com', {
      rowNumber: 996,
      hostname: 'allowed-pricing-contradict.com',
      owner: 'Allowed Pricing Contradict Inc.',
      category: 'Official Vendor',
      manualResearch: 'Allowed',
      publicApi: 'Allowed',
      autoMonitoring: 'Allowed',
      autoExtraction: 'Allowed',
      factStorage: 'Allowed',
      dimension6: 'Allowed',
      commercialRepublication: 'Allowed',
      finalDecision: 'approved_for_publication',
      isSubdomain: false,
    });

    const modifiedCorpus = {
      ...corpus,
      pricingPlans: corpus.pricingPlans.map((p) => ({ ...p })),
      pricingById: new Map(corpus.pricingById),
      evidenceSources: [...corpus.evidenceSources],
      sourceById: new Map(corpus.sourceById),
      factEvidence: [...corpus.factEvidence],
      evidenceById: new Map(corpus.evidenceById),
    };

    modifiedCorpus.sourceById.set('src_allowed_pricing_contradict', {
      source_id: 'src_allowed_pricing_contradict',
      hostname: 'allowed-pricing-contradict.com',
      exact_source_url: 'https://allowed-pricing-contradict.com/pricing',
      category: 'Official Vendor',
    });

    const targetPlan = { ...modifiedCorpus.pricingPlans[0]! };
    targetPlan.pricing_id = 'plan_test_contradict_null';
    targetPlan.listed_price = null; // target has null
    modifiedCorpus.pricingById.set(targetPlan.pricing_id, targetPlan);

    // Evidence asserts a scalar non-null price $49/mo, contradicting target null
    modifiedCorpus.evidenceById.set('ev_contradicting_null_price', {
      evidence_id: 'ev_contradicting_null_price',
      source_id: 'src_allowed_pricing_contradict',
      entity_type: 'Pricing',
      entity_id: targetPlan.pricing_id,
      field_name: 'listed_price',
      claim_value: '$49 per user per month billed annually',
      publication_status: 'Approved for publication',
    });

    const manifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'pricing_plan',
          entity_id: targetPlan.pricing_id,
          field_name: 'listed_price',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_contradicting_null_price'],
          authorization_reference: 'AUTH-TEST-CONTRADICT-NULL',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'listed_price'"))).toBe(true);
  });

  it('allows clearance for derived tri-state field when value is legitimately null', () => {
    const mockAllowedRegister = new Map(register);
    mockAllowedRegister.set('allowed-product-partner.com', {
      rowNumber: 995,
      hostname: 'allowed-product-partner.com',
      owner: 'Allowed Product Partner Inc.',
      category: 'Official Vendor',
      manualResearch: 'Allowed',
      publicApi: 'Allowed',
      autoMonitoring: 'Allowed',
      autoExtraction: 'Allowed',
      factStorage: 'Allowed',
      dimension6: 'Allowed',
      commercialRepublication: 'Allowed',
      finalDecision: 'approved_for_publication',
      isSubdomain: false,
    });

    const modifiedCorpus = {
      ...corpus,
      products: corpus.products.map((p) => ({ ...p })),
      productById: new Map(corpus.productById),
      evidenceSources: [...corpus.evidenceSources],
      sourceById: new Map(corpus.sourceById),
      factEvidence: [...corpus.factEvidence],
      evidenceById: new Map(corpus.evidenceById),
    };

    modifiedCorpus.sourceById.set('src_partner_api', {
      source_id: 'src_partner_api',
      hostname: 'allowed-product-partner.com',
      exact_source_url: 'https://allowed-product-partner.com/api',
      category: 'Official Vendor',
    });

    const targetProd = { ...modifiedCorpus.products[0]! };
    targetProd.product_id = 'prod_partner_only';
    targetProd.api_status = 'Private / Partner API only';
    targetProd.api_available = null; // derived null
    modifiedCorpus.productById.set(targetProd.product_id, targetProd);

    modifiedCorpus.evidenceById.set('ev_partner_api_claim', {
      evidence_id: 'ev_partner_api_claim',
      source_id: 'src_partner_api',
      entity_type: 'Product',
      entity_id: targetProd.product_id,
      field_name: 'API_status',
      claim_value: 'Private / Partner API only',
      publication_status: 'Approved for publication',
    });

    const manifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: targetProd.product_id,
          field_name: 'api_available',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_partner_api_claim'],
          authorization_reference: 'AUTH-TEST-DERIVED-NULL',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
    expect(res.valid).toBe(true);
    expect(res.errors).toHaveLength(0);
  });

  describe('Adversarial contradiction detection in validateFieldSpecificNullClaim() across all 8 nullable fields', () => {
    // 1. listed_price
    it('listed_price: accepts legitimate null, rejects unrelated, and rejects contradictory concrete prices', () => {
      // Direct assertions on containsConcretePriceToken
      expect(containsConcretePriceToken('$50')).toBe(true);
      expect(containsConcretePriceToken('₹500')).toBe(true);
      expect(containsConcretePriceToken('USD 50')).toBe(true);
      expect(containsConcretePriceToken('CAD 50')).toBe(true);
      expect(containsConcretePriceToken('50 per user per month')).toBe(true);
      expect(containsConcretePriceToken('50/month')).toBe(true);
      expect(containsConcretePriceToken('starting at 50')).toBe(true);
      expect(containsConcretePriceToken('Pricing is custom quote only with no publicly listed price')).toBe(false);

      // 1. Legitimate null-state accepted
      expect(validateFieldSpecificNullClaim('listed_price', 'Pricing is custom quote only with no publicly listed price').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('listed_price', 'Contact sales for enterprise pricing').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('listed_price', 'Pricing is unlisted and available on request').valid).toBe(true);

      // 2. Unrelated null-state phrase rejected
      expect(validateFieldSpecificNullClaim('listed_price', 'Currency is unspecified for enterprise contract').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('listed_price', 'Integration has no separate target product').valid).toBe(false);

      // 3. Contradictory concrete prices rejected (including required cases)
      expect(validateFieldSpecificNullClaim('listed_price', 'Quote only; plans start at 50 per user per month.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('listed_price', 'Quote-based pricing. Entry tier is CAD 50 per month.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('listed_price', 'Contact sales for pricing; plans priced at $50 per user per month').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('listed_price', 'Custom quote required; plans start at 50/month').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('listed_price', 'Quote only; ₹500 per month').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('listed_price', 'Custom pricing starting at 50').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('listed_price', 'Quote-based pricing with entry tier AUD 50 per month').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('listed_price', 'Contact sales; USD 50 per seat').valid).toBe(false);
    });

    // 2. currency
    it('currency: accepts legitimate null, rejects unrelated/quote-only, and rejects contradictory currency symbols/codes', () => {
      // 1. Legitimate null-state accepted
      expect(validateFieldSpecificNullClaim('currency', 'Currency is unspecified for this enterprise custom contract').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('currency', 'No currency specified in pricing documentation').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('currency', 'Currency is not applicable for custom arrangements').valid).toBe(true);

      // 2. Unrelated null-state phrase rejected (specifically: quote-based alone is not currency null evidence)
      expect(validateFieldSpecificNullClaim('currency', 'Pricing is quote-based.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('currency', 'Pricing is custom quote only').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('currency', 'No minimum seats required').valid).toBe(false);

      // 3. Contradictory claims documenting currency symbols or codes rejected (even without number)
      expect(validateFieldSpecificNullClaim('currency', 'Currency unspecified, but price shown in USD').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('currency', 'Currency is unspecified; billed in EUR').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('currency', 'Currency is not applicable; payments processed in CAD').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('currency', 'Currency is unknown; prices in ₹').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('currency', 'No currency specified; transactions in AUD').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('currency', 'Currency is unspecified, but invoices show $').valid).toBe(false);
    });

    // 3. minimum_seats
    it('minimum_seats: accepts legitimate null, rejects unrelated, and rejects contradictory seat requirements', () => {
      // 1. Legitimate null-state accepted
      expect(validateFieldSpecificNullClaim('minimum_seats', 'No minimum seats required for this subscription tier').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('minimum_seats', 'Single seat allowed for this plan').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('minimum_seats', 'Minimum seats is none').valid).toBe(true);

      // 2. Unrelated null-state phrase rejected
      expect(validateFieldSpecificNullClaim('minimum_seats', 'Currency is unspecified').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('minimum_seats', 'Pricing is custom quote only').valid).toBe(false);

      // 3. Contradictory concrete minimum requirements rejected (including required cases)
      expect(validateFieldSpecificNullClaim('minimum_seats', 'No minimum seats; at least 5 users are required.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('minimum_seats', 'No minimum seats; minimum purchase of 5 licences.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('minimum_seats', 'Minimum seats unspecified; requires at least 10 accounts').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('minimum_seats', 'No seat minimum, but 5 seats minimum required for team features').valid).toBe(false);
    });

    // 4. usage_limits
    it('usage_limits: accepts legitimate null, rejects unrelated/unlimited, and rejects contradictory quotas', () => {
      // 1. Legitimate null-state accepted
      expect(validateFieldSpecificNullClaim('usage_limits', 'Usage limits are undocumented in public documentation').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('usage_limits', 'No documented usage limits for this tier').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('usage_limits', 'Usage limits are unspecified by vendor').valid).toBe(true);

      // 2. Unrelated null-state phrase rejected
      expect(validateFieldSpecificNullClaim('usage_limits', 'No minimum seats required').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('usage_limits', 'Currency is unspecified').valid).toBe(false);
      // Explicit unlimited is a business feature, not undocumented/null
      expect(validateFieldSpecificNullClaim('usage_limits', 'Unlimited API calls and unlimited contacts without limits').valid).toBe(false);

      // 3. Contradictory concrete quotas rejected (including required case)
      expect(validateFieldSpecificNullClaim('usage_limits', 'Usage limits are undocumented; maximum 100,000 API calls per month.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('usage_limits', 'Usage limits are undocumented; includes 5,000 contacts and 10,000 emails').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('usage_limits', 'No documented usage limits; capped at 500 credits per month').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('usage_limits', 'Usage limits are unspecified; allowance of 10,000 records').valid).toBe(false);
    });

    // 5. annual_commitment
    it('annual_commitment: accepts legitimate null, rejects unrelated, and rejects contradictory commitments', () => {
      // 1. Legitimate null-state accepted
      expect(validateFieldSpecificNullClaim('annual_commitment', 'Annual commitment is unspecified in public terms').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('annual_commitment', 'Commitment terms are unknown').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('annual_commitment', 'No documented annual commitment').valid).toBe(true);

      // 2. Unrelated null-state phrase rejected
      expect(validateFieldSpecificNullClaim('annual_commitment', 'No minimum seats required').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('annual_commitment', 'Integration has no separate target product').valid).toBe(false);

      // 3. Contradictory concrete commitments rejected
      expect(validateFieldSpecificNullClaim('annual_commitment', 'Annual commitment is unspecified, but mandatory annual contract required.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('annual_commitment', 'Annual commitment is unknown; 12-month minimum commitment required').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('annual_commitment', 'No documented annual commitment; billed annually only').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('annual_commitment', 'Annual commitment is unspecified; minimum 1-year contract').valid).toBe(false);
    });

    // 6. target_product_name
    it('target_product_name: accepts legitimate null, rejects unrelated, and rejects contradictory separate target products', () => {
      // 1. Legitimate null-state accepted
      expect(validateFieldSpecificNullClaim('target_product_name', 'Integration has no separate target product').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('target_product_name', 'Standalone platform integration; no separate product').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('target_product_name', 'Direct system integration without separate product').valid).toBe(true);

      // 2. Unrelated null-state phrase rejected
      expect(validateFieldSpecificNullClaim('target_product_name', 'Pricing is custom quote only').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('target_product_name', 'Usage limits are undocumented').valid).toBe(false);

      // 3. Contradictory separate target products rejected
      expect(validateFieldSpecificNullClaim('target_product_name', 'No separate target product; separate target product is HubSpot CRM.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('target_product_name', 'Standalone platform integration; distinct target product Salesforce Sales Cloud').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('target_product_name', 'No separate target product, but targets the separate product Slack').valid).toBe(false);
    });

    // 7. trigger_model
    it('trigger_model: accepts legitimate null, rejects unrelated, and rejects contradictory active triggers', () => {
      // 1. Legitimate null-state accepted
      expect(validateFieldSpecificNullClaim('trigger_model', 'Trigger model is unknown and undocumented by vendor').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('trigger_model', 'No documented trigger model').valid).toBe(true);

      // 2. Unrelated null-state phrase rejected
      expect(validateFieldSpecificNullClaim('trigger_model', 'Currency is unspecified').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('trigger_model', 'No minimum seats required').valid).toBe(false);

      // 3. Contradictory active trigger mechanisms rejected (including required case)
      expect(validateFieldSpecificNullClaim('trigger_model', 'Trigger model is undocumented; webhook triggers are supported.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('trigger_model', 'Trigger model is unknown; polling triggers are supported').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('trigger_model', 'Trigger model is undocumented; scheduled triggers are supported').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('trigger_model', 'Trigger model is unknown; real-time sync mechanism supported').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('trigger_model', 'No documented trigger model; event-based triggers are supported').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('trigger_model', 'Trigger model is undocumented; manual execution supported').valid).toBe(false);
    });

    // 8. api_documentation_url
    it('api_documentation_url: accepts legitimate null, rejects unrelated, and rejects active URLs and URL-like domains', () => {
      // 1. Legitimate null-state accepted
      expect(validateFieldSpecificNullClaim('api_documentation_url', 'Public API documentation URL is unavailable').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('api_documentation_url', 'No public api documentation url').valid).toBe(true);

      // 2. Unrelated null-state phrase rejected
      expect(validateFieldSpecificNullClaim('api_documentation_url', 'No minimum seats required').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('api_documentation_url', 'Pricing is custom quote only').valid).toBe(false);

      // 3. Contradictory active URLs and URL-like domains rejected
      expect(validateFieldSpecificNullClaim('api_documentation_url', 'Public API documentation URL is unavailable; see https://api.example.com/docs').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('api_documentation_url', 'No public API documentation URL; refer to http://docs.example.com').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('api_documentation_url', 'Public API documentation URL is unavailable; visit www.example.com/docs').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('api_documentation_url', 'API documentation URL is not public; browse docs.example.com').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('api_documentation_url', 'No public API documentation; check api.example.com').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('api_documentation_url', 'API documentation URL is unavailable; see developer.example.com').valid).toBe(false);
    });
  });

  describe('Adversarial contradiction rejection through validateGovernanceManifest() pipeline', () => {
    const mockAllowedRegister = new Map(register);
    mockAllowedRegister.set('adversarial-vendor.com', {
      rowNumber: 991,
      hostname: 'adversarial-vendor.com',
      owner: 'Adversarial Vendor Inc.',
      category: 'Official Vendor',
      manualResearch: 'Allowed',
      publicApi: 'Allowed',
      autoMonitoring: 'Allowed',
      autoExtraction: 'Allowed',
      factStorage: 'Allowed',
      dimension6: 'Allowed',
      commercialRepublication: 'Allowed',
      finalDecision: 'approved_for_publication',
      isSubdomain: false,
    });

    function createAdversarialFixture() {
      const modifiedCorpus = {
        ...corpus,
        pricingPlans: corpus.pricingPlans.map((p) => ({ ...p })),
        pricingById: new Map(corpus.pricingById),
        integrations: corpus.integrations.map((i) => ({ ...i })),
        integrationById: new Map(corpus.integrationById),
        sourceById: new Map(corpus.sourceById),
        evidenceById: new Map(corpus.evidenceById),
      };

      modifiedCorpus.sourceById.set('src_adv_vendor', {
        source_id: 'src_adv_vendor',
        hostname: 'adversarial-vendor.com',
        exact_source_url: 'https://adversarial-vendor.com/pricing',
        category: 'Official Vendor',
      });

      const targetPlan = { ...modifiedCorpus.pricingPlans[0]! };
      targetPlan.pricing_id = 'plan_adv_test';
      targetPlan.listed_price = null;
      targetPlan.currency = null;
      targetPlan.minimum_seats = null;
      targetPlan.usage_limits = null;
      targetPlan.annual_commitment = null;
      modifiedCorpus.pricingById.set(targetPlan.pricing_id, targetPlan);

      const targetIntg = { ...modifiedCorpus.integrations[0]! };
      targetIntg.integration_id = 'intg_adv_test';
      targetIntg.target_product_name = null;
      targetIntg.trigger_model = null;
      targetIntg.api_documentation_url = null;
      modifiedCorpus.integrationById.set(targetIntg.integration_id, targetIntg);

      return { modifiedCorpus, targetPlan, targetIntg };
    }

    it('rejects listed_price clearance when claim combines quote explanation with concrete prices (per user per month / CAD)', () => {
      const { modifiedCorpus, targetPlan } = createAdversarialFixture();

      // Case 1: "Quote only; plans start at 50 per user per month."
      modifiedCorpus.evidenceById.set('ev_adv_price_per_user', {
        evidence_id: 'ev_adv_price_per_user',
        source_id: 'src_adv_vendor',
        entity_type: 'Pricing',
        entity_id: targetPlan.pricing_id,
        field_name: 'listed_price',
        claim_value: 'Quote only; plans start at 50 per user per month.',
        publication_status: 'Approved for publication',
      });

      const manifest1 = {
        version: '1.0.0',
        clearances: [
          {
            entity_type: 'pricing_plan',
            entity_id: targetPlan.pricing_id,
            field_name: 'listed_price',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_adv_price_per_user'],
            authorization_reference: 'AUTH-TEST-ADV-PRICE-1',
          },
        ],
      };

      const res1 = validateGovernanceManifest(manifest1, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
      expect(res1.valid).toBe(false);
      expect(res1.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'listed_price'"))).toBe(true);

      // Case 2: "Quote-based pricing. Entry tier is CAD 50 per month."
      modifiedCorpus.evidenceById.set('ev_adv_price_cad', {
        evidence_id: 'ev_adv_price_cad',
        source_id: 'src_adv_vendor',
        entity_type: 'Pricing',
        entity_id: targetPlan.pricing_id,
        field_name: 'listed_price',
        claim_value: 'Quote-based pricing. Entry tier is CAD 50 per month.',
        publication_status: 'Approved for publication',
      });

      const manifest2 = {
        version: '1.0.0',
        clearances: [
          {
            entity_type: 'pricing_plan',
            entity_id: targetPlan.pricing_id,
            field_name: 'listed_price',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_adv_price_cad'],
            authorization_reference: 'AUTH-TEST-ADV-PRICE-2',
          },
        ],
      };

      const res2 = validateGovernanceManifest(manifest2, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
      expect(res2.valid).toBe(false);
      expect(res2.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'listed_price'"))).toBe(true);
    });

    it('rejects currency clearance when claim relies solely on quote-based pricing or contains contradictory currency codes', () => {
      const { modifiedCorpus, targetPlan } = createAdversarialFixture();

      // Case 1: "Pricing is quote-based." as sole justification for currency: null
      modifiedCorpus.evidenceById.set('ev_adv_currency_quote_sole', {
        evidence_id: 'ev_adv_currency_quote_sole',
        source_id: 'src_adv_vendor',
        entity_type: 'Pricing',
        entity_id: targetPlan.pricing_id,
        field_name: 'currency',
        claim_value: 'Pricing is quote-based.',
        publication_status: 'Approved for publication',
      });

      const manifest1 = {
        version: '1.0.0',
        clearances: [
          {
            entity_type: 'pricing_plan',
            entity_id: targetPlan.pricing_id,
            field_name: 'currency',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_adv_currency_quote_sole'],
            authorization_reference: 'AUTH-TEST-ADV-CURR-1',
          },
        ],
      };

      const res1 = validateGovernanceManifest(manifest1, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
      expect(res1.valid).toBe(false);
      expect(res1.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'currency'"))).toBe(true);

      // Case 2: "Currency unspecified, but price shown in USD"
      modifiedCorpus.evidenceById.set('ev_adv_currency_usd_mixed', {
        evidence_id: 'ev_adv_currency_usd_mixed',
        source_id: 'src_adv_vendor',
        entity_type: 'Pricing',
        entity_id: targetPlan.pricing_id,
        field_name: 'currency',
        claim_value: 'Currency unspecified, but price shown in USD',
        publication_status: 'Approved for publication',
      });

      const manifest2 = {
        version: '1.0.0',
        clearances: [
          {
            entity_type: 'pricing_plan',
            entity_id: targetPlan.pricing_id,
            field_name: 'currency',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_adv_currency_usd_mixed'],
            authorization_reference: 'AUTH-TEST-ADV-CURR-2',
          },
        ],
      };

      const res2 = validateGovernanceManifest(manifest2, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
      expect(res2.valid).toBe(false);
      expect(res2.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'currency'"))).toBe(true);
    });

    it('rejects minimum_seats clearance when claim contradicts absence of minimum seats (at least 5 users / 5 licences)', () => {
      const { modifiedCorpus, targetPlan } = createAdversarialFixture();

      // Case 1: "No minimum seats; at least 5 users are required."
      modifiedCorpus.evidenceById.set('ev_adv_seats_at_least_5', {
        evidence_id: 'ev_adv_seats_at_least_5',
        source_id: 'src_adv_vendor',
        entity_type: 'Pricing',
        entity_id: targetPlan.pricing_id,
        field_name: 'minimum_seats',
        claim_value: 'No minimum seats; at least 5 users are required.',
        publication_status: 'Approved for publication',
      });

      const manifest1 = {
        version: '1.0.0',
        clearances: [
          {
            entity_type: 'pricing_plan',
            entity_id: targetPlan.pricing_id,
            field_name: 'minimum_seats',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_adv_seats_at_least_5'],
            authorization_reference: 'AUTH-TEST-ADV-SEATS-1',
          },
        ],
      };

      const res1 = validateGovernanceManifest(manifest1, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
      expect(res1.valid).toBe(false);
      expect(res1.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'minimum_seats'"))).toBe(true);

      // Case 2: "No minimum seats; minimum purchase of 5 licences."
      modifiedCorpus.evidenceById.set('ev_adv_seats_min_licences', {
        evidence_id: 'ev_adv_seats_min_licences',
        source_id: 'src_adv_vendor',
        entity_type: 'Pricing',
        entity_id: targetPlan.pricing_id,
        field_name: 'minimum_seats',
        claim_value: 'No minimum seats; minimum purchase of 5 licences.',
        publication_status: 'Approved for publication',
      });

      const manifest2 = {
        version: '1.0.0',
        clearances: [
          {
            entity_type: 'pricing_plan',
            entity_id: targetPlan.pricing_id,
            field_name: 'minimum_seats',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_adv_seats_min_licences'],
            authorization_reference: 'AUTH-TEST-ADV-SEATS-2',
          },
        ],
      };

      const res2 = validateGovernanceManifest(manifest2, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
      expect(res2.valid).toBe(false);
      expect(res2.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'minimum_seats'"))).toBe(true);
    });

    it('rejects usage_limits clearance when claim documents concrete quotas', () => {
      const { modifiedCorpus, targetPlan } = createAdversarialFixture();

      // "Usage limits are undocumented; maximum 100,000 API calls per month."
      modifiedCorpus.evidenceById.set('ev_adv_usage_quota', {
        evidence_id: 'ev_adv_usage_quota',
        source_id: 'src_adv_vendor',
        entity_type: 'Pricing',
        entity_id: targetPlan.pricing_id,
        field_name: 'usage_limits',
        claim_value: 'Usage limits are undocumented; maximum 100,000 API calls per month.',
        publication_status: 'Approved for publication',
      });

      const manifest = {
        version: '1.0.0',
        clearances: [
          {
            entity_type: 'pricing_plan',
            entity_id: targetPlan.pricing_id,
            field_name: 'usage_limits',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_adv_usage_quota'],
            authorization_reference: 'AUTH-TEST-ADV-USAGE',
          },
        ],
      };

      const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
      expect(res.valid).toBe(false);
      expect(res.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'usage_limits'"))).toBe(true);
    });

    it('rejects annual_commitment clearance when claim documents mandatory contract', () => {
      const { modifiedCorpus, targetPlan } = createAdversarialFixture();

      // "Annual commitment is unspecified, but mandatory annual contract required."
      modifiedCorpus.evidenceById.set('ev_adv_commit_mandatory', {
        evidence_id: 'ev_adv_commit_mandatory',
        source_id: 'src_adv_vendor',
        entity_type: 'Pricing',
        entity_id: targetPlan.pricing_id,
        field_name: 'annual_commitment',
        claim_value: 'Annual commitment is unspecified, but mandatory annual contract required.',
        publication_status: 'Approved for publication',
      });

      const manifest = {
        version: '1.0.0',
        clearances: [
          {
            entity_type: 'pricing_plan',
            entity_id: targetPlan.pricing_id,
            field_name: 'annual_commitment',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_adv_commit_mandatory'],
            authorization_reference: 'AUTH-TEST-ADV-COMMIT',
          },
        ],
      };

      const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
      expect(res.valid).toBe(false);
      expect(res.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'annual_commitment'"))).toBe(true);
    });

    it('rejects target_product_name clearance when claim identifies a separate target product', () => {
      const { modifiedCorpus, targetIntg } = createAdversarialFixture();

      // "No separate target product; separate target product is HubSpot CRM."
      modifiedCorpus.evidenceById.set('ev_adv_target_prod_separate', {
        evidence_id: 'ev_adv_target_prod_separate',
        source_id: 'src_adv_vendor',
        entity_type: 'Integration',
        entity_id: targetIntg.integration_id,
        field_name: 'target_product_name',
        claim_value: 'No separate target product; separate target product is HubSpot CRM.',
        publication_status: 'Approved for publication',
      });

      const manifest = {
        version: '1.0.0',
        clearances: [
          {
            entity_type: 'integration',
            entity_id: targetIntg.integration_id,
            field_name: 'target_product_name',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_adv_target_prod_separate'],
            authorization_reference: 'AUTH-TEST-ADV-TARGET-PROD',
          },
        ],
      };

      const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
      expect(res.valid).toBe(false);
      expect(res.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'target_product_name'"))).toBe(true);
    });

    it('rejects trigger_model clearance when claim documents an active trigger mechanism (webhook)', () => {
      const { modifiedCorpus, targetIntg } = createAdversarialFixture();

      // "Trigger model is undocumented; webhook triggers are supported."
      modifiedCorpus.evidenceById.set('ev_adv_trigger_webhook', {
        evidence_id: 'ev_adv_trigger_webhook',
        source_id: 'src_adv_vendor',
        entity_type: 'Integration',
        entity_id: targetIntg.integration_id,
        field_name: 'trigger_model',
        claim_value: 'Trigger model is undocumented; webhook triggers are supported.',
        publication_status: 'Approved for publication',
      });

      const manifest = {
        version: '1.0.0',
        clearances: [
          {
            entity_type: 'integration',
            entity_id: targetIntg.integration_id,
            field_name: 'trigger_model',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_adv_trigger_webhook'],
            authorization_reference: 'AUTH-TEST-ADV-TRIGGER',
          },
        ],
      };

      const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
      expect(res.valid).toBe(false);
      expect(res.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'trigger_model'"))).toBe(true);
    });

    it('rejects api_documentation_url clearance when claim contains bare documentation domain or www URL', () => {
      const { modifiedCorpus, targetIntg } = createAdversarialFixture();

      // Case 1: bare documentation domain
      modifiedCorpus.evidenceById.set('ev_adv_doc_bare_domain', {
        evidence_id: 'ev_adv_doc_bare_domain',
        source_id: 'src_adv_vendor',
        entity_type: 'Integration',
        entity_id: targetIntg.integration_id,
        field_name: 'API_documentation_url',
        claim_value: 'Public API documentation URL is unavailable; see docs.example.com for guides',
        publication_status: 'Approved for publication',
      });

      const manifest1 = {
        version: '1.0.0',
        clearances: [
          {
            entity_type: 'integration',
            entity_id: targetIntg.integration_id,
            field_name: 'api_documentation_url',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_adv_doc_bare_domain'],
            authorization_reference: 'AUTH-TEST-ADV-DOC-1',
          },
        ],
      };

      const res1 = validateGovernanceManifest(manifest1, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
      expect(res1.valid).toBe(false);
      expect(res1.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'api_documentation_url'"))).toBe(true);

      // Case 2: www URL
      modifiedCorpus.evidenceById.set('ev_adv_doc_www_url', {
        evidence_id: 'ev_adv_doc_www_url',
        source_id: 'src_adv_vendor',
        entity_type: 'Integration',
        entity_id: targetIntg.integration_id,
        field_name: 'API_documentation_url',
        claim_value: 'Public API documentation URL unavailable at www.example.com/api',
        publication_status: 'Approved for publication',
      });

      const manifest2 = {
        version: '1.0.0',
        clearances: [
          {
            entity_type: 'integration',
            entity_id: targetIntg.integration_id,
            field_name: 'api_documentation_url',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_adv_doc_www_url'],
            authorization_reference: 'AUTH-TEST-ADV-DOC-2',
          },
        ],
      };

      const res2 = validateGovernanceManifest(manifest2, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
      expect(res2.valid).toBe(false);
      expect(res2.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'api_documentation_url'"))).toBe(true);
    });

    it('accepts legitimate null clearances for all 8 nullable non-derived fields in governance manifest', () => {
      const { modifiedCorpus, targetPlan, targetIntg } = createAdversarialFixture();

      modifiedCorpus.evidenceById.set('ev_legit_plan_price', {
        evidence_id: 'ev_legit_plan_price',
        source_id: 'src_adv_vendor',
        entity_type: 'Pricing',
        entity_id: targetPlan.pricing_id,
        field_name: 'listed_price',
        claim_value: 'Pricing is custom quote only with no publicly listed price',
        publication_status: 'Approved for publication',
      });

      modifiedCorpus.evidenceById.set('ev_legit_plan_curr', {
        evidence_id: 'ev_legit_plan_curr',
        source_id: 'src_adv_vendor',
        entity_type: 'Pricing',
        entity_id: targetPlan.pricing_id,
        field_name: 'currency',
        claim_value: 'Currency is unspecified for custom contract',
        publication_status: 'Approved for publication',
      });

      modifiedCorpus.evidenceById.set('ev_legit_plan_seats', {
        evidence_id: 'ev_legit_plan_seats',
        source_id: 'src_adv_vendor',
        entity_type: 'Pricing',
        entity_id: targetPlan.pricing_id,
        field_name: 'minimum_seats',
        claim_value: 'No minimum seats required for this plan',
        publication_status: 'Approved for publication',
      });

      modifiedCorpus.evidenceById.set('ev_legit_plan_limits', {
        evidence_id: 'ev_legit_plan_limits',
        source_id: 'src_adv_vendor',
        entity_type: 'Pricing',
        entity_id: targetPlan.pricing_id,
        field_name: 'usage_limits',
        claim_value: 'Usage limits are undocumented in vendor documentation',
        publication_status: 'Approved for publication',
      });

      modifiedCorpus.evidenceById.set('ev_legit_plan_commit', {
        evidence_id: 'ev_legit_plan_commit',
        source_id: 'src_adv_vendor',
        entity_type: 'Pricing',
        entity_id: targetPlan.pricing_id,
        field_name: 'annual_commitment',
        claim_value: 'Annual commitment is unspecified in public terms',
        publication_status: 'Approved for publication',
      });

      modifiedCorpus.evidenceById.set('ev_legit_intg_prod', {
        evidence_id: 'ev_legit_intg_prod',
        source_id: 'src_adv_vendor',
        entity_type: 'Integration',
        entity_id: targetIntg.integration_id,
        field_name: 'target_product_name',
        claim_value: 'Integration has no separate target product',
        publication_status: 'Approved for publication',
      });

      modifiedCorpus.evidenceById.set('ev_legit_intg_trigger', {
        evidence_id: 'ev_legit_intg_trigger',
        source_id: 'src_adv_vendor',
        entity_type: 'Integration',
        entity_id: targetIntg.integration_id,
        field_name: 'trigger_model',
        claim_value: 'Trigger model is unknown and undocumented by vendor',
        publication_status: 'Approved for publication',
      });

      modifiedCorpus.evidenceById.set('ev_legit_intg_doc', {
        evidence_id: 'ev_legit_intg_doc',
        source_id: 'src_adv_vendor',
        entity_type: 'Integration',
        entity_id: targetIntg.integration_id,
        field_name: 'API_documentation_url',
        claim_value: 'Public API documentation URL is unavailable',
        publication_status: 'Approved for publication',
      });

      const manifestAllLegit = {
        version: '1.0.0',
        clearances: [
          {
            entity_type: 'pricing_plan',
            entity_id: targetPlan.pricing_id,
            field_name: 'listed_price',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_legit_plan_price'],
            authorization_reference: 'AUTH-TEST-ALL-LEGIT-1',
          },
          {
            entity_type: 'pricing_plan',
            entity_id: targetPlan.pricing_id,
            field_name: 'currency',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_legit_plan_curr'],
            authorization_reference: 'AUTH-TEST-ALL-LEGIT-2',
          },
          {
            entity_type: 'pricing_plan',
            entity_id: targetPlan.pricing_id,
            field_name: 'minimum_seats',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_legit_plan_seats'],
            authorization_reference: 'AUTH-TEST-ALL-LEGIT-3',
          },
          {
            entity_type: 'pricing_plan',
            entity_id: targetPlan.pricing_id,
            field_name: 'usage_limits',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_legit_plan_limits'],
            authorization_reference: 'AUTH-TEST-ALL-LEGIT-4',
          },
          {
            entity_type: 'pricing_plan',
            entity_id: targetPlan.pricing_id,
            field_name: 'annual_commitment',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_legit_plan_commit'],
            authorization_reference: 'AUTH-TEST-ALL-LEGIT-5',
          },
          {
            entity_type: 'integration',
            entity_id: targetIntg.integration_id,
            field_name: 'target_product_name',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_legit_intg_prod'],
            authorization_reference: 'AUTH-TEST-ALL-LEGIT-6',
          },
          {
            entity_type: 'integration',
            entity_id: targetIntg.integration_id,
            field_name: 'trigger_model',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_legit_intg_trigger'],
            authorization_reference: 'AUTH-TEST-ALL-LEGIT-7',
          },
          {
            entity_type: 'integration',
            entity_id: targetIntg.integration_id,
            field_name: 'api_documentation_url',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_legit_intg_doc'],
            authorization_reference: 'AUTH-TEST-ALL-LEGIT-8',
          },
        ],
      };

      const res = validateGovernanceManifest(manifestAllLegit, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
      expect(res.valid).toBe(true);
      expect(res.errors).toHaveLength(0);
    });
  });

  describe('Expanded contradiction gap tests for usage_limits, target_product_name, trigger_model, and annual_commitment', () => {
    // 1. usage_limits
    it('usage_limits: verifies valid null, unrelated rejection, contradictory unlimited allowances, and non-null states', () => {
      // 1. Valid null-state claim
      expect(validateFieldSpecificNullClaim('usage_limits', 'Usage limits are undocumented; no usage tiers published.').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('usage_limits', 'Usage limits are unspecified in vendor pricing tables.').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('usage_limits', 'No documented usage limits.').valid).toBe(true);

      // 2. Unrelated null-state explanation
      expect(validateFieldSpecificNullClaim('usage_limits', 'No minimum seats required for this subscription plan.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('usage_limits', 'Currency is unspecified.').valid).toBe(false);

      // 3. Contradictory concrete value using different grammatical constructions (unlimited allowances)
      expect(validateFieldSpecificNullClaim('usage_limits', 'Usage limits are undocumented; unlimited API calls.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('usage_limits', 'Usage limits unspecified; unlimited contacts.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('usage_limits', 'No documented usage limits; unlimited emails.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('usage_limits', 'Usage limits are undocumented; unlimited credits.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('usage_limits', 'No documented usage limits; quota is unlimited.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('usage_limits', 'Usage limits are undocumented; maximum 100,000 API calls per month.').valid).toBe(false);

      // 4. Legitimate non-null state that must not be confused with unknown state
      expect(validateFieldSpecificNullClaim('usage_limits', 'Tier includes unlimited API calls and 50,000 contacts.').valid).toBe(false);
    });

    // 2. target_product_name
    it('target_product_name: verifies valid null, unrelated rejection, contradictory destinations via ordinary integration language, and non-null states', () => {
      // 1. Valid null-state claim (preserving standalone and direct-system integrations)
      expect(validateFieldSpecificNullClaim('target_product_name', 'No separate target product; direct system integration.').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('target_product_name', 'Direct database integration; no separate target application.').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('target_product_name', 'Standalone integration; does not connect to an external target product.').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('target_product_name', 'Direct system integration without separate product.').valid).toBe(true);

      // 2. Unrelated null-state explanation
      expect(validateFieldSpecificNullClaim('target_product_name', 'Free trial is not available.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('target_product_name', 'Pricing is custom quote only.').valid).toBe(false);

      // 3. Contradictory concrete destinations via ordinary integration language
      expect(validateFieldSpecificNullClaim('target_product_name', 'No separate target product. Integration connects to Salesforce.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('target_product_name', 'No separate target product; syncs with HubSpot CRM.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('target_product_name', 'Target product name is unspecified, but the integration connects to Microsoft Dynamics.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('target_product_name', 'No separate target product; exports to Google Sheets.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('target_product_name', 'Target product name is unspecified; integration connects with Stripe.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('target_product_name', 'No separate target product; sends data to Snowflake.').valid).toBe(false);

      // 4. Legitimate non-null state that must not be confused with unknown state
      expect(validateFieldSpecificNullClaim('target_product_name', 'Integration connects to Salesforce CRM for contact synchronization.').valid).toBe(false);
    });

    // 3. trigger_model
    it('trigger_model: verifies valid null, unrelated rejection, contradictory active triggers across grammatical constructions, and non-null states', () => {
      // 1. Valid null-state claim
      expect(validateFieldSpecificNullClaim('trigger_model', 'Trigger model is undocumented; execution mechanisms not published by vendor.').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('trigger_model', 'Trigger mechanism unspecified; vendor does not publish automation triggers.').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('trigger_model', 'No documented trigger model.').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('trigger_model', 'Trigger model is not applicable; batch export only.').valid).toBe(true);

      // 2. Unrelated null-state explanation
      expect(validateFieldSpecificNullClaim('trigger_model', 'Pricing is custom quote only.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('trigger_model', 'No minimum seats required.').valid).toBe(false);

      // 3. Contradictory active trigger mechanisms across different grammatical constructions
      expect(validateFieldSpecificNullClaim('trigger_model', 'Trigger model is undocumented; supports polling.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('trigger_model', 'Trigger model unknown; the platform supports webhooks.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('trigger_model', 'No documented trigger model; scheduled workflows are available.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('trigger_model', 'Trigger mechanism unspecified; event-driven execution is supported.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('trigger_model', 'Trigger model is undocumented; uses webhooks.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('trigger_model', 'No documented trigger model; runs on a schedule.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('trigger_model', 'Trigger mechanism unspecified; manual triggers are available.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('trigger_model', 'Trigger model unknown; real-time execution is supported.').valid).toBe(false);

      // 4. Legitimate non-null state that must not be confused with unknown state
      expect(validateFieldSpecificNullClaim('trigger_model', 'Webhook triggers are supported for real-time lead updates.').valid).toBe(false);
    });

    // 4. annual_commitment
    it('annual_commitment: verifies valid null distinguishing payment frequency, unrelated rejection, contradictory mandatory commitments, and non-null states', () => {
      // 1. Valid null-state claim (distinguishing voluntary payment frequency from mandatory contractual commitment)
      expect(validateFieldSpecificNullClaim('annual_commitment', 'Annual commitment unknown; voluntary annual billing available at discount.').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('annual_commitment', 'Annual commitment is unspecified; monthly and annual billing offered.').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('annual_commitment', 'Annual commitment is unspecified; commitment terms not published.').valid).toBe(true);
      expect(validateFieldSpecificNullClaim('annual_commitment', 'No documented annual commitment; billed monthly or annually.').valid).toBe(true);

      // 2. Unrelated null-state explanation
      expect(validateFieldSpecificNullClaim('annual_commitment', 'No separate target product.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('annual_commitment', 'Currency is unspecified.').valid).toBe(false);

      // 3. Contradictory mandatory commitments and minimum terms across grammatical constructions
      expect(validateFieldSpecificNullClaim('annual_commitment', 'Annual commitment unknown; minimum term is 12 months.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('annual_commitment', 'Annual commitment unspecified; minimum 1 year applies.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('annual_commitment', 'Commitment terms unknown; mandatory annual billing applies.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('annual_commitment', 'Annual commitment unknown; 12-month minimum term required.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('annual_commitment', 'Annual commitment is unspecified, but mandatory annual contract required.').valid).toBe(false);
      expect(validateFieldSpecificNullClaim('annual_commitment', 'Annual commitment unknown; requires annual billing.').valid).toBe(false);

      // 4. Legitimate non-null state that must not be confused with unknown state
      expect(validateFieldSpecificNullClaim('annual_commitment', 'Mandatory 12-month contract applies for enterprise tier.').valid).toBe(false);
    });

    // 5. validateGovernanceManifest integration tests for the four contradiction gaps
    it('validateGovernanceManifest: rejects contradictory usage_limits (unlimited allowances) and accepts legitimate non-null state', () => {
      const mockAllowedRegister = new Map(register);
      mockAllowedRegister.set('adversarial-vendor.com', {
        rowNumber: 998,
        hostname: 'adversarial-vendor.com',
        owner: 'Adversarial Vendor Inc.',
        category: 'Official Vendor',
        manualResearch: 'Allowed',
        publicApi: 'Allowed',
        autoMonitoring: 'Allowed',
        autoExtraction: 'Allowed',
        factStorage: 'Allowed',
        dimension6: 'Allowed',
        commercialRepublication: 'Allowed',
        finalDecision: 'approved_for_publication',
        isSubdomain: false,
      });

      const modifiedCorpus = {
        ...corpus,
        pricingPlans: corpus.pricingPlans.map((p) => ({ ...p })),
        pricingById: new Map(corpus.pricingById),
        sourceById: new Map(corpus.sourceById),
        evidenceById: new Map(corpus.evidenceById),
      };

      modifiedCorpus.sourceById.set('src_adv_vendor', {
        source_id: 'src_adv_vendor',
        hostname: 'adversarial-vendor.com',
        exact_source_url: 'https://adversarial-vendor.com/pricing',
        category: 'Official Vendor',
      });

      const targetPlan = { ...modifiedCorpus.pricingPlans[0]! };
      targetPlan.pricing_id = 'plan_adv_limits_gap';
      targetPlan.usage_limits = null;
      modifiedCorpus.pricingById.set(targetPlan.pricing_id, targetPlan);

      // Test contradictory unlimited claims on null targetPlan.usage_limits
      const contradictoryClaims = [
        'Usage limits are undocumented; unlimited API calls.',
        'Usage limits unspecified; unlimited contacts.',
        'No documented usage limits; unlimited emails.',
      ];

      for (let i = 0; i < contradictoryClaims.length; i++) {
        const evId = `ev_adv_unlimited_${i}`;
        modifiedCorpus.evidenceById.set(evId, {
          evidence_id: evId,
          source_id: 'src_adv_vendor',
          entity_type: 'Pricing',
          entity_id: targetPlan.pricing_id,
          field_name: 'usage_limits',
          claim_value: contradictoryClaims[i]!,
          publication_status: 'Approved for publication',
        });

        const manifest = {
          version: '1.0.0',
          clearances: [
            {
              entity_type: 'pricing_plan',
              entity_id: targetPlan.pricing_id,
              field_name: 'usage_limits',
              publication_decision: 'approved_for_publication',
              evidence_references: [evId],
              authorization_reference: `AUTH-TEST-UNLIMITED-${i}`,
            },
          ],
        };

        const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
        expect(res.valid).toBe(false);
        expect(res.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'usage_limits'"))).toBe(true);
      }

      // Test legitimate non-null state: plan has non-null usage_limits
      targetPlan.usage_limits = 'Unlimited API calls';
      modifiedCorpus.evidenceById.set('ev_legit_non_null_limits', {
        evidence_id: 'ev_legit_non_null_limits',
        source_id: 'src_adv_vendor',
        entity_type: 'Pricing',
        entity_id: targetPlan.pricing_id,
        field_name: 'usage_limits',
        claim_value: 'Unlimited API calls',
        publication_status: 'Approved for publication',
      });

      const manifestLegitNonNull = {
        version: '1.0.0',
        clearances: [
          {
            entity_type: 'pricing_plan',
            entity_id: targetPlan.pricing_id,
            field_name: 'usage_limits',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_legit_non_null_limits'],
            authorization_reference: 'AUTH-TEST-NON-NULL-LIMITS',
          },
        ],
      };

      const resNonNull = validateGovernanceManifest(manifestLegitNonNull, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
      expect(resNonNull.valid).toBe(true);
      expect(resNonNull.errors).toHaveLength(0);
    });

    it('validateGovernanceManifest: rejects contradictory target_product_name (ordinary integration language) and accepts legitimate non-null state', () => {
      const mockAllowedRegister = new Map(register);
      mockAllowedRegister.set('adversarial-vendor.com', {
        rowNumber: 998,
        hostname: 'adversarial-vendor.com',
        owner: 'Adversarial Vendor Inc.',
        category: 'Official Vendor',
        manualResearch: 'Allowed',
        publicApi: 'Allowed',
        autoMonitoring: 'Allowed',
        autoExtraction: 'Allowed',
        factStorage: 'Allowed',
        dimension6: 'Allowed',
        commercialRepublication: 'Allowed',
        finalDecision: 'approved_for_publication',
        isSubdomain: false,
      });

      const modifiedCorpus = {
        ...corpus,
        integrations: corpus.integrations.map((i) => ({ ...i })),
        integrationById: new Map(corpus.integrationById),
        sourceById: new Map(corpus.sourceById),
        evidenceById: new Map(corpus.evidenceById),
      };

      modifiedCorpus.sourceById.set('src_adv_vendor', {
        source_id: 'src_adv_vendor',
        hostname: 'adversarial-vendor.com',
        exact_source_url: 'https://adversarial-vendor.com/integrations',
        category: 'Official Vendor',
      });

      const targetIntg = { ...modifiedCorpus.integrations[0]! };
      targetIntg.integration_id = 'intg_adv_prod_gap';
      targetIntg.target_product_name = null;
      modifiedCorpus.integrationById.set(targetIntg.integration_id, targetIntg);

      // Test contradictory destination claims using ordinary integration language on null target_product_name
      const contradictoryClaims = [
        'No separate target product. Integration connects to Salesforce.',
        'No separate target product; syncs with HubSpot CRM.',
        'Target product name is unspecified, but the integration connects to Microsoft Dynamics.',
      ];

      for (let i = 0; i < contradictoryClaims.length; i++) {
        const evId = `ev_adv_dest_${i}`;
        modifiedCorpus.evidenceById.set(evId, {
          evidence_id: evId,
          source_id: 'src_adv_vendor',
          entity_type: 'Integration',
          entity_id: targetIntg.integration_id,
          field_name: 'target_product_name',
          claim_value: contradictoryClaims[i]!,
          publication_status: 'Approved for publication',
        });

        const manifest = {
          version: '1.0.0',
          clearances: [
            {
              entity_type: 'integration',
              entity_id: targetIntg.integration_id,
              field_name: 'target_product_name',
              publication_decision: 'approved_for_publication',
              evidence_references: [evId],
              authorization_reference: `AUTH-TEST-DEST-${i}`,
            },
          ],
        };

        const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
        expect(res.valid).toBe(false);
        expect(res.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'target_product_name'"))).toBe(true);
      }

      // Test legitimate non-null state: integration identifies target product
      targetIntg.target_product_name = 'Salesforce';
      modifiedCorpus.evidenceById.set('ev_legit_non_null_prod', {
        evidence_id: 'ev_legit_non_null_prod',
        source_id: 'src_adv_vendor',
        entity_type: 'Integration',
        entity_id: targetIntg.integration_id,
        field_name: 'target_product_name',
        claim_value: 'Salesforce',
        publication_status: 'Approved for publication',
      });

      const manifestLegitNonNull = {
        version: '1.0.0',
        clearances: [
          {
            entity_type: 'integration',
            entity_id: targetIntg.integration_id,
            field_name: 'target_product_name',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_legit_non_null_prod'],
            authorization_reference: 'AUTH-TEST-NON-NULL-PROD',
          },
        ],
      };

      const resNonNull = validateGovernanceManifest(manifestLegitNonNull, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
      expect(resNonNull.valid).toBe(true);
      expect(resNonNull.errors).toHaveLength(0);
    });

    it('validateGovernanceManifest: rejects contradictory trigger_model (polling, webhooks, scheduled, event-driven) and accepts legitimate non-null state', () => {
      const mockAllowedRegister = new Map(register);
      mockAllowedRegister.set('adversarial-vendor.com', {
        rowNumber: 998,
        hostname: 'adversarial-vendor.com',
        owner: 'Adversarial Vendor Inc.',
        category: 'Official Vendor',
        manualResearch: 'Allowed',
        publicApi: 'Allowed',
        autoMonitoring: 'Allowed',
        autoExtraction: 'Allowed',
        factStorage: 'Allowed',
        dimension6: 'Allowed',
        commercialRepublication: 'Allowed',
        finalDecision: 'approved_for_publication',
        isSubdomain: false,
      });

      const modifiedCorpus = {
        ...corpus,
        integrations: corpus.integrations.map((i) => ({ ...i })),
        integrationById: new Map(corpus.integrationById),
        sourceById: new Map(corpus.sourceById),
        evidenceById: new Map(corpus.evidenceById),
      };

      modifiedCorpus.sourceById.set('src_adv_vendor', {
        source_id: 'src_adv_vendor',
        hostname: 'adversarial-vendor.com',
        exact_source_url: 'https://adversarial-vendor.com/integrations',
        category: 'Official Vendor',
      });

      const targetIntg = { ...modifiedCorpus.integrations[0]! };
      targetIntg.integration_id = 'intg_adv_trig_gap';
      targetIntg.trigger_model = null;
      modifiedCorpus.integrationById.set(targetIntg.integration_id, targetIntg);

      // Test contradictory trigger claims across grammatical constructions on null trigger_model
      const contradictoryClaims = [
        'Trigger model is undocumented; supports polling.',
        'Trigger model unknown; the platform supports webhooks.',
        'No documented trigger model; scheduled workflows are available.',
        'Trigger mechanism unspecified; event-driven execution is supported.',
      ];

      for (let i = 0; i < contradictoryClaims.length; i++) {
        const evId = `ev_adv_trig_${i}`;
        modifiedCorpus.evidenceById.set(evId, {
          evidence_id: evId,
          source_id: 'src_adv_vendor',
          entity_type: 'Integration',
          entity_id: targetIntg.integration_id,
          field_name: 'trigger_model',
          claim_value: contradictoryClaims[i]!,
          publication_status: 'Approved for publication',
        });

        const manifest = {
          version: '1.0.0',
          clearances: [
            {
              entity_type: 'integration',
              entity_id: targetIntg.integration_id,
              field_name: 'trigger_model',
              publication_decision: 'approved_for_publication',
              evidence_references: [evId],
              authorization_reference: `AUTH-TEST-TRIG-${i}`,
            },
          ],
        };

        const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
        expect(res.valid).toBe(false);
        expect(res.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'trigger_model'"))).toBe(true);
      }

      // Test legitimate non-null state: integration identifies trigger model
      targetIntg.trigger_model = 'Webhook';
      modifiedCorpus.evidenceById.set('ev_legit_non_null_trig', {
        evidence_id: 'ev_legit_non_null_trig',
        source_id: 'src_adv_vendor',
        entity_type: 'Integration',
        entity_id: targetIntg.integration_id,
        field_name: 'trigger_model',
        claim_value: 'Webhook',
        publication_status: 'Approved for publication',
      });

      const manifestLegitNonNull = {
        version: '1.0.0',
        clearances: [
          {
            entity_type: 'integration',
            entity_id: targetIntg.integration_id,
            field_name: 'trigger_model',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_legit_non_null_trig'],
            authorization_reference: 'AUTH-TEST-NON-NULL-TRIG',
          },
        ],
      };

      const resNonNull = validateGovernanceManifest(manifestLegitNonNull, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
      expect(resNonNull.valid).toBe(true);
      expect(resNonNull.errors).toHaveLength(0);
    });

    it('validateGovernanceManifest: rejects contradictory annual_commitment (minimum terms / mandatory billing) and accepts legitimate non-null state', () => {
      const mockAllowedRegister = new Map(register);
      mockAllowedRegister.set('adversarial-vendor.com', {
        rowNumber: 998,
        hostname: 'adversarial-vendor.com',
        owner: 'Adversarial Vendor Inc.',
        category: 'Official Vendor',
        manualResearch: 'Allowed',
        publicApi: 'Allowed',
        autoMonitoring: 'Allowed',
        autoExtraction: 'Allowed',
        factStorage: 'Allowed',
        dimension6: 'Allowed',
        commercialRepublication: 'Allowed',
        finalDecision: 'approved_for_publication',
        isSubdomain: false,
      });

      const modifiedCorpus = {
        ...corpus,
        pricingPlans: corpus.pricingPlans.map((p) => ({ ...p })),
        pricingById: new Map(corpus.pricingById),
        sourceById: new Map(corpus.sourceById),
        evidenceById: new Map(corpus.evidenceById),
      };

      modifiedCorpus.sourceById.set('src_adv_vendor', {
        source_id: 'src_adv_vendor',
        hostname: 'adversarial-vendor.com',
        exact_source_url: 'https://adversarial-vendor.com/pricing',
        category: 'Official Vendor',
      });

      const targetPlan = { ...modifiedCorpus.pricingPlans[0]! };
      targetPlan.pricing_id = 'plan_adv_commit_gap';
      targetPlan.annual_commitment = null;
      modifiedCorpus.pricingById.set(targetPlan.pricing_id, targetPlan);

      // Test contradictory commitment claims on null annual_commitment
      const contradictoryClaims = [
        'Annual commitment unknown; minimum term is 12 months.',
        'Annual commitment unspecified; minimum 1 year applies.',
        'Commitment terms unknown; mandatory annual billing applies.',
      ];

      for (let i = 0; i < contradictoryClaims.length; i++) {
        const evId = `ev_adv_commit_${i}`;
        modifiedCorpus.evidenceById.set(evId, {
          evidence_id: evId,
          source_id: 'src_adv_vendor',
          entity_type: 'Pricing',
          entity_id: targetPlan.pricing_id,
          field_name: 'annual_commitment',
          claim_value: contradictoryClaims[i]!,
          publication_status: 'Approved for publication',
        });

        const manifest = {
          version: '1.0.0',
          clearances: [
            {
              entity_type: 'pricing_plan',
              entity_id: targetPlan.pricing_id,
              field_name: 'annual_commitment',
              publication_decision: 'approved_for_publication',
              evidence_references: [evId],
              authorization_reference: `AUTH-TEST-COMMIT-${i}`,
            },
          ],
        };

        const res = validateGovernanceManifest(manifest, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
        expect(res.valid).toBe(false);
        expect(res.errors.some((e) => e.includes("does not confirm null/unspecified state for field 'annual_commitment'"))).toBe(true);
      }

      // Test voluntary payment frequency accepted for null commitment
      modifiedCorpus.evidenceById.set('ev_legit_payment_freq', {
        evidence_id: 'ev_legit_payment_freq',
        source_id: 'src_adv_vendor',
        entity_type: 'Pricing',
        entity_id: targetPlan.pricing_id,
        field_name: 'annual_commitment',
        claim_value: 'Annual commitment unknown; voluntary annual billing available at discount.',
        publication_status: 'Approved for publication',
      });

      const manifestPaymentFreq = {
        version: '1.0.0',
        clearances: [
          {
            entity_type: 'pricing_plan',
            entity_id: targetPlan.pricing_id,
            field_name: 'annual_commitment',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_legit_payment_freq'],
            authorization_reference: 'AUTH-TEST-VOLUNTARY-FREQ',
          },
        ],
      };

      const resFreq = validateGovernanceManifest(manifestPaymentFreq, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
      expect(resFreq.valid).toBe(true);
      expect(resFreq.errors).toHaveLength(0);

      // Test legitimate non-null state: plan has mandatory contract
      targetPlan.annual_commitment = '12 months';
      modifiedCorpus.evidenceById.set('ev_legit_non_null_commit', {
        evidence_id: 'ev_legit_non_null_commit',
        source_id: 'src_adv_vendor',
        entity_type: 'Pricing',
        entity_id: targetPlan.pricing_id,
        field_name: 'annual_commitment',
        claim_value: '12 months',
        publication_status: 'Approved for publication',
      });

      const manifestLegitNonNull = {
        version: '1.0.0',
        clearances: [
          {
            entity_type: 'pricing_plan',
            entity_id: targetPlan.pricing_id,
            field_name: 'annual_commitment',
            publication_decision: 'approved_for_publication',
            evidence_references: ['ev_legit_non_null_commit'],
            authorization_reference: 'AUTH-TEST-NON-NULL-COMMIT',
          },
        ],
      };

      const resNonNull = validateGovernanceManifest(manifestLegitNonNull, { corpus: modifiedCorpus, sourceRegister: mockAllowedRegister });
      expect(resNonNull.valid).toBe(true);
      expect(resNonNull.errors).toHaveLength(0);
    });
  });
});
