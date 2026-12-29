import { describe, it, expect } from 'vitest';
import { evaluateCandidateHardConstraints, type CandidateEvaluationInput } from '../hard-constraints';
import type { BusinessContext, BudgetConstraints, GtmRequirement } from '@/types/stack-builder';

const BASE_BUSINESS_CONTEXT: BusinessContext = {
  business_model: 'b2b_saas',
  industry: 'B2B SaaS',
  company_stage: 'seed',
  employee_range: '11_50',
  gtm_team_size: 10,
  primary_geography: 'india_domestic',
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

const BASE_REQUIREMENTS: GtmRequirement[] = [];

function baseCandidate(overrides: Partial<CandidateEvaluationInput> = {}): CandidateEvaluationInput {
  return {
    product_slug: 'synth-tool',
    product_name: 'Synthetic Tool',
    monthly_cost: 100,
    currency: 'USD',
    billing_interval: 'monthly',
    billing_basis: 'seat',
    annual_commitment_required: false,
    licensed_seats_confirmed: 5,
    ...overrides,
  };
}

describe('Seat-Aware Pricing - HC_MAX_USERS Hard Constraint', () => {
  describe('required_seats not provided', () => {
    it('returns not_applicable when required_seats is omitted', () => {
      const summary = evaluateCandidateHardConstraints({
        candidate: baseCandidate({ max_users: 10 }),
        business_context: BASE_BUSINESS_CONTEXT,
        budget: BASE_BUDGET,
        requirements: BASE_REQUIREMENTS,
      });

      const constraint = summary.results.find((r) => r.constraint_id === 'HC_MAX_USERS');
      expect(constraint).toBeDefined();
      expect(constraint?.outcome).toBe('not_applicable');
      expect(constraint?.rationale).toContain('not applicable');
    });

    it('returns not_applicable when required_seats is null', () => {
      const summary = evaluateCandidateHardConstraints({
        candidate: baseCandidate({ max_users: 10 }),
        business_context: BASE_BUSINESS_CONTEXT,
        budget: BASE_BUDGET,
        requirements: BASE_REQUIREMENTS,
        required_seats: null,
      });

      const constraint = summary.results.find((r) => r.constraint_id === 'HC_MAX_USERS');
      expect(constraint?.outcome).toBe('not_applicable');
    });

    it('returns not_applicable when required_seats is undefined', () => {
      const summary = evaluateCandidateHardConstraints({
        candidate: baseCandidate({ max_users: 10 }),
        business_context: BASE_BUSINESS_CONTEXT,
        budget: BASE_BUDGET,
        requirements: BASE_REQUIREMENTS,
        required_seats: undefined,
      });

      const constraint = summary.results.find((r) => r.constraint_id === 'HC_MAX_USERS');
      expect(constraint?.outcome).toBe('not_applicable');
    });
  });

  describe('candidate has no max_users published', () => {
    it('returns requires_verification when max_users is null and seats are required', () => {
      const summary = evaluateCandidateHardConstraints({
        candidate: baseCandidate({ max_users: null }),
        business_context: BASE_BUSINESS_CONTEXT,
        budget: BASE_BUDGET,
        requirements: BASE_REQUIREMENTS,
        required_seats: 5,
      });

      const constraint = summary.results.find((r) => r.constraint_id === 'HC_MAX_USERS');
      expect(constraint?.outcome).toBe('requires_verification');
      expect(constraint?.rationale).toContain('maximum user limit');
      expect(constraint?.rationale).toContain('5');
    });

    it('returns requires_verification when max_users is undefined and seats are required', () => {
      const summary = evaluateCandidateHardConstraints({
        candidate: baseCandidate({}),
        business_context: BASE_BUSINESS_CONTEXT,
        budget: BASE_BUDGET,
        requirements: BASE_REQUIREMENTS,
        required_seats: 5,
      });

      const constraint = summary.results.find((r) => r.constraint_id === 'HC_MAX_USERS');
      expect(constraint?.outcome).toBe('requires_verification');
    });
  });

  describe('candidate max_users below required seats', () => {
    it('fails when max_users is less than required_seats', () => {
      const summary = evaluateCandidateHardConstraints({
        candidate: baseCandidate({ max_users: 3 }),
        business_context: BASE_BUSINESS_CONTEXT,
        budget: BASE_BUDGET,
        requirements: BASE_REQUIREMENTS,
        required_seats: 5,
      });

      const constraint = summary.results.find((r) => r.constraint_id === 'HC_MAX_USERS');
      expect(constraint?.outcome).toBe('fail');
      expect(constraint?.rationale).toContain('maximum user limit (3)');
      expect(constraint?.rationale).toContain('required seat count (5)');
      expect(constraint?.rationale).toContain('cannot satisfy seat requirement');
      expect(summary.has_failure).toBe(true);
      expect(summary.overall_outcome).toBe('fail');
    });
  });

  describe('candidate max_users meets or exceeds required seats', () => {
    it('passes when max_users equals required_seats (boundary)', () => {
      const summary = evaluateCandidateHardConstraints({
        candidate: baseCandidate({ max_users: 5 }),
        business_context: BASE_BUSINESS_CONTEXT,
        budget: BASE_BUDGET,
        requirements: BASE_REQUIREMENTS,
        required_seats: 5,
      });

      const constraint = summary.results.find((r) => r.constraint_id === 'HC_MAX_USERS');
      expect(constraint?.outcome).toBe('pass');
      expect(constraint?.rationale).toContain('maximum user limit (5)');
      expect(constraint?.rationale).toContain('required seat count (5)');
      expect(constraint?.rationale).toContain('satisfies');
    });

    it('passes when max_users is greater than required_seats', () => {
      const summary = evaluateCandidateHardConstraints({
        candidate: baseCandidate({ max_users: 50 }),
        business_context: BASE_BUSINESS_CONTEXT,
        budget: BASE_BUDGET,
        requirements: BASE_REQUIREMENTS,
        required_seats: 5,
      });

      const constraint = summary.results.find((r) => r.constraint_id === 'HC_MAX_USERS');
      expect(constraint?.outcome).toBe('pass');
      expect(summary.has_failure).toBe(false);
      expect(summary.overall_outcome).toBe('pass');
    });

    it('passes when max_users is much larger than required_seats', () => {
      const summary = evaluateCandidateHardConstraints({
        candidate: baseCandidate({ max_users: 1000 }),
        business_context: BASE_BUSINESS_CONTEXT,
        budget: BASE_BUDGET,
        requirements: BASE_REQUIREMENTS,
        required_seats: 1,
      });

      const constraint = summary.results.find((r) => r.constraint_id === 'HC_MAX_USERS');
      expect(constraint?.outcome).toBe('pass');
    });
  });

  describe('constraint ordering and overall outcome', () => {
    it('HC_MAX_USERS appears in sorted constraint results', () => {
      const summary = evaluateCandidateHardConstraints({
        candidate: baseCandidate({ max_users: 10 }),
        business_context: BASE_BUSINESS_CONTEXT,
        budget: BASE_BUDGET,
        requirements: BASE_REQUIREMENTS,
        required_seats: 5,
      });

      const constraintIds = summary.results.map((r) => r.constraint_id);
      expect(constraintIds).toContain('HC_MAX_USERS');
      // Verify alphabetical sort order
      const sorted = [...constraintIds].sort();
      expect(constraintIds).toEqual(sorted);
    });

    it('overall_outcome is fail when HC_MAX_USERS fails even if budget passes', () => {
      const summary = evaluateCandidateHardConstraints({
        candidate: baseCandidate({
          max_users: 2,
          monthly_cost: 50,
          currency: 'USD',
          billing_interval: 'monthly',
          billing_basis: 'flat',
        }),
        business_context: BASE_BUSINESS_CONTEXT,
        budget: { ...BASE_BUDGET, max_recurring_budget: 500, currency: 'USD' },
        requirements: BASE_REQUIREMENTS,
        required_seats: 5,
      });

      const maxUsersConstraint = summary.results.find((r) => r.constraint_id === 'HC_MAX_USERS');
      expect(maxUsersConstraint?.outcome).toBe('fail');
      expect(summary.has_failure).toBe(true);
      expect(summary.overall_outcome).toBe('fail');
    });
  });
});

describe('Seat-Aware Pricing - required_seats input validation', () => {
  it('accepts required_seats as a positive integer', () => {
    const summary = evaluateCandidateHardConstraints({
      candidate: baseCandidate({ max_users: 10 }),
      business_context: BASE_BUSINESS_CONTEXT,
      budget: BASE_BUDGET,
      requirements: BASE_REQUIREMENTS,
      required_seats: 1,
    });

    const constraint = summary.results.find((r) => r.constraint_id === 'HC_MAX_USERS');
    expect(constraint?.outcome).toBe('pass');
  });

  it('includes rationale text explaining the fired rule', () => {
    const summary = evaluateCandidateHardConstraints({
      candidate: baseCandidate({ max_users: 3 }),
      business_context: BASE_BUSINESS_CONTEXT,
      budget: BASE_BUDGET,
      requirements: BASE_REQUIREMENTS,
      required_seats: 10,
    });

    const constraint = summary.results.find((r) => r.constraint_id === 'HC_MAX_USERS');
    expect(constraint?.outcome).toBe('fail');
    expect(typeof constraint?.rationale).toBe('string');
    expect(constraint?.rationale.length).toBeGreaterThan(0);
    expect(constraint?.rationale).toContain('Synthetic Tool');
    expect(constraint?.rationale).toContain('3');
    expect(constraint?.rationale).toContain('10');
  });
});
