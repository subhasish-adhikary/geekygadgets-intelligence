import { describe, it, expect, vi } from 'vitest';
import * as catalogue from '@/lib/data/catalogue';
import {
  runDeterministicAudit,
  ENGINE_VERSION,
  classifyCustomerSegment,
} from '../deterministic-audit-engine';
import {
  normalizeStackInventory,
  normalizeStringIdentifier,
  normalizeCapabilityToken,
} from '../inventory-normalization';
import {
  evaluateStackCapabilityCoverage,
  evaluateRequirementCoverage,
  VerifiedProductEvidence,
} from '../capability-mapping';
import { detectFunctionalOverlap } from '../functional-overlap';
import {
  evaluateCandidateHardConstraints,
  CandidateEvaluationDataSchema,
  PricingPlanSummarySchema,
} from '../hard-constraints';
import {
  isIntegrationToolNameMatch,
  isRecordTargetMatch,
  isPlanDependencySatisfied,
  isAmbiguousPlanDependency,
  areTokenMultisetsEqual,
  buildCanonicalTieBreakKey,
  roundScorePrecision,
  MECHANISM_PRECEDENCE,
  OUTCOME_PRECEDENCE,
  evaluateSingleIntegrationRequirement,
  evaluateAllIntegrationRequirements,
} from '../integration-matching';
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

      const verifiedEvidenceMap: Map<string, VerifiedProductEvidence> = new Map([
        [
          'synth-crm-core',
          {
            product_slug: 'synth-crm-core',
            claims: [
              {
                capability_id: 'crm.pipeline',
                source_reference: 'docs:v1',
                verification_status: 'independently_verified',
                last_verified_date: '2026-12-28',
              },
              {
                capability_id: 'sales.email_sequencing',
                source_reference: 'docs:v1',
                verification_status: 'unverified',
                last_verified_date: '2026-12-28',
              },
            ],
            explicitly_absent: ['marketing.abm'],
          },
        ],
      ]);

      const requirements: GtmRequirement[] = [
        // 1. Verified sufficient match -> covered
        {
          id: 'req-verified',
          capability: 'pipeline deal management',
          capability_id: 'crm.pipeline',
          priority: 'mandatory',
          source: 'user_defined',
        },
        // 2. Unverified claim -> unverified
        {
          id: 'req-unverified',
          capability: 'outbound phone dialing',
          capability_id: 'sales.email_sequencing',
          priority: 'mandatory',
          source: 'user_defined',
        },
        // 3. No capability_id -> unknown (no canonical matching possible)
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
          capability_id: 'marketing.abm',
          priority: 'mandatory',
          source: 'user_defined',
        },
        // 5. Missing evidence in catalogue -> unknown (absence NOT inferred)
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
      expect(res.coverage.find((c) => c.requirement_id === 'req-partial')?.status).toBe('unknown');
      expect(res.coverage.find((c) => c.requirement_id === 'req-absent')?.status).toBe('not_covered');
      expect(res.coverage.find((c) => c.requirement_id === 'req-missing-evidence')?.status).toBe('unknown');

      // Gaps must include not_covered (mandatory priority)
      expect(res.gaps.map((g) => g.requirement_id)).toEqual(['req-absent']);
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
      const verifiedEvidenceBySlug: Map<string, VerifiedProductEvidence> = new Map([
        [
          'synth-outreach-1',
          {
            product_slug: 'synth-outreach-1',
            claims: [
              {
                capability_id: 'sales.email_sequencing',
                source_reference: 'docs:v1',
                verification_status: 'independently_verified',
                last_verified_date: '2026-12-28',
              },
              {
                capability_id: 'sales.outbound',
                source_reference: 'docs:v1',
                verification_status: 'independently_verified',
                last_verified_date: '2026-12-28',
              },
            ],
            explicitly_absent: [],
          },
        ],
        [
          'synth-outreach-2',
          {
            product_slug: 'synth-outreach-2',
            claims: [
              {
                capability_id: 'sales.email_sequencing',
                source_reference: 'docs:v1',
                verification_status: 'independently_verified',
                last_verified_date: '2026-12-28',
              },
              {
                capability_id: 'sales.outbound',
                source_reference: 'docs:v1',
                verification_status: 'independently_verified',
                last_verified_date: '2026-12-28',
              },
            ],
            explicitly_absent: [],
          },
        ],
      ]);

      const overlaps = detectFunctionalOverlap(inventory, { verifiedEvidenceBySlug });
      expect(overlaps.length).toBe(1);
      expect(overlaps[0]?.overlap_type).toBe('direct');
      expect(overlaps[0]?.shared_capabilities).toEqual(['sales.email_sequencing', 'sales.outbound']);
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
    it('reports unknown rather than false positive or confirmed absence when evidence is missing', () => {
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
        capability_id: 'marketing.abm',
        priority: 'mandatory',
        source: 'user_defined',
      };

      const result = evaluateRequirementCoverage(req, inventory);
      // User-reported items without verified catalogue evidence produce unknown
      expect(result.status).toBe('unknown');
      expect(result.notes).toContain('No verified capability evidence is available in catalogue');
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
          billing_basis: 'flat',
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
      expect(constraintIds).toEqual(['HC_BUDGET_CEILING', 'HC_COMMITMENT_TOLERANCE', 'HC_MANDATORY_INTEGRATIONS', 'HC_MAX_USERS']);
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
      vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([]);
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
        capability_id: 'crm.deal_management',
        priority: 'mandatory',
        source: 'user_defined',
      };

      const coverage = evaluateRequirementCoverage(req, inventory);
      // User-reported items are not checked against verified evidence
      expect(coverage.status).toBe('unknown');
      expect(coverage.notes).toContain('No verified capability evidence is available in catalogue');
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
      expect(coverage.status).toBe('unknown');
      expect(coverage.notes).toContain('No verified capability evidence is available in catalogue');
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
          billing_basis: 'flat',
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
        vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([]);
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

        const injectedEvidence: Map<string, VerifiedProductEvidence> = new Map([
          [
            'injected-evidence-tool',
            {
              product_slug: 'injected-evidence-tool',
              claims: [
                {
                  capability_id: 'crm.pipeline',
                  source_reference: 'fake-ref',
                  verification_status: 'independently_verified',
                  last_verified_date: '2026-12-28',
                },
              ],
              explicitly_absent: [],
            },
          ],
        ]);

        const audit = runDeterministicAudit(input, {
          verifiedEvidenceBySlug: injectedEvidence,
        });

        const cov = audit.capability_coverage.find((c) => c.requirement_id === 'req-1');
        expect(cov?.status).toBe('unknown');
      });
    });

    describe('Finding 2: Missing capability evidence semantics', () => {
      it('returns unknown when evidence is missing or unavailable', () => {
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
        expect(result.status).toBe('unknown');
        expect(result.notes).toContain('No verified capability evidence is available in catalogue');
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

        const verifiedEvidence: Map<string, VerifiedProductEvidence> = new Map([
          [
            'synth-crm',
            {
              product_slug: 'synth-crm',
              claims: [
                {
                  capability_id: 'crm.contact_management',
                  source_reference: 'docs:v1',
                  verification_status: 'independently_verified',
                  last_verified_date: '2026-12-28',
                },
              ],
              explicitly_absent: ['sales.outbound'],
            },
          ],
        ]);

        const req: GtmRequirement = {
          id: 'req-explicit-absence',
          capability: 'outbound mass telephony dialing',
          capability_id: 'sales.outbound',
          priority: 'mandatory',
          source: 'user_defined',
        };

        const result = evaluateRequirementCoverage(req, inventory, {
          verifiedEvidenceBySlug: verifiedEvidence,
        });
        expect(result.status).toBe('not_covered');
        expect(result.notes).toContain('Explicitly absent capability');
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

        const evidence: Map<string, VerifiedProductEvidence> = new Map([
          [
            'tool-1',
            {
              product_slug: 'tool-1',
              claims: [
                {
                  capability_id: 'sales.email_sequencing',
                  source_reference: 'docs:v1',
                  verification_status: 'independently_verified',
                  last_verified_date: '2026-12-28',
                },
                {
                  capability_id: 'crm.pipeline',
                  source_reference: 'docs:v1',
                  verification_status: 'independently_verified',
                  last_verified_date: '2026-12-28',
                },
              ],
              explicitly_absent: [],
            },
          ],
          [
            'tool-2',
            {
              product_slug: 'tool-2',
              claims: [
                {
                  capability_id: 'sales.email_sequencing',
                  source_reference: 'docs:v1',
                  verification_status: 'independently_verified',
                  last_verified_date: '2026-12-28',
                },
                {
                  capability_id: 'crm.pipeline',
                  source_reference: 'docs:v1',
                  verification_status: 'independently_verified',
                  last_verified_date: '2026-12-28',
                },
              ],
              explicitly_absent: [],
            },
          ],
        ]);

        const overlaps = detectFunctionalOverlap(inv, { verifiedEvidenceBySlug: evidence });
        expect(overlaps.length).toBe(1);
        expect(overlaps[0]?.overlap_type).toBe('direct');
        expect(overlaps[0]?.shared_capabilities).toEqual(['crm.pipeline', 'sales.email_sequencing']);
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

        const evidence: Map<string, VerifiedProductEvidence> = new Map([
          [
            'tool-1',
            {
              product_slug: 'tool-1',
              claims: [
                {
                  capability_id: 'crm.pipeline',
                  source_reference: 'docs:v1',
                  verification_status: 'independently_verified',
                  last_verified_date: '2026-12-28',
                },
                {
                  capability_id: 'sales.email_sequencing',
                  source_reference: 'docs:v1',
                  verification_status: 'independently_verified',
                  last_verified_date: '2026-12-28',
                },
                {
                  capability_id: 'automation.workflow_execution',
                  source_reference: 'docs:v1',
                  verification_status: 'independently_verified',
                  last_verified_date: '2026-12-28',
                },
              ],
              explicitly_absent: [],
            },
          ],
          [
            'tool-2',
            {
              product_slug: 'tool-2',
              claims: [
                {
                  capability_id: 'crm.pipeline',
                  source_reference: 'docs:v1',
                  verification_status: 'independently_verified',
                  last_verified_date: '2026-12-28',
                },
                {
                  capability_id: 'marketing.abm',
                  source_reference: 'docs:v1',
                  verification_status: 'independently_verified',
                  last_verified_date: '2026-12-28',
                },
                {
                  capability_id: 'integration.webhook',
                  source_reference: 'docs:v1',
                  verification_status: 'independently_verified',
                  last_verified_date: '2026-12-28',
                },
              ],
              explicitly_absent: [],
            },
          ],
        ]);

        const overlaps = detectFunctionalOverlap(inv, { verifiedEvidenceBySlug: evidence });
        expect(overlaps.length).toBe(1);
        expect(overlaps[0]?.overlap_type).toBe('partial');
        expect(overlaps[0]?.shared_capabilities).toEqual(['crm.pipeline']);
      });

      it('excludes user-reported items from verified overlap detection', () => {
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

        const evidence: Map<string, VerifiedProductEvidence> = new Map([
          [
            'tool-1',
            {
              product_slug: 'tool-1',
              claims: [
                {
                  capability_id: 'sales.email_sequencing',
                  source_reference: 'docs:v1',
                  verification_status: 'independently_verified',
                  last_verified_date: '2026-12-28',
                },
              ],
              explicitly_absent: [],
            },
          ],
        ]);

        const overlaps = detectFunctionalOverlap(inv, { verifiedEvidenceBySlug: evidence });
        // User-reported items are excluded from verified overlap detection
        expect(overlaps.length).toBe(0);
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
          budget_fit: { score: null, evidence_status: 'insufficient', total_signals: 2, verified_signals: 0 },
          company_stage_fit: { score: null, evidence_status: 'insufficient', total_signals: 1, verified_signals: 0 },
          india_market_suitability: { score: null, evidence_status: 'insufficient', total_signals: 1, verified_signals: 0 },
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
            billing_basis: 'flat',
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
            billing_basis: 'flat',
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
          billing_basis: 'flat',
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
        const injectedEvidence: Map<string, VerifiedProductEvidence> = new Map([
          [
            'cleared-crm',
            {
              product_slug: 'cleared-crm',
              claims: [
                {
                  capability_id: 'crm.pipeline',
                  source_reference: 'fake-ref',
                  verification_status: 'independently_verified',
                  last_verified_date: '2026-12-28',
                },
              ],
              explicitly_absent: [],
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
        expect(cov?.status).toBe('unknown');
        expect(cov?.notes).toContain('No verified capability evidence is available in catalogue');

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
        const evidence: Map<string, VerifiedProductEvidence> = new Map([
          [
            'synth-tool',
            {
              product_slug: 'synth-tool',
              claims: [
                {
                  capability_id: 'marketing.abm',
                  source_reference: 'docs:v1',
                  verification_status: 'independently_verified',
                  last_verified_date: '2026-12-28',
                },
              ],
              explicitly_absent: [],
            },
          ],
        ]);

        const req: GtmRequirement = {
          id: 'r-1',
          capability: 'account based marketing intent data',
          capability_id: 'marketing.abm',
          priority: 'mandatory',
          source: 'user_defined',
        };

        const res = evaluateRequirementCoverage(req, inv, { verifiedEvidenceBySlug: evidence });
        expect(res.status).toBe('covered');
        expect(res.notes).toContain('Independently verified capability');
      });

      // 2. Unverified claim produces unverified, NOT covered
      it('2. Unverified capability claim produces unverified, NOT covered', () => {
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
        const evidence: Map<string, VerifiedProductEvidence> = new Map([
          [
            'synth-tool',
            {
              product_slug: 'synth-tool',
              claims: [
                {
                  capability_id: 'marketing.abm',
                  source_reference: 'docs:v1',
                  verification_status: 'unverified',
                  last_verified_date: '2026-12-28',
                },
              ],
              explicitly_absent: [],
            },
          ],
        ]);

        const req: GtmRequirement = {
          id: 'r-1',
          capability: 'account based marketing intent data',
          capability_id: 'marketing.abm',
          priority: 'mandatory',
          source: 'user_defined',
        };

        const res = evaluateRequirementCoverage(req, inv, { verifiedEvidenceBySlug: evidence });
        // Unverified claims produce unverified status
        expect(res.status).toBe('unverified');
        expect(res.notes).toContain('Unverified capability claim');
      });

      // 3. User-reported capabilities without canonical evidence produce unknown, NOT unverified
      it('3. User-reported claims without verified catalogue evidence produce unknown', () => {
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
          capability: 'email deliverability warmup and monitoring',
          capability_id: 'sales.email_sequencing',
          priority: 'mandatory',
          source: 'user_defined',
        };

        const res = evaluateRequirementCoverage(req, inv);
        // User-reported items are not checked against verified evidence
        expect(res.status).toBe('unknown');
        expect(res.notes).toContain('No verified capability evidence is available in catalogue');
      });

      // 4. Missing evidence -> unknown
      it('4. Missing evidence produces unknown, NOT not_covered', () => {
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
        expect(res.status).toBe('unknown');
        expect(res.notes).toContain('No verified capability evidence is available in catalogue');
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
        const evidence: Map<string, VerifiedProductEvidence> = new Map([
          [
            'synth-tool',
            {
              product_slug: 'synth-tool',
              claims: [
                {
                  capability_id: 'crm.pipeline',
                  source_reference: 'docs:v1',
                  verification_status: 'independently_verified',
                  last_verified_date: '2026-12-28',
                },
              ],
              explicitly_absent: ['sales.outbound'],
            },
          ],
        ]);

        const req: GtmRequirement = {
          id: 'r-absent',
          capability: 'automated cold calling dialer',
          capability_id: 'sales.outbound',
          priority: 'mandatory',
          source: 'user_defined',
        };

        const res = evaluateRequirementCoverage(req, inv, { verifiedEvidenceBySlug: evidence });
        expect(res.status).toBe('not_covered');
        expect(res.notes).toContain('Explicitly absent capability');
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

        const evidence: Map<string, VerifiedProductEvidence> = new Map([
          [
            'tool-absent',
            {
              product_slug: 'tool-absent',
              claims: [],
              explicitly_absent: ['crm.pipeline'],
            },
          ],
          [
            'tool-covered',
            {
              product_slug: 'tool-covered',
              claims: [
                {
                  capability_id: 'crm.pipeline',
                  source_reference: 'docs:v1',
                  verification_status: 'independently_verified',
                  last_verified_date: '2026-12-28',
                },
              ],
              explicitly_absent: [],
            },
          ],
        ]);

        const req: GtmRequirement = {
          id: 'r-mixed',
          capability: 'shared capability',
          capability_id: 'crm.pipeline',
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
        billing_basis: 'flat',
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

  // ===========================================================================
  // DEDICATED REGRESSION SUITE FOR PHASE 4.2.3 ENGINEERING COMPLETION
  // ===========================================================================
  describe('Phase 4.2.3 Engineering-Level Correction and Completion Suite', () => {
    // -------------------------------------------------------------------------
    // A. Integration evidence and scoring (8 required scenarios)
    // -------------------------------------------------------------------------
    describe('A. Integration evidence and scoring (8 required scenarios)', () => {
      it('1. All required integrations verified produces score 100 and sufficient evidence', () => {
        const prod: PublicProduct = {
          slug: 'synth-integrated-tool',
          name: 'Integrated Tool',
          category: 'CRM and Revenue Operations',
          description: 'Fully integrated',
          primary_use_cases: ['pipeline management'],
        };
        const ints: PublicIntegration[] = [
          { product_slug: 'synth-integrated-tool', target_name: 'Tool A', integration_type: 'native', verification_status: 'verified' },
          { product_slug: 'synth-integrated-tool', target_name: 'Tool B', integration_type: 'native', verification_status: 'verified' },
        ];

        const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([prod]);
        const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue(ints);
        const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue([]);

        const input: StackAuditInput = {
          business_context: BASE_BUSINESS_CONTEXT,
          existing_stack: [],
          requirements: [
            { id: 'req-1', capability: 'sync A', priority: 'mandatory', source: 'user_defined', required_integration: { target_tool_name: 'Tool A', acceptable_mechanisms: ['native'] } },
            { id: 'req-2', capability: 'sync B', priority: 'mandatory', source: 'user_defined', required_integration: { target_tool_name: 'Tool B', acceptable_mechanisms: ['native'] } },
          ],
          budget: BASE_BUDGET,
        };

        const audit = runDeterministicAudit(input, { candidateSlugs: ['synth-integrated-tool'] });
        spyProd.mockRestore();
        spyInts.mockRestore();
        spyPlans.mockRestore();

        const score = audit.candidate_evaluations[0]?.suitability_score;
        expect(score?.integration_fit_score).toBe(100);
        const dim = score?.evidence_completeness.find((d) => d.dimension === 'integration_compatibility');
        expect(dim?.status).toBe('sufficient');
        expect(dim?.verified_signals).toBe(2);
        expect(dim?.total_signals).toBe(2);
      });

      it('2. Some required integrations verified produces partial score and partial evidence', () => {
        const prod: PublicProduct = {
          slug: 'synth-semi-integrated',
          name: 'Semi Integrated Tool',
          category: 'CRM and Revenue Operations',
          description: 'Partially integrated',
          primary_use_cases: [],
        };
        const ints: PublicIntegration[] = [
          { product_slug: 'synth-semi-integrated', target_name: 'Tool A', integration_type: 'native', verification_status: 'verified' },
        ];

        const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([prod]);
        const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue(ints);
        const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue([]);

        const input: StackAuditInput = {
          business_context: BASE_BUSINESS_CONTEXT,
          existing_stack: [],
          requirements: [
            { id: 'req-1', capability: 'sync A', priority: 'mandatory', source: 'user_defined', required_integration: { target_tool_name: 'Tool A', acceptable_mechanisms: ['native'] } },
            { id: 'req-2', capability: 'sync B', priority: 'mandatory', source: 'user_defined', required_integration: { target_tool_name: 'Tool B', acceptable_mechanisms: ['native'] } },
          ],
          budget: BASE_BUDGET,
        };

        const audit = runDeterministicAudit(input, { candidateSlugs: ['synth-semi-integrated'] });
        spyProd.mockRestore();
        spyInts.mockRestore();
        spyPlans.mockRestore();

        const score = audit.candidate_evaluations[0]?.suitability_score;
        expect(score?.integration_fit_score).toBe(50);
        const dim = score?.evidence_completeness.find((d) => d.dimension === 'integration_compatibility');
        expect(dim?.status).toBe('partial');
        expect(dim?.verified_signals).toBe(1);
        expect(dim?.total_signals).toBe(2);
      });

      it('3. No required integrations verified produces score 0 and insufficient evidence', () => {
        const prod: PublicProduct = {
          slug: 'synth-no-int',
          name: 'No Integration Tool',
          category: 'CRM and Revenue Operations',
          description: 'No integrations',
          primary_use_cases: [],
        };

        const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([prod]);
        const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue([]);
        const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue([]);

        const input: StackAuditInput = {
          business_context: BASE_BUSINESS_CONTEXT,
          existing_stack: [],
          requirements: [
            { id: 'req-1', capability: 'sync A', priority: 'mandatory', source: 'user_defined', required_integration: { target_tool_name: 'Tool A', acceptable_mechanisms: ['native'] } },
          ],
          budget: BASE_BUDGET,
        };

        const audit = runDeterministicAudit(input, { candidateSlugs: ['synth-no-int'] });
        spyProd.mockRestore();
        spyInts.mockRestore();
        spyPlans.mockRestore();

        const score = audit.candidate_evaluations[0]?.suitability_score;
        expect(score?.integration_fit_score).toBeNull();
        const dim = score?.evidence_completeness.find((d) => d.dimension === 'integration_compatibility');
        expect(dim?.status).toBe('insufficient');
        expect(dim?.verified_signals).toBe(0);
      });

      it('4. Published integration records exist but none match required tools', () => {
        const prod: PublicProduct = {
          slug: 'synth-mismatch-int',
          name: 'Mismatch Integration Tool',
          category: 'CRM and Revenue Operations',
          description: 'Different integrations',
          primary_use_cases: [],
        };
        const ints: PublicIntegration[] = [
          { product_slug: 'synth-mismatch-int', target_name: 'Unrelated Tool Y', integration_type: 'native', verification_status: 'verified' },
          { product_slug: 'synth-mismatch-int', target_name: 'Unrelated Tool Z', integration_type: 'native', verification_status: 'verified' },
        ];

        const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([prod]);
        const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue(ints);
        const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue([]);

        const input: StackAuditInput = {
          business_context: BASE_BUSINESS_CONTEXT,
          existing_stack: [],
          requirements: [
            { id: 'req-1', capability: 'sync A', priority: 'mandatory', source: 'user_defined', required_integration: { target_tool_name: 'Tool A', acceptable_mechanisms: ['native'] } },
          ],
          budget: BASE_BUDGET,
        };

        const audit = runDeterministicAudit(input, { candidateSlugs: ['synth-mismatch-int'] });
        spyProd.mockRestore();
        spyInts.mockRestore();
        spyPlans.mockRestore();

        const score = audit.candidate_evaluations[0]?.suitability_score;
        expect(score?.integration_fit_score).toBeNull();
        const dim = score?.evidence_completeness.find((d) => d.dimension === 'integration_compatibility');
        expect(dim?.status).toBe('insufficient');
        expect(dim?.verified_signals).toBe(0);
        expect(audit.evidence_limitations.some((l) => l.includes('Unmatched integration requirements for Mismatch Integration Tool'))).toBe(true);
      });

      it('5. Unknown integration mechanism remains unknown and never defaults to native', () => {
        const prod: PublicProduct = {
          slug: 'synth-unknown-mech',
          name: 'Unknown Mech Tool',
          category: 'CRM and Revenue Operations',
          description: 'Unknown mechanism',
          primary_use_cases: [],
        };
        const ints: PublicIntegration[] = [
          { product_slug: 'synth-unknown-mech', target_name: 'Tool A', integration_type: 'legacy_custom_sync_v1', verification_status: 'verified' },
        ];

        const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([prod]);
        const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue(ints);
        const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue([]);

        const input: StackAuditInput = {
          business_context: BASE_BUSINESS_CONTEXT,
          existing_stack: [],
          requirements: [
            { id: 'req-1', capability: 'sync A', priority: 'mandatory', source: 'user_defined', required_integration: { target_tool_name: 'Tool A', acceptable_mechanisms: ['native'] } },
          ],
          budget: BASE_BUDGET,
        };

        const audit = runDeterministicAudit(input, { candidateSlugs: ['synth-unknown-mech'] });
        spyProd.mockRestore();
        spyInts.mockRestore();
        spyPlans.mockRestore();

        const intConstraint = audit.candidate_evaluations[0]?.hard_constraints.results.find((r) => r.constraint_id === 'HC_MANDATORY_INTEGRATIONS');
        expect(intConstraint?.outcome).toBe('requires_verification');
        expect(intConstraint?.rationale).toContain('unknown integration mechanism');
      });

      it('6. User-reported integration claim without catalogue backing does not count as verified', () => {
        const prod: PublicProduct = {
          slug: 'synth-user-claimed',
          name: 'User Claimed Tool',
          category: 'CRM and Revenue Operations',
          description: 'No published integrations',
          primary_use_cases: [],
        };

        const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([prod]);
        const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue([]);
        const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue([]);

        const input: StackAuditInput = {
          business_context: BASE_BUSINESS_CONTEXT,
          existing_stack: [
            {
              id: 'inv-1',
              source: 'user_reported',
              product_name: 'User Claimed Tool',
              user_reported_capabilities: [],
              user_reported_integrations: ['Tool A'],
              status: 'essential',
            },
          ],
          requirements: [
            { id: 'req-1', capability: 'sync A', priority: 'mandatory', source: 'user_defined', required_integration: { target_tool_name: 'Tool A', acceptable_mechanisms: ['native'] } },
          ],
          budget: BASE_BUDGET,
        };

        const audit = runDeterministicAudit(input, { candidateSlugs: ['synth-user-claimed'] });
        spyProd.mockRestore();
        spyInts.mockRestore();
        spyPlans.mockRestore();

        const score = audit.candidate_evaluations[0]?.suitability_score;
        expect(score?.integration_fit_score).toBeNull();
        const dim = score?.evidence_completeness.find((d) => d.dimension === 'integration_compatibility');
        expect(dim?.status).toBe('insufficient');
        expect(dim?.verified_signals).toBe(0);
      });

      it('7. Integration requiring a plan not established as available produces requires_verification', () => {
        const summary = evaluateCandidateHardConstraints({
          candidate: {
            product_slug: 'synth-tiered-int',
            product_name: 'Tiered Tool',
            monthly_cost: 100,
            currency: 'USD',
            billing_interval: 'monthly',
            billing_basis: 'flat',
            annual_commitment_required: false,
            supported_integrations: [
              {
                target_tool_name: 'Salesforce',
                mechanism: 'native',
                status: 'supported',
                plan_dependency: 'Enterprise tier required',
              },
            ],
          },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: BASE_BUDGET,
          requirements: [
            {
              id: 'req-int',
              capability: 'SFDC sync',
              priority: 'mandatory',
              source: 'user_defined',
              required_integration: {
                target_tool_name: 'Salesforce',
                acceptable_mechanisms: ['native'],
              },
            },
          ],
        });

        const intRes = summary.results.find((r) => r.constraint_id === 'HC_MANDATORY_INTEGRATIONS');
        expect(intRes?.outcome).toBe('requires_verification');
        expect(intRes?.rationale).toContain('requires Enterprise tier required');
      });

      it('8. Multiple requirements evaluate independently with distinct evidence states', () => {
        const prod: PublicProduct = {
          slug: 'synth-multi-int',
          name: 'Multi Int Tool',
          category: 'CRM and Revenue Operations',
          description: 'Multi integration',
          primary_use_cases: [],
        };
        const ints: PublicIntegration[] = [
          { product_slug: 'synth-multi-int', target_name: 'Tool A', integration_type: 'native', verification_status: 'verified' },
          { product_slug: 'synth-multi-int', target_name: 'Tool B', integration_type: 'custom_sync', verification_status: 'verified' },
        ];

        const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([prod]);
        const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue(ints);
        const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue([]);

        const input: StackAuditInput = {
          business_context: BASE_BUSINESS_CONTEXT,
          existing_stack: [],
          requirements: [
            { id: 'r1', capability: 'A', priority: 'mandatory', source: 'user_defined', required_integration: { target_tool_name: 'Tool A', acceptable_mechanisms: ['native'] } },
            { id: 'r2', capability: 'B', priority: 'important', source: 'user_defined', required_integration: { target_tool_name: 'Tool B', acceptable_mechanisms: ['native'] } },
            { id: 'r3', capability: 'C', priority: 'optional', source: 'user_defined', required_integration: { target_tool_name: 'Tool C', acceptable_mechanisms: ['native'] } },
          ],
          budget: BASE_BUDGET,
        };

        const audit = runDeterministicAudit(input, { candidateSlugs: ['synth-multi-int'] });
        spyProd.mockRestore();
        spyInts.mockRestore();
        spyPlans.mockRestore();

        const score = audit.candidate_evaluations[0]?.suitability_score;
        expect(score?.integration_fit_score).toBeGreaterThan(0);
        expect(score?.integration_fit_score).toBeLessThan(100);
        const dim = score?.evidence_completeness.find((d) => d.dimension === 'integration_compatibility');
        expect(dim?.status).toBe('partial');
        expect(dim?.verified_signals).toBe(1);
        expect(dim?.total_signals).toBe(3);
      });
    });

    // -------------------------------------------------------------------------
    // B. Company-stage suitability (5 required scenarios)
    // -------------------------------------------------------------------------
    describe('B. Company-stage suitability (5 required scenarios)', () => {
      it('1. Verified match produces score 100 and sufficient evidence', () => {
        const prod: PublicProduct = {
          slug: 'synth-seed-fit',
          name: 'Seed Tool',
          category: 'CRM and Revenue Operations',
          description: 'Early stage tool',
          target_customer_segments: ['Early-stage Startup', 'Seed'],
        };
        const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([prod]);
        const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue([]);
        const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue([]);

        const audit = runDeterministicAudit(
          {
            business_context: { ...BASE_BUSINESS_CONTEXT, company_stage: 'seed' },
            existing_stack: [],
            requirements: [],
            budget: BASE_BUDGET,
          },
          { candidateSlugs: ['synth-seed-fit'] }
        );
        spyProd.mockRestore();
        spyPlans.mockRestore();
        spyInts.mockRestore();

        const score = audit.candidate_evaluations[0]?.suitability_score;
        expect(score?.stage_fit_score).toBe(100);
        const dim = score?.evidence_completeness.find((d) => d.dimension === 'company_stage_fit');
        expect(dim?.status).toBe('sufficient');
        expect(dim?.verified_signals).toBe(1);
      });

      it('2. Verified mismatch produces score 0 (NOT arbitrary 70) and sufficient evidence of mismatch', () => {
        const prod: PublicProduct = {
          slug: 'synth-enterprise-only',
          name: 'Enterprise Only Tool',
          category: 'CRM and Revenue Operations',
          description: 'Large enterprise tool',
          target_customer_segments: ['Enterprise'],
        };
        const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([prod]);
        const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue([]);
        const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue([]);

        const audit = runDeterministicAudit(
          {
            business_context: { ...BASE_BUSINESS_CONTEXT, company_stage: 'pre_seed' },
            existing_stack: [],
            requirements: [],
            budget: BASE_BUDGET,
          },
          { candidateSlugs: ['synth-enterprise-only'] }
        );
        spyProd.mockRestore();
        spyPlans.mockRestore();
        spyInts.mockRestore();

        const score = audit.candidate_evaluations[0]?.suitability_score;
        expect(score?.stage_fit_score).toBe(0); // MUST NOT be 70!
        const dim = score?.evidence_completeness.find((d) => d.dimension === 'company_stage_fit');
        expect(dim?.status).toBe('sufficient');
        expect(dim?.verified_signals).toBe(1);
      });

      it('3. Partial evidence produces score 50 and partial evidence status', () => {
        const prod: PublicProduct = {
          slug: 'synth-broad-tool',
          name: 'Broad Tool',
          category: 'CRM and Revenue Operations',
          description: 'Generic tool',
          target_customer_segments: ['Agency', 'All Sizes'],
        };
        const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([prod]);
        const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue([]);
        const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue([]);

        const audit = runDeterministicAudit(
          {
            business_context: { ...BASE_BUSINESS_CONTEXT, company_stage: 'growth' },
            existing_stack: [],
            requirements: [],
            budget: BASE_BUDGET,
          },
          { candidateSlugs: ['synth-broad-tool'] }
        );
        spyProd.mockRestore();
        spyPlans.mockRestore();
        spyInts.mockRestore();

        const score = audit.candidate_evaluations[0]?.suitability_score;
        expect(score?.stage_fit_score).toBe(50);
        const dim = score?.evidence_completeness.find((d) => d.dimension === 'company_stage_fit');
        expect(dim?.status).toBe('partial');
        expect(dim?.verified_signals).toBe(1);
      });

      it('4. Missing evidence produces null score, insufficient status and zero verified signals', () => {
        const prod: PublicProduct = {
          slug: 'synth-no-segments',
          name: 'No Segments Tool',
          category: 'CRM and Revenue Operations',
          description: 'No segments listed',
          target_customer_segments: [],
        };
        const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([prod]);
        const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue([]);
        const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue([]);

        const audit = runDeterministicAudit(
          {
            business_context: BASE_BUSINESS_CONTEXT,
            existing_stack: [],
            requirements: [],
            budget: BASE_BUDGET,
          },
          { candidateSlugs: ['synth-no-segments'] }
        );
        spyProd.mockRestore();
        spyPlans.mockRestore();
        spyInts.mockRestore();

        const score = audit.candidate_evaluations[0]?.suitability_score;
        expect(score?.stage_fit_score).toBeNull();
        const dim = score?.evidence_completeness.find((d) => d.dimension === 'company_stage_fit');
        expect(dim?.status).toBe('insufficient');
        expect(dim?.verified_signals).toBe(0);
      });

      it('5. Unverified user assertions cannot establish verified stage fit', () => {
        const prod: PublicProduct = {
          slug: 'synth-user-claimed-stage',
          name: 'User Claimed Stage Tool',
          category: 'CRM and Revenue Operations',
          description: 'No published segments',
          target_customer_segments: undefined,
        };
        const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([prod]);
        const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue([]);
        const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue([]);

        const audit = runDeterministicAudit(
          {
            business_context: { ...BASE_BUSINESS_CONTEXT, company_stage: 'series_a' },
            existing_stack: [
              {
                id: 'inv-usr',
                source: 'user_reported',
                product_name: 'User Claimed Stage Tool',
                user_reported_capabilities: ['Built for series A growth teams'],
                user_reported_integrations: [],
                status: 'essential',
              },
            ],
            requirements: [],
            budget: BASE_BUDGET,
          },
          { candidateSlugs: ['synth-user-claimed-stage'] }
        );
        spyProd.mockRestore();
        spyPlans.mockRestore();
        spyInts.mockRestore();

        const score = audit.candidate_evaluations[0]?.suitability_score;
        expect(score?.stage_fit_score).toBeNull();
        const dim = score?.evidence_completeness.find((d) => d.dimension === 'company_stage_fit');
        expect(dim?.status).toBe('insufficient');
        expect(dim?.verified_signals).toBe(0);
      });
    });

    // -------------------------------------------------------------------------
    // C. Pricing and budget constraints (10 required scenarios)
    // -------------------------------------------------------------------------
    describe('C. Pricing and budget constraints (10 required scenarios)', () => {
      it('1. Monthly total pricing evaluates directly against monthly recurring budget', () => {
        const summaryPass = evaluateCandidateHardConstraints({
          candidate: {
            product_slug: 'synth-flat',
            product_name: 'Flat Tool',
            monthly_cost: 300,
            currency: 'USD',
            billing_interval: 'monthly',
            billing_basis: 'flat',
            annual_commitment_required: false,
          },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: { ...BASE_BUDGET, max_recurring_budget: 500, currency: 'USD' },
          requirements: [],
        });
        expect(summaryPass.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING')?.outcome).toBe('pass');

        const summaryFail = evaluateCandidateHardConstraints({
          candidate: {
            product_slug: 'synth-flat-exp',
            product_name: 'Flat Exp Tool',
            monthly_cost: 600,
            currency: 'USD',
            billing_interval: 'monthly',
            billing_basis: 'flat',
            annual_commitment_required: false,
          },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: { ...BASE_BUDGET, max_recurring_budget: 500, currency: 'USD' },
          requirements: [],
        });
        expect(summaryFail.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING')?.outcome).toBe('fail');
      });

      it('2. Monthly per-seat pricing calculates total recurring spend and never compares unit price directly to budget', () => {
        // Unit price is 50 USD, budget is 400 USD. Direct comparison would falsely pass (50 < 400).
        // But confirmed seats is 10 seats -> total spend is 50 * 10 = 500 USD, which must fail budget of 400 USD!
        const summary = evaluateCandidateHardConstraints({
          candidate: {
            product_slug: 'synth-seat-tool',
            product_name: 'Seat Tool',
            monthly_cost: 50,
            currency: 'USD',
            billing_interval: 'monthly',
            billing_basis: 'seat',
            minimum_seats: 5,
            licensed_seats_confirmed: 10,
            annual_commitment_required: false,
          },
          business_context: { ...BASE_BUSINESS_CONTEXT, gtm_team_size: 10 },
          budget: { ...BASE_BUDGET, max_recurring_budget: 400, currency: 'USD' },
          requirements: [],
        });
        const res = summary.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
        expect(res?.outcome).toBe('fail');
        expect(res?.rationale).toContain('500 USD for 10 confirmed seats');
      });

      it('3. Annual pricing produces requires_verification', () => {
        const summary = evaluateCandidateHardConstraints({
          candidate: {
            product_slug: 'synth-annual',
            product_name: 'Annual Tool',
            monthly_cost: 300,
            currency: 'USD',
            billing_interval: 'annual',
            annual_commitment_required: false,
          },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: BASE_BUDGET,
          requirements: [],
        });
        expect(summary.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING')?.outcome).toBe('requires_verification');
      });

      it('4. Unknown billing interval produces requires_verification', () => {
        const summary = evaluateCandidateHardConstraints({
          candidate: {
            product_slug: 'synth-unknown-interval',
            product_name: 'Unknown Interval Tool',
            monthly_cost: 300,
            currency: 'USD',
            billing_interval: null,
            annual_commitment_required: false,
          },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: BASE_BUDGET,
          requirements: [],
        });
        expect(summary.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING')?.outcome).toBe('requires_verification');
      });

      it('5. Unknown billing basis produces requires_verification', () => {
        const summary = evaluateCandidateHardConstraints({
          candidate: {
            product_slug: 'synth-unknown-basis',
            product_name: 'Unknown Basis Tool',
            monthly_cost: 300,
            currency: 'USD',
            billing_interval: 'monthly',
            billing_basis: 'unknown',
            annual_commitment_required: false,
          },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: BASE_BUDGET,
          requirements: [],
        });
        expect(summary.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING')?.outcome).toBe('requires_verification');
      });

      it('6. Multiple priced plans preserves ambiguity and does not select an arbitrary plan', () => {
        const prod: PublicProduct = {
          slug: 'synth-multi-plan',
          name: 'Multi Plan Tool',
          category: 'CRM and Revenue Operations',
          description: 'Multiple plans available',
        };
        const plans: PublicPricingPlan[] = [
          { product_slug: 'synth-multi-plan', plan_name: 'Starter Plan', listed_price: 50, currency: 'USD', billing_interval: 'monthly' },
          { product_slug: 'synth-multi-plan', plan_name: 'Enterprise Plan', listed_price: 500, currency: 'USD', billing_interval: 'monthly' },
        ];

        const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([prod]);
        const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue(plans);
        const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue([]);

        const audit = runDeterministicAudit(
          {
            business_context: BASE_BUSINESS_CONTEXT,
            existing_stack: [],
            requirements: [],
            budget: { ...BASE_BUDGET, max_recurring_budget: 100 },
          },
          { candidateSlugs: ['synth-multi-plan'] }
        );
        spyProd.mockRestore();
        spyPlans.mockRestore();
        spyInts.mockRestore();

        const evalItem = audit.candidate_evaluations[0];
        const budgetRes = evalItem?.hard_constraints.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
        expect(budgetRes?.outcome).toBe('requires_verification');
        expect(budgetRes?.rationale).toContain('Multiple pricing plans published');
        expect(audit.evidence_limitations.some((l) => l.includes('plan tier relevance is ambiguous'))).toBe(true);
      });

      it('7. Multiple plans with different currencies preserves ambiguity and notes cross-currency FX requirement', () => {
        const prod: PublicProduct = {
          slug: 'synth-multi-fx',
          name: 'Multi FX Tool',
          category: 'CRM and Revenue Operations',
          description: 'Multi currency plans',
        };
        const plans: PublicPricingPlan[] = [
          { product_slug: 'synth-multi-fx', plan_name: 'US Plan', listed_price: 100, currency: 'USD', billing_interval: 'monthly' },
          { product_slug: 'synth-multi-fx', plan_name: 'EU Plan', listed_price: 90, currency: 'EUR', billing_interval: 'monthly' },
        ];

        const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([prod]);
        const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue(plans);
        const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue([]);

        const audit = runDeterministicAudit(
          {
            business_context: BASE_BUSINESS_CONTEXT,
            existing_stack: [],
            requirements: [],
            budget: BASE_BUDGET,
          },
          { candidateSlugs: ['synth-multi-fx'] }
        );
        spyProd.mockRestore();
        spyPlans.mockRestore();
        spyInts.mockRestore();

        expect(audit.evidence_limitations.some((l) => l.includes('cross-currency normalization requires explicit FX verification'))).toBe(true);
      });

      it('8. Missing confirmed seat quantity on per-seat plan produces requires_verification', () => {
        const summary = evaluateCandidateHardConstraints({
          candidate: {
            product_slug: 'synth-no-min-seats',
            product_name: 'No Min Seats Tool',
            monthly_cost: 30,
            currency: 'USD',
            billing_interval: 'monthly',
            billing_basis: 'seat',
            minimum_seats: null, // Missing!
            annual_commitment_required: false,
          },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: BASE_BUDGET,
          requirements: [],
        });
        const res = summary.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
        expect(res?.outcome).toBe('requires_verification');
        expect(res?.rationale).toContain('license seat quantity is not confirmed');
      });

      it('9. Annual commitment produces fail when user requires monthly billing', () => {
        const summary = evaluateCandidateHardConstraints({
          candidate: {
            product_slug: 'synth-lockin',
            product_name: 'Lockin Tool',
            monthly_cost: 100,
            currency: 'USD',
            billing_interval: 'monthly',
            annual_commitment_required: true,
          },
          business_context: BASE_BUSINESS_CONTEXT,
          budget: { ...BASE_BUDGET, max_acceptable_commitment: 'monthly', billing_preference: 'monthly' },
          requirements: [],
        });
        const res = summary.results.find((r) => r.constraint_id === 'HC_COMMITMENT_TOLERANCE');
        expect(res?.outcome).toBe('fail');
      });

      it('10. Missing or unlisted pricing evidence produces requires_verification with explicit limitation', () => {
        const prod: PublicProduct = {
          slug: 'synth-unpriced',
          name: 'Unpriced Tool',
          category: 'CRM and Revenue Operations',
          description: 'No pricing available',
        };
        const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([prod]);
        const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue([]);
        const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue([]);

        const audit = runDeterministicAudit(
          {
            business_context: BASE_BUSINESS_CONTEXT,
            existing_stack: [],
            requirements: [],
            budget: BASE_BUDGET,
          },
          { candidateSlugs: ['synth-unpriced'] }
        );
        spyProd.mockRestore();
        spyPlans.mockRestore();
        spyInts.mockRestore();

        const budgetRes = audit.candidate_evaluations[0]?.hard_constraints.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
        expect(budgetRes?.outcome).toBe('requires_verification');
        expect(audit.evidence_limitations.some((l) => l.includes('Published pricing plans unavailable for Unpriced Tool'))).toBe(true);
      });
    });

    // -------------------------------------------------------------------------
    // D. Source-data integrity and duplicate conflicts
    // -------------------------------------------------------------------------
    describe('D. Source-data integrity and duplicate conflicts', () => {
      it('records explicit limitation when duplicate inventory items contain conflicting fields', () => {
        const rawItems: StackInventoryItem[] = [
          {
            id: 'dup-1',
            source: 'published_catalogue',
            product_slug: 'synth-tool-conflict',
            product_name: 'Conflict Tool',
            recurring_cost: 100,
            currency: 'USD',
            user_reported_capabilities: [],
            user_reported_integrations: [],
            status: 'essential',
          },
          {
            id: 'dup-2',
            source: 'published_catalogue',
            product_slug: 'synth-tool-conflict',
            product_name: 'Conflict Tool',
            recurring_cost: 250, // Conflicting cost!
            currency: 'USD',
            user_reported_capabilities: [],
            user_reported_integrations: [],
            status: 'essential',
          },
        ];

        const prod: PublicProduct = {
          slug: 'synth-tool-conflict',
          name: 'Conflict Tool',
          category: 'CRM and Revenue Operations',
          description: 'Test tool',
        };
        const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([prod]);
        const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue([]);
        const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue([]);

        const audit = runDeterministicAudit({
          business_context: BASE_BUSINESS_CONTEXT,
          existing_stack: rawItems,
          requirements: [],
          budget: BASE_BUDGET,
        });
        spyProd.mockRestore();
        spyPlans.mockRestore();
        spyInts.mockRestore();

        expect(audit.evidence_limitations.some((l) => l.includes('Inventory conflict for item dup-1 and duplicate dup-2: conflicting recurring_cost (100 vs 250)'))).toBe(true);
      });
    });

    // -------------------------------------------------------------------------
    // E. Cross-module consistency and scoring invariants
    // -------------------------------------------------------------------------
    describe('E. Cross-module consistency and scoring invariants', () => {
      it('rejects dimension evaluation marked sufficient when verified signals count is 0', () => {
        expect(() => {
          DimensionEvaluationSchema.parse({
            score: 80,
            evidence_status: 'sufficient',
            total_signals: 2,
            verified_signals: 0, // Invariant: 0 verified signals cannot be sufficient!
          });
        }).toThrow('evidence_status cannot be sufficient when verified_signals is 0');
      });

      it('transparently reports scoring denominator weight excluding unverified dimensions', () => {
        const score = calculateCandidateSuitabilityScore({
          candidate_product_slug: 'synth-partial-scoring',
          has_hard_constraint_failure: false,
          functional_fit: { score: 90, evidence_status: 'sufficient', total_signals: 2, verified_signals: 2 }, // weight 0.30
          integration_compatibility: { score: null, evidence_status: 'insufficient', total_signals: 1, verified_signals: 0 }, // weight 0.25 (excluded)
          budget_fit: { score: 100, evidence_status: 'sufficient', total_signals: 1, verified_signals: 1 }, // weight 0.20
          company_stage_fit: { score: null, evidence_status: 'insufficient', total_signals: 1, verified_signals: 0 }, // weight 0.15 (excluded)
          india_market_suitability: { score: 50, evidence_status: 'partial', total_signals: 2, verified_signals: 1 }, // weight 0.10
        });

        // Active weights sum: 0.30 + 0.20 + 0.10 = 0.60
        expect(score.scoring_denominator_weight).toBe(0.6);
        expect(score.scored_dimensions_count).toBe(3);
        expect(score.total_dimensions_count).toBe(5);
        expect(score.status).toBe('evaluated');
      });

      it('forces ineligible status when hard constraint fails regardless of high scores', () => {
        const score = calculateCandidateSuitabilityScore({
          candidate_product_slug: 'synth-hard-fail',
          has_hard_constraint_failure: true,
          functional_fit: { score: 100, evidence_status: 'sufficient', total_signals: 1, verified_signals: 1 },
          integration_compatibility: { score: 100, evidence_status: 'sufficient', total_signals: 1, verified_signals: 1 },
          budget_fit: { score: 100, evidence_status: 'sufficient', total_signals: 1, verified_signals: 1 },
          company_stage_fit: { score: 100, evidence_status: 'sufficient', total_signals: 1, verified_signals: 1 },
          india_market_suitability: { score: 100, evidence_status: 'sufficient', total_signals: 1, verified_signals: 1 },
        });

        expect(score.status).toBe('ineligible');
      });
    });

    describe('Phase 4.2.4 Final Correction Pass: Rigorous Deterministic Engine Invariants', () => {
      describe('1. Budget constraint correctness & billing basis classification', () => {
        it('flat: passes when confirmed total <= max budget, fails when > max budget', () => {
          const passSummary = evaluateCandidateHardConstraints({
            candidate: {
              product_slug: 'synth-flat-pass',
              product_name: 'Flat Pass Tool',
              monthly_cost: 250,
              currency: 'USD',
              billing_interval: 'monthly',
              billing_basis: 'flat',
              annual_commitment_required: false,
            },
            business_context: BASE_BUSINESS_CONTEXT,
            budget: { ...BASE_BUDGET, max_recurring_budget: 300, currency: 'USD' },
            requirements: [],
          });
          expect(passSummary.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING')?.outcome).toBe('pass');

          const failSummary = evaluateCandidateHardConstraints({
            candidate: {
              product_slug: 'synth-flat-fail',
              product_name: 'Flat Fail Tool',
              monthly_cost: 350,
              currency: 'USD',
              billing_interval: 'monthly',
              billing_basis: 'flat',
              annual_commitment_required: false,
            },
            business_context: BASE_BUSINESS_CONTEXT,
            budget: { ...BASE_BUDGET, max_recurring_budget: 300, currency: 'USD' },
            requirements: [],
          });
          expect(failSummary.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING')?.outcome).toBe('fail');
        });

        it('seat/user: requires defensible licensed_seats_confirmed and never assumes GTM team size equals seats', () => {
          // Without licensed_seats_confirmed: requires_verification even if gtm_team_size is provided
          const unconfirmedSummary = evaluateCandidateHardConstraints({
            candidate: {
              product_slug: 'synth-seat-unconfirmed',
              product_name: 'Seat Unconfirmed Tool',
              monthly_cost: 40,
              currency: 'USD',
              billing_interval: 'monthly',
              billing_basis: 'seat',
              minimum_seats: 1,
              annual_commitment_required: false,
            },
            business_context: { ...BASE_BUSINESS_CONTEXT, gtm_team_size: 5 },
            budget: { ...BASE_BUDGET, max_recurring_budget: 500, currency: 'USD' },
            requirements: [],
          });
          const unconfRes = unconfirmedSummary.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
          expect(unconfRes?.outcome).toBe('requires_verification');
          expect(unconfRes?.rationale).toContain('cannot assume GTM team size equals licensed seats');

          // With confirmed seats: 5 seats * $40 = $200 <= $500 -> pass
          const confirmedPass = evaluateCandidateHardConstraints({
            candidate: {
              product_slug: 'synth-seat-conf-pass',
              product_name: 'Seat Confirmed Pass Tool',
              monthly_cost: 40,
              currency: 'USD',
              billing_interval: 'monthly',
              billing_basis: 'seat',
              minimum_seats: 1,
              licensed_seats_confirmed: 5,
              annual_commitment_required: false,
            },
            business_context: { ...BASE_BUSINESS_CONTEXT, gtm_team_size: 5 },
            budget: { ...BASE_BUDGET, max_recurring_budget: 500, currency: 'USD' },
            requirements: [],
          });
          expect(confirmedPass.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING')?.outcome).toBe('pass');

          // With confirmed seats: 15 seats * $40 = $600 > $500 -> fail
          const confirmedFail = evaluateCandidateHardConstraints({
            candidate: {
              product_slug: 'synth-seat-conf-fail',
              product_name: 'Seat Confirmed Fail Tool',
              monthly_cost: 40,
              currency: 'USD',
              billing_interval: 'monthly',
              billing_basis: 'seat',
              minimum_seats: 1,
              licensed_seats_confirmed: 15,
              annual_commitment_required: false,
            },
            business_context: { ...BASE_BUSINESS_CONTEXT, gtm_team_size: 5 },
            budget: { ...BASE_BUDGET, max_recurring_budget: 500, currency: 'USD' },
            requirements: [],
          });
          expect(confirmedFail.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING')?.outcome).toBe('fail');
        });

        it('account: requires confirmation that amount is total account-level charge', () => {
          // Without is_account_total_confirmed: requires_verification
          const unconfSummary = evaluateCandidateHardConstraints({
            candidate: {
              product_slug: 'synth-acct-unconf',
              product_name: 'Account Unconfirmed Tool',
              monthly_cost: 200,
              currency: 'USD',
              billing_interval: 'monthly',
              billing_basis: 'account',
              annual_commitment_required: false,
            },
            business_context: BASE_BUSINESS_CONTEXT,
            budget: { ...BASE_BUDGET, max_recurring_budget: 500, currency: 'USD' },
            requirements: [],
          });
          const unconfRes = unconfSummary.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
          expect(unconfRes?.outcome).toBe('requires_verification');
          expect(unconfRes?.rationale).toContain('lacks confirmation that listed amount is the complete total recurring charge');

          // With is_account_total_confirmed: true -> passes if <= budget, fails if > budget
          const confPass = evaluateCandidateHardConstraints({
            candidate: {
              product_slug: 'synth-acct-conf-pass',
              product_name: 'Account Confirmed Pass Tool',
              monthly_cost: 200,
              currency: 'USD',
              billing_interval: 'monthly',
              billing_basis: 'account',
              is_account_total_confirmed: true,
              annual_commitment_required: false,
            },
            business_context: BASE_BUSINESS_CONTEXT,
            budget: { ...BASE_BUDGET, max_recurring_budget: 500, currency: 'USD' },
            requirements: [],
          });
          expect(confPass.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING')?.outcome).toBe('pass');

          const confFail = evaluateCandidateHardConstraints({
            candidate: {
              product_slug: 'synth-acct-conf-fail',
              product_name: 'Account Confirmed Fail Tool',
              monthly_cost: 600,
              currency: 'USD',
              billing_interval: 'monthly',
              billing_basis: 'account',
              is_account_total_confirmed: true,
              annual_commitment_required: false,
            },
            business_context: BASE_BUSINESS_CONTEXT,
            budget: { ...BASE_BUDGET, max_recurring_budget: 500, currency: 'USD' },
            requirements: [],
          });
          expect(confFail.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING')?.outcome).toBe('fail');
        });

        it('usage: always produces requires_verification', () => {
          const usageSummary = evaluateCandidateHardConstraints({
            candidate: {
              product_slug: 'synth-usage-tool',
              product_name: 'Usage Tool',
              monthly_cost: 50,
              currency: 'USD',
              billing_interval: 'monthly',
              billing_basis: 'usage',
              annual_commitment_required: false,
            },
            business_context: BASE_BUSINESS_CONTEXT,
            budget: { ...BASE_BUDGET, max_recurring_budget: 500, currency: 'USD' },
            requirements: [],
          });
          const res = usageSummary.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
          expect(res?.outcome).toBe('requires_verification');
          expect(res?.rationale).toContain('usage-based pricing');
        });

        it('missing, empty, other, or unrecognized billing basis produces requires_verification', () => {
          for (const basis of [null, '', 'other', 'unknown', 'tier_credits']) {
            const summary = evaluateCandidateHardConstraints({
              candidate: {
                product_slug: 'synth-bad-basis',
                product_name: 'Bad Basis Tool',
                monthly_cost: 100,
                currency: 'USD',
                billing_interval: 'monthly',
                billing_basis: basis,
                annual_commitment_required: false,
              },
              business_context: BASE_BUSINESS_CONTEXT,
              budget: { ...BASE_BUDGET, max_recurring_budget: 500, currency: 'USD' },
              requirements: [],
            });
            const res = summary.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
            expect(res?.outcome).toBe('requires_verification');
            expect(res?.rationale).toContain('Billing basis is missing, empty, or unrecognized');
          }
        });

        it('rejects negative, NaN, and Infinity prices in candidate evaluation data', () => {
          expect(() => {
            CandidateEvaluationDataSchema.parse({
              product_slug: 'synth-neg-price',
              product_name: 'Negative Price Tool',
              monthly_cost: -50,
            });
          }).toThrow();

          expect(() => {
            CandidateEvaluationDataSchema.parse({
              product_slug: 'synth-nan-price',
              product_name: 'NaN Price Tool',
              monthly_cost: NaN,
            });
          }).toThrow();

          expect(() => {
            CandidateEvaluationDataSchema.parse({
              product_slug: 'synth-inf-price',
              product_name: 'Infinity Price Tool',
              monthly_cost: Infinity,
            });
          }).toThrow();

          expect(() => {
            PricingPlanSummarySchema.parse({
              plan_name: 'Negative Plan',
              listed_price: -10,
            });
          }).toThrow();
        });
      });

      describe('2. Shared integration matching utility', () => {
        it('matches names with word-order variations and normalized token equality', () => {
          expect(isIntegrationToolNameMatch('HubSpot CRM', 'CRM HubSpot')).toBe(true);
          expect(isIntegrationToolNameMatch('Salesforce', 'salesforce')).toBe(true);
          expect(isIntegrationToolNameMatch('Slack Platform', 'Slack')).toBe(true);
          expect(isIntegrationToolNameMatch('Slack', 'Slack Platform')).toBe(true);
        });

        it('strictly prevents subword substring collisions and generic word collisions', () => {
          expect(isIntegrationToolNameMatch('Hub', 'HubSpot')).toBe(false);
          expect(isIntegrationToolNameMatch('SuperHub', 'HubSpot')).toBe(false);
          expect(isIntegrationToolNameMatch('CRM', 'HubSpot CRM')).toBe(false);
          expect(isIntegrationToolNameMatch('Tool', 'Analytics Tool')).toBe(false);
        });

        it('evaluates all matching records so an earlier unverified record never hides a later verified record', () => {
          const req: GtmRequirement = {
            id: 'req-int-1',
            capability: 'Sync data to CRM',
            priority: 'mandatory',
            source: 'user_defined',
            required_integration: {
              target_tool_name: 'Mock CRM',
              acceptable_mechanisms: ['native'],
            },
          };

          const publishedRecords: PublicIntegration[] = [
            {
              product_slug: 'candidate-tool',
              target_name: 'Mock CRM',
              integration_type: 'custom',
              verification_status: 'unverified', // Earlier record is unverified
            },
            {
              product_slug: 'candidate-tool',
              target_name: 'Mock CRM',
              integration_type: 'native',
              verification_status: 'verified', // Later record is verified!
            },
          ];

          const res = evaluateSingleIntegrationRequirement(req, publishedRecords);
          expect(res.outcome).toBe('exact_verified_match');
          expect(res.is_verified).toBe(true);
          expect(res.resolved_mechanism).toBe('native');
        });
      });

      describe('3. Integration evidence correctness across 6 outcomes', () => {
        const createReq = (target: string, mechs: Array<'native' | 'public_api' | 'webhook'> = ['native']): GtmRequirement => ({
          id: `req-${target}`,
          capability: `Integrate with ${target}`,
          priority: 'mandatory',
          source: 'user_defined',
          required_integration: {
            target_tool_name: target,
            acceptable_mechanisms: mechs,
          },
        });

        it('outcome 1: exact verified match earns full credit and passes hard constraint', () => {
          const req = createReq('Sales CRM', ['native']);
          const pub: PublicIntegration[] = [
            {
              product_slug: 'cand',
              target_name: 'Sales CRM',
              integration_type: 'native',
              verification_status: 'verified',
            },
          ];
          const summary = evaluateAllIntegrationRequirements([req], pub);
          expect(summary.exact_verified_count).toBe(1);
          expect(summary.overall_score).toBe(100);
          expect(summary.evidence_status).toBe('sufficient');
          expect(summary.has_hard_failure).toBe(false);
          expect(summary.has_unverified).toBe(false);
        });

        it('outcome 2: verified incompatible mechanism earns 0 credit and causes hard failure', () => {
          const req = createReq('Data Warehouse', ['native']);
          const pub: PublicIntegration[] = [
            {
              product_slug: 'cand',
              target_name: 'Data Warehouse',
              integration_type: 'third_party_connector', // Incompatible with ['native']!
              verification_status: 'verified',
            },
          ];
          const summary = evaluateAllIntegrationRequirements([req], pub);
          expect(summary.incompatible_count).toBe(1);
          expect(summary.overall_score).toBe(0); // Incompatible NEVER earns positive partial credit!
          expect(summary.evidence_status).toBe('insufficient');
          expect(summary.has_hard_failure).toBe(true);
        });

        it('outcome 3: plan-dependent integration requires verification unless plan is established', () => {
          const req = createReq('Marketing Suite', ['native']);
          const pub: PublicIntegration[] = [
            {
              product_slug: 'cand',
              target_name: 'Marketing Suite',
              integration_type: 'native',
              verification_status: 'verified',
              plan_dependency: 'Enterprise Plan',
            },
          ];

          // Without established plan: plan_dependent -> unverified
          const summaryWithoutPlan = evaluateAllIntegrationRequirements([req], pub);
          expect(summaryWithoutPlan.plan_dependent_count).toBe(1);
          expect(summaryWithoutPlan.overall_score).toBe(0);
          expect(summaryWithoutPlan.has_unverified).toBe(true);

          // With confirmed matching plan: exact_verified_match
          const summaryWithPlan = evaluateAllIntegrationRequirements([req], pub, {
            product_slug: 'cand',
            plan_name: 'Enterprise Plan',
          });
          expect(summaryWithPlan.exact_verified_count).toBe(1);
          expect(summaryWithPlan.overall_score).toBe(100);
          expect(summaryWithPlan.evidence_status).toBe('sufficient');
        });

        it('outcome 4: unknown integration mechanism produces unknown_mechanism and requires verification', () => {
          const req = createReq('Billing System', ['native']);
          const pub: PublicIntegration[] = [
            {
              product_slug: 'cand',
              target_name: 'Billing System',
              integration_type: 'zapier_or_other_unrecognized',
              verification_status: 'verified',
            },
          ];
          const summary = evaluateAllIntegrationRequirements([req], pub);
          expect(summary.unknown_mechanism_count).toBe(1);
          expect(summary.overall_score).toBe(0);
          expect(summary.has_unverified).toBe(true);
        });

        it('outcome 5: no matching published evidence produces no_matching_evidence and requires verification', () => {
          const req = createReq('Unlisted Tool', ['native']);
          const summary = evaluateAllIntegrationRequirements([req], []);
          expect(summary.no_matching_evidence_count).toBe(1);
          expect(summary.overall_score).toBe(0);
          expect(summary.has_unverified).toBe(true);
          expect(summary.unmatched_targets).toContain('Unlisted Tool');
        });
      });

      describe('4. Complete pricing-plan evidence preservation', () => {
        it('preserves all pricing plan fields and flags quote-based pricing as requiring verification', () => {
          const prod: PublicProduct = {
            slug: 'synth-quote-tool',
            name: 'Quote Tool',
            category: 'CRM and Revenue Operations',
            description: 'Quote based tool',
          };
          const plans: PublicPricingPlan[] = [
            {
              product_slug: 'synth-quote-tool',
              plan_name: 'Custom Enterprise',
              listed_price: 100, // Has a listed number, but pricing_status is custom_quote!
              currency: 'USD',
              billing_interval: 'monthly',
              billing_basis: 'flat',
              pricing_status: 'custom_quote',
              minimum_seats: 1,
              usage_limits: 'Unlimited',
              annual_commitment: false,
              tax_treatment: 'exclusive',
            },
          ];

          const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([prod]);
          const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue(plans);
          const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue([]);

          const audit = runDeterministicAudit(
            {
              business_context: BASE_BUSINESS_CONTEXT,
              existing_stack: [],
              requirements: [],
              budget: { ...BASE_BUDGET, max_recurring_budget: 500, currency: 'USD' },
            },
            { candidateSlugs: ['synth-quote-tool'] }
          );

          spyProd.mockRestore();
          spyPlans.mockRestore();
          spyInts.mockRestore();

          const candEval = audit.candidate_evaluations[0];
          const budgetRes = candEval?.hard_constraints.results.find((r) => r.constraint_id === 'HC_BUDGET_CEILING');
          expect(budgetRes?.outcome).toBe('requires_verification');
          expect(budgetRes?.rationale).toContain('custom or unlisted pricing requires commercial verification');
        });
      });

      describe('5. Evidence-state validation in DimensionEvaluationSchema', () => {
        it('throws when insufficient evidence claims positive score', () => {
          expect(() => {
            DimensionEvaluationSchema.parse({
              score: 75,
              evidence_status: 'insufficient',
              total_signals: 2,
              verified_signals: 0,
            });
          }).toThrow('score cannot be positive when evidence_status is insufficient');
        });

        it('throws when insufficient evidence claims verified_signals > 0', () => {
          expect(() => {
            DimensionEvaluationSchema.parse({
              score: null,
              evidence_status: 'insufficient',
              total_signals: 2,
              verified_signals: 1,
            });
          }).toThrow('evidence_status cannot be insufficient when verified_signals is greater than 0');
        });

        it('throws when partial evidence claims 0 verified signals', () => {
          expect(() => {
            DimensionEvaluationSchema.parse({
              score: 50,
              evidence_status: 'partial',
              total_signals: 2,
              verified_signals: 0,
            });
          }).toThrow('evidence_status cannot be partial when verified_signals is 0');
        });

        it('throws when sufficient evidence has null score', () => {
          expect(() => {
            DimensionEvaluationSchema.parse({
              score: null,
              evidence_status: 'sufficient',
              total_signals: 2,
              verified_signals: 2,
            });
          }).toThrow('evidence_status cannot be sufficient when verified_signals is 0 or score is null');
        });

        it('throws when verified_signals exceeds total_signals', () => {
          expect(() => {
            DimensionEvaluationSchema.parse({
              score: 100,
              evidence_status: 'sufficient',
              total_signals: 2,
              verified_signals: 3,
            });
          }).toThrow('verified_signals cannot exceed total_signals');
        });
      });

      describe('6. Company-stage matching & classifyCustomerSegment', () => {
        it('classifies canonical customer segments correctly', () => {
          expect(classifyCustomerSegment('SMB')).toBe('small_business');
          expect(classifyCustomerSegment('Small business')).toBe('small_business');
          expect(classifyCustomerSegment('Early Stage Startup')).toBe('startup');
          expect(classifyCustomerSegment('Growth / scaleup')).toBe('growth_scaleup');
          expect(classifyCustomerSegment('Series A')).toBe('growth_scaleup');
          expect(classifyCustomerSegment('Mid Market')).toBe('mid_market');
          expect(classifyCustomerSegment('Enterprise')).toBe('enterprise');
          expect(classifyCustomerSegment('Agency')).toBe('agency');
        });

        it('strictly classifies All industries, All verticals, and non-stage phrases as unrecognized', () => {
          expect(classifyCustomerSegment('All industries')).toBe('unrecognized');
          expect(classifyCustomerSegment('All verticals')).toBe('unrecognized');
          expect(classifyCustomerSegment('Healthcare industry')).toBe('unrecognized');
          expect(classifyCustomerSegment('')).toBe('unrecognized');
          expect(classifyCustomerSegment('Random segment')).toBe('unrecognized');
        });

        it('scores exact match 100, agency 50, mismatch 0, and unrecognized null in audit engine', () => {
          const createProduct = (slug: string, segments: string[]): PublicProduct => ({
            slug,
            name: `Tool ${slug}`,
            category: 'CRM and Revenue Operations',
            description: `Tool for ${slug}`,
            target_customer_segments: segments,
          });

          const prodMatch = createProduct('prod-match', ['Startup']);
          const prodAgency = createProduct('prod-agency', ['Agency']);
          const prodMismatch = createProduct('prod-mismatch', ['Enterprise']);
          const prodUnrec = createProduct('prod-unrec', ['All industries']);

          const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([
            prodMatch,
            prodAgency,
            prodMismatch,
            prodUnrec,
          ]);
          const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue([]);
          const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockReturnValue([]);

          const audit = runDeterministicAudit(
            {
              business_context: { ...BASE_BUSINESS_CONTEXT, company_stage: 'seed' }, // matches 'startup'
              existing_stack: [],
              requirements: [],
              budget: BASE_BUDGET,
            },
            { candidateSlugs: ['prod-match', 'prod-agency', 'prod-mismatch', 'prod-unrec'] }
          );

          spyProd.mockRestore();
          spyPlans.mockRestore();
          spyInts.mockRestore();

          const evMatch = audit.candidate_evaluations.find((e) => e.candidate_product_slug === 'prod-match');
          const evAgency = audit.candidate_evaluations.find((e) => e.candidate_product_slug === 'prod-agency');
          const evMismatch = audit.candidate_evaluations.find((e) => e.candidate_product_slug === 'prod-mismatch');
          const evUnrec = audit.candidate_evaluations.find((e) => e.candidate_product_slug === 'prod-unrec');

          expect(evMatch?.suitability_score?.stage_fit_score).toBe(100);
          expect(evAgency?.suitability_score?.stage_fit_score).toBe(50);
          expect(evMismatch?.suitability_score?.stage_fit_score).toBe(0);
          expect(evUnrec?.suitability_score?.stage_fit_score).toBeNull();

          // Unrecognized segment does not establish recognized stage -> evidence limitation logged
          expect(
            audit.evidence_limitations.some((l) =>
              l.includes('Target customer segments do not establish recognized company-stage applicability')
            )
          ).toBe(true);
        });
      });
    });

    describe('Phase 4.2.5 Final Integration Evaluator Corrections Suite', () => {
      const createReq = (target: string, mechs: Array<'native' | 'public_api' | 'webhook' | 'third_party_connector' | 'custom'> = ['native']): GtmRequirement => ({
        id: `req-${target.toLowerCase().replace(/[^a-z0-9]/g, '-')}`,
        capability: `Integration with ${target}`,
        priority: 'mandatory',
        source: 'user_defined',
        required_integration: {
          target_tool_name: target,
          acceptable_mechanisms: mechs,
        },
      });

      it('verifies explicit outcome precedence hierarchy', () => {
        expect(OUTCOME_PRECEDENCE.exact_verified_match).toBeLessThan(OUTCOME_PRECEDENCE.verified_partial_match);
        expect(OUTCOME_PRECEDENCE.verified_partial_match).toBeLessThan(OUTCOME_PRECEDENCE.plan_dependent);
        expect(OUTCOME_PRECEDENCE.plan_dependent).toBeLessThan(OUTCOME_PRECEDENCE.verified_incompatible);
        expect(OUTCOME_PRECEDENCE.verified_incompatible).toBeLessThan(OUTCOME_PRECEDENCE.unknown_mechanism);
        expect(OUTCOME_PRECEDENCE.unknown_mechanism).toBeLessThan(OUTCOME_PRECEDENCE.no_matching_evidence);
      });

      // 1. Native exact match
      it('1. Native exact match: verified native integration produces exact_verified_match', () => {
        const req = createReq('Salesforce CRM', ['native', 'public_api']);
        const pub: PublicIntegration[] = [
          { product_slug: 'cand', target_name: 'Salesforce CRM', integration_type: 'native', verification_status: 'verified' },
        ];
        const res = evaluateSingleIntegrationRequirement(req, pub);
        expect(res.outcome).toBe('exact_verified_match');
        expect(res.resolved_mechanism).toBe('native');
        expect(res.is_verified).toBe(true);
      });

      // 2. Acceptable non-native partial match
      it('2. Acceptable non-native partial match: verified public_api produces verified_partial_match', () => {
        const req = createReq('HubSpot CRM', ['native', 'public_api']);
        const pub: PublicIntegration[] = [
          { product_slug: 'cand', target_name: 'HubSpot CRM', integration_type: 'public_api', verification_status: 'verified' },
        ];
        const res = evaluateSingleIntegrationRequirement(req, pub);
        expect(res.outcome).toBe('verified_partial_match');
        expect(res.resolved_mechanism).toBe('public_api');
        expect(res.is_verified).toBe(true);
      });

      // 3. Incompatible mechanism
      it('3. Incompatible mechanism: mechanism not in acceptable produces verified_incompatible', () => {
        const req = createReq('Snowflake', ['native']);
        const pub: PublicIntegration[] = [
          { product_slug: 'cand', target_name: 'Snowflake', integration_type: 'webhook', verification_status: 'verified' },
        ];
        const res = evaluateSingleIntegrationRequirement(req, pub);
        expect(res.outcome).toBe('verified_incompatible');
        expect(res.resolved_mechanism).toBe('webhook');
        expect(res.is_verified).toBe(true);
      });

      // 4. Unknown mechanism
      it('4. Unknown mechanism: unclassified mechanism or unverified record produces unknown_mechanism', () => {
        const req = createReq('Billing Engine', ['native', 'public_api']);
        const pubUnrec: PublicIntegration[] = [
          { product_slug: 'cand', target_name: 'Billing Engine', integration_type: 'zapier_custom_bridge', verification_status: 'verified' },
        ];
        const resUnrec = evaluateSingleIntegrationRequirement(req, pubUnrec);
        expect(resUnrec.outcome).toBe('unknown_mechanism');
        expect(resUnrec.resolved_mechanism).toBe('unknown');

        const pubUnconf: PublicIntegration[] = [
          { product_slug: 'cand', target_name: 'Billing Engine', integration_type: 'native', verification_status: 'unverified' },
        ];
        const resUnconf = evaluateSingleIntegrationRequirement(req, pubUnconf);
        expect(resUnconf.outcome).toBe('unknown_mechanism');
        expect(resUnconf.is_verified).toBe(false);
      });

      // 5. Plan dependency satisfied
      it('5. Plan dependency satisfied: resolves to exact_verified_match or verified_partial_match when plan is confirmed', () => {
        const reqNative = createReq('Marketo', ['native']);
        const pubNative: PublicIntegration[] = [
          { product_slug: 'cand', target_name: 'Marketo', integration_type: 'native', verification_status: 'verified', plan_dependency: 'Enterprise Tier' },
        ];
        const resNative = evaluateSingleIntegrationRequirement(reqNative, pubNative, { product_slug: 'cand', plan_name: 'Enterprise Plan' });
        expect(resNative.outcome).toBe('exact_verified_match');
        expect(resNative.plan_dependency).toBe('Enterprise Tier');

        const reqApi = createReq('Marketo', ['public_api']);
        const pubApi: PublicIntegration[] = [
          { product_slug: 'cand', target_name: 'Marketo', integration_type: 'public_api', verification_status: 'verified', plan_dependency: 'Pro Plan' },
        ];
        const resApi = evaluateSingleIntegrationRequirement(reqApi, pubApi, { product_slug: 'cand', plan_name: 'Professional' });
        expect(resApi.outcome).toBe('verified_partial_match');
      });

      // 6. Plan dependency unconfirmed
      it('6. Plan dependency unconfirmed: acceptable mechanism with unconfirmed plan produces plan_dependent', () => {
        const req = createReq('Marketo', ['native']);
        const pub: PublicIntegration[] = [
          { product_slug: 'cand', target_name: 'Marketo', integration_type: 'native', verification_status: 'verified', plan_dependency: 'Enterprise Plan' },
        ];
        // Without plan:
        const resNoPlan = evaluateSingleIntegrationRequirement(req, pub, null);
        expect(resNoPlan.outcome).toBe('plan_dependent');

        // With wrong tier plan:
        const resWrongTier = evaluateSingleIntegrationRequirement(req, pub, { product_slug: 'cand', plan_name: 'Starter Plan' });
        expect(resWrongTier.outcome).toBe('plan_dependent');
      });

      // 7. Exact verified record after an earlier plan-dependent record
      it('7. Exact verified record after an earlier plan-dependent record is not hidden', () => {
        const req = createReq('Sales CRM', ['native']);
        const pub: PublicIntegration[] = [
          { product_slug: 'cand', target_name: 'Sales CRM', integration_type: 'native', verification_status: 'verified', plan_dependency: 'Enterprise' },
          { product_slug: 'cand', target_name: 'Sales CRM', integration_type: 'native', verification_status: 'verified' }, // No plan restriction!
        ];
        const res = evaluateSingleIntegrationRequirement(req, pub, null);
        expect(res.outcome).toBe('exact_verified_match');
        expect(res.plan_dependency).toBeNull();
      });

      // 8. Exact verified record after an earlier incompatible record
      it('8. Exact verified record after an earlier incompatible record is not hidden', () => {
        const req = createReq('Customer Data', ['native']);
        const pub: PublicIntegration[] = [
          { product_slug: 'cand', target_name: 'Customer Data', integration_type: 'custom', verification_status: 'verified' }, // Incompatible
          { product_slug: 'cand', target_name: 'Customer Data', integration_type: 'native', verification_status: 'verified' }, // Exact match
        ];
        const res = evaluateSingleIntegrationRequirement(req, pub);
        expect(res.outcome).toBe('exact_verified_match');
        expect(res.resolved_mechanism).toBe('native');
      });

      // 9. Unverified record before a verified record
      it('9. Unverified record before a verified record does not override verified match', () => {
        const req = createReq('Pipeline CRM', ['native']);
        const pub: PublicIntegration[] = [
          { product_slug: 'cand', target_name: 'Pipeline CRM', integration_type: 'native', verification_status: 'unverified' },
          { product_slug: 'cand', target_name: 'Pipeline CRM', integration_type: 'native', verification_status: 'verified' },
        ];
        const res = evaluateSingleIntegrationRequirement(req, pub);
        expect(res.outcome).toBe('exact_verified_match');
        expect(res.is_verified).toBe(true);
      });

      // 10. Both target name fields evaluated independently
      describe('10. Both target name fields evaluated independently', () => {
        it('matches when target_product_name mismatches but target_name matches', () => {
          const record: PublicIntegration = {
            product_slug: 'cand',
            target_name: 'HubSpot CRM',
            target_product_name: 'Legacy Marketing Suite',
            integration_type: 'native',
            verification_status: 'verified',
          };
          expect(isRecordTargetMatch('HubSpot CRM', record)).toBe(true);
        });

        it('matches when target_product_name matches but target_name mismatches', () => {
          const record: PublicIntegration = {
            product_slug: 'cand',
            target_name: 'legacy_connector_01',
            target_product_name: 'HubSpot CRM',
            integration_type: 'native',
            verification_status: 'verified',
          };
          expect(isRecordTargetMatch('HubSpot CRM', record)).toBe(true);
        });

        it('matches when both fields match', () => {
          const record: PublicIntegration = {
            product_slug: 'cand',
            target_name: 'HubSpot CRM',
            target_product_name: 'CRM HubSpot',
            integration_type: 'native',
            verification_status: 'verified',
          };
          expect(isRecordTargetMatch('HubSpot CRM', record)).toBe(true);
        });

        it('does not match when neither field matches', () => {
          const record: PublicIntegration = {
            product_slug: 'cand',
            target_name: 'Slack',
            target_product_name: 'Messaging App',
            integration_type: 'native',
            verification_status: 'verified',
          };
          expect(isRecordTargetMatch('HubSpot CRM', record)).toBe(false);
        });
      });

      // 11. Partial-only evidence produces a schema-valid partial result
      it('11. Partial-only evidence produces a schema-valid partial result with positive score and verified signals', () => {
        const req = createReq('Webhooks Hub', ['webhook']);
        const pub: PublicIntegration[] = [
          { product_slug: 'cand', target_name: 'Webhooks Hub', integration_type: 'webhook', verification_status: 'verified' },
        ];
        const summary = evaluateAllIntegrationRequirements([req], pub);
        expect(summary.exact_verified_count).toBe(0);
        expect(summary.partial_verified_count).toBe(1);
        expect(summary.verified_signals).toBe(1);
        expect(summary.total_signals).toBe(1);
        expect(summary.overall_score).toBe(50);
        expect(summary.evidence_status).toBe('partial');

        // Must parse cleanly under DimensionEvaluationSchema without throwing:
        expect(() => {
          DimensionEvaluationSchema.parse({
            score: summary.overall_score,
            evidence_status: summary.evidence_status,
            total_signals: summary.total_signals,
            verified_signals: summary.verified_signals,
          });
        }).not.toThrow();
      });

      // 12. Partial and exact matches produce consistent score and verified-signal counts
      it('12. Partial and exact matches produce consistent score and verified-signal counts', () => {
        const reqExact = createReq('Tool Native', ['native']);
        const reqPartial = createReq('Tool API', ['public_api']);
        const pub: PublicIntegration[] = [
          { product_slug: 'cand', target_name: 'Tool Native', integration_type: 'native', verification_status: 'verified' },
          { product_slug: 'cand', target_name: 'Tool API', integration_type: 'public_api', verification_status: 'verified' },
        ];
        const summary = evaluateAllIntegrationRequirements([reqExact, reqPartial], pub);
        expect(summary.exact_verified_count).toBe(1);
        expect(summary.partial_verified_count).toBe(1);
        expect(summary.verified_signals).toBe(2);
        expect(summary.total_signals).toBe(2);
        // (1 * 1.0 + 1 * 0.5) / 2 = 75%
        expect(summary.overall_score).toBe(75);
        expect(summary.evidence_status).toBe('partial');
        expect(summary.has_hard_failure).toBe(false);
        expect(summary.has_unverified).toBe(false);

        expect(() => {
          DimensionEvaluationSchema.parse({
            score: summary.overall_score,
            evidence_status: summary.evidence_status,
            total_signals: summary.total_signals,
            verified_signals: summary.verified_signals,
          });
        }).not.toThrow();
      });

      // 13. Incompatible mechanisms receive zero positive credit
      it('13. Incompatible mechanisms receive zero positive credit and cause hard failure', () => {
        const req = createReq('Database', ['native']);
        const pub: PublicIntegration[] = [
          { product_slug: 'cand', target_name: 'Database', integration_type: 'custom', verification_status: 'verified' },
        ];
        const summary = evaluateAllIntegrationRequirements([req], pub);
        expect(summary.incompatible_count).toBe(1);
        expect(summary.exact_verified_count).toBe(0);
        expect(summary.partial_verified_count).toBe(0);
        expect(summary.verified_signals).toBe(0);
        expect(summary.overall_score).toBe(0); // Zero credit!
        expect(summary.evidence_status).toBe('insufficient');
        expect(summary.has_hard_failure).toBe(true);
      });

      // 14. Record ordering does not change the final result
      it('14. Record ordering does not change the final evaluation result', () => {
        const req = createReq('Unified CRM', ['native', 'public_api']);
        const recordIncomp: PublicIntegration = {
          product_slug: 'cand',
          target_name: 'Unified CRM',
          integration_type: 'webhook',
          verification_status: 'verified',
        };
        const recordPlanDep: PublicIntegration = {
          product_slug: 'cand',
          target_name: 'Unified CRM',
          integration_type: 'native',
          verification_status: 'verified',
          plan_dependency: 'Enterprise Plan',
        };
        const recordExact: PublicIntegration = {
          product_slug: 'cand',
          target_name: 'Unified CRM',
          integration_type: 'native',
          verification_status: 'verified',
        };

        // Permutation 1: Incompatible, Plan-dependent, Exact
        const res1 = evaluateSingleIntegrationRequirement(req, [recordIncomp, recordPlanDep, recordExact], null);
        // Permutation 2: Plan-dependent, Exact, Incompatible
        const res2 = evaluateSingleIntegrationRequirement(req, [recordPlanDep, recordExact, recordIncomp], null);
        // Permutation 3: Exact, Incompatible, Plan-dependent
        const res3 = evaluateSingleIntegrationRequirement(req, [recordExact, recordIncomp, recordPlanDep], null);

        expect(res1.outcome).toBe('exact_verified_match');
        expect(res2.outcome).toBe('exact_verified_match');
        expect(res3.outcome).toBe('exact_verified_match');
        expect(res1.matched_record).toBe(recordExact);
        expect(res2.matched_record).toBe(recordExact);
        expect(res3.matched_record).toBe(recordExact);
      });

      // 15. Hard constraints and suitability scoring agree on the same integration evidence
      it('15. Hard constraints and suitability scoring agree on the same integration evidence', () => {
        const prodPass: PublicProduct = {
          slug: 'synth-agree-pass',
          name: 'Agree Pass Tool',
          category: 'CRM and Revenue Operations',
          description: 'Pass integration',
          primary_use_cases: [],
        };
        const prodFail: PublicProduct = {
          slug: 'synth-agree-fail',
          name: 'Agree Fail Tool',
          category: 'CRM and Revenue Operations',
          description: 'Fail integration',
          primary_use_cases: [],
        };

        const intsPass: PublicIntegration[] = [
          { product_slug: 'synth-agree-pass', target_name: 'Salesforce', integration_type: 'native', verification_status: 'verified' },
        ];
        const intsFail: PublicIntegration[] = [
          { product_slug: 'synth-agree-fail', target_name: 'Salesforce', integration_type: 'custom', verification_status: 'verified' },
        ];

        const spyProd = vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue([prodPass, prodFail]);
        const spyInts = vi.spyOn(catalogue, 'getPublishedIntegrations').mockImplementation((slug) => {
          if (slug === 'synth-agree-pass') return intsPass;
          if (slug === 'synth-agree-fail') return intsFail;
          return [];
        });
        const spyPlans = vi.spyOn(catalogue, 'getPublishedPricingPlans').mockReturnValue([]);

        const input: StackAuditInput = {
          business_context: BASE_BUSINESS_CONTEXT,
          existing_stack: [],
          requirements: [
            { id: 'r1', capability: 'CRM sync', priority: 'mandatory', source: 'user_defined', required_integration: { target_tool_name: 'Salesforce', acceptable_mechanisms: ['native'] } },
          ],
          budget: BASE_BUDGET,
        };

        const audit = runDeterministicAudit(input, { candidateSlugs: ['synth-agree-pass', 'synth-agree-fail'] });
        spyProd.mockRestore();
        spyInts.mockRestore();
        spyPlans.mockRestore();

        const evalPass = audit.candidate_evaluations.find((e) => e.candidate_product_slug === 'synth-agree-pass');
        const evalFail = audit.candidate_evaluations.find((e) => e.candidate_product_slug === 'synth-agree-fail');

        // Agree on pass:
        expect(evalPass?.hard_constraints.results.find((r) => r.constraint_id === 'HC_MANDATORY_INTEGRATIONS')?.outcome).toBe('pass');
        expect(evalPass?.suitability_score?.integration_fit_score).toBe(100);

        // Agree on fail:
        expect(evalFail?.hard_constraints.results.find((r) => r.constraint_id === 'HC_MANDATORY_INTEGRATIONS')?.outcome).toBe('fail');
        expect(evalFail?.hard_constraints.overall_outcome).toBe('fail');
        expect(evalFail?.suitability_score?.integration_fit_score).toBeNull(); // Insufficient evidence dimension sets score to null
        expect(evalFail?.suitability_score?.status).toBe('ineligible'); // Hard constraint failure overrides score!
      });

      // Plan dependency matching safety checks (Section 5)
      describe('Plan dependency matching safety checks', () => {
        it('positive: matches standard synonyms and word-order variations', () => {
          expect(isPlanDependencySatisfied('Enterprise', { product_slug: 'c', plan_name: 'Enterprise Plan' }).isSatisfied).toBe(true);
          expect(isPlanDependencySatisfied('Enterprise tier required', { product_slug: 'c', plan_name: 'Enterprise Edition' }).isSatisfied).toBe(true);
          expect(isPlanDependencySatisfied('Professional', { product_slug: 'c', plan_name: 'Pro Plan' }).isSatisfied).toBe(true);
          expect(isPlanDependencySatisfied('Available on Pro or Enterprise', { product_slug: 'c', plan_name: 'Enterprise' }).isSatisfied).toBe(true);
        });

        it('negative: avoids false positive from short plan names embedded in unrelated words', () => {
          // "Pro" must not match "Protection Plan"
          expect(isPlanDependencySatisfied('Protection Plan required', { product_slug: 'c', plan_name: 'Pro' }).isSatisfied).toBe(false);
          // "Starter" cannot satisfy "Enterprise tier"
          expect(isPlanDependencySatisfied('Enterprise Plan', { product_slug: 'c', plan_name: 'Starter' }).isSatisfied).toBe(false);
        });

        it('ambiguous: flags custom quotes and add-on requirements as ambiguous', () => {
          const resAddon = isPlanDependencySatisfied('Add-on package required', { product_slug: 'c', plan_name: 'Enterprise' });
          expect(resAddon.isSatisfied).toBe(false);
          expect(resAddon.isAmbiguous).toBe(true);

          const resCustom = isPlanDependencySatisfied('Requires custom enterprise quote', { product_slug: 'c', plan_name: 'Enterprise' });
          expect(resCustom.isSatisfied).toBe(false);
          expect(resCustom.isAmbiguous).toBe(true);
        });
      });

      // DEDICATED REGRESSION SUITE FOR PHASE 4.2.6 DETERMINISM AND EVIDENCE CORRECTIONS
      describe('Phase 4.2.6 Final Determinism and Evidence Corrections', () => {
        // 1. Conservative Plan Dependency Matching
        describe('1. Conservative Plan Dependency Matching', () => {
          it('satisfies identical and synonym tier identities (word-order independent)', () => {
            // Enterprise matches Enterprise
            expect(isPlanDependencySatisfied('Enterprise', { product_slug: 'c', plan_name: 'Enterprise' }).isSatisfied).toBe(true);
            // Enterprise Plan matches Plan Enterprise
            expect(isPlanDependencySatisfied('Enterprise Plan', { product_slug: 'c', plan_name: 'Plan Enterprise' }).isSatisfied).toBe(true);
            // Professional synonym matches Pro
            expect(isPlanDependencySatisfied('Professional Plan', { product_slug: 'c', plan_name: 'Pro' }).isSatisfied).toBe(true);
            expect(isPlanDependencySatisfied('Pro Tier', { product_slug: 'c', plan_name: 'Professional' }).isSatisfied).toBe(true);
          });

          it('rejects additional or conflicting tier qualifiers (Enterprise vs Enterprise Lite) as ambiguous', () => {
            const resLite = isPlanDependencySatisfied('Enterprise', { product_slug: 'c', plan_name: 'Enterprise Lite' });
            expect(resLite.isSatisfied).toBe(false);
            expect(resLite.isAmbiguous).toBe(true);
            expect(resLite.rationale).toContain('conflicting tier qualifiers');

            const resDiff = isPlanDependencySatisfied('Enterprise Standard', { product_slug: 'c', plan_name: 'Enterprise Plus' });
            expect(resDiff.isSatisfied).toBe(false);
            expect(resDiff.isAmbiguous).toBe(true);
            expect(resDiff.rationale).toContain('conflicting tier qualifiers');
          });

          it('preserves whole-token collision protection (Pro does not match Protection)', () => {
            const resProt = isPlanDependencySatisfied('Pro Plan', { product_slug: 'c', plan_name: 'Protection Plan' });
            expect(resProt.isSatisfied).toBe(false);
            expect(resProt.isAmbiguous).toBe(false);
            expect(resProt.rationale).toContain('not supported on candidate plan');
          });

          it('handles empty and filler-only dependencies explicitly', () => {
            // Empty / null -> satisfied
            expect(isPlanDependencySatisfied(null, { product_slug: 'c', plan_name: 'Starter' }).isSatisfied).toBe(true);
            expect(isPlanDependencySatisfied('', { product_slug: 'c', plan_name: 'Starter' }).isSatisfied).toBe(true);
            expect(isPlanDependencySatisfied('   ', { product_slug: 'c', plan_name: 'Starter' }).isSatisfied).toBe(true);
            expect(isPlanDependencySatisfied('None', { product_slug: 'c', plan_name: 'Starter' }).isSatisfied).toBe(true);
            expect(isPlanDependencySatisfied('N/A', { product_slug: 'c', plan_name: 'Starter' }).isSatisfied).toBe(true);

            // Filler-only -> ambiguous
            const resFiller1 = isPlanDependencySatisfied('Plan', { product_slug: 'c', plan_name: 'Enterprise' });
            expect(resFiller1.isSatisfied).toBe(false);
            expect(resFiller1.isAmbiguous).toBe(true);
            expect(resFiller1.rationale).toContain('lacks specific tier identity');

            const resFiller2 = isPlanDependencySatisfied('Tier required', { product_slug: 'c', plan_name: 'Enterprise' });
            expect(resFiller2.isSatisfied).toBe(false);
            expect(resFiller2.isAmbiguous).toBe(true);
          });

          it('supports alternative options separated by or, /, or commas', () => {
            const dep = 'Available on Pro or Enterprise';
            expect(isPlanDependencySatisfied(dep, { product_slug: 'c', plan_name: 'Enterprise' }).isSatisfied).toBe(true);
            expect(isPlanDependencySatisfied(dep, { product_slug: 'c', plan_name: 'Pro' }).isSatisfied).toBe(true);
            expect(isPlanDependencySatisfied(dep, { product_slug: 'c', plan_name: 'Enterprise Lite' }).isAmbiguous).toBe(true);
            expect(isPlanDependencySatisfied(dep, { product_slug: 'c', plan_name: 'Starter' }).isSatisfied).toBe(false);
          });

          it('enforces plan-token multiset equality and rejects repeated tokens substituting for missing tier identity', () => {
            // Multiset helper check
            expect(areTokenMultisetsEqual(['pro', 'enterprise'], ['enterprise', 'pro'])).toBe(true);
            expect(areTokenMultisetsEqual(['pro', 'pro'], ['pro', 'enterprise'])).toBe(false);
            expect(areTokenMultisetsEqual(['pro', 'enterprise'], ['pro', 'pro'])).toBe(false);

            // Dependency "Pro Enterprise" vs candidate "Pro Pro" must NOT match
            const res1 = isPlanDependencySatisfied('Pro Enterprise', { product_slug: 'c', plan_name: 'Pro Pro' });
            expect(res1.isSatisfied).toBe(false);
            expect(res1.isAmbiguous).toBe(true);
            expect(res1.rationale).toContain('conflicting tier qualifiers');

            // Dependency "Pro Pro" vs candidate "Pro Enterprise" must NOT match
            const res2 = isPlanDependencySatisfied('Pro Pro', { product_slug: 'c', plan_name: 'Pro Enterprise' });
            expect(res2.isSatisfied).toBe(false);
            expect(res2.isAmbiguous).toBe(true);
            expect(res2.rationale).toContain('conflicting tier qualifiers');

            // Equivalent token multisets in different word orders: must match
            expect(isPlanDependencySatisfied('Enterprise Pro', { product_slug: 'c', plan_name: 'Pro Enterprise' }).isSatisfied).toBe(true);
            expect(isPlanDependencySatisfied('Pro Enterprise Pro', { product_slug: 'c', plan_name: 'Enterprise Pro Pro' }).isSatisfied).toBe(true);

            // Existing regressions must continue passing
            expect(isPlanDependencySatisfied('Enterprise', { product_slug: 'c', plan_name: 'Enterprise Lite' }).isSatisfied).toBe(false);
            expect(isPlanDependencySatisfied('Enterprise', { product_slug: 'c', plan_name: 'Enterprise Lite' }).isAmbiguous).toBe(true);
            expect(isPlanDependencySatisfied('Professional Plan', { product_slug: 'c', plan_name: 'Pro' }).isSatisfied).toBe(true);
            expect(isPlanDependencySatisfied('Pro Tier', { product_slug: 'c', plan_name: 'Professional' }).isSatisfied).toBe(true);
          });
        });

        // 2. Semantic Ambiguity Keyword Detection
        describe('2. Semantic Ambiguity Keyword Detection', () => {
          it('does NOT flag company/product names containing substring sales as ambiguous', () => {
            expect(isAmbiguousPlanDependency('Salesforce Enterprise')).toBe(false);
            expect(isAmbiguousPlanDependency('Salesforce Enterprise Edition')).toBe(false);
            expect(isAmbiguousPlanDependency('Point of Sale')).toBe(false);
            expect(isAmbiguousPlanDependency('Sales Rep Plan')).toBe(false);
            expect(isAmbiguousPlanDependency('Sales Hub Professional')).toBe(false);
          });

          it('correctly flags explicit commercial negotiation phrases and tokens as ambiguous', () => {
            expect(isAmbiguousPlanDependency('Contact Sales')).toBe(true);
            expect(isAmbiguousPlanDependency('Please contact sales for tier details')).toBe(true);
            expect(isAmbiguousPlanDependency('Custom Quote')).toBe(true);
            expect(isAmbiguousPlanDependency('Requires custom pricing agreement')).toBe(true);
            expect(isAmbiguousPlanDependency('Add-on required')).toBe(true);
            expect(isAmbiguousPlanDependency('Data pipelines addon needed')).toBe(true);
            expect(isAmbiguousPlanDependency('Negotiated enterprise agreement')).toBe(true);
            expect(isAmbiguousPlanDependency('Negotiated pricing required')).toBe(true);
            expect(isAmbiguousPlanDependency('Call for pricing')).toBe(true);
          });
        });

        // 3. Complete Deterministic Tie-Breaking
        describe('3. Complete Deterministic Tie-Breaking', () => {
          it('evaluates identically across all 24 permutations of matching records', () => {
            const req: GtmRequirement = {
              id: 'req_sync',
              capability: 'Data Sync',
              priority: 'mandatory',
              source: 'user_defined',
              required_integration: {
                target_tool_name: 'Integration Target',
                acceptable_mechanisms: ['native', 'public_api', 'webhook'],
              },
            };

            const r1: PublicIntegration = {
              product_slug: 'cand_a',
              target_name: 'Integration Target',
              target_product_name: 'Integration Target Edition Beta',
              integration_type: 'public_api',
              plan_dependency: 'Enterprise',
              data_flow_direction: 'bidirectional',
              trigger_model: 'real_time',
              api_documentation_url: 'https://api.example.com/beta',
              verification_status: 'verified',
            };

            const r2: PublicIntegration = {
              product_slug: 'cand_a',
              target_name: 'Integration Target',
              target_product_name: 'Integration Target Edition Alpha',
              integration_type: 'public_api',
              plan_dependency: 'Enterprise',
              data_flow_direction: 'bidirectional',
              trigger_model: 'real_time',
              api_documentation_url: 'https://api.example.com/alpha',
              verification_status: 'verified',
            };

            const r3: PublicIntegration = {
              product_slug: 'cand_a',
              target_name: 'Integration Target',
              target_product_name: 'Integration Target Edition Gamma',
              integration_type: 'webhook',
              plan_dependency: 'Enterprise',
              data_flow_direction: 'outbound_only',
              trigger_model: 'event_driven',
              api_documentation_url: 'https://api.example.com/gamma',
              verification_status: 'verified',
            };

            const r4: PublicIntegration = {
              product_slug: 'cand_a',
              target_name: 'Integration Target',
              target_product_name: 'Integration Target Edition Delta',
              integration_type: 'public_api',
              plan_dependency: undefined, // No plan restriction!
              data_flow_direction: 'inbound_only',
              trigger_model: 'polled',
              api_documentation_url: 'https://api.example.com/delta',
              verification_status: 'verified',
            };

            // Helper to generate all permutations of an array
            function getPermutations<T>(arr: T[]): T[][] {
              if (arr.length <= 1) return [arr];
              const result: T[][] = [];
              for (let i = 0; i < arr.length; i++) {
                const current = arr[i]!;
                const remaining = [...arr.slice(0, i), ...arr.slice(i + 1)];
                const subPerms = getPermutations(remaining);
                for (const sub of subPerms) {
                  result.push([current, ...sub]);
                }
              }
              return result;
            }

            const allPermutations = getPermutations([r1, r2, r3, r4]);
            expect(allPermutations.length).toBe(24);

            // r4 has no plan restriction so with no candidate plan it achieves verified_partial_match,
            // while r1, r2, r3 get plan_dependent. r4 must win in ALL 24 permutations.
            for (const perm of allPermutations) {
              const res = evaluateSingleIntegrationRequirement(req, perm, null);
              expect(res.outcome).toBe('verified_partial_match');
              expect(res.matched_record).toBe(r4);
              expect(res.plan_dependency).toBeNull();
            }

            // Next: test when plan is satisfied for all records (all become verified_partial_match)
            // r4 wins because it has no commercial plan dependency.
            for (const perm of allPermutations) {
              const res = evaluateSingleIntegrationRequirement(req, perm, { product_slug: 'cand_a', plan_name: 'Enterprise' });
              expect(res.outcome).toBe('verified_partial_match');
              expect(res.matched_record).toBe(r4);
            }

            // Next: test permutations among records having identical plan restrictions [r1, r2, r3]
            // r2 beats r1 (Alpha < Beta in canonical key) and r2 beats r3 (public_api > webhook mechanism)
            const restrictedPermutations = getPermutations([r1, r2, r3]);
            expect(restrictedPermutations.length).toBe(6);
            for (const perm of restrictedPermutations) {
              const res = evaluateSingleIntegrationRequirement(req, perm, { product_slug: 'cand_a', plan_name: 'Enterprise' });
              expect(res.outcome).toBe('verified_partial_match');
              expect(res.matched_record).toBe(r2);
              expect(res.matched_record?.target_product_name).toBe('Integration Target Edition Alpha');
            }
          });

          it('formats combined deterministic rationale when multiple records have conflicting unconfirmed dependencies', () => {
            const req: GtmRequirement = {
              id: 'req_multi_dep',
              capability: 'Billing Sync',
              priority: 'mandatory',
              source: 'user_defined',
              required_integration: {
                target_tool_name: 'Billing Tool',
                acceptable_mechanisms: ['native'],
              },
            };

            const rDep1: PublicIntegration = {
              product_slug: 'cand',
              target_name: 'Billing Tool',
              integration_type: 'native',
              plan_dependency: 'Enterprise',
              verification_status: 'verified',
            };
            const rDep2: PublicIntegration = {
              product_slug: 'cand',
              target_name: 'Billing Tool',
              integration_type: 'native',
              plan_dependency: 'Growth',
              verification_status: 'verified',
            };

            const res1 = evaluateSingleIntegrationRequirement(req, [rDep1, rDep2], null);
            const res2 = evaluateSingleIntegrationRequirement(req, [rDep2, rDep1], null);

            expect(res1.outcome).toBe('plan_dependent');
            expect(res2.outcome).toBe('plan_dependent');
            expect(res1.rationale).toBe(res2.rationale);
            expect(res1.rationale).toContain('Enterprise, Growth');
            expect(res1.rationale).toContain('conflicting plan dependencies');
          });

          it('exports and validates MECHANISM_PRECEDENCE and buildCanonicalTieBreakKey', () => {
            expect(MECHANISM_PRECEDENCE.native).toBeLessThan(MECHANISM_PRECEDENCE.public_api);
            expect(MECHANISM_PRECEDENCE.public_api).toBeLessThan(MECHANISM_PRECEDENCE.webhook);
            expect(MECHANISM_PRECEDENCE.webhook).toBeLessThan(MECHANISM_PRECEDENCE.third_party_connector);
            expect(MECHANISM_PRECEDENCE.third_party_connector).toBeLessThan(MECHANISM_PRECEDENCE.custom);
            expect(MECHANISM_PRECEDENCE.custom).toBeLessThan(MECHANISM_PRECEDENCE.unknown);

            const sample: PublicIntegration = {
              product_slug: 'cand-slug',
              target_name: 'HubSpot',
              target_product_name: 'HubSpot CRM',
              integration_type: 'native',
              plan_dependency: 'Enterprise',
              data_flow_direction: 'bidirectional',
              trigger_model: 'real_time',
              api_documentation_url: 'https://api.hubspot.com',
              verification_status: 'verified',
            };
            const key = buildCanonicalTieBreakKey(sample);
            expect(key).toBe(
              JSON.stringify([
                'cand-slug',
                'HubSpot',
                'HubSpot CRM',
                'native',
                'Enterprise',
                'bidirectional',
                'real_time',
                'https://api.hubspot.com',
                'verified',
              ])
            );
            expect(buildCanonicalTieBreakKey(null)).toBe('');
          });

          it('proves distinct records containing delimiter characters produce distinct canonical keys and stable winners', () => {
            const recWithPipes1: PublicIntegration = {
              product_slug: 'cand|1',
              target_name: 'Target|A',
              target_product_name: 'Target Product B',
              integration_type: 'native',
              plan_dependency: 'Enterprise|Pro',
              data_flow_direction: 'bi|directional',
              trigger_model: 'real|time',
              api_documentation_url: 'https://api.com/path|1',
              verification_status: 'verified',
            };

            const recWithPipes2: PublicIntegration = {
              product_slug: 'cand',
              target_name: '1|Target',
              target_product_name: 'A|Target Product B',
              integration_type: 'native',
              plan_dependency: 'Enterprise',
              data_flow_direction: 'Pro|bi',
              trigger_model: 'directional|real',
              api_documentation_url: 'time|https://api.com/path|1',
              verification_status: 'verified',
            };

            const key1 = buildCanonicalTieBreakKey(recWithPipes1);
            const key2 = buildCanonicalTieBreakKey(recWithPipes2);
            // Delimiter characters must not cause distinct records to collide
            expect(key1).not.toBe(key2);

            const req: GtmRequirement = {
              id: 'req_pipe',
              capability: 'Sync',
              priority: 'mandatory',
              source: 'user_defined',
              required_integration: {
                target_tool_name: 'Target|A',
                acceptable_mechanisms: ['native'],
              },
            };

            // Permutations evaluate to the exact same stable outcome and winner
            const res1 = evaluateSingleIntegrationRequirement(req, [recWithPipes1, recWithPipes2], null);
            const res2 = evaluateSingleIntegrationRequirement(req, [recWithPipes2, recWithPipes1], null);

            expect(res1.outcome).toBe(res2.outcome);
            expect(res1.matched_record).toBe(res2.matched_record);
            expect(res1.rationale).toBe(res2.rationale);
          });
        });

        // 4. Partial-Score Rounding Precision and Schema Consistency
        describe('4. Partial-Score Rounding Precision and Schema Consistency', () => {
          it('validates roundScorePrecision preserves every positive score and handles zero/negative inputs', () => {
            // Ordinary four-decimal rounding
            expect(roundScorePrecision(50)).toBe(50);
            expect(roundScorePrecision(75.12345)).toBe(75.1235);
            expect(roundScorePrecision(0.248756)).toBe(0.2488);
            expect(roundScorePrecision(0.990099)).toBe(0.9901);

            // Positive score below 0.0000005
            const scoreBelow5e7 = 0.0000003;
            expect(roundScorePrecision(scoreBelow5e7)).toBe(0.0000003);
            expect(roundScorePrecision(scoreBelow5e7)).toBeGreaterThan(0);

            // Positive score below six-decimal rounding threshold (e.g. 1e-8)
            const microScore = 1e-8;
            expect(roundScorePrecision(microScore)).toBe(1e-8);
            expect(roundScorePrecision(microScore)).toBeGreaterThan(0);

            // Zero and negative inputs strictly preserved as 0
            expect(roundScorePrecision(0)).toBe(0);
            expect(roundScorePrecision(-0)).toBe(0);
            expect(roundScorePrecision(-0.00001)).toBe(0);
            expect(roundScorePrecision(-5)).toBe(0);

            // Zod parsing of the resulting partial evaluation with micro-scores
            expect(() => {
              DimensionEvaluationSchema.parse({
                score: roundScorePrecision(scoreBelow5e7),
                evidence_status: 'partial',
                total_signals: 1000000,
                verified_signals: 1,
              });
            }).not.toThrow();

            expect(() => {
              DimensionEvaluationSchema.parse({
                score: roundScorePrecision(microScore),
                evidence_status: 'partial',
                total_signals: 100000000,
                verified_signals: 1,
              });
            }).not.toThrow();

            // Insufficient evidence with zero score parses cleanly
            expect(() => {
              DimensionEvaluationSchema.parse({
                score: roundScorePrecision(0),
                evidence_status: 'insufficient',
                total_signals: 100,
                verified_signals: 0,
              });
            }).not.toThrow();
          });

          it('preserves small positive scores (>0) without collapsing to 0 (e.g. 1 partial match out of 201 requirements)', () => {
            const reqs201: GtmRequirement[] = Array.from({ length: 201 }, (_, i) => ({
              id: `req_${i}`,
              capability: `Capability ${i}`,
              priority: 'mandatory',
              source: 'user_defined',
              required_integration: {
                target_tool_name: `Tool ${i}`,
                acceptable_mechanisms: ['public_api'],
              },
            }));

            // Only Tool 0 has an integration record (public_api -> verified_partial_match)
            const pub201: PublicIntegration[] = [
              {
                product_slug: 'cand',
                target_name: 'Tool 0',
                integration_type: 'public_api',
                verification_status: 'verified',
              },
            ];

            const summary201 = evaluateAllIntegrationRequirements(reqs201, pub201);
            expect(summary201.total_requirements).toBe(201);
            expect(summary201.exact_verified_count).toBe(0);
            expect(summary201.partial_verified_count).toBe(1);
            expect(summary201.verified_signals).toBe(1);
            expect(summary201.evidence_status).toBe('partial');

            // (0.5 / 201) * 100 ≈ 0.2488; must remain > 0 and not collapse to 0
            expect(summary201.overall_score).toBeGreaterThan(0);
            expect(summary201.overall_score).toBe(0.2488);

            // Must validate under DimensionEvaluationSchema without throwing
            expect(() => {
              DimensionEvaluationSchema.parse({
                score: summary201.overall_score,
                evidence_status: summary201.evidence_status,
                total_signals: summary201.total_signals,
                verified_signals: summary201.verified_signals,
              });
            }).not.toThrow();
          });

          it('preserves score precision for 1 exact match out of 101 requirements', () => {
            const reqs101: GtmRequirement[] = Array.from({ length: 101 }, (_, i) => ({
              id: `req_${i}`,
              capability: `Capability ${i}`,
              priority: 'mandatory',
              source: 'user_defined',
              required_integration: {
                target_tool_name: `Tool ${i}`,
                acceptable_mechanisms: ['native'],
              },
            }));

            const pub101: PublicIntegration[] = [
              {
                product_slug: 'cand',
                target_name: 'Tool 0',
                integration_type: 'native',
                verification_status: 'verified',
              },
            ];

            const summary101 = evaluateAllIntegrationRequirements(reqs101, pub101);
            expect(summary101.exact_verified_count).toBe(1);
            expect(summary101.partial_verified_count).toBe(0);
            expect(summary101.verified_signals).toBe(1);
            expect(summary101.evidence_status).toBe('partial');
            // (1.0 / 101) * 100 ≈ 0.9901
            expect(summary101.overall_score).toBeGreaterThan(0);
            expect(summary101.overall_score).toBe(0.9901);

            expect(() => {
              DimensionEvaluationSchema.parse({
                score: summary101.overall_score,
                evidence_status: summary101.evidence_status,
                total_signals: summary101.total_signals,
                verified_signals: summary101.verified_signals,
              });
            }).not.toThrow();
          });

          it('maintains strict invariants for 0 verified signals and all exact matches', () => {
            const reqs2: GtmRequirement[] = [
              { id: 'r1', capability: 'C1', priority: 'mandatory', source: 'user_defined', required_integration: { target_tool_name: 'T1', acceptable_mechanisms: ['native'] } },
              { id: 'r2', capability: 'C2', priority: 'mandatory', source: 'user_defined', required_integration: { target_tool_name: 'T2', acceptable_mechanisms: ['native'] } },
            ];

            // 0 verified signals:
            const summary0 = evaluateAllIntegrationRequirements(reqs2, []);
            expect(summary0.verified_signals).toBe(0);
            expect(summary0.overall_score).toBe(0);
            expect(summary0.evidence_status).toBe('insufficient');
            expect(() => {
              DimensionEvaluationSchema.parse({
                score: summary0.overall_score,
                evidence_status: summary0.evidence_status,
                total_signals: summary0.total_signals,
                verified_signals: summary0.verified_signals,
              });
            }).not.toThrow();

            // All exact matches:
            const pubAll: PublicIntegration[] = [
              { product_slug: 'c', target_name: 'T1', integration_type: 'native', verification_status: 'verified' },
              { product_slug: 'c', target_name: 'T2', integration_type: 'native', verification_status: 'verified' },
            ];
            const summaryAll = evaluateAllIntegrationRequirements(reqs2, pubAll);
            expect(summaryAll.exact_verified_count).toBe(2);
            expect(summaryAll.verified_signals).toBe(2);
            expect(summaryAll.overall_score).toBe(100);
            expect(summaryAll.evidence_status).toBe('sufficient');
            expect(() => {
              DimensionEvaluationSchema.parse({
                score: summaryAll.overall_score,
                evidence_status: summaryAll.evidence_status,
                total_signals: summaryAll.total_signals,
                verified_signals: summaryAll.verified_signals,
              });
            }).not.toThrow();
          });
        });
      });
    });
  });
});
