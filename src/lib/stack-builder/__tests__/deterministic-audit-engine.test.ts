import { describe, it, expect } from 'vitest';
import {
  runDeterministicAudit,
  ENGINE_VERSION,
} from '../deterministic-audit-engine';
import {
  normalizeStackInventory,
  normalizeStringIdentifier,
  normalizeCapabilityToken,
} from '../inventory-normalization';
import {
  evaluateStackCapabilityCoverage,
  evaluateRequirementCoverage,
} from '../capability-mapping';
import { detectFunctionalOverlap } from '../functional-overlap';
import { evaluateCandidateHardConstraints } from '../hard-constraints';
import {
  calculateCandidateSuitabilityScore,
  compareSuitabilityResults,
  SCORING_CONFIG_VERSION,
} from '../suitability-scoring';
import type {
  StackInventoryItem,
  GtmRequirement,
  BusinessContext,
  BudgetConstraints,
  StackAuditInput,
} from '@/types/stack-builder';
import {
  SCENARIO_03_EXISTING_CRM_ROLE_COVERED,
  SCENARIO_08_DUPLICATE_OUTBOUND_TOOLS,
  SCENARIO_13_COMPLEMENTARY_SAME_ROLE_TOOLS,
  SCENARIO_20_EMPTY_CATALOGUE_BASELINE,
} from './fixtures/synthetic-audit-scenarios';

const BASE_BUSINESS_CONTEXT: BusinessContext = {
  business_model: 'b2b_saas',
  industry: 'Fintech',
  company_stage: 'seed',
  employee_range: '11_50',
  gtm_team_size: 5,
  primary_geography: 'hybrid_india_global',
  gtm_motion: 'outbound',
  average_deal_size: '5k_25k',
  sales_cycle: '1_to_3_months',
};

const BASE_BUDGET: BudgetConstraints = {
  max_recurring_budget: 1000,
  currency: 'USD',
  tax_inclusive: true,
  billing_preference: 'monthly',
  max_acceptable_commitment: 'annual',
  budget_flexibility: 'strict',
};

describe('Phase 4.2 Deterministic Audit Engine', () => {
  // ===========================================================================
  // 1. Inventory normalization and duplicate handling
  // ===========================================================================
  describe('1. Inventory normalization and duplicate handling', () => {
    it('normalizes product and capability identifiers consistently', () => {
      expect(normalizeStringIdentifier('  Synthetic CRM Core v2.0  ')).toBe('synthetic-crm-core-v2-0');
      expect(normalizeCapabilityToken('  Lead   Enrichment & Scoring  ')).toBe('lead enrichment & scoring');
    });

    it('merges duplicate inventory entries while preserving provenance and duplicate IDs', () => {
      const rawItems: StackInventoryItem[] = [
        {
          id: 'item-1',
          source: 'published_catalogue',
          product_slug: 'synth-crm-core',
          product_name: 'Synthetic CRM Core',
          category: 'CRM and Revenue Operations',
          status: 'optional',
          user_reported_capabilities: ['Pipeline tracking'],
          user_reported_integrations: ['Synthetic Mail'],
        },
        {
          id: 'item-2',
          source: 'published_catalogue',
          product_slug: 'synth-crm-core',
          product_name: 'Synthetic CRM Core Duplicate',
          category: 'CRM and Revenue Operations',
          status: 'essential', // Higher status
          user_reported_capabilities: ['Contact management', 'Pipeline tracking'],
          user_reported_integrations: ['Synthetic Chat'],
        },
      ];

      const result = normalizeStackInventory(rawItems);
      expect(result.raw_count).toBe(2);
      expect(result.normalized_count).toBe(1);
      expect(result.duplicates.length).toBe(1);
      expect(result.duplicates[0]?.primary_id).toBe('item-1');
      expect(result.duplicates[0]?.duplicate_ids).toEqual(['item-2']);
      expect(result.duplicates[0]?.match_reason).toBe('same_product_slug');

      const merged = result.items[0];
      expect(merged).toBeDefined();
      expect(merged?.status).toBe('essential'); // promoted
      expect(merged?.user_reported_capabilities_normalized).toEqual(['contact management', 'pipeline tracking']);
      expect(merged?.user_reported_integrations_normalized).toEqual(['synthetic chat', 'synthetic mail']);
      expect(merged?.raw_input.id).toBe('item-1');
    });
  });

  // ===========================================================================
  // 2. User-reported versus published-catalogue provenance
  // ===========================================================================
  describe('2. User-reported versus published-catalogue provenance', () => {
    it('preserves distinction between published_catalogue and user_reported items', () => {
      const rawItems: StackInventoryItem[] = [
        {
          id: 'pub-1',
          source: 'published_catalogue',
          product_slug: 'synth-prospector-pro',
          product_name: 'Synthetic Prospector Pro',
          status: 'essential',
          user_reported_capabilities: [],
          user_reported_integrations: [],
        },
        {
          id: 'usr-1',
          source: 'user_reported',
          product_slug: null,
          product_name: 'Custom Internal Scraper',
          status: 'optional',
          user_reported_capabilities: ['Scraping'],
          user_reported_integrations: [],
        },
      ];

      const result = normalizeStackInventory(rawItems);
      expect(result.items.find((i) => i.id === 'pub-1')?.source).toBe('published_catalogue');
      expect(result.items.find((i) => i.id === 'usr-1')?.source).toBe('user_reported');
      expect(result.items.find((i) => i.id === 'usr-1')?.product_slug).toBeNull();
    });
  });

  // ===========================================================================
  // 3. Covered, partially covered, not covered and unverified capabilities
  // ===========================================================================
  describe('3. Capability coverage states', () => {
    it('evaluates covered, partially covered, not covered and unverified states accurately', () => {
      const inventory = normalizeStackInventory([
        {
          id: 'inv-1',
          source: 'published_catalogue',
          product_slug: 'synth-crm-core',
          product_name: 'Synthetic CRM Core',
          status: 'essential',
          user_reported_capabilities: ['pipeline deal management'],
          user_reported_integrations: [],
        },
        {
          id: 'inv-2',
          source: 'user_reported',
          product_slug: null,
          product_name: 'Custom Dialer',
          status: 'optional',
          user_reported_capabilities: ['outbound phone dialing'],
          user_reported_integrations: [],
        },
      ]).items;

      const verifiedEvidenceMap = new Map([
        [
          'synth-crm-core',
          {
            product_slug: 'synth-crm-core',
            verified_capabilities: ['pipeline deal management'],
          },
        ],
      ]);

      const requirements: GtmRequirement[] = [
        // 1. Verified match -> covered
        {
          id: 'req-verified',
          capability: 'pipeline deal management',
          priority: 'mandatory',
          source: 'user_defined',
        },
        // 2. User-reported match -> unverified
        {
          id: 'req-unverified',
          capability: 'outbound phone dialing',
          priority: 'mandatory',
          source: 'user_defined',
        },
        // 3. Partial keyword match only -> partially_covered
        {
          id: 'req-partial',
          capability: 'outbound telephony call recording and transcription',
          priority: 'important',
          source: 'user_defined',
        },
        // 4. Zero tools match -> not_covered
        {
          id: 'req-absent',
          capability: 'visitor deanonymization and intent signals',
          priority: 'mandatory',
          source: 'user_defined',
        },
      ];

      const res = evaluateStackCapabilityCoverage(requirements, inventory, {
        verifiedEvidenceBySlug: verifiedEvidenceMap,
      });

      expect(res.coverage.find((c) => c.requirement_id === 'req-verified')?.status).toBe('covered');
      expect(res.coverage.find((c) => c.requirement_id === 'req-unverified')?.status).toBe('unverified');
      expect(res.coverage.find((c) => c.requirement_id === 'req-partial')?.status).toBe('partially_covered');
      expect(res.coverage.find((c) => c.requirement_id === 'req-absent')?.status).toBe('not_covered');

      // Gaps must include partially_covered and not_covered
      expect(res.gaps.map((g) => g.requirement_id)).toEqual(['req-absent', 'req-partial']);
    });
  });

  // ===========================================================================
  // 4. Direct, partial, complementary and unverified overlap
  // ===========================================================================
  describe('4. Functional overlap classifications', () => {
    it('detects direct overlap when tools share identical core capabilities', () => {
      const inventory = normalizeStackInventory(
        SCENARIO_08_DUPLICATE_OUTBOUND_TOOLS.input.existing_stack
      ).items;
      const overlaps = detectFunctionalOverlap(inventory);
      expect(overlaps.length).toBe(1);
      expect(overlaps[0]?.overlap_type).toBe('direct');
      expect(overlaps[0]?.shared_capabilities).toContain('email sequencing');
      expect(overlaps[0]?.retention_justification).toBeNull();
    });

    it('classifies complementary tools with explicit retention justification', () => {
      const inventory = normalizeStackInventory(
        SCENARIO_13_COMPLEMENTARY_SAME_ROLE_TOOLS.input.existing_stack
      ).items;
      const overlaps = detectFunctionalOverlap(inventory, {
        complementaryPairs: [
          {
            toolA: 'synthetic-enrich-matrix',
            toolB: 'synthetic-prospector-pro',
            rationale: 'Synergistic enrichment and direct search',
          },
        ],
      });
      expect(overlaps.length).toBe(1);
      expect(overlaps[0]?.overlap_type).toBe('complementary');
      expect(overlaps[0]?.retention_justification).toContain('Retain both');
    });

    it('classifies user-reported overlap with unverified status', () => {
      const inventory = normalizeStackInventory([
        {
          id: 'u-1',
          source: 'user_reported',
          product_name: 'Script Alpha',
          status: 'optional',
          user_reported_capabilities: ['data export', 'csv cleanup'],
          user_reported_integrations: [],
        },
        {
          id: 'u-2',
          source: 'user_reported',
          product_name: 'Script Beta',
          status: 'optional',
          user_reported_capabilities: ['data export'],
          user_reported_integrations: [],
        },
      ]).items;

      const overlaps = detectFunctionalOverlap(inventory);
      expect(overlaps.length).toBe(1);
      expect(overlaps[0]?.overlap_type).toBe('unverified');
    });
  });

  // ===========================================================================
  // 5. Missing capability evidence
  // ===========================================================================
  describe('5. Missing capability evidence', () => {
    it('reports unverified rather than false positive or confirmed absence when evidence is missing', () => {
      const inventory = normalizeStackInventory([
        {
          id: 'tool-unverified',
          source: 'user_reported',
          product_name: 'Unverified Marketing Tool',
          status: 'essential',
          user_reported_capabilities: ['abm display advertising'],
          user_reported_integrations: [],
        },
      ]).items;

      const req: GtmRequirement = {
        id: 'req-abm',
        capability: 'abm display advertising',
        priority: 'mandatory',
        source: 'user_defined',
      };

      const result = evaluateRequirementCoverage(req, inventory);
      expect(result.status).toBe('unverified');
      expect(result.notes).toContain('unverified user claim');
    });
  });

  // ===========================================================================
  // 6. Failed mandatory constraints
  // ===========================================================================
  describe('6. Failed mandatory constraints', () => {
    it('produces fail outcome when candidate exceeds budget ceiling', () => {
      const summary = evaluateCandidateHardConstraints({
        candidate: {
          product_slug: 'expensive-tool',
          product_name: 'Expensive Suite',
          monthly_cost: 2500,
          currency: 'USD',
        },
        business_context: BASE_BUSINESS_CONTEXT,
        budget: { ...BASE_BUDGET, max_recurring_budget: 1000 },
        requirements: [],
      });

      expect(summary.has_failure).toBe(true);
      expect(summary.overall_outcome).toBe('fail');
      const budgetConstraint = summary.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
      expect(budgetConstraint?.outcome).toBe('fail');
      expect(budgetConstraint?.rationale).toContain('exceeds maximum allowed budget ceiling');
    });

    it('produces fail outcome when candidate violates monthly commitment constraint', () => {
      const summary = evaluateCandidateHardConstraints({
        candidate: {
          product_slug: 'annual-only-tool',
          product_name: 'Annual Only Platform',
          monthly_cost: 500,
          annual_commitment_required: true,
        },
        business_context: BASE_BUSINESS_CONTEXT,
        budget: {
          ...BASE_BUDGET,
          billing_preference: 'monthly',
          max_acceptable_commitment: 'monthly',
        },
        requirements: [],
      });

      expect(summary.has_failure).toBe(true);
      const commitConstraint = summary.results.find((r) => r.constraint_id === 'HC_COMMITMENT_TOLERANCE');
      expect(commitConstraint?.outcome).toBe('fail');
    });
  });

  // ===========================================================================
  // 7. Unknown mandatory constraints
  // ===========================================================================
  describe('7. Unknown mandatory constraints', () => {
    it('produces requires_verification when mandatory pricing or integration is unverified', () => {
      const summary = evaluateCandidateHardConstraints({
        candidate: {
          product_slug: 'quote-only-tool',
          product_name: 'Quote Only Enterprise Tool',
          monthly_cost: null, // unknown pricing
          annual_commitment_required: null, // unknown commitment
        },
        business_context: BASE_BUSINESS_CONTEXT,
        budget: BASE_BUDGET,
        requirements: [
          {
            id: 'req-int',
            capability: 'Sync',
            priority: 'mandatory',
            source: 'user_defined',
            required_integration: {
              target_tool_name: 'Custom ERP',
              acceptable_mechanisms: ['native'],
            },
          },
        ],
      });

      expect(summary.has_failure).toBe(false);
      expect(summary.has_unverified).toBe(true);
      expect(summary.overall_outcome).toBe('requires_verification');

      const budgetConstraint = summary.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
      expect(budgetConstraint?.outcome).toBe('requires_verification');

      const intConstraint = summary.results.find((r) => r.constraint_id === 'HC_MANDATORY_INTEGRATIONS');
      expect(intConstraint?.outcome).toBe('requires_verification');
    });
  });

  // ===========================================================================
  // 8. Not-applicable constraints
  // ===========================================================================
  describe('8. Not-applicable constraints', () => {
    it('sets HC_INDIA_REGULATORY_FIT to not_applicable for non-India domestic context', () => {
      const summary = evaluateCandidateHardConstraints({
        candidate: {
          product_slug: 'us-tool',
          product_name: 'US Focused Tool',
          monthly_cost: 100,
        },
        business_context: {
          ...BASE_BUSINESS_CONTEXT,
          primary_geography: 'global_us_eu',
        },
        budget: BASE_BUDGET,
        requirements: [],
      });

      const indiaConstraint = summary.results.find((r) => r.constraint_id === 'HC_INDIA_REGULATORY_FIT');
      expect(indiaConstraint?.outcome).toBe('not_applicable');
    });

    it('sets HC_MANDATORY_INTEGRATIONS to not_applicable when no mandatory integration is requested', () => {
      const summary = evaluateCandidateHardConstraints({
        candidate: {
          product_slug: 'standard-tool',
          product_name: 'Standard Tool',
          monthly_cost: 100,
        },
        business_context: BASE_BUSINESS_CONTEXT,
        budget: BASE_BUDGET,
        requirements: [
          {
            id: 'req-1',
            capability: 'Contact search',
            priority: 'mandatory',
            source: 'user_defined',
          },
        ],
      });

      const intConstraint = summary.results.find((r) => r.constraint_id === 'HC_MANDATORY_INTEGRATIONS');
      expect(intConstraint?.outcome).toBe('not_applicable');
    });
  });

  // ===========================================================================
  // 9. Weighted scoring with complete evidence
  // ===========================================================================
  describe('9. Weighted scoring with complete evidence', () => {
    it('computes exact weighted score across all 5 dimensions', () => {
      // Functional: 80 * 0.30 = 24.0
      // Integration: 90 * 0.25 = 22.5
      // Budget: 70 * 0.20 = 14.0
      // Stage: 85 * 0.15 = 12.75
      // India: 100 * 0.10 = 10.0
      // Total = 24.0 + 22.5 + 14.0 + 12.75 + 10.0 = 83.25
      const res = calculateCandidateSuitabilityScore({
        candidate_product_slug: 'synth-complete',
        functional_fit: { score: 80, evidence_status: 'sufficient', total_signals: 5, verified_signals: 5 },
        integration_compatibility: { score: 90, evidence_status: 'sufficient', total_signals: 4, verified_signals: 4 },
        budget_fit: { score: 70, evidence_status: 'sufficient', total_signals: 3, verified_signals: 3 },
        company_stage_fit: { score: 85, evidence_status: 'sufficient', total_signals: 2, verified_signals: 2 },
        india_market_suitability: { score: 100, evidence_status: 'sufficient', total_signals: 2, verified_signals: 2 },
      });

      expect(res.weighted_total).toBe(83.25);
      expect(res.status).toBe('evaluated');
      expect(res.scored_dimensions_count).toBe(5);
    });
  });

  // ===========================================================================
  // 10. Weighted scoring with partial evidence
  // ===========================================================================
  describe('10. Weighted scoring with partial evidence', () => {
    it('re-normalizes weights over active dimensions without treating missing evidence as zero', () => {
      // Functional (0.30) = 80 -> active
      // Integration (0.25) = null -> EXCLUDED from denominator
      // Budget (0.20) = 60 -> active
      // Stage (0.15) = 80 -> active
      // India (0.10) = null -> EXCLUDED from denominator
      // Active weight sum = 0.30 + 0.20 + 0.15 = 0.65
      // Functional weight = 0.30 / 0.65 = 0.4615... * 80 = 36.923
      // Budget weight = 0.20 / 0.65 = 0.3077... * 60 = 18.462
      // Stage weight = 0.15 / 0.65 = 0.2307... * 80 = 18.462
      // Expected total = 36.923 + 18.462 + 18.462 = 73.85
      const res = calculateCandidateSuitabilityScore({
        candidate_product_slug: 'synth-partial-evidence',
        functional_fit: { score: 80, evidence_status: 'sufficient', total_signals: 5, verified_signals: 4 },
        integration_compatibility: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        budget_fit: { score: 60, evidence_status: 'sufficient', total_signals: 2, verified_signals: 2 },
        company_stage_fit: { score: 80, evidence_status: 'sufficient', total_signals: 2, verified_signals: 2 },
        india_market_suitability: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
      });

      expect(res.weighted_total).toBe(73.85);
      expect(res.scored_dimensions_count).toBe(3);
      expect(res.actual_normalized_weights.functional_fit).toBe(0.46);
      expect(res.actual_normalized_weights.integration_compatibility).toBe(0);
      expect(res.status).toBe('evaluated'); // 3 of 5 is 60% completeness >= 40%
    });
  });

  // ===========================================================================
  // 11. No usable scoring evidence
  // ===========================================================================
  describe('11. No usable scoring evidence', () => {
    it('sets weighted_total to null and status to requires_verification when all dimensions are missing', () => {
      const res = calculateCandidateSuitabilityScore({
        candidate_product_slug: 'synth-no-evidence',
        functional_fit: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        integration_compatibility: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        budget_fit: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        company_stage_fit: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        india_market_suitability: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
      });

      expect(res.weighted_total).toBeNull();
      expect(res.status).toBe('requires_verification');
      expect(res.scored_dimensions_count).toBe(0);
    });

    it('sets status to requires_verification when completeness ratio is below 40% (only 1 dimension)', () => {
      const res = calculateCandidateSuitabilityScore({
        candidate_product_slug: 'synth-1-dim',
        functional_fit: { score: 90, evidence_status: 'sufficient', total_signals: 3, verified_signals: 3 },
        integration_compatibility: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        budget_fit: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        company_stage_fit: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
        india_market_suitability: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
      });

      expect(res.weighted_total).toBe(90);
      expect(res.scored_dimensions_count).toBe(1);
      // Below 40% completeness (1/5 = 20%) -> requires_verification
      expect(res.status).toBe('requires_verification');
    });
  });

  // ===========================================================================
  // 12. Evidence coverage calculation
  // ===========================================================================
  describe('12. Evidence coverage calculation', () => {
    it('reports signal totals, verified counts and ratios per dimension', () => {
      const res = calculateCandidateSuitabilityScore({
        candidate_product_slug: 'synth-signals',
        functional_fit: { score: 80, evidence_status: 'sufficient', total_signals: 10, verified_signals: 8 },
        integration_compatibility: { score: 70, evidence_status: 'partial', total_signals: 5, verified_signals: 2 },
        budget_fit: { score: 100, evidence_status: 'sufficient', total_signals: 2, verified_signals: 2 },
        company_stage_fit: { score: 60, evidence_status: 'partial', total_signals: 3, verified_signals: 1 },
        india_market_suitability: { score: null, evidence_status: 'insufficient', total_signals: 4, verified_signals: 0 },
      });

      const funcComp = res.evidence_completeness.find((e) => e.dimension === 'functional_fit');
      expect(funcComp?.total_signals).toBe(10);
      expect(funcComp?.verified_signals).toBe(8);
      expect(funcComp?.completeness_ratio).toBe(0.8);
      expect(funcComp?.status).toBe('sufficient');

      const indiaComp = res.evidence_completeness.find((e) => e.dimension === 'india_market_suitability');
      expect(indiaComp?.completeness_ratio).toBe(0);
      expect(indiaComp?.status).toBe('insufficient');
    });
  });

  // ===========================================================================
  // 13. Stable tie-breaking and ordering
  // ===========================================================================
  describe('13. Stable tie-breaking and ordering', () => {
    it('breaks ties deterministically using status, score, evidence completeness, then slug', () => {
      const baseEval = {
        score: 85,
        evidence_status: 'sufficient' as const,
        total_signals: 5,
        verified_signals: 5,
      };

      const candA = calculateCandidateSuitabilityScore({
        candidate_product_slug: 'tool-z-zebra',
        functional_fit: baseEval,
        integration_compatibility: baseEval,
        budget_fit: baseEval,
        company_stage_fit: baseEval,
        india_market_suitability: baseEval,
      });

      const candB = calculateCandidateSuitabilityScore({
        candidate_product_slug: 'tool-a-alpha',
        functional_fit: baseEval,
        integration_compatibility: baseEval,
        budget_fit: baseEval,
        company_stage_fit: baseEval,
        india_market_suitability: baseEval,
      });

      // Both have identical score 85 and identical 5 scored dimensions.
      // Must break tie alphabetically by slug: tool-a-alpha before tool-z-zebra
      const list = [candA, candB];
      list.sort(compareSuitabilityResults);
      expect(list[0]?.candidate_product_slug).toBe('tool-a-alpha');
      expect(list[1]?.candidate_product_slug).toBe('tool-z-zebra');
    });
  });

  // ===========================================================================
  // 14. Repeatability for identical inputs
  // ===========================================================================
  describe('14. Repeatability for identical inputs', () => {
    it('produces byte-for-byte identical audit outputs when executed multiple times', () => {
      const input: StackAuditInput = {
        business_context: BASE_BUSINESS_CONTEXT,
        existing_stack: SCENARIO_03_EXISTING_CRM_ROLE_COVERED.input.existing_stack,
        requirements: SCENARIO_03_EXISTING_CRM_ROLE_COVERED.input.requirements,
        budget: BASE_BUDGET,
      };

      const run1 = runDeterministicAudit(input, { auditId: 'audit-run-fixed' });
      const run2 = runDeterministicAudit(input, { auditId: 'audit-run-fixed' });

      expect(JSON.stringify(run1)).toBe(JSON.stringify(run2));
      expect(run1.engine_version).toBe(ENGINE_VERSION);
      expect(run1.scoring_config_version).toBe(SCORING_CONFIG_VERSION);
    });
  });

  // ===========================================================================
  // 15. Empty published catalogue
  // ===========================================================================
  describe('15. Empty published catalogue baseline', () => {
    it('executes cleanly against an empty published catalogue without crashing or fabricating products', () => {
      const input: StackAuditInput = {
        business_context: BASE_BUSINESS_CONTEXT,
        existing_stack: SCENARIO_20_EMPTY_CATALOGUE_BASELINE.input.existing_stack,
        requirements: SCENARIO_20_EMPTY_CATALOGUE_BASELINE.input.requirements,
        budget: BASE_BUDGET,
      };

      const result = runDeterministicAudit(input);
      expect(result.candidate_evaluations.length).toBe(0);
      expect(result.ranked_candidates.length).toBe(0);
      expect(result.inventory_summary.total_tools).toBe(1);
      expect(result.inventory_summary.published_catalogue_tools).toBe(0);
      expect(result.inventory_summary.user_reported_tools).toBe(1);
      expect(result.evidence_limitations.some((l) => l.includes('0 cleared products'))).toBe(true);
    });
  });

  // ===========================================================================
  // 16. User-reported capabilities not becoming verified
  // ===========================================================================
  describe('16. User-reported capabilities provenance integrity', () => {
    it('does not promote user-reported capabilities into verified evidence', () => {
      const inventory = normalizeStackInventory([
        {
          id: 'unverified-crm',
          source: 'user_reported',
          product_name: 'Custom User CRM',
          status: 'essential',
          user_reported_capabilities: ['enterprise revenue forecasting'],
          user_reported_integrations: [],
        },
      ]).items;

      const req: GtmRequirement = {
        id: 'req-forecasting',
        capability: 'enterprise revenue forecasting',
        priority: 'mandatory',
        source: 'user_defined',
      };

      const coverage = evaluateRequirementCoverage(req, inventory);
      expect(coverage.status).toBe('unverified');
      expect(coverage.notes).toContain('unverified user claim');
      expect(coverage.notes).not.toContain('Verified in catalogue');
    });
  });

  // ===========================================================================
  // 17. User-reported integrations not becoming verified
  // ===========================================================================
  describe('17. User-reported integrations provenance integrity', () => {
    it('preserves user-reported integrations explicitly as unverified user inputs', () => {
      const item: StackInventoryItem = {
        id: 'user-tool-ints',
        source: 'user_reported',
        product_name: 'Custom Prospector',
        status: 'optional',
        user_reported_capabilities: [],
        user_reported_integrations: ['Internal CRM API v3'],
      };

      const normalized = normalizeStackInventory([item]).items[0];
      expect(normalized).toBeDefined();
      expect(normalized?.source).toBe('user_reported');
      expect(normalized?.user_reported_integrations).toEqual(['Internal CRM API v3']);
      expect(normalized?.user_reported_integrations_normalized).toEqual(['internal crm api v3']);
    });
  });

  // ===========================================================================
  // 18. No inference from category or product name
  // ===========================================================================
  describe('18. No capability inference from category or product name', () => {
    it('does not mark a requirement covered based purely on product category or name', () => {
      const inventory = normalizeStackInventory([
        {
          id: 'inv-cat-only',
          source: 'published_catalogue',
          product_slug: 'synth-crm-core',
          product_name: 'Synthetic CRM Core Enterprise Suite',
          category: 'CRM and Revenue Operations',
          status: 'essential',
          user_reported_capabilities: [], // Zero capabilities listed
          user_reported_integrations: [],
        },
      ]).items;

      const req: GtmRequirement = {
        id: 'req-pipeline',
        capability: 'Pipeline management and deal tracking',
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
        source: 'user_defined',
      };

      // Even though product category matches requirement category,
      // and product name says 'CRM', coverage must be not_covered because evidence is absent!
      const coverage = evaluateRequirementCoverage(req, inventory);
      expect(coverage.status).toBe('not_covered');
    });
  });

  // ===========================================================================
  // 19. Invalid or inconsistent input handling
  // ===========================================================================
  describe('19. Invalid or inconsistent input handling', () => {
    it('throws validation error when input fails schema constraints', () => {
      const invalidInput = {
        business_context: {
          ...BASE_BUSINESS_CONTEXT,
          gtm_team_size: -5, // Invalid negative team size
        },
        existing_stack: [],
        requirements: [],
        budget: BASE_BUDGET,
      };

      expect(() => runDeterministicAudit(invalidInput as unknown as StackAuditInput)).toThrow();
    });
  });

  // ===========================================================================
  // 20. Separation of hard-constraint outcomes from weighted scores
  // ===========================================================================
  describe('20. Separation of hard-constraint outcomes from weighted scores', () => {
    it('marks candidate as ineligible when hard constraint fails even if suitability score is 95+', () => {
      const scoringRes = calculateCandidateSuitabilityScore({
        candidate_product_slug: 'synth-violator',
        has_hard_constraint_failure: true, // Failed budget ceiling constraint
        functional_fit: { score: 98, evidence_status: 'sufficient', total_signals: 5, verified_signals: 5 },
        integration_compatibility: { score: 95, evidence_status: 'sufficient', total_signals: 4, verified_signals: 4 },
        budget_fit: { score: 100, evidence_status: 'sufficient', total_signals: 3, verified_signals: 3 },
        company_stage_fit: { score: 95, evidence_status: 'sufficient', total_signals: 2, verified_signals: 2 },
        india_market_suitability: { score: 90, evidence_status: 'sufficient', total_signals: 2, verified_signals: 2 },
      });

      // Weighted total is 96.4, BUT status is ineligible because a hard constraint failed
      expect(scoringRes.weighted_total).toBe(96.4);
      expect(scoringRes.status).toBe('ineligible');
    });

    it('integrates hard constraint failure and scoring within runDeterministicAudit', () => {
      const input: StackAuditInput = {
        business_context: BASE_BUSINESS_CONTEXT,
        existing_stack: [],
        requirements: [],
        budget: { ...BASE_BUDGET, max_recurring_budget: 100 },
      };

      const highCostCandidate = {
        product_slug: 'expensive-high-performer',
        product_name: 'Expensive High Performer',
        monthly_cost: 500, // Exceeds budget 100
      };

      const candidateScoring = {
        candidate_product_slug: 'expensive-high-performer',
        functional_fit: { score: 95, evidence_status: 'sufficient' as const, total_signals: 5, verified_signals: 5 },
        integration_compatibility: { score: 90, evidence_status: 'sufficient' as const, total_signals: 4, verified_signals: 4 },
        budget_fit: { score: 20, evidence_status: 'sufficient' as const, total_signals: 2, verified_signals: 2 },
        company_stage_fit: { score: 90, evidence_status: 'sufficient' as const, total_signals: 2, verified_signals: 2 },
        india_market_suitability: { score: 85, evidence_status: 'sufficient' as const, total_signals: 2, verified_signals: 2 },
      };

      const audit = runDeterministicAudit(input, {
        candidatePool: [highCostCandidate],
        candidateScoringPool: [candidateScoring],
      });

      expect(audit.candidate_evaluations.length).toBe(1);
      const evalItem = audit.candidate_evaluations[0];
      expect(evalItem).toBeDefined();
      expect(evalItem?.hard_constraints.overall_outcome).toBe('fail');
      expect(evalItem?.suitability_score?.status).toBe('ineligible');
    });
  });
});
