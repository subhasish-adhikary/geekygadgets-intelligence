import { describe, it, expect, vi, afterEach } from 'vitest';
import * as catalogue from '@/lib/data/catalogue';
import type { PublicProduct, PublicPricingPlan, PublicIntegration } from '@/types/catalogue';
import type {
  BusinessContext,
  BudgetConstraints,
  GtmRequirement,
  StackAuditInput,
  StackInventoryItem,
} from '@/types/stack-builder';
import { runDeterministicAudit } from '../deterministic-audit-engine';
import { evaluateRequirementCoverage } from '../capability-mapping';
import { normalizeStackInventory } from '../inventory-normalization';

const BASE_CONTEXT: BusinessContext = {
  business_model: 'b2b_saas',
  industry: 'B2B Software',
  company_stage: 'seed',
  employee_range: '11_50',
  gtm_team_size: 5,
  primary_geography: 'hybrid_india_global',
  gtm_motion: 'outbound',
};

const BASE_BUDGET: BudgetConstraints = {
  max_recurring_budget: 1000,
  currency: 'USD',
  tax_inclusive: true,
  billing_preference: 'monthly',
  max_acceptable_commitment: 'annual',
  budget_flexibility: 'strict',
};

function mockCatalogue(
  products: PublicProduct[],
  plans: PublicPricingPlan[] = [],
  integrations: PublicIntegration[] = []
): void {
  vi.spyOn(catalogue, 'getPublishedProducts').mockReturnValue(products);
  vi.spyOn(catalogue, 'getPublishedPricingPlans').mockImplementation((slug) =>
    plans.filter((p) => p.product_slug.toLowerCase() === slug.toLowerCase())
  );
  vi.spyOn(catalogue, 'getPublishedIntegrations').mockImplementation((slug) =>
    integrations.filter((i) => i.product_slug.toLowerCase() === slug.toLowerCase())
  );
  vi.spyOn(catalogue, 'getPublishedIndiaSuitability').mockImplementation((slug) =>
    products.some((p) => p.slug.toLowerCase() === slug.toLowerCase())
      ? {
          product_slug: slug,
          inr_billing_status: 'confirmed',
          gst_invoice_status: 'confirmed',
        }
      : null
  );
}

function inventoryItem(
  overrides: Partial<StackInventoryItem> & { id: string; product_slug: string }
): StackInventoryItem {
  return {
    source: 'published_catalogue',
    product_name: overrides.product_slug,
    category: 'CRM and Revenue Operations',
    recurring_cost: 100,
    currency: 'USD',
    billing_interval: 'month',
    billing_basis: 'flat',
    user_reported_capabilities: [],
    user_reported_integrations: [],
    status: 'essential',
    ...overrides,
  };
}

describe('Capability evidence governance regressions', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('does not promote descriptive primary_use_cases into verified coverage', () => {
    mockCatalogue([
      {
        slug: 'synthetic-crm',
        name: 'Synthetic CRM',
        category: 'CRM and Revenue Operations',
        description: 'CRM with descriptive use cases only',
        primary_use_cases: ['Pipeline management'],
        target_customer_segments: ['Seed'],
      },
    ]);

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        inventoryItem({
          id: 'inv-crm',
          product_slug: 'synthetic-crm',
          product_name: 'Synthetic CRM',
        }),
      ],
      requirements: [
        {
          id: 'req-pipe',
          capability: 'Pipeline management',
          category: 'CRM and Revenue Operations',
          priority: 'mandatory',
          source: 'user_defined',
        },
      ],
      budget: BASE_BUDGET,
    };

    const audit = runDeterministicAudit(input);
    const coverage = audit.capability_coverage.find((c) => c.requirement_id === 'req-pipe');

    expect(coverage?.status).toBe('unknown');
    expect(coverage?.status).not.toBe('covered');
    expect(coverage?.status).not.toBe('not_covered');
  });

  it('treats missing evidence as unknown rather than not_covered', () => {
    mockCatalogue([
      {
        slug: 'synthetic-crm',
        name: 'Synthetic CRM',
        category: 'CRM and Revenue Operations',
        description: 'CRM with no published use cases',
        primary_use_cases: [],
        target_customer_segments: ['Seed'],
      },
    ]);

    const inventory = normalizeStackInventory([
      inventoryItem({ id: 'inv-crm', product_slug: 'synthetic-crm', product_name: 'Synthetic CRM' }),
    ]).items;
    const requirement: GtmRequirement = {
      id: 'req-missing',
      capability: 'territory management and lead routing',
      priority: 'mandatory',
      source: 'user_defined',
    };

    const result = evaluateRequirementCoverage(requirement, inventory);

    expect(result.status).toBe('unknown');
    expect(result.status).not.toBe('not_covered');
    expect(result.notes).toContain('No verified capability evidence is available in catalogue');
  });

  it('distinguishes unknown coverage from explicit verified absence', () => {
    mockCatalogue([
      {
        slug: 'synthetic-crm',
        name: 'Synthetic CRM',
        category: 'CRM and Revenue Operations',
        description: 'CRM with explicit absence records',
        primary_use_cases: [],
        target_customer_segments: ['Seed'],
      },
    ]);

    const inventory = normalizeStackInventory([
      inventoryItem({ id: 'inv-crm', product_slug: 'synthetic-crm', product_name: 'Synthetic CRM' }),
    ]).items;
    const evidence = new Map([
      [
        'synthetic-crm',
        {
          product_slug: 'synthetic-crm',
          verified_capabilities: ['Pipeline management'],
          explicitly_absent_capabilities: ['automated cold calling dialer'],
          evidence_status: 'sufficient' as const,
          evidence_source_references: ['test:valid-record'],
        },
      ],
    ]);

    const covered = evaluateRequirementCoverage(
      { id: 'r-covered', capability: 'Pipeline management', priority: 'mandatory', source: 'user_defined' },
      inventory,
      { verifiedEvidenceBySlug: evidence }
    );
    const absent = evaluateRequirementCoverage(
      { id: 'r-absent', capability: 'automated cold calling dialer', priority: 'mandatory', source: 'user_defined' },
      inventory,
      { verifiedEvidenceBySlug: evidence }
    );
    const unlisted = evaluateRequirementCoverage(
      { id: 'r-unlisted', capability: 'revenue intelligence conversation analytics', priority: 'mandatory', source: 'user_defined' },
      inventory,
      { verifiedEvidenceBySlug: evidence }
    );

    expect(covered.status).toBe('covered');
    expect(absent.status).toBe('not_covered');
    expect(unlisted.status).toBe('unknown');
    expect(unlisted.status).not.toBe('not_covered');
  });

  it('does not treat explicit absence in an insufficient record as not_covered', () => {
    mockCatalogue([
      {
        slug: 'synthetic-crm',
        name: 'Synthetic CRM',
        category: 'CRM and Revenue Operations',
        description: 'CRM with insufficient evidence',
        primary_use_cases: [],
        target_customer_segments: ['Seed'],
      },
    ]);

    const inventory = normalizeStackInventory([
      inventoryItem({ id: 'inv-crm', product_slug: 'synthetic-crm', product_name: 'Synthetic CRM' }),
    ]).items;
    const evidence = new Map([
      [
        'synthetic-crm',
        {
          product_slug: 'synthetic-crm',
          verified_capabilities: [],
          explicitly_absent_capabilities: ['automated cold calling dialer'],
          evidence_status: 'insufficient' as const,
          evidence_source_references: [],
        },
      ],
    ]);

    const result = evaluateRequirementCoverage(
      { id: 'r-absent', capability: 'automated cold calling dialer', priority: 'mandatory', source: 'user_defined' },
      inventory,
      { verifiedEvidenceBySlug: evidence }
    );

    expect(result.status).toBe('unknown');
    expect(result.status).not.toBe('not_covered');
  });

  it('ignores caller-injected verified evidence for a cleared product', () => {
    mockCatalogue([
      {
        slug: 'cleared-crm',
        name: 'Cleared CRM',
        category: 'CRM and Revenue Operations',
        description: 'Cleared product with no published use cases',
        primary_use_cases: [],
        target_customer_segments: ['Seed'],
      },
    ]);

    const input: StackAuditInput = {
      business_context: BASE_CONTEXT,
      existing_stack: [
        inventoryItem({ id: 'inv-crm', product_slug: 'cleared-crm', product_name: 'Cleared CRM' }),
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

    const audit = runDeterministicAudit(input, { verifiedEvidenceBySlug: injectedEvidence });
    const coverage = audit.capability_coverage.find((c) => c.requirement_id === 'req-ai');

    expect(coverage?.status).toBe('unknown');
    expect(coverage?.status).not.toBe('covered');
  });
});