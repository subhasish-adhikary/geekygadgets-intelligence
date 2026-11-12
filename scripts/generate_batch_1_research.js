/* eslint-disable @typescript-eslint/no-require-imports */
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
    source_reference: 'evd_batch1_freshworks_corp_001'
  },
  {
    vendor_id: 'ven_clay',
    vendor_name: 'Clay Software, Inc.',
    official_website: 'https://www.clay.com',
    headquarters_country: 'US',
    company_type: 'Private / VC-backed',
    vendor_status: 'Active',
    source_reference: 'evd_batch1_clay_corp_001'
  },
  {
    vendor_id: 'ven_instantly',
    vendor_name: 'Instantly Technologies Inc.',
    official_website: 'https://instantly.ai',
    headquarters_country: 'US',
    company_type: 'Private / VC-backed',
    vendor_status: 'Active',
    source_reference: 'evd_batch1_instantly_corp_001'
  },
  {
    vendor_id: 'ven_magnet_brains',
    vendor_name: 'Magnet Brains Software Technology Pvt. Ltd.',
    official_website: 'https://www.pabbly.com',
    headquarters_country: 'IN',
    company_type: 'Bootstrapped',
    vendor_status: 'Active',
    source_reference: 'evd_batch1_pabbly_corp_001'
  },
  {
    vendor_id: 'ven_mixpanel',
    vendor_name: 'Mixpanel, Inc.',
    official_website: 'https://mixpanel.com',
    headquarters_country: 'US',
    company_type: 'Private / VC-backed',
    vendor_status: 'Active',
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
  // Freshsales
  {
    pricing_id: 'prc_freshsales_free',
    product_id: 'prod_freshsales',
    plan_name: 'Free',
    listed_price: 0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: 1,
    usage_limits: 'Up to 3 users; basic contact and deal management, built-in chat, email, phone',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.freshworks.com/crm/sales/pricing/',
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
    minimum_seats: 1,
    usage_limits: 'Visual sales pipeline, 2,000 bot sessions/mo, AI-powered contact scoring',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.freshworks.com/crm/sales/pricing/',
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
    minimum_seats: 1,
    usage_limits: 'Visual sales pipeline, 2,000 bot sessions/mo, AI-powered contact scoring (billed annually at $108/user/yr)',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.freshworks.com/crm/sales/pricing/',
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
    minimum_seats: 1,
    usage_limits: 'Multiple sales pipelines, sales sequences, time-based workflow automations, Freddy AI deal insights',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.freshworks.com/crm/sales/pricing/',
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
    minimum_seats: 1,
    usage_limits: 'Multiple sales pipelines, sales sequences, time-based workflow automations, Freddy AI deal insights (billed annually at $468/user/yr)',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.freshworks.com/crm/sales/pricing/',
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
    minimum_seats: 1,
    usage_limits: 'Custom modules, AI-based forecasting, audit logs, dedicated account manager',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.freshworks.com/crm/sales/pricing/',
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
    minimum_seats: 1,
    usage_limits: 'Custom modules, AI-based forecasting, audit logs, dedicated account manager (billed annually at $708/user/yr)',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.freshworks.com/crm/sales/pricing/',
    verification_date: '2026-11-12'
  },

  // Clay
  {
    pricing_id: 'prc_clay_free',
    product_id: 'prod_clay',
    plan_name: 'Free',
    listed_price: 0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: 1,
    usage_limits: '100 credits/mo, unlimited seats, access to 75+ enrichment integrations, Claygent AI research',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.clay.com/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_clay_starter_monthly',
    product_id: 'prod_clay',
    plan_name: 'Starter (Monthly)',
    listed_price: 149,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: 1,
    usage_limits: '2,000 credits/mo, unlimited seats, standard integrations, email support',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.clay.com/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_clay_starter_annual',
    product_id: 'prod_clay',
    plan_name: 'Starter (Annual)',
    listed_price: 134,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: 1,
    usage_limits: '2,000 credits/mo (billed annually at $1,608/yr), unlimited seats',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.clay.com/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_clay_explorer_monthly',
    product_id: 'prod_clay',
    plan_name: 'Explorer (Monthly)',
    listed_price: 349,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: 1,
    usage_limits: '10,000 credits/mo, unlimited seats, webhook integrations, Claygent AI web scraper',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.clay.com/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_clay_explorer_annual',
    product_id: 'prod_clay',
    plan_name: 'Explorer (Annual)',
    listed_price: 314,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: 1,
    usage_limits: '10,000 credits/mo (billed annually at $3,768/yr), unlimited seats',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.clay.com/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_clay_pro_monthly',
    product_id: 'prod_clay',
    plan_name: 'Pro (Monthly)',
    listed_price: 800,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: 1,
    usage_limits: '25,000 credits/mo, unlimited seats, Salesforce and HubSpot bi-directional sync, priority chat support',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.clay.com/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_clay_pro_annual',
    product_id: 'prod_clay',
    plan_name: 'Pro (Annual)',
    listed_price: 720,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: 1,
    usage_limits: '25,000 credits/mo (billed annually at $8,640/yr), unlimited seats',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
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
    usage_limits: 'Custom credit bundles (50,000+ credits/mo), SOC 2 Type II compliance report, SSO/SAML, dedicated customer success',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Custom / quote-based',
    pricing_source: 'https://www.clay.com/pricing',
    verification_date: '2026-11-12'
  },

  // Instantly
  {
    pricing_id: 'prc_instantly_growth_monthly',
    product_id: 'prod_instantly',
    plan_name: 'Sending & Warmup Growth (Monthly)',
    listed_price: 37,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: 1,
    usage_limits: 'Unlimited email accounts, 1,000 active leads, 5,000 emails/mo, automated email warmup, core analytics',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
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
    minimum_seats: 1,
    usage_limits: 'Unlimited email accounts, 1,000 active leads, 5,000 emails/mo, automated email warmup (billed annually at $360/yr)',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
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
    minimum_seats: 1,
    usage_limits: 'Unlimited email accounts, 25,000 active leads, 100,000 emails/mo, premium support, advanced analytics',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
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
    minimum_seats: 1,
    usage_limits: 'Unlimited email accounts, 25,000 active leads, 100,000 emails/mo, premium support (billed annually at $931.20/yr)',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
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
    minimum_seats: 1,
    usage_limits: 'Unlimited email accounts, 100,000 active leads, 500,000 emails/mo',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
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
    minimum_seats: 1,
    usage_limits: 'Unlimited email accounts, 100,000 active leads, 500,000 emails/mo (billed annually at $3,432/yr)',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://instantly.ai/pricing',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_instantly_enterprise',
    product_id: 'prod_instantly',
    plan_name: 'Enterprise',
    listed_price: null,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Custom',
    minimum_seats: null,
    usage_limits: 'Custom lead and email volumes, custom deliverability onboarding, dedicated account manager',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Custom / quote-based',
    pricing_source: 'https://instantly.ai/pricing',
    verification_date: '2026-11-12'
  },

  // Pabbly Connect
  {
    pricing_id: 'prc_pabbly_free',
    product_id: 'prod_pabbly_connect',
    plan_name: 'Free',
    listed_price: 0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: 1,
    usage_limits: '100 tasks/month, unlimited workflows, free internal tasks (filter, router, formatter)',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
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
    minimum_seats: 1,
    usage_limits: '12,000 tasks/month, unlimited workflows, free internal tasks',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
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
    minimum_seats: 1,
    usage_limits: '12,000 tasks/month (billed annually at $192/yr), unlimited workflows, free internal tasks',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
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
    minimum_seats: 1,
    usage_limits: '24,000 tasks/month, unlimited workflows, multi-step calls, free internal tasks',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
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
    minimum_seats: 1,
    usage_limits: '24,000 tasks/month (billed annually at $396/yr), unlimited workflows, free internal tasks',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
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
    minimum_seats: 1,
    usage_limits: '50,000 tasks/month, unlimited workflows, auto-retry, email notification, folder management',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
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
    minimum_seats: 1,
    usage_limits: '50,000 tasks/month (billed annually at $792/yr), unlimited workflows, auto-retry, folder management',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.pabbly.com/connect/pricing/',
    verification_date: '2026-11-12'
  },

  // Mixpanel
  {
    pricing_id: 'prc_mixpanel_free',
    product_id: 'prod_mixpanel',
    plan_name: 'Free',
    listed_price: 0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: 1,
    usage_limits: 'Up to 20 million monthly events (or 1,000 monthly tracked users), core analytics reports, unlimited data history',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://mixpanel.com/pricing/',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_mixpanel_growth_monthly',
    product_id: 'prod_mixpanel',
    plan_name: 'Growth (Monthly)',
    listed_price: 28,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: 1,
    usage_limits: 'Starts at $28/mo for 10,000 monthly events/MTUs (scales with volume slider); custom alerts, unlimited saved reports',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://mixpanel.com/pricing/',
    verification_date: '2026-11-12'
  },
  {
    pricing_id: 'prc_mixpanel_growth_annual',
    product_id: 'prod_mixpanel',
    plan_name: 'Growth (Annual)',
    listed_price: 20,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: 1,
    usage_limits: 'Starts at $20/mo (billed annually at $240/yr) for 10,000 monthly events/MTUs; up to 30% savings vs monthly',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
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
    usage_limits: 'Custom volume packaging (typically starting at $10k/yr); advanced data governance, automated data pipelines, SSO/SAML, custom SLA',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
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

// 5. India Suitability
const india_suitability = [
  {
    product_id: 'prod_freshsales',
    INR_billing_status: 'confirmed',
    GST_invoice_status: 'confirmed',
    support_region: 'India / APAC',
    support_hours: '24x5 IST business hours',
    India_data_coverage: 'Not applicable',
    local_availability: 'Direct Indian Legal Entity',
    evidence_reference: 'evd_batch1_freshsales_india_001'
  },
  {
    product_id: 'prod_clay',
    INR_billing_status: 'unknown',
    GST_invoice_status: 'unknown',
    support_region: 'US-East & Europe',
    support_hours: 'US business hours (EST)',
    India_data_coverage: 'Moderate (Global aggregation with India samples)',
    local_availability: 'Cross-border SaaS (Foreign Entity)',
    evidence_reference: 'evd_batch1_clay_india_001'
  },
  {
    product_id: 'prod_instantly',
    INR_billing_status: 'unknown',
    GST_invoice_status: 'unknown',
    support_region: 'Global',
    support_hours: '24x7 email ticket',
    India_data_coverage: 'Not applicable',
    local_availability: 'Cross-border SaaS (Foreign Entity)',
    evidence_reference: 'evd_batch1_instantly_india_001'
  },
  {
    product_id: 'prod_pabbly_connect',
    INR_billing_status: 'confirmed',
    GST_invoice_status: 'confirmed',
    support_region: 'India / APAC',
    support_hours: '24x5 IST business hours',
    India_data_coverage: 'Not applicable',
    local_availability: 'Direct Indian Legal Entity',
    evidence_reference: 'evd_batch1_pabbly_india_001'
  },
  {
    product_id: 'prod_mixpanel',
    INR_billing_status: 'unknown',
    GST_invoice_status: 'unknown',
    support_region: 'Global',
    support_hours: '24x5 IST business hours',
    India_data_coverage: 'Not applicable',
    local_availability: 'Cross-border SaaS (Foreign Entity)',
    evidence_reference: 'evd_batch1_mixpanel_india_001'
  }
];

// 6. Evidence Sources
const evidence_sources = [
  // Freshsales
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
    exact_source_url: 'https://www.freshworks.com/crm/sales/pricing/',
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

  // Clay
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

// 7. Fact Evidence
const fact_evidence = [
  // Freshsales - Corporate
  {
    evidence_id: 'evd_batch1_freshworks_corp_001',
    entity_type: 'Vendor',
    entity_id: 'ven_freshworks',
    field_name: 'vendor_name',
    claim_value: 'Freshworks Inc. is a publicly traded SaaS corporation headquartered in San Mateo, California with registered Indian operations in Chennai.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch1_freshworks_terms',
    evidence_excerpt: 'Section 1 identifies Freshworks Inc., a Delaware corporation with principal offices in San Mateo, California, and operating entities including Freshworks Technologies India Pvt. Ltd.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Freshsales - Product
  {
    evidence_id: 'evd_batch1_freshsales_prod_001',
    entity_type: 'Product',
    entity_id: 'prod_freshsales',
    field_name: 'product_description',
    claim_value: 'Freshsales provides cloud CRM, visual pipeline management, AI deal insights via Freddy AI, and omnichannel communication tools.',
    claim_type: 'capability_statement',
    source_id: 'src_batch1_freshsales_product',
    evidence_excerpt: 'Freshsales CRM enables revenue teams to manage contacts, track visual deal pipelines, automate sales workflows, and leverage AI-powered predictive deal scoring.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Freshsales - Pricing
  {
    evidence_id: 'evd_batch1_freshsales_prc_free',
    entity_type: 'Pricing',
    entity_id: 'prc_freshsales_free',
    field_name: 'listed_price',
    claim_value: '0',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_freshsales_pricing',
    evidence_excerpt: 'Free plan: $0 up to 3 users with built-in chat, email, phone, and contact management.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_prc_growth',
    entity_type: 'Pricing',
    entity_id: 'prc_freshsales_growth_monthly',
    field_name: 'listed_price',
    claim_value: '11',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_freshsales_pricing',
    evidence_excerpt: 'Growth plan: $11/user/month billed monthly, or $9/user/month billed annually. Includes visual sales pipeline and Freddy AI contact scoring.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_prc_pro',
    entity_type: 'Pricing',
    entity_id: 'prc_freshsales_pro_monthly',
    field_name: 'listed_price',
    claim_value: '47',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_freshsales_pricing',
    evidence_excerpt: 'Pro plan: $47/user/month billed monthly, or $39/user/month billed annually. Adds multiple pipelines, sales sequences, and time-based workflows.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_freshsales_prc_ent',
    entity_type: 'Pricing',
    entity_id: 'prc_freshsales_enterprise_monthly',
    field_name: 'listed_price',
    claim_value: '71',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_freshsales_pricing',
    evidence_excerpt: 'Enterprise plan: $71/user/month billed monthly, or $59/user/month billed annually. Adds custom modules, AI forecasting, and dedicated account manager.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Freshsales - API & Integrations
  {
    evidence_id: 'evd_batch1_freshsales_api_001',
    entity_type: 'Integration',
    entity_id: 'int_freshsales_api',
    field_name: 'integration_type',
    claim_value: 'Freshsales provides a documented REST API with API token authentication for managing CRM contacts, accounts, deals, and activities.',
    claim_type: 'technical_specification',
    source_id: 'src_batch1_freshsales_api',
    evidence_excerpt: 'Freshsales REST API documentation provides endpoints for CRM records with authentication via Authorization header token.',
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
  // Freshsales - India Suitability
  {
    evidence_id: 'evd_batch1_freshsales_india_001',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_freshsales',
    field_name: 'INR_billing_status',
    claim_value: 'confirmed',
    claim_type: 'regional_billing',
    source_id: 'src_batch1_freshworks_terms',
    evidence_excerpt: 'Freshworks Technologies India Pvt. Ltd. processes domestic payments in Indian Rupees (INR) and issues GST-compliant tax invoices carrying customer GSTIN.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },

  // Clay - Corporate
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
  // Clay - Product
  {
    evidence_id: 'evd_batch1_clay_prod_001',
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
  // Clay - Pricing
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
    evidence_id: 'evd_batch1_clay_prc_starter',
    entity_type: 'Pricing',
    entity_id: 'prc_clay_starter_monthly',
    field_name: 'listed_price',
    claim_value: '149',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_clay_pricing',
    evidence_excerpt: 'Starter tier: $149/mo billed monthly or $134/mo billed annually ($1,608/yr). Includes 2,000 credits/mo and unlimited seats.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_prc_explorer',
    entity_type: 'Pricing',
    entity_id: 'prc_clay_explorer_monthly',
    field_name: 'listed_price',
    claim_value: '349',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_clay_pricing',
    evidence_excerpt: 'Explorer tier: $349/mo billed monthly or $314/mo billed annually ($3,768/yr). Includes 10,000 credits/mo, webhooks, and Claygent AI.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_clay_prc_pro',
    entity_type: 'Pricing',
    entity_id: 'prc_clay_pro_monthly',
    field_name: 'listed_price',
    claim_value: '800',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_clay_pricing',
    evidence_excerpt: 'Pro tier: $800/mo billed monthly or $720/mo billed annually ($8,640/yr). Includes 25,000 credits/mo, Salesforce/HubSpot sync, and priority support.',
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
  // Clay - API & Integrations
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
  // Clay - India Suitability
  {
    evidence_id: 'evd_batch1_clay_india_001',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_clay',
    field_name: 'INR_billing_status',
    claim_value: 'unknown',
    claim_type: 'regional_billing',
    source_id: 'src_batch1_clay_pricing',
    evidence_excerpt: 'Clay pricing is listed strictly in USD. Cross-border international card payment accepted via Stripe; no documented domestic INR billing or GSTIN capture.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },

  // Instantly - Corporate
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
  // Instantly - Product
  {
    evidence_id: 'evd_batch1_instantly_prod_001',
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
  // Instantly - Pricing
  {
    evidence_id: 'evd_batch1_instantly_prc_growth',
    entity_type: 'Pricing',
    entity_id: 'prc_instantly_growth_monthly',
    field_name: 'listed_price',
    claim_value: '37',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_instantly_pricing',
    evidence_excerpt: 'Growth plan: $37/mo billed monthly or $30/mo billed annually ($360/yr). Unlimited email accounts, 1,000 active leads, 5,000 emails/mo, and automated warmup.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_prc_hypergrowth',
    entity_type: 'Pricing',
    entity_id: 'prc_instantly_hypergrowth_monthly',
    field_name: 'listed_price',
    claim_value: '97',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_instantly_pricing',
    evidence_excerpt: 'Hypergrowth plan: $97/mo billed monthly or $77.60/mo billed annually ($931.20/yr). Unlimited email accounts, 25,000 active leads, 100,000 emails/mo.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_prc_lightspeed',
    entity_type: 'Pricing',
    entity_id: 'prc_instantly_lightspeed_monthly',
    field_name: 'listed_price',
    claim_value: '358',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_instantly_pricing',
    evidence_excerpt: 'Light Speed plan: $358/mo billed monthly or $286/mo billed annually ($3,432/yr). Unlimited email accounts, 100,000 active leads, 500,000 emails/mo.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_instantly_prc_enterprise',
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
  // Instantly - API & Integrations
  {
    evidence_id: 'evd_batch1_instantly_api_001',
    entity_type: 'Integration',
    entity_id: 'int_instantly_api',
    field_name: 'integration_type',
    claim_value: 'Instantly REST API v2 provides authenticated programmatic access to manage campaigns, leads, and account analytics.',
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
  // Instantly - India Suitability
  {
    evidence_id: 'evd_batch1_instantly_india_001',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_instantly',
    field_name: 'INR_billing_status',
    claim_value: 'unknown',
    claim_type: 'regional_billing',
    source_id: 'src_batch1_instantly_pricing',
    evidence_excerpt: 'Pricing is listed only in USD. Payments are processed cross-border via international credit card with no published Indian GSTIN invoice workflow.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },

  // Pabbly Connect - Corporate
  {
    evidence_id: 'evd_batch1_pabbly_corp_001',
    entity_type: 'Vendor',
    entity_id: 'ven_magnet_brains',
    field_name: 'vendor_name',
    claim_value: 'Magnet Brains Software Technology Pvt. Ltd. is a bootstrapped Indian software company based in Bhopal, Madhya Pradesh.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch1_pabbly_terms',
    evidence_excerpt: 'Pabbly Connect is owned and operated by Magnet Brains Software Technology Pvt. Ltd., registered in Bhopal, Madhya Pradesh, India.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Pabbly Connect - Product
  {
    evidence_id: 'evd_batch1_pabbly_prod_001',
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
  // Pabbly Connect - Pricing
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
    evidence_id: 'evd_batch1_pabbly_prc_std',
    entity_type: 'Pricing',
    entity_id: 'prc_pabbly_standard_monthly',
    field_name: 'listed_price',
    claim_value: '19',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_pabbly_pricing',
    evidence_excerpt: 'Standard plan: $19/mo billed monthly or $16/mo billed annually ($192/yr). Includes 12,000 tasks/month and unlimited workflows.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_prc_pro',
    entity_type: 'Pricing',
    entity_id: 'prc_pabbly_pro_monthly',
    field_name: 'listed_price',
    claim_value: '39',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_pabbly_pricing',
    evidence_excerpt: 'Pro plan: $39/mo billed monthly or $33/mo billed annually ($396/yr). Includes 24,000 tasks/month and unlimited workflows.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_pabbly_prc_ult',
    entity_type: 'Pricing',
    entity_id: 'prc_pabbly_ultimate_monthly',
    field_name: 'listed_price',
    claim_value: '79',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_pabbly_pricing',
    evidence_excerpt: 'Ultimate plan: $79/mo billed monthly or $66/mo billed annually ($792/yr). Includes 50,000 tasks/month and auto-retry workflow recovery.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Pabbly Connect - API & Integrations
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
  // Pabbly Connect - India Suitability
  {
    evidence_id: 'evd_batch1_pabbly_india_001',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_pabbly_connect',
    field_name: 'INR_billing_status',
    claim_value: 'confirmed',
    claim_type: 'regional_billing',
    source_id: 'src_batch1_pabbly_terms',
    evidence_excerpt: 'Magnet Brains Software Technology Pvt. Ltd. operates directly in India, accepts INR payments via domestic UPI and netbanking, and issues valid GST invoices.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },

  // Mixpanel - Corporate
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
  // Mixpanel - Product
  {
    evidence_id: 'evd_batch1_mixpanel_prod_001',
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
  // Mixpanel - Pricing
  {
    evidence_id: 'evd_batch1_mixpanel_prc_free',
    entity_type: 'Pricing',
    entity_id: 'prc_mixpanel_free',
    field_name: 'listed_price',
    claim_value: '0',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_mixpanel_pricing',
    evidence_excerpt: 'Free plan: $0 per month with up to 20 million monthly events (or 1,000 monthly tracked users) and unlimited data history.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_prc_growth',
    entity_type: 'Pricing',
    entity_id: 'prc_mixpanel_growth_monthly',
    field_name: 'listed_price',
    claim_value: '28',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_mixpanel_pricing',
    evidence_excerpt: 'Growth plan: Starts at $28/mo billed monthly or $20/mo billed annually ($240/yr) for 10,000 events/MTUs. Scales with event volume.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch1_mixpanel_prc_enterprise',
    entity_type: 'Pricing',
    entity_id: 'prc_mixpanel_enterprise',
    field_name: 'pricing_status',
    claim_value: 'Custom / quote-based',
    claim_type: 'pricing_fact',
    source_id: 'src_batch1_mixpanel_pricing',
    evidence_excerpt: 'Enterprise plan features custom volume pricing (starting at ~$10,000/yr), advanced data governance, automated data pipelines, and SSO.',
    verified_at: '2026-11-12',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  // Mixpanel - API & Integrations
  {
    evidence_id: 'evd_batch1_mixpanel_api_001',
    entity_type: 'Integration',
    entity_id: 'int_mixpanel_ingestion_api',
    field_name: 'integration_type',
    claim_value: 'Mixpanel provides a high-throughput HTTP Ingestion API for server-side and client-side event tracking.',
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
  // Mixpanel - India Suitability
  {
    evidence_id: 'evd_batch1_mixpanel_india_001',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_mixpanel',
    field_name: 'INR_billing_status',
    claim_value: 'unknown',
    claim_type: 'regional_billing',
    source_id: 'src_batch1_mixpanel_pricing',
    evidence_excerpt: 'Pricing is listed strictly in USD. Cross-border card and wire payments accepted; no published domestic INR pricing or GSTIN invoice mechanism.',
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

console.log('Successfully generated 7 JSON dataset files in:', targetDir);
console.log({
  vendors: vendors.length,
  products: products.length,
  pricing_plans: pricing_plans.length,
  integrations: integrations.length,
  india_suitability: india_suitability.length,
  evidence_sources: evidence_sources.length,
  fact_evidence: fact_evidence.length
});
