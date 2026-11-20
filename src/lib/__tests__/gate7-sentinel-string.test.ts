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
    // Construct isolated synthetic fixtures with sentinels injected into internal properties
    const syntheticVendor: Record<string, unknown> = {
      vendor_id: 'ven_sentinel_test',
      vendor_name: 'Sentinel Test Vendor',
      slug: 'sentinel-test-vendor',
      website_url: 'https://sentinel-test.com',
      hq_country: 'US',
      associated_legal_entities: [],
      // Inject sentinels into internal metadata
      candidate_id: 'SENTINEL_CANDIDATE_ID_XYZ',
      internal_notes: 'SENTINEL_INTERNAL_NOTE_XYZ',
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
      pricing_source: 'https://sentinel-test.com/pricing',
    };

    const syntheticCorpus: NormalizedResearchCorpus = {
      vendors: [syntheticVendor as unknown as NormalizedVendor],
      products: [syntheticProduct as unknown as NormalizedProduct],
      pricingPlans: [],
      integrations: [],
      indiaSuitability: [],
      evidenceSources: [
        {
          source_id: 'src_sentinel',
          hostname: 'www.zoho.com',
          exact_source_url: 'https://www.zoho.com/crm/pricing.html',
          category: 'Official Vendor',
        },
      ],
      factEvidence: [
        {
          evidence_id: 'ev_sentinel_1',
          source_id: 'src_sentinel',
          entity_type: 'Product',
          entity_id: 'prod_sentinel_test',
          publication_status: 'Internal only',
        },
      ],
      vendorById: new Map([['ven_sentinel_test', syntheticVendor as unknown as NormalizedVendor]]),
      productById: new Map([['prod_sentinel_test', syntheticProduct as unknown as NormalizedProduct]]),
      productBySlug: new Map([['sentinel-test-product', syntheticProduct as unknown as NormalizedProduct]]),
      pricingById: new Map(),
      integrationById: new Map(),
      indiaByProductId: new Map(),
      sourceById: new Map([
        [
          'src_sentinel',
          {
            source_id: 'src_sentinel',
            hostname: 'www.zoho.com',
            exact_source_url: 'https://www.zoho.com/crm/pricing.html',
            category: 'Official Vendor',
          },
        ],
      ]),
      sourceByExactUrl: new Map([
        [
          'https://www.zoho.com/crm/pricing.html',
          {
            source_id: 'src_sentinel',
            hostname: 'www.zoho.com',
            exact_source_url: 'https://www.zoho.com/crm/pricing.html',
            category: 'Official Vendor',
          },
        ],
      ]),
      evidenceById: new Map(),
    };

    // Run the actual sanitizer against this synthetic corpus writing to tempOutputDir
    const result = buildCatalogueDataset({
      manifestContent: {
        version: '1.0.0',
        clearances: [],
      },
      customCorpus: syntheticCorpus,
      outputDir: tempOutputDir,
    });

    expect(result.success).toBe(true);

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

  it('verifies that no sentinel strings exist in production research data', () => {
    const researchDir = path.resolve(process.cwd(), 'data/research');
    const researchFiles: string[] = [];

    function findJsonFiles(dir: string) {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) findJsonFiles(full);
        else if (entry.name.endsWith('.json')) researchFiles.push(full);
      }
    }

    findJsonFiles(researchDir);
    expect(researchFiles.length).toBeGreaterThanOrEqual(30);

    for (const f of researchFiles) {
      const content = fs.readFileSync(f, 'utf-8');
      for (const sentinel of SENTINELS) {
        expect(content, `Production research file '${f}' must not contain sentinel '${sentinel}'`).not.toContain(
          sentinel
        );
      }
    }
  });
});
