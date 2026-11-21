import { describe, it, expect } from 'vitest';
import { validateGovernanceManifest } from '@/lib/governance/manifest';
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
});
