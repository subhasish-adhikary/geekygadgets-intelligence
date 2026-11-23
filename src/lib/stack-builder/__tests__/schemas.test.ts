import { describe, it, expect } from 'vitest';
import {
  BusinessContextSchema,
  StackInventoryItemSchema,
  GtmRequirementSchema,
  BudgetConstraintsSchema,
  StackAuditInputSchema,
  StackAuditResultSchema,
} from '@/lib/stack-builder/schemas';
import type { StackAuditResult } from '@/types/stack-builder';
import {
  ALL_SYNTHETIC_AUDIT_SCENARIOS,
  SCENARIO_01_BUDGET_BELOW_LOWEST_PLAN,
  SCENARIO_11_UNLISTED_LEGACY_CUSTOM_TOOL,
} from './fixtures/synthetic-audit-scenarios';

describe('Stack Builder Domain Schemas', () => {
  describe('BusinessContextSchema', () => {
    it('validates a correct business context', () => {
      const validContext = {
        business_model: 'b2b_saas',
        industry: 'Fintech',
        company_stage: 'seed',
        employee_range: '11_50',
        gtm_team_size: 4,
        primary_geography: 'hybrid_india_global',
        gtm_motion: 'outbound',
        average_deal_size: '5k_25k',
        sales_cycle: '1_to_3_months',
      };
      const result = BusinessContextSchema.safeParse(validContext);
      expect(result.success).toBe(true);
    });

    it('rejects invalid gtm_team_size (less than 1 or greater than 500)', () => {
      const base = {
        business_model: 'b2b_saas',
        industry: 'Fintech',
        company_stage: 'seed',
        employee_range: '11_50',
        primary_geography: 'india_domestic',
        gtm_motion: 'inbound',
      };

      const underMin = BusinessContextSchema.safeParse({ ...base, gtm_team_size: 0 });
      expect(underMin.success).toBe(false);

      const overMax = BusinessContextSchema.safeParse({ ...base, gtm_team_size: 501 });
      expect(overMax.success).toBe(false);
    });

    it('rejects empty industry string', () => {
      const emptyIndustry = BusinessContextSchema.safeParse({
        business_model: 'b2b_saas',
        industry: '',
        company_stage: 'seed',
        employee_range: '11_50',
        gtm_team_size: 5,
        primary_geography: 'india_domestic',
        gtm_motion: 'inbound',
      });
      expect(emptyIndustry.success).toBe(false);
    });

    it('rejects unknown business model enum', () => {
      const invalidEnum = BusinessContextSchema.safeParse({
        business_model: 'b2c_ecommerce',
        industry: 'Retail',
        company_stage: 'seed',
        employee_range: '11_50',
        gtm_team_size: 5,
        primary_geography: 'india_domestic',
        gtm_motion: 'inbound',
      });
      expect(invalidEnum.success).toBe(false);
    });
  });

  describe('StackInventoryItemSchema & Governance Boundary', () => {
    it('validates a user-reported tool with null product_slug', () => {
      const userTool = {
        id: 'tool-custom-1',
        source: 'user_reported',
        product_slug: null,
        product_name: 'Internal Dialer Script',
        category: 'Sales Engagement and Outbound',
        status: 'essential',
        user_reported_capabilities: ['Cold calling'],
        user_reported_integrations: [],
      };
      const result = StackInventoryItemSchema.safeParse(userTool);
      expect(result.success).toBe(true);
    });

    it('validates a published_catalogue tool with valid product_slug reference', () => {
      const catalogueTool = {
        id: 'tool-synth-crm',
        source: 'published_catalogue',
        product_slug: 'synth-crm-core',
        product_name: 'Synthetic CRM Core',
        category: 'CRM and Revenue Operations',
        status: 'essential',
        recurring_cost: 150,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'seat',
        user_reported_capabilities: ['Pipeline tracking'],
        user_reported_integrations: ['Synthetic Chat'],
      };
      const result = StackInventoryItemSchema.safeParse(catalogueTool);
      expect(result.success).toBe(true);
    });

    it('rejects published_catalogue tool when product_slug is missing or empty', () => {
      const missingSlug = {
        id: 'tool-invalid',
        source: 'published_catalogue',
        product_slug: null,
        product_name: 'Unlinked Catalogue Tool',
        category: 'CRM and Revenue Operations',
        status: 'essential',
        user_reported_capabilities: [],
        user_reported_integrations: [],
      };
      const result = StackInventoryItemSchema.safeParse(missingSlug);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0]?.message).toContain('product_slug is required');
      }
    });

    it('rejects published_catalogue tool when product_slug is whitespace only', () => {
      const whitespaceSlug = {
        id: 'tool-invalid',
        source: 'published_catalogue',
        product_slug: '   ',
        product_name: 'Unlinked Catalogue Tool',
        status: 'essential',
        user_reported_capabilities: [],
        user_reported_integrations: [],
      };
      const result = StackInventoryItemSchema.safeParse(whitespaceSlug);
      expect(result.success).toBe(false);
    });

    it('rejects negative recurring cost', () => {
      const negativeCost = {
        id: 'tool-neg',
        source: 'user_reported',
        product_name: 'Free Tool',
        recurring_cost: -50,
        status: 'optional',
      };
      const result = StackInventoryItemSchema.safeParse(negativeCost);
      expect(result.success).toBe(false);
    });
  });

  describe('GtmRequirementSchema', () => {
    it('validates standard requirement', () => {
      const req = {
        id: 'req-1',
        capability: 'Lead enrichment',
        category: 'Prospecting and Enrichment',
        priority: 'mandatory',
        source: 'user_defined',
      };
      const result = GtmRequirementSchema.safeParse(req);
      expect(result.success).toBe(true);
    });

    it('validates requirement with integration specification', () => {
      const reqWithInt = {
        id: 'req-2',
        capability: 'Two-way CRM synchronization',
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
        source: 'user_defined',
        required_integration: {
          target_tool_name: 'Synthetic Target CRM',
          acceptable_mechanisms: ['native', 'webhook'],
        },
      };
      const result = GtmRequirementSchema.safeParse(reqWithInt);
      expect(result.success).toBe(true);
    });

    it('rejects required integration when acceptable_mechanisms is empty', () => {
      const invalidInt = {
        id: 'req-3',
        capability: 'Sync',
        priority: 'mandatory',
        source: 'user_defined',
        required_integration: {
          target_tool_name: 'Synthetic Target CRM',
          acceptable_mechanisms: [],
        },
      };
      const result = GtmRequirementSchema.safeParse(invalidInt);
      expect(result.success).toBe(false);
    });
  });

  describe('BudgetConstraintsSchema', () => {
    it('validates a valid budget constraint', () => {
      const budget = {
        max_recurring_budget: 500,
        currency: 'USD',
        tax_inclusive: true,
        billing_preference: 'monthly',
        max_acceptable_commitment: 'annual',
        budget_flexibility: 'strict',
      };
      const result = BudgetConstraintsSchema.safeParse(budget);
      expect(result.success).toBe(true);
    });

    it('rejects negative recurring budget', () => {
      const budget = {
        max_recurring_budget: -10,
        currency: 'USD',
        tax_inclusive: false,
        billing_preference: 'monthly',
        max_acceptable_commitment: 'none',
        budget_flexibility: 'strict',
      };
      const result = BudgetConstraintsSchema.safeParse(budget);
      expect(result.success).toBe(false);
    });
  });

  describe('StackAuditResultSchema', () => {
    it('validates a full audit result payload structure', () => {
      const auditResult: StackAuditResult = {
        audit_id: 'audit-test-001',
        created_at: '2026-11-23T20:00:00Z',
        engine_version: '0.1.0-discovery',
        catalogue_version: '2026-11-23',
        scoring_config_version: 'v1.0.0',
        business_context: {
          business_model: 'b2b_saas',
          industry: 'Analytics',
          company_stage: 'seed',
          employee_range: '11_50',
          gtm_team_size: 5,
          primary_geography: 'india_domestic',
          gtm_motion: 'outbound',
          average_deal_size: '5k_25k',
          sales_cycle: '1_to_3_months',
        },
        inventory_summary: {
          total_tools: 1,
          published_catalogue_tools: 1,
          user_reported_tools: 0,
        },
        capability_coverage: [
          {
            requirement_id: 'req-1',
            capability: 'Pipeline management',
            category: 'CRM and Revenue Operations',
            priority: 'mandatory',
            status: 'covered',
            covering_inventory_ids: ['inv-1'],
          },
        ],
        overlaps: [],
        gaps: [],
        constraint_results: [
          {
            constraint_id: 'c-1',
            constraint_name: 'Budget limit',
            outcome: 'pass',
            rationale: 'Current spend is within limits',
          },
        ],
        actions: [
          {
            id: 'act-1',
            action: 'keep',
            priority: 'immediate',
            target_inventory_id: 'inv-1',
            rationale: 'Primary CRM actively utilized and fits budget',
            affected_capabilities: ['Pipeline management'],
            risks_and_dependencies: [],
          },
        ],
        cost_summary: {
          current_recurring_spend: {
            amount: 150,
            currency: 'USD',
            is_complete: true,
            unpriced_tool_count: 0,
            mixed_currencies: ['USD'],
          },
          proposed_recurring_spend: {
            amount: 150,
            currency: 'USD',
            is_complete: true,
            unpriced_tool_count: 0,
            mixed_currencies: ['USD'],
          },
          potential_recurring_difference: {
            amount: 0,
            currency: 'USD',
            comparable: true,
            explanation: 'No cost delta on retained tools',
          },
          currency_comparable: true,
          tax_qualification: 'Exclusive of GST',
          annual_commitment_exposure: {
            has_annual_commitment: false,
            unspecified_commitments: false,
          },
        },
        alternatives: [],
        roadmap: {
          immediate: [],
          near_term: [],
          long_term: [],
        },
        evidence_limitations: ['Synthetic test verification fixture'],
        unresolved_questions: [],
      };

      const result = StackAuditResultSchema.safeParse(auditResult);
      expect(result.success).toBe(true);
    });
  });

  describe('Synthetic Audit Scenarios Fixtures', () => {
    it('contains exactly 20 distinct synthetic scenarios', () => {
      expect(ALL_SYNTHETIC_AUDIT_SCENARIOS.length).toBe(20);
      const ids = new Set(ALL_SYNTHETIC_AUDIT_SCENARIOS.map((s) => s.id));
      expect(ids.size).toBe(20);
    });

    it('validates every synthetic scenario input against StackAuditInputSchema', () => {
      for (const scenario of ALL_SYNTHETIC_AUDIT_SCENARIOS) {
        const parsed = StackAuditInputSchema.safeParse(scenario.input);
        expect(
          parsed.success,
          `Scenario ${scenario.id} (${scenario.title}) failed validation: ${!parsed.success ? JSON.stringify(parsed.error.issues) : ''
          }`
        ).toBe(true);
      }
    });

    it('verifies Scenario 01 (budget below lowest eligible plan) structure', () => {
      expect(SCENARIO_01_BUDGET_BELOW_LOWEST_PLAN.input.budget.max_recurring_budget).toBe(10);
      expect(SCENARIO_01_BUDGET_BELOW_LOWEST_PLAN.metadata?.expected_hard_constraint_failure).toBe('budget_exceeded');
    });

    it('verifies Scenario 11 (unlisted custom tool) isolates user_reported items without catalogue slugs', () => {
      const tool = SCENARIO_11_UNLISTED_LEGACY_CUSTOM_TOOL.input.existing_stack[0];
      expect(tool).toBeDefined();
      expect(tool?.source).toBe('user_reported');
      expect(tool?.product_slug).toBeNull();
      expect(tool?.product_name).toBe('Synthetic Python Prospect Scraper v2');
    });
  });

  describe('Data Provenance & Catalogue Boundary Contracts', () => {
    it('preserves user-reported capabilities and integrations as unverified assertions', () => {
      const rawUserCapabilities = [
        'Unverified AI prospecting feature',
        'Proprietary pipeline analytics',
      ];
      const rawUserIntegrations = [
        'Custom Webhook to Legacy DB',
      ];

      const item = {
        id: 'inv-prov-1',
        source: 'user_reported' as const,
        product_slug: null,
        product_name: 'Custom Team Utility',
        category: 'Workflow Automation' as const,
        status: 'essential' as const,
        user_reported_capabilities: rawUserCapabilities,
        user_reported_integrations: rawUserIntegrations,
      };

      const parsed = StackInventoryItemSchema.safeParse(item);
      expect(parsed.success).toBe(true);
      if (parsed.success) {
        // Assert capabilities remain isolated in user_reported_* fields
        expect(parsed.data.user_reported_capabilities).toEqual(rawUserCapabilities);
        expect(parsed.data.user_reported_integrations).toEqual(rawUserIntegrations);
        // Assert user claims do not introduce or mutate catalogue clearance properties
        expect('verified_capabilities' in parsed.data).toBe(false);
        expect('publication_status' in parsed.data).toBe(false);
      }
    });

    it('treats product_slug as a structural reference without asserting catalogue existence or clearance', () => {
      // Even if a slug references a completely synthetic or nonexistent product,
      // structural schema validation passes because Zod does not perform runtime catalogue lookup or Layer 4 verification.
      const unverifiedSlugItem = {
        id: 'inv-slug-ref-1',
        source: 'published_catalogue' as const,
        product_slug: 'synth-nonexistent-alpha-tool',
        product_name: 'Synthetic Unverified Tool',
        status: 'under_evaluation' as const,
        user_reported_capabilities: ['Claimed feature'],
        user_reported_integrations: [],
      };

      const parsed = StackInventoryItemSchema.safeParse(unverifiedSlugItem);
      expect(parsed.success).toBe(true);
      if (parsed.success) {
        expect(parsed.data.product_slug).toBe('synth-nonexistent-alpha-tool');
        // Schema only guarantees non-empty string reference, not Layer 4 clearance
        expect(typeof parsed.data.product_slug).toBe('string');
      }
    });

    it('segregates user_reported inventory from catalogue data without mutating catalogue contracts', () => {
      const unlistedItem = {
        id: 'inv-unlisted-internal',
        source: 'user_reported' as const,
        product_slug: null,
        product_name: 'Proprietary In-House Dispatcher',
        status: 'optional' as const,
        user_reported_capabilities: ['Internal task queue'],
        user_reported_integrations: ['Internal RabbitMQ'],
      };

      const parsed = StackInventoryItemSchema.safeParse(unlistedItem);
      expect(parsed.success).toBe(true);
      if (parsed.success) {
        expect(parsed.data.source).toBe('user_reported');
        expect(parsed.data.product_slug).toBeNull();
      }
    });
  });
});
