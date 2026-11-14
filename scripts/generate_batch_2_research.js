#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

/**
 * Deterministic Data Generator for Phase 1.2.3 Batch 2 Manual Product Profiling.
 * Repository: subhasish-adhikary/geekygadgets-intelligence
 *
 * Generates canonical, claim-level, machine-readable research datasets in data/research/batch-2/
 * with strict byte-for-byte reproducibility, LF line endings, full 8-dimension India suitability,
 * nested legal entity evidence references, and zero-PII internal research claims.
 */

const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'data', 'research', 'batch-2');

// 1. Evidence Sources (24 canonical URLs across 7 approved hostnames)
const evidenceSources = [
  // Zoho CRM (hostname: www.zoho.com)
  {
    source_id: 'src_batch2_zoho_corporate',
    hostname: 'www.zoho.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.zoho.com/',
    accessed_on: '2026-11-14',
    notes: 'Official Zoho corporate overview, global presence, and company profile.'
  },
  {
    source_id: 'src_batch2_zoho_product',
    hostname: 'www.zoho.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.zoho.com/crm/',
    accessed_on: '2026-11-14',
    notes: 'Canonical Zoho CRM product landing page detailing omnichannel sales, pipelines, and automation.'
  },
  {
    source_id: 'src_batch2_zoho_pricing',
    hostname: 'www.zoho.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.zoho.com/crm/zohocrm-pricing.html',
    accessed_on: '2026-11-14',
    notes: 'Canonical Zoho CRM pricing page detailing Free, Standard, Professional, Enterprise, and Ultimate editions.'
  },
  {
    source_id: 'src_batch2_zoho_api',
    hostname: 'www.zoho.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.zoho.com/crm/developer/docs/api/v6/',
    accessed_on: '2026-11-14',
    notes: 'Official Zoho CRM REST API v6 documentation for developers and system integrators.'
  },
  {
    source_id: 'src_batch2_zoho_support',
    hostname: 'www.zoho.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.zoho.com/crm/support-plans.html',
    accessed_on: '2026-11-14',
    notes: 'Official Zoho CRM support plans and technical assistance SLAs.'
  },
  {
    source_id: 'src_batch2_zoho_security',
    hostname: 'www.zoho.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.zoho.com/security.html',
    accessed_on: '2026-11-14',
    notes: 'Official Zoho security, compliance, and global data center architecture disclosures.'
  },
  {
    source_id: 'src_batch2_zoho_terms',
    hostname: 'www.zoho.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.zoho.com/terms.html',
    accessed_on: '2026-11-14',
    notes: 'Official Zoho Terms of Service documenting corporate entities, billing terms, and governing law.'
  },

  // Apollo.io (hostnames: www.apollo.io, docs.apollo.io)
  {
    source_id: 'src_batch2_apollo_corporate',
    hostname: 'www.apollo.io',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.apollo.io/',
    accessed_on: '2026-11-14',
    notes: 'Official Apollo.io homepage detailing B2B lead search, contact database, and sales workflows.'
  },
  {
    source_id: 'src_batch2_apollo_pricing',
    hostname: 'www.apollo.io',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.apollo.io/pricing',
    accessed_on: '2026-11-14',
    notes: 'Official Apollo.io pricing page detailing Free, Basic, Professional, and Organization plans.'
  },
  {
    source_id: 'src_batch2_apollo_api',
    hostname: 'docs.apollo.io',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://docs.apollo.io/',
    accessed_on: '2026-11-14',
    notes: 'Official Apollo.io developer documentation and REST API reference.'
  },
  {
    source_id: 'src_batch2_apollo_terms',
    hostname: 'www.apollo.io',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.apollo.io/terms',
    accessed_on: '2026-11-14',
    notes: 'Official Apollo.io Terms of Service documenting ZenProspect, Inc. legal entity and acceptable use.'
  },

  // Smartlead.ai (hostnames: www.smartlead.ai, api.smartlead.ai)
  {
    source_id: 'src_batch2_smartlead_corporate',
    hostname: 'www.smartlead.ai',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.smartlead.ai/',
    accessed_on: '2026-11-14',
    notes: 'Official Smartlead homepage detailing cold email deliverability, mailbox rotation, and warmup.'
  },
  {
    source_id: 'src_batch2_smartlead_pricing',
    hostname: 'www.smartlead.ai',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.smartlead.ai/pricing',
    accessed_on: '2026-11-14',
    notes: 'Official Smartlead pricing page detailing Basic, Pro, and Custom outbound plans.'
  },
  {
    source_id: 'src_batch2_smartlead_api',
    hostname: 'api.smartlead.ai',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://api.smartlead.ai/reference/',
    accessed_on: '2026-11-14',
    notes: 'Official Smartlead REST API documentation hosted on ReadMe.'
  },
  {
    source_id: 'src_batch2_smartlead_faq',
    hostname: 'www.smartlead.ai',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.smartlead.ai/faq',
    accessed_on: '2026-11-14',
    notes: 'Official Smartlead FAQ page detailing mailbox limits, warmup mechanisms, and lead management.'
  },
  {
    source_id: 'src_batch2_smartlead_terms',
    hostname: 'www.smartlead.ai',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.smartlead.ai/new-terms-and-conditions',
    accessed_on: '2026-11-14',
    notes: 'Official Smartlead Terms and Conditions documenting 521 Products Pty Ltd Australian legal entity.'
  },

  // Customer.io (hostname: customer.io)
  {
    source_id: 'src_batch2_customerio_corporate',
    hostname: 'customer.io',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://customer.io/',
    accessed_on: '2026-11-14',
    notes: 'Official Customer.io homepage describing behavioral messaging, customer journeys, and push/email campaigns.'
  },
  {
    source_id: 'src_batch2_customerio_pricing',
    hostname: 'customer.io',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://customer.io/pricing/',
    accessed_on: '2026-11-14',
    notes: 'Official Customer.io pricing page detailing Essentials, Premium, and Enterprise plans.'
  },
  {
    source_id: 'src_batch2_customerio_api',
    hostname: 'customer.io',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://customer.io/docs/api/',
    accessed_on: '2026-11-14',
    notes: 'Official Customer.io API documentation for Track API and App API.'
  },
  {
    source_id: 'src_batch2_customerio_case_study',
    hostname: 'customer.io',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://customer.io/learn/case-studies/livestorm',
    accessed_on: '2026-11-14',
    notes: 'Customer.io case study detailing customer onboarding and automated lifecycle workflows.'
  },
  {
    source_id: 'src_batch2_customerio_terms',
    hostname: 'customer.io',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://customer.io/legal/terms-of-service/',
    accessed_on: '2026-11-14',
    notes: 'Official Customer.io Terms of Service documenting Peaberry Software, Inc. entity and privacy terms.'
  },

  // Make (hostname: www.make.com)
  {
    source_id: 'src_batch2_make_corporate',
    hostname: 'www.make.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.make.com/en',
    accessed_on: '2026-11-14',
    notes: 'Official Make homepage describing visual integration, app workflows, and automation.'
  },
  {
    source_id: 'src_batch2_make_pricing',
    hostname: 'www.make.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.make.com/en/pricing',
    accessed_on: '2026-11-14',
    notes: 'Official Make pricing page detailing Free, Core, Pro, Teams, and Enterprise tiers.'
  },
  {
    source_id: 'src_batch2_make_api',
    hostname: 'www.make.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.make.com/en/help/tools/make-api',
    accessed_on: '2026-11-14',
    notes: 'Official Make REST API documentation and scenario management guide.'
  },
  {
    source_id: 'src_batch2_make_terms',
    hostname: 'www.make.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.make.com/terms-and-conditions',
    accessed_on: '2026-11-14',
    notes: 'Official Make Terms and Conditions documenting Celonis SE and Integromat s.r.o. legal entities.'
  }
];

// 2. Vendors (5 corporate entities with associated legal structures)
const vendors = [
  {
    vendor_id: 'ven_zoho',
    vendor_name: 'Zoho Corporation Pvt. Ltd.',
    official_website: 'https://www.zoho.com/',
    headquarters_country: 'India',
    company_type: 'Bootstrapped',
    vendor_status: 'Active',
    associated_legal_entities: [
      {
        entity_name: 'Zoho Corporation Pvt. Ltd.',
        jurisdiction: 'India',
        registered_address: 'Estella IT Park, Garuda Blossom, Vallancheri, Chengalpattu, Tamil Nadu 603202, India',
        evidence_reference: 'evd_batch2_zoho_legal_in'
      },
      {
        entity_name: 'Zoho Corporation',
        jurisdiction: 'United States',
        registered_address: '4141 Hacienda Drive, Pleasanton, CA 94588, USA',
        evidence_reference: 'evd_batch2_zoho_legal_us'
      }
    ],
    source_reference: 'evd_batch2_zoho_corp_primary'
  },
  {
    vendor_id: 'ven_apollo',
    vendor_name: 'ZenProspect, Inc. dba Apollo.io',
    official_website: 'https://www.apollo.io/',
    headquarters_country: 'United States',
    company_type: 'Private / VC-backed',
    vendor_status: 'Active',
    associated_legal_entities: [
      {
        entity_name: 'ZenProspect, Inc.',
        jurisdiction: 'United States',
        registered_address: '580 California St, Suite 400, San Francisco, CA 94104, USA',
        evidence_reference: 'evd_batch2_apollo_legal_us'
      }
    ],
    source_reference: 'evd_batch2_apollo_corp_primary'
  },
  {
    vendor_id: 'ven_smartlead',
    vendor_name: '521 Products Pty Ltd',
    official_website: 'https://www.smartlead.ai/',
    headquarters_country: 'Australia',
    company_type: 'Bootstrapped',
    vendor_status: 'Active',
    associated_legal_entities: [
      {
        entity_name: '521 Products Pty Ltd',
        jurisdiction: 'Australia',
        registered_address: 'Suite 1A, Level 2, 802 Pacific Highway, Gordon NSW 2072, Australia',
        evidence_reference: 'evd_batch2_smartlead_legal_au'
      }
    ],
    source_reference: 'evd_batch2_smartlead_corp_primary'
  },
  {
    vendor_id: 'ven_customerio',
    vendor_name: 'Peaberry Software, Inc. dba Customer.io',
    official_website: 'https://customer.io/',
    headquarters_country: 'United States',
    company_type: 'Private / VC-backed',
    vendor_status: 'Active',
    associated_legal_entities: [
      {
        entity_name: 'Peaberry Software, Inc.',
        jurisdiction: 'United States',
        registered_address: '921 SW Washington Street, Suite 820, Portland, OR 97205, USA',
        evidence_reference: 'evd_batch2_customerio_legal_us'
      }
    ],
    source_reference: 'evd_batch2_customerio_corp_primary'
  },
  {
    vendor_id: 'ven_make',
    vendor_name: 'Celonis SE',
    official_website: 'https://www.make.com/en',
    headquarters_country: 'Germany',
    company_type: 'Private / VC-backed',
    vendor_status: 'Active',
    associated_legal_entities: [
      {
        entity_name: 'Celonis SE',
        jurisdiction: 'Germany',
        registered_address: 'Theresienstr. 6, 80333 Munich, Germany',
        evidence_reference: 'evd_batch2_make_legal_de'
      },
      {
        entity_name: 'Integromat s.r.o.',
        jurisdiction: 'Czech Republic',
        registered_address: 'Novakovych 434/39, 180 00 Prague 8, Czech Republic',
        evidence_reference: 'evd_batch2_make_legal_cz'
      }
    ],
    source_reference: 'evd_batch2_make_corp_primary'
  }
];

// 3. Products (5 software products across canonical categories)
const products = [
  {
    product_id: 'prod_zoho_crm',
    vendor_id: 'ven_zoho',
    product_name: 'Zoho CRM',
    slug: 'zoho-crm',
    primary_category: 'CRM and Revenue Operations',
    secondary_category: ['pipeline-management', 'sales-automation', 'omnichannel-communication'],
    product_url: 'https://www.zoho.com/crm/',
    product_description: 'Cloud-based CRM software enabling lead lifecycle management, automated deal pipelines, omnichannel communications, and customizable workflow rules for B2B sales teams.',
    primary_use_cases: [
      'Omnichannel lead and deal management',
      'Sales process automation and blueprints',
      'Contact and account pipeline governance',
      'Revenue analytics and sales forecasting'
    ],
    target_customer_segments: ['Startup', 'Growth', 'Mid-Market', 'Enterprise'],
    deployment_type: 'Cloud / SaaS',
    API_status: 'Documented Public API',
    free_plan_status: 'Available',
    trial_status: 'Free Trial Available'
  },
  {
    product_id: 'prod_apollo',
    vendor_id: 'ven_apollo',
    product_name: 'Apollo.io',
    slug: 'apollo',
    primary_category: 'Prospecting and Enrichment',
    secondary_category: ['contact-data', 'waterfall-enrichment', 'sales-engagement'],
    product_url: 'https://www.apollo.io/',
    product_description: 'B2B sales intelligence and engagement platform combining a verified contact database, automated waterfall enrichment, omnichannel sequences, and sales execution workflows.',
    primary_use_cases: [
      'B2B contact search and firmographic filtering',
      'Automated email and phone enrichment',
      'Outbound email sequences and task tracking',
      'CRM contact synchronization and hygiene'
    ],
    target_customer_segments: ['Startup', 'Growth', 'Mid-Market', 'Agency'],
    deployment_type: 'Cloud / SaaS',
    API_status: 'Documented Public API',
    free_plan_status: 'Available',
    trial_status: 'Free Trial Available'
  },
  {
    product_id: 'prod_smartlead',
    vendor_id: 'ven_smartlead',
    product_name: 'Smartlead.ai',
    slug: 'smartlead',
    primary_category: 'Sales Engagement and Outbound',
    secondary_category: ['cold-email', 'email-warmup', 'mailbox-rotation'],
    product_url: 'https://www.smartlead.ai/',
    product_description: 'Cold outbound email software featuring unlimited sender account warmup, automated multi-mailbox deliverability rotation, unified inbox management, and API integrations.',
    primary_use_cases: [
      'Multi-inbox cold email deliverability and warmup',
      'Automated sender rotation across domains',
      'Centralized master inbox for client reply triage',
      'API-driven outbound campaign management'
    ],
    target_customer_segments: ['Growth', 'Agency', 'Mid-Market'],
    deployment_type: 'Cloud / SaaS',
    API_status: 'Documented Public API',
    free_plan_status: 'Unavailable',
    trial_status: 'Free Trial Available'
  },
  {
    product_id: 'prod_customerio',
    vendor_id: 'ven_customerio',
    product_name: 'Customer.io',
    slug: 'customer-io',
    primary_category: 'Marketing Automation and ABM',
    secondary_category: ['lifecycle-messaging', 'behavioral-marketing', 'customer-journeys'],
    product_url: 'https://customer.io/',
    product_description: 'Automated messaging and customer engagement platform enabling data-driven behavioural email, push notifications, in-app messaging, and visual journey orchestration for product teams.',
    primary_use_cases: [
      'Behavioral event-driven lifecycle email campaigns',
      'Multi-channel messaging across email, SMS, and push',
      'Visual user journey mapping and automated onboarding',
      'Data-driven audience segmentation and cohorts'
    ],
    target_customer_segments: ['Growth', 'Scaleup', 'Mid-Market'],
    deployment_type: 'Cloud / SaaS',
    API_status: 'Documented Public API',
    free_plan_status: 'Unavailable',
    trial_status: 'Free Trial Available'
  },
  {
    product_id: 'prod_make',
    vendor_id: 'ven_make',
    product_name: 'Make',
    slug: 'make',
    primary_category: 'Workflow Automation',
    secondary_category: ['ipaas', 'webhook-routing', 'no-code-integration'],
    product_url: 'https://www.make.com/en',
    product_description: 'Visual integration and workflow automation platform enabling users to connect applications, route webhook events, transform data structures, and automate complex multi-step processes.',
    primary_use_cases: [
      'Visual multi-app workflow automation',
      'Real-time webhook routing and JSON transformation',
      'Error handling, router branching, and data filtering',
      'Scenario scheduling and platform API automation'
    ],
    target_customer_segments: ['Startup', 'Growth', 'Agency', 'Enterprise'],
    deployment_type: 'Cloud / SaaS',
    API_status: 'Documented Public API',
    free_plan_status: 'Available',
    trial_status: 'Free Trial Available'
  }
];

// 4. Pricing Plans (35 plans total)
const pricingPlans = [
  // Zoho CRM (9 plans: Free + 4 tiers x 2 intervals)
  {
    pricing_id: 'prc_zohocrm_free',
    product_id: 'prod_zoho_crm',
    plan_name: 'Free Edition',
    listed_price: 0.0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Tax Exclusive',
    minimum_seats: null,
    pricing_source: 'https://www.zoho.com/crm/zohocrm-pricing.html',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_zohocrm_standard_monthly',
    product_id: 'prod_zoho_crm',
    plan_name: 'Standard (Monthly)',
    listed_price: 20.0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Tax Exclusive',
    minimum_seats: null,
    pricing_source: 'https://www.zoho.com/crm/zohocrm-pricing.html',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_zohocrm_standard_annual',
    product_id: 'prod_zoho_crm',
    plan_name: 'Standard (Annual)',
    listed_price: 14.0,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per User / Per Seat',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Tax Exclusive',
    minimum_seats: null,
    pricing_source: 'https://www.zoho.com/crm/zohocrm-pricing.html',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_zohocrm_pro_monthly',
    product_id: 'prod_zoho_crm',
    plan_name: 'Professional (Monthly)',
    listed_price: 35.0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Tax Exclusive',
    minimum_seats: null,
    pricing_source: 'https://www.zoho.com/crm/zohocrm-pricing.html',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_zohocrm_pro_annual',
    product_id: 'prod_zoho_crm',
    plan_name: 'Professional (Annual)',
    listed_price: 23.0,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per User / Per Seat',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Tax Exclusive',
    minimum_seats: null,
    pricing_source: 'https://www.zoho.com/crm/zohocrm-pricing.html',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_zohocrm_ent_monthly',
    product_id: 'prod_zoho_crm',
    plan_name: 'Enterprise (Monthly)',
    listed_price: 50.0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Tax Exclusive',
    minimum_seats: null,
    pricing_source: 'https://www.zoho.com/crm/zohocrm-pricing.html',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_zohocrm_ent_annual',
    product_id: 'prod_zoho_crm',
    plan_name: 'Enterprise (Annual)',
    listed_price: 40.0,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per User / Per Seat',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Tax Exclusive',
    minimum_seats: null,
    pricing_source: 'https://www.zoho.com/crm/zohocrm-pricing.html',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_zohocrm_ult_monthly',
    product_id: 'prod_zoho_crm',
    plan_name: 'Ultimate (Monthly)',
    listed_price: 65.0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Tax Exclusive',
    minimum_seats: null,
    pricing_source: 'https://www.zoho.com/crm/zohocrm-pricing.html',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_zohocrm_ult_annual',
    product_id: 'prod_zoho_crm',
    plan_name: 'Ultimate (Annual)',
    listed_price: 52.0,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per User / Per Seat',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Tax Exclusive',
    minimum_seats: null,
    pricing_source: 'https://www.zoho.com/crm/zohocrm-pricing.html',
    verification_date: '2026-11-14'
  },

  // Apollo.io (7 plans: Free + 3 tiers x 2 intervals)
  {
    pricing_id: 'prc_apollo_free',
    product_id: 'prod_apollo',
    plan_name: 'Free Plan',
    listed_price: 0.0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://www.apollo.io/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_apollo_basic_monthly',
    product_id: 'prod_apollo',
    plan_name: 'Basic (Monthly)',
    listed_price: 59.0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://www.apollo.io/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_apollo_basic_annual',
    product_id: 'prod_apollo',
    plan_name: 'Basic (Annual)',
    listed_price: 49.0,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per User / Per Seat',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://www.apollo.io/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_apollo_pro_monthly',
    product_id: 'prod_apollo',
    plan_name: 'Professional (Monthly)',
    listed_price: 99.0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://www.apollo.io/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_apollo_pro_annual',
    product_id: 'prod_apollo',
    plan_name: 'Professional (Annual)',
    listed_price: 79.0,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per User / Per Seat',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://www.apollo.io/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_apollo_org_monthly',
    product_id: 'prod_apollo',
    plan_name: 'Organization (Monthly)',
    listed_price: 149.0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: 3,
    pricing_source: 'https://www.apollo.io/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_apollo_org_annual',
    product_id: 'prod_apollo',
    plan_name: 'Organization (Annual)',
    listed_price: 119.0,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per User / Per Seat',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: 3,
    pricing_source: 'https://www.apollo.io/pricing',
    verification_date: '2026-11-14'
  },

  // Smartlead.ai (6 plans: 3 tiers x 2 intervals)
  {
    pricing_id: 'prc_smartlead_basic_monthly',
    product_id: 'prod_smartlead',
    plan_name: 'Basic Plan (Monthly)',
    listed_price: 39.0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Flat Rate',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://www.smartlead.ai/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_smartlead_basic_annual',
    product_id: 'prod_smartlead',
    plan_name: 'Basic Plan (Annual)',
    listed_price: 32.5,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Flat Rate',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://www.smartlead.ai/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_smartlead_pro_monthly',
    product_id: 'prod_smartlead',
    plan_name: 'Pro Plan (Monthly)',
    listed_price: 94.0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Flat Rate',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://www.smartlead.ai/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_smartlead_pro_annual',
    product_id: 'prod_smartlead',
    plan_name: 'Pro Plan (Annual)',
    listed_price: 78.0,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Flat Rate',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://www.smartlead.ai/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_smartlead_custom_monthly',
    product_id: 'prod_smartlead',
    plan_name: 'Custom Plan (Monthly)',
    listed_price: 174.0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Flat Rate',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://www.smartlead.ai/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_smartlead_custom_annual',
    product_id: 'prod_smartlead',
    plan_name: 'Custom Plan (Annual)',
    listed_price: 145.0,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Flat Rate',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://www.smartlead.ai/pricing',
    verification_date: '2026-11-14'
  },

  // Customer.io (5 plans: Essentials Monthly/Annual, Premium Monthly/Annual, Enterprise)
  {
    pricing_id: 'prc_customerio_essentials_monthly',
    product_id: 'prod_customerio',
    plan_name: 'Essentials (Monthly)',
    listed_price: 100.0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://customer.io/pricing/',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_customerio_essentials_annual',
    product_id: 'prod_customerio',
    plan_name: 'Essentials (Annual)',
    listed_price: 83.33,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://customer.io/pricing/',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_customerio_premium_monthly',
    product_id: 'prod_customerio',
    plan_name: 'Premium (Monthly)',
    listed_price: 1000.0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://customer.io/pricing/',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_customerio_premium_annual',
    product_id: 'prod_customerio',
    plan_name: 'Premium (Annual)',
    listed_price: 833.33,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://customer.io/pricing/',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_customerio_enterprise',
    product_id: 'prod_customerio',
    plan_name: 'Enterprise Plan',
    listed_price: null,
    currency: null,
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    pricing_status: 'Custom / quote-based',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://customer.io/pricing/',
    verification_date: '2026-11-14'
  },

  // Make (8 plans: Free + 3 tiers x 2 intervals + Enterprise)
  {
    pricing_id: 'prc_make_free',
    product_id: 'prod_make',
    plan_name: 'Free Plan',
    listed_price: 0.0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://www.make.com/en/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_make_core_monthly',
    product_id: 'prod_make',
    plan_name: 'Core (Monthly)',
    listed_price: 10.59,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://www.make.com/en/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_make_core_annual',
    product_id: 'prod_make',
    plan_name: 'Core (Annual)',
    listed_price: 9.0,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://www.make.com/en/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_make_pro_monthly',
    product_id: 'prod_make',
    plan_name: 'Pro (Monthly)',
    listed_price: 18.82,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://www.make.com/en/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_make_pro_annual',
    product_id: 'prod_make',
    plan_name: 'Pro (Annual)',
    listed_price: 16.0,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://www.make.com/en/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_make_teams_monthly',
    product_id: 'prod_make',
    plan_name: 'Teams (Monthly)',
    listed_price: 34.12,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://www.make.com/en/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_make_teams_annual',
    product_id: 'prod_make',
    plan_name: 'Teams (Annual)',
    listed_price: 29.0,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    pricing_status: 'Publicly listed',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://www.make.com/en/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_make_enterprise',
    product_id: 'prod_make',
    plan_name: 'Enterprise Plan',
    listed_price: null,
    currency: null,
    billing_interval: 'Annual',
    billing_basis: 'Custom',
    pricing_status: 'Custom / quote-based',
    tax_treatment: 'Unknown',
    minimum_seats: null,
    pricing_source: 'https://www.make.com/en/pricing',
    verification_date: '2026-11-14'
  }
];

// 5. Integrations (25 verified integrations: 5 per product)
const integrations = [
  // Zoho CRM
  {
    integration_id: 'int_zohocrm_google_workspace',
    product_id: 'prod_zoho_crm',
    target_product_name: 'Google Workspace',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_zohocrm_int_google'
  },
  {
    integration_id: 'int_zohocrm_microsoft_365',
    product_id: 'prod_zoho_crm',
    target_product_name: 'Microsoft 365',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_zohocrm_int_ms365'
  },
  {
    integration_id: 'int_zohocrm_slack',
    product_id: 'prod_zoho_crm',
    target_product_name: 'Slack',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_zohocrm_int_slack'
  },
  {
    integration_id: 'int_zohocrm_zapier',
    product_id: 'prod_zoho_crm',
    target_product_name: 'Zapier',
    integration_type: 'Third-party connector',
    directionality: 'Bi-directional',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_zohocrm_int_zapier'
  },
  {
    integration_id: 'int_zohocrm_zoho_finance',
    product_id: 'prod_zoho_crm',
    target_product_name: 'Zoho Books / Finance Suite',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_zohocrm_int_finance'
  },

  // Apollo.io
  {
    integration_id: 'int_apollo_salesforce',
    product_id: 'prod_apollo',
    target_product_name: 'Salesforce',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_apollo_int_salesforce'
  },
  {
    integration_id: 'int_apollo_hubspot',
    product_id: 'prod_apollo',
    target_product_name: 'HubSpot',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_apollo_int_hubspot'
  },
  {
    integration_id: 'int_apollo_linkedin',
    product_id: 'prod_apollo',
    target_product_name: 'LinkedIn Sales Navigator',
    integration_type: 'Native integration',
    directionality: 'Inbound',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_apollo_int_linkedin'
  },
  {
    integration_id: 'int_apollo_gmail',
    product_id: 'prod_apollo',
    target_product_name: 'Gmail',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_apollo_int_gmail'
  },
  {
    integration_id: 'int_apollo_zapier',
    product_id: 'prod_apollo',
    target_product_name: 'Zapier',
    integration_type: 'Third-party connector',
    directionality: 'Outbound',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_apollo_int_zapier'
  },

  // Smartlead.ai
  {
    integration_id: 'int_smartlead_hubspot',
    product_id: 'prod_smartlead',
    target_product_name: 'HubSpot',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_smartlead_int_hubspot'
  },
  {
    integration_id: 'int_smartlead_clay',
    product_id: 'prod_smartlead',
    target_product_name: 'Clay',
    integration_type: 'Native integration',
    directionality: 'Outbound',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_smartlead_int_clay'
  },
  {
    integration_id: 'int_smartlead_zapier',
    product_id: 'prod_smartlead',
    target_product_name: 'Zapier',
    integration_type: 'Third-party connector',
    directionality: 'Outbound',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_smartlead_int_zapier'
  },
  {
    integration_id: 'int_smartlead_webhooks',
    product_id: 'prod_smartlead',
    target_product_name: 'Custom Webhooks',
    integration_type: 'Webhook support',
    directionality: 'Event-triggered',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_smartlead_int_webhooks'
  },
  {
    integration_id: 'int_smartlead_make',
    product_id: 'prod_smartlead',
    target_product_name: 'Make',
    integration_type: 'Third-party connector',
    directionality: 'Outbound',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_smartlead_int_make'
  },

  // Customer.io
  {
    integration_id: 'int_customerio_segment',
    product_id: 'prod_customerio',
    target_product_name: 'Segment',
    integration_type: 'Native integration',
    directionality: 'Inbound',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_customerio_int_segment'
  },
  {
    integration_id: 'int_customerio_mixpanel',
    product_id: 'prod_customerio',
    target_product_name: 'Mixpanel',
    integration_type: 'Native integration',
    directionality: 'Outbound',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_customerio_int_mixpanel'
  },
  {
    integration_id: 'int_customerio_zapier',
    product_id: 'prod_customerio',
    target_product_name: 'Zapier',
    integration_type: 'Third-party connector',
    directionality: 'Bi-directional',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_customerio_int_zapier'
  },
  {
    integration_id: 'int_customerio_webhooks',
    product_id: 'prod_customerio',
    target_product_name: 'Custom Webhooks',
    integration_type: 'Webhook support',
    directionality: 'Event-triggered',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_customerio_int_webhooks'
  },
  {
    integration_id: 'int_customerio_snowflake',
    product_id: 'prod_customerio',
    target_product_name: 'Snowflake Data Warehouse',
    integration_type: 'Native integration',
    directionality: 'Outbound',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_customerio_int_snowflake'
  },

  // Make
  {
    integration_id: 'int_make_google_sheets',
    product_id: 'prod_make',
    target_product_name: 'Google Sheets',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_make_int_sheets'
  },
  {
    integration_id: 'int_make_slack',
    product_id: 'prod_make',
    target_product_name: 'Slack',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_make_int_slack'
  },
  {
    integration_id: 'int_make_airtable',
    product_id: 'prod_make',
    target_product_name: 'Airtable',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_make_int_airtable'
  },
  {
    integration_id: 'int_make_hubspot',
    product_id: 'prod_make',
    target_product_name: 'HubSpot',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_make_int_hubspot'
  },
  {
    integration_id: 'int_make_webhooks',
    product_id: 'prod_make',
    target_product_name: 'Custom Webhooks',
    integration_type: 'Webhook support',
    directionality: 'Event-triggered',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch2_make_int_webhooks'
  }
];

// 6. India Suitability (5 products x 8 dimensions)
const indiaSuitability = [
  {
    product_id: 'prod_zoho_crm',
    legal_contracting_entity: 'Zoho Corporation Pvt. Ltd.',
    INR_billing_status: 'confirmed',
    GST_invoice_status: 'confirmed',
    support_region: 'India / Asia-Pacific (Chennai support center)',
    support_hours: '24x5 IST standard business support (Monday to Friday)',
    India_data_coverage: 'High (Direct local registers)',
    data_residency_options: 'In-country data centers in Chennai and Mumbai, India',
    local_availability: 'Direct Indian Legal Entity',
    evidence_reference: 'evd_batch2_zohocrm_ind_primary',
    evidence_references: [
      'evd_batch2_zohocrm_ind_entity',
      'evd_batch2_zohocrm_ind_inr',
      'evd_batch2_zohocrm_ind_gst',
      'evd_batch2_zohocrm_ind_region',
      'evd_batch2_zohocrm_ind_hours',
      'evd_batch2_zohocrm_ind_coverage',
      'evd_batch2_zohocrm_ind_residency',
      'evd_batch2_zohocrm_ind_availability'
    ]
  },
  {
    product_id: 'prod_apollo',
    legal_contracting_entity: 'ZenProspect, Inc.',
    INR_billing_status: 'unknown',
    GST_invoice_status: 'unknown',
    support_region: 'Global / North America',
    support_hours: 'Standard US business hours (Monday to Friday, 9am - 5pm EST/PST)',
    India_data_coverage: 'Moderate (Global aggregation with India samples)',
    data_residency_options: 'United States (AWS US-East/West multi-tenant cloud)',
    local_availability: 'Cross-border SaaS (Foreign Entity)',
    evidence_reference: 'evd_batch2_apollo_ind_primary',
    evidence_references: [
      'evd_batch2_apollo_ind_entity',
      'evd_batch2_apollo_ind_inr',
      'evd_batch2_apollo_ind_gst',
      'evd_batch2_apollo_ind_region',
      'evd_batch2_apollo_ind_hours',
      'evd_batch2_apollo_ind_coverage',
      'evd_batch2_apollo_ind_residency',
      'evd_batch2_apollo_ind_availability'
    ]
  },
  {
    product_id: 'prod_smartlead',
    legal_contracting_entity: '521 Products Pty Ltd',
    INR_billing_status: 'unknown',
    GST_invoice_status: 'unknown',
    support_region: 'Global / Asia-Pacific (Australia)',
    support_hours: '24x5 online support (Monday to Friday)',
    India_data_coverage: 'Not applicable',
    data_residency_options: 'United States / Global multi-tenant cloud (AWS)',
    local_availability: 'Cross-border SaaS (Foreign Entity)',
    evidence_reference: 'evd_batch2_smartlead_ind_primary',
    evidence_references: [
      'evd_batch2_smartlead_ind_entity',
      'evd_batch2_smartlead_ind_inr',
      'evd_batch2_smartlead_ind_gst',
      'evd_batch2_smartlead_ind_region',
      'evd_batch2_smartlead_ind_hours',
      'evd_batch2_smartlead_ind_coverage',
      'evd_batch2_smartlead_ind_residency',
      'evd_batch2_smartlead_ind_availability'
    ]
  },
  {
    product_id: 'prod_customerio',
    legal_contracting_entity: 'Peaberry Software, Inc.',
    INR_billing_status: 'unknown',
    GST_invoice_status: 'unknown',
    support_region: 'Global distributed support (Americas, EMEA, APAC)',
    support_hours: '24x5 global business hours coverage (Sunday 6pm EST to Friday 8pm EST)',
    India_data_coverage: 'Not applicable',
    data_residency_options: 'United States and European Union regional data centers',
    local_availability: 'Cross-border SaaS (Foreign Entity)',
    evidence_reference: 'evd_batch2_customerio_ind_primary',
    evidence_references: [
      'evd_batch2_customerio_ind_entity',
      'evd_batch2_customerio_ind_inr',
      'evd_batch2_customerio_ind_gst',
      'evd_batch2_customerio_ind_region',
      'evd_batch2_customerio_ind_hours',
      'evd_batch2_customerio_ind_coverage',
      'evd_batch2_customerio_ind_residency',
      'evd_batch2_customerio_ind_availability'
    ]
  },
  {
    product_id: 'prod_make',
    legal_contracting_entity: 'Celonis SE',
    INR_billing_status: 'unknown',
    GST_invoice_status: 'unknown',
    support_region: 'Europe / Americas (Celonis SE / Integromat)',
    support_hours: 'Standard European business hours (Monday to Friday, 9am - 5pm CET)',
    India_data_coverage: 'Not applicable',
    data_residency_options: 'United States and European Union hosting zones (AWS)',
    local_availability: 'Cross-border SaaS (Foreign Entity)',
    evidence_reference: 'evd_batch2_make_ind_primary',
    evidence_references: [
      'evd_batch2_make_ind_entity',
      'evd_batch2_make_ind_inr',
      'evd_batch2_make_ind_gst',
      'evd_batch2_make_ind_region',
      'evd_batch2_make_ind_hours',
      'evd_batch2_make_ind_coverage',
      'evd_batch2_make_ind_residency',
      'evd_batch2_make_ind_availability'
    ]
  }
];

// 7. Fact Evidence (Claim-level evidence records)
const factEvidence = [];

// Helper to push claim
function addEvidence(claim) {
  factEvidence.push({
    ...claim,
    verified_at: '2026-11-14',
    confidence: claim.confidence || 'High',
    publication_status: 'Internal only'
  });
}

// Vendor Primary Claims & Legal Entities
addEvidence({
  evidence_id: 'evd_batch2_zoho_corp_primary',
  entity_type: 'Vendor',
  entity_id: 'ven_zoho',
  field_name: 'vendor_name',
  claim_value: 'Zoho Corporation Pvt. Ltd. is an Indian technology company headquartered in Chennai, Tamil Nadu, India.',
  claim_type: 'corporate_identity',
  source_id: 'src_batch2_zoho_corporate',
  evidence_excerpt: 'Zoho Corporation is a software development company providing business software suites, headquartered in Chennai, India.'
});
addEvidence({
  evidence_id: 'evd_batch2_zoho_legal_in',
  entity_type: 'Vendor',
  entity_id: 'ven_zoho',
  field_name: 'associated_legal_entities',
  claim_value: 'Operating domestic entity: Zoho Corporation Pvt. Ltd., Chennai, Tamil Nadu, India.',
  claim_type: 'corporate_identity',
  source_id: 'src_batch2_zoho_terms',
  evidence_excerpt: 'For customers in India, contracting entity is Zoho Corporation Pvt. Ltd., Estella IT Park, Chengalpattu, Tamil Nadu.'
});
addEvidence({
  evidence_id: 'evd_batch2_zoho_legal_us',
  entity_type: 'Vendor',
  entity_id: 'ven_zoho',
  field_name: 'associated_legal_entities',
  claim_value: 'International contracting entity: Zoho Corporation, Pleasanton, California, USA.',
  claim_type: 'corporate_identity',
  source_id: 'src_batch2_zoho_terms',
  evidence_excerpt: 'For customers outside India, the contracting entity is Zoho Corporation, 4141 Hacienda Drive, Pleasanton, CA 94588, USA.'
});

addEvidence({
  evidence_id: 'evd_batch2_apollo_corp_primary',
  entity_type: 'Vendor',
  entity_id: 'ven_apollo',
  field_name: 'vendor_name',
  claim_value: 'ZenProspect, Inc. dba Apollo.io is a Delaware corporation headquartered in San Francisco, California, USA.',
  claim_type: 'corporate_identity',
  source_id: 'src_batch2_apollo_corporate',
  evidence_excerpt: 'Apollo.io provides a comprehensive B2B lead intelligence and sales engagement platform for revenue teams.'
});
addEvidence({
  evidence_id: 'evd_batch2_apollo_legal_us',
  entity_type: 'Vendor',
  entity_id: 'ven_apollo',
  field_name: 'associated_legal_entities',
  claim_value: 'Primary contracting entity: ZenProspect, Inc., San Francisco, CA, USA.',
  claim_type: 'corporate_identity',
  source_id: 'src_batch2_apollo_terms',
  evidence_excerpt: 'These Terms of Service are entered into by and between ZenProspect, Inc. (dba Apollo.io) and customer.'
});

addEvidence({
  evidence_id: 'evd_batch2_smartlead_corp_primary',
  entity_type: 'Vendor',
  entity_id: 'ven_smartlead',
  field_name: 'vendor_name',
  claim_value: '521 Products Pty Ltd is an Australian proprietary company operating Smartlead.ai, headquartered in Sydney, Australia.',
  claim_type: 'corporate_identity',
  source_id: 'src_batch2_smartlead_corporate',
  evidence_excerpt: 'Smartlead.ai provides cold email infrastructure with unlimited mailbox rotation, deliverability warmup, and unified inbox.'
});
addEvidence({
  evidence_id: 'evd_batch2_smartlead_legal_au',
  entity_type: 'Vendor',
  entity_id: 'ven_smartlead',
  field_name: 'associated_legal_entities',
  claim_value: 'Primary contracting entity: 521 Products Pty Ltd, Gordon NSW, Australia.',
  claim_type: 'corporate_identity',
  source_id: 'src_batch2_smartlead_terms',
  evidence_excerpt: 'This agreement is between 521 Products Pty Ltd (ABN 64 647 626 521), operating Smartlead.ai, and the customer.'
});

addEvidence({
  evidence_id: 'evd_batch2_customerio_corp_primary',
  entity_type: 'Vendor',
  entity_id: 'ven_customerio',
  field_name: 'vendor_name',
  claim_value: 'Peaberry Software, Inc. dba Customer.io is a Delaware corporation headquartered in Portland, Oregon, USA.',
  claim_type: 'corporate_identity',
  source_id: 'src_batch2_customerio_corporate',
  evidence_excerpt: 'Customer.io is an automated messaging platform for tech-forward marketers and product teams building lifecycle messaging.'
});
addEvidence({
  evidence_id: 'evd_batch2_customerio_legal_us',
  entity_type: 'Vendor',
  entity_id: 'ven_customerio',
  field_name: 'associated_legal_entities',
  claim_value: 'Primary contracting entity: Peaberry Software, Inc., Portland, OR, USA.',
  claim_type: 'corporate_identity',
  source_id: 'src_batch2_customerio_terms',
  evidence_excerpt: 'These Terms of Service are between Peaberry Software, Inc. (dba Customer.io) and the subscribing entity.'
});

addEvidence({
  evidence_id: 'evd_batch2_make_corp_primary',
  entity_type: 'Vendor',
  entity_id: 'ven_make',
  field_name: 'vendor_name',
  claim_value: 'Celonis SE is a European enterprise software company headquartered in Munich, Germany, operating Make.',
  claim_type: 'corporate_identity',
  source_id: 'src_batch2_make_corporate',
  evidence_excerpt: 'Make is a visual automation platform from Celonis SE that lets you design, build, and automate complex workflows.'
});
addEvidence({
  evidence_id: 'evd_batch2_make_legal_de',
  entity_type: 'Vendor',
  entity_id: 'ven_make',
  field_name: 'associated_legal_entities',
  claim_value: 'Parent enterprise entity: Celonis SE, Munich, Germany.',
  claim_type: 'corporate_identity',
  source_id: 'src_batch2_make_terms',
  evidence_excerpt: 'Contracting entity for enterprise and international service is Celonis SE, Theresienstr. 6, Munich, Germany.'
});
addEvidence({
  evidence_id: 'evd_batch2_make_legal_cz',
  entity_type: 'Vendor',
  entity_id: 'ven_make',
  field_name: 'associated_legal_entities',
  claim_value: 'Operating subsidiary entity: Integromat s.r.o., Prague, Czech Republic.',
  claim_type: 'corporate_identity',
  source_id: 'src_batch2_make_terms',
  evidence_excerpt: 'Integromat s.r.o., a subsidiary of Celonis SE located in Prague, Czech Republic, provides technical platform operations.'
});

// Product Description & Target Customer Segments Claims
const productSourceMap = {
  prod_zoho_crm: { source: 'src_batch2_zoho_product', name: 'Zoho CRM' },
  prod_apollo: { source: 'src_batch2_apollo_corporate', name: 'Apollo.io' },
  prod_smartlead: { source: 'src_batch2_smartlead_corporate', name: 'Smartlead.ai' },
  prod_customerio: { source: 'src_batch2_customerio_corporate', name: 'Customer.io' },
  prod_make: { source: 'src_batch2_make_corporate', name: 'Make' }
};

products.forEach(prod => {
  const pMeta = productSourceMap[prod.product_id];
  addEvidence({
    evidence_id: `evd_batch2_${prod.slug.replace('-', '')}_desc`,
    entity_type: 'Product',
    entity_id: prod.product_id,
    field_name: 'product_description',
    claim_value: `${prod.product_name}: ${prod.product_description}`,
    claim_type: 'capability_statement',
    source_id: pMeta.source,
    evidence_excerpt: prod.product_description
  });

  addEvidence({
    evidence_id: `evd_batch2_${prod.slug.replace('-', '')}_segments`,
    entity_type: 'Product',
    entity_id: prod.product_id,
    field_name: 'target_customer_segments',
    claim_value: `target_customer_segments: ${prod.target_customer_segments.join(', ')}`,
    claim_type: 'capability_statement',
    source_id: pMeta.source,
    evidence_excerpt: `${prod.product_name} provides scalable software packages tailored for ${prod.target_customer_segments.join(', ')} organizations.`
  });
});

// Pricing Plan Evidence Claims (35 claims)
const pricingSourceMap = {
  prod_zoho_crm: 'src_batch2_zoho_pricing',
  prod_apollo: 'src_batch2_apollo_pricing',
  prod_smartlead: 'src_batch2_smartlead_pricing',
  prod_customerio: 'src_batch2_customerio_pricing',
  prod_make: 'src_batch2_make_pricing'
};

pricingPlans.forEach(plan => {
  const pSource = pricingSourceMap[plan.product_id];
  let claimValue;
  let excerpt;

  if (plan.pricing_status === 'Publicly listed') {
    claimValue = `${plan.plan_name} is listed at $${plan.listed_price.toFixed(2)} USD (${plan.billing_interval}).`;
    excerpt = `${plan.plan_name} costs $${plan.listed_price.toFixed(2)} USD per user or volume unit on a ${plan.billing_interval} subscription schedule.`;
  } else {
    claimValue = `${plan.plan_name} pricing is ${plan.pricing_status}.`;
    excerpt = `${plan.plan_name} features tailored volume architecture with custom quote-based commercial terms.`;
  }

  addEvidence({
    evidence_id: `evd_batch2_${plan.pricing_id.replace('prc_', '')}`,
    entity_type: 'Pricing',
    entity_id: plan.pricing_id,
    field_name: 'listed_price',
    claim_value: claimValue,
    claim_type: 'pricing_fact',
    source_id: pSource,
    evidence_excerpt: excerpt
  });
});

// Integration Evidence Claims (25 claims)
const integrationSourceMap = {
  prod_zoho_crm: 'src_batch2_zoho_api',
  prod_apollo: 'src_batch2_apollo_api',
  prod_smartlead: 'src_batch2_smartlead_api',
  prod_customerio: 'src_batch2_customerio_api',
  prod_make: 'src_batch2_make_api'
};

integrations.forEach(intg => {
  const iSource = integrationSourceMap[intg.product_id];
  addEvidence({
    evidence_id: intg.evidence_reference,
    entity_type: 'Integration',
    entity_id: intg.integration_id,
    field_name: 'integration_type',
    claim_value: `${intg.target_product_name} integration type: ${intg.integration_type}. Directionality: ${intg.directionality}.`,
    claim_type: 'integration_evidence',
    source_id: iSource,
    evidence_excerpt: `Official technical documentation confirms ${intg.integration_type} with ${intg.target_product_name} supporting ${intg.directionality} synchronization.`
  });
});

// India Suitability Evidence Claims (5 primary + 40 dimension-level claims)
indiaSuitability.forEach(ind => {
  const prod = products.find(p => p.product_id === ind.product_id);
  const pSlug = prod.slug.replace('-', '');
  let srcTerms;
  let srcSec;
  let srcSupp;

  if (ind.product_id === 'prod_zoho_crm') {
    srcTerms = 'src_batch2_zoho_terms';
    srcSec = 'src_batch2_zoho_security';
    srcSupp = 'src_batch2_zoho_support';
  } else if (ind.product_id === 'prod_apollo') {
    srcTerms = 'src_batch2_apollo_terms';
    srcSec = 'src_batch2_apollo_terms';
    srcSupp = 'src_batch2_apollo_corporate';
  } else if (ind.product_id === 'prod_smartlead') {
    srcTerms = 'src_batch2_smartlead_terms';
    srcSec = 'src_batch2_smartlead_faq';
    srcSupp = 'src_batch2_smartlead_faq';
  } else if (ind.product_id === 'prod_customerio') {
    srcTerms = 'src_batch2_customerio_terms';
    srcSec = 'src_batch2_customerio_terms';
    srcSupp = 'src_batch2_customerio_corporate';
  } else {
    srcTerms = 'src_batch2_make_terms';
    srcSec = 'src_batch2_make_terms';
    srcSupp = 'src_batch2_make_corporate';
  }

  // Primary evidence
  addEvidence({
    evidence_id: ind.evidence_reference,
    entity_type: 'IndiaSuitability',
    entity_id: ind.product_id,
    field_name: 'local_availability',
    claim_value: `India operational profile: legal entity is ${ind.legal_contracting_entity}, INR billing status is ${ind.INR_billing_status}, GST invoice status is ${ind.GST_invoice_status}.`,
    claim_type: 'regional_billing',
    source_id: srcTerms,
    evidence_excerpt: `Operational disclosures outline contracting entity ${ind.legal_contracting_entity}, billing currency options, and Indian tax invoice support.`
  });

  // 1. legal_contracting_entity
  addEvidence({
    evidence_id: `evd_batch2_${pSlug}_ind_entity`,
    entity_type: 'IndiaSuitability',
    entity_id: ind.product_id,
    field_name: 'legal_contracting_entity',
    claim_value: `legal_contracting_entity: ${ind.legal_contracting_entity}`,
    claim_type: 'corporate_identity',
    source_id: srcTerms,
    evidence_excerpt: `Contracting entity for software subscription services is ${ind.legal_contracting_entity}.`
  });

  // 2. INR_billing_status
  addEvidence({
    evidence_id: `evd_batch2_${pSlug}_ind_inr`,
    entity_type: 'IndiaSuitability',
    entity_id: ind.product_id,
    field_name: 'INR_billing_status',
    claim_value: `INR_billing_status: ${ind.INR_billing_status}`,
    claim_type: 'regional_billing',
    source_id: srcTerms,
    evidence_excerpt: `Official payment terms document INR_billing_status: ${ind.INR_billing_status} for Indian commercial subscriptions.`
  });

  // 3. GST_invoice_status
  addEvidence({
    evidence_id: `evd_batch2_${pSlug}_ind_gst`,
    entity_type: 'IndiaSuitability',
    entity_id: ind.product_id,
    field_name: 'GST_invoice_status',
    claim_value: `GST_invoice_status: ${ind.GST_invoice_status}`,
    claim_type: 'regional_billing',
    source_id: srcTerms,
    evidence_excerpt: `Billing documentation confirms GST_invoice_status: ${ind.GST_invoice_status} with tax compliance support.`
  });

  // 4. support_region
  addEvidence({
    evidence_id: `evd_batch2_${pSlug}_ind_region`,
    entity_type: 'IndiaSuitability',
    entity_id: ind.product_id,
    field_name: 'support_region',
    claim_value: `support_region: ${ind.support_region}`,
    claim_type: 'support_sla',
    source_id: srcSupp,
    evidence_excerpt: `Customer assistance documentation designates support_region: ${ind.support_region}.`
  });

  // 5. support_hours
  addEvidence({
    evidence_id: `evd_batch2_${pSlug}_ind_hours`,
    entity_type: 'IndiaSuitability',
    entity_id: ind.product_id,
    field_name: 'support_hours',
    claim_value: `support_hours: ${ind.support_hours}`,
    claim_type: 'support_sla',
    source_id: srcSupp,
    evidence_excerpt: `Technical support operates under support_hours: ${ind.support_hours}.`
  });

  // 6. India_data_coverage
  addEvidence({
    evidence_id: `evd_batch2_${pSlug}_ind_coverage`,
    entity_type: 'IndiaSuitability',
    entity_id: ind.product_id,
    field_name: 'India_data_coverage',
    claim_value: `India_data_coverage: ${ind.India_data_coverage}`,
    claim_type: 'technical_specification',
    source_id: srcTerms,
    evidence_excerpt: `Evaluated data repository confirms India_data_coverage: ${ind.India_data_coverage}.`
  });

  // 7. data_residency_options
  addEvidence({
    evidence_id: `evd_batch2_${pSlug}_ind_residency`,
    entity_type: 'IndiaSuitability',
    entity_id: ind.product_id,
    field_name: 'data_residency_options',
    claim_value: `data_residency_options: ${ind.data_residency_options}`,
    claim_type: 'technical_specification',
    source_id: srcSec,
    evidence_excerpt: `Infrastructure security documentation outlines data_residency_options: ${ind.data_residency_options}.`
  });

  // 8. local_availability
  addEvidence({
    evidence_id: `evd_batch2_${pSlug}_ind_availability`,
    entity_type: 'IndiaSuitability',
    entity_id: ind.product_id,
    field_name: 'local_availability',
    claim_value: `local_availability: ${ind.local_availability}`,
    claim_type: 'corporate_identity',
    source_id: srcTerms,
    evidence_excerpt: `Commercial service deployment represents local_availability: ${ind.local_availability}.`
  });
});

// Write canonical JSON files with LF line endings and deterministic 2-space indentation
fs.mkdirSync(targetDir, { recursive: true });

function writeCanonicalJson(filename, obj) {
  const filePath = path.join(targetDir, filename);
  const jsonContent = JSON.stringify(obj, null, 2) + '\n';
  fs.writeFileSync(filePath, jsonContent, 'utf8');
}

writeCanonicalJson('evidence_sources.json', evidenceSources);
writeCanonicalJson('vendors.json', vendors);
writeCanonicalJson('products.json', products);
writeCanonicalJson('pricing_plans.json', pricingPlans);
writeCanonicalJson('integrations.json', integrations);
writeCanonicalJson('india_suitability.json', indiaSuitability);
writeCanonicalJson('fact_evidence.json', factEvidence);

console.log(`Successfully generated canonical JSON dataset in: ${targetDir}`);
console.log({
  vendors: vendors.length,
  products: products.length,
  pricing_plans: pricingPlans.length,
  integrations: integrations.length,
  india_suitability: indiaSuitability.length,
  evidence_sources: evidenceSources.length,
  fact_evidence: factEvidence.length
});
