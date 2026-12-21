import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { loadAllResearchData } from '@/lib/normalization/research_normalizer';
import { buildCatalogueDataset } from '@/lib/sanitizer/build_catalogue';
import { loadSourceRegister } from '@/lib/governance/source_register';
import { validateGovernanceManifest } from '@/lib/governance/manifest';

const ROOT = path.resolve(__dirname, '../../..');

describe('P1 Corpus Hygiene & Provenance Sprint Verification', () => {
  const corpus = loadAllResearchData(ROOT);

  it('1. Marks June.so as Discontinued / Acquired and excludes it from clearance and catalogue builds without Amplitude substitution', () => {
    const june = corpus.products.find((p) => p.product_id === 'prod_june');
    const juneVendor = corpus.vendors.find((v) => v.vendor_id === 'ven_june');
    expect(june).toBeDefined();
    expect(juneVendor).toBeDefined();
    expect(june?.product_status).toBe('Discontinued');
    expect(juneVendor?.vendor_status).toBe('Acquired');
    expect(june?.trial_status).toBe('No Trial');

    const juneLifecycleEvd = corpus.factEvidence.filter(
      (e) => e.entity_id === 'prod_june' || e.entity_id === 'ven_june'
    );
    expect(
      juneLifecycleEvd.some((e) => {
        const val = String(e.claim_value ?? '');
        return val.includes('August 2025') || val.includes('Discontinued');
      })
    ).toBe(true);

    // Build sanitizer must skip non-Active products even when active products are published
    const sourceRegister = loadSourceRegister(path.join(ROOT, 'docs/SOURCE_REGISTER.md'));
    const builtCurrent = buildCatalogueDataset({
      baseDir: ROOT,
      customCorpus: corpus,
      customSourceRegister: sourceRegister,
      skipFileWrite: true,
    });
    expect(builtCurrent.dataset.products.some((p: { slug: string }) => p.slug === 'june')).toBe(false);

    // Manifest validator must reject any attempt to clear prod_june
    const currentGov = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'src/config/catalogue_governance.json'), 'utf8')
    ) as { version: string; clearances: unknown[] };
    const hostileManifest = {
      ...currentGov,
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_june',
          field_name: 'name',
          publication_decision: 'approved_for_publication',
          evidence_references: ['evd_batch5_june_prod_status'],
          authorization_reference: 'TEST_ONLY',
        },
      ],
    };
    const manifestCheck = validateGovernanceManifest(hostileManifest, { corpus, sourceRegister });
    expect(manifestCheck.valid).toBe(false);
    expect(manifestCheck.errors.some((e) => e.includes('Discontinued') && e.includes('prod_june'))).toBe(true);

    // June.so must never be substituted automatically with Amplitude
    const amp = corpus.products.find((p) => p.product_id === 'prod_amplitude');
    expect(amp?.product_id).toBe('prod_amplitude');
    expect(amp?.product_status).toBe('Active');
  });

  it('2. Rebuilds Clay pricing around dual-meter Actions and Data Credits with zero Requires verification gaps', () => {
    const clayPlans = corpus.pricingPlans.filter((p) => p.product_id === 'prod_clay');
    expect(clayPlans).toHaveLength(6);

    const byName = new Map(clayPlans.map((p) => [p.plan_name, p]));
    expect(byName.get('Free')?.listed_price).toBe(0);
    expect(byName.get('Launch (Monthly)')?.listed_price).toBe(185);
    expect(byName.get('Launch (Annual)')?.listed_price).toBe(167);
    expect(byName.get('Growth (Monthly)')?.listed_price).toBe(495);
    expect(byName.get('Growth (Annual)')?.listed_price).toBe(446);
    expect(byName.get('Enterprise')?.listed_price).toBeNull();

    const batch1PricingRaw = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'data/research/batch-1/pricing_plans.json'), 'utf8')
    ) as Array<{ product_id: string; pricing_status: string; usage_limits: string }>;

    expect(
      batch1PricingRaw.some(
        (p) => p.product_id === 'prod_clay' && /requires verification/i.test(JSON.stringify(p))
      )
    ).toBe(false);
    expect(
      clayPlans.some(
        (p) => /actions/i.test(p.usage_limits ?? '') && /data credits/i.test(p.usage_limits ?? '')
      )
    ).toBe(true);
  });

  it('3. Documents India INR, GST, TDS, and card restrictions across Zoho CRM, Freshsales, Pabbly Connect, and HubSpot CRM', () => {
    const zohoInrPlans = corpus.pricingPlans.filter(
      (p) => p.product_id === 'prod_zoho_crm' && p.currency === 'INR'
    );
    expect(zohoInrPlans.length).toBe(9);
    expect(zohoInrPlans.map((p) => p.listed_price)).toEqual(
      expect.arrayContaining([0, 800, 1300, 1400, 2100, 2400, 2600, 3000, 3200])
    );

    const pabblyInr = corpus.pricingPlans.find((p) => p.pricing_id === 'prc_pabbly_standard_inr_monthly');
    expect(pabblyInr?.currency).toBe('INR');
    expect(pabblyInr?.listed_price).toBe(1799);

    const batch1Evidence = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'data/research/batch-1/fact_evidence.json'), 'utf8')
    ) as Array<{ evidence_id: string; claim_value: string; evidence_excerpt: string }>;
    const freshsalesInr = batch1Evidence.find((e) => e.evidence_id === 'evd_batch1_freshsales_ind_inr');
    expect(freshsalesInr?.evidence_excerpt).toMatch(/Amex|American Express/i);
    expect(freshsalesInr?.evidence_excerpt).toMatch(/Discover/i);

    const hubspotInd = corpus.indiaByProductId.get('prod_hubspot_crm');
    expect(hubspotInd?.gst_invoice_status).toBe('confirmed');
    expect(hubspotInd?.legal_contracting_entity).toContain('HubSpot India Private Limited');
    expect(hubspotInd?.legal_contracting_entity).toContain('U62099KA2024FTC187995');
  });

  it('4. Retains Pabbly Connect API_status No API / Undocumented while documenting outbound API by Pabbly and Pabbly Hook API', () => {
    const pabbly = corpus.products.find((p) => p.product_id === 'prod_pabbly_connect');
    expect(pabbly?.api_status).toBe('No API / Undocumented');
    expect(pabbly?.api_available).toBe(false);

    const pabblyApiMod = corpus.integrations.find((i) => i.integration_id === 'int_pabbly_api_module');
    expect(pabblyApiMod).toBeDefined();
    expect(pabblyApiMod?.verification_status).toBe('Verified');
    expect(pabblyApiMod?.api_documentation_url).toMatch(/^https:\/\/docs\.pabbly\.com/);
  });

  it('5. Refreshes verified claims within 21 days of 2026-12-14 without bulk-bumping unverified November claims', () => {
    const freshTargets = [
      'prod_plausible',
      'prod_n8n',
      'prod_zapier',
      'prod_posthog',
      'prod_hubspot_crm',
      'prod_pipedrive',
      'prod_zoho_crm',
      'prod_smartlead',
    ];
    for (const pid of freshTargets) {
      const claims = corpus.factEvidence.filter((e) => e.entity_id === pid);
      expect(claims.length).toBeGreaterThan(0);
      expect(claims.some((e) => e.verified_at && e.verified_at >= '2026-11-23')).toBe(true);
    }

    // Spot check non-priority records preserved historical Nov 2026 dates (no bulk-bump)
    const customerioClaims = corpus.factEvidence.filter((e) => e.entity_id === 'prod_customerio');
    expect(customerioClaims.every((e) => e.verified_at === '2026-11-14')).toBe(true);

    const workatoClaims = corpus.factEvidence.filter((e) => e.entity_id === 'prod_workato');
    expect(
      workatoClaims.every((e) => typeof e.verified_at === 'string' && e.verified_at < '2026-11-23')
    ).toBe(true);
  });

  it('6. Backfills non-null reviewer_status and evidence_type across all Batch 1, 2, 3, and 5 evidence', () => {
    for (const batch of ['batch-1', 'batch-2', 'batch-3', 'batch-5']) {
      const evdList = JSON.parse(
        fs.readFileSync(path.join(ROOT, `data/research/${batch}/fact_evidence.json`), 'utf8')
      ) as Array<{ evidence_id: string; reviewer_status?: string; evidence_type?: string }>;
      for (const e of evdList) {
        expect(['Verified against source', 'Partially supported', 'Unsupported', 'Unable to verify']).toContain(
          e.reviewer_status
        );
        expect(['Verbatim', 'Source-grounded paraphrase', 'Inference']).toContain(e.evidence_type);
      }
    }
  });

  it('7. Resolves Batch 1 and Batch 5 integration doc URLs, trigger models, and Zapier docs.zapier.com migration', () => {
    const batch1Ints = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'data/research/batch-1/integrations.json'), 'utf8')
    ) as Array<{ integration_id: string; verification_status: string; API_documentation_url: string | null; trigger_model: string }>;
    for (const intg of batch1Ints) {
      if (intg.verification_status === 'Verified') {
        expect(intg.API_documentation_url).toMatch(/^https:\/\/.+/);
        expect(intg.trigger_model).not.toBe('Unknown');
      } else {
        expect(['Unknown', 'Mixed', 'Webhook', 'Polling', 'Event', 'Scheduled', 'Manual']).toContain(intg.trigger_model);
      }
    }

    for (const id of ['int_batch5_n8n_postgres', 'int_batch5_n8n_slack', 'int_batch5_workato_netsuite', 'int_batch5_workato_salesforce', 'int_batch5_workato_snowflake']) {
      const rec = corpus.integrations.find((i) => i.integration_id === id);
      expect(rec?.trigger_model).not.toBe('Unknown');
      expect(['Mixed', 'Polling']).toContain(rec?.trigger_model);
    }

    const zapierApiEvd = corpus.factEvidence.find((e) => e.evidence_id === 'evd_batch5_zapier_prod_api');
    const zapierSrc = corpus.sourceById.get(zapierApiEvd?.source_id ?? '');
    expect(zapierSrc?.hostname).toBe('docs.zapier.com');
  });

  it('8. Documents Plausible Stats API v2 Business/Enterprise (600 req/hr) vs Starter/Growth MCP-only gating', () => {
    const plausibleBus = corpus.pricingPlans.find((p) => p.pricing_id === 'prc_plausible_business');
    expect(plausibleBus?.usage_limits).toMatch(/Stats API v2/i);
    expect(plausibleBus?.usage_limits).toMatch(/600/);

    const plausibleStarter = corpus.pricingPlans.find((p) => p.pricing_id === 'prc_plausible_starter');
    expect(plausibleStarter?.usage_limits).toMatch(/excludes Stats API v2|300 req\/hr AI\/MCP/i);
  });

  it('9. Preserves legacy clearances empty and publishes only 19 Active products (excluding June.so)', () => {
    const gov = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'src/config/catalogue_governance.json'), 'utf8')
    ) as { clearances: unknown[]; product_publications?: Array<{ product_id: string }> };
    expect(gov.clearances).toEqual([]);
    expect(gov.product_publications).toHaveLength(19);
    expect(gov.product_publications?.some((p) => p.product_id === 'prod_june')).toBe(false);

    const products = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/catalogue/products.json'), 'utf8')) as Array<{ slug: string }>;
    expect(products).toHaveLength(19);
    expect(products.some((p) => p.slug === 'june')).toBe(false);
  });
});
