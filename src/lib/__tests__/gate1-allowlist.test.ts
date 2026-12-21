import { describe, it, expect } from 'vitest';
import { buildCatalogueDataset, RESTRICTED_INTERNAL_KEYS } from '@/lib/sanitizer/build_catalogue';
import { CatalogueGovernanceManifest } from '@/types/governance';
import { NormalizedVendor, NormalizedProduct, NormalizedResearchCorpus } from '@/lib/normalization/research_normalizer';
import { SourceRegisterEntry } from '@/lib/governance/source_register';

describe('Security Acceptance Gate 1: Explicit Allowlist Tests', () => {
  it('publishes affirmatively cleared fields while dropping all undeclared hostile properties and internal keys', () => {
    // 1. Construct hostile mock vendor with unapproved and hostile injected fields
    const hostileVendor: Record<string, unknown> = {
      vendor_id: 'ven_test',
      vendor_name: 'Test Vendor',
      slug: 'test-vendor',
      website_url: 'https://allowed-vendor.com',
      hq_country: 'US',
      associated_legal_entities: [],
      // Prohibited / hostile / internal fields:
      company_type: 'Private',
      _hostile_injected_admin_token: 'SECRET_TOKEN_123',
      raw_database_id: 'db_secret_999',
      internal_notes: 'Private researcher commentary',
      candidate_id: 'cand_test_001',
    };

    // 2. Construct hostile mock product with unapproved and hostile injected fields
    const hostileProduct: Record<string, unknown> = {
      product_id: 'prod_test',
      vendor_id: 'ven_test',
      product_name: 'Test Product',
      slug: 'test-product',
      primary_category: 'CRM and Revenue Operations',
      product_description: 'A test product for hostile allowlist testing.',
      primary_use_cases: ['Lead Management'],
      target_customer_segments: ['SMB'],
      deployment_type: 'Cloud',
      api_available: true,
      free_plan_available: false,
      free_trial_available: true,
      // Prohibited / hostile / internal fields:
      _hostile_bypass_flag: true,
      candidate_id: 'cand_test_001',
      evidence_excerpt: 'Raw stolen excerpt',
      notes: 'Internal confidential note',
      source_section: 'Private Section 4.1',
      pricing_source: 'https://allowed-vendor.com/pricing',
    };

    // 3. Construct Source Register with an explicit Dimension 6 Allowed source
    const mockRegister = new Map<string, SourceRegisterEntry>([
      [
        'allowed-vendor.com',
        {
          rowNumber: 1,
          hostname: 'allowed-vendor.com',
          owner: 'Allowed Vendor Inc',
          category: 'Official Vendor',
          manualResearch: 'Allowed',
          publicApi: 'Allowed',
          autoMonitoring: 'Allowed',
          autoExtraction: 'Allowed',
          factStorage: 'Allowed',
          commercialRepublication: 'Allowed',
          finalDecision: 'approved_for_publication',
          isSubdomain: false,
        },
      ],
    ]);

    // 4. Construct Fact Evidence
    const factEvidence = [
      {
        evidence_id: 'ev_prod_name',
        source_id: 'src_test',
        entity_type: 'Product',
        entity_id: 'prod_test',
        field_name: 'product_name',
        claim_value: 'Test Product',
        publication_status: 'Approved for publication',
      },
      {
        evidence_id: 'ev_prod_cat',
        source_id: 'src_test',
        entity_type: 'Product',
        entity_id: 'prod_test',
        field_name: 'primary_category',
        claim_value: 'CRM and Revenue Operations',
        publication_status: 'Approved for publication',
      },
      {
        evidence_id: 'ev_prod_desc',
        source_id: 'src_test',
        entity_type: 'Product',
        entity_id: 'prod_test',
        field_name: 'product_description',
        claim_value: 'A test product for hostile allowlist testing.',
        publication_status: 'Approved for publication',
      },
      {
        evidence_id: 'ev_ven_name',
        source_id: 'src_test',
        entity_type: 'Vendor',
        entity_id: 'ven_test',
        field_name: 'vendor_name',
        claim_value: 'Test Vendor',
        publication_status: 'Approved for publication',
      },
    ];

    const evidenceSources = [
      {
        source_id: 'src_test',
        hostname: 'allowed-vendor.com',
        exact_source_url: 'https://allowed-vendor.com/product',
        category: 'Official Vendor',
      },
    ];

    const hostileCorpus: NormalizedResearchCorpus = {
      vendors: [hostileVendor as unknown as NormalizedVendor],
      products: [hostileProduct as unknown as NormalizedProduct],
      pricingPlans: [],
      integrations: [],
      indiaSuitability: [],
      evidenceSources,
      factEvidence,
      vendorById: new Map([['ven_test', hostileVendor as unknown as NormalizedVendor]]),
      productById: new Map([['prod_test', hostileProduct as unknown as NormalizedProduct]]),
      productBySlug: new Map([['test-product', hostileProduct as unknown as NormalizedProduct]]),
      pricingById: new Map(),
      integrationById: new Map(),
      indiaByProductId: new Map(),
      sourceById: new Map([['src_test', evidenceSources[0]!]]),
      sourceByExactUrl: new Map([['https://allowed-vendor.com/product', evidenceSources[0]!]]),
      evidenceById: new Map(factEvidence.map((e) => [e.evidence_id, e])),
    };

    // 5. Affirmative manifest approving ONLY mandatory fields
    const positiveManifest: CatalogueGovernanceManifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'vendor',
          entity_id: 'ven_test',
          field_name: 'name',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_ven_name'],
          authorization_reference: 'AUTH-TEST-VENDOR-NAME',
        },
        {
          entity_type: 'vendor',
          entity_id: 'ven_test',
          field_name: 'slug',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_ven_name'],
          authorization_reference: 'AUTH-TEST-VENDOR-SLUG',
        },
        {
          entity_type: 'product',
          entity_id: 'prod_test',
          field_name: 'name',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_prod_name'],
          authorization_reference: 'AUTH-TEST-PROD-NAME',
        },
        {
          entity_type: 'product',
          entity_id: 'prod_test',
          field_name: 'slug',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_prod_name'],
          authorization_reference: 'AUTH-TEST-PROD-SLUG',
        },
        {
          entity_type: 'product',
          entity_id: 'prod_test',
          field_name: 'category',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_prod_cat'],
          authorization_reference: 'AUTH-TEST-PROD-CAT',
        },
        {
          entity_type: 'product',
          entity_id: 'prod_test',
          field_name: 'description',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_prod_desc'],
          authorization_reference: 'AUTH-TEST-PROD-DESC',
        },
      ],
    };

    const res = buildCatalogueDataset({
      manifestContent: positiveManifest,
      customCorpus: hostileCorpus,
      customSourceRegister: mockRegister,
      skipFileWrite: true,
    });

    expect(res.success).toBe(true);
    expect(res.dataset.products).toHaveLength(1);
    expect(res.dataset.vendors).toHaveLength(1);

    const publishedProd = res.dataset.products[0]!;
    expect(publishedProd.name).toBe('Test Product');
    expect(publishedProd.slug).toBe('test-product');
    expect(publishedProd.category).toBe('CRM and Revenue Operations');
    expect(publishedProd.description).toBe('A test product for hostile allowlist testing.');

    // Assert that undeclared and hostile properties are strictly absent
    const prodRecord = publishedProd as unknown as Record<string, unknown>;
    expect(prodRecord['_hostile_bypass_flag']).toBeUndefined();
    expect(prodRecord['candidate_id']).toBeUndefined();
    expect(prodRecord['evidence_excerpt']).toBeUndefined();
    expect(prodRecord['notes']).toBeUndefined();
    expect(prodRecord['source_section']).toBeUndefined();
    expect(prodRecord['pricing_source']).toBeUndefined();
    expect(prodRecord['product_id']).toBeUndefined();
    expect(prodRecord['vendor_id']).toBeUndefined();

    const publishedVen = res.dataset.vendors[0]!;
    expect(publishedVen.name).toBe('Test Vendor');
    expect(publishedVen.slug).toBe('test-vendor');

    const venRecord = publishedVen as unknown as Record<string, unknown>;
    expect(venRecord['company_type']).toBeUndefined();
    expect(venRecord['_hostile_injected_admin_token']).toBeUndefined();
    expect(venRecord['raw_database_id']).toBeUndefined();
    expect(venRecord['internal_notes']).toBeUndefined();
    expect(venRecord['candidate_id']).toBeUndefined();
    expect(venRecord['vendor_id']).toBeUndefined();

    // Verify entire serialized dataset contains zero restricted keys or hostile tokens
    const datasetJson = JSON.stringify(res.dataset);
    expect(datasetJson).not.toContain('_hostile_injected_admin_token');
    expect(datasetJson).not.toContain('raw_database_id');
    expect(datasetJson).not.toContain('_hostile_bypass_flag');
    expect(datasetJson).not.toContain('company_type');
    for (const key of RESTRICTED_INTERNAL_KEYS) {
      expect(datasetJson).not.toContain(`"${key}"`);
    }
  });

  it('proves that an empty manifest produces a valid empty catalogue and production build leaks zero restricted keys', () => {
    const emptyRes = buildCatalogueDataset({
      manifestContent: { version: '2.0.0', clearances: [], product_publications: [] },
      skipFileWrite: true,
    });
    expect(emptyRes.success).toBe(true);
    expect(emptyRes.dataset.products).toHaveLength(0);
    expect(emptyRes.dataset.vendors).toHaveLength(0);
    expect(emptyRes.dataset.pricing_plans).toHaveLength(0);
    expect(emptyRes.dataset.integrations).toHaveLength(0);
    expect(emptyRes.dataset.india_suitability).toHaveLength(0);

    const prodRes = buildCatalogueDataset({ skipFileWrite: true });
    expect(prodRes.success).toBe(true);
    expect(prodRes.dataset.products).toHaveLength(19);
    expect(prodRes.dataset.vendors).toHaveLength(19);
    for (const key of RESTRICTED_INTERNAL_KEYS) {
      expect(JSON.stringify(prodRes.dataset)).not.toContain(`"${key}"`);
    }
  });

  it('only serializes integration verification_status when explicitly authorized by verification_metadata_authorized', () => {
    const mockRegister = new Map<string, SourceRegisterEntry>([
      [
        'allowed-vendor.com',
        {
          rowNumber: 1,
          hostname: 'allowed-vendor.com',
          owner: 'Allowed Vendor Inc',
          category: 'Official Vendor',
          manualResearch: 'Allowed',
          publicApi: 'Allowed',
          autoMonitoring: 'Allowed',
          autoExtraction: 'Allowed',
          factStorage: 'Allowed',
          commercialRepublication: 'Allowed',
          finalDecision: 'approved_for_publication',
          isSubdomain: false,
        },
      ],
    ]);

    const mockCorpus: NormalizedResearchCorpus = {
      vendors: [{ vendor_id: 'ven_1', vendor_name: 'V1', slug: 'v1', website_url: 'https://allowed-vendor.com', hq_country: 'US', associated_legal_entities: [] }],
      products: [{
        product_id: 'prod_1',
        vendor_id: 'ven_1',
        product_name: 'P1',
        slug: 'p1',
        primary_category: 'CRM and Revenue Operations',
        product_description: 'Desc',
        product_url: 'https://allowed-vendor.com/p1',
        primary_use_cases: [],
        target_customer_segments: [],
        deployment_type: 'Cloud',
        api_status: 'Documented Public API',
        api_available: true,
        trial_status: 'No Trial',
        free_trial_available: false,
        free_plan_available: false,
      }],
      pricingPlans: [],
      integrations: [{
        integration_id: 'intg_1',
        product_id: 'prod_1',
        target_name: 'Salesforce',
        target_product_name: 'CRM',
        integration_type: 'Native',
        data_flow_direction: 'Bi-directional',
        trigger_model: null,
        plan_dependency: 'None',
        api_documentation_url: null,
        verification_status: 'Verified',
        evidence_reference: 'ev_intg_1',
      }],
      indiaSuitability: [],
      evidenceSources: [{
        source_id: 'src_1',
        hostname: 'allowed-vendor.com',
        exact_source_url: 'https://allowed-vendor.com/docs',
        category: 'Official Vendor',
      }],
      factEvidence: [
        {
          evidence_id: 'ev_prod_name',
          source_id: 'src_1',
          entity_type: 'Product',
          entity_id: 'prod_1',
          field_name: 'product_name',
          claim_value: 'P1',
          publication_status: 'Approved for publication',
        },
        {
          evidence_id: 'ev_prod_cat',
          source_id: 'src_1',
          entity_type: 'Product',
          entity_id: 'prod_1',
          field_name: 'primary_category',
          claim_value: 'CRM and Revenue Operations',
          publication_status: 'Approved for publication',
        },
        {
          evidence_id: 'ev_prod_desc',
          source_id: 'src_1',
          entity_type: 'Product',
          entity_id: 'prod_1',
          field_name: 'product_description',
          claim_value: 'Desc',
          publication_status: 'Approved for publication',
        },
        {
          evidence_id: 'ev_ven_name',
          source_id: 'src_1',
          entity_type: 'Vendor',
          entity_id: 'ven_1',
          field_name: 'vendor_name',
          claim_value: 'V1',
          publication_status: 'Approved for publication',
        },
        {
          evidence_id: 'ev_intg_name',
          source_id: 'src_1',
          entity_type: 'Integration',
          entity_id: 'intg_1',
          field_name: 'target_product_or_service',
          claim_value: 'Salesforce',
          publication_status: 'Approved for publication',
        },
        {
          evidence_id: 'ev_intg_ver',
          source_id: 'src_1',
          entity_type: 'Integration',
          entity_id: 'intg_1',
          field_name: 'verification_status',
          claim_value: 'Verified',
          publication_status: 'Approved for publication',
        },
      ],
      vendorById: new Map([['ven_1', { vendor_id: 'ven_1', vendor_name: 'V1', slug: 'v1', website_url: 'https://allowed-vendor.com', hq_country: 'US', associated_legal_entities: [] }]]),
      productById: new Map([['prod_1', {
        product_id: 'prod_1',
        vendor_id: 'ven_1',
        product_name: 'P1',
        slug: 'p1',
        primary_category: 'CRM and Revenue Operations',
        product_description: 'Desc',
        product_url: 'https://allowed-vendor.com/p1',
        primary_use_cases: [],
        target_customer_segments: [],
        deployment_type: 'Cloud',
        api_status: 'Documented Public API',
        api_available: true,
        trial_status: 'No Trial',
        free_trial_available: false,
        free_plan_available: false,
      }]]),
      productBySlug: new Map([['p1', {
        product_id: 'prod_1',
        vendor_id: 'ven_1',
        product_name: 'P1',
        slug: 'p1',
        primary_category: 'CRM and Revenue Operations',
        product_description: 'Desc',
        product_url: 'https://allowed-vendor.com/p1',
        primary_use_cases: [],
        target_customer_segments: [],
        deployment_type: 'Cloud',
        api_status: 'Documented Public API',
        api_available: true,
        trial_status: 'No Trial',
        free_trial_available: false,
        free_plan_available: false,
      }]]),
      pricingById: new Map(),
      integrationById: new Map([['intg_1', {
        integration_id: 'intg_1',
        product_id: 'prod_1',
        target_name: 'Salesforce',
        target_product_name: 'CRM',
        integration_type: 'Native',
        data_flow_direction: 'Bi-directional',
        trigger_model: null,
        plan_dependency: 'None',
        api_documentation_url: null,
        verification_status: 'Verified',
        evidence_reference: 'ev_intg_1',
      }]]),
      indiaByProductId: new Map(),
      sourceById: new Map([['src_1', {
        source_id: 'src_1',
        hostname: 'allowed-vendor.com',
        exact_source_url: 'https://allowed-vendor.com/docs',
        category: 'Official Vendor',
      }]]),
      sourceByExactUrl: new Map([['https://allowed-vendor.com/docs', {
        source_id: 'src_1',
        hostname: 'allowed-vendor.com',
        exact_source_url: 'https://allowed-vendor.com/docs',
        category: 'Official Vendor',
      }]]),
      evidenceById: new Map([
        ['ev_prod_name', { evidence_id: 'ev_prod_name', source_id: 'src_1', entity_type: 'Product', entity_id: 'prod_1', field_name: 'product_name', claim_value: 'P1', publication_status: 'Approved for publication' }],
        ['ev_prod_cat', { evidence_id: 'ev_prod_cat', source_id: 'src_1', entity_type: 'Product', entity_id: 'prod_1', field_name: 'primary_category', claim_value: 'CRM and Revenue Operations', publication_status: 'Approved for publication' }],
        ['ev_prod_desc', { evidence_id: 'ev_prod_desc', source_id: 'src_1', entity_type: 'Product', entity_id: 'prod_1', field_name: 'product_description', claim_value: 'Desc', publication_status: 'Approved for publication' }],
        ['ev_ven_name', { evidence_id: 'ev_ven_name', source_id: 'src_1', entity_type: 'Vendor', entity_id: 'ven_1', field_name: 'vendor_name', claim_value: 'V1', publication_status: 'Approved for publication' }],
        ['ev_intg_name', { evidence_id: 'ev_intg_name', source_id: 'src_1', entity_type: 'Integration', entity_id: 'intg_1', field_name: 'target_product_or_service', claim_value: 'Salesforce', publication_status: 'Approved for publication' }],
        ['ev_intg_ver', { evidence_id: 'ev_intg_ver', source_id: 'src_1', entity_type: 'Integration', entity_id: 'intg_1', field_name: 'verification_status', claim_value: 'Verified', publication_status: 'Approved for publication' }],
      ]),
    };

    // Case 1: Clearance WITHOUT verification_status clearance
    const manifestWithoutVer = {
      version: '1.0.0',
      clearances: [
        { entity_type: 'vendor' as const, entity_id: 'ven_1', field_name: 'name', publication_decision: 'approved_for_publication' as const, evidence_references: ['ev_ven_name'], authorization_reference: 'A1' },
        { entity_type: 'vendor' as const, entity_id: 'ven_1', field_name: 'slug', publication_decision: 'approved_for_publication' as const, evidence_references: ['ev_ven_name'], authorization_reference: 'A2' },
        { entity_type: 'product' as const, entity_id: 'prod_1', field_name: 'name', publication_decision: 'approved_for_publication' as const, evidence_references: ['ev_prod_name'], authorization_reference: 'A3' },
        { entity_type: 'product' as const, entity_id: 'prod_1', field_name: 'slug', publication_decision: 'approved_for_publication' as const, evidence_references: ['ev_prod_name'], authorization_reference: 'A4' },
        { entity_type: 'product' as const, entity_id: 'prod_1', field_name: 'category', publication_decision: 'approved_for_publication' as const, evidence_references: ['ev_prod_cat'], authorization_reference: 'A5' },
        { entity_type: 'product' as const, entity_id: 'prod_1', field_name: 'description', publication_decision: 'approved_for_publication' as const, evidence_references: ['ev_prod_desc'], authorization_reference: 'A6' },
        { entity_type: 'integration' as const, entity_id: 'intg_1', field_name: 'target_name', publication_decision: 'approved_for_publication' as const, evidence_references: ['ev_intg_name'], authorization_reference: 'A7' },
      ],
    };

    const res1 = buildCatalogueDataset({
      manifestContent: manifestWithoutVer,
      customCorpus: mockCorpus,
      customSourceRegister: mockRegister,
      skipFileWrite: true,
    });
    expect(res1.success).toBe(true);
    expect(res1.dataset.integrations).toHaveLength(1);
    expect(res1.dataset.integrations[0]!.verification_status).toBeUndefined();

    // Case 2: Clearance WITH verification_status clearance and verification_metadata_authorized: true
    const manifestWithVer = {
      version: '1.0.0',
      clearances: [
        ...manifestWithoutVer.clearances,
        {
          entity_type: 'integration' as const,
          entity_id: 'intg_1',
          field_name: 'verification_status',
          publication_decision: 'approved_for_publication' as const,
          evidence_references: ['ev_intg_ver'],
          authorization_reference: 'A8',
          verification_metadata_authorized: true,
        },
      ],
    };

    const res2 = buildCatalogueDataset({
      manifestContent: manifestWithVer,
      customCorpus: mockCorpus,
      customSourceRegister: mockRegister,
      skipFileWrite: true,
    });
    expect(res2.success).toBe(true);
    expect(res2.dataset.integrations).toHaveLength(1);
    expect(res2.dataset.integrations[0]!.verification_status).toBe('Verified');
  });
});
