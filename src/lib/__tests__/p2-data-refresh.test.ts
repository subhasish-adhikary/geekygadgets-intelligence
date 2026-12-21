import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import { loadAllResearchData } from '@/lib/normalization/research_normalizer';

const ROOT = process.cwd();
const corpus = loadAllResearchData(ROOT);

function readBatchJson<T>(batch: string, file: string): T[] {
  return JSON.parse(
    fs.readFileSync(path.join(ROOT, 'data', 'research', batch, file), 'utf8')
  ) as T[];
}

interface RawEvidenceSource {
  source_id: string;
  hostname: string;
  exact_source_url: string;
  accessed_on: string;
}

const p2ProductBatchMap = [
  { productId: 'prod_instantly', vendorId: 'ven_instantly', prefix: 'instantly', batch: 'batch-1' },
  { productId: 'prod_apollo', vendorId: 'ven_apollo', prefix: 'apollo', batch: 'batch-2' },
  { productId: 'prod_make', vendorId: 'ven_make', prefix: 'make', batch: 'batch-2' },
  { productId: 'prod_zoominfo', vendorId: 'ven_zoominfo', prefix: 'zoominfo', batch: 'batch-3' },
  { productId: 'prod_amplitude', vendorId: 'ven_amplitude', prefix: 'amplitude', batch: 'batch-5' },
] as const;

describe('P2 Remaining Product Data Refresh (ZoomInfo, Apollo.io, Amplitude, Instantly, Make)', () => {
  it('verifies all 5 P2 products and their sources at 2026-12-15 with 0 stale claims', () => {
    for (const item of p2ProductBatchMap) {
      const plans = corpus.pricingPlans.filter((p) => p.product_id === item.productId);
      const ints = corpus.integrations.filter((i) => i.product_id === item.productId);
      const india = corpus.indiaByProductId.get(item.productId);
      expect(india).toBeDefined();
      const indiaEvidenceIds = new Set<string>(india?.evidence_references ?? []);
      const entityIds = new Set<string>([
        item.productId,
        item.vendorId,
        ...plans.map((p) => p.pricing_id),
        ...ints.map((i) => i.integration_id),
      ]);

      // Match all product, vendor, pricing plan, integration, and India evidence for this P2 product
      const productEvidence = corpus.factEvidence.filter(
        (ev) => entityIds.has(ev.entity_id) || indiaEvidenceIds.has(ev.evidence_id)
      );
      expect(productEvidence.length).toBeGreaterThanOrEqual(20);
      for (const ev of productEvidence) {
        expect(ev.verified_at).toBe('2026-12-15');
        expect(ev.reviewer_status).toBeTruthy();
        expect(ev.evidence_type).toBeTruthy();
      }

      const usedSourceIds = new Set<string>(productEvidence.map((ev) => ev.source_id));
      const rawSources = readBatchJson<RawEvidenceSource>(item.batch, 'evidence_sources.json');
      const productSources = rawSources.filter(
        (s) => usedSourceIds.has(s.source_id) || s.source_id.includes(`_${item.prefix}_`)
      );
      expect(productSources.length).toBeGreaterThanOrEqual(5);
      for (const src of productSources) {
        expect(src.accessed_on).toBe('2026-12-15');
      }
    }
  });

  it('preserves untouched non-P2 timestamps without bulk-bumping Customer.io or Workato', () => {
    const customerioClaims = corpus.factEvidence.filter(
      (ev) => ev.entity_id === 'prod_customerio' || ev.entity_id === 'ven_customerio'
    );
    expect(customerioClaims.length).toBeGreaterThan(0);
    for (const ev of customerioClaims) {
      expect(ev.verified_at).toBe('2026-11-14');
    }

    const workatoClaims = corpus.factEvidence.filter(
      (ev) => ev.entity_id === 'prod_workato' || ev.entity_id === 'ven_workato'
    );
    expect(workatoClaims.length).toBeGreaterThan(0);
    for (const ev of workatoClaims) {
      expect(ev.verified_at).toMatch(/^2026-11-1[56]$/);
    }
  });

  it('records verified ZoomInfo GTM One packaging, Washington LTC, and calibrated integrations', () => {
    const zoominfo = corpus.productById.get('prod_zoominfo');
    expect(zoominfo?.trial_status).toBe('Free Trial Available');

    const vendor = corpus.vendorById.get('ven_zoominfo');
    expect(vendor?.vendor_name).toBe('ZoomInfo Technologies LLC');
    expect(vendor?.associated_legal_entities).toHaveLength(2);

    const starter = corpus.pricingById.get('prc_zoominfo_gtm_one_starter');
    const pro = corpus.pricingById.get('prc_zoominfo_gtm_one_pro');
    const enterprise = corpus.pricingById.get('prc_zoominfo_gtm_one_enterprise');
    expect(starter?.listed_price).toBe(3000);
    expect(pro?.listed_price).toBe(10000);
    expect(enterprise?.listed_price).toBeNull();

    const zoominfoInts = corpus.integrations.filter((i) => i.product_id === 'prod_zoominfo');
    expect(zoominfoInts.filter((i) => i.verification_status === 'Vendor-claimed')).toHaveLength(2);
    expect(zoominfoInts.filter((i) => i.verification_status === 'Unverified')).toHaveLength(3);
    for (const vcId of ['int_batch3_zoominfo_salesforce', 'int_batch3_zoominfo_hubspot']) {
      const vcInt = corpus.integrationById.get(vcId);
      expect(vcInt?.verification_status).toBe('Vendor-claimed');
      expect(vcInt?.api_documentation_url).toBeNull();
      expect(vcInt?.data_flow_direction).toBe('Unknown');
      expect(vcInt?.trigger_model).toBe('Unknown');
    }

    const trialEvidence = corpus.evidenceById.get('evd_batch3_zoominfo_prod_trial');
    expect(trialEvidence).toBeDefined();
    expect(trialEvidence?.entity_id).toBe('prod_zoominfo');
    expect(trialEvidence?.field_name).toBe('trial_status');
    expect(trialEvidence?.reviewer_status).toBe('Verified against source');
    expect(trialEvidence?.evidence_type).toBe('Source-grounded paraphrase');
    expect(trialEvidence?.source_id).toBe('src_batch3_zoominfo_pricing');
    expect(trialEvidence?.claim_value).toContain('Start free trial');
    expect(trialEvidence?.claim_value).toContain('/free-trial');
    expect(trialEvidence?.claim_value).toContain('not disclosed');

    const zoominfoSources = readBatchJson<RawEvidenceSource>('batch-3', 'evidence_sources.json').filter(
      (s) => s.source_id.includes('zoominfo')
    );
    expect(zoominfoSources.some((s) => s.exact_source_url.includes('/about-zoominfo/terms-of-service'))).toBe(false);
    expect(zoominfoSources.some((s) => s.exact_source_url === 'https://www.zoominfo.com/legal/ltc')).toBe(true);
    expect(zoominfoSources.some((s) => s.exact_source_url === 'https://www.zoominfo.com/legal/terms-of-use')).toBe(true);

    const india = corpus.indiaByProductId.get('prod_zoominfo');
    expect(india?.inr_billing_status).toBe('unknown');
    expect(india?.gst_invoice_status).toBe('unknown');
  });

  it('records Apollo.io ZenLeads Inc., Basic Monthly $65, Annual-Only Org, and Verified Zapier connector', () => {
    const vendor = corpus.vendorById.get('ven_apollo');
    expect(vendor?.vendor_name).toBe('ZenLeads Inc. d/b/a Apollo.io');

    const basicMonthly = corpus.pricingById.get('prc_apollo_basic_monthly');
    expect(basicMonthly?.listed_price).toBe(65);
    expect(corpus.pricingById.get('prc_apollo_org_monthly')).toBeUndefined();
    const orgAnnual = corpus.pricingById.get('prc_apollo_org_annual');
    expect(orgAnnual?.billing_interval).toBe('Annual');
    expect(orgAnnual?.listed_price).toBeNull();

    const apolloZapier = corpus.integrationById.get('int_apollo_zapier');
    expect(apolloZapier?.verification_status).toBe('Verified');
    expect(apolloZapier?.trigger_model).toBe('Event');
    expect(apolloZapier?.api_documentation_url).toBe('https://zapier.com/apps/apollo/integrations');

    const india = corpus.indiaByProductId.get('prod_apollo');
    expect(india?.legal_contracting_entity).toBe('ZenLeads Inc.');
    expect(india?.inr_billing_status).toBe('unknown');
    expect(india?.gst_invoice_status).toBe('unknown');
  });

  it('records Amplitude 2M EV Free/Plus floor, California Terms, and US/EU residency', () => {
    const vendor = corpus.vendorById.get('ven_amplitude');
    expect(vendor?.vendor_name).toBe('Amplitude, Inc.');
    expect(JSON.stringify(vendor?.associated_legal_entities)).toContain('201 3rd Street, Suite 200');
    expect(JSON.stringify(vendor?.associated_legal_entities)).toContain('California');

    const starter = corpus.pricingById.get('prc_amplitude_starter');
    const plus = corpus.pricingById.get('prc_amplitude_plus_monthly');
    expect(starter?.listed_price).toBe(0);
    expect(plus?.listed_price).toBe(0);

    const india = corpus.indiaByProductId.get('prod_amplitude');
    expect(india?.data_residency_options).toContain('US and EU data center options');
    expect(india?.inr_billing_status).toBe('unknown');
    expect(india?.gst_invoice_status).toBe('unknown');

    const ampInrEvidence = corpus.evidenceById.get('evd_batch5_amplitude_suit_inr');
    expect(ampInrEvidence?.reviewer_status).toBe('Unable to verify');
    expect(ampInrEvidence?.confidence).toBe('Unknown');
    expect(ampInrEvidence?.claim_value).not.toMatch(/unavailable|unsupported/i);
  });

  it('records Instantly Foo Monk LLC, updated pricing, active Developer API v2, and Vendor-claimed HubSpot', () => {
    const vendor = corpus.vendorById.get('ven_instantly');
    expect(vendor?.vendor_name).toBe('Foo Monk, LLC (dba Instantly)');

    expect(corpus.pricingById.get('prc_instantly_hypergrowth_monthly')?.listed_price).toBe(107);
    expect(corpus.pricingById.get('prc_instantly_hypergrowth_annual')?.listed_price).toBe(85.58);
    expect(corpus.pricingById.get('prc_instantly_leads_supersonic_annual')?.listed_price).toBe(87.3);
    expect(corpus.pricingById.get('prc_instantly_leads_hyper_annual')?.listed_price).toBe(177.3);

    const apiInt = corpus.integrationById.get('int_instantly_api');
    const hubspotInt = corpus.integrationById.get('int_instantly_hubspot');
    expect(apiInt?.api_documentation_url).toBe('https://developer.instantly.ai/');
    expect(hubspotInt?.verification_status).toBe('Vendor-claimed');
    expect(hubspotInt?.api_documentation_url).toBeNull();
    expect(hubspotInt?.data_flow_direction).toBe('Unknown');
    expect(hubspotInt?.trigger_model).toBe('Unknown');

    const hubspotIntEvidence = corpus.evidenceById.get('evd_batch1_instantly_int_hubspot');
    expect(hubspotIntEvidence?.claim_value).toContain('Directionality: Unknown');
    expect(hubspotIntEvidence?.claim_value).toContain('Trigger model: Unknown');

    const india = corpus.indiaByProductId.get('prod_instantly');
    expect(india?.india_data_coverage).toBe('Unknown');
    expect(india?.legal_contracting_entity).toBe('Foo Monk, LLC (Wyoming, USA)');
  });

  it('records Make Make-Plan credit tiers, Celonis entities, active gateway URL, and AWS US/EU residency', () => {
    const vendor = corpus.vendorById.get('ven_make');
    expect(vendor?.vendor_name).toBe('Celonis SE / Celonis, Inc. (Make)');

    const makePlans = corpus.pricingPlans.filter((p) => p.product_id === 'prod_make');
    expect(makePlans).toHaveLength(8);
    expect(corpus.pricingById.get('prc_make_plan_5k_monthly')?.listed_price).toBe(10.59);
    expect(corpus.pricingById.get('prc_make_plan_10k_annual')?.listed_price).toBe(16);
    expect(corpus.pricingById.get('prc_make_plan_20k_annual')?.listed_price).toBe(29);

    const sheets = corpus.integrationById.get('int_make_google_sheets');
    const webhooks = corpus.integrationById.get('int_make_webhooks');
    expect(sheets?.trigger_model).toBe('Mixed');
    expect(webhooks?.api_documentation_url).toBe('https://apps.make.com/gateway');
    expect(webhooks?.api_documentation_url).not.toBe('https://apps.make.com/webhooks');

    const india = corpus.indiaByProductId.get('prod_make');
    expect(india?.data_residency_options).toBe('AWS (EU/North America) per make.com/pricing; no APAC hosting listed');

    const makeResidencyEvidence = corpus.evidenceById.get('evd_batch2_make_ind_residency');
    expect(makeResidencyEvidence?.evidence_type).toBe('Source-grounded paraphrase');
    expect(String(makeResidencyEvidence?.claim_value)).toContain('AWS (EU/North America)');
    expect(String(makeResidencyEvidence?.claim_value)).toContain('no APAC hosting listed');

    const rawMakeResidency = readBatchJson<{ evidence_id: string; evidence_excerpt?: string }>(
      'batch-2',
      'fact_evidence.json'
    ).find((e) => e.evidence_id === 'evd_batch2_make_ind_residency');
    expect(rawMakeResidency?.evidence_excerpt).toContain('"AWS (EU/North America)"');
    expect(rawMakeResidency?.evidence_excerpt).toContain('no India or APAC region');
  });

  it('reverts unsupported tax-exclusion suffix from Zoho CRM USD pricing claims while preserving Apollo USD & Zoho INR GST claims', () => {
    const zohoUsdClaimIds = [
      'evd_batch2_zohocrm_free',
      'evd_batch2_zohocrm_standard_monthly',
      'evd_batch2_zohocrm_standard_annual',
      'evd_batch2_zohocrm_pro_monthly',
      'evd_batch2_zohocrm_pro_annual',
      'evd_batch2_zohocrm_ent_monthly',
      'evd_batch2_zohocrm_ent_annual',
      'evd_batch2_zohocrm_ult_monthly',
      'evd_batch2_zohocrm_ult_annual',
    ];
    for (const id of zohoUsdClaimIds) {
      const ev = corpus.evidenceById.get(id);
      expect(ev).toBeDefined();
      expect(ev?.claim_value).not.toContain('Prices exclude any applicable taxes.');
    }

    const zohoInrClaim = corpus.evidenceById.get('evd_batch2_zohocrm_standard_inr_monthly');
    expect(zohoInrClaim?.claim_value).toContain('Applicable 18% GST added at checkout.');

    const apolloClaim = corpus.evidenceById.get('evd_batch2_apollo_basic_monthly');
    expect(apolloClaim?.claim_value).toContain('Prices exclude any applicable taxes.');
  });

  it('preserves immutable 78-row Source Register, empty legacy clearances, and lean 19-product D-024 catalogue', () => {
    const gov = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'src', 'config', 'catalogue_governance.json'), 'utf8')
    ) as { clearances: unknown[]; product_publications?: Array<{ product_id: string }> };
    expect(gov.clearances).toEqual([]);
    expect(gov.product_publications).toHaveLength(19);

    const products = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'src', 'data', 'catalogue', 'products.json'), 'utf8')
    ) as Array<{ slug: string }>;
    expect(products).toHaveLength(19);
    expect(products.some((p) => p.slug === 'june')).toBe(false);

    const sourceRegister = fs.readFileSync(path.join(ROOT, 'docs', 'SOURCE_REGISTER.md'), 'utf8');
    const section6Rows = sourceRegister
      .split('\n')
      .filter((line) => /^\|\s*\d+\s*\|/.test(line));
    expect(section6Rows).toHaveLength(78);
  });
});
