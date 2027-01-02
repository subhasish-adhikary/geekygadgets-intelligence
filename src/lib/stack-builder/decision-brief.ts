import type {
  ClientSafeAuditSuccessResponse,
  ClientSafeCapabilityCoverageItem,
  ClientSafeRoadmapActionNode,
} from './audit-response';
import type { CostBucket, CostImpactDelta } from '@/types/stack-builder';

export interface DecisionBriefCostDeltaDisplay {
  monthlyLabel: string;
  annualLabel: string;
  comparable: boolean;
}

export interface DecisionBriefMoneyDisplay {
  monthlyLabel: string;
  annualLabel: string;
  isQuantified: boolean;
  isComplete: boolean;
  unpricedToolCount: number;
  mixedCurrencies: string[];
}

export interface DecisionBriefRecommendationItem {
  id: string;
  sequence: number;
  horizon: string;
  action: string;
  decisionRuleId: string;
  expectedOutcome: string;
  productName: string | null;
  planName: string | null;
  existingToolName: string | null;
  existingToolProvenance: string | null;
  rationale: string;
  pricingSummary: string;
  costImpact: DecisionBriefCostDeltaDisplay;
  integrationSummary: string;
  affectedCapabilities: string[];
  risksAndDependencies: string[];
  isBlocked: boolean;
  unresolvedBlockers: string[];
  prerequisites: string[];
  dependents: string[];
  dependencyUncertainty: string[];
  rejectedAlternativesCount: number;
}

export interface DecisionBriefAlternativeItem {
  id: string;
  kind: string;
  productSlug: string | null;
  planName: string | null;
  rationale: string;
  costImplication: string;
  costDelta: DecisionBriefCostDeltaDisplay;
  preferableWhen: string[];
}

export interface StackDecisionBrief {
  auditId: string;
  generatedAt: string;
  executedAt: string;
  engineVersion: string;
  catalogueVersion: string;
  scoringConfigVersion: string;
  roadmapVersion: string;
  executiveSummary: {
    businessContext: {
      businessModel: string;
      industry: string;
      companyStage: string;
      employeeRange: string;
      gtmTeamSize: number | null;
      primaryGeography: string;
      gtmMotion: string | null;
      averageDealSize: string | null;
      salesCycle: string | null;
    };
    requirementsCount: number;
    requirementsSummary: Array<{
      id: string;
      capability: string;
      capabilityId: string | null;
      category: string | null;
      priority: string;
      status: string;
    }>;
    inventorySummary: {
      totalTools: number;
      publishedCatalogueTools: number;
      userReportedTools: number;
    };
    countsByAction: Record<string, number>;
    keyConstraintsSummary: {
      totalEvaluated: number;
      passCount: number;
      failCount: number;
      requiresVerificationCount: number;
    };
    unresolvedDecisionsCount: number;
  };
  recommendations: DecisionBriefRecommendationItem[];
  alternatives: DecisionBriefAlternativeItem[];
  commercialAssumptions: {
    currentSpend: DecisionBriefMoneyDisplay;
    proposedSpend: DecisionBriefMoneyDisplay;
    monthlyDifference: {
      monthlyLabel: string;
      annualLabel: string;
      comparable: boolean;
      explanation: string;
    };
    taxQualification: string;
    currencyComparable: boolean;
    annualCommitmentStatus: string;
    assumptions: string[];
  };
  evidenceAndConfidence: {
    coverageCounts: {
      total: number;
      covered: number;
      partiallyCovered: number;
      notCovered: number;
      unverified: number;
      unknown: number;
    };
    evidenceDistinctionNote: string;
    coverageItems: ClientSafeCapabilityCoverageItem[];
    candidateEvaluationsCount: number;
    rankedCandidatesSummary: Array<{
      slug: string;
      productName: string | null;
      status: string;
      weightedTotal: number | null;
      scoredDimensionsCount: number;
      totalDimensionsCount: number;
      evidenceCoverageLabel: string;
    }>;
    unresolvedQuestions: Array<{
      id: string;
      subject: string;
      affectedDimension: string;
      description: string;
    }>;
    evidenceLimitations: string[];
  };
  implementationRoadmap: {
    horizons: {
      immediate: DecisionBriefRecommendationItem[];
      near_term: DecisionBriefRecommendationItem[];
      long_term: DecisionBriefRecommendationItem[];
    };
    dependencyWarnings: string[];
  };
}

function dedupeStrings(...lists: readonly (readonly string[])[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const list of lists) {
    for (const item of list) {
      if (item && !seen.has(item)) {
        seen.add(item);
        out.push(item);
      }
    }
  }
  return out;
}

function formatMoney(amount: number, currency: string, suffix: string): string {
  return `${currency} ${amount.toLocaleString('en-US', {
    maximumFractionDigits: 2,
  })}${suffix}`;
}

function formatSignedMoney(amount: number, currency: string, suffix: string): string {
  const prefix = amount > 0 ? '+' : amount < 0 ? '-' : '';
  return `${prefix}${currency} ${Math.abs(amount).toLocaleString('en-US', {
    maximumFractionDigits: 2,
  })}${suffix}`;
}

function buildCostDeltaDisplay(
  delta: CostImpactDelta | null | undefined
): DecisionBriefCostDeltaDisplay {
  if (!delta) {
    return {
      monthlyLabel: 'Not quantified',
      annualLabel: 'Not quantified',
      comparable: false,
    };
  }
  if (!delta.comparable || delta.monthly_delta === null) {
    return {
      monthlyLabel: 'Not directly comparable',
      annualLabel: 'Not directly comparable',
      comparable: false,
    };
  }
  return {
    monthlyLabel: formatSignedMoney(delta.monthly_delta, delta.currency, '/mo'),
    annualLabel: `${formatSignedMoney(delta.monthly_delta * 12, delta.currency, '/yr')} (annualized)`,
    comparable: true,
  };
}

function buildMoneyDisplay(bucket: CostBucket): DecisionBriefMoneyDisplay {
  if (bucket.amount === null || !bucket.currency) {
    return {
      monthlyLabel: 'Not quantified',
      annualLabel: 'Not quantified',
      isQuantified: false,
      isComplete: bucket.is_complete,
      unpricedToolCount: bucket.unpriced_tool_count,
      mixedCurrencies: [...bucket.mixed_currencies],
    };
  }
  return {
    monthlyLabel: formatMoney(bucket.amount, bucket.currency, '/mo'),
    annualLabel: `${formatMoney(bucket.amount * 12, bucket.currency, '/yr')} (annualized from monthly recurring)`,
    isQuantified: true,
    isComplete: bucket.is_complete,
    unpricedToolCount: bucket.unpriced_tool_count,
    mixedCurrencies: [...bucket.mixed_currencies],
  };
}

function mapRoadmapNode(node: ClientSafeRoadmapActionNode): DecisionBriefRecommendationItem {
  return {
    id: node.id,
    sequence: node.sequence,
    horizon: node.horizon,
    action: node.action_item.action,
    decisionRuleId: node.decision_rule_id,
    expectedOutcome: node.expected_outcome,
    productName:
      node.affected_tools.proposed_tool?.product_name ??
      node.action_item.recommended_product_slug ??
      null,
    planName:
      node.affected_tools.proposed_tool?.plan_name ??
      node.action_item.recommended_plan_name ??
      null,
    existingToolName: node.affected_tools.existing_tool?.product_name ?? null,
    existingToolProvenance: node.affected_tools.existing_tool?.provenance ?? null,
    rationale: node.action_item.rationale,
    pricingSummary: node.pricing_summary,
    costImpact: buildCostDeltaDisplay(node.action_item.estimated_cost_impact),
    integrationSummary: node.integration_summary,
    affectedCapabilities: [...node.affected_capabilities],
    risksAndDependencies: [...node.action_item.risks_and_dependencies],
    isBlocked: node.verification_blockers.is_blocked,
    unresolvedBlockers: [...node.verification_blockers.unresolved_facts],
    prerequisites: [...node.prerequisites],
    dependents: [...node.dependents],
    dependencyUncertainty: [...node.dependency_uncertainty],
    rejectedAlternativesCount: node.explanation.rejected_alternatives.length,
  };
}

/**
 * Builds a client-safe, shareable Stack Builder Decision Brief strictly from
 * `ClientSafeAuditSuccessResponse` without inventing facts or introducing
 * restricted server fields.
 */
export function buildDecisionBrief(
  result: ClientSafeAuditSuccessResponse,
  generatedAt: string = new Date().toISOString()
): StackDecisionBrief {
  const { execution_metadata, audit_result, audit_details, action_resolution, roadmap } =
    result;
  const ctx = audit_result.business_context;
  const cost = roadmap.cost_summary;

  const constraints = audit_result.constraint_results;
  const passCount = constraints.filter((c) => c.outcome === 'pass').length;
  const failCount = constraints.filter((c) => c.outcome === 'fail').length;
  const requiresVerificationCount = constraints.filter(
    (c) => c.outcome === 'requires_verification'
  ).length;

  const uniqueQuestionsMap = new Map(
    [...audit_result.unresolved_questions, ...roadmap.unresolved_questions].map((q) => [
      q.id,
      {
        id: q.id,
        subject: q.subject,
        affectedDimension: q.affected_dimension,
        description: q.description,
      },
    ])
  );

  const coverage = audit_result.capability_coverage;
  const coverageCounts = {
    total: coverage.length,
    covered: coverage.filter((c) => c.status === 'covered').length,
    partiallyCovered: coverage.filter((c) => c.status === 'partially_covered').length,
    notCovered: coverage.filter((c) => c.status === 'not_covered').length,
    unverified: coverage.filter((c) => c.status === 'unverified').length,
    unknown: coverage.filter((c) => c.status === 'unknown').length,
  };

  const mappedNodes = roadmap.ordered_actions.map(mapRoadmapNode);
  const diff = cost.potential_recurring_difference;
  const monthlyDiffLabel =
    diff.comparable && diff.amount !== null && diff.currency
      ? formatMoney(diff.amount, diff.currency, '/mo')
      : 'Not directly comparable';
  const annualDiffLabel =
    diff.comparable && diff.amount !== null && diff.currency
      ? `${formatMoney(diff.amount * 12, diff.currency, '/yr')} (annualized)`
      : 'Not directly comparable';

  const hasQuantifiedSpendOrTools =
    audit_result.inventory_summary.total_tools > 0 ||
    cost.current_recurring_spend.amount !== null ||
    cost.proposed_recurring_spend.amount !== null;
  const annualCommitmentStatus = cost.annual_commitment_exposure.has_annual_commitment
    ? cost.annual_commitment_exposure.unspecified_commitments
      ? 'Confirmed annual commitment detected; additional item(s) have unspecified commitment terms'
      : 'Confirmed annual commitment detected'
    : cost.annual_commitment_exposure.unspecified_commitments
      ? 'Commitment terms unspecified on one or more items'
      : hasQuantifiedSpendOrTools
        ? 'No annual commitment detected among quantified items'
        : 'Commitment terms not evaluated (no priced tools or plans quantified)';

  const candidateNameBySlug = new Map(
    audit_details.candidate_evaluations.map((ev) => [
      ev.candidate_product_slug,
      ev.product_name,
    ])
  );

  return {
    auditId: execution_metadata.audit_id,
    generatedAt,
    executedAt: execution_metadata.executed_at,
    engineVersion: execution_metadata.engine_version,
    catalogueVersion: execution_metadata.catalogue_version,
    scoringConfigVersion: execution_metadata.scoring_config_version,
    roadmapVersion: execution_metadata.roadmap_version,
    executiveSummary: {
      businessContext: {
        businessModel: ctx.business_model,
        industry: ctx.industry,
        companyStage: ctx.company_stage,
        employeeRange: ctx.employee_range,
        gtmTeamSize: ctx.gtm_team_size ?? null,
        primaryGeography: ctx.primary_geography,
        gtmMotion: ctx.gtm_motion ?? null,
        averageDealSize: ctx.average_deal_size ?? null,
        salesCycle: ctx.sales_cycle ?? null,
      },
      requirementsCount: coverage.length,
      requirementsSummary: coverage.map((c) => ({
        id: c.requirement_id,
        capability: c.capability,
        capabilityId: c.capability_id ?? null,
        category: c.category ?? null,
        priority: c.priority,
        status: c.status,
      })),
      inventorySummary: {
        totalTools: audit_result.inventory_summary.total_tools,
        publishedCatalogueTools: audit_result.inventory_summary.published_catalogue_tools,
        userReportedTools: audit_result.inventory_summary.user_reported_tools,
      },
      countsByAction: { ...action_resolution.counts_by_action },
      keyConstraintsSummary: {
        totalEvaluated: constraints.length,
        passCount,
        failCount,
        requiresVerificationCount,
      },
      unresolvedDecisionsCount:
        action_resolution.unresolved_gaps_count + uniqueQuestionsMap.size,
    },
    recommendations: mappedNodes,
    alternatives: roadmap.alternatives.map((alt) => ({
      id: alt.id,
      kind: alt.alternative_kind,
      productSlug: alt.proposed_action.recommended_product_slug ?? null,
      planName: alt.proposed_action.recommended_plan_name ?? null,
      rationale: alt.proposed_action.rationale,
      costImplication: alt.cost_implication,
      costDelta: buildCostDeltaDisplay(alt.proposed_action.estimated_cost_impact),
      preferableWhen: [...alt.preferable_when],
    })),
    commercialAssumptions: {
      currentSpend: buildMoneyDisplay(cost.current_recurring_spend),
      proposedSpend: buildMoneyDisplay(cost.proposed_recurring_spend),
      monthlyDifference: {
        monthlyLabel: monthlyDiffLabel,
        annualLabel: annualDiffLabel,
        comparable: diff.comparable,
        explanation: diff.explanation,
      },
      taxQualification: cost.tax_qualification,
      currencyComparable: cost.currency_comparable,
      annualCommitmentStatus,
      assumptions: [...roadmap.assumptions],
    },
    evidenceAndConfidence: {
      coverageCounts,
      evidenceDistinctionNote:
        'Evidence labels distinguish independently verified facts, vendor-claimed capabilities, unverified user-reported assertions, and unknown coverage. Generic "covered" status reflects sourced capability claims and does not by itself establish independent verification; vendor-claimed capabilities never satisfy independently verified replacement or consolidation rules.',
      coverageItems: [...coverage],
      candidateEvaluationsCount: audit_details.candidate_evaluations.length,
      rankedCandidatesSummary: audit_details.ranked_candidates.map((cand) => ({
        slug: cand.candidate_product_slug,
        productName: candidateNameBySlug.get(cand.candidate_product_slug) ?? null,
        status: cand.status,
        weightedTotal: cand.weighted_total,
        scoredDimensionsCount: cand.scored_dimensions_count,
        totalDimensionsCount: cand.total_dimensions_count,
        evidenceCoverageLabel: cand.evidence_coverage_label,
      })),
      unresolvedQuestions: Array.from(uniqueQuestionsMap.values()),
      evidenceLimitations: dedupeStrings(
        audit_result.evidence_limitations,
        audit_details.evidence_limitations,
        action_resolution.evidence_limitations,
        roadmap.evidence_limitations
      ),
    },
    implementationRoadmap: {
      horizons: {
        immediate: roadmap.primary_roadmap.immediate.map(mapRoadmapNode),
        near_term: roadmap.primary_roadmap.near_term.map(mapRoadmapNode),
        long_term: roadmap.primary_roadmap.long_term.map(mapRoadmapNode),
      },
      dependencyWarnings: [...roadmap.dependency_warnings],
    },
  };
}

/**
 * Formats a `StackDecisionBrief` as portable, zero-PII Markdown suitable for
 * stakeholder sharing.
 */
export function formatDecisionBriefMarkdown(brief: StackDecisionBrief): string {
  const lines: string[] = [];
  const ctx = brief.executiveSummary.businessContext;

  lines.push('# GTM Stack Builder — Decision Brief');
  lines.push('');
  lines.push(`- **Audit ID:** ${brief.auditId}`);
  lines.push(`- **Generated At:** ${brief.generatedAt}`);
  lines.push(`- **Engine:** ${brief.engineVersion} | **Catalogue:** ${brief.catalogueVersion} | **Roadmap:** ${brief.roadmapVersion}`);
  lines.push('');
  lines.push('## 1. Executive Summary');
  lines.push(
    `- **Business Context:** ${ctx.businessModel} | ${ctx.industry} | Stage: ${ctx.companyStage} | Employees: ${ctx.employeeRange} | Geography: ${ctx.primaryGeography}${ctx.gtmMotion ? ` | Motion: ${ctx.gtmMotion}` : ''}${ctx.gtmTeamSize !== null ? ` | GTM Team: ${ctx.gtmTeamSize}` : ''}`
  );
  lines.push(
    `- **Inventory Evaluated:** ${brief.executiveSummary.inventorySummary.totalTools} total (${brief.executiveSummary.inventorySummary.publishedCatalogueTools} published catalogue, ${brief.executiveSummary.inventorySummary.userReportedTools} user-reported)`
  );
  lines.push(
    `- **Action Counts:** ${Object.entries(brief.executiveSummary.countsByAction)
      .filter(([, count]) => count > 0)
      .map(([k, v]) => `${k}: ${v}`)
      .join(', ') || 'None'}`
  );
  lines.push(
    `- **Constraints:** ${brief.executiveSummary.keyConstraintsSummary.passCount} pass, ${brief.executiveSummary.keyConstraintsSummary.failCount} fail, ${brief.executiveSummary.keyConstraintsSummary.requiresVerificationCount} requires verification`
  );
  lines.push('');
  lines.push('### Requirements Summary');
  if (brief.executiveSummary.requirementsSummary.length === 0) {
    lines.push('- No requirements included.');
  } else {
    for (const req of brief.executiveSummary.requirementsSummary) {
      const capIdPart = req.capabilityId ? ` (${req.capabilityId})` : '';
      lines.push(
        `- **${req.capability}**${capIdPart} — Category: ${req.category ?? 'Uncategorized'} | Priority: ${req.priority} | Coverage: ${req.status}`
      );
    }
  }
  lines.push('');
  lines.push('## 2. Recommendation Details');
  if (brief.recommendations.length === 0) {
    lines.push('No optimization or investigation actions generated.');
  } else {
    for (const rec of brief.recommendations) {
      const target = rec.productName
        ? `${rec.productName}${rec.planName ? ` (${rec.planName})` : ''}`
        : rec.existingToolName ?? 'N/A';
      lines.push(
        `### #${rec.sequence} [${rec.action.toUpperCase()}] ${rec.expectedOutcome}`
      );
      lines.push(`- **Rule:** ${rec.decisionRuleId} | **Horizon:** ${rec.horizon} | **Product/Plan:** ${target}`);
      lines.push(`- **Rationale:** ${rec.rationale}`);
      lines.push(`- **Pricing:** ${rec.pricingSummary}`);
      lines.push(
        `- **Cost Impact:** ${rec.costImpact.monthlyLabel} / ${rec.costImpact.annualLabel}`
      );
      lines.push(`- **Integration:** ${rec.integrationSummary}`);
      if (rec.risksAndDependencies.length > 0) {
        lines.push(`- **Risks & Dependencies:** ${rec.risksAndDependencies.join('; ')}`);
      }
      lines.push('');
    }
  }

  if (brief.alternatives.length > 0) {
    lines.push('### Documented Alternatives & Trade-offs');
    for (const alt of brief.alternatives) {
      lines.push(
        `- **${alt.productSlug ?? alt.kind}**${alt.planName ? ` (${alt.planName})` : ''} [${alt.kind}]: ${alt.rationale} | Cost: ${alt.costImplication} | Delta: ${alt.costDelta.monthlyLabel} / ${alt.costDelta.annualLabel} | Preferable when: ${alt.preferableWhen.join('; ')}`
      );
    }
    lines.push('');
  }

  lines.push('## 3. Commercial Assumptions');
  lines.push(`- **Current Recurring Spend:** ${brief.commercialAssumptions.currentSpend.monthlyLabel} / ${brief.commercialAssumptions.currentSpend.annualLabel}`);
  lines.push(`- **Proposed Recurring Spend:** ${brief.commercialAssumptions.proposedSpend.monthlyLabel} / ${brief.commercialAssumptions.proposedSpend.annualLabel}`);
  lines.push(`- **Difference:** ${brief.commercialAssumptions.monthlyDifference.monthlyLabel} (${brief.commercialAssumptions.monthlyDifference.explanation})`);
  lines.push(`- **Tax Qualification:** ${brief.commercialAssumptions.taxQualification}`);
  lines.push(`- **Annual Commitment Exposure:** ${brief.commercialAssumptions.annualCommitmentStatus}`);
  for (const assumption of brief.commercialAssumptions.assumptions) {
    lines.push(`- Assumption: ${assumption}`);
  }
  lines.push('');

  lines.push('## 4. Evidence & Confidence');
  lines.push(brief.evidenceAndConfidence.evidenceDistinctionNote);
  lines.push(
    `- **Coverage:** ${brief.evidenceAndConfidence.coverageCounts.total} total (${brief.evidenceAndConfidence.coverageCounts.covered} covered, ${brief.evidenceAndConfidence.coverageCounts.partiallyCovered} partially covered, ${brief.evidenceAndConfidence.coverageCounts.notCovered} not covered, ${brief.evidenceAndConfidence.coverageCounts.unverified} unverified, ${brief.evidenceAndConfidence.coverageCounts.unknown} unknown)`
  );
  if (brief.evidenceAndConfidence.rankedCandidatesSummary.length > 0) {
    lines.push('### Ranked Candidate Summaries');
    for (const cand of brief.evidenceAndConfidence.rankedCandidatesSummary) {
      const label = cand.productName
        ? `${cand.productName} (${cand.slug})`
        : cand.slug;
      const score =
        cand.weightedTotal !== null
          ? `${cand.weightedTotal}/100`
          : 'Not scored (insufficient evidence)';
      lines.push(
        `- **${label}** — Status: ${cand.status} | Score: ${score} | Evidence: ${cand.evidenceCoverageLabel}`
      );
    }
  }
  for (const q of brief.evidenceAndConfidence.unresolvedQuestions) {
    lines.push(`- **Unresolved (${q.affectedDimension}):** ${q.subject} — ${q.description}`);
  }
  for (const lim of brief.evidenceAndConfidence.evidenceLimitations) {
    lines.push(`- Limitation: ${lim}`);
  }
  lines.push('');

  lines.push('## 5. Implementation Roadmap');
  for (const [horizon, nodes] of Object.entries(brief.implementationRoadmap.horizons)) {
    lines.push(`### ${horizon.replace('_', ' ').toUpperCase()}`);
    if (nodes.length === 0) {
      lines.push('- None');
    } else {
      for (const n of nodes) {
        lines.push(
          `- #${n.sequence} [${n.action.toUpperCase()}] ${n.expectedOutcome}${n.prerequisites.length > 0 ? ` (Prerequisites: ${n.prerequisites.join(', ')})` : ''}`
        );
      }
    }
  }
  if (brief.implementationRoadmap.dependencyWarnings.length > 0) {
    lines.push('### Dependency Warnings');
    for (const w of brief.implementationRoadmap.dependencyWarnings) {
      lines.push(`- ${w}`);
    }
  }

  return lines.join('\n');
}
