import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { loadSourceRegister, resolveSourcePermission } from '@/lib/governance/source_register';
import { validateGovernanceManifest } from '@/lib/governance/manifest';
import { loadAllResearchData, type NormalizedResearchCorpus } from '@/lib/normalization/research_normalizer';
import { buildCatalogueDataset, RESTRICTED_INTERNAL_KEYS } from '@/lib/sanitizer/build_catalogue';
import {
  getPublishedProducts,
  getPublishedVendors,
  getPublishedPricingPlans,
  getPublishedIntegrations,
  getPublishedIndiaSuitability,
  getCatalogueMetadata,
} from '@/lib/data/catalogue';

const ROOT = process.cwd();

describe('Lean Independent Factual Publishing (D-024)', () => {
  const register = loadSourceRegister();
  const corpus = loadAllResearchData(ROOT);

  it('separates factual reporting (Manual Research + Factual Storage Allowed) from Dimension 6 Commercial Republication', () => {
    let factualAllowedCount = 0;
    let factualBlockedCount = 0;

    for (const entry of register.values()) {
      const res = resolveSourcePermission(register, entry.hostname);
      expect(res.isCommercialRepublicationAllowed).toBe(false);
      const expected =
        entry.manualResearch.trim().toLowerCase() === 'allowed' &&
        entry.factStorage.trim().toLowerCase() === 'allowed';
      expect(res.isFactualReportingAllowed).toBe(expected);
      if (res.isFactualReportingAllowed) factualAllowedCount++;
      else factualBlockedCount++;
    }

    expect(factualAllowedCount).toBe(53);
    expect(factualBlockedCount).toBe(25);

    // Prohibited, Conditional, Permission required, Unknown, and unregistered hosts stay blocked
    const unregistered = resolveSourcePermission(register, 'https://unregistered-example.invalid/pricing');
    expect(unregistered.isFactualReportingAllowed).toBe(false);
    expect(unregistered.isCommercialRepublicationAllowed).toBe(false);

    const invalid = resolveSourcePermission(register, 'not a valid url/foo');
    expect(invalid.isFactualReportingAllowed).toBe(false);

    for (const entry of register.values()) {
      if (
        entry.factStorage.toLowerCase().includes('prohibited') ||
        entry.factStorage.toLowerCase().includes('permission required') ||
        entry.factStorage.toLowerCase().includes('conditional') ||
        entry.factStorage.toLowerCase().includes('unknown')
      ) {
        expect(resolveSourcePermission(register, entry.hostname).isFactualReportingAllowed).toBe(false);
      }
    }
  });

  it('permits field-level independent_factual_reporting on permitted sources while keeping affirmative consent strict', () => {
    const factualManifest = {
      version: '2.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_freshsales',
          field_name: 'description',
          publication_basis: 'independent_factual_reporting',
          publication_decision: 'approved_for_publication',
          evidence_references: ['evd_batch1_freshsales_desc'],
          authorization_reference: 'TEST-FACTUAL-OK',
        },
      ],
    };
    const factualRes = validateGovernanceManifest(factualManifest, { corpus, sourceRegister: register });
    expect(factualRes.valid).toBe(true);

    const consentManifest = {
      version: '2.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_freshsales',
          field_name: 'description',
          publication_basis: 'affirmative_republication_consent',
          publication_decision: 'approved_for_publication',
          evidence_references: ['evd_batch1_freshsales_desc'],
          authorization_reference: 'TEST-CONSENT-BLOCKED',
        },
      ],
    };
    const consentRes = validateGovernanceManifest(consentManifest, { corpus, sourceRegister: register });
    expect(consentRes.valid).toBe(false);
    expect(consentRes.errors.some((e) => e.includes("Dimension 6 Commercial Republication 'Allowed'"))).toBe(true);
  });

  it('rejects Discontinued products (June.so) in lean product_publications', () => {
    const manifest = {
      version: '2.0.0',
      clearances: [],
      product_publications: [
        {
          product_id: 'prod_june',
          publication_basis: 'independent_factual_reporting',
          publication_decision: 'approved_for_publication',
          authorization_reference: 'TEST-DISCONTINUED',
        },
      ],
    };
    const res = validateGovernanceManifest(manifest, { corpus, sourceRegister: register });
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes('Discontinued') && e.includes('prod_june'))).toBe(true);
  });

  it('does not block a valid product when optional pricing, integration, or India sections are missing', () => {
    const freshsales = corpus.productById.get('prod_freshsales')!;
    const freshworks = corpus.vendorById.get(freshsales.vendor_id)!;
    const minimalCorpus: NormalizedResearchCorpus = {
      ...corpus,
      products: [freshsales],
      vendors: [freshworks],
      pricingPlans: [],
      integrations: [],
      indiaSuitability: [],
      productById: new Map([[freshsales.product_id, freshsales]]),
      productBySlug: new Map([[freshsales.slug, freshsales]]),
      vendorById: new Map([[freshworks.vendor_id, freshworks]]),
      pricingById: new Map(),
      integrationById: new Map(),
      indiaByProductId: new Map(),
    };

    const manifest = {
      version: '2.0.0',
      clearances: [],
      product_publications: [
        {
          product_id: 'prod_freshsales',
          publication_basis: 'independent_factual_reporting' as const,
          publication_decision: 'approved_for_publication' as const,
          authorization_reference: 'TEST-MINIMAL',
        },
      ],
    };

    const built = buildCatalogueDataset({
      customCorpus: minimalCorpus,
      customSourceRegister: register,
      manifestContent: manifest,
      skipFileWrite: true,
    });

    expect(built.success).toBe(true);
    expect(built.dataset.products).toHaveLength(1);
    expect(built.dataset.pricing_plans).toEqual([]);
    expect(built.dataset.integrations).toEqual([]);
    expect(built.dataset.india_suitability).toEqual([]);
  });

  it('omits optional child records backed by restricted or unregistered sources without failing parent product', () => {
    const restrictedHostEntry = [...register.values()].find(
      (e) => !resolveSourcePermission(register, e.hostname).isFactualReportingAllowed
    )!;
    const modifiedCorpus: NormalizedResearchCorpus = {
      ...corpus,
      sourceById: new Map(corpus.sourceById),
      evidenceById: new Map(corpus.evidenceById),
      factEvidence: [...corpus.factEvidence],
    };
    modifiedCorpus.sourceById.set('src_restricted_plan', {
      source_id: 'src_restricted_plan',
      hostname: restrictedHostEntry.hostname,
      exact_source_url: `https://${restrictedHostEntry.hostname}/pricing`,
      category: 'Third-party Directory',
    });
    const freshsalesPlans = corpus.pricingPlans.filter((p) => p.product_id === 'prod_freshsales');
    const targetPlan = freshsalesPlans[0]!;
    const badEv = {
      evidence_id: 'ev_bad_plan_src',
      source_id: 'src_restricted_plan',
      entity_type: 'Pricing',
      entity_id: targetPlan.pricing_id,
      field_name: 'plan_name',
      claim_value: targetPlan.plan_name,
      publication_status: 'Internal only',
    };
    modifiedCorpus.evidenceById.set(badEv.evidence_id, badEv);
    modifiedCorpus.factEvidence.push(badEv);

    const manifest = {
      version: '2.0.0',
      clearances: [],
      product_publications: [
        {
          product_id: 'prod_freshsales',
          publication_basis: 'independent_factual_reporting' as const,
          publication_decision: 'approved_for_publication' as const,
          authorization_reference: 'TEST-CHILD-OMIT',
        },
      ],
    };

    const built = buildCatalogueDataset({
      customCorpus: modifiedCorpus,
      customSourceRegister: register,
      manifestContent: manifest,
      skipFileWrite: true,
    });

    expect(built.success).toBe(true);
    expect(built.dataset.products).toHaveLength(1);
    expect(
      built.dataset.pricing_plans.some((p: { plan_name: string }) => p.plan_name === targetPlan.plan_name)
    ).toBe(false);
    expect(
      built.dataset.products[0]?.source_urls?.some((u: string) => u.includes(restrictedHostEntry.hostname))
    ).toBe(false);
  });

  it('publishes 19 Active real products with traceable sources, zero restricted keys, and honest uncertainty labels', () => {
    const products = getPublishedProducts();
    const vendors = getPublishedVendors();
    const meta = getCatalogueMetadata();

    expect(products).toHaveLength(19);
    expect(vendors).toHaveLength(19);
    expect(meta.total_products).toBe(19);
    expect(meta.total_vendors).toBe(19);
    expect(products.some((p) => p.slug === 'june')).toBe(false);

    for (const p of products) {
      expect(p.publication_basis).toBe('independent_factual_reporting');
      expect(p.source_urls?.length).toBeGreaterThan(0);
      expect(p.last_verified_date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }

    // Verify exact honest statuses preserved (no silent upgrades to Verified / confirmed)
    const zoominfoInts = getPublishedIntegrations('zoominfo');
    expect(zoominfoInts.some((i) => i.verification_status === 'Vendor-claimed')).toBe(true);
    expect(zoominfoInts.some((i) => i.verification_status === 'Unverified')).toBe(true);

    const ampIndia = getPublishedIndiaSuitability('amplitude');
    expect(ampIndia?.inr_billing_status).toBe('unknown');
    expect(ampIndia?.gst_invoice_status).toBe('unknown');

    // Verify Customer.io true older verification date is preserved (not bulk-bumped)
    const customerio = products.find((p) => p.slug === 'customer-io');
    expect(customerio?.last_verified_date).toBe('2026-11-14');

    // Verify pricing plans exist without restricted pricing_source key
    const zohoPlans = getPublishedPricingPlans('zoho-crm');
    expect(zohoPlans.length).toBeGreaterThan(0);

    // Exhaustive key scan across all 5 generated JSON files
    const catalogueDir = path.join(ROOT, 'src', 'data', 'catalogue');
    for (const file of fs.readdirSync(catalogueDir).filter((f) => f.endsWith('.json'))) {
      const content = fs.readFileSync(path.join(catalogueDir, file), 'utf8');
      for (const restrictedKey of RESTRICTED_INTERNAL_KEYS) {
        expect(content, `${file} must not leak "${restrictedKey}"`).not.toContain(`"${restrictedKey}"`);
      }
    }
  });
});
