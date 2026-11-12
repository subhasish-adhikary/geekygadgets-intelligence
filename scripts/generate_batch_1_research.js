/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * Canonical research data generator for Phase 1.2.3 Batch 1 Manual Product Profiling.
 * Repository: subhasish-adhikary/geekygadgets-intelligence
 * 
 * Source of Truth Policy:
 * This script is the canonical, reproducible generator for all 7 JSON files in data/research/batch-1/.
 * Any manual research updates must be recorded here, and running this script updates data/research/batch-1/*.json.
 */

const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'data', 'research', 'batch-1');
fs.mkdirSync(targetDir, { recursive: true });

// 1. Vendors
const vendors = [
  {
    vendor_id: 'ven_freshworks',
    vendor_name: 'Freshworks Inc.',
    official_website: 'https://www.freshworks.com',
    headquarters_country: 'US',
    company_type: 'Public',
    vendor_status: 'Active',
    associated_legal_entities: [
      {
        entity_name: 'Freshworks Inc.',
        jurisdiction: 'US',
        registered_address: 'San Mateo, California, USA',
        entity_role: 'Parent company',
        evidence_reference: 'evd_batch1_freshworks_corp_001'
      },
      {
        entity_name: 'Freshworks Technologies India Pvt. Ltd.',
        jurisdiction: 'IN',
        registered_address: 'Chennai, Tamil Nadu, India',
        entity_role: 'Operating entity',
        evidence_reference: 'evd_batch1_freshworks_legal_002'
      }
    ],
    source_reference: 'evd_batch1_freshworks_corp_001'
  },
  {
    vendor_id: 'ven_clay',
    vendor_name: 'Clay Software, Inc.',
    official_website: 'https://www.clay.com',
    headquarters_country: 'US',
    company_type: 'Private / VC-backed',
    vendor_status: 'Active',
    associated_legal_entities: [
      {
        entity_name: 'Clay Software, Inc.',
        jurisdiction: 'US',
        registered_address: 'New York, NY, USA',
        entity_role: 'Contracting entity',
        evidence_reference: 'evd_batch1_clay_corp_001'
      }
    ],
    source_reference: 'evd_batch1_clay_corp_001'
  },
  {
    vendor_id: 'ven_instantly',
    vendor_name: 'Instantly Technologies Inc.',
    official_website: 'https://instantly.ai',
    headquarters_country: 'US',
    company_type: 'Private / VC-backed',
    vendor_status: 'Active',
    associated_legal_entities: [
      {
        entity_name: 'Instantly Technologies Inc.',
        jurisdiction: 'US',
        registered_address: 'San Francisco, California, USA',
        entity_role: 'Contracting entity',
        evidence_reference: 'evd_batch1_instantly_corp_001'
      }
    ],
    source_reference: 'evd_batch1_instantly_corp_001'
  },
  {
    vendor_id: 'ven_magnet_brains',
    vendor_name: 'Magnet Brains Software Technology Pvt. Ltd.',
    official_website: 'https://www.pabbly.com',
    headquarters_country: 'IN',
    company_type: 'Bootstrapped',
    vendor_status: 'Active',
    associated_legal_entities: [
      {
        entity_name: 'MagnetBrains LLC',
        jurisdiction: 'US',
        registered_address: 'United States',
        entity_role: 'Undisclosed / Joint',
        evidence_reference: 'evd_batch1_pabbly_legal_002'
      },
      {
        entity_name: 'Magnet Brains Software Technology Pvt. Ltd.',
        jurisdiction: 'IN',
        registered_address: 'Bhopal, Madhya Pradesh, India',
        entity_role: 'Operating entity',
        evidence_reference: 'evd_batch1_pabbly_corp_001'
      }
    ],
    source_reference: 'evd_batch1_pabbly_corp_001'
  },
  {
    vendor_id: 'ven_mixpanel',
    vendor_name: 'Mixpanel, Inc.',
    official_website: 'https://mixpanel.com',
    headquarters_country: 'US',
    company_type: 'Private / VC-backed',
    vendor_status: 'Active',
    associated_legal_entities: [
      {
        entity_name: 'Mixpanel, Inc.',
        jurisdiction: 'US',
        registered_address: 'San Francisco, California, USA',
        entity_role: 'Contracting entity',
        evidence_reference: 'evd_batch1_mixpanel_corp_001'
      }
    ],
    source_reference: 'evd_batch1_mixpanel_corp_001'
  }
];

// 2. Products
const products = [
  {
    product_id: 'prod_freshsales',
    vendor_id: 'ven_freshworks',
    product_name: 'Freshsales',
    slug: 'freshsales',
    primary_category: 'CRM and Revenue Operations',
    secondary_category: [
      'pipeline-management',
      'contact-management',
      'ai-deal-insights',
      'sales-automation'
    ],
    product_url: 'https://www.freshworks.com/crm/sales/',
    product_description: 'Cloud CRM platform delivering contact management, visual sales pipelines, predictive AI deal scoring, and built-in multichannel communication for B2B sales teams.',
    primary_use_cases: [
      'Lead and contact management',
      'Deal pipeline tracking',
      'Sales email and phone communication',
      'AI-assisted deal scoring',
      'Revenue forecasting'
    ],
    target_customer_segments: [
      'Early-stage Startup',
      'Growth / Scaleup',
      'Mid-Market'
    ],
    deployment_type: 'Cloud / SaaS',
    API_status: 'Documented Public API',
    free_plan_status: 'Available',
    trial_status: 'Free Trial Available'
  },
  {
    product_id: 'prod_clay',
    vendor_id: 'ven_clay',
    product_name: 'Clay',
    slug: 'clay',
    primary_category: 'Prospecting and Enrichment',
    secondary_category: [
      'waterfall-enrichment',
      'outbound-personalization',
      'lead-scoring',
      'b2b-data-orchestration'
    ],
    product_url: 'https://www.clay.com',
    product_description: 'Data orchestration and waterfall enrichment platform combining 75+ data providers into a spreadsheet UI with automated AI research agents to source, enrich, and score outbound sales leads.',
    primary_use_cases: [
      'Waterfall contact enrichment',
      'Account and lead scoring',
      'Automated prospect research via AI',
      'CRM data cleansing and enrichment',
      'Personalized outbound message generation'
    ],
    target_customer_segments: [
      'Early-stage Startup',
      'Growth / Scaleup',
      'Mid-Market',
      'Agency'
    ],
    deployment_type: 'Cloud / SaaS',
    API_status: 'Documented Public API',
    free_plan_status: 'Available',
    trial_status: 'Free Trial Available'
  },
  {
    product_id: 'prod_instantly',
    vendor_id: 'ven_instantly',
    product_name: 'Instantly',
    slug: 'instantly',
    primary_category: 'Sales Engagement and Outbound',
    secondary_category: [
      'cold-email',
      'email-warmup',
      'deliverability-optimization',
      'b2b-lead-database'
    ],
    product_url: 'https://instantly.ai',
    product_description: 'Sales engagement and cold email outreach platform featuring unlimited sender account connections, automated email warmup, deliverability monitoring, and built-in B2B lead finder credits.',
    primary_use_cases: [
      'Multi-inbox cold email campaigns',
      'Automated email deliverability warmup',
      'Sales pipeline lead management',
      'B2B contact list sourcing via Lead Finder',
      'Unified master inbox for reply handling'
    ],
    target_customer_segments: [
      'Early-stage Startup',
      'Growth / Scaleup',
      'Agency'
    ],
    deployment_type: 'Cloud / SaaS',
    API_status: 'Documented Public API',
    free_plan_status: 'Unavailable',
    trial_status: 'Free Trial Available'
  },
  {
    product_id: 'prod_pabbly_connect',
    vendor_id: 'ven_magnet_brains',
    product_name: 'Pabbly Connect',
    slug: 'pabbly-connect',
    primary_category: 'Workflow Automation',
    secondary_category: [
      'ipaas',
      'webhook-automation',
      'no-code-integration',
      'cross-app-routing'
    ],
    product_url: 'https://www.pabbly.com/connect/',
    product_description: 'Cloud integration and workflow automation platform enabling users to connect disparate web apps via automated multi-step workflows, webhooks, and routers with no task charges for internal steps.',
    primary_use_cases: [
      'Multi-step app workflow automation',
      'Webhook data ingestion and routing',
      'Lead data synchronization between marketing tools and CRMs',
      'Automated billing and invoicing triggers',
      'E-commerce order event processing'
    ],
    target_customer_segments: [
      'Early-stage Startup',
      'Growth / Scaleup',
      'Agency'
    ],
    deployment_type: 'Cloud / SaaS',
    API_status: 'No API / Undocumented',
    free_plan_status: 'Available',
    trial_status: 'Free Trial Available'
  },
  {
    product_id: 'prod_mixpanel',
    vendor_id: 'ven_mixpanel',
    product_name: 'Mixpanel',
    slug: 'mixpanel',
    primary_category: 'Analytics and Attribution',
    secondary_category: [
      'product-analytics',
      'event-tracking',
      'funnel-analysis',
      'cohort-retention'
    ],
    product_url: 'https://mixpanel.com',
    product_description: 'Product analytics platform enabling engineering, product, and growth teams to track user interactions, analyze retention funnels, build behavioural cohorts, and test conversion impact across web and mobile applications.',
    primary_use_cases: [
      'User journey and funnel conversion analysis',
      'Cohort retention and churn tracking',
      'Feature adoption measurement',
      'Session replay and qualitative product analysis',
      'A/B test impact analysis'
    ],
    target_customer_segments: [
      'Early-stage Startup',
      'Growth / Scaleup',
      'Mid-Market',
      'Enterprise'
    ],
    deployment_type: 'Cloud / SaaS',
    API_status: 'Documented Public API',
    free_plan_status: 'Available',
    trial_status: 'Free Trial Available'
  }
];

// 3. Pricing Plans
const pricing_plans = [
  // Freshsales (Canonical Pricing URL: https://www.freshworks.com/crm/pricing/)
  {
    pricing_id: 'prc_freshsales_free',
    product_id: 'prod_freshsales',
    plan_name: 'Free',
    listed_price: 0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: null,
    usage_limits: 'Up to 3 users ceiling; contact and deal management, built-in chat, email, phone',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.freshworks.com/crm/pricing/',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_freshsales_growth_monthly',
    product_id: 'prod_freshsales',
    plan_name: 'Growth (Monthly)',
    listed_price: 11,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: null,
    usage_limits: 'Visual sales pipeline, 2,000 bot sessions/mo, AI-powered contact scoring',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.freshworks.com/crm/pricing/',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_freshsales_growth_annual',
    product_id: 'prod_freshsales',
    plan_name: 'Growth (Annual)',
    listed_price: 9,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: null,
    usage_limits: 'Visual sales pipeline, 2,000 bot sessions/mo, AI-powered contact scoring (billed annually at $108/user/yr)',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.freshworks.com/crm/pricing/',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_freshsales_pro_monthly',
    product_id: 'prod_freshsales',
    plan_name: 'Pro (Monthly)',
    listed_price: 47,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: null,
    usage_limits: 'Multiple sales pipelines, sales sequences, time-based workflow automations, Freddy AI deal insights',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.freshworks.com/crm/pricing/',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_freshsales_pro_annual',
    product_id: 'prod_freshsales',
    plan_name: 'Pro (Annual)',
    listed_price: 39,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: null,
    usage_limits: 'Multiple sales pipelines, sales sequences, time-based workflow automations, Freddy AI deal insights (billed annually at $468/user/yr)',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.freshworks.com/crm/pricing/',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_freshsales_enterprise_monthly',
    product_id: 'prod_freshsales',
    plan_name: 'Enterprise (Monthly)',
    listed_price: 71,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: null,
    usage_limits: 'Custom modules, AI-based forecasting, audit logs, dedicated account manager',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.freshworks.com/crm/pricing/',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_freshsales_enterprise_annual',
    product_id: 'prod_freshsales',
    plan_name: 'Enterprise (Annual)',
    listed_price: 59,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: null,
    usage_limits: 'Custom modules, AI-based forecasting, audit logs, dedicated account manager (billed annually at $708/user/yr)',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.freshworks.com/crm/pricing/',
    verification_date: '2026-11-12'
  },

  // Clay (Reconciling Pricing Table & Official FAQs; conflicting packaging set to Requires verification)
  {
    pricing_id: 'prc_clay_free',
    product_id: 'prod_clay',
    plan_name: 'Free',
    listed_price: 0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: '100 credits/mo, unlimited seats, access to 75+ enrichment tools and Claygent AI',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.clay.com/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_clay_starter_monthly',
    product_id: 'prod_clay',
    plan_name: 'Starter / Launch (Monthly)',
    listed_price: null,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: 'Conflicting official documentation: 2,000 credits vs revised Actions/Data Credits tiers; requires verification',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Requires verification',
    pricing_source: 'https://www.clay.com/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_clay_starter_annual',
    product_id: 'prod_clay',
    plan_name: 'Starter / Launch (Annual)',
    listed_price: null,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: 'Conflicting official documentation: annual commitment rates conflict between FAQ and pricing page',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Requires verification',
    pricing_source: 'https://www.clay.com/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_clay_explorer_monthly',
    product_id: 'prod_clay',
    plan_name: 'Explorer / Growth (Monthly)',
    listed_price: null,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: 'Conflicting official documentation: 10,000 credits vs new separate Actions and Data Credits allowances',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Requires verification',
    pricing_source: 'https://www.clay.com/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_clay_explorer_annual',
    product_id: 'prod_clay',
    plan_name: 'Explorer / Growth (Annual)',
    listed_price: null,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: 'Conflicting official documentation: annual commitment rates conflict between FAQ and pricing page',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Requires verification',
    pricing_source: 'https://www.clay.com/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_clay_pro_monthly',
    product_id: 'prod_clay',
    plan_name: 'Pro (Monthly)',
    listed_price: null,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: 'Conflicting official documentation: 25,000 credits packaging vs updated enterprise action limits',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Requires verification',
    pricing_source: 'https://www.clay.com/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_clay_pro_annual',
    product_id: 'prod_clay',
    plan_name: 'Pro (Annual)',
    listed_price: null,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: 'Conflicting official documentation: annual pricing requires primary source reconciliation',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Requires verification',
    pricing_source: 'https://www.clay.com/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_clay_enterprise',
    product_id: 'prod_clay',
    plan_name: 'Enterprise',
    listed_price: null,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Custom',
    minimum_seats: null,
    usage_limits: 'Custom volume packaging, SOC 2 Type II report, SSO/SAML, dedicated customer success',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Custom / quote-based',
    pricing_source: 'https://www.clay.com/pricing',
    verification_date: '2026-11-12'
  },

  // Instantly - Product Family 1: Sending & Warmup (Outreach)
  {
    pricing_id: 'prc_instantly_growth_monthly',
    product_id: 'prod_instantly',
    plan_name: 'Sending & Warmup Growth (Monthly)',
    listed_price: 37,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: 'Unlimited email accounts, 1,000 active leads, 5,000 emails/mo, automated email warmup',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://instantly.ai/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_instantly_growth_annual',
    product_id: 'prod_instantly',
    plan_name: 'Sending & Warmup Growth (Annual)',
    listed_price: 30,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: 'Unlimited email accounts, 1,000 active leads, 5,000 emails/mo, automated email warmup (billed annually at $360/yr)',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://instantly.ai/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_instantly_hypergrowth_monthly',
    product_id: 'prod_instantly',
    plan_name: 'Sending & Warmup Hypergrowth (Monthly)',
    listed_price: 97,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: 'Unlimited email accounts, 25,000 active leads, 100,000 emails/mo, premium support',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://instantly.ai/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_instantly_hypergrowth_annual',
    product_id: 'prod_instantly',
    plan_name: 'Sending & Warmup Hypergrowth (Annual)',
    listed_price: 77.6,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: 'Unlimited email accounts, 25,000 active leads, 100,000 emails/mo, premium support (billed annually at $931.20/yr)',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://instantly.ai/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_instantly_lightspeed_monthly',
    product_id: 'prod_instantly',
    plan_name: 'Sending & Warmup Light Speed (Monthly)',
    listed_price: 358,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: 'Unlimited email accounts, 100,000 active leads, 500,000 emails/mo',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://instantly.ai/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_instantly_lightspeed_annual',
    product_id: 'prod_instantly',
    plan_name: 'Sending & Warmup Light Speed (Annual)',
    listed_price: 286,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: 'Unlimited email accounts, 100,000 active leads, 500,000 emails/mo (billed annually at $3,432/yr)',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://instantly.ai/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_instantly_enterprise',
    product_id: 'prod_instantly',
    plan_name: 'Sending & Warmup Enterprise',
    listed_price: null,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Custom',
    minimum_seats: null,
    usage_limits: 'Custom lead and email volume quotas, dedicated deliverability onboarding, account manager',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Custom / quote-based',
    pricing_source: 'https://instantly.ai/pricing',
    verification_date: '2026-11-12'
  },

  // Instantly - Product Family 2: Lead Finder (Credits)
  {
    pricing_id: 'prc_instantly_leads_growth_monthly',
    product_id: 'prod_instantly',
    plan_name: 'Lead Finder Growth Leads (Monthly)',
    listed_price: 47,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: '1,000 verified lead search credits/mo, contact enrichment, domain search',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://instantly.ai/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_instantly_leads_growth_annual',
    product_id: 'prod_instantly',
    plan_name: 'Lead Finder Growth Leads (Annual)',
    listed_price: 37.6,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: '1,000 verified lead search credits/mo (billed annually at $451.20/yr)',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://instantly.ai/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_instantly_leads_supersonic_monthly',
    product_id: 'prod_instantly',
    plan_name: 'Lead Finder Supersonic Leads (Monthly)',
    listed_price: 97,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: '4,500 verified lead search credits/mo, contact enrichment, advanced filters',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://instantly.ai/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_instantly_leads_supersonic_annual',
    product_id: 'prod_instantly',
    plan_name: 'Lead Finder Supersonic Leads (Annual)',
    listed_price: 77.6,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: '4,500 verified lead search credits/mo (billed annually at $931.20/yr)',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://instantly.ai/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_instantly_leads_hyper_monthly',
    product_id: 'prod_instantly',
    plan_name: 'Lead Finder Hyper Leads (Monthly)',
    listed_price: 197,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: '10,000 verified lead search credits/mo, contact enrichment, team sharing',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://instantly.ai/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_instantly_leads_hyper_annual',
    product_id: 'prod_instantly',
    plan_name: 'Lead Finder Hyper Leads (Annual)',
    listed_price: 157.6,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: '10,000 verified lead search credits/mo (billed annually at $1,891.20/yr)',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://instantly.ai/pricing',
    verification_date: '2026-11-12'
  },

  // Pabbly Connect (Canonical Pricing URL: https://www.pabbly.com/connect/pricing/)
  {
    pricing_id: 'prc_pabbly_free',
    product_id: 'prod_pabbly_connect',
    plan_name: 'Free',
    listed_price: 0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: '100 tasks/month, unlimited workflows, free internal tasks (filter, router, formatter)',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.pabbly.com/connect/pricing/',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_pabbly_standard_monthly',
    product_id: 'prod_pabbly_connect',
    plan_name: 'Standard (Monthly)',
    listed_price: 19,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: '12,000 tasks/month, unlimited workflows, free internal tasks',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.pabbly.com/connect/pricing/',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_pabbly_standard_annual',
    product_id: 'prod_pabbly_connect',
    plan_name: 'Standard (Annual)',
    listed_price: 16,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: '12,000 tasks/month (billed annually at $192/yr), unlimited workflows, free internal tasks',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.pabbly.com/connect/pricing/',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_pabbly_pro_monthly',
    product_id: 'prod_pabbly_connect',
    plan_name: 'Pro (Monthly)',
    listed_price: 39,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: '24,000 tasks/month, unlimited workflows, multi-step calls, free internal tasks',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.pabbly.com/connect/pricing/',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_pabbly_pro_annual',
    product_id: 'prod_pabbly_connect',
    plan_name: 'Pro (Annual)',
    listed_price: 33,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: '24,000 tasks/month (billed annually at $396/yr), unlimited workflows, free internal tasks',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.pabbly.com/connect/pricing/',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_pabbly_ultimate_monthly',
    product_id: 'prod_pabbly_connect',
    plan_name: 'Ultimate (Monthly)',
    listed_price: 79,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: '50,000 tasks/month, unlimited workflows, auto-retry, email notification, folder management',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.pabbly.com/connect/pricing/',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_pabbly_ultimate_annual',
    product_id: 'prod_pabbly_connect',
    plan_name: 'Ultimate (Annual)',
    listed_price: 66,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: '50,000 tasks/month (billed annually at $792/yr), unlimited workflows, auto-retry, folder management',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.pabbly.com/connect/pricing/',
    verification_date: '2026-11-12'
  },

  // Mixpanel (Modeling Free at 1M events and Growth with clearly labelled volume slider points)
  {
    pricing_id: 'prc_mixpanel_free',
    product_id: 'prod_mixpanel',
    plan_name: 'Free',
    listed_price: 0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: 'Up to 1,000,000 monthly events (or up to 1,000 MTUs), core analytics reports, unlimited data history, up to 5 team members',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://mixpanel.com/pricing/',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_mixpanel_growth_10k_monthly',
    product_id: 'prod_mixpanel',
    plan_name: 'Growth (10k Events Baseline, Monthly)',
    listed_price: 28,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: 'Growth baseline slider: 10,000 monthly events/MTUs; custom alerts, unlimited saved reports',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://mixpanel.com/pricing/',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_mixpanel_growth_10k_annual',
    product_id: 'prod_mixpanel',
    plan_name: 'Growth (10k Events Baseline, Annual)',
    listed_price: 20,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: 'Growth baseline slider: 10,000 monthly events/MTUs (billed annually at $240/yr)',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://mixpanel.com/pricing/',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_mixpanel_growth_100k_monthly',
    product_id: 'prod_mixpanel',
    plan_name: 'Growth (100k Events Example, Monthly)',
    listed_price: 42,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: 'Growth slider volume point: 100,000 monthly events',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://mixpanel.com/pricing/',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_mixpanel_growth_100k_annual',
    product_id: 'prod_mixpanel',
    plan_name: 'Growth (100k Events Example, Annual)',
    listed_price: 30,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: 'Growth slider volume point: 100,000 monthly events (billed annually at $360/yr)',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://mixpanel.com/pricing/',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_mixpanel_growth_1m_monthly',
    product_id: 'prod_mixpanel',
    plan_name: 'Growth (1M Events Example, Monthly)',
    listed_price: 125,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: 'Growth slider volume point: 1,000,000 monthly events',
    annual_commitment: false,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://mixpanel.com/pricing/',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_mixpanel_growth_1m_annual',
    product_id: 'prod_mixpanel',
    plan_name: 'Growth (1M Events Example, Annual)',
    listed_price: 88,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: 'Growth slider volume point: 1,000,000 monthly events (billed annually at $1,056/yr)',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://mixpanel.com/pricing/',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_mixpanel_enterprise',
    product_id: 'prod_mixpanel',
    plan_name: 'Enterprise',
    listed_price: null,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Custom',
    minimum_seats: null,
    usage_limits: 'Custom volume pricing (>20M events), advanced data governance, automated data pipelines, SSO/SAML, custom SLA',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Custom / quote-based',
    pricing_source: 'https://mixpanel.com/pricing/',
    verification_date: '2026-11-12'
  }
];

// 4. Integrations
const integrations = [
  // Freshsales
  {
    integration_id: 'int_freshsales_api',
    product_id: 'prod_freshsales',
    target_product_or_service: 'Freshsales REST API',
    integration_type: 'API access',
    directionality: 'Bi-directional',
    plan_dependency: 'All paid plans',
    API_documentation_url: 'https://developer.freshsales.io/api/',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch1_freshsales_api_001'
  },
  {
    integration_id: 'int_freshsales_gmail',
    product_id: 'prod_freshsales',
    target_product_or_service: 'Google Workspace / Gmail',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    plan_dependency: 'All plans (including Free)',
    API_documentation_url: null,
    verification_status: 'Verified',
    evidence_reference: 'evd_batch1_freshsales_int_001'
  },
  {
    integration_id: 'int_freshsales_outlook',
    product_id: 'prod_freshsales',
    target_product_or_service: 'Microsoft 365 / Outlook',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    plan_dependency: 'All plans',
    API_documentation_url: null,
    verification_status: 'Verified',
    evidence_reference: 'evd_batch1_freshsales_int_002'
  },
  {
    integration_id: 'int_freshsales_webhooks',
    product_id: 'prod_freshsales',
    target_product_or_service: 'HTTP Webhooks',
    integration_type: 'Webhook support',
    directionality: 'Outbound',
    plan_dependency: 'Pro plan or higher (Sales Sequences & Workflows)',
    API_documentation_url: 'https://developer.freshsales.io/api/',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch1_freshsales_int_003'
  },

  // Clay
  {
    integration_id: 'int_clay_api',
    product_id: 'prod_clay',
    target_product_or_service: 'Clay Public API & CLI',
    integration_type: 'API access',
    directionality: 'Bi-directional',
    plan_dependency: 'Explorer plan or higher',
    API_documentation_url: 'https://developers.clay.com',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch1_clay_api_001'
  },
  {
    integration_id: 'int_clay_hubspot',
    product_id: 'prod_clay',
    target_product_or_service: 'HubSpot CRM',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    plan_dependency: 'All paid plans',
    API_documentation_url: null,
    verification_status: 'Verified',
    evidence_reference: 'evd_batch1_clay_int_001'
  },
  {
    integration_id: 'int_clay_salesforce',
    product_id: 'prod_clay',
    target_product_or_service: 'Salesforce CRM',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    plan_dependency: 'Pro plan or higher',
    API_documentation_url: null,
    verification_status: 'Verified',
    evidence_reference: 'evd_batch1_clay_int_002'
  },
  {
    integration_id: 'int_clay_smartlead',
    product_id: 'prod_clay',
    target_product_or_service: 'Smartlead',
    integration_type: 'Native integration',
    directionality: 'Outbound',
    plan_dependency: 'All plans',
    API_documentation_url: null,
    verification_status: 'Verified',
    evidence_reference: 'evd_batch1_clay_int_003'
  },
  {
    integration_id: 'int_clay_webhooks',
    product_id: 'prod_clay',
    target_product_or_service: 'HTTP Webhooks',
    integration_type: 'Webhook support',
    directionality: 'Bi-directional',
    plan_dependency: 'Explorer plan or higher',
    API_documentation_url: 'https://developers.clay.com',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch1_clay_int_004'
  },

  // Instantly
  {
    integration_id: 'int_instantly_api',
    product_id: 'prod_instantly',
    target_product_or_service: 'Instantly REST API v2',
    integration_type: 'API access',
    directionality: 'Bi-directional',
    plan_dependency: 'Hypergrowth plan or higher',
    API_documentation_url: 'https://developer.instantly.ai/api-v2',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch1_instantly_api_001'
  },
  {
    integration_id: 'int_instantly_webhooks',
    product_id: 'prod_instantly',
    target_product_or_service: 'HTTP Webhooks',
    integration_type: 'Webhook support',
    directionality: 'Outbound',
    plan_dependency: 'Growth plan or higher',
    API_documentation_url: 'https://developer.instantly.ai/api-v2',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch1_instantly_int_001'
  },
  {
    integration_id: 'int_instantly_hubspot',
    product_id: 'prod_instantly',
    target_product_or_service: 'HubSpot CRM',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    plan_dependency: 'Hypergrowth plan or higher',
    API_documentation_url: null,
    verification_status: 'Verified',
    evidence_reference: 'evd_batch1_instantly_int_002'
  },

  // Pabbly Connect
  {
    integration_id: 'int_pabbly_webhooks',
    product_id: 'prod_pabbly_connect',
    target_product_or_service: 'Custom Webhooks (Inbound / Outbound)',
    integration_type: 'Webhook support',
    directionality: 'Bi-directional',
    plan_dependency: 'All plans (including Free)',
    API_documentation_url: 'https://docs.pabbly.com',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch1_pabbly_int_001'
  },
  {
    integration_id: 'int_pabbly_googlesheets',
    product_id: 'prod_pabbly_connect',
    target_product_or_service: 'Google Sheets',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    plan_dependency: 'All plans',
    API_documentation_url: null,
    verification_status: 'Verified',
    evidence_reference: 'evd_batch1_pabbly_int_002'
  },
  {
    integration_id: 'int_pabbly_razorpay',
    product_id: 'prod_pabbly_connect',
    target_product_or_service: 'Razorpay',
    integration_type: 'Native integration',
    directionality: 'Inbound',
    plan_dependency: 'All plans',
    API_documentation_url: null,
    verification_status: 'Verified',
    evidence_reference: 'evd_batch1_pabbly_int_003'
  },

  // Mixpanel
  {
    integration_id: 'int_mixpanel_ingestion_api',
    product_id: 'prod_mixpanel',
    target_product_or_service: 'Mixpanel Ingestion API',
    integration_type: 'API access',
    directionality: 'Inbound',
    plan_dependency: 'All plans (including Free)',
    API_documentation_url: 'https://docs.mixpanel.com',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch1_mixpanel_api_001'
  },
  {
    integration_id: 'int_mixpanel_export_api',
    product_id: 'prod_mixpanel',
    target_product_or_service: 'Mixpanel Raw Data Export API',
    integration_type: 'API access',
    directionality: 'Outbound',
    plan_dependency: 'All plans',
    API_documentation_url: 'https://docs.mixpanel.com',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch1_mixpanel_api_002'
  },
  {
    integration_id: 'int_mixpanel_snowflake',
    product_id: 'prod_mixpanel',
    target_product_or_service: 'Snowflake Warehouse Connector',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    plan_dependency: 'Enterprise plan (or Warehouse Connectors add-on)',
    API_documentation_url: 'https://docs.mixpanel.com',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch1_mixpanel_int_001'
  },
  {
    integration_id: 'int_mixpanel_slack',
    product_id: 'prod_mixpanel',
    target_product_or_service: 'Slack Alerts & Digest',
    integration_type: 'Native integration',
    directionality: 'Outbound',
    plan_dependency: 'All plans',
    API_documentation_url: null,
    verification_status: 'Verified',
    evidence_reference: 'evd_batch1_mixpanel_int_002'
  }
];

// 5. India Suitability (with multi-evidence references array)
const india_suitability = [
  {
    product_id: 'prod_freshsales',
    INR_billing_status: 'confirmed',
    GST_invoice_status: 'confirmed',
    support_region: 'India / APAC',
    support_hours: '24x5 IST business hours',
    India_data_coverage: 'Not applicable',
    local_availability: 'Direct Indian Legal Entity',
    evidence_reference: 'evd_batch1_freshsales_india_inr_001',
    evidence_references: [
      'evd_batch1_freshsales_india_inr_001',
      'evd_batch1_freshsales_india_gst_002',
      'evd_batch1_freshsales_india_supp_003',
      'evd_batch1_freshsales_india_hours_004',
      'evd_batch1_freshsales_india_cov_005',
      'evd_batch1_freshsales_india_loc_006'
    ]
  },
  {
    product_id: 'prod_clay',
    INR_billing_status: 'unknown',
    GST_invoice_status: 'unknown',
    support_region: 'US-East & Europe',
    support_hours: 'US business hours (EST)',
    India_data_coverage: 'Moderate (Global aggregation with India samples)',
    local_availability: 'Cross-border SaaS (Foreign Entity)',
    evidence_reference: 'evd_batch1_clay_india_inr_001',
    evidence_references: [
      'evd_batch1_clay_india_inr_001',
      'evd_batch1_clay_india_gst_002',
      'evd_batch1_clay_india_supp_003',
      'evd_batch1_clay_india_hours_004',
      'evd_batch1_clay_india_cov_005',
      'evd_batch1_clay_india_loc_006'
    ]
  },
  {
    product_id: 'prod_instantly',
    INR_billing_status: 'unknown',
    GST_invoice_status: 'unknown',
    support_region: 'Global',
    support_hours: '24x7 email ticket',
    India_data_coverage: 'Not applicable',
    local_availability: 'Cross-border SaaS (Foreign Entity)',
    evidence_reference: 'evd_batch1_instantly_india_inr_001',
    evidence_references: [
      'evd_batch1_instantly_india_inr_001',
      'evd_batch1_instantly_india_gst_002',
      'evd_batch1_instantly_india_supp_003',
      'evd_batch1_instantly_india_hours_004',
      'evd_batch1_instantly_india_cov_005',
      'evd_batch1_instantly_india_loc_006'
    ]
  },
  {
    product_id: 'prod_pabbly_connect',
    INR_billing_status: 'confirmed',
    GST_invoice_status: 'confirmed',
    support_region: 'India / APAC',
    support_hours: '24x5 IST business hours',
    India_data_coverage: 'Not applicable',
    local_availability: 'Direct Indian Legal Entity',
    evidence_reference: 'evd_batch1_pabbly_india_inr_001',
    evidence_references: [
      'evd_batch1_pabbly_india_inr_001',
      'evd_batch1_pabbly_india_gst_002',
      'evd_batch1_pabbly_india_supp_003',
      'evd_batch1_pabbly_india_hours_004',
      'evd_batch1_pabbly_india_cov_005',
      'evd_batch1_pabbly_india_loc_006'
    ]
  },
  {
    product_id: 'prod_mixpanel',
    INR_billing_status: 'unknown',
    GST_invoice_status: 'unknown',
    support_region: 'Global',
    support_hours: '24x5 IST business hours',
    India_data_coverage: 'Not applicable',
    local_availability: 'Cross-border SaaS (Foreign Entity)',
    evidence_reference: 'evd_batch1_mixpanel_india_inr_001',
    evidence_references: [
      'evd_batch1_mixpanel_india_inr_001',
      'evd_batch1_mixpanel_india_gst_002',
      'evd_batch1_mixpanel_india_supp_003',
      'evd_batch1_mixpanel_india_hours_004',
      'evd_batch1_mixpanel_india_cov_005',
      'evd_batch1_mixpanel_india_loc_006'
    ]
  }
];

// 6. Evidence Sources (Exact canonical URLs observed on approved hostnames)
const evidence_sources = [
  // Freshsales (Canonical Pricing URL: /crm/pricing/)
  {
    source_id: 'src_batch1_freshworks_corporate',
    hostname: 'www.freshworks.com',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://www.freshworks.com/',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },
  {
    source_id: 'src_batch1_freshsales_product',
    hostname: 'www.freshworks.com',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://www.freshworks.com/crm/sales/',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },
  {
    source_id: 'src_batch1_freshsales_pricing',
    hostname: 'www.freshworks.com',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://www.freshworks.com/crm/pricing/',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },
  {
    source_id: 'src_batch1_freshsales_api',
    hostname: 'developer.freshsales.io',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://developer.freshsales.io/api/',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },
  {
    source_id: 'src_batch1_freshworks_terms',
    hostname: 'www.freshworks.com',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://www.freshworks.com/terms/',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },

  // Clay (Including Pricing, FAQs, Developer, University, and Terms)
  {
    source_id: 'src_batch1_clay_corporate',
    hostname: 'www.clay.com',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://www.clay.com/',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },
  {
    source_id: 'src_batch1_clay_pricing',
    hostname: 'www.clay.com',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://www.clay.com/pricing',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },
  {
    source_id: 'src_batch1_clay_faq_features',
    hostname: 'www.clay.com',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://www.clay.com/faq/what-features-are-included-in-the-new-plans-how-do-i-pick-the-right-plan',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },
  {
    source_id: 'src_batch1_clay_faq_cost',
    hostname: 'www.clay.com',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://www.clay.com/faq/how-much-does-it-cost',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },
  {
    source_id: 'src_batch1_clay_developers',
    hostname: 'developers.clay.com',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://developers.clay.com',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },
  {
    source_id: 'src_batch1_clay_terms',
    hostname: 'www.clay.com',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://www.clay.com/terms',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },
  {
    source_id: 'src_batch1_clay_university',
    hostname: 'university.clay.com',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://university.clay.com',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },

  // Instantly
  {
    source_id: 'src_batch1_instantly_corporate',
    hostname: 'instantly.ai',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://instantly.ai',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },
  {
    source_id: 'src_batch1_instantly_pricing',
    hostname: 'instantly.ai',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://instantly.ai/pricing',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },
  {
    source_id: 'src_batch1_instantly_api',
    hostname: 'developer.instantly.ai',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://developer.instantly.ai/api-v2',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },
  {
    source_id: 'src_batch1_instantly_terms',
    hostname: 'instantly.ai',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://instantly.ai/terms',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },

  // Pabbly Connect
  {
    source_id: 'src_batch1_pabbly_corporate',
    hostname: 'www.pabbly.com',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://www.pabbly.com/',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },
  {
    source_id: 'src_batch1_pabbly_product',
    hostname: 'www.pabbly.com',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://www.pabbly.com/connect/',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },
  {
    source_id: 'src_batch1_pabbly_pricing',
    hostname: 'www.pabbly.com',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://www.pabbly.com/connect/pricing/',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },
  {
    source_id: 'src_batch1_pabbly_docs',
    hostname: 'docs.pabbly.com',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://docs.pabbly.com',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },
  {
    source_id: 'src_batch1_pabbly_terms',
    hostname: 'www.pabbly.com',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://www.pabbly.com/terms-conditions/',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },

  // Mixpanel
  {
    source_id: 'src_batch1_mixpanel_corporate',
    hostname: 'mixpanel.com',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://mixpanel.com',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },
  {
    source_id: 'src_batch1_mixpanel_pricing',
    hostname: 'mixpanel.com',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://mixpanel.com/pricing/',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },
  {
    source_id: 'src_batch1_mixpanel_docs',
    hostname: 'docs.mixpanel.com',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://docs.mixpanel.com',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  },
  {
    source_id: 'src_batch1_mixpanel_terms',
    hostname: 'mixpanel.com',
    source_category: 'Official Vendor Info',
    exact_source_url: 'https://mixpanel.com/legal/terms-of-use/',
    accessed_on: '2026-11-12',
    source_permission_status: 'approved_manual_only'
  }
];

// 7. Fact Evidence (Excerpts <= 300 chars, publication_status: "Internal only")
const fact_evidence = [
  // --- FRESHSALES ---
  // Vendor Corporate & Legal
  {
    evidence_id: 'evd_batch1_freshworks_corp_001',
    entity_type: 'Vendor',
    entity_id: 'ven_freshworks',
    field_name: 'vendor_name',
    claim_value: 'Freshworks Inc. is a publicly traded corporation (NASDAQ: FRSH) headquartered in San Mateo, California.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch1_freshworks_terms',
    evidence_excerpt: 'Freshworks Inc., a Delaware corporation with principal offices in San Mateo, California, provides cloud customer engagement software.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshworks_legal_002',
    entity_type: 'Vendor',
    entity_id: 'ven_freshworks',
    field_name: 'associated_legal_entities',
    claim_value: 'Freshworks Technologies India Pvt. Ltd. is the registered operating entity in Chennai, Tamil Nadu, India.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch1_freshworks_terms',
    evidence_excerpt: 'Section 1 specifies regional operating entities including Freshworks Technologies India Pvt. Ltd., located in Chennai, Tamil Nadu.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Product Fields
  {
    evidence_id: 'evd_batch1_freshsales_prod_desc',
    entity_type: 'Product',
    entity_id: 'prod_freshsales',
    field_name: 'product_description',
    claim_value: 'Freshsales provides cloud CRM, visual pipelines, Freddy AI deal scoring, and built-in multichannel communication.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_freshsales_product',
    evidence_excerpt: 'Freshsales CRM enables revenue teams to manage contacts, track visual deal pipelines, automate sales workflows, and leverage AI predictive scoring.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_prod_usecases',
    entity_type: 'Product',
    entity_id: 'prod_freshsales',
    field_name: 'primary_use_cases',
    claim_value: 'Lead and contact management, deal pipeline tracking, sales communication, AI scoring, and revenue forecasting.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_freshsales_product',
    evidence_excerpt: 'Manage customer journeys across pipelines, trigger multichannel outreach, score buyer intent with Freddy AI, and forecast revenue.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_prod_segments',
    entity_type: 'Product',
    entity_id: 'prod_freshsales',
    field_name: 'target_customer_segments',
    claim_value: 'Tailored for early-stage startups, growth companies, and mid-market sales organizations.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_freshsales_product',
    evidence_excerpt: 'Built for fast-growing sales teams, scaling startups, and mid-market organizations seeking an intuitive alternative to legacy CRMs.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_prod_deploy',
    entity_type: 'Product',
    entity_id: 'prod_freshsales',
    field_name: 'deployment_type',
    claim_value: 'Cloud / SaaS multi-tenant delivery.',
    claim_type: 'technical_specification',
    source_id: 'src_batch1_freshsales_product',
    evidence_excerpt: 'Freshsales is delivered as a 100% cloud-hosted SaaS CRM accessible via modern web browsers and mobile apps.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_prod_api_status',
    entity_type: 'Product',
    entity_id: 'prod_freshsales',
    field_name: 'API_status',
    claim_value: 'Documented public REST API with developer reference portal.',
    claim_type: 'technical_specification',
    source_id: 'src_batch1_freshsales_api',
    evidence_excerpt: 'Developer documentation provides comprehensive REST API reference endpoints for contacts, deals, sales sequences, and accounts.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_prod_free_status',
    entity_type: 'Product',
    entity_id: 'prod_freshsales',
    field_name: 'free_plan_status',
    claim_value: 'Perpetual free tier available for up to 3 users.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_freshsales_pricing',
    evidence_excerpt: 'Free plan: $0 up to 3 users. Basic contact management, email, phone, and 24x5 support.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_prod_trial_status',
    entity_type: 'Product',
    entity_id: 'prod_freshsales',
    field_name: 'trial_status',
    claim_value: '21-day self-serve evaluation trial, no credit card required.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_freshsales_pricing',
    evidence_excerpt: 'Sign up for a 21-day free trial of Freshsales with all Pro features unlocked. No credit card required.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Freshsales Pricing Plans Evidence (Unique per plan)
  {
    evidence_id: 'evd_batch1_freshsales_prc_free',
    entity_type: 'Pricing',
    entity_id: 'prc_freshsales_free',
    field_name: 'listed_price',
    claim_value: '0',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_freshsales_pricing',
    evidence_excerpt: 'Free plan is listed at $0 per user/month, supporting up to 3 users with built-in chat, email, and phone.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_prc_growth_mo',
    entity_type: 'Pricing',
    entity_id: 'prc_freshsales_growth_monthly',
    field_name: 'listed_price',
    claim_value: '11',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_freshsales_pricing',
    evidence_excerpt: 'Growth monthly price is listed at $11/user/month. Includes visual pipeline and Freddy AI contact scoring.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_prc_growth_ann',
    entity_type: 'Pricing',
    entity_id: 'prc_freshsales_growth_annual',
    field_name: 'listed_price',
    claim_value: '9',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_freshsales_pricing',
    evidence_excerpt: 'Growth annual price is listed at $9/user/month billed annually ($108/user/year).',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_prc_pro_mo',
    entity_type: 'Pricing',
    entity_id: 'prc_freshsales_pro_monthly',
    field_name: 'listed_price',
    claim_value: '47',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_freshsales_pricing',
    evidence_excerpt: 'Pro monthly price is listed at $47/user/month. Adds sales sequences, multiple pipelines, and automated workflows.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_prc_pro_ann',
    entity_type: 'Pricing',
    entity_id: 'prc_freshsales_pro_annual',
    field_name: 'listed_price',
    claim_value: '39',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_freshsales_pricing',
    evidence_excerpt: 'Pro annual price is listed at $39/user/month billed annually ($468/user/year).',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_prc_ent_mo',
    entity_type: 'Pricing',
    entity_id: 'prc_freshsales_enterprise_monthly',
    field_name: 'listed_price',
    claim_value: '71',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_freshsales_pricing',
    evidence_excerpt: 'Enterprise monthly price is listed at $71/user/month. Adds custom modules, AI forecasting, and dedicated account manager.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_prc_ent_ann',
    entity_type: 'Pricing',
    entity_id: 'prc_freshsales_enterprise_annual',
    field_name: 'listed_price',
    claim_value: '59',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_freshsales_pricing',
    evidence_excerpt: 'Enterprise annual price is listed at $59/user/month billed annually ($708/user/year).',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Freshsales Integrations
  {
    evidence_id: 'evd_batch1_freshsales_api_001',
    entity_type: 'Integration',
    entity_id: 'int_freshsales_api',
    field_name: 'integration_type',
    claim_value: 'REST API with header token authentication for CRM sync.',
    claim_type: 'technical_specification',
    source_id: 'src_batch1_freshsales_api',
    evidence_excerpt: 'Freshsales REST API endpoints support bi-directional synchronization of contacts, accounts, and deals using token authentication.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_int_001',
    entity_type: 'Integration',
    entity_id: 'int_freshsales_gmail',
    field_name: 'target_product_or_service',
    claim_value: 'Native bi-directional synchronization with Google Workspace and Gmail.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch1_freshsales_product',
    evidence_excerpt: 'Native 2-way email sync with Gmail and Google Workspace to track emails and sync calendar appointments.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_int_002',
    entity_type: 'Integration',
    entity_id: 'int_freshsales_outlook',
    field_name: 'target_product_or_service',
    claim_value: 'Native bi-directional synchronization with Microsoft 365 and Outlook.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch1_freshsales_product',
    evidence_excerpt: 'Native integration with Microsoft Outlook and Microsoft 365 for two-way email and calendar synchronization.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_int_003',
    entity_type: 'Integration',
    entity_id: 'int_freshsales_webhooks',
    field_name: 'integration_type',
    claim_value: 'Outbound HTTP webhooks triggerable from sales sequences and workflow automations.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch1_freshsales_api',
    evidence_excerpt: 'Workflow webhooks allow sending real-time HTTP POST notifications to third-party endpoints when deal, contact, or account events fire.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Freshsales India Suitability Claims
  {
    evidence_id: 'evd_batch1_freshsales_india_inr_001',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_freshsales',
    field_name: 'INR_billing_status',
    claim_value: 'confirmed',
    claim_type: 'regional_billing',
    source_id: 'src_batch1_freshworks_terms',
    evidence_excerpt: 'Freshworks Technologies India Pvt. Ltd. bills Indian customers directly in Indian Rupees (INR) via domestic gateways and cards.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_india_gst_002',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_freshsales',
    field_name: 'GST_invoice_status',
    claim_value: 'confirmed',
    claim_type: 'regional_billing',
    source_id: 'src_batch1_freshworks_terms',
    evidence_excerpt: 'Invoices issued to Indian customers by Freshworks Technologies India Pvt. Ltd. capture buyer GSTIN for input tax credit.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_india_supp_003',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_freshsales',
    field_name: 'support_region',
    claim_value: 'India / APAC regional support operations.',
    claim_type: 'support_sla',
    source_id: 'src_batch1_freshsales_pricing',
    evidence_excerpt: 'Freshworks maintains global support operations with dedicated regional engineering centers in Chennai and Bengaluru, India.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_india_hours_004',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_freshsales',
    field_name: 'support_hours',
    claim_value: '24x5 IST business hours phone, chat, and email support.',
    claim_type: 'support_sla',
    source_id: 'src_batch1_freshsales_pricing',
    evidence_excerpt: 'Phone, chat, and email support is available 24x5 across all tiers including the Free plan.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_india_cov_005',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_freshsales',
    field_name: 'India_data_coverage',
    claim_value: 'Not applicable (first-party CRM application).',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_freshsales_product',
    evidence_excerpt: 'Freshsales stores customer first-party records and does not sell third-party B2B contact database records.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_india_loc_006',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_freshsales',
    field_name: 'local_availability',
    claim_value: 'Direct Indian Legal Entity (Freshworks Technologies India Pvt. Ltd.).',
    claim_type: 'corporate_identity',
    source_id: 'src_batch1_freshworks_terms',
    evidence_excerpt: 'Contracts in India are executed with Freshworks Technologies India Pvt. Ltd. as the local contracting entity.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },

  // --- CLAY ---
  // Vendor Corporate & Legal
  {
    evidence_id: 'evd_batch1_clay_corp_001',
    entity_type: 'Vendor',
    entity_id: 'ven_clay',
    field_name: 'vendor_name',
    claim_value: 'Clay Software, Inc. is a venture-backed Delaware corporation based in New York, NY.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch1_clay_terms',
    evidence_excerpt: 'These Terms of Service are entered into by and between you and Clay Software, Inc., a Delaware corporation located in New York, NY.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Product Fields
  {
    evidence_id: 'evd_batch1_clay_prod_desc',
    entity_type: 'Product',
    entity_id: 'prod_clay',
    field_name: 'product_description',
    claim_value: 'Clay offers waterfall contact enrichment, AI prospecting agents (Claygent), and CRM data orchestration across 75+ data vendors in a spreadsheet interface.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_clay_corporate',
    evidence_excerpt: 'Clay connects 75+ data providers into a spreadsheet UI with automated AI research agents to source, enrich, and score outbound sales leads.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_prod_usecases',
    entity_type: 'Product',
    entity_id: 'prod_clay',
    field_name: 'primary_use_cases',
    claim_value: 'Waterfall enrichment, account scoring, AI prospect research, CRM cleansing, and personalized outbound copy.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_clay_corporate',
    evidence_excerpt: 'Automate prospect research, enrich contacts across providers in waterfall sequences, and sync verified accounts to CRMs.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_prod_segments',
    entity_type: 'Product',
    entity_id: 'prod_clay',
    field_name: 'target_customer_segments',
    claim_value: 'Early-stage startups, growth scaleups, mid-market GTM teams, and outbound lead generation agencies.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_clay_corporate',
    evidence_excerpt: 'Serving fast-moving sales founders, growth marketing operators, enterprise outbound teams, and specialized lead generation agencies.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_prod_deploy',
    entity_type: 'Product',
    entity_id: 'prod_clay',
    field_name: 'deployment_type',
    claim_value: 'Cloud / SaaS multi-tenant platform.',
    claim_type: 'technical_specification',
    source_id: 'src_batch1_clay_corporate',
    evidence_excerpt: 'Clay is a web-based collaborative cloud workspace combining spreadsheet interfaces with serverless enrichment workflows.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_prod_api_status',
    entity_type: 'Product',
    entity_id: 'prod_clay',
    field_name: 'API_status',
    claim_value: 'Documented Public API and CLI for workspace table management.',
    claim_type: 'technical_specification',
    source_id: 'src_batch1_clay_developers',
    evidence_excerpt: 'Developers can use the Clay Public API and Clay CLI to programmatically create tables, ingest records, and run enrichment actions.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_prod_free_status',
    entity_type: 'Product',
    entity_id: 'prod_clay',
    field_name: 'free_plan_status',
    claim_value: 'Perpetual free tier available with 100 monthly credits/actions.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_clay_pricing',
    evidence_excerpt: 'Free plan: $0 per month with 100 credits/actions per month, unlimited workspace seats, and core integrations.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_prod_trial_status',
    entity_type: 'Product',
    entity_id: 'prod_clay',
    field_name: 'trial_status',
    claim_value: '14-day evaluation trial of Pro capabilities available.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_clay_pricing',
    evidence_excerpt: 'Try Clay Pro free for 14 days to test advanced enrichment providers, CRM integrations, and Claygent web scraping.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Clay Pricing Plans Evidence (Unique per plan)
  {
    evidence_id: 'evd_batch1_clay_prc_free',
    entity_type: 'Pricing',
    entity_id: 'prc_clay_free',
    field_name: 'listed_price',
    claim_value: '0',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_clay_pricing',
    evidence_excerpt: 'Free tier: $0 per month with 100 credits/month and access to 75+ enrichment tools and unlimited workspace seats.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_prc_starter_mo',
    entity_type: 'Pricing',
    entity_id: 'prc_clay_starter_monthly',
    field_name: 'pricing_status',
    claim_value: 'Requires verification (conflicting plan definitions and prices between pricing table and FAQ).',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_clay_faq_features',
    evidence_excerpt: 'Official FAQ describes revised tier packaging with separate Actions and Data Credits allowances, conflicting with the static pricing table.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_prc_starter_ann',
    entity_type: 'Pricing',
    entity_id: 'prc_clay_starter_annual',
    field_name: 'pricing_status',
    claim_value: 'Requires verification (annual commitment discount rates conflict across official pages).',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_clay_faq_cost',
    evidence_excerpt: 'How much does it cost FAQ explains varying credit/action ratios for annual plans, requiring primary verification before publishing numeric rates.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_prc_explorer_mo',
    entity_type: 'Pricing',
    entity_id: 'prc_clay_explorer_monthly',
    field_name: 'pricing_status',
    claim_value: 'Requires verification (discrepancy between Explorer and Growth tier packaging).',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_clay_faq_features',
    evidence_excerpt: 'Newer plans FAQ documents a Growth tier replacing Explorer, introducing separate Actions and Data Credits allowances.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_prc_explorer_ann',
    entity_type: 'Pricing',
    entity_id: 'prc_clay_explorer_annual',
    field_name: 'pricing_status',
    claim_value: 'Requires verification (conflicting annual commitments).',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_clay_faq_cost',
    evidence_excerpt: 'Annual pricing for Explorer/Growth varies between historical $314/mo rate and revised packaging; requires official checkout verification.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_prc_pro_mo',
    entity_type: 'Pricing',
    entity_id: 'prc_clay_pro_monthly',
    field_name: 'pricing_status',
    claim_value: 'Requires verification (Pro tier credit consumption vs action quotas).',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_clay_faq_features',
    evidence_excerpt: 'Pro plan packaging is documented with differing credit vs action quotas across available official documentation pages.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_prc_pro_ann',
    entity_type: 'Pricing',
    entity_id: 'prc_clay_pro_annual',
    field_name: 'pricing_status',
    claim_value: 'Requires verification (Pro annual discount terms).',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_clay_faq_cost',
    evidence_excerpt: 'Pro annual rate requires verification against current checkout invoices before publishing.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_prc_enterprise',
    entity_type: 'Pricing',
    entity_id: 'prc_clay_enterprise',
    field_name: 'pricing_status',
    claim_value: 'Custom / quote-based',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_clay_pricing',
    evidence_excerpt: 'Enterprise tier requires sales contact. Custom credit packages from 50k+/mo, SOC 2 Type II, SSO/SAML, dedicated customer success.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Clay Integrations
  {
    evidence_id: 'evd_batch1_clay_api_001',
    entity_type: 'Integration',
    entity_id: 'int_clay_api',
    field_name: 'integration_type',
    claim_value: 'Clay Public API and CLI provide programmatic access to workspace tables, enrichment actions, and webhooks.',
    claim_type: 'technical_specification',
    source_id: 'src_batch1_clay_developers',
    evidence_excerpt: 'Clay developer platform provides REST endpoints and CLI for workspace table management, audience creation, and triggering table enrichment runs.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_int_001',
    entity_type: 'Integration',
    entity_id: 'int_clay_hubspot',
    field_name: 'target_product_or_service',
    claim_value: 'Native bi-directional integration with HubSpot CRM for reading contacts and writing enriched data back.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch1_clay_corporate',
    evidence_excerpt: 'Direct bi-directional native integration with HubSpot for importing contact lists and updating customer properties.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_int_002',
    entity_type: 'Integration',
    entity_id: 'int_clay_salesforce',
    field_name: 'target_product_or_service',
    claim_value: 'Native Salesforce integration for enterprise account and lead enrichment, available on Pro plan or higher.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch1_clay_pricing',
    evidence_excerpt: 'Salesforce bi-directional integration is unlocked on the Pro plan and Enterprise plan for automatic record enrichment.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_int_003',
    entity_type: 'Integration',
    entity_id: 'int_clay_smartlead',
    field_name: 'target_product_or_service',
    claim_value: 'Native export integration to push enriched leads and dynamic variables directly into Smartlead campaigns.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch1_clay_university',
    evidence_excerpt: 'Push enriched lead tables and custom personalization fields directly to Smartlead email campaigns from within Clay.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_int_004',
    entity_type: 'Integration',
    entity_id: 'int_clay_webhooks',
    field_name: 'integration_type',
    claim_value: 'Bi-directional webhook support to trigger table rows on HTTP requests and dispatch enriched payloads on completion.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch1_clay_developers',
    evidence_excerpt: 'Webhooks enable receiving external JSON payloads into a Clay table and exporting finished row records via outgoing webhooks.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Clay India Suitability Claims
  {
    evidence_id: 'evd_batch1_clay_india_inr_001',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_clay',
    field_name: 'INR_billing_status',
    claim_value: 'unknown',
    claim_type: 'regional_billing',
    source_id: 'src_batch1_clay_pricing',
    evidence_excerpt: 'Clay pricing is listed strictly in USD. Cross-border international card payment accepted via Stripe; no documented domestic INR billing.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_india_gst_002',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_clay',
    field_name: 'GST_invoice_status',
    claim_value: 'unknown',
    claim_type: 'regional_billing',
    source_id: 'src_batch1_clay_pricing',
    evidence_excerpt: 'No mechanism for capturing Indian GSTIN or issuing compliant Indian B2B tax invoices is documented on public pricing pages.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_india_supp_003',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_clay',
    field_name: 'support_region',
    claim_value: 'US-East & Europe (New York headquarters).',
    claim_type: 'support_sla',
    source_id: 'src_batch1_clay_corporate',
    evidence_excerpt: 'Clay is headquartered in New York, NY, with core customer success and support staff operating primarily in US time zones.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_india_hours_004',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_clay',
    field_name: 'support_hours',
    claim_value: 'US business hours (EST).',
    claim_type: 'support_sla',
    source_id: 'src_batch1_clay_corporate',
    evidence_excerpt: 'Support inquiries and community Slack channels are primarily moderated during standard US business hours (EST).',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_india_cov_005',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_clay',
    field_name: 'India_data_coverage',
    claim_value: 'Moderate (Global aggregation with India samples).',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_clay_corporate',
    evidence_excerpt: 'Aggregates 75+ global providers that sample Indian enterprise and technology companies, but lacks direct Indian registrar/MCA filings.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_india_loc_006',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_clay',
    field_name: 'local_availability',
    claim_value: 'Cross-border SaaS (Foreign Entity).',
    claim_type: 'corporate_identity',
    source_id: 'src_batch1_clay_terms',
    evidence_excerpt: 'Clay Software, Inc. is a US Delaware entity with no documented Indian contracting subsidiary.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },

  // --- INSTANTLY ---
  // Vendor Corporate & Legal
  {
    evidence_id: 'evd_batch1_instantly_corp_001',
    entity_type: 'Vendor',
    entity_id: 'ven_instantly',
    field_name: 'vendor_name',
    claim_value: 'Instantly Technologies Inc. is a venture-backed Delaware corporation operating in San Francisco, California.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch1_instantly_terms',
    evidence_excerpt: 'These Terms of Service govern your use of the Instantly platform provided by Instantly Technologies Inc., a Delaware corporation.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Product Fields
  {
    evidence_id: 'evd_batch1_instantly_prod_desc',
    entity_type: 'Product',
    entity_id: 'prod_instantly',
    field_name: 'product_description',
    claim_value: 'Instantly provides sales engagement and cold email outreach with unlimited sender accounts, automated deliverability warmup, and lead search.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_instantly_corporate',
    evidence_excerpt: 'Instantly helps B2B revenue teams scale cold outreach with unlimited email sending accounts, automated warmup pools, and a unified unibox.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_prod_usecases',
    entity_type: 'Product',
    entity_id: 'prod_instantly',
    field_name: 'primary_use_cases',
    claim_value: 'Multi-inbox cold email campaigns, automated deliverability warmup, sales lead management, B2B lead search, and unified reply inbox.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_instantly_corporate',
    evidence_excerpt: 'Scale cold email campaigns with unlimited sender accounts, automate domain warmup, search B2B leads, and handle replies in one unibox.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_prod_segments',
    entity_type: 'Product',
    entity_id: 'prod_instantly',
    field_name: 'target_customer_segments',
    claim_value: 'Early-stage startup sales teams, scaling outbound organizations, and lead generation agencies.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_instantly_corporate',
    evidence_excerpt: 'Tailored for SDRs, founders doing outbound, growth agencies managing multiple client inboxes, and scaleup sales teams.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_prod_deploy',
    entity_type: 'Product',
    entity_id: 'prod_instantly',
    field_name: 'deployment_type',
    claim_value: 'Cloud / SaaS platform with distributed email sending infrastructure.',
    claim_type: 'technical_specification',
    source_id: 'src_batch1_instantly_corporate',
    evidence_excerpt: 'Instantly is a cloud-based sales outreach platform that connects to cloud email providers via OAuth, SMTP, and IMAP.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_prod_api_status',
    entity_type: 'Product',
    entity_id: 'prod_instantly',
    field_name: 'API_status',
    claim_value: 'Documented Public REST API v2.',
    claim_type: 'technical_specification',
    source_id: 'src_batch1_instantly_api',
    evidence_excerpt: 'Developer portal documents REST API v2 endpoints for campaign operations, lead management, and sender account health checks.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_prod_free_status',
    entity_type: 'Product',
    entity_id: 'prod_instantly',
    field_name: 'free_plan_status',
    claim_value: 'Unavailable (no perpetual free sending tier).',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_instantly_pricing',
    evidence_excerpt: 'Instantly requires an active paid subscription for recurring campaign sending; no perpetual free plan is offered.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_prod_trial_status',
    entity_type: 'Product',
    entity_id: 'prod_instantly',
    field_name: 'trial_status',
    claim_value: '14-day free trial available.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_instantly_pricing',
    evidence_excerpt: 'New users receive a 14-day free evaluation trial to connect inboxes, test warmup, and send sample campaigns.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Instantly Pricing Plans Evidence (Unique per plan)
  // Outreach Family
  {
    evidence_id: 'evd_batch1_instantly_prc_growth_mo',
    entity_type: 'Pricing',
    entity_id: 'prc_instantly_growth_monthly',
    field_name: 'listed_price',
    claim_value: '37',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_instantly_pricing',
    evidence_excerpt: 'Growth monthly plan is listed at $37/mo. Includes unlimited email accounts, 1,000 active leads, and 5,000 emails/mo.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_prc_growth_ann',
    entity_type: 'Pricing',
    entity_id: 'prc_instantly_growth_annual',
    field_name: 'listed_price',
    claim_value: '30',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_instantly_pricing',
    evidence_excerpt: 'Growth annual plan is listed at $30/mo (billed annually at $360/yr).',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_prc_hyper_mo',
    entity_type: 'Pricing',
    entity_id: 'prc_instantly_hypergrowth_monthly',
    field_name: 'listed_price',
    claim_value: '97',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_instantly_pricing',
    evidence_excerpt: 'Hypergrowth monthly plan is listed at $97/mo. Includes unlimited accounts, 25,000 active leads, and 100,000 emails/mo.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_prc_hyper_ann',
    entity_type: 'Pricing',
    entity_id: 'prc_instantly_hypergrowth_annual',
    field_name: 'listed_price',
    claim_value: '77.6',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_instantly_pricing',
    evidence_excerpt: 'Hypergrowth annual plan is listed at $77.60/mo (billed annually at $931.20/yr).',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_prc_light_mo',
    entity_type: 'Pricing',
    entity_id: 'prc_instantly_lightspeed_monthly',
    field_name: 'listed_price',
    claim_value: '358',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_instantly_pricing',
    evidence_excerpt: 'Light Speed monthly plan is listed at $358/mo for 100,000 active leads and 500,000 emails/mo.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_prc_light_ann',
    entity_type: 'Pricing',
    entity_id: 'prc_instantly_lightspeed_annual',
    field_name: 'listed_price',
    claim_value: '286',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_instantly_pricing',
    evidence_excerpt: 'Light Speed annual plan is listed at $286/mo (billed annually at $3,432/yr).',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_prc_ent',
    entity_type: 'Pricing',
    entity_id: 'prc_instantly_enterprise',
    field_name: 'pricing_status',
    claim_value: 'Custom / quote-based',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_instantly_pricing',
    evidence_excerpt: 'Enterprise plan features custom quotas and dedicated deliverability manager, available upon contacting sales.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Lead Finder Family
  {
    evidence_id: 'evd_batch1_instantly_prc_leads_gw_mo',
    entity_type: 'Pricing',
    entity_id: 'prc_instantly_leads_growth_monthly',
    field_name: 'listed_price',
    claim_value: '47',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_instantly_pricing',
    evidence_excerpt: 'Lead Finder Growth Leads is listed at $47/month for 1,000 verified search credits.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_prc_leads_gw_ann',
    entity_type: 'Pricing',
    entity_id: 'prc_instantly_leads_growth_annual',
    field_name: 'listed_price',
    claim_value: '37.6',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_instantly_pricing',
    evidence_excerpt: 'Lead Finder Growth Leads annual plan is listed at $37.60/month (billed annually at $451.20/yr).',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_prc_leads_ss_mo',
    entity_type: 'Pricing',
    entity_id: 'prc_instantly_leads_supersonic_monthly',
    field_name: 'listed_price',
    claim_value: '97',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_instantly_pricing',
    evidence_excerpt: 'Lead Finder Supersonic Leads is listed at $97/month for 4,500 verified search credits.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_prc_leads_ss_ann',
    entity_type: 'Pricing',
    entity_id: 'prc_instantly_leads_supersonic_annual',
    field_name: 'listed_price',
    claim_value: '77.6',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_instantly_pricing',
    evidence_excerpt: 'Lead Finder Supersonic Leads annual plan is listed at $77.60/month (billed annually at $931.20/yr).',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_prc_leads_hy_mo',
    entity_type: 'Pricing',
    entity_id: 'prc_instantly_leads_hyper_monthly',
    field_name: 'listed_price',
    claim_value: '197',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_instantly_pricing',
    evidence_excerpt: 'Lead Finder Hyper Leads is listed at $197/month for 10,000 verified search credits.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_prc_leads_hy_ann',
    entity_type: 'Pricing',
    entity_id: 'prc_instantly_leads_hyper_annual',
    field_name: 'listed_price',
    claim_value: '157.6',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_instantly_pricing',
    evidence_excerpt: 'Lead Finder Hyper Leads annual plan is listed at $157.60/month (billed annually at $1,891.20/yr).',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Instantly Integrations
  {
    evidence_id: 'evd_batch1_instantly_api_001',
    entity_type: 'Integration',
    entity_id: 'int_instantly_api',
    field_name: 'integration_type',
    claim_value: 'Instantly REST API v2 provides authenticated programmatic access to manage campaigns, leads, and analytics.',
    claim_type: 'technical_specification',
    source_id: 'src_batch1_instantly_api',
    evidence_excerpt: 'Instantly API v2 documentation outlines REST endpoints for creating and pausing campaigns, adding leads, and querying sender mailbox status.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_int_001',
    entity_type: 'Integration',
    entity_id: 'int_instantly_webhooks',
    field_name: 'integration_type',
    claim_value: 'Outbound webhooks dispatch event notifications for email sent, opened, clicked, replied, and lead status changes.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch1_instantly_api',
    evidence_excerpt: 'Webhooks can be configured to send HTTP POST events when an email is sent, opened, clicked, or when a lead replies to a campaign.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_int_002',
    entity_type: 'Integration',
    entity_id: 'int_instantly_hubspot',
    field_name: 'target_product_or_service',
    claim_value: 'Native CRM integration with HubSpot for automated lead status syncing and activity logging.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch1_instantly_corporate',
    evidence_excerpt: 'HubSpot integration syncs leads automatically between Instantly campaigns and HubSpot CRM deals and contacts.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Instantly India Suitability Claims
  {
    evidence_id: 'evd_batch1_instantly_india_inr_001',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_instantly',
    field_name: 'INR_billing_status',
    claim_value: 'unknown',
    claim_type: 'regional_billing',
    source_id: 'src_batch1_instantly_pricing',
    evidence_excerpt: 'Pricing is listed only in USD. Payments are processed cross-border via international credit card with no published Indian INR checkout option.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_india_gst_002',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_instantly',
    field_name: 'GST_invoice_status',
    claim_value: 'unknown',
    claim_type: 'regional_billing',
    source_id: 'src_batch1_instantly_pricing',
    evidence_excerpt: 'No provision for recording Indian buyer GSTIN or receiving compliant Indian GST invoices is documented on public pricing pages.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_india_supp_003',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_instantly',
    field_name: 'support_region',
    claim_value: 'Global distributed support team.',
    claim_type: 'support_sla',
    source_id: 'src_batch1_instantly_corporate',
    evidence_excerpt: 'Customer success and support representatives operate in a distributed global team covering European and North American time zones.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_india_hours_004',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_instantly',
    field_name: 'support_hours',
    claim_value: '24x7 email ticket and in-app chat support.',
    claim_type: 'support_sla',
    source_id: 'src_batch1_instantly_corporate',
    evidence_excerpt: 'Support is accessible 24/7 via in-app messenger chat and email ticketing queue.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_india_cov_005',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_instantly',
    field_name: 'India_data_coverage',
    claim_value: 'Not applicable (sales outreach engine).',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_instantly_corporate',
    evidence_excerpt: 'Core product is an outbound engagement engine; Lead Finder database has global coverage without explicit local Indian registry verification.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_india_loc_006',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_instantly',
    field_name: 'local_availability',
    claim_value: 'Cross-border SaaS (Foreign Entity).',
    claim_type: 'corporate_identity',
    source_id: 'src_batch1_instantly_terms',
    evidence_excerpt: 'Instantly Technologies Inc. is a US corporation contracting cross-border with international customers.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },

  // --- PABBLY CONNECT ---
  // Vendor Corporate & Legal
  {
    evidence_id: 'evd_batch1_pabbly_corp_001',
    entity_type: 'Vendor',
    entity_id: 'ven_magnet_brains',
    field_name: 'vendor_name',
    claim_value: 'Magnet Brains Software Technology Pvt. Ltd. is an Indian software company based in Bhopal, Madhya Pradesh.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch1_pabbly_terms',
    evidence_excerpt: 'Pabbly Connect is owned and operated by Magnet Brains Software Technology Pvt. Ltd., registered in Bhopal, Madhya Pradesh, India.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_legal_002',
    entity_type: 'Vendor',
    entity_id: 'ven_magnet_brains',
    field_name: 'associated_legal_entities',
    claim_value: 'MagnetBrains LLC is identified in terms as a co-operating US entity alongside the Indian operating company.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch1_pabbly_terms',
    evidence_excerpt: 'Terms and Conditions state services may be contracted and billed via MagnetBrains LLC (US) or Magnet Brains Software Technology Pvt. Ltd. (India).',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Product Fields
  {
    evidence_id: 'evd_batch1_pabbly_prod_desc',
    entity_type: 'Product',
    entity_id: 'prod_pabbly_connect',
    field_name: 'product_description',
    claim_value: 'Pabbly Connect provides cloud workflow automation and app integration with zero task charges for internal filters, routers, and formatters.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_pabbly_product',
    evidence_excerpt: 'Pabbly Connect automates workflows across 1,500+ apps. Free internal tasks ensure filters, routers, and formatters consume zero task credits.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_prod_usecases',
    entity_type: 'Product',
    entity_id: 'prod_pabbly_connect',
    field_name: 'primary_use_cases',
    claim_value: 'Multi-step app automation, webhook ingestion and routing, CRM lead synchronization, automated billing triggers, and e-commerce processing.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_pabbly_product',
    evidence_excerpt: 'Connect forms, CRMs, payment gateways, and spreadsheets into automated multi-step event triggers without manual code.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_prod_segments',
    entity_type: 'Product',
    entity_id: 'prod_pabbly_connect',
    field_name: 'target_customer_segments',
    claim_value: 'Early-stage startups, growth companies, agencies, and automation consultants seeking cost-effective Zapier alternatives.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_pabbly_product',
    evidence_excerpt: 'Popular among digital marketing agencies, e-commerce stores, bootstrapped startups, and automation freelancers.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_prod_deploy',
    entity_type: 'Product',
    entity_id: 'prod_pabbly_connect',
    field_name: 'deployment_type',
    claim_value: 'Cloud / SaaS iPaaS platform.',
    claim_type: 'technical_specification',
    source_id: 'src_batch1_pabbly_product',
    evidence_excerpt: 'Pabbly Connect is hosted in the cloud, managing webhook listeners and execution workers on automated cloud infrastructure.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_prod_api_status',
    entity_type: 'Product',
    entity_id: 'prod_pabbly_connect',
    field_name: 'API_status',
    claim_value: 'No API / Undocumented (platform provides webhook endpoints, not a public REST API for workflow management).',
    claim_type: 'technical_specification',
    source_id: 'src_batch1_pabbly_docs',
    evidence_excerpt: 'Developer documentation covers webhook trigger formats and custom app connectors, but does not provide an external platform management API.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_prod_free_status',
    entity_type: 'Product',
    entity_id: 'prod_pabbly_connect',
    field_name: 'free_plan_status',
    claim_value: 'Perpetual free tier offering 100 tasks/month.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_pabbly_pricing',
    evidence_excerpt: 'Free plan: $0 per month with 100 tasks renewed monthly, unlimited workflows, and free internal tasks.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_prod_trial_status',
    entity_type: 'Product',
    entity_id: 'prod_pabbly_connect',
    field_name: 'trial_status',
    claim_value: 'Free trial available via free plan signup.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_pabbly_pricing',
    evidence_excerpt: 'Sign up for free without a credit card to immediately build workflows and test integrations with 100 free tasks.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Pabbly Pricing Plans Evidence (Unique per plan)
  {
    evidence_id: 'evd_batch1_pabbly_prc_free',
    entity_type: 'Pricing',
    entity_id: 'prc_pabbly_free',
    field_name: 'listed_price',
    claim_value: '0',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_pabbly_pricing',
    evidence_excerpt: 'Free plan: $0 per month with 100 tasks/month, unlimited workflows, and free internal tasks.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_prc_std_mo',
    entity_type: 'Pricing',
    entity_id: 'prc_pabbly_standard_monthly',
    field_name: 'listed_price',
    claim_value: '19',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_pabbly_pricing',
    evidence_excerpt: 'Standard monthly plan is listed at $19/mo for 12,000 tasks/month and unlimited workflows.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_prc_std_ann',
    entity_type: 'Pricing',
    entity_id: 'prc_pabbly_standard_annual',
    field_name: 'listed_price',
    claim_value: '16',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_pabbly_pricing',
    evidence_excerpt: 'Standard annual plan is listed at $16/mo (billed annually at $192/yr) for 12,000 tasks/month.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_prc_pro_mo',
    entity_type: 'Pricing',
    entity_id: 'prc_pabbly_pro_monthly',
    field_name: 'listed_price',
    claim_value: '39',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_pabbly_pricing',
    evidence_excerpt: 'Pro monthly plan is listed at $39/mo for 24,000 tasks/month and multi-step workflows.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_prc_pro_ann',
    entity_type: 'Pricing',
    entity_id: 'prc_pabbly_pro_annual',
    field_name: 'listed_price',
    claim_value: '33',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_pabbly_pricing',
    evidence_excerpt: 'Pro annual plan is listed at $33/mo (billed annually at $396/yr) for 24,000 tasks/month.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_prc_ult_mo',
    entity_type: 'Pricing',
    entity_id: 'prc_pabbly_ultimate_monthly',
    field_name: 'listed_price',
    claim_value: '79',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_pabbly_pricing',
    evidence_excerpt: 'Ultimate monthly plan is listed at $79/mo for 50,000 tasks/month, auto-retry, and folder management.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_prc_ult_ann',
    entity_type: 'Pricing',
    entity_id: 'prc_pabbly_ultimate_annual',
    field_name: 'listed_price',
    claim_value: '66',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_pabbly_pricing',
    evidence_excerpt: 'Ultimate annual plan is listed at $66/mo (billed annually at $792/yr) for 50,000 tasks/month.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Pabbly Integrations
  {
    evidence_id: 'evd_batch1_pabbly_int_001',
    entity_type: 'Integration',
    entity_id: 'int_pabbly_webhooks',
    field_name: 'integration_type',
    claim_value: 'Universal inbound and outbound webhook support allows connecting any HTTP-enabled web application.',
    claim_type: 'technical_specification',
    source_id: 'src_batch1_pabbly_docs',
    evidence_excerpt: 'Custom Webhook triggers capture real-time HTTP POST data from external systems; custom webhook actions send formatted requests to external APIs.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_int_002',
    entity_type: 'Integration',
    entity_id: 'int_pabbly_googlesheets',
    field_name: 'target_product_or_service',
    claim_value: 'Native bi-directional connector for Google Sheets row creation, lookup, and updates.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch1_pabbly_docs',
    evidence_excerpt: 'Google Sheets integration triggers on new or updated rows and supports adding, searching, and updating spreadsheet rows.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_int_003',
    entity_type: 'Integration',
    entity_id: 'int_pabbly_razorpay',
    field_name: 'target_product_or_service',
    claim_value: 'Native inbound trigger for Razorpay payment capture and subscription events.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch1_pabbly_docs',
    evidence_excerpt: 'Razorpay integration triggers workflows when a payment is captured, authorized, or failed in an Indian merchant account.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Pabbly India Suitability Claims
  {
    evidence_id: 'evd_batch1_pabbly_india_inr_001',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_pabbly_connect',
    field_name: 'INR_billing_status',
    claim_value: 'confirmed',
    claim_type: 'regional_billing',
    source_id: 'src_batch1_pabbly_pricing',
    evidence_excerpt: 'Direct INR domestic payment options via UPI, net banking, and Indian debit/credit cards are available for Indian buyers.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_india_gst_002',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_pabbly_connect',
    field_name: 'GST_invoice_status',
    claim_value: 'confirmed',
    claim_type: 'regional_billing',
    source_id: 'src_batch1_pabbly_terms',
    evidence_excerpt: 'Magnet Brains Software Technology Pvt. Ltd. provides GST tax invoices carrying the customer GSTIN upon checkout.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_india_supp_003',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_pabbly_connect',
    field_name: 'support_region',
    claim_value: 'India / APAC (headquarters in Bhopal, Madhya Pradesh).',
    claim_type: 'support_sla',
    source_id: 'src_batch1_pabbly_corporate',
    evidence_excerpt: 'Core customer support team and engineering staff are based at corporate offices in Bhopal, Madhya Pradesh, India.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_india_hours_004',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_pabbly_connect',
    field_name: 'support_hours',
    claim_value: '24x5 IST business hours.',
    claim_type: 'support_sla',
    source_id: 'src_batch1_pabbly_corporate',
    evidence_excerpt: 'Support forum and ticketing response queues operate during standard Indian business hours (IST).',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_india_cov_005',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_pabbly_connect',
    field_name: 'India_data_coverage',
    claim_value: 'Not applicable (integration iPaaS).',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_pabbly_product',
    evidence_excerpt: 'Pabbly Connect is an event routing platform that does not maintain or license contact database records.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_india_loc_006',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_pabbly_connect',
    field_name: 'local_availability',
    claim_value: 'Direct Indian Legal Entity (Magnet Brains Software Technology Pvt. Ltd.).',
    claim_type: 'corporate_identity',
    source_id: 'src_batch1_pabbly_terms',
    evidence_excerpt: 'Magnet Brains Software Technology Pvt. Ltd. is an incorporated Indian entity executing contracts with Indian customers.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },

  // --- MIXPANEL ---
  // Vendor Corporate & Legal
  {
    evidence_id: 'evd_batch1_mixpanel_corp_001',
    entity_type: 'Vendor',
    entity_id: 'ven_mixpanel',
    field_name: 'vendor_name',
    claim_value: 'Mixpanel, Inc. is a venture-backed Delaware corporation headquartered in San Francisco, California.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch1_mixpanel_terms',
    evidence_excerpt: 'These Terms of Use govern your access to Mixpanel, provided by Mixpanel, Inc., a Delaware corporation with headquarters in San Francisco, CA.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Product Fields
  {
    evidence_id: 'evd_batch1_mixpanel_prod_desc',
    entity_type: 'Product',
    entity_id: 'prod_mixpanel',
    field_name: 'product_description',
    claim_value: 'Mixpanel provides self-serve product analytics, event tracking, funnel conversion analysis, and cohort retention reporting.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_mixpanel_corporate',
    evidence_excerpt: 'Mixpanel helps product teams understand user behaviour with interactive funnel analysis, cohort retention, and event-based tracking.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_prod_usecases',
    entity_type: 'Product',
    entity_id: 'prod_mixpanel',
    field_name: 'primary_use_cases',
    claim_value: 'User journey funnels, cohort retention, feature adoption, session replay analysis, and A/B test impact tracking.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_mixpanel_corporate',
    evidence_excerpt: 'Analyze user funnels, measure product release adoption, track long-term retention cohorts, and inspect qualitative session replays.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_prod_segments',
    entity_type: 'Product',
    entity_id: 'prod_mixpanel',
    field_name: 'target_customer_segments',
    claim_value: 'Early-stage startups, growth scaleups, mid-market product teams, and enterprise digital organizations.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_mixpanel_corporate',
    evidence_excerpt: 'Used by tech startups from launch to enterprise digital teams analyzing millions of monthly events.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_prod_deploy',
    entity_type: 'Product',
    entity_id: 'prod_mixpanel',
    field_name: 'deployment_type',
    claim_value: 'Cloud / SaaS analytical platform with global ingestion endpoints.',
    claim_type: 'technical_specification',
    source_id: 'src_batch1_mixpanel_corporate',
    evidence_excerpt: 'Mixpanel is hosted in scalable cloud environments with dedicated US and EU data residency storage options.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_prod_api_status',
    entity_type: 'Product',
    entity_id: 'prod_mixpanel',
    field_name: 'API_status',
    claim_value: 'Documented Public API covering Ingestion, JQL Query, and Raw Data Export.',
    claim_type: 'technical_specification',
    source_id: 'src_batch1_mixpanel_docs',
    evidence_excerpt: 'Developer documentation provides REST APIs for high-volume event ingestion, raw event exports, and analytical queries.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_prod_free_status',
    entity_type: 'Product',
    entity_id: 'prod_mixpanel',
    field_name: 'free_plan_status',
    claim_value: 'Available (perpetual free plan for up to 1,000,000 monthly events or 1k MTUs).',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_mixpanel_pricing',
    evidence_excerpt: 'Free plan: $0 per month with up to 1,000,000 events/month, unlimited data history, and core reports.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_prod_trial_status',
    entity_type: 'Product',
    entity_id: 'prod_mixpanel',
    field_name: 'trial_status',
    claim_value: 'Free trial of Growth features available upon evaluation request.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_mixpanel_pricing',
    evidence_excerpt: 'Evaluate Growth features with trial access for higher event volumes and custom alerts.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Mixpanel Pricing Plans Evidence (Unique per plan)
  {
    evidence_id: 'evd_batch1_mixpanel_prc_free',
    entity_type: 'Pricing',
    entity_id: 'prc_mixpanel_free',
    field_name: 'listed_price',
    claim_value: '0',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_mixpanel_pricing',
    evidence_excerpt: 'Free plan: $0 per month with up to 1,000,000 monthly events (or 1,000 monthly tracked users) and unlimited data history.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_prc_growth_10k_mo',
    entity_type: 'Pricing',
    entity_id: 'prc_mixpanel_growth_10k_monthly',
    field_name: 'listed_price',
    claim_value: '28',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_mixpanel_pricing',
    evidence_excerpt: 'Growth tier baseline slider: Starts at $28/mo billed monthly for 10,000 monthly events.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_prc_growth_10k_ann',
    entity_type: 'Pricing',
    entity_id: 'prc_mixpanel_growth_10k_annual',
    field_name: 'listed_price',
    claim_value: '20',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_mixpanel_pricing',
    evidence_excerpt: 'Growth tier baseline slider: Starts at $20/mo (billed annually at $240/yr) for 10,000 monthly events.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_prc_growth_100k_mo',
    entity_type: 'Pricing',
    entity_id: 'prc_mixpanel_growth_100k_monthly',
    field_name: 'listed_price',
    claim_value: '42',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_mixpanel_pricing',
    evidence_excerpt: 'Growth slider example: 100,000 monthly events is listed at $42/mo billed monthly.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_prc_growth_100k_ann',
    entity_type: 'Pricing',
    entity_id: 'prc_mixpanel_growth_100k_annual',
    field_name: 'listed_price',
    claim_value: '30',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_mixpanel_pricing',
    evidence_excerpt: 'Growth slider example: 100,000 monthly events is listed at $30/mo (billed annually at $360/yr).',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_prc_growth_1m_mo',
    entity_type: 'Pricing',
    entity_id: 'prc_mixpanel_growth_1m_monthly',
    field_name: 'listed_price',
    claim_value: '125',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_mixpanel_pricing',
    evidence_excerpt: 'Growth slider example: 1,000,000 monthly events is listed at $125/mo billed monthly.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_prc_growth_1m_ann',
    entity_type: 'Pricing',
    entity_id: 'prc_mixpanel_growth_1m_annual',
    field_name: 'listed_price',
    claim_value: '88',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_mixpanel_pricing',
    evidence_excerpt: 'Growth slider example: 1,000,000 monthly events is listed at $88/mo (billed annually at $1,056/yr).',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_prc_ent',
    entity_type: 'Pricing',
    entity_id: 'prc_mixpanel_enterprise',
    field_name: 'pricing_status',
    claim_value: 'Custom / quote-based',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_mixpanel_pricing',
    evidence_excerpt: 'Enterprise plan features custom volume pricing, advanced data governance, automated data pipelines, and SSO/SAML.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Mixpanel Integrations
  {
    evidence_id: 'evd_batch1_mixpanel_api_001',
    entity_type: 'Integration',
    entity_id: 'int_mixpanel_ingestion_api',
    field_name: 'integration_type',
    claim_value: 'Mixpanel Ingestion API provides high-throughput HTTP POST event tracking.',
    claim_type: 'technical_specification',
    source_id: 'src_batch1_mixpanel_docs',
    evidence_excerpt: 'Mixpanel Ingestion API accepts batch event payloads via HTTP POST with project token authentication.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_api_002',
    entity_type: 'Integration',
    entity_id: 'int_mixpanel_export_api',
    field_name: 'integration_type',
    claim_value: 'Raw Data Export API allows programmatic export of raw tracked event streams via service account authentication.',
    claim_type: 'technical_specification',
    source_id: 'src_batch1_mixpanel_docs',
    evidence_excerpt: 'Mixpanel Data Export API enables programmatic retrieval of raw event records using service account credentials.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_int_001',
    entity_type: 'Integration',
    entity_id: 'int_mixpanel_snowflake',
    field_name: 'target_product_or_service',
    claim_value: 'Native Warehouse Connector for bi-directional synchronization with Snowflake cloud data warehouse.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch1_mixpanel_docs',
    evidence_excerpt: 'Warehouse Connectors enable syncing event data directly between Mixpanel and Snowflake without building custom ETL pipelines.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_int_002',
    entity_type: 'Integration',
    entity_id: 'int_mixpanel_slack',
    field_name: 'target_product_or_service',
    claim_value: 'Native Slack integration for anomaly alerts, weekly metric digests, and dashboard sharing.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch1_mixpanel_pricing',
    evidence_excerpt: 'Slack integration pushes automated anomaly alerts and metric reports into designated Slack channels.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Mixpanel India Suitability Claims
  {
    evidence_id: 'evd_batch1_mixpanel_india_inr_001',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_mixpanel',
    field_name: 'INR_billing_status',
    claim_value: 'unknown',
    claim_type: 'regional_billing',
    source_id: 'src_batch1_mixpanel_pricing',
    evidence_excerpt: 'Pricing is listed strictly in USD. Cross-border international card and wire payments are accepted; no published domestic INR pricing.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_india_gst_002',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_mixpanel',
    field_name: 'GST_invoice_status',
    claim_value: 'unknown',
    claim_type: 'regional_billing',
    source_id: 'src_batch1_mixpanel_pricing',
    evidence_excerpt: 'No self-serve Indian GSTIN invoice capture or B2B tax invoice mechanism is published on public pricing pages.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_india_supp_003',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_mixpanel',
    field_name: 'support_region',
    claim_value: 'Global coverage across US, Europe, and APAC (Singapore office).',
    claim_type: 'support_sla',
    source_id: 'src_batch1_mixpanel_corporate',
    evidence_excerpt: 'Mixpanel operates global support hubs in San Francisco, New York, London, and Singapore to handle regional inquiries.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_india_hours_004',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_mixpanel',
    field_name: 'support_hours',
    claim_value: '24x5 IST business hours.',
    claim_type: 'support_sla',
    source_id: 'src_batch1_mixpanel_corporate',
    evidence_excerpt: 'Customer support operates continuously across worldwide regional business hours from Sunday evening through Friday.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_india_cov_005',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_mixpanel',
    field_name: 'India_data_coverage',
    claim_value: 'Not applicable (first-party product analytics platform).',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_mixpanel_corporate',
    evidence_excerpt: 'Captures first-party behavioral telemetry instrumented directly by application developers.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_india_loc_006',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_mixpanel',
    field_name: 'local_availability',
    claim_value: 'Cross-border SaaS (Foreign Entity).',
    claim_type: 'corporate_identity',
    source_id: 'src_batch1_mixpanel_terms',
    evidence_excerpt: 'Mixpanel, Inc. is a US Delaware entity contracting directly with international customers.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  }
];

// Write files
fs.writeFileSync(path.join(targetDir, 'vendors.json'), JSON.stringify(vendors, null, 2) + '\n');
fs.writeFileSync(path.join(targetDir, 'products.json'), JSON.stringify(products, null, 2) + '\n');
fs.writeFileSync(path.join(targetDir, 'pricing_plans.json'), JSON.stringify(pricing_plans, null, 2) + '\n');
fs.writeFileSync(path.join(targetDir, 'integrations.json'), JSON.stringify(integrations, null, 2) + '\n');
fs.writeFileSync(path.join(targetDir, 'india_suitability.json'), JSON.stringify(india_suitability, null, 2) + '\n');
fs.writeFileSync(path.join(targetDir, 'evidence_sources.json'), JSON.stringify(evidence_sources, null, 2) + '\n');
fs.writeFileSync(path.join(targetDir, 'fact_evidence.json'), JSON.stringify(fact_evidence, null, 2) + '\n');

console.log('Successfully generated canonical JSON dataset in:', targetDir);
console.log({
  vendors: vendors.length,
  products: products.length,
  pricing_plans: pricing_plans.length,
  integrations: integrations.length,
  india_suitability: india_suitability.length,
  evidence_sources: evidence_sources.length,
  fact_evidence: fact_evidence.length
});
