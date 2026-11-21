import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {
  getPublishedProducts,
  getPublishedVendors,
  getPublishedPricingPlans,
  getPublishedIntegrations,
  getPublishedIndiaSuitability,
} from '@/lib/data/catalogue';
import { buildCatalogueDataset, RESTRICTED_INTERNAL_KEYS } from '@/lib/sanitizer/build_catalogue';
import { CatalogueGovernanceManifest } from '@/types/governance';
import { NormalizedVendor, NormalizedProduct, NormalizedResearchCorpus } from '@/lib/normalization/research_normalizer';
import { SourceRegisterEntry } from '@/lib/governance/source_register';

describe('Security Acceptance Gate 5: Leakage Prevention Tests', () => {
  const catalogueDir = path.resolve(process.cwd(), 'src/data/catalogue');
  let tempOutputDir: string;

  beforeEach(() => {
    tempOutputDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gate5-leakage-test-'));
  });

  afterEach(() => {
    if (fs.existsSync(tempOutputDir)) {
      fs.rmSync(tempOutputDir, { recursive: true, force: true });
    }
  });

  it('verifies that all production catalogue JSON files on disk contain zero restricted keys', () => {
    expect(fs.existsSync(catalogueDir)).toBe(true);

    const files = fs.readdirSync(catalogueDir).filter((f) => f.endsWith('.json'));
    expect(files.length).toBeGreaterThanOrEqual(5);

    for (const file of files) {
      const content = fs.readFileSync(path.join(catalogueDir, file), 'utf-8');
      for (const restrictedKey of RESTRICTED_INTERNAL_KEYS) {
        expect(content, `File ${file} must not contain restricted key "${restrictedKey}"`).not.toContain(
          `"${restrictedKey}"`
        );
      }
    }
  });

  it('verifies that a non-empty public catalogue generated through legitimate authorization contains zero restricted keys', () => {
    // Construct valid positive path synthetic fixture
    const syntheticVendor: Record<string, unknown> = {
      vendor_id: 'ven_synth',
      vendor_name: 'Synthetic Vendor',
      slug: 'synthetic-vendor',
      website_url: 'https://allowed-source.org',
      hq_country: 'US',
      associated_legal_entities: [],
      candidate_id: 'cand_synth_001',
      notes: 'internal vendor note',
      company_type: 'Private',
    };

    const syntheticProduct: Record<string, unknown> = {
      product_id: 'prod_synth',
      vendor_id: 'ven_synth',
      product_name: 'Synthetic Product',
      slug: 'synthetic-product',
      primary_category: 'CRM and Revenue Operations',
      product_description: 'A legitimately authorized synthetic product.',
      primary_use_cases: ['Testing'],
      target_customer_segments: ['SMB'],
      deployment_type: 'Cloud',
      api_available: true,
      free_plan_available: false,
      free_trial_available: true,
      candidate_id: 'cand_synth_001',
      evidence_excerpt: 'internal excerpt',
      notes: 'internal product note',
      source_section: 'Section 4',
      pricing_source: 'https://allowed-source.org/pricing',
    };

    const mockRegister = new Map<string, SourceRegisterEntry>([
      [
        'allowed-source.org',
        {
          rowNumber: 1,
          hostname: 'allowed-source.org',
          owner: 'Allowed Source Org',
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

    const factEvidence = [
      {
        evidence_id: 'ev_p_name',
        source_id: 'src_synth',
        entity_type: 'Product',
        entity_id: 'prod_synth',
        field_name: 'product_name',
        claim_value: 'Synthetic Product',
        publication_status: 'Approved for publication',
      },
      {
        evidence_id: 'ev_p_cat',
        source_id: 'src_synth',
        entity_type: 'Product',
        entity_id: 'prod_synth',
        field_name: 'primary_category',
        claim_value: 'CRM and Revenue Operations',
        publication_status: 'Approved for publication',
      },
      {
        evidence_id: 'ev_p_desc',
        source_id: 'src_synth',
        entity_type: 'Product',
        entity_id: 'prod_synth',
        field_name: 'product_description',
        claim_value: 'A legitimately authorized synthetic product.',
        publication_status: 'Approved for publication',
      },
      {
        evidence_id: 'ev_v_name',
        source_id: 'src_synth',
        entity_type: 'Vendor',
        entity_id: 'ven_synth',
        field_name: 'vendor_name',
        claim_value: 'Synthetic Vendor',
        publication_status: 'Approved for publication',
      },
    ];

    const evidenceSources = [
      {
        source_id: 'src_synth',
        hostname: 'allowed-source.org',
        exact_source_url: 'https://allowed-source.org/spec',
        category: 'Official Vendor',
      },
    ];

    const corpus: NormalizedResearchCorpus = {
      vendors: [syntheticVendor as unknown as NormalizedVendor],
      products: [syntheticProduct as unknown as NormalizedProduct],
      pricingPlans: [],
      integrations: [],
      indiaSuitability: [],
      evidenceSources,
      factEvidence,
      vendorById: new Map([['ven_synth', syntheticVendor as unknown as NormalizedVendor]]),
      productById: new Map([['prod_synth', syntheticProduct as unknown as NormalizedProduct]]),
      productBySlug: new Map([['synthetic-product', syntheticProduct as unknown as NormalizedProduct]]),
      pricingById: new Map(),
      integrationById: new Map(),
      indiaByProductId: new Map(),
      sourceById: new Map([['src_synth', evidenceSources[0]!]]),
      sourceByExactUrl: new Map([['https://allowed-source.org/spec', evidenceSources[0]!]]),
      evidenceById: new Map(factEvidence.map((e) => [e.evidence_id, e])),
    };

    const manifest: CatalogueGovernanceManifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'vendor',
          entity_id: 'ven_synth',
          field_name: 'name',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_v_name'],
          authorization_reference: 'AUTH-V-NAME',
        },
        {
          entity_type: 'vendor',
          entity_id: 'ven_synth',
          field_name: 'slug',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_v_name'],
          authorization_reference: 'AUTH-V-SLUG',
        },
        {
          entity_type: 'product',
          entity_id: 'prod_synth',
          field_name: 'name',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_p_name'],
          authorization_reference: 'AUTH-P-NAME',
        },
        {
          entity_type: 'product',
          entity_id: 'prod_synth',
          field_name: 'slug',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_p_name'],
          authorization_reference: 'AUTH-P-SLUG',
        },
        {
          entity_type: 'product',
          entity_id: 'prod_synth',
          field_name: 'category',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_p_cat'],
          authorization_reference: 'AUTH-P-CAT',
        },
        {
          entity_type: 'product',
          entity_id: 'prod_synth',
          field_name: 'description',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_p_desc'],
          authorization_reference: 'AUTH-P-DESC',
        },
      ],
    };

    const result = buildCatalogueDataset({
      manifestContent: manifest,
      customCorpus: corpus,
      customSourceRegister: mockRegister,
      outputDir: tempOutputDir,
    });

    expect(result.success).toBe(true);
    expect(result.dataset.products.length).toBe(1);
    expect(result.dataset.vendors.length).toBe(1);

    // Verify disk files
    const writtenFiles = fs.readdirSync(tempOutputDir);
    expect(writtenFiles.length).toBeGreaterThanOrEqual(5);

    for (const file of writtenFiles) {
      const fileContent = fs.readFileSync(path.join(tempOutputDir, file), 'utf-8');
      for (const restrictedKey of RESTRICTED_INTERNAL_KEYS) {
        expect(fileContent, `Generated file ${file} must not contain restricted key "${restrictedKey}"`).not.toContain(
          `"${restrictedKey}"`
        );
      }
    }
  });

  it('verifies that public data access functions never return restricted internal properties', () => {
    const products = getPublishedProducts();
    const vendors = getPublishedVendors();
    const pricing = getPublishedPricingPlans('any-slug');
    const integrations = getPublishedIntegrations('any-slug');
    const india = getPublishedIndiaSuitability('any-slug');

    const combined = [products, vendors, pricing, integrations, india];
    const serialized = JSON.stringify(combined);

    for (const key of RESTRICTED_INTERNAL_KEYS) {
      expect(serialized).not.toContain(`"${key}"`);
    }
  });
});
