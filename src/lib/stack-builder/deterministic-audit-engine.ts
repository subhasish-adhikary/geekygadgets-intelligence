import type {
  StackAuditInput,
  CapabilityCoverageItem,
  FunctionalOverlapItem,
} from '@/types/stack-builder';
import { StackAuditInputSchema } from './schemas';
import {
  normalizeStackInventory,
  NormalizedInventoryItem,
  InventoryDuplicateRecord,
} from './inventory-normalization';
import {
  evaluateStackCapabilityCoverage,
  VerifiedProductEvidence,
} from './capability-mapping';
import {
  detectFunctionalOverlap,
  OverlapDetectionOptions,
} from './functional-overlap';
import {
  evaluateCandidateHardConstraints,
  CandidateEvaluationData,
  HardConstraintSummary,
} from './hard-constraints';
import {
  calculateCandidateSuitabilityScore,
  compareSuitabilityResults,
  DetailedScoringResult,
  CandidateScoringInputRaw,
  SCORING_CONFIG_VERSION,
} from './suitability-scoring';
import {
  getPublishedProducts,
  getPublishedPricingPlans,
  getPublishedIntegrations,
  getPublishedIndiaSuitability,
  getCatalogueMetadata,
} from '@/lib/data/catalogue';
import type { PublicProduct } from '@/types/catalogue';

export const ENGINE_VERSION = '0.2.0-deterministic-phase4.2';

export interface AuditEngineOptions {
  auditId?: string;
  candidateSlugs?: string[];
  candidatePool?: Array<{ product_slug: string;[key: string]: unknown }>;
  candidateScoringPool?: CandidateScoringInputRaw[];
  verifiedEvidenceBySlug?: Map<string, VerifiedProductEvidence>;
  overlapOptions?: OverlapDetectionOptions;
}

export interface CandidateAuditResult {
  candidate_product_slug: string;
  product_name: string;
  hard_constraints: HardConstraintSummary;
  suitability_score?: DetailedScoringResult;
}

export interface DeterministicAuditOutput {
  audit_id: string;
  engine_version: string;
  catalogue_version: string;
  scoring_config_version: string;
  business_context: StackAuditInput['business_context'];
  inventory_summary: {
    total_tools: number;
    published_catalogue_tools: number;
    user_reported_tools: number;
    duplicates_detected: number;
  };
  normalized_inventory: NormalizedInventoryItem[];
  duplicates: InventoryDuplicateRecord[];
  capability_coverage: CapabilityCoverageItem[];
  gaps: CapabilityCoverageItem[];
  overlaps: FunctionalOverlapItem[];
  candidate_evaluations: CandidateAuditResult[];
  ranked_candidates: DetailedScoringResult[];
  evidence_limitations: string[];
}

/**
 * Top-level deterministic audit engine for GTM Stack Builder.
 * 
 * Strict deterministic behavior:
 * - Pure function: same input + published catalogue = exact same output.
 * - Zero LLM invocations, zero randomized values.
 * - Stable ordering across all dimensions.
 * - Resolves candidate identity, commercial facts, capabilities, and integrations
 *   strictly from trusted published catalogue datasets.
 * - Rejects caller-supplied candidate facts, evidence maps, and scoring values.
 * - Handles empty published catalogue baseline gracefully.
 */
export function runDeterministicAudit(
  rawInput: StackAuditInput,
  options?: AuditEngineOptions
): DeterministicAuditOutput {
  // 1. Syntactic validation
  const input = StackAuditInputSchema.parse(rawInput);

  // 2. Metadata discovery from public catalogue layer
  const catalogueMeta = getCatalogueMetadata();
  const publishedProducts = getPublishedProducts();
  const catalogue_version = catalogueMeta.generated_at ?? '2026-11-23';
  const audit_id = options?.auditId ?? 'audit-deterministic-run';

  // 3. Inventory normalization & duplicate resolution
  const normResult = normalizeStackInventory(input.existing_stack);
  const normalized_inventory = normResult.items;
  const evidence_limitations: string[] = [];

  // Record inventory duplicate conflicts with explicit limitations
  for (const dup of normResult.duplicates) {
    if (dup.conflicts && dup.conflicts.length > 0) {
      for (const c of dup.conflicts) {
        evidence_limitations.push(
          `Inventory conflict for item ${dup.primary_id} and duplicate ${c.conflicting_item_id}: conflicting ${c.field} (${String(c.primary_value)} vs ${String(c.conflicting_value)}). Preserved primary value with limitation recorded.`
        );
      }
    }
  }

  let published_catalogue_tools = 0;
  let user_reported_tools = 0;
  for (const item of normalized_inventory) {
    if (item.source === 'published_catalogue') {
      published_catalogue_tools++;
    } else {
      user_reported_tools++;
    }
  }

  // 4. Construct trusted evidence map ONLY from cleared published products
  // Requirement 2: Caller-supplied evidence must NOT be treated as verified catalogue evidence.
  const trustedEvidenceBySlug = new Map<string, VerifiedProductEvidence>();
  for (const p of publishedProducts) {
    if (p.primary_use_cases && p.primary_use_cases.length > 0) {
      trustedEvidenceBySlug.set(p.slug.toLowerCase(), {
        product_slug: p.slug,
        verified_capabilities: [...p.primary_use_cases],
        explicitly_absent_capabilities: [],
        evidence_status: 'sufficient',
        evidence_source_references: [`catalogue:published:${p.slug}`],
      });
    }
  }

  // 5. Capability mapping & gap analysis
  const coverageResult = evaluateStackCapabilityCoverage(
    input.requirements,
    normalized_inventory,
    { verifiedEvidenceBySlug: trustedEvidenceBySlug }
  );

  // 6. Functional overlap detection
  const overlaps = detectFunctionalOverlap(
    normalized_inventory,
    {
      ...options?.overlapOptions,
      verifiedEvidenceBySlug: trustedEvidenceBySlug,
    }
  );

  // 7. Hard-constraint evaluation & suitability scoring for candidates
  const candidate_evaluations: CandidateAuditResult[] = [];
  const scoredCandidates: DetailedScoringResult[] = [];

  // Enforce Layer 4 publication governance inside the engine boundary:
  // With zero Layer 4 clearances and empty published catalogue datasets, the engine must produce zero catalogue candidates.
  // Injecting arbitrary candidate records or evidence maps from a caller must not change that result.
  if (publishedProducts.length === 0) {
    evidence_limitations.push(
      'Public software catalogue currently contains 0 cleared products; candidate evaluation produces zero recommendations under Layer 4 publication governance.'
    );
  } else {
    // Determine which published products to evaluate
    let targetProducts: PublicProduct[] = [...publishedProducts];

    if (options?.candidateSlugs && options.candidateSlugs.length > 0) {
      const allowedSlugs = new Set(options.candidateSlugs.map((s) => s.toLowerCase()));
      targetProducts = targetProducts.filter((p) => allowedSlugs.has(p.slug.toLowerCase()));
    } else if (options?.candidatePool && options.candidatePool.length > 0) {
      const allowedSlugs = new Set(options.candidatePool.map((c) => c.product_slug.toLowerCase()));
      targetProducts = targetProducts.filter((p) => allowedSlugs.has(p.slug.toLowerCase()));
    }

    for (const pubProduct of targetProducts) {
      // Requirement C: Resolve commercial data from published pricing plans ONLY
      // Never select an arbitrary plan or alphabetical first priced plan.
      // If multiple plans exist, preserve ambiguity.
      const pubPlans = getPublishedPricingPlans(pubProduct.slug);
      let monthly_cost: number | null = null;
      let currency: string | null = null;
      let billing_interval: string | null = null;
      let billing_basis: string | null = null;
      let minimum_seats: number | null = null;
      let annual_commitment_required: boolean | null = null;
      let has_multiple_plans = false;
      let pricing_ambiguity: string | null = null;

      if (pubPlans.length === 0) {
        evidence_limitations.push(
          `Published pricing plans unavailable for ${pubProduct.name} (${pubProduct.slug}); commercial verification required.`
        );
      } else if (pubPlans.length === 1) {
        const plan = pubPlans[0]!;
        currency = plan.currency ?? null;
        billing_interval = plan.billing_interval ?? null;
        billing_basis = plan.billing_basis ?? null;
        minimum_seats = plan.minimum_seats ?? null;
        annual_commitment_required = plan.annual_commitment ?? null;
        monthly_cost = plan.listed_price ?? null;

        if (plan.listed_price === null || plan.listed_price === undefined) {
          evidence_limitations.push(
            `Listed price is unlisted or custom quote for ${pubProduct.name} (${plan.plan_name}); commercial verification required.`
          );
        }
      } else {
        // Multiple published plans exist: preserve ambiguity rather than selecting an arbitrary plan!
        has_multiple_plans = true;
        const planNames = pubPlans.map((p) => p.plan_name).join(', ');
        pricing_ambiguity = `Multiple pricing plans published for ${pubProduct.name} (${planNames}); plan tier relevance is ambiguous without specific tier requirements. Requires commercial verification.`;
        evidence_limitations.push(pricing_ambiguity);

        // Check if currencies differ across published plans
        const distinctCurrencies = Array.from(
          new Set(pubPlans.map((p) => p.currency?.trim().toUpperCase()).filter(Boolean))
        );
        if (distinctCurrencies.length > 1) {
          evidence_limitations.push(
            `Multiple currencies published across plans for ${pubProduct.name} (${distinctCurrencies.join(', ')}); cross-currency normalization requires explicit FX verification.`
          );
        }
      }

      // Requirement A: Resolve integrations from published integrations ONLY
      // Never convert unrecognized integration types into 'native'. Unknown mechanism remains 'unknown'.
      const pubIntegrations = getPublishedIntegrations(pubProduct.slug);
      const validMechanisms = ['native', 'public_api', 'webhook', 'third_party_connector', 'custom'] as const;
      const isMechanism = (v: string | undefined): v is typeof validMechanisms[number] =>
        Boolean(v && (validMechanisms as readonly string[]).includes(v));

      const supported_integrations = pubIntegrations.map((pi) => {
        const rawType = pi.integration_type?.toLowerCase().trim();
        const mechanism = isMechanism(rawType) ? rawType : ('unknown' as const);
        return {
          target_tool_name: pi.target_product_name ?? pi.target_name,
          mechanism,
          status: pi.verification_status === 'verified' ? ('supported' as const) : ('unknown' as const),
          plan_dependency: pi.plan_dependency ?? null,
          verification_status: pi.verification_status ?? 'unknown',
        };
      });

      // Requirement: Resolve capabilities from published primary use cases ONLY
      const supported_capabilities = pubProduct.primary_use_cases ?? [];
      if (supported_capabilities.length === 0) {
        evidence_limitations.push(
          `Published capabilities unavailable for ${pubProduct.name} (${pubProduct.slug}); capability verification required.`
        );
      }

      // Construct trusted candidate record strictly from published data
      const trustedCandidate: CandidateEvaluationData = {
        product_slug: pubProduct.slug,
        product_name: pubProduct.name,
        category: pubProduct.category,
        monthly_cost,
        currency,
        billing_interval,
        billing_basis,
        minimum_seats,
        annual_commitment_required,
        has_multiple_plans,
        pricing_ambiguity,
        supported_capabilities,
        supported_integrations,
      };

      // Evaluate hard constraints
      const hardConstraintSummary = evaluateCandidateHardConstraints({
        candidate: trustedCandidate,
        business_context: input.business_context,
        budget: input.budget,
        requirements: input.requirements,
      });

      // Requirement: Construct suitability dimensions strictly from trusted published facts
      // Caller-supplied scores or dimensions are NEVER trusted!

      // 1. Functional fit
      let functional_fit_score: number | null = null;
      let functional_fit_status: 'sufficient' | 'partial' | 'insufficient' = 'insufficient';
      let functional_verified_signals = 0;
      const total_functional_signals = input.requirements.length;

      if (supported_capabilities.length > 0 && total_functional_signals > 0) {
        for (const req of input.requirements) {
          const reqToken = req.capability.toLowerCase().trim();
          const matched = supported_capabilities.some(
            (cap) => cap.toLowerCase().includes(reqToken) || reqToken.includes(cap.toLowerCase())
          );
          if (matched) functional_verified_signals++;
        }
        functional_fit_score = Math.round((functional_verified_signals / total_functional_signals) * 100);
        functional_fit_status =
          functional_verified_signals === total_functional_signals
            ? 'sufficient'
            : functional_verified_signals > 0
            ? 'partial'
            : 'insufficient';
      }

      // 2. Integration fit (Requirement A: independent evaluation, distinguish exact/partial/unmatched/unknown)
      const reqsWithIntegration = input.requirements.filter((r) => r.required_integration);
      let integration_score: number | null = null;
      let integration_status: 'sufficient' | 'partial' | 'insufficient' = 'insufficient';
      let integration_verified_signals = 0;
      const total_integration_signals = reqsWithIntegration.length;

      if (total_integration_signals === 0) {
        integration_score = null;
        integration_status = 'insufficient';
        integration_verified_signals = 0;
      } else {
        let verifiedMatchesCount = 0;
        let partialMatchesCount = 0;
        const unmatchedReqs: string[] = [];

        for (const req of reqsWithIntegration) {
          const spec = req.required_integration!;
          const targetNameLower = spec.target_tool_name.toLowerCase().trim();

          const matchedIntegrations = supported_integrations.filter(
            (si) =>
              si.status === 'supported' &&
              si.verification_status === 'verified' &&
              (si.target_tool_name.toLowerCase().includes(targetNameLower) ||
                targetNameLower.includes(si.target_tool_name.toLowerCase()))
          );

          if (matchedIntegrations.length === 0) {
            unmatchedReqs.push(spec.target_tool_name);
            continue;
          }

          const exactMechanismMatch = matchedIntegrations.find(
            (mi) =>
              mi.mechanism !== 'unknown' &&
              (spec.acceptable_mechanisms as readonly string[]).includes(mi.mechanism) &&
              !mi.plan_dependency
          );

          if (exactMechanismMatch) {
            verifiedMatchesCount++;
          } else {
            partialMatchesCount++;
          }
        }

        integration_verified_signals = verifiedMatchesCount;

        if (verifiedMatchesCount === total_integration_signals) {
          integration_score = 100;
          integration_status = 'sufficient';
        } else if (verifiedMatchesCount > 0 || partialMatchesCount > 0) {
          integration_score = Math.round(
            ((verifiedMatchesCount * 1.0 + partialMatchesCount * 0.5) / total_integration_signals) * 100
          );
          integration_status = verifiedMatchesCount > 0 ? 'partial' : 'insufficient';
        } else {
          // Zero verified matches must never produce sufficient evidence!
          integration_score = 0;
          integration_status = 'insufficient';
          integration_verified_signals = 0;
        }

        if (unmatchedReqs.length > 0) {
          evidence_limitations.push(
            `Unmatched integration requirements for ${pubProduct.name} (${pubProduct.slug}): ${unmatchedReqs.join(', ')}.`
          );
        }
      }

      // 3. Budget fit
      let budget_score: number | null = null;
      let budget_status: 'sufficient' | 'partial' | 'insufficient' = 'insufficient';
      let budget_verified_signals = 0;

      const budgetConstraint = hardConstraintSummary.results.find(
        (r) => r.constraint_id === 'HC_BUDGET_CEILING'
      );
      if (budgetConstraint && budgetConstraint.outcome === 'pass') {
        budget_score = 100;
        budget_status = 'sufficient';
        budget_verified_signals = 1;
      } else if (budgetConstraint && budgetConstraint.outcome === 'fail') {
        budget_score = 0;
        budget_status = 'sufficient';
        budget_verified_signals = 1;
      }

      // 4. Company stage fit (Requirement B: positive fit on match, 0 on mismatch, null on missing; no arbitrary 70)
      let stage_score: number | null = null;
      let stage_status: 'sufficient' | 'partial' | 'insufficient' = 'insufficient';
      let stage_verified_signals = 0;

      if (!pubProduct.target_customer_segments || pubProduct.target_customer_segments.length === 0) {
        stage_score = null;
        stage_status = 'insufficient';
        stage_verified_signals = 0;
        evidence_limitations.push(
          `Target customer segments not documented in catalogue for ${pubProduct.name} (${pubProduct.slug}); company-stage fit requires verification.`
        );
      } else {
        const stageMapping: Record<string, string[]> = {
          pre_seed: ['early-stage startup', 'startup', 'pre-seed', 'seed', 'smb', 'small business'],
          seed: ['early-stage startup', 'startup', 'seed', 'pre-seed', 'smb', 'small business'],
          series_a: ['startup', 'early-stage startup', 'growth / scaleup', 'scaleup', 'growth', 'series-a', 'mid-market'],
          growth: ['growth / scaleup', 'scaleup', 'growth', 'mid-market', 'series-b', 'series-c'],
          established: ['mid-market', 'enterprise', 'large enterprise'],
        };

        const companyStage = input.business_context.company_stage.toLowerCase();
        const targetSegments = pubProduct.target_customer_segments.map((s) => s.toLowerCase().trim());
        const acceptableTokens = stageMapping[companyStage] ?? [companyStage];

        const exactMatch = targetSegments.some((seg) =>
          acceptableTokens.some((tok) => seg.includes(tok) || tok.includes(seg))
        );

        if (exactMatch) {
          stage_score = 100;
          stage_status = 'sufficient';
          stage_verified_signals = 1;
        } else {
          const isGeneralOrAgency = targetSegments.some((seg) => seg.includes('agency') || seg.includes('all'));
          if (isGeneralOrAgency) {
            stage_score = 50;
            stage_status = 'partial';
            stage_verified_signals = 1;
          } else {
            // Verified mismatch: must be represented as mismatch (0), never arbitrary fallback like 70!
            stage_score = 0;
            stage_status = 'sufficient';
            stage_verified_signals = 1;
          }
        }
      }

      // 5. India market suitability
      const pubIndia = getPublishedIndiaSuitability(pubProduct.slug);
      let india_score: number | null = null;
      let india_status: 'sufficient' | 'partial' | 'insufficient' = 'insufficient';
      let india_verified_signals = 0;

      if (pubIndia) {
        const inrStatus = pubIndia.inr_billing_status;
        const gstStatus = pubIndia.gst_invoice_status;
        const inrConfirmed = inrStatus === 'confirmed';
        const gstConfirmed = gstStatus === 'confirmed';

        const inrDocumented = inrStatus === 'confirmed' || inrStatus === 'not_supported';
        const gstDocumented = gstStatus === 'confirmed' || gstStatus === 'not_supported';

        india_verified_signals = (inrDocumented ? 1 : 0) + (gstDocumented ? 1 : 0);

        if (india_verified_signals === 2) {
          india_score = (inrConfirmed ? 50 : 0) + (gstConfirmed ? 50 : 0);
          india_status = 'sufficient';
        } else if (india_verified_signals === 1) {
          india_score = inrConfirmed ? 50 : gstConfirmed ? 50 : 0;
          india_status = 'partial';
        } else {
          india_score = null;
          india_status = 'insufficient';
          india_verified_signals = 0;
        }
      }

      // Calculate candidate suitability score from published data
      const suitabilityResult = calculateCandidateSuitabilityScore({
        candidate_product_slug: pubProduct.slug,
        has_hard_constraint_failure: hardConstraintSummary.has_failure,
        functional_fit: {
          score: functional_fit_score,
          evidence_status: functional_fit_status,
          total_signals: total_functional_signals > 0 ? total_functional_signals : 1,
          verified_signals: functional_verified_signals,
        },
        integration_compatibility: {
          score: integration_score,
          evidence_status: integration_status,
          total_signals: total_integration_signals > 0 ? total_integration_signals : 1,
          verified_signals: integration_verified_signals,
        },
        budget_fit: {
          score: budget_score,
          evidence_status: budget_status,
          total_signals: 1,
          verified_signals: budget_verified_signals,
        },
        company_stage_fit: {
          score: stage_score,
          evidence_status: stage_status,
          total_signals: 1,
          verified_signals: stage_verified_signals,
        },
        india_market_suitability: {
          score: india_score,
          evidence_status: india_status,
          total_signals: 2,
          verified_signals: india_verified_signals,
        },
      });

      scoredCandidates.push(suitabilityResult);

      candidate_evaluations.push({
        candidate_product_slug: pubProduct.slug,
        product_name: pubProduct.name,
        hard_constraints: hardConstraintSummary,
        suitability_score: suitabilityResult,
      });
    }

    // Sort candidate evaluations deterministically by slug
    candidate_evaluations.sort((a, b) =>
      a.candidate_product_slug.localeCompare(b.candidate_product_slug)
    );

    // Rank scored candidates using stable tie-breaking
    scoredCandidates.sort(compareSuitabilityResults);
  }

  return {
    audit_id,
    engine_version: ENGINE_VERSION,
    catalogue_version,
    scoring_config_version: SCORING_CONFIG_VERSION,
    business_context: input.business_context,
    inventory_summary: {
      total_tools: normalized_inventory.length,
      published_catalogue_tools,
      user_reported_tools,
      duplicates_detected: normResult.duplicates.length,
    },
    normalized_inventory,
    duplicates: normResult.duplicates,
    capability_coverage: coverageResult.coverage,
    gaps: coverageResult.gaps,
    overlaps,
    candidate_evaluations,
    ranked_candidates: scoredCandidates,
    evidence_limitations,
  };
}
