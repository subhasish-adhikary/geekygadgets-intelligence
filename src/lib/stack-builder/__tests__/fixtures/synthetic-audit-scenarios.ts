import type { StackAuditInput } from '@/types/stack-builder';

export interface SyntheticAuditScenario {
  id: string;
  title: string;
  description: string;
  edge_case_category: string;
  input: StackAuditInput;
  metadata?: Record<string, unknown>;
}

// =============================================================================
// Shared Base Fixture Helpers
// =============================================================================

const BASE_BUSINESS_CONTEXT: StackAuditInput['business_context'] = {
  business_model: 'b2b_saas',
  industry: 'Enterprise Software',
  company_stage: 'seed',
  employee_range: '11_50',
  gtm_team_size: 5,
  primary_geography: 'hybrid_india_global',
  gtm_motion: 'outbound',
  average_deal_size: '5k_25k',
  sales_cycle: '1_to_3_months',
};

// =============================================================================
// 1. Budget below every eligible plan
// =============================================================================
export const SCENARIO_01_BUDGET_BELOW_LOWEST_PLAN: SyntheticAuditScenario = {
  id: 'SCENARIO_01',
  title: 'Budget below lowest eligible plan',
  description: 'User specifies a max recurring budget of $10/mo while the lowest entry-level plan for required tools is $50/mo.',
  edge_case_category: 'financial_constraint',
  input: {
    business_context: { ...BASE_BUSINESS_CONTEXT },
    existing_stack: [],
    requirements: [
      {
        id: 'req-crm-1',
        capability: 'Lead tracking and pipeline management',
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
        source: 'user_defined',
      },
    ],
    budget: {
      max_recurring_budget: 10,
      currency: 'USD',
      tax_inclusive: true,
      billing_preference: 'monthly',
      max_acceptable_commitment: 'monthly',
      budget_flexibility: 'strict',
    },
  },
  metadata: {
    synthetic_lowest_market_plan: 50,
    expected_hard_constraint_failure: 'budget_exceeded',
  },
};

// =============================================================================
// 2. Unknown price for a mandatory category
// =============================================================================
export const SCENARIO_02_UNKNOWN_PRICE_MANDATORY_CATEGORY: SyntheticAuditScenario = {
  id: 'SCENARIO_02',
  title: 'Unknown price for a mandatory category',
  description: 'Candidate tool for a mandatory category has unlisted/custom quote-only pricing with null price and currency.',
  edge_case_category: 'pricing_transparency',
  input: {
    business_context: { ...BASE_BUSINESS_CONTEXT },
    existing_stack: [
      {
        id: 'inv-ent-crm',
        source: 'user_reported',
        product_slug: null,
        product_name: 'Synthetic Enterprise Suite',
        category: 'CRM and Revenue Operations',
        current_plan: 'Enterprise Custom',
        seat_count: 5,
        recurring_cost: null,
        currency: null,
        billing_interval: 'year',
        billing_basis: 'seat',
        primary_usage: 'Core pipeline management',
        user_reported_capabilities: ['Pipeline management', 'Custom objects'],
        user_reported_integrations: ['Synthetic Mail'],
        status: 'essential',
      },
    ],
    requirements: [
      {
        id: 'req-crm-2',
        capability: 'Enterprise pipeline governance',
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
        source: 'user_defined',
      },
    ],
    budget: {
      max_recurring_budget: 1000,
      currency: 'USD',
      tax_inclusive: false,
      billing_preference: 'flexible',
      max_acceptable_commitment: 'annual',
      budget_flexibility: 'moderate_10_percent',
    },
  },
  metadata: {
    pricing_status: 'Unknown',
    has_unpriced_tools: true,
  },
};

// =============================================================================
// 3. Existing CRM already covers a role
// =============================================================================
export const SCENARIO_03_EXISTING_CRM_ROLE_COVERED: SyntheticAuditScenario = {
  id: 'SCENARIO_03',
  title: 'Existing CRM already covers role',
  description: 'Existing stack has an active, essential CRM; engine should retain and not suggest replacing with redundant CRM.',
  edge_case_category: 'inventory_retention',
  input: {
    business_context: { ...BASE_BUSINESS_CONTEXT },
    existing_stack: [
      {
        id: 'inv-synth-crm-core',
        source: 'published_catalogue',
        product_slug: 'synth-crm-core',
        product_name: 'Synthetic CRM Core',
        category: 'CRM and Revenue Operations',
        current_plan: 'Professional',
        seat_count: 5,
        recurring_cost: 450,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'seat',
        primary_usage: 'Primary pipeline tracking and deal management',
        user_reported_capabilities: ['Deal pipeline', 'Contact management'],
        user_reported_integrations: ['Synthetic Mail', 'Synthetic Chat'],
        status: 'essential',
      },
    ],
    requirements: [
      {
        id: 'req-crm-retention',
        capability: 'Contact management and deal pipeline',
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
        source: 'context_derived',
      },
    ],
    budget: {
      max_recurring_budget: 1000,
      currency: 'USD',
      tax_inclusive: true,
      billing_preference: 'monthly',
      max_acceptable_commitment: 'annual',
      budget_flexibility: 'strict',
    },
  },
  metadata: {
    expected_action_type: 'keep',
  },
};

// =============================================================================
// 4. Mandatory integration unavailable
// =============================================================================
export const SCENARIO_04_MANDATORY_INTEGRATION_UNAVAILABLE: SyntheticAuditScenario = {
  id: 'SCENARIO_04',
  title: 'Mandatory integration unavailable',
  description: 'Requirement mandates native integration with a specific proprietary ERP that no standard candidate supports.',
  edge_case_category: 'integration_compatibility',
  input: {
    business_context: { ...BASE_BUSINESS_CONTEXT },
    existing_stack: [],
    requirements: [
      {
        id: 'req-erp-sync',
        capability: 'Real-time billing and revenue sync',
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
        source: 'user_defined',
        required_integration: {
          target_tool_name: 'Synthetic In-House ERP v1',
          acceptable_mechanisms: ['native'],
        },
      },
    ],
    budget: {
      max_recurring_budget: 1500,
      currency: 'USD',
      tax_inclusive: false,
      billing_preference: 'monthly',
      max_acceptable_commitment: 'annual',
      budget_flexibility: 'strict',
    },
  },
  metadata: {
    expected_hard_constraint_outcome: 'fail',
  },
};

// =============================================================================
// 5. Required feature only available on higher plan
// =============================================================================
export const SCENARIO_05_FEATURE_ON_HIGHER_TIER_ONLY: SyntheticAuditScenario = {
  id: 'SCENARIO_05',
  title: 'Required capability gated behind Enterprise tier',
  description: 'Custom webhook triggers are required but restricted to Enterprise tier ($1,200/mo) which exceeds $250/mo budget.',
  edge_case_category: 'plan_dependency',
  input: {
    business_context: { ...BASE_BUSINESS_CONTEXT },
    existing_stack: [],
    requirements: [
      {
        id: 'req-webhooks',
        capability: 'Custom webhook triggers and audit log streaming',
        category: 'Workflow Automation',
        priority: 'mandatory',
        source: 'user_defined',
      },
    ],
    budget: {
      max_recurring_budget: 250,
      currency: 'USD',
      tax_inclusive: true,
      billing_preference: 'monthly',
      max_acceptable_commitment: 'monthly',
      budget_flexibility: 'strict',
    },
  },
  metadata: {
    synthetic_minimum_qualifying_tier: 'Enterprise',
    synthetic_tier_price: 1200,
  },
};

// =============================================================================
// 6. USD pricing without configured exchange rate
// =============================================================================
export const SCENARIO_06_USD_PRICING_NO_EXCHANGE_RATE: SyntheticAuditScenario = {
  id: 'SCENARIO_06',
  title: 'USD pricing without exchange rate for INR budget',
  description: 'User budget is specified in INR, but existing/candidate tools only provide USD pricing. No currency estimation permitted.',
  edge_case_category: 'currency_comparability',
  input: {
    business_context: {
      ...BASE_BUSINESS_CONTEXT,
      primary_geography: 'india_domestic',
    },
    existing_stack: [
      {
        id: 'inv-usd-tool',
        source: 'published_catalogue',
        product_slug: 'synth-prospector-pro',
        product_name: 'Synthetic Prospector Pro',
        category: 'Prospecting and Enrichment',
        current_plan: 'Basic',
        seat_count: 3,
        recurring_cost: 147,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'seat',
        primary_usage: 'B2B contact search',
        user_reported_capabilities: ['Contact search'],
        user_reported_integrations: ['Synthetic CRM Core'],
        status: 'essential',
      },
    ],
    requirements: [
      {
        id: 'req-inr-prospecting',
        capability: 'B2B verified email search',
        category: 'Prospecting and Enrichment',
        priority: 'mandatory',
        source: 'user_defined',
      },
    ],
    budget: {
      max_recurring_budget: 25000,
      currency: 'INR',
      tax_inclusive: true,
      billing_preference: 'monthly',
      max_acceptable_commitment: 'monthly',
      budget_flexibility: 'strict',
    },
  },
  metadata: {
    currencies_involved: ['USD', 'INR'],
    currency_comparable: false,
  },
};

// =============================================================================
// 7. Annual-only billing when monthly commitment required
// =============================================================================
export const SCENARIO_07_ANNUAL_ONLY_WHEN_MONTHLY_REQUIRED: SyntheticAuditScenario = {
  id: 'SCENARIO_07',
  title: 'Annual-only billing against monthly commitment constraint',
  description: 'User strictly requires monthly commitment with zero lock-in, but tool requires annual contract.',
  edge_case_category: 'commitment_constraint',
  input: {
    business_context: {
      ...BASE_BUSINESS_CONTEXT,
      company_stage: 'pre_seed',
    },
    existing_stack: [],
    requirements: [
      {
        id: 'req-abm-platform',
        capability: 'Account-based advertising and intent data',
        category: 'Marketing Automation and ABM',
        priority: 'important',
        source: 'user_defined',
      },
    ],
    budget: {
      max_recurring_budget: 1000,
      currency: 'USD',
      tax_inclusive: false,
      billing_preference: 'monthly',
      max_acceptable_commitment: 'monthly',
      budget_flexibility: 'strict',
    },
  },
  metadata: {
    candidate_billing_interval: 'year',
    violates_commitment_preference: true,
  },
};

// =============================================================================
// 8. Duplicate products with overlapping capabilities
// =============================================================================
export const SCENARIO_08_DUPLICATE_OUTBOUND_TOOLS: SyntheticAuditScenario = {
  id: 'SCENARIO_08',
  title: 'Duplicate tools with direct functional overlap',
  description: 'Stack contains two outbound sequencing platforms causing redundant spend.',
  edge_case_category: 'functional_overlap',
  input: {
    business_context: { ...BASE_BUSINESS_CONTEXT },
    existing_stack: [
      {
        id: 'inv-seq-1',
        source: 'user_reported',
        product_slug: null,
        product_name: 'Synthetic Cadence Alpha',
        category: 'Sales Engagement and Outbound',
        current_plan: 'Standard',
        seat_count: 5,
        recurring_cost: 500,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'seat',
        primary_usage: 'Cold outbound email campaigns',
        user_reported_capabilities: ['Email sequencing', 'Cadence tracking'],
        user_reported_integrations: ['Synthetic Enterprise CRM'],
        status: 'essential',
      },
      {
        id: 'inv-seq-2',
        source: 'user_reported',
        product_slug: null,
        product_name: 'Synthetic Cadence Beta',
        category: 'Sales Engagement and Outbound',
        current_plan: 'Standard',
        seat_count: 5,
        recurring_cost: 625,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'seat',
        primary_usage: 'SDR outbound cadences',
        user_reported_capabilities: ['Email sequencing', 'Dialer', 'Cadence tracking'],
        user_reported_integrations: ['Synthetic Enterprise CRM'],
        status: 'under_evaluation',
      },
    ],
    requirements: [
      {
        id: 'req-cadence',
        capability: 'Multi-channel outbound sequencing and cadences',
        category: 'Sales Engagement and Outbound',
        priority: 'mandatory',
        source: 'user_defined',
      },
    ],
    budget: {
      max_recurring_budget: 800,
      currency: 'USD',
      tax_inclusive: true,
      billing_preference: 'monthly',
      max_acceptable_commitment: 'annual',
      budget_flexibility: 'strict',
    },
  },
  metadata: {
    expected_overlap_type: 'direct',
    consolidation_candidate_id: 'inv-seq-2',
  },
};

// =============================================================================
// 9. No eligible products
// =============================================================================
export const SCENARIO_09_NO_ELIGIBLE_PRODUCTS: SyntheticAuditScenario = {
  id: 'SCENARIO_09',
  title: 'No eligible products satisfy hard constraints',
  description: 'Combined constraints (budget < $20/mo, strict SOC2 Type II, native India GST invoicing) eliminate all candidate products.',
  edge_case_category: 'constraint_elimination',
  input: {
    business_context: {
      ...BASE_BUSINESS_CONTEXT,
      primary_geography: 'india_domestic',
    },
    existing_stack: [],
    requirements: [
      {
        id: 'req-impossible-compliance',
        capability: 'High-compliance banking-grade pipeline tracker',
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
        source: 'user_defined',
      },
    ],
    budget: {
      max_recurring_budget: 20,
      currency: 'USD',
      tax_inclusive: true,
      billing_preference: 'monthly',
      max_acceptable_commitment: 'none',
      budget_flexibility: 'strict',
    },
  },
  metadata: {
    expected_eligible_candidates: 0,
  },
};

// =============================================================================
// 10. Product data beyond verification threshold
// =============================================================================
export const SCENARIO_10_EXPIRED_VERIFICATION_THRESHOLD: SyntheticAuditScenario = {
  id: 'SCENARIO_10',
  title: 'Candidate product with aged verification metadata',
  description: 'A candidate product has research verification older than a synthetic test threshold, requiring verification flag.',
  edge_case_category: 'evidence_governance',
  input: {
    business_context: { ...BASE_BUSINESS_CONTEXT },
    existing_stack: [],
    requirements: [
      {
        id: 'req-stale-eval',
        capability: 'Visitor identification and deanonymization',
        category: 'Marketing Automation and ABM',
        priority: 'important',
        source: 'user_defined',
      },
    ],
    budget: {
      max_recurring_budget: 500,
      currency: 'USD',
      tax_inclusive: true,
      billing_preference: 'flexible',
      max_acceptable_commitment: 'annual',
      budget_flexibility: 'moderate_10_percent',
    },
  },
  metadata: {
    synthetic_staleness_flag: true,
    synthetic_verification_age_days: 240,
    expected_evidence_status: 'insufficient',
  },
};

// =============================================================================
// 11. Existing tool absent from published catalogue
// =============================================================================
export const SCENARIO_11_UNLISTED_LEGACY_CUSTOM_TOOL: SyntheticAuditScenario = {
  id: 'SCENARIO_11',
  title: 'User inventory tool absent from public catalogue',
  description: 'User adds a custom internal tool (product_slug: null). Must be audited as user_reported without catalogue pollution.',
  edge_case_category: 'governance_boundary',
  input: {
    business_context: { ...BASE_BUSINESS_CONTEXT },
    existing_stack: [
      {
        id: 'inv-custom-scraper',
        source: 'user_reported',
        product_slug: null,
        product_name: 'Synthetic Python Prospect Scraper v2',
        category: 'Prospecting and Enrichment',
        current_plan: 'Internal',
        seat_count: 2,
        recurring_cost: 0,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'flat',
        primary_usage: 'Scraping company directory websites',
        user_reported_capabilities: ['Directory scraping', 'CSV export'],
        user_reported_integrations: ['Synthetic Spreadsheets'],
        status: 'optional',
      },
    ],
    requirements: [
      {
        id: 'req-prospecting-enrichment',
        capability: 'Company contact enrichment and email discovery',
        category: 'Prospecting and Enrichment',
        priority: 'mandatory',
        source: 'user_defined',
      },
    ],
    budget: {
      max_recurring_budget: 300,
      currency: 'USD',
      tax_inclusive: true,
      billing_preference: 'monthly',
      max_acceptable_commitment: 'monthly',
      budget_flexibility: 'strict',
    },
  },
  metadata: {
    is_user_reported_only: true,
    mutates_catalogue: false,
  },
};

// =============================================================================
// 12. User-reported capability conflicts with verified catalogue info
// =============================================================================
export const SCENARIO_12_USER_REPORTED_CAPABILITY_CONFLICT: SyntheticAuditScenario = {
  id: 'SCENARIO_12',
  title: 'User-reported capability conflicts with verified catalogue data',
  description: 'User reports their tool has native phone dialing, but verified catalogue profile shows no dialer support.',
  edge_case_category: 'evidence_conflict',
  input: {
    business_context: { ...BASE_BUSINESS_CONTEXT },
    existing_stack: [
      {
        id: 'inv-conflicted-tool',
        source: 'published_catalogue',
        product_slug: 'synth-sales-suite',
        product_name: 'Synthetic Sales Suite',
        category: 'Sales Engagement and Outbound',
        current_plan: 'Starter',
        seat_count: 3,
        recurring_cost: 60,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'seat',
        primary_usage: 'SDR outreach',
        user_reported_capabilities: ['Automated power dialer', 'Local presence caller ID'],
        user_reported_integrations: ['Synthetic Telephony API'],
        status: 'essential',
      },
    ],
    requirements: [
      {
        id: 'req-dialer',
        capability: 'Automated power dialer',
        category: 'Sales Engagement and Outbound',
        priority: 'mandatory',
        source: 'user_defined',
      },
    ],
    budget: {
      max_recurring_budget: 200,
      currency: 'USD',
      tax_inclusive: true,
      billing_preference: 'monthly',
      max_acceptable_commitment: 'monthly',
      budget_flexibility: 'strict',
    },
  },
  metadata: {
    conflict_detected: true,
    expected_unresolved_question: 'User reports automated power dialer on Starter plan, but synthetic catalogue reference lists this capability as restricted to an Enterprise tier.',
  },
};

// =============================================================================
// 13. Multiple tools cover same role with complementary functionality
// =============================================================================
export const SCENARIO_13_COMPLEMENTARY_SAME_ROLE_TOOLS: SyntheticAuditScenario = {
  id: 'SCENARIO_13',
  title: 'Complementary tools in same category justified together',
  description: 'Stack uses complementary enrichment and sequencing tools; overlap is assessed as complementary, not redundant.',
  edge_case_category: 'functional_overlap',
  input: {
    business_context: { ...BASE_BUSINESS_CONTEXT },
    existing_stack: [
      {
        id: 'inv-enrich-matrix',
        source: 'published_catalogue',
        product_slug: 'synth-enrich-matrix',
        product_name: 'Synthetic Enrich Matrix',
        category: 'Prospecting and Enrichment',
        current_plan: 'Explorer',
        seat_count: 1,
        recurring_cost: 149,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'user',
        primary_usage: 'Multi-provider waterfall enrichment and web research',
        user_reported_capabilities: ['Waterfall enrichment', 'AI account research'],
        user_reported_integrations: ['Synthetic Enterprise CRM', 'Synthetic Prospector Pro'],
        status: 'essential',
      },
      {
        id: 'inv-prospector-pro',
        source: 'published_catalogue',
        product_slug: 'synth-prospector-pro',
        product_name: 'Synthetic Prospector Pro',
        category: 'Prospecting and Enrichment',
        current_plan: 'Professional',
        seat_count: 3,
        recurring_cost: 237,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'seat',
        primary_usage: 'B2B contact database and direct SDR dialing',
        user_reported_capabilities: ['B2B search database', 'Sequencing'],
        user_reported_integrations: ['Synthetic Enrich Matrix', 'Synthetic Enterprise CRM'],
        status: 'essential',
      },
    ],
    requirements: [
      {
        id: 'req-enrichment',
        capability: 'Multi-vendor waterfall contact enrichment',
        category: 'Prospecting and Enrichment',
        priority: 'mandatory',
        source: 'user_defined',
      },
      {
        id: 'req-search',
        capability: 'Direct contact search and verification',
        category: 'Prospecting and Enrichment',
        priority: 'mandatory',
        source: 'user_defined',
      },
    ],
    budget: {
      max_recurring_budget: 600,
      currency: 'USD',
      tax_inclusive: true,
      billing_preference: 'monthly',
      max_acceptable_commitment: 'annual',
      budget_flexibility: 'moderate_10_percent',
    },
  },
  metadata: {
    expected_overlap_type: 'complementary',
    recommend_consolidation: false,
  },
};

// =============================================================================
// 14. One product covers multiple GTM roles
// =============================================================================
export const SCENARIO_14_MULTIROLE_PLATFORM: SyntheticAuditScenario = {
  id: 'SCENARIO_14',
  title: 'All-in-one platform covering multiple GTM roles',
  description: 'Single platform covers both CRM and Marketing Automation roles efficiently.',
  edge_case_category: 'multirole_consolidation',
  input: {
    business_context: { ...BASE_BUSINESS_CONTEXT },
    existing_stack: [
      {
        id: 'inv-growth-suite',
        source: 'published_catalogue',
        product_slug: 'synth-growth-suite',
        product_name: 'Synthetic Growth Suite',
        category: 'CRM and Revenue Operations',
        current_plan: 'Professional Bundle',
        seat_count: 5,
        recurring_cost: 800,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'flat',
        primary_usage: 'Core CRM and outbound marketing automation',
        user_reported_capabilities: ['Deal pipeline', 'Email marketing', 'Lead scoring', 'Landing pages'],
        user_reported_integrations: ['Synthetic Automation Service', 'Synthetic Chat'],
        status: 'essential',
      },
    ],
    requirements: [
      {
        id: 'req-role-crm',
        capability: 'Pipeline deal tracking',
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
        source: 'user_defined',
      },
      {
        id: 'req-role-mktg',
        capability: 'Automated marketing email sequences and lead scoring',
        category: 'Marketing Automation and ABM',
        priority: 'mandatory',
        source: 'user_defined',
      },
    ],
    budget: {
      max_recurring_budget: 1000,
      currency: 'USD',
      tax_inclusive: true,
      billing_preference: 'monthly',
      max_acceptable_commitment: 'annual',
      budget_flexibility: 'strict',
    },
  },
  metadata: {
    roles_covered: ['CRM and Revenue Operations', 'Marketing Automation and ABM'],
  },
};

// =============================================================================
// 15. Unknown current spend
// =============================================================================
export const SCENARIO_15_UNKNOWN_CURRENT_SPEND: SyntheticAuditScenario = {
  id: 'SCENARIO_15',
  title: 'Existing stack with unknown recurring spend',
  description: 'Stack inventory contains active tools but user did not provide recurring cost (recurring_cost: null).',
  edge_case_category: 'cost_transparency',
  input: {
    business_context: { ...BASE_BUSINESS_CONTEXT },
    existing_stack: [
      {
        id: 'inv-unpriced-crm',
        source: 'user_reported',
        product_slug: null,
        product_name: 'Synthetic Legacy CRM Instance',
        category: 'CRM and Revenue Operations',
        current_plan: 'Enterprise Contract',
        seat_count: 10,
        recurring_cost: null,
        currency: null,
        billing_interval: 'year',
        billing_basis: 'seat',
        primary_usage: 'Customer records',
        user_reported_capabilities: ['Pipeline management'],
        user_reported_integrations: [],
        status: 'essential',
      },
    ],
    requirements: [
      {
        id: 'req-crm-basic',
        capability: 'Pipeline management',
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
        source: 'user_defined',
      },
    ],
    budget: {
      max_recurring_budget: 1000,
      currency: 'USD',
      tax_inclusive: true,
      billing_preference: 'monthly',
      max_acceptable_commitment: 'annual',
      budget_flexibility: 'strict',
    },
  },
  metadata: {
    expected_cost_bucket_complete: false,
    expected_unpriced_tool_count: 1,
  },
};

// =============================================================================
// 16. Different billing currencies across stack
// =============================================================================
export const SCENARIO_16_MIXED_BILLING_CURRENCIES: SyntheticAuditScenario = {
  id: 'SCENARIO_16',
  title: 'Mixed billing currencies across stack inventory',
  description: 'Stack has tools billed in USD, INR, and EUR. System must report mixed currencies without doing automated FX math.',
  edge_case_category: 'currency_comparability',
  input: {
    business_context: { ...BASE_BUSINESS_CONTEXT },
    existing_stack: [
      {
        id: 'inv-usd-seq',
        source: 'published_catalogue',
        product_slug: 'synth-cadence-alpha',
        product_name: 'Synthetic Cadence Alpha',
        category: 'Sales Engagement and Outbound',
        current_plan: 'Standard',
        seat_count: 3,
        recurring_cost: 300,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'seat',
        primary_usage: 'US SDR outreach',
        user_reported_capabilities: ['Email cadences'],
        user_reported_integrations: [],
        status: 'essential',
      },
      {
        id: 'inv-inr-telephony',
        source: 'user_reported',
        product_slug: null,
        product_name: 'Synthetic Domestic Telephony',
        category: 'Sales Engagement and Outbound',
        current_plan: 'Business Cloud',
        seat_count: 5,
        recurring_cost: 4500,
        currency: 'INR',
        billing_interval: 'month',
        billing_basis: 'flat',
        primary_usage: 'India inbound/outbound calling',
        user_reported_capabilities: ['Cloud telephony', 'Call recording'],
        user_reported_integrations: ['Synthetic CRM Core'],
        status: 'essential',
      },
    ],
    requirements: [
      {
        id: 'req-multi-geo-calling',
        capability: 'Integrated telephony and cadences',
        category: 'Sales Engagement and Outbound',
        priority: 'mandatory',
        source: 'user_defined',
      },
    ],
    budget: {
      max_recurring_budget: 1000,
      currency: 'USD',
      tax_inclusive: true,
      billing_preference: 'monthly',
      max_acceptable_commitment: 'annual',
      budget_flexibility: 'strict',
    },
  },
  metadata: {
    expected_currency_comparable: false,
    mixed_currencies: ['USD', 'INR'],
  },
};

// =============================================================================
// 17. Unverified India billing or GST status
// =============================================================================
export const SCENARIO_17_UNVERIFIED_INDIA_TAX_STATUS: SyntheticAuditScenario = {
  id: 'SCENARIO_17',
  title: 'Candidate tool with unverified India tax and billing compliance',
  description: 'Candidate tool has unknown INR billing and unknown GST invoicing status for an India domestic business context.',
  edge_case_category: 'india_suitability',
  input: {
    business_context: {
      ...BASE_BUSINESS_CONTEXT,
      primary_geography: 'india_domestic',
    },
    existing_stack: [],
    requirements: [
      {
        id: 'req-inr-tax-compliant',
        capability: 'Tax-compliant domestic billing management',
        category: 'CRM and Revenue Operations',
        priority: 'important',
        source: 'user_defined',
      },
    ],
    budget: {
      max_recurring_budget: 50000,
      currency: 'INR',
      tax_inclusive: true,
      billing_preference: 'monthly',
      max_acceptable_commitment: 'annual',
      budget_flexibility: 'strict',
    },
  },
  metadata: {
    expected_inr_billing_status: 'unknown',
    expected_gst_status: 'unknown',
  },
};

// =============================================================================
// 18. Replacement option with unknown migration costs
// =============================================================================
export const SCENARIO_18_REPLACEMENT_UNKNOWN_MIGRATION_COST: SyntheticAuditScenario = {
  id: 'SCENARIO_18',
  title: 'Replacement proposal with explicit unknown migration impact',
  description: 'Audit identifies a consolidation opportunity that replaces an established tool, explicitly logging unknown migration overhead.',
  edge_case_category: 'migration_risk',
  input: {
    business_context: { ...BASE_BUSINESS_CONTEXT },
    existing_stack: [
      {
        id: 'inv-legacy-enterprise-crm',
        source: 'published_catalogue',
        product_slug: 'synth-enterprise-crm',
        product_name: 'Synthetic Enterprise CRM',
        category: 'CRM and Revenue Operations',
        current_plan: 'Enterprise',
        seat_count: 20,
        recurring_cost: 3000,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'seat',
        primary_usage: 'Complex historical pipeline with 50+ custom triggers',
        user_reported_capabilities: ['Custom objects', 'Legacy scripting triggers', 'Pipeline'],
        user_reported_integrations: ['Synthetic ERP', 'Synthetic Marketing Suite'],
        status: 'under_evaluation',
      },
    ],
    requirements: [
      {
        id: 'req-modern-crm',
        capability: 'Standard deal pipeline and contact tracking',
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
        source: 'user_defined',
      },
    ],
    budget: {
      max_recurring_budget: 1500,
      currency: 'USD',
      tax_inclusive: true,
      billing_preference: 'monthly',
      max_acceptable_commitment: 'annual',
      budget_flexibility: 'strict',
    },
  },
  metadata: {
    expected_action_type: 'replace',
    has_migration_risk: true,
  },
};

// =============================================================================
// 19. Mandatory requirements met but evidence coverage insufficient
// =============================================================================
export const SCENARIO_19_INSUFFICIENT_EVIDENCE_COMPLETENESS: SyntheticAuditScenario = {
  id: 'SCENARIO_19',
  title: 'Requirements satisfied but evidence completeness is low (0.2)',
  description: 'Tool nominally fits the requirements, but research evidence completeness ratio is only 0.2, requiring explicit cautionary flags.',
  edge_case_category: 'evidence_governance',
  input: {
    business_context: { ...BASE_BUSINESS_CONTEXT },
    existing_stack: [],
    requirements: [
      {
        id: 'req-niche-attribution',
        capability: 'Multi-touch B2B linear and W-shaped attribution',
        category: 'Analytics and Attribution',
        priority: 'mandatory',
        source: 'user_defined',
      },
    ],
    budget: {
      max_recurring_budget: 1000,
      currency: 'USD',
      tax_inclusive: true,
      billing_preference: 'monthly',
      max_acceptable_commitment: 'annual',
      budget_flexibility: 'strict',
    },
  },
  metadata: {
    evidence_completeness_ratio: 0.2,
    expected_evidence_status: 'insufficient',
  },
};

// =============================================================================
// 20. No published products available (empty catalogue baseline)
// =============================================================================
export const SCENARIO_20_EMPTY_CATALOGUE_BASELINE: SyntheticAuditScenario = {
  id: 'SCENARIO_20',
  title: 'Empty public catalogue baseline',
  description: 'System executes against an empty public catalogue. Audits user inventory and reports no published candidates without failing.',
  edge_case_category: 'governance_baseline',
  input: {
    business_context: { ...BASE_BUSINESS_CONTEXT },
    existing_stack: [
      {
        id: 'inv-standalone-tool',
        source: 'user_reported',
        product_slug: null,
        product_name: 'Synthetic Standalone Billing Script',
        category: 'CRM and Revenue Operations',
        current_plan: null,
        seat_count: 1,
        recurring_cost: 0,
        currency: 'USD',
        billing_interval: 'month',
        billing_basis: 'flat',
        primary_usage: 'Invoicing',
        user_reported_capabilities: ['Invoicing'],
        user_reported_integrations: [],
        status: 'optional',
      },
    ],
    requirements: [
      {
        id: 'req-baseline-crm',
        capability: 'Lead tracking',
        category: 'CRM and Revenue Operations',
        priority: 'mandatory',
        source: 'user_defined',
      },
    ],
    budget: {
      max_recurring_budget: 500,
      currency: 'USD',
      tax_inclusive: true,
      billing_preference: 'monthly',
      max_acceptable_commitment: 'monthly',
      budget_flexibility: 'strict',
    },
  },
  metadata: {
    public_catalogue_size: 0,
    expected_published_candidates: 0,
  },
};

// =============================================================================
// Aggregate Fixture List
// =============================================================================

export const ALL_SYNTHETIC_AUDIT_SCENARIOS: readonly SyntheticAuditScenario[] = [
  SCENARIO_01_BUDGET_BELOW_LOWEST_PLAN,
  SCENARIO_02_UNKNOWN_PRICE_MANDATORY_CATEGORY,
  SCENARIO_03_EXISTING_CRM_ROLE_COVERED,
  SCENARIO_04_MANDATORY_INTEGRATION_UNAVAILABLE,
  SCENARIO_05_FEATURE_ON_HIGHER_TIER_ONLY,
  SCENARIO_06_USD_PRICING_NO_EXCHANGE_RATE,
  SCENARIO_07_ANNUAL_ONLY_WHEN_MONTHLY_REQUIRED,
  SCENARIO_08_DUPLICATE_OUTBOUND_TOOLS,
  SCENARIO_09_NO_ELIGIBLE_PRODUCTS,
  SCENARIO_10_EXPIRED_VERIFICATION_THRESHOLD,
  SCENARIO_11_UNLISTED_LEGACY_CUSTOM_TOOL,
  SCENARIO_12_USER_REPORTED_CAPABILITY_CONFLICT,
  SCENARIO_13_COMPLEMENTARY_SAME_ROLE_TOOLS,
  SCENARIO_14_MULTIROLE_PLATFORM,
  SCENARIO_15_UNKNOWN_CURRENT_SPEND,
  SCENARIO_16_MIXED_BILLING_CURRENCIES,
  SCENARIO_17_UNVERIFIED_INDIA_TAX_STATUS,
  SCENARIO_18_REPLACEMENT_UNKNOWN_MIGRATION_COST,
  SCENARIO_19_INSUFFICIENT_EVIDENCE_COMPLETENESS,
  SCENARIO_20_EMPTY_CATALOGUE_BASELINE,
] as const;
