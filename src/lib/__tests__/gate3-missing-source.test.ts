import { describe, it, expect } from 'vitest';
import { validateGovernanceManifest } from '@/lib/governance/manifest';
import { loadSourceRegister } from '@/lib/governance/source_register';
import { loadAllResearchData } from '@/lib/normalization/research_normalizer';
import { VALID_ENTITY_FIELDS } from '@/lib/governance/manifest';

describe('Security Acceptance Gate 3: Missing Source Reference Rejection', () => {
  const register = loadSourceRegister();
  const corpus = loadAllResearchData();

  const context = {
    knownEntityIds: {
      product: new Set(corpus.products.map((p) => p.product_id).concat(corpus.products.map((p) => p.slug))),
      vendor: new Set(corpus.vendors.map((v) => v.vendor_id).concat(corpus.vendors.map((v) => v.slug))),
      pricing_plan: new Set(corpus.pricingPlans.map((pr) => pr.pricing_id)),
      integration: new Set(corpus.integrations.map((int) => int.integration_id)),
      india_suitability: new Set(corpus.indiaSuitability.map((ind) => ind.product_id)),
    },
    knownFieldsByEntity: VALID_ENTITY_FIELDS,
    evidenceMap: new Map(
      corpus.factEvidence.map((ev) => {
        const src = corpus.sourceById.get(ev.source_id);
        return [
          ev.evidence_id,
          {
            evidence_id: ev.evidence_id,
            source_id: ev.source_id,
            exact_source_url: src?.exact_source_url || '',
            hostname: src?.hostname || '',
          },
        ];
      })
    ),
    sourceRegister: register,
  };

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
    expect(res.errors[0]).toContain("Nonexistent evidence reference 'nonexistent_evidence_id_99999'");
  });

  it('rejects clearances supported by unregistered source hostnames', () => {
    // Inject a fake evidence item pointing to an unregistered hostname
    const modifiedContext = {
      ...context,
      evidenceMap: new Map(context.evidenceMap),
    };
    modifiedContext.evidenceMap.set('ev_unregistered', {
      evidence_id: 'ev_unregistered',
      source_id: 'src_fake',
      exact_source_url: 'https://unregistered-foreign-domain.com/data',
      hostname: 'unregistered-foreign-domain.com',
    });

    const manifest = {
      version: '1.0.0',
      clearances: [
        {
          entity_type: 'product',
          entity_id: 'prod_freshsales',
          field_name: 'name',
          publication_decision: 'approved_for_publication',
          evidence_references: ['ev_unregistered'],
          authorization_reference: 'AUTH-TEST-UNREG',
        },
      ],
    };

    const res = validateGovernanceManifest(manifest, modifiedContext);
    expect(res.valid).toBe(false);
    expect(res.errors[0]).toContain('Unregistered source hostname');
  });

  it('rejects clearances when evidence hostname mismatches parsed URL hostname', () => {
    const modifiedContext = {
      ...context,
      evidenceMap: new Map(context.evidenceMap),
    };
    modifiedContext.evidenceMap.set('ev_mismatch', {
      evidence_id: 'ev_mismatch',
      source_id: 'src_mismatch',
      exact_source_url: 'https://www.zoho.com/crm/pricing.html',
      hostname: 'www.different-domain.com', // Mismatch with parsed zoho.com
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

    const res = validateGovernanceManifest(manifest, modifiedContext);
    expect(res.valid).toBe(false);
    expect(res.errors[0]).toContain('Source hostname mismatch');
  });
});
