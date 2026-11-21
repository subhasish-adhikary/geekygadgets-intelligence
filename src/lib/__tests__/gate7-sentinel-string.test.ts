import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { buildCatalogueDataset } from '@/lib/sanitizer/build_catalogue';
import {
  NormalizedResearchCorpus,
  NormalizedVendor,
  NormalizedProduct,
} from '@/lib/normalization/research_normalizer';
import { SourceRegisterEntry } from '@/lib/governance/source_register';
import { CatalogueGovernanceManifest } from '@/types/governance';

describe('Security Acceptance Gate 7: Sentinel String Tests', () => {
  let tempOutputDir: string;

  beforeEach(() => {
    tempOutputDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gate7-sentinel-test-'));
  });

  afterEach(() => {
    if (fs.existsSync(tempOutputDir)) {
      fs.rmSync(tempOutputDir, { recursive: true, force: true });
    }
  });

  const SENTINELS = [
    'SENTINEL_INTERNAL_NOTE_XYZ',
    'SENTINEL_EVIDENCE_EXCERPT_XYZ',
    'SENTINEL_CANDIDATE_ID_XYZ',
  ] as const;

  it('proves sentinels injected into internal fields never appear in generated public output artifacts', () => {
    // 1. Construct isolated synthetic fixtures with sentinels injected into internal properties
    const syntheticVendor: Record<string, unknown> = {
      vendor_id: 'ven_sentinel_test',
      vendor_name: 'Sentinel Test Vendor',
      slug: 'sentinel-test-vendor',
      website_url: 'https://allowed-vendor.com',
      hq_country: 'US',
      associated_legal_entities: [],
      // Inject sentinels into internal metadata
      candidate_id: 'SENTINEL_CANDIDATE_ID_XYZ',
      internal_notes: 'SENTINEL_INTERNAL_NOTE_XYZ',
      company_type: 'Private',
    };

    const syntheticProduct: Record<string, unknown> = {
      product_id: 'prod_sentinel_test',
      vendor_id: 'ven_sentinel_test',
      product_name: 'Sentinel Test Product',
      slug: 'sentinel-test-product',
      primary_category: 'CRM and Revenue Operations',
      product_description: 'Synthetic product with internal sentinel injection.',
      primary_use_cases: ['Testing'],
      target_customer_segments: ['Engineers'],
      deployment_type: 'Cloud',
      api_available: true,
      free_plan_available: false,
      free_trial_available: true,
      // Inject sentinels into internal metadata
      candidate_id: 'SENTINEL_CANDIDATE_ID_XYZ',
      evidence_excerpt: 'SENTINEL_EVIDENCE_EXCERPT_XYZ',
      notes: 'SENTINEL_INTERNAL_NOTE_XYZ',
      source_section: 'SENTINEL_INTERNAL_NOTE_XYZ',
      pricing_source: 'https://allowed-vendor.com/pricing',
    };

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

    const factEvidence = [
      {
        evidence_id: 'ev_sentinel_p_name',
        source_id: 'src_sentinel',
        entity_type: 'Product',
        entity_id: 'prod_sentinel_test',
        field_name: 'product_name',
        claim_value: 'Sentinel Test Product',
        publication_status: 'Approved for publication',
      },
      {
        evidence_id: 'ev_sentinel_p_cat',
        source_id: 'src_sentinel',
        entity_type: 'Product',
        entity_id: 'prod_sentinel_test',
        field_name: 'primary_category',
        claim_value: 'CRM and Revenue Operations',
        publication_status: 'Approved for publication',
      },
      {
        evidence_id: 'ev_sentinel_p_desc',
        source_id: 'src_sentinel',
        entity_type: 'Product',
        entity_id: 'prod_sentinel_test',
        field_name: 'product_description',
        claim_value: 'Synthetic product with internal sentinel injection.',
        publication_status: 'Approved for publication',
      },
      {
        evidence_id: 'ev_sentinel_v_name',
        source_id: 'src_sentinel',
        entity_type: 'Vendor',
        entity_id: 'ven_sentinel_test',
        field_name: 'vendor_name',
        claim_value: 'Sentinel Test Vendor',
        publication_status: 'Approved for publication',
      },
    ];

    const evidenceSources = [
      {
        source_id: 'src_sentinel',
        hostname: 'allowed-vendor.com',
        exact_source_url: 'https://allowed-vendor.com/pricing',
        category: 'Official Vendor',
      },
    ];

    const syntheticCorpus: NormalizedResearchCorpus = {
      vendors: [syntheticVendor as unknown as NormalizedVendor],
      products: [syntheticProduct as unknown as NormalizedProduct],
      pricingPlans: [],
      integrations: [],
      indiaSuitability: [],
      evidenceSources,
      factEvidence,
      vendorById: new Map([['ven_sentinel_test', syntheticVendor as unknown as NormalizedVendor]]),
      productById: new Map([['prod_sentinel_test', syntheticProduct as unknown as NormalizedProduct]]),
      productBySlug: new Map([['sentinel-test-product', syntheticProduct as unknown as NormalizedProduct]]),
      pricingById: new Map(),
      integrationById: new Map(),
      indiaByProductId: new Map(),
      sourceById: new Map([['src_sentinel', evidenceSources[0]!]]),
      sourceByExactUrl: new Map([['https://allowed-vendor.com/pricing', evidenceSources[0]!]]),
      evidenceById: new Map(factEvidence.map((e) => [e.evidence_id, e])),
    };

    const manifest: CatalogueGovernanceManifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'vendor',
          entity_id: 'ven_sentinel_test',
          field_name: 'name',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_sentinel_v_name'],
          authorization_reference: 'AUTH-SENTINEL-V-NAME',
        },
        {
          entity_type: 'vendor',
          entity_id: 'ven_sentinel_test',
          field_name: 'slug',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_sentinel_v_name'],
          authorization_reference: 'AUTH-SENTINEL-V-SLUG',
        },
        {
          entity_type: 'product',
          entity_id: 'prod_sentinel_test',
          field_name: 'name',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_sentinel_p_name'],
          authorization_reference: 'AUTH-SENTINEL-P-NAME',
        },
        {
          entity_type: 'product',
          entity_id: 'prod_sentinel_test',
          field_name: 'slug',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_sentinel_p_name'],
          authorization_reference: 'AUTH-SENTINEL-P-SLUG',
        },
        {
          entity_type: 'product',
          entity_id: 'prod_sentinel_test',
          field_name: 'category',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_sentinel_p_cat'],
          authorization_reference: 'AUTH-SENTINEL-P-CAT',
        },
        {
          entity_type: 'product',
          entity_id: 'prod_sentinel_test',
          field_name: 'description',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_sentinel_p_desc'],
          authorization_reference: 'AUTH-SENTINEL-P-DESC',
        },
      ],
    };

    // Run the actual sanitizer against this synthetic corpus writing to tempOutputDir
    const result = buildCatalogueDataset({
      manifestContent: manifest,
      customCorpus: syntheticCorpus,
      customSourceRegister: mockRegister,
      outputDir: tempOutputDir,
    });

    expect(result.success).toBe(true);
    expect(result.dataset.products.length).toBe(1);

    // ARTIFACT-LEVEL ASSERTION:
    // Read every file written to tempOutputDir from disk and verify no sentinel exists
    const outputFiles = fs.readdirSync(tempOutputDir);
    expect(outputFiles.length).toBeGreaterThanOrEqual(5);

    for (const file of outputFiles) {
      const filePath = path.join(tempOutputDir, file);
      const fileContent = fs.readFileSync(filePath, 'utf-8');

      for (const sentinel of SENTINELS) {
        expect(
          fileContent,
          `Artifact-level failure: File '${file}' must not contain sentinel '${sentinel}'`
        ).not.toContain(sentinel);
      }
    }
  });

  it('verifies that no sentinel strings exist anywhere in production research data', () => {
    const researchDir = path.resolve(process.cwd(), 'data/research');
    expect(fs.existsSync(researchDir)).toBe(true);

    function scanFiles(dir: string): string[] {
      const results: string[] = [];
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          results.push(...scanFiles(full));
        } else if (entry.isFile() && entry.name.endsWith('.json')) {
          results.push(full);
        }
      }
      return results;
    }

    const files = scanFiles(researchDir);
    expect(files.length).toBeGreaterThan(0);

    for (const file of files) {
      const content = fs.readFileSync(file, 'utf-8');
      for (const sentinel of SENTINELS) {
        expect(
          content,
          `Production data leakage failure: File '${path.relative(process.cwd(), file)}' contains sentinel '${sentinel}'`
        ).not.toContain(sentinel);
      }
    }
  });
});
