import { describe, it, expect } from 'vitest';
import { calculateCandidateSuitabilityScore } from '../suitability-scoring';

describe('Evidence Coverage Transparency', () => {
  describe('sufficient evidence across all five areas', () => {
    it('reports 5 sufficient areas when all dimensions have sufficient evidence', () => {
      const res = calculateCandidateSuitabilityScore({
        candidate_product_slug: 'synth-complete',
        functional_fit: { score: 80, evidence_status: 'sufficient', total_signals: 5, verified_signals: 5 },
        integration_compatibility: { score: 90, evidence_status: 'sufficient', total_signals: 4, verified_signals: 4 },
        budget_fit: { score: 70, evidence_status: 'sufficient', total_signals: 3, verified_signals: 3 },
        company_stage_fit: { score: 85, evidence_status: 'sufficient', total_signals: 2, verified_signals: 2 },
        india_market_suitability: { score: 100, evidence_status: 'sufficient', total_signals: 2, verified_signals: 2 },
      });

      expect(res.sufficient_evidence_areas).toBe(5);
      expect(res.evidence_coverage_label).toBe('5 of 5 areas have sufficient evidence');
      expect(res.status).toBe('evaluated');
      expect(res.weighted_total).not.toBeNull();
    });
  });

  describe('evidence in only two of five areas', () => {
    it('reports 2 sufficient areas and "Not enough evidence" label', () => {
      const res = calculateCandidateSuitabilityScore({
        candidate_product_slug: 'synth-partial',
        functional_fit: { score: 80, evidence_status: 'sufficient', total_signals: 5, verified_signals: 5 },
        integration_compatibility: { score: 90, evidence_status: 'sufficient', total_signals: 4, verified_signals: 4 },
        budget_fit: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        company_stage_fit: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        india_market_suitability: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
      });

      expect(res.sufficient_evidence_areas).toBe(2);
      expect(res.evidence_coverage_label).toBe('Not enough evidence');
      expect(res.scored_dimensions_count).toBe(2);
      expect(res.total_dimensions_count).toBe(5);
    });

    it('does not display 100/100 as fully supported when only 2 of 5 areas have sufficient evidence', () => {
      const res = calculateCandidateSuitabilityScore({
        candidate_product_slug: 'synth-two-areas',
        functional_fit: { score: 100, evidence_status: 'sufficient', total_signals: 5, verified_signals: 5 },
        integration_compatibility: { score: 100, evidence_status: 'sufficient', total_signals: 4, verified_signals: 4 },
        budget_fit: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        company_stage_fit: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        india_market_suitability: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
      });

      // Weighted total may be 100 from the two sufficient areas, but evidence coverage
      // must be transparently reported as insufficient
      expect(res.weighted_total).toBe(100);
      expect(res.sufficient_evidence_areas).toBe(2);
      expect(res.evidence_coverage_label).toBe('Not enough evidence');
      expect(res.scored_dimensions_count).toBe(2);
      expect(res.total_dimensions_count).toBe(5);
    });
  });

  describe('missing and unknown evidence', () => {
    it('reports 0 sufficient areas when all evidence is missing', () => {
      const res = calculateCandidateSuitabilityScore({
        candidate_product_slug: 'synth-no-evidence',
        functional_fit: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        integration_compatibility: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        budget_fit: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        company_stage_fit: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        india_market_suitability: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
      });

      expect(res.sufficient_evidence_areas).toBe(0);
      expect(res.evidence_coverage_label).toBe('Not enough evidence');
      expect(res.weighted_total).toBeNull();
      expect(res.status).toBe('requires_verification');
    });

    it('treats partial evidence as not sufficient for coverage label', () => {
      const res = calculateCandidateSuitabilityScore({
        candidate_product_slug: 'synth-partial-only',
        functional_fit: { score: 80, evidence_status: 'partial', total_signals: 5, verified_signals: 3 },
        integration_compatibility: { score: 90, evidence_status: 'partial', total_signals: 4, verified_signals: 2 },
        budget_fit: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        company_stage_fit: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        india_market_suitability: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
      });

      // Partial evidence counts as scored (verified_signals > 0) but not as sufficient
      expect(res.sufficient_evidence_areas).toBe(0);
      expect(res.evidence_coverage_label).toBe('Not enough evidence');
      expect(res.scored_dimensions_count).toBe(2);
    });

    it('does not treat unknown evidence as a positive match', () => {
      const res = calculateCandidateSuitabilityScore({
        candidate_product_slug: 'synth-unknown',
        functional_fit: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        integration_compatibility: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        budget_fit: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        company_stage_fit: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        india_market_suitability: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
      });

      // Even though scores are 100, insufficient evidence means no contribution
      expect(res.sufficient_evidence_areas).toBe(0);
      expect(res.weighted_total).toBeNull();
      expect(res.status).toBe('requires_verification');
    });
  });

  describe('three of five areas sufficient', () => {
    it('reports 3 sufficient areas and "Not enough evidence" label', () => {
      const res = calculateCandidateSuitabilityScore({
        candidate_product_slug: 'synth-three',
        functional_fit: { score: 80, evidence_status: 'sufficient', total_signals: 5, verified_signals: 5 },
        integration_compatibility: { score: 90, evidence_status: 'sufficient', total_signals: 4, verified_signals: 4 },
        budget_fit: { score: 70, evidence_status: 'sufficient', total_signals: 3, verified_signals: 3 },
        company_stage_fit: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        india_market_suitability: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
      });

      expect(res.sufficient_evidence_areas).toBe(3);
      expect(res.evidence_coverage_label).toBe('Not enough evidence');
      expect(res.scored_dimensions_count).toBe(3);
      expect(res.status).toBe('evaluated');
    });
  });

  describe('four of five areas sufficient', () => {
    it('reports 4 sufficient areas and "Not enough evidence" label', () => {
      const res = calculateCandidateSuitabilityScore({
        candidate_product_slug: 'synth-four',
        functional_fit: { score: 80, evidence_status: 'sufficient', total_signals: 5, verified_signals: 5 },
        integration_compatibility: { score: 90, evidence_status: 'sufficient', total_signals: 4, verified_signals: 4 },
        budget_fit: { score: 70, evidence_status: 'sufficient', total_signals: 3, verified_signals: 3 },
        company_stage_fit: { score: 85, evidence_status: 'sufficient', total_signals: 2, verified_signals: 2 },
        india_market_suitability: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
      });

      expect(res.sufficient_evidence_areas).toBe(4);
      expect(res.evidence_coverage_label).toBe('Not enough evidence');
      expect(res.scored_dimensions_count).toBe(4);
      expect(res.status).toBe('evaluated');
    });
  });
});
