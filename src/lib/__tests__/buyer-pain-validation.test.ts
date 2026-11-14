import { describe, it, expect } from 'vitest';
import path from 'path';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { validateBuyerPainDataset, parseCanonicalDataDictionary } = require('../../../scripts/validate_buyer_pain_pilot');

describe('Phase 1.3.2 Public Buyer-Pain Pilot Dataset Validation', () => {
  const baseDir = path.resolve(__dirname, '../../..');
  const dictPath = path.join(baseDir, 'docs', 'RESEARCH_DATA_DICTIONARY.md');

  it('validates canonical buyer-pain pilot dataset successfully with zero errors', () => {
    const result = validateBuyerPainDataset(baseDir);
    expect(result.passed).toBe(true);
    expect(result.errors).toHaveLength(0);
    expect(result.stats.signals).toBe(30);
    expect(result.stats.distinctProblemCategories).toBe(7);
    expect(result.stats.distinctSourceTypes).toBe(4);
    expect(result.stats.distinctGeographicScopes).toBe(2);
    expect(result.stats.distinctEvidenceClassifications).toBe(4);
    expect(result.stats.confidenceDistribution.High).toBe(18);
    expect(result.stats.confidenceDistribution.Medium).toBe(11);
    expect(result.stats.confidenceDistribution.Low).toBe(1);
    expect(result.stats.confidenceDistribution.Unknown).toBe(0);
    expect(result.stats.evidenceSources).toBe(30);
    expect(result.stats.factEvidenceClaims).toBe(30);
    expect(result.stats.recurrenceThemes).toBe(5);
    expect(result.stats.clusteredSignals).toBe(25);
    expect(result.stats.unclusteredSignals).toBe(5);
  });

  it('verifies canonical taxonomy drift protection from Data Dictionary', () => {
    const enums = parseCanonicalDataDictionary(dictPath);
    expect(enums.categories.size).toBe(6);
    expect(enums.problemCategories.has('CRM and Revenue Operations')).toBe(true);
    expect(enums.problemCategories.has('Prospecting and Enrichment')).toBe(true);
    expect(enums.problemCategories.has('Sales Engagement and Outbound')).toBe(true);
    expect(enums.problemCategories.has('Marketing Automation and ABM')).toBe(true);
    expect(enums.problemCategories.has('Workflow Automation')).toBe(true);
    expect(enums.problemCategories.has('Analytics and Attribution')).toBe(true);
    expect(enums.problemCategories.has('Cross-Category / Unclassified')).toBe(true);
    expect(enums.claimTypes.has('public_buyer_pain')).toBe(true);
    expect(enums.entityTypes.has('PublicBuyerPain')).toBe(true);
    expect(enums.sourceCategories.has('Public Buyer Pain')).toBe(true);
    expect(enums.geographicScopes.has('India-specific')).toBe(true);
    expect(enums.geographicScopes.has('Global or unspecified')).toBe(true);
    expect(enums.evidenceClassifications.has('Buyer-reported operational problem')).toBe(true);
    expect(enums.evidenceClassifications.has('Technical defect or limitation')).toBe(true);
    expect(enums.evidenceClassifications.has('Architectural or practitioner discussion')).toBe(true);
    expect(enums.evidenceClassifications.has('Regulatory or policy context')).toBe(true);
  });

  it('detects invalid problem_category', () => {
    const canonical = validateBuyerPainDataset(baseDir);
    expect(canonical.passed).toBe(true);

    const result = validateBuyerPainDataset(baseDir, {
      signals: [
        {
          pain_signal_id: 'bps_test_001',
          evidence_classification: 'Buyer-reported operational problem',
          problem_category: 'NonExistent Problem Category',
          problem_summary: 'Test problem summary.',
          affected_workflow: 'Lead Routing',
          affected_product_name: null,
          affected_product_category: null,
          source_type: 'Community Discussion Forum',
          geographic_scope: 'Global or unspecified',
          explicit_reported_impact: 'Test impact',
          source_url: 'https://community.hubspot.com/t/how-to-un-merge-contacts/14028',
          source_date: null,
          observation_date: '2026-11-14',
          confidence: 'High',
          limitations: 'Test limitations disclaimer with sufficient length.',
          publication_status: 'Internal only'
        }
      ]
    });
    expect(result.passed).toBe(false);
    expect(result.errors.some((e: string) => e.includes('invalid problem_category'))).toBe(true);
  });

  it('detects email and phone PII pattern leaks', () => {
    const emailResult = validateBuyerPainDataset(baseDir, {
      signals: [
        {
          pain_signal_id: 'bps_test_pii_001',
          evidence_classification: 'Buyer-reported operational problem',
          problem_category: 'Workflow Automation',
          problem_summary: 'Reported by engineer user@techcorp.in on forum.',
          affected_workflow: 'Webhook Delivery',
          affected_product_name: null,
          affected_product_category: null,
          source_type: 'Community Discussion Forum',
          geographic_scope: 'Global or unspecified',
          explicit_reported_impact: 'Data loss',
          source_url: 'https://community.hubspot.com/t/how-to-un-merge-contacts/14028',
          source_date: null,
          observation_date: '2026-11-14',
          confidence: 'High',
          limitations: 'Test limitations disclaimer with sufficient length.',
          publication_status: 'Internal only'
        }
      ]
    });
    expect(emailResult.passed).toBe(false);
    expect(emailResult.errors.some((e: string) => e.includes('PII Alert: Email address detected'))).toBe(true);
  });

  it('rejects non-internal publication status', () => {
    const result = validateBuyerPainDataset(baseDir, {
      signals: [
        {
          pain_signal_id: 'bps_test_pub_001',
          evidence_classification: 'Buyer-reported operational problem',
          problem_category: 'Workflow Automation',
          problem_summary: 'Test summary.',
          affected_workflow: 'Webhook Delivery',
          affected_product_name: null,
          affected_product_category: null,
          source_type: 'Community Discussion Forum',
          geographic_scope: 'Global or unspecified',
          explicit_reported_impact: 'Data loss',
          source_url: 'https://community.hubspot.com/t/how-to-un-merge-contacts/14028',
          source_date: null,
          observation_date: '2026-11-14',
          confidence: 'High',
          limitations: 'Test limitations disclaimer with sufficient length.',
          publication_status: 'Approved for publication'
        }
      ]
    });
    expect(result.passed).toBe(false);
    expect(result.errors.some((e: string) => e.includes('publication_status must be \'Internal only\''))).toBe(true);
  });
});
