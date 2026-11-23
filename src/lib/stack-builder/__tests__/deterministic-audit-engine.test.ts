import { describe, it, expect, vi } from 'vitest';
import * as catalogue from '@/lib/data/catalogue';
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
  VerifiedProductEvidenceSchema,
} from '../capability-mapping';
import { detectFunctionalOverlap } from '../functional-overlap';
import {
  evaluateCandidateHardConstraints,
  CandidateEvaluationDataSchema,
} from '../hard-constraints';
import {
  calculateCandidateSuitabilityScore,
  compareSuitabilityResults,
  SCORING_CONFIG_VERSION,
  DimensionEvaluationSchema,
  SuitabilityWeightsValidationSchema,
} from '../suitability-scoring';
import type { PublicProduct, PublicPricingPlan, PublicIntegration } from '@/types/catalogue';
import type {
  StackInventoryItem,
  GtmRequirement,
  BusinessContext,
  BudgetConstraints,
  StackAuditInput,
} from '@/types/stack-builder';
import {
  SCENARIO_03_EXISTING_CRM_ROLE_COVERED,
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
            verified_capabilities: [
              'pipeline deal management',
              'telephony call recording', // verified capability providing partial match for req-partial
            ],
            explicitly_absent_capabilities: ['visitor deanonymization and intent signals'],
            evidence_status: 'sufficient' as const,
            evidence_source_references: ['docs:v1'],
          },
        ],
      ]);

      const requirements: GtmRequirement[] = [
        // 1. Verified sufficient match -> covered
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
        // 3. Partial keyword match via verified catalogue evidence -> partially_covered
        {
          id: 'req-partial',
          capability: 'outbound telephony call recording and transcription',
          priority: 'important',
          source: 'user_defined',
        },
        // 4. Verified explicit absence -> not_covered
        {
          id: 'req-absent',
          capability: 'visitor deanonymization and intent signals',
          priority: 'mandatory',
          source: 'user_defined',
        },
        // 5. Missing evidence in catalogue -> unverified (absence NOT inferred)
        {
          id: 'req-missing-evidence',
          capability: 'automated generative proposal builder',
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
      expect(res.coverage.find((c) => c.requirement_id === 'req-missing-evidence')?.status).toBe('unverified');

      // Gaps must include partially_covered and not_covered (sorted by priority mandatory before important)
      expect(res.gaps.map((g) => g.requirement_id)).toEqual(['req-absent', 'req-partial']);
    });
  });

  // ===========================================================================
  // 4. Direct, partial, complementary and unverified overlap
  // ===========================================================================
  describe('4. Functional overlap classifications', () => {
    it('detects direct overlap when verified catalogue evidence confirms shared capabilities', () => {
      const toolA = {
        id: 'out-1',
        source: 'published_catalogue' as const,
        product_slug: 'synth-outreach-1',
        product_name: 'Synthetic Outreach Alpha',
        category: 'Sales Engagement and Outbound' as const,
        status: 'essential' as const,
        user_reported_capabilities: [],
        user_reported_integrations: [],
      };
      const toolB = {
        id: 'out-2',
        source: 'published_catalogue' as const,
        product_slug: 'synth-outreach-2',
        product_name: 'Synthetic Outreach Beta',
        category: 'Sales Engagement and Outbound' as const,
        status: 'optional' as const,
        user_reported_capabilities: [],
        user_reported_integrations: [],
      };
      const inventory = normalizeStackInventory([toolA, toolB]).items;
      const verifiedEvidenceBySlug = new Map([
        [
          'synth-outreach-1',
          {
            product_slug: 'synth-outreach-1',
            verified_capabilities: ['email sequencing', 'automated follow-ups'],
            explicitly_absent_capabilities: [],
            evidence_status: 'sufficient' as const,
            evidence_source_references: [],
          },
        ],
        [
          'synth-outreach-2',
          {
            product_slug: 'synth-outreach-2',
            verified_capabilities: ['email sequencing', 'automated follow-ups'],
            explicitly_absent_capabilities: [],
            evidence_status: 'sufficient' as const,
            evidence_source_references: [],
          },
        ],
      ]);

      const overlaps = detectFunctionalOverlap(inventory, { verifiedEvidenceBySlug });
      expect(overlaps.length).toBe(1);
      expect(overlaps[0]?.overlap_type).toBe('direct');
      expect(overlaps[0]?.shared_capabilities).toEqual(['automated follow-ups', 'email sequencing']);
      expect(overlaps[0]?.retention_justification).toBeNull();
    });

    it('classifies complementary tools with explicit retention justification and empty shared_capabilities', () => {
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
      // Invariant: Never insert category name into shared_capabilities
      expect(overlaps[0]?.shared_capabilities).toEqual([]);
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
    it('produces fail outcome when candidate exceeds budget ceiling on confirmed monthly interval', () => {
      const summary = evaluateCandidateHardConstraints({
        candidate: {
          product_slug: 'expensive-tool',
          product_name: 'Expensive Suite',
          monthly_cost: 2500,
          currency: 'USD',
          billing_interval: 'monthly',
          annual_commitment_required: false,
        },
        business_context: BASE_BUSINESS_CONTEXT,
        budget: { ...BASE_BUDGET, max_recurring_budget: 1000, currency: 'USD' },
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
          currency: 'USD',
          billing_interval: 'monthly',
          annual_commitment_required: true,
        },
        business_context: BASE_BUSINESS_CONTEXT,
        budget: {
          ...BASE_BUDGET,
          currency: 'USD',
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
          currency: 'USD',
          billing_interval: 'monthly',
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
  // 8. Approved mandatory constraints policy
  // ===========================================================================
  describe('8. Approved mandatory constraints policy', () => {
    it('does NOT evaluate unapproved India regulatory constraints in mandatory hard constraints', () => {
      const summary = evaluateCandidateHardConstraints({
        candidate: {
          product_slug: 'us-tool',
          product_name: 'US Focused Tool',
          monthly_cost: 100,
          currency: 'USD',
          billing_interval: 'monthly',
          annual_commitment_required: false,
        },
        business_context: {
          ...BASE_BUSINESS_CONTEXT,
          primary_geography: 'india_domestic',
        },
        budget: BASE_BUDGET,
        requirements: [],
      });

      // HC_INDIA_REGULATORY_FIT must NOT exist as a mandatory hard constraint
      const indiaConstraint = summary.results.find((r) => r.constraint_id === 'HC_INDIA_REGULATORY_FIT');
      expect(indiaConstraint).toBeUndefined();

      // Only approved constraints are evaluated:
      const constraintIds = summary.results.map((r) => r.constraint_id);
      expect(constraintIds).toEqual(['HC_BUDGET_CEILING', 'HC_COMMITMENT_TOLERANCE', 'HC_MANDATORY_INTEGRATIONS']);
    });

    it('sets HC_MANDATORY_INTEGRATIONS to not_applicable when no mandatory integration is requested', () => {
      const summary = evaluateCandidateHardConstraints({
        candidate: {
          product_slug: 'standard-tool',
          product_name: 'Standard Tool',
          monthly_cost: 100,
          currency: 'USD',
          billing_interval: 'monthly',
          annual_commitment_required: false,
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
      expect(res.status).toBe('evaluated');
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
  // 15. Empty published catalogue baseline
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

      const coverage = evaluateRequirementCoverage(req, inventory);
      expect(coverage.status).toBe('unverified');
      expect(coverage.notes).toContain('Verified capability evidence is unavailable in catalogue');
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

      expect(scoringRes.weighted_total).toBe(96.4);
      expect(scoringRes.status).toBe('ineligible');
    });

    it('evaluates cleared candidates within runDeterministicAudit and marks hard constraint failures ineligible', () => {
      const clearedProduct: PublicProduct = {
        slug: 'cleared-expensive-tool',
        name: 'Cleared Expensive Tool',
        category: 'CRM and Revenue Operations',
        description: 'A cleared test tool',
      };
      const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([clearedProduct]);
      const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue([
        {
          product_slug: 'cleared-expensive-tool',
          plan_name: 'Enterprise Plan',
          listed_price: 500, // Exceeds budget 100
          currency: 'USD',
          billing_interval: 'monthly',
          annual_commitment: false,
        },
      ]);

      const input: StackAuditInput = {
        business_context: BASE_BUSINESS_CONTEXT,
        existing_stack: [],
        requirements: [],
        budget: { ...BASE_BUDGET, max_recurring_budget: 100, currency: 'USD' },
      };

      const audit = runDeterministicAudit(input, {
        candidateSlugs: ['cleared-expensive-tool'],
      });

      spyProd.mockRestore();
      spyPlans.mockRestore();

      expect(audit.candidate_evaluations.length).toBe(1);
      const evalItem = audit.candidate_evaluations[0];
      expect(evalItem).toBeDefined();
      expect(evalItem?.hard_constraints.overall_outcome).toBe('fail');
      expect(evalItem?.suitability_score?.status).toBe('ineligible');
    });
  });

  // ===========================================================================
  // DEDICATED REGRESSION TEST SUITE FOR PHASE 4.2 REVIEW FINDINGS
  // ===========================================================================
  describe('Phase 4.2 Review Findings Regression Suite', () => {
    describe('Finding 1: Enforce publication governance inside engine boundary', () => {
      it('evaluates ZERO candidates when published catalogue is empty, rejecting caller-injected candidatePool', () => {
        expect(catalogue.getPublishedProducts().length).toBe(0);

        const input: StackAuditInput = {
          business_context: BASE_BUSINESS_CONTEXT,
          existing_stack: [],
          requirements: [],
          budget: BASE_BUDGET,
        };

        const audit = runDeterministicAudit(input, {
          candidatePool: [
            {
              product_slug: 'unauthorized-bypass-tool',
              product_name: 'Bypass Tool',
              monthly_cost: 50,
              currency: 'USD',
            },
          ],
        });

        expect(audit.candidate_evaluations).toEqual([]);
        expect(audit.ranked_candidates).toEqual([]);
        expect(audit.evidence_limitations.some((l) => l.includes('0 cleared products'))).toBe(true);
      });

      it('filters out uncleared candidates from candidatePool when some products are published', () => {
        const clearedAlpha: PublicProduct = {
          slug: 'cleared-alpha',
          name: 'Cleared Alpha',
          category: 'CRM and Revenue Operations',
          description: 'Cleared alpha product',
        };
        const spy = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([clearedAlpha]);

        const input: StackAuditInput = {
          business_context: BASE_BUSINESS_CONTEXT,
          existing_stack: [],
          requirements: [],
          budget: BASE_BUDGET,
        };

        const audit = runDeterministicAudit(input, {
          candidatePool: [
            { product_slug: 'cleared-alpha', product_name: 'Cleared Alpha', currency: 'USD', monthly_cost: 50 },
            { product_slug: 'uncleared-beta', product_name: 'Uncleared Beta', currency: 'USD', monthly_cost: 50 },
          ],
        });

        spy.mockRestore();

        expect(audit.candidate_evaluations.length).toBe(1);
        expect(audit.candidate_evaluations[0]?.candidate_product_slug).toBe('cleared-alpha');
      });

      it('rejects caller-injected verified evidence for slugs not cleared under Layer 4', () => {
        const input: StackAuditInput = {
          business_context: BASE_BUSINESS_CONTEXT,
          existing_stack: [
            {
              id: 'inv-1',
              source: 'published_catalogue',
              product_slug: 'injected-evidence-tool',
              product_name: 'Injected Tool',
              status: 'essential',
              user_reported_capabilities: [],
              user_reported_integrations: [],
            },
          ],
          requirements: [
            {
              id: 'req-1',
              capability: 'lead enrichment',
              priority: 'mandatory',
              source: 'user_defined',
            },
          ],
          budget: BASE_BUDGET,
        };

        const injectedEvidence = new Map([
          [
            'injected-evidence-tool',
            {
              product_slug: 'injected-evidence-tool',
              verified_capabilities: ['lead enrichment'],
              explicitly_absent_capabilities: [],
              evidence_status: 'sufficient' as const,
              evidence_source_references: [],
            },
          ],
        ]);

        const audit = runDeterministicAudit(input, {
          verifiedEvidenceBySlug: injectedEvidence,
        });

        const cov = audit.capability_coverage.find((c) => c.requirement_id === 'req-1');
        expect(cov?.status).toBe('unverified');
      });
    });

    describe('Finding 2: Missing capability evidence semantics', () => {
      it('returns unverified when evidence is missing or unavailable', () => {
        const item: StackInventoryItem = {
          id: 'tool-1',
          source: 'published_catalogue',
          product_slug: 'synth-crm',
          product_name: 'Synthetic CRM',
          status: 'essential',
          user_reported_capabilities: [],
          user_reported_integrations: [],
        };
        const inventory = normalizeStackInventory([item]).items;

        const req: GtmRequirement = {
          id: 'req-missing',
          capability: 'territory management and lead routing',
          priority: 'mandatory',
          source: 'user_defined',
        };

        const result = evaluateRequirementCoverage(req, inventory);
        expect(result.status).toBe('unverified');
        expect(result.notes).toContain('Verified capability evidence is unavailable in catalogue');
      });

      it('returns not_covered ONLY when reliable evidence explicitly establishes absence', () => {
        const item: StackInventoryItem = {
          id: 'tool-1',
          source: 'published_catalogue',
          product_slug: 'synth-crm',
          product_name: 'Synthetic CRM',
          status: 'essential',
          user_reported_capabilities: [],
          user_reported_integrations: [],
        };
        const inventory = normalizeStackInventory([item]).items;

        const verifiedEvidence = new Map([
          [
            'synth-crm',
            {
              product_slug: 'synth-crm',
              verified_capabilities: ['contact management'],
              explicitly_absent_capabilities: ['outbound mass telephony dialing'],
              evidence_status: 'sufficient' as const,
              evidence_source_references: ['docs:v1'],
            },
          ],
        ]);

        const req: GtmRequirement = {
          id: 'req-explicit-absence',
          capability: 'outbound mass telephony dialing',
          priority: 'mandatory',
          source: 'user_defined',
        };

        const result = evaluateRequirementCoverage(req, inventory, {
          verifiedEvidenceBySlug: verifiedEvidence,
        });
        expect(result.status).toBe('not_covered');
        expect(result.notes).toContain('confirmed not supported');
      });
    });

    describe('Finding 3: Functional overlap evidence and provenance', () => {
      it('classifies verified direct overlap when both tools have verified catalogue backing', () => {
        const inv = normalizeStackInventory([
          {
            id: 't-1',
            source: 'published_catalogue',
            product_slug: 'tool-1',
            product_name: 'Tool 1',
            status: 'essential',
            user_reported_capabilities: [],
            user_reported_integrations: [],
          },
          {
            id: 't-2',
            source: 'published_catalogue',
            product_slug: 'tool-2',
            product_name: 'Tool 2',
            status: 'optional',
            user_reported_capabilities: [],
            user_reported_integrations: [],
          },
        ]).items;

        const evidence = new Map([
          [
            'tool-1',
            {
              product_slug: 'tool-1',
              verified_capabilities: ['email sequencing', 'lead scoring'],
              explicitly_absent_capabilities: [],
              evidence_status: 'sufficient' as const,
              evidence_source_references: [],
            },
          ],
          [
            'tool-2',
            {
              product_slug: 'tool-2',
              verified_capabilities: ['email sequencing', 'lead scoring'],
              explicitly_absent_capabilities: [],
              evidence_status: 'sufficient' as const,
              evidence_source_references: [],
            },
          ],
        ]);

        const overlaps = detectFunctionalOverlap(inv, { verifiedEvidenceBySlug: evidence });
        expect(overlaps.length).toBe(1);
        expect(overlaps[0]?.overlap_type).toBe('direct');
        expect(overlaps[0]?.shared_capabilities).toEqual(['email sequencing', 'lead scoring']);
      });

      it('classifies verified partial overlap when both tools have verified catalogue backing with Jaccard < 0.6', () => {
        const inv = normalizeStackInventory([
          {
            id: 't-1',
            source: 'published_catalogue',
            product_slug: 'tool-1',
            product_name: 'Tool 1',
            status: 'essential',
            user_reported_capabilities: [],
            user_reported_integrations: [],
          },
          {
            id: 't-2',
            source: 'published_catalogue',
            product_slug: 'tool-2',
            product_name: 'Tool 2',
            status: 'optional',
            user_reported_capabilities: [],
            user_reported_integrations: [],
          },
        ]).items;

        const evidence = new Map([
          [
            'tool-1',
            {
              product_slug: 'tool-1',
              verified_capabilities: ['shared-cap', 'exclusive-1', 'exclusive-2'],
              explicitly_absent_capabilities: [],
              evidence_status: 'sufficient' as const,
              evidence_source_references: [],
            },
          ],
          [
            'tool-2',
            {
              product_slug: 'tool-2',
              verified_capabilities: ['shared-cap', 'exclusive-3', 'exclusive-4'],
              explicitly_absent_capabilities: [],
              evidence_status: 'sufficient' as const,
              evidence_source_references: [],
            },
          ],
        ]);

        const overlaps = detectFunctionalOverlap(inv, { verifiedEvidenceBySlug: evidence });
        expect(overlaps.length).toBe(1);
        expect(overlaps[0]?.overlap_type).toBe('partial');
        expect(overlaps[0]?.shared_capabilities).toEqual(['shared-cap']);
      });

      it('classifies mixed verified and user-reported evidence as unverified', () => {
        const inv = normalizeStackInventory([
          {
            id: 't-1',
            source: 'published_catalogue',
            product_slug: 'tool-1',
            product_name: 'Tool 1',
            status: 'essential',
            user_reported_capabilities: [],
            user_reported_integrations: [],
          },
          {
            id: 't-2',
            source: 'user_reported',
            product_name: 'Tool 2',
            status: 'optional',
            user_reported_capabilities: ['email sequencing'],
            user_reported_integrations: [],
          },
        ]).items;

        const evidence = new Map([
          [
            'tool-1',
            {
              product_slug: 'tool-1',
              verified_capabilities: ['email sequencing'],
              explicitly_absent_capabilities: [],
              evidence_status: 'sufficient' as const,
              evidence_source_references: [],
            },
          ],
        ]);

        const overlaps = detectFunctionalOverlap(inv, { verifiedEvidenceBySlug: evidence });
        expect(overlaps.length).toBe(1);
        expect(overlaps[0]?.overlap_type).toBe('unverified');
      });

      it('leaves shared_capabilities empty for complementary tools without shared capabilities', () => {
        const inv = normalizeStackInventory([
          {
            id: 'comp-1',
            source: 'user_reported',
            product_name: 'Telephony Dialer',
            category: 'Sales Engagement and Outbound',
            status: 'essential',
            user_reported_capabilities: ['phone dialing'],
            user_reported_integrations: [],
          },
          {
            id: 'comp-2',
            source: 'user_reported',
            product_name: 'Waterfall Enricher',
            category: 'Sales Engagement and Outbound',
            status: 'essential',
            user_reported_capabilities: ['contact data lookup'],
            user_reported_integrations: [],
          },
        ]).items;

        const overlaps = detectFunctionalOverlap(inv, {
          complementaryPairs: [
            { toolA: 'Telephony Dialer', toolB: 'Waterfall Enricher', rationale: 'Adjacent tools' },
          ],
        });

        expect(overlaps.length).toBe(1);
        expect(overlaps[0]?.overlap_type).toBe('complementary');
        expect(overlaps[0]?.shared_capabilities).toEqual([]);
      });
    });

    describe('Finding 4: Suitability scoring and runtime validation', () => {
      it('excludes dimensions with insufficient evidence from score calculation', () => {
        const result = calculateCandidateSuitabilityScore({
          candidate_product_slug: 'synth-cand',
          functional_fit: { score: 90, evidence_status: 'sufficient', total_signals: 3, verified_signals: 3 },
          integration_compatibility: { score: 80, evidence_status: 'sufficient', total_signals: 2, verified_signals: 2 },
          budget_fit: { score: 100, evidence_status: 'insufficient', total_signals: 2, verified_signals: 0 },
          company_stage_fit: { score: null, evidence_status: 'insufficient', total_signals: 0, verified_signals: 0 },
          india_market_suitability: { score: 70, evidence_status: 'insufficient', total_signals: 1, verified_signals: 0 },
        });

        expect(result.scored_dimensions_count).toBe(2);
        expect(result.weighted_total).toBe(85.45);
        expect(result.actual_normalized_weights.budget_fit).toBe(0);
        expect(result.actual_normalized_weights.india_market_suitability).toBe(0);
        expect(result.budget_fit_score).toBeNull();
        expect(result.india_fit_score).toBeNull();
      });

      it('rejects invalid scores, out-of-range scores, and negative weights at runtime', () => {
        expect(() =>
          DimensionEvaluationSchema.parse({
            score: 105,
            evidence_status: 'sufficient',
            total_signals: 2,
            verified_signals: 2,
          })
        ).toThrow();

        expect(() =>
          DimensionEvaluationSchema.parse({
            score: -5,
            evidence_status: 'sufficient',
            total_signals: 2,
            verified_signals: 2,
          })
        ).toThrow();

        expect(() =>
          DimensionEvaluationSchema.parse({
            score: NaN,
            evidence_status: 'sufficient',
            total_signals: 2,
            verified_signals: 2,
          })
        ).toThrow();

        expect(() =>
          DimensionEvaluationSchema.parse({
            score: 80,
            evidence_status: 'sufficient',
            total_signals: 2,
            verified_signals: 5,
          })
        ).toThrow();

        expect(() =>
          SuitabilityWeightsValidationSchema.parse({
            functional_fit: -0.1,
            integration_compatibility: 0.25,
            budget_fit: 0.2,
            company_stage_fit: 0.15,
            india_market_suitability: 0.1,
          })
        ).toThrow();
      });
    });

    describe('Finding 5: Currency safety in budget constraint evaluation', () => {
      it('passes or fails cost comparison when candidate and budget currencies match exactly', () => {
        const passSummary = evaluateCandidateHardConstraints({
          candidate: {
            product_slug: 'synth-pass',
            product_name: 'Pass Tool',
            monthly_cost: 400,
            currency: 'USD',
            billing_interval: 'monthly',
            annual_commitment_required: false,
          },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: { ...BASE_BUDGET, max_recurring_budget: 500, currency: 'USD' },
          requirements: [],
        });
        const passBudget = passSummary.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
        expect(passBudget?.outcome).toBe('pass');

        const failSummary = evaluateCandidateHardConstraints({
          candidate: {
            product_slug: 'synth-fail',
            product_name: 'Fail Tool',
            monthly_cost: 600,
            currency: 'USD',
            billing_interval: 'monthly',
            annual_commitment_required: false,
          },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: { ...BASE_BUDGET, max_recurring_budget: 500, currency: 'USD' },
          requirements: [],
        });
        const failBudget = failSummary.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
        expect(failBudget?.outcome).toBe('fail');
      });

      it('returns requires_verification when candidate currency differs from budget currency', () => {
        const summary = evaluateCandidateHardConstraints({
          candidate: {
            product_slug: 'synth-diff-curr',
            product_name: 'INR Tool',
            monthly_cost: 5000,
            currency: 'INR',
            billing_interval: 'monthly',
            annual_commitment_required: false,
          },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: { ...BASE_BUDGET, max_recurring_budget: 500, currency: 'USD' },
          requirements: [],
        });

        const budgetConstraint = summary.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
        expect(budgetConstraint?.outcome).toBe('requires_verification');
        expect(budgetConstraint?.rationale).toContain('differs from budget currency');
        expect(budgetConstraint?.rationale).toContain('automated currency conversion is not permitted');
      });

      it('returns requires_verification when candidate currency is missing or null', () => {
        const summary = evaluateCandidateHardConstraints({
          candidate: {
            product_slug: 'synth-no-curr',
            product_name: 'No Currency Tool',
            monthly_cost: 500,
            currency: null,
            billing_interval: 'monthly',
            annual_commitment_required: false,
          },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: BASE_BUDGET,
          requirements: [],
        });

        const budgetConstraint = summary.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
        expect(budgetConstraint?.outcome).toBe('requires_verification');
        expect(budgetConstraint?.rationale).toContain('Currency is missing or unverified');
      });
    });

    describe('Finding 6: Annual commitment handling', () => {
      it('returns requires_verification for both null and undefined commitment values', () => {
        const nullSummary = evaluateCandidateHardConstraints({
          candidate: {
            product_slug: 'synth-null-commit',
            product_name: 'Null Commit Tool',
            monthly_cost: 100,
            currency: 'USD',
            billing_interval: 'monthly',
            annual_commitment_required: null,
          },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: BASE_BUDGET,
          requirements: [],
        });
        const nullCommit = nullSummary.results.find((r) => r.constraint_id === 'HC_COMMITMENT_TOLERANCE');
        expect(nullCommit?.outcome).toBe('requires_verification');

        const undefSummary = evaluateCandidateHardConstraints({
          candidate: {
            product_slug: 'synth-undef-commit',
            product_name: 'Undefined Commit Tool',
            monthly_cost: 100,
            currency: 'USD',
            billing_interval: 'monthly',
            annual_commitment_required: undefined,
          },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: BASE_BUDGET,
          requirements: [],
        });
        const undefCommit = undefSummary.results.find((r) => r.constraint_id === 'HC_COMMITMENT_TOLERANCE');
        expect(undefCommit?.outcome).toBe('requires_verification');
      });

      it('returns pass or fail only when explicit boolean commitment data is present', () => {
        const falseSummary = evaluateCandidateHardConstraints({
          candidate: {
            product_slug: 'synth-no-lockin',
            product_name: 'No Lockin Tool',
            monthly_cost: 100,
            currency: 'USD',
            billing_interval: 'monthly',
            annual_commitment_required: false,
          },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: { ...BASE_BUDGET, max_acceptable_commitment: 'monthly' },
          requirements: [],
        });
        expect(falseSummary.results.find((r) => r.constraint_id === 'HC_COMMITMENT_TOLERANCE')?.outcome).toBe('pass');

        const trueSummary = evaluateCandidateHardConstraints({
          candidate: {
            product_slug: 'synth-lockin',
            product_name: 'Lockin Tool',
            monthly_cost: 100,
            currency: 'USD',
            billing_interval: 'monthly',
            annual_commitment_required: true,
          },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: { ...BASE_BUDGET, max_acceptable_commitment: 'monthly' },
          requirements: [],
        });
        expect(trueSummary.results.find((r) => r.constraint_id === 'HC_COMMITMENT_TOLERANCE')?.outcome).toBe('fail');
      });
    });

    describe('Finding 7: Runtime input validation and duplicate conflict tracking', () => {
      it('preserves conflicting cost, plan, and seat counts when merging duplicates', () => {
        const rawItems: StackInventoryItem[] = [
          {
            id: 'item-base',
            source: 'published_catalogue',
            product_slug: 'synth-crm',
            product_name: 'Synthetic CRM',
            category: 'CRM and Revenue Operations',
            current_plan: 'Starter',
            seat_count: 5,
            recurring_cost: 150,
            currency: 'USD',
            status: 'essential',
            user_reported_capabilities: [],
            user_reported_integrations: [],
          },
          {
            id: 'item-conflicting-dup',
            source: 'published_catalogue',
            product_slug: 'synth-crm',
            product_name: 'Synthetic CRM',
            category: 'CRM and Revenue Operations',
            current_plan: 'Enterprise',
            seat_count: 20,
            recurring_cost: 600,
            currency: 'USD',
            status: 'essential',
            user_reported_capabilities: [],
            user_reported_integrations: [],
          },
        ];

        const result = normalizeStackInventory(rawItems);
        expect(result.duplicates.length).toBe(1);
        const dupRecord = result.duplicates[0];
        expect(dupRecord?.conflicts).toBeDefined();
        expect(dupRecord?.conflicts?.length).toBe(3);

        const mergedItem = result.items[0];
        expect(mergedItem?.conflicts?.some((c) => c.field === 'recurring_cost')).toBe(true);
        expect(mergedItem?.conflicts?.some((c) => c.field === 'current_plan')).toBe(true);
        expect(mergedItem?.conflicts?.some((c) => c.field === 'seat_count')).toBe(true);
        expect(mergedItem?.merged_records?.length).toBe(2);
      });

      it('validates candidate evaluation schemas and rejects malformed records', () => {
        expect(() =>
          CandidateEvaluationDataSchema.parse({
            product_slug: '',
            product_name: 'Test',
          })
        ).toThrow();

        expect(() =>
          CandidateEvaluationDataSchema.parse({
            product_slug: 'valid-slug',
            product_name: 'Test',
            monthly_cost: -50,
          })
        ).toThrow();

        expect(() =>
          VerifiedProductEvidenceSchema.parse({
            product_slug: 'valid-slug',
            evidence_status: 'invalid-status',
          })
        ).toThrow();
      });
    });

    describe('Finding 8: Regulatory hard-constraint policy', () => {
      it('verifies that no domestic India regulatory hard constraint is evaluated', () => {
        const summary = evaluateCandidateHardConstraints({
          candidate: {
            product_slug: 'global-tool',
            product_name: 'Global Tool',
            monthly_cost: 100,
            currency: 'USD',
            billing_interval: 'monthly',
            annual_commitment_required: false,
          },
          business_context: {
            ...BASE_BUSINESS_CONTEXT,
            primary_geography: 'india_domestic',
          },
          budget: BASE_BUDGET,
          requirements: [],
        });

        const constraintNames = summary.results.map((r) => r.constraint_name);
        expect(constraintNames).not.toContain('India Regulatory Compliance');
        expect(constraintNames).not.toContain('INR Billing / GST Compliance');
        expect(summary.results.every((r) => r.constraint_id !== 'HC_INDIA_REGULATORY_FIT')).toBe(true);
      });
    });
  });

  // ===========================================================================
  // DEDICATED REGRESSION SUITE FOR PHASE 4.2.2 CORRECTIONS
  // ===========================================================================
  describe('Phase 4.2.2 Remaining Audit Engine Corrections', () => {
    // -------------------------------------------------------------------------
    // Issue 1: Candidate facts must originate from trusted published data
    // -------------------------------------------------------------------------
    describe('Issue 1: Candidate facts trusted provenance', () => {
      it('proves injecting a valid published slug with fabricated facts cannot alter the trusted candidate record', () => {
        const realProduct: PublicProduct = {
          slug: 'cleared-audit-tool',
          name: 'Trusted Product Name',
          category: 'CRM and Revenue Operations',
          description: 'A genuine cleared product',
          primary_use_cases: ['pipeline management', 'lead scoring'],
        };
        const realPlan: PublicPricingPlan = {
          product_slug: 'cleared-audit-tool',
          plan_name: 'Standard Tier',
          listed_price: 300,
          currency: 'USD',
          billing_interval: 'monthly',
          annual_commitment: true,
        };
        const realIntegration: PublicIntegration = {
          product_slug: 'cleared-audit-tool',
          target_name: 'HubSpot',
          integration_type: 'native',
          verification_status: 'verified',
        };

        const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([realProduct]);
        const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue([realPlan]);
        const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue([realIntegration]);

        const input: StackAuditInput = {
          business_context: BASE_BUSINESS_CONTEXT,
          existing_stack: [],
          requirements: [
            {
              id: 'req-int',
              capability: 'CRM sync',
              priority: 'mandatory',
              source: 'user_defined',
              required_integration: {
                target_tool_name: 'HubSpot',
                acceptable_mechanisms: ['native'],
              },
            },
          ],
          budget: {
            ...BASE_BUDGET,
            max_recurring_budget: 100, // Budget 100 USD (real price 300 will fail)
            billing_preference: 'monthly',
            max_acceptable_commitment: 'monthly', // Monthly required (real plan annual will fail)
          },
        };

        // Caller attempts to inject fabricated candidate facts:
        // Fabricated low price 10 USD (to pass budget), monthly commitment (to pass commitment),
        // fabricated name, and fake integration
        const audit = runDeterministicAudit(input, {
          candidatePool: [
            {
              product_slug: 'cleared-audit-tool',
              product_name: 'FABRICATED HACKED NAME',
              monthly_cost: 10, // Fabricated low price
              currency: 'USD',
              billing_interval: 'monthly',
              annual_commitment_required: false, // Fabricated no lock-in
              supported_integrations: [],
            },
          ],
        });

        spyProd.mockRestore();
        spyPlans.mockRestore();
        spyInts.mockRestore();

        expect(audit.candidate_evaluations.length).toBe(1);
        const evalItem = audit.candidate_evaluations[0];
        expect(evalItem).toBeDefined();

        // 1. Identity must be resolved strictly from published catalogue:
        expect(evalItem?.product_name).toBe('Trusted Product Name');
        expect(evalItem?.product_name).not.toBe('FABRICATED HACKED NAME');

        // 2. Budget ceiling must evaluate against published price (300 USD), NOT fabricated (10 USD):
        const budgetResult = evalItem?.hard_constraints.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
        expect(budgetResult?.outcome).toBe('fail'); // 300 > 100
        expect(budgetResult?.rationale).toContain('300 USD');

        // 3. Commitment must evaluate against published annual commitment (true), NOT fabricated (false):
        const commitResult = evalItem?.hard_constraints.results.find((r) => r.constraint_id === 'HC_COMMITMENT_TOLERANCE');
        expect(commitResult?.outcome).toBe('fail'); // requires annual, user requires monthly

        // 4. Integration must evaluate against published integration (HubSpot native verified):
        const intResult = evalItem?.hard_constraints.results.find((r) => r.constraint_id === 'HC_MANDATORY_INTEGRATIONS');
        expect(intResult?.outcome).toBe('pass'); // HubSpot native is supported from catalogue!
      });

      it('returns explicit verification limitations when published pricing or integrations are unavailable', () => {
        const productWithoutPricing: PublicProduct = {
          slug: 'unpriced-tool',
          name: 'Unpriced Tool',
          category: 'Analytics and Attribution',
          description: 'No pricing published',
          primary_use_cases: [],
        };

        const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([productWithoutPricing]);
        const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue([]);
        const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue([]);

        const input: StackAuditInput = {
          business_context: BASE_BUSINESS_CONTEXT,
          existing_stack: [],
          requirements: [
            {
              id: 'req-1',
              capability: 'traffic tracking',
              priority: 'mandatory',
              source: 'user_defined',
            },
          ],
          budget: BASE_BUDGET,
        };

        const audit = runDeterministicAudit(input, { candidateSlugs: ['unpriced-tool'] });

        spyProd.mockRestore();
        spyPlans.mockRestore();
        spyInts.mockRestore();

        expect(audit.candidate_evaluations.length).toBe(1);
        expect(audit.evidence_limitations.some((l) => l.includes('Published pricing plans unavailable for Unpriced Tool'))).toBe(true);
        expect(audit.evidence_limitations.some((l) => l.includes('Published capabilities unavailable for Unpriced Tool'))).toBe(true);
      });
    });

    // -------------------------------------------------------------------------
    // Issue 2: Caller-supplied evidence and scores must not become verified
    // -------------------------------------------------------------------------
    describe('Issue 2: Caller-supplied evidence and scores isolation', () => {
      it('proves caller cannot inject fabricated verified capabilities or scores for a cleared product', () => {
        const clearedProduct: PublicProduct = {
          slug: 'cleared-crm',
          name: 'Cleared CRM',
          category: 'CRM and Revenue Operations',
          description: 'Cleared product with no published use cases',
          primary_use_cases: [], // No use cases published in catalogue
        };

        const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([clearedProduct]);
        const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue([]);
        const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue([]);

        const input: StackAuditInput = {
          business_context: BASE_BUSINESS_CONTEXT,
          existing_stack: [
            {
              id: 'inv-item',
              source: 'published_catalogue',
              product_slug: 'cleared-crm',
              product_name: 'Cleared CRM',
              status: 'essential',
              user_reported_capabilities: [],
              user_reported_integrations: [],
            },
          ],
          requirements: [
            {
              id: 'req-ai',
              capability: 'generative ai account executive assistant',
              priority: 'mandatory',
              source: 'user_defined',
            },
          ],
          budget: BASE_BUDGET,
        };

        // Caller attempts to inject verified capability evidence and 100% scores:
        const injectedEvidence = new Map([
          [
            'cleared-crm',
            {
              product_slug: 'cleared-crm',
              verified_capabilities: ['generative ai account executive assistant'],
              explicitly_absent_capabilities: [],
              evidence_status: 'sufficient' as const,
              evidence_source_references: ['fake-ref'],
            },
          ],
        ]);

        const injectedScores = [
          {
            candidate_product_slug: 'cleared-crm',
            functional_fit: { score: 100, evidence_status: 'sufficient' as const, total_signals: 1, verified_signals: 1 },
            integration_compatibility: { score: 100, evidence_status: 'sufficient' as const, total_signals: 1, verified_signals: 1 },
            budget_fit: { score: 100, evidence_status: 'sufficient' as const, total_signals: 1, verified_signals: 1 },
            company_stage_fit: { score: 100, evidence_status: 'sufficient' as const, total_signals: 1, verified_signals: 1 },
            india_market_suitability: { score: 100, evidence_status: 'sufficient' as const, total_signals: 1, verified_signals: 1 },
          },
        ];

        const audit = runDeterministicAudit(input, {
          candidateSlugs: ['cleared-crm'],
          verifiedEvidenceBySlug: injectedEvidence,
          candidateScoringPool: injectedScores,
        });

        spyProd.mockRestore();
        spyPlans.mockRestore();
        spyInts.mockRestore();

        // 1. Injected capability evidence must NOT make capability covered:
        const cov = audit.capability_coverage.find((c) => c.requirement_id === 'req-ai');
        expect(cov?.status).toBe('unverified');
        expect(cov?.notes).toContain('Verified capability evidence is unavailable in catalogue');

        // 2. Injected scoring must NOT produce fabricated 100% scores:
        const evalItem = audit.candidate_evaluations[0];
        expect(evalItem?.suitability_score?.functional_fit_score).toBeNull();
        expect(evalItem?.suitability_score?.weighted_total).toBeNull();
        expect(evalItem?.suitability_score?.status).toBe('requires_verification');
      });
    });

    // -------------------------------------------------------------------------
    // Issue 3: Correct partial evidence semantics
    // -------------------------------------------------------------------------
    describe('Issue 3: Partial evidence semantics (6 specific required tests)', () => {
      // 1. Sufficient evidence with an exact capability match -> covered
      it('1. Sufficient evidence with an exact capability match produces covered', () => {
        const item: StackInventoryItem = {
          id: 'item-1',
          source: 'published_catalogue',
          product_slug: 'synth-tool',
          product_name: 'Synth Tool',
          status: 'essential',
          user_reported_capabilities: [],
          user_reported_integrations: [],
        };
        const inv = normalizeStackInventory([item]).items;
        const evidence = new Map([
          [
            'synth-tool',
            {
              product_slug: 'synth-tool',
              verified_capabilities: ['account based marketing intent data'],
              explicitly_absent_capabilities: [],
              evidence_status: 'sufficient' as const,
              evidence_source_references: [],
            },
          ],
        ]);

        const req: GtmRequirement = {
          id: 'r-1',
          capability: 'account based marketing intent data',
          priority: 'mandatory',
          source: 'user_defined',
        };

        const res = evaluateRequirementCoverage(req, inv, { verifiedEvidenceBySlug: evidence });
        expect(res.status).toBe('covered');
        expect(res.notes).toContain('sufficient evidence');
      });

      // 2. Partial evidence with an apparent exact match -> partially_covered
      it('2. Partial evidence (evidence_status: partial) with an exact string match produces partially_covered', () => {
        const item: StackInventoryItem = {
          id: 'item-1',
          source: 'published_catalogue',
          product_slug: 'synth-tool',
          product_name: 'Synth Tool',
          status: 'essential',
          user_reported_capabilities: [],
          user_reported_integrations: [],
        };
        const inv = normalizeStackInventory([item]).items;
        const evidence = new Map([
          [
            'synth-tool',
            {
              product_slug: 'synth-tool',
              verified_capabilities: ['account based marketing intent data'],
              explicitly_absent_capabilities: [],
              evidence_status: 'partial' as const, // Only partial evidence status!
              evidence_source_references: [],
            },
          ],
        ]);

        const req: GtmRequirement = {
          id: 'r-1',
          capability: 'account based marketing intent data',
          priority: 'mandatory',
          source: 'user_defined',
        };

        const res = evaluateRequirementCoverage(req, inv, { verifiedEvidenceBySlug: evidence });
        // Must NOT automatically produce covered!
        expect(res.status).toBe('partially_covered');
        expect(res.notes).toContain('partial evidence only');
      });

      // 3. Partial keyword match from user-reported claims -> unverified
      it('3. Partial keyword match from user-reported claims produces unverified, NOT partially_covered', () => {
        const item: StackInventoryItem = {
          id: 'item-usr',
          source: 'user_reported',
          product_name: 'Custom Scraper',
          status: 'optional',
          user_reported_capabilities: ['outbound email marketing and sequencing automation'],
          user_reported_integrations: [],
        };
        const inv = normalizeStackInventory([item]).items;

        const req: GtmRequirement = {
          id: 'r-partial-user',
          capability: 'email deliverability warmup and monitoring', // Shares 'email' keyword partially
          priority: 'mandatory',
          source: 'user_defined',
        };

        const res = evaluateRequirementCoverage(req, inv);
        // Must NOT produce partially_covered!
        expect(res.status).toBe('unverified');
        expect(res.notes).toContain('unverified user claim');
      });

      // 4. Missing evidence -> unverified
      it('4. Missing evidence produces unverified, NOT not_covered', () => {
        const item: StackInventoryItem = {
          id: 'item-1',
          source: 'published_catalogue',
          product_slug: 'synth-tool',
          product_name: 'Synth Tool',
          status: 'essential',
          user_reported_capabilities: [],
          user_reported_integrations: [],
        };
        const inv = normalizeStackInventory([item]).items;

        const req: GtmRequirement = {
          id: 'r-missing',
          capability: 'revenue intelligence conversation analytics',
          priority: 'mandatory',
          source: 'user_defined',
        };

        const res = evaluateRequirementCoverage(req, inv);
        expect(res.status).toBe('unverified');
        expect(res.notes).toContain('Verified capability evidence is unavailable in catalogue');
      });

      // 5. Explicit verified absence -> not_covered
      it('5. Explicit verified absence produces not_covered', () => {
        const item: StackInventoryItem = {
          id: 'item-1',
          source: 'published_catalogue',
          product_slug: 'synth-tool',
          product_name: 'Synth Tool',
          status: 'essential',
          user_reported_capabilities: [],
          user_reported_integrations: [],
        };
        const inv = normalizeStackInventory([item]).items;
        const evidence = new Map([
          [
            'synth-tool',
            {
              product_slug: 'synth-tool',
              verified_capabilities: ['pipeline tracking'],
              explicitly_absent_capabilities: ['automated cold calling dialer'],
              evidence_status: 'sufficient' as const,
              evidence_source_references: [],
            },
          ],
        ]);

        const req: GtmRequirement = {
          id: 'r-absent',
          capability: 'automated cold calling dialer',
          priority: 'mandatory',
          source: 'user_defined',
        };

        const res = evaluateRequirementCoverage(req, inv, { verifiedEvidenceBySlug: evidence });
        expect(res.status).toBe('not_covered');
        expect(res.notes).toContain('confirmed not supported');
      });

      // 6. Mixed evidence from multiple inventory items
      it('6. Mixed evidence across multiple inventory items prioritizes covered > partially_covered > not_covered > unverified', () => {
        const items: StackInventoryItem[] = [
          {
            id: 'item-absent',
            source: 'published_catalogue',
            product_slug: 'tool-absent',
            product_name: 'Tool Absent',
            status: 'essential',
            user_reported_capabilities: [],
            user_reported_integrations: [],
          },
          {
            id: 'item-covered',
            source: 'published_catalogue',
            product_slug: 'tool-covered',
            product_name: 'Tool Covered',
            status: 'essential',
            user_reported_capabilities: [],
            user_reported_integrations: [],
          },
        ];
        const inv = normalizeStackInventory(items).items;

        const evidence = new Map([
          [
            'tool-absent',
            {
              product_slug: 'tool-absent',
              verified_capabilities: [],
              explicitly_absent_capabilities: ['shared capability'],
              evidence_status: 'sufficient' as const,
              evidence_source_references: [],
            },
          ],
          [
            'tool-covered',
            {
              product_slug: 'tool-covered',
              verified_capabilities: ['shared capability'],
              explicitly_absent_capabilities: [],
              evidence_status: 'sufficient' as const,
              evidence_source_references: [],
            },
          ],
        ]);

        const req: GtmRequirement = {
          id: 'r-mixed',
          capability: 'shared capability',
          priority: 'mandatory',
          source: 'user_defined',
        };

        // When Tool A explicitly lacks it, but Tool B verified covers it -> status is covered!
        const res = evaluateRequirementCoverage(req, inv, { verifiedEvidenceBySlug: evidence });
        expect(res.status).toBe('covered');
      });
    });

    // -------------------------------------------------------------------------
    // Issue 4: Billing interval and budget comparability
    // -------------------------------------------------------------------------
    describe('Issue 4: Billing interval and budget comparability', () => {
      const baseCandidate = {
        product_slug: 'candidate-tool',
        product_name: 'Candidate Tool',
        monthly_cost: 300,
        currency: 'USD',
        annual_commitment_required: false,
      };

      it('evaluates pass or fail when billing interval is confirmed monthly ("monthly" or "month")', () => {
        // "monthly"
        const summaryMonthly = evaluateCandidateHardConstraints({
          candidate: { ...baseCandidate, billing_interval: 'monthly', monthly_cost: 300 },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: { ...BASE_BUDGET, max_recurring_budget: 500, currency: 'USD' },
          requirements: [],
        });
        expect(summaryMonthly.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING')?.outcome).toBe('pass');

        // "month"
        const summaryMonth = evaluateCandidateHardConstraints({
          candidate: { ...baseCandidate, billing_interval: 'month', monthly_cost: 600 },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: { ...BASE_BUDGET, max_recurring_budget: 500, currency: 'USD' },
          requirements: [],
        });
        expect(summaryMonth.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING')?.outcome).toBe('fail');
      });

      it('returns requires_verification for quarterly billing interval ("quarterly" or "quarter")', () => {
        const summaryQuarterly = evaluateCandidateHardConstraints({
          candidate: { ...baseCandidate, billing_interval: 'quarterly' },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: BASE_BUDGET,
          requirements: [],
        });
        const resQ = summaryQuarterly.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
        expect(resQ?.outcome).toBe('requires_verification');
        expect(resQ?.rationale).toContain('non-monthly billing intervals cannot be treated as monthly amounts');

        const summaryQuarter = evaluateCandidateHardConstraints({
          candidate: { ...baseCandidate, billing_interval: 'quarter' },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: BASE_BUDGET,
          requirements: [],
        });
        const resQuarter = summaryQuarter.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
        expect(resQuarter?.outcome).toBe('requires_verification');
      });

      it('returns requires_verification for annual billing interval ("annual" or "year")', () => {
        const summaryAnnual = evaluateCandidateHardConstraints({
          candidate: { ...baseCandidate, billing_interval: 'annual' },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: BASE_BUDGET,
          requirements: [],
        });
        const resA = summaryAnnual.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
        expect(resA?.outcome).toBe('requires_verification');
        expect(resA?.rationale).toContain('non-monthly billing intervals cannot be treated as monthly amounts');

        const summaryYear = evaluateCandidateHardConstraints({
          candidate: { ...baseCandidate, billing_interval: 'year' },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: BASE_BUDGET,
          requirements: [],
        });
        const resY = summaryYear.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
        expect(resY?.outcome).toBe('requires_verification');
      });

      it('returns requires_verification for other / custom billing intervals', () => {
        const summaryOther = evaluateCandidateHardConstraints({
          candidate: { ...baseCandidate, billing_interval: 'other' },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: BASE_BUDGET,
          requirements: [],
        });
        const resO = summaryOther.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
        expect(resO?.outcome).toBe('requires_verification');
        expect(resO?.rationale).toContain('non-monthly billing intervals cannot be treated as monthly amounts');
      });

      it('returns requires_verification when billing interval is missing (null or undefined)', () => {
        const summaryNull = evaluateCandidateHardConstraints({
          candidate: { ...baseCandidate, billing_interval: null },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: BASE_BUDGET,
          requirements: [],
        });
        const resNull = summaryNull.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
        expect(resNull?.outcome).toBe('requires_verification');
        expect(resNull?.rationale).toContain('Billing interval is missing or unverified');

        const summaryUndef = evaluateCandidateHardConstraints({
          candidate: { ...baseCandidate, billing_interval: undefined },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: BASE_BUDGET,
          requirements: [],
        });
        const resUndef = summaryUndef.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
        expect(resUndef?.outcome).toBe('requires_verification');
        expect(resUndef?.rationale).toContain('Billing interval is missing or unverified');
      });
    });
  });
});
