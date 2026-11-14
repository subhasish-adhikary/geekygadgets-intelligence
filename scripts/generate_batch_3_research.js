#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

/**
 * Deterministic Data Generator for Phase 2 Batch 3 Manual Product Profiling (CRM & Prospecting).
 * Repository: subhasish-adhikary/geekygadgets-intelligence
 *
 * Generates canonical, claim-level, machine-readable research datasets in data/research/batch-3/
 * for the 4 approved candidates:
 * 1. HubSpot CRM (cand_crm_002 | ven_hubspot | prod_hubspot_crm)
 * 2. Pipedrive (cand_crm_005 | ven_pipedrive | prod_pipedrive)
 * 3. Hunter.io (cand_pro_004 | ven_hunter | prod_hunter)
 * 4. ZoomInfo (cand_pro_005 | ven_zoominfo | prod_zoominfo)
 *
 * Excludes candidates under factual-storage holds:
 * - LeadSquared (cand_crm_004 - Terms 5.1 / Cloudflare WAF HTTP 403)
 * - Lusha (cand_pro_003 - Terms Section 4 / Zero-PII boundary)
 */

const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'data', 'research', 'batch-3');

// 1. Evidence Sources (Approved Category A hostnames only)
const evidenceSources = [
  // HubSpot (www.hubspot.com & developers.hubspot.com)
  {
    source_id: 'src_batch3_hubspot_corp',
    hostname: 'www.hubspot.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.hubspot.com/',
    accessed_on: '2026-11-14',
    notes: 'Official HubSpot corporate homepage and platform overview.'
  },
  {
    source_id: 'src_batch3_hubspot_product',
    hostname: 'www.hubspot.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.hubspot.com/products/crm',
    accessed_on: '2026-11-14',
    notes: 'Canonical HubSpot Free CRM product landing page detailing core CRM features and packaging.'
  },
  {
    source_id: 'src_batch3_hubspot_pricing',
    hostname: 'www.hubspot.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.hubspot.com/pricing/crm',
    accessed_on: '2026-11-14',
    notes: 'Canonical HubSpot CRM & Sales Hub pricing page detailing Free, Starter, Professional, and Enterprise tiers.'
  },
  {
    source_id: 'src_batch3_hubspot_api',
    hostname: 'developers.hubspot.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://developers.hubspot.com/docs/',
    accessed_on: '2026-11-14',
    notes: 'Official HubSpot Developer documentation detailing REST APIs, rate limits, and authentication.'
  },
  {
    source_id: 'src_batch3_hubspot_terms',
    hostname: 'www.hubspot.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.hubspot.com/terms-of-service',
    accessed_on: '2026-11-14',
    notes: 'Official HubSpot Customer Terms of Service detailing contracting entities, payment rules, and jurisdictions.'
  },

  // Pipedrive (www.pipedrive.com & developers.pipedrive.com)
  {
    source_id: 'src_batch3_pipedrive_corp',
    hostname: 'www.pipedrive.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.pipedrive.com/',
    accessed_on: '2026-11-14',
    notes: 'Official Pipedrive homepage detailing sales pipeline management and CRM automation.'
  },
  {
    source_id: 'src_batch3_pipedrive_pricing',
    hostname: 'www.pipedrive.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.pipedrive.com/en/pricing',
    accessed_on: '2026-11-14',
    notes: 'Canonical Pipedrive pricing page detailing Essential, Advanced, Professional, Power, and Enterprise plans.'
  },
  {
    source_id: 'src_batch3_pipedrive_api',
    hostname: 'developers.pipedrive.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://developers.pipedrive.com/docs/api/v1',
    accessed_on: '2026-11-14',
    notes: 'Official Pipedrive Developer documentation for REST API v1, webhooks, and rate limits.'
  },
  {
    source_id: 'src_batch3_pipedrive_terms',
    hostname: 'www.pipedrive.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.pipedrive.com/en/terms-of-service',
    accessed_on: '2026-11-14',
    notes: 'Official Pipedrive Terms of Service detailing corporate entities, governing law, and subscription policies.'
  },

  // Hunter.io (hunter.io)
  {
    source_id: 'src_batch3_hunter_corp',
    hostname: 'hunter.io',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://hunter.io/',
    accessed_on: '2026-11-14',
    notes: 'Official Hunter.io homepage detailing email domain search, email finder, and verification tools.'
  },
  {
    source_id: 'src_batch3_hunter_pricing',
    hostname: 'hunter.io',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://hunter.io/pricing',
    accessed_on: '2026-11-14',
    notes: 'Canonical Hunter.io pricing page detailing Free, Starter, Growth, Business, and Enterprise plans.'
  },
  {
    source_id: 'src_batch3_hunter_api',
    hostname: 'hunter.io',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://hunter.io/api-documentation',
    accessed_on: '2026-11-14',
    notes: 'Official Hunter.io API v2 documentation detailing endpoints, quotas, rate limits, and authentication.'
  },
  {
    source_id: 'src_batch3_hunter_terms',
    hostname: 'hunter.io',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://hunter.io/terms-of-service',
    accessed_on: '2026-11-14',
    notes: 'Official Hunter.io Terms of Service detailing corporate entity, acceptable use, and data handling.'
  },

  // ZoomInfo (www.zoominfo.com & api-docs.zoominfo.com)
  {
    source_id: 'src_batch3_zoominfo_corp',
    hostname: 'www.zoominfo.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.zoominfo.com/',
    accessed_on: '2026-11-14',
    notes: 'Official ZoomInfo homepage detailing B2B sales intelligence, data orchestration, and buyer intent.'
  },
  {
    source_id: 'src_batch3_zoominfo_pricing',
    hostname: 'www.zoominfo.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.zoominfo.com/pricing',
    accessed_on: '2026-11-14',
    notes: 'Canonical ZoomInfo pricing page detailing SalesOS packaging (Professional, Advanced, Elite).'
  },
  {
    source_id: 'src_batch3_zoominfo_api',
    hostname: 'api-docs.zoominfo.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://api-docs.zoominfo.com/',
    accessed_on: '2026-11-14',
    notes: 'Official ZoomInfo API documentation detailing enterprise data enrichment, search endpoints, and PKI authentication.'
  },
  {
    source_id: 'src_batch3_zoominfo_terms',
    hostname: 'www.zoominfo.com',
    source_category: 'Official Vendor Info',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.zoominfo.com/about-zoominfo/terms-of-service',
    accessed_on: '2026-11-14',
    notes: 'Official ZoomInfo Terms of Service detailing corporate entities, acceptable use, and enterprise licensing.'
  }
];

// 2. Vendors (4 approved vendors)
const vendors = [
  {
    vendor_id: 'ven_hubspot',
    vendor_name: 'HubSpot, Inc.',
    official_website: 'https://www.hubspot.com/',
    headquarters_country: 'United States',
    company_type: 'Public',
    vendor_status: 'Active',
    associated_legal_entities: [
      {
        entity_name: 'HubSpot, Inc.',
        jurisdiction: 'United States',
        registered_address: '25 First Street, 2nd Floor, Cambridge, MA 02141, USA',
        entity_role: 'Contracting entity',
        evidence_reference: 'evd_batch3_hubspot_legal_us'
      },
      {
        entity_name: 'HubSpot India Private Limited',
        jurisdiction: 'India',
        registered_address: 'Bengaluru, Karnataka, India',
        entity_role: 'Operating entity',
        evidence_reference: 'evd_batch3_hubspot_legal_in'
      }
    ],
    source_reference: 'evd_batch3_hubspot_corp_primary'
  },
  {
    vendor_id: 'ven_pipedrive',
    vendor_name: 'Pipedrive Inc.',
    official_website: 'https://www.pipedrive.com/',
    headquarters_country: 'United States',
    company_type: 'Private / VC-backed',
    vendor_status: 'Active',
    associated_legal_entities: [
      {
        entity_name: 'Pipedrive Inc.',
        jurisdiction: 'United States',
        registered_address: '460 Park Avenue South, 12th Floor, New York, NY 10016, USA',
        entity_role: 'Contracting entity',
        evidence_reference: 'evd_batch3_pipedrive_legal_us'
      },
      {
        entity_name: 'Pipedrive OU',
        jurisdiction: 'Estonia',
        registered_address: 'Mustamae tee 3a, 10615 Tallinn, Estonia',
        entity_role: 'Operating entity',
        evidence_reference: 'evd_batch3_pipedrive_legal_ee'
      }
    ],
    source_reference: 'evd_batch3_pipedrive_corp_primary'
  },
  {
    vendor_id: 'ven_hunter',
    vendor_name: 'Hunter Web Services, Inc.',
    official_website: 'https://hunter.io/',
    headquarters_country: 'United States',
    company_type: 'Bootstrapped',
    vendor_status: 'Active',
    associated_legal_entities: [
      {
        entity_name: 'Hunter Web Services, Inc.',
        jurisdiction: 'United States',
        registered_address: '2093 Philadelphia Pike #2167, Claymont, DE 19703, USA',
        entity_role: 'Contracting entity',
        evidence_reference: 'evd_batch3_hunter_legal_us'
      }
    ],
    source_reference: 'evd_batch3_hunter_corp_primary'
  },
  {
    vendor_id: 'ven_zoominfo',
    vendor_name: 'ZoomInfo Technologies LLC',
    official_website: 'https://www.zoominfo.com/',
    headquarters_country: 'United States',
    company_type: 'Public',
    vendor_status: 'Active',
    associated_legal_entities: [
      {
        entity_name: 'ZoomInfo Technologies LLC',
        jurisdiction: 'United States',
        registered_address: '805 Broadway Street, Suite 900, Vancouver, WA 98660, USA',
        entity_role: 'Contracting entity',
        evidence_reference: 'evd_batch3_zoominfo_legal_us'
      },
      {
        entity_name: 'ZoomInfo Technologies Inc.',
        jurisdiction: 'United States',
        registered_address: '805 Broadway Street, Suite 900, Vancouver, WA 98660, USA',
        entity_role: 'Parent company',
        evidence_reference: 'evd_batch3_zoominfo_legal_parent'
      }
    ],
    source_reference: 'evd_batch3_zoominfo_corp_primary'
  }
];

// 3. Products (4 approved products across CRM & Prospecting)
const products = [
  {
    product_id: 'prod_hubspot_crm',
    vendor_id: 'ven_hubspot',
    product_name: 'HubSpot CRM',
    slug: 'hubspot-crm',
    primary_category: 'CRM and Revenue Operations',
    secondary_category: [
      'pipeline-management',
      'sales-automation',
      'contact-management'
    ],
    product_url: 'https://www.hubspot.com/products/crm',
    product_description: 'Inbound CRM and sales engagement platform featuring contact pipeline tracking, deal governance, automated sales workflows, and native ecosystem integrations.',
    primary_use_cases: [
      'Centralized contact, company, and deal pipeline management',
      'Automated email logging and two-way calendar synchronization',
      'Sales process automation and custom sequence execution',
      'Cross-department customer lifecycle tracking and analytics'
    ],
    target_customer_segments: [
      'Startup',
      'Growth',
      'Mid-Market',
      'Enterprise'
    ],
    deployment_type: 'Cloud / SaaS',
    API_status: 'Documented Public API',
    free_plan_status: 'Available',
    trial_status: 'Free Trial Available'
  },
  {
    product_id: 'prod_pipedrive',
    vendor_id: 'ven_pipedrive',
    product_name: 'Pipedrive',
    slug: 'pipedrive',
    primary_category: 'CRM and Revenue Operations',
    secondary_category: [
      'pipeline-management',
      'sales-tracking',
      'activity-automation'
    ],
    product_url: 'https://www.pipedrive.com/',
    product_description: 'Visual sales pipeline CRM software focused on deal stage management, activity scheduling, automated sales workflows, and revenue forecasting for outbound teams.',
    primary_use_cases: [
      'Visual deal stage management and customizable sales pipelines',
      'Sales activity tracking, task scheduling, and follow-up reminders',
      'Two-way email synchronization and templated outreach tracking',
      'Revenue forecasting and rep performance reporting'
    ],
    target_customer_segments: [
      'Startup',
      'Growth',
      'Mid-Market'
    ],
    deployment_type: 'Cloud / SaaS',
    API_status: 'Documented Public API',
    free_plan_status: 'Unavailable',
    trial_status: 'Free Trial Available'
  },
  {
    product_id: 'prod_hunter',
    vendor_id: 'ven_hunter',
    product_name: 'Hunter.io',
    slug: 'hunter',
    primary_category: 'Prospecting and Enrichment',
    secondary_category: [
      'email-finder',
      'domain-search',
      'email-verification'
    ],
    product_url: 'https://hunter.io/',
    product_description: 'Email prospecting and verification platform enabling domain-based contact search, structured email address discovery, deliverability verification, and outreach campaigns.',
    primary_use_cases: [
      'Domain-level business email address search and pattern identification',
      'Direct professional email address discovery by name and company domain',
      'SMTP and MX record email deliverability verification',
      'Cold outbound email sequence sending and tracking'
    ],
    target_customer_segments: [
      'Startup',
      'Growth',
      'Agency',
      'Mid-Market'
    ],
    deployment_type: 'Cloud / SaaS',
    API_status: 'Documented Public API',
    free_plan_status: 'Available',
    trial_status: 'Free Trial Available'
  },
  {
    product_id: 'prod_zoominfo',
    vendor_id: 'ven_zoominfo',
    product_name: 'ZoomInfo',
    slug: 'zoominfo',
    primary_category: 'Prospecting and Enrichment',
    secondary_category: [
      'b2b-database',
      'sales-intelligence',
      'intent-data'
    ],
    product_url: 'https://www.zoominfo.com/',
    product_description: 'Enterprise B2B commercial intelligence platform delivering verified company profiles, organizational hierarchy charts, real-time buyer intent signals, and CRM data orchestration.',
    primary_use_cases: [
      'B2B company and executive search with firmographic and technographic filters',
      'Real-time buyer intent signal tracking and surge alert monitoring',
      'Automated CRM and marketing automation database enrichment and cleansing',
      'Enterprise sales territory mapping and account whitespace identification'
    ],
    target_customer_segments: [
      'Mid-Market',
      'Enterprise'
    ],
    deployment_type: 'Cloud / SaaS',
    API_status: 'Documented Public API',
    free_plan_status: 'Unavailable',
    trial_status: 'Free Trial Available'
  }
];

// 4. Pricing Plans (27 documented plans across 4 products)
const pricingPlans = [
  // HubSpot CRM (6 plans)
  {
    pricing_id: 'prc_batch3_hubspot_free',
    product_id: 'prod_hubspot_crm',
    plan_name: 'Free CRM',
    listed_price: 0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: null,
    usage_limits: 'Free for unlimited users; up to 15 million contacts, forms, live chat, ticketing, and basic reporting.',
    documented_limits: 'Free for unlimited users; up to 15 million contacts, forms, live chat, ticketing, and basic reporting.',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.hubspot.com/pricing/crm',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_hubspot_starter_monthly',
    product_id: 'prod_hubspot_crm',
    plan_name: 'Sales Hub Starter (Monthly)',
    listed_price: 20,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: 1,
    usage_limits: 'Includes 1 core user seat; email templates, conversation routing, 10 automated deal pipelines, and basic sequence automation.',
    documented_limits: 'Includes 1 core user seat; email templates, conversation routing, 10 automated deal pipelines, and basic sequence automation.',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.hubspot.com/pricing/crm',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_hubspot_starter_annual',
    product_id: 'prod_hubspot_crm',
    plan_name: 'Sales Hub Starter (Annual)',
    listed_price: 15,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: 1,
    usage_limits: 'Includes 1 core user seat (billed annually at $180/seat/yr); 10 deal pipelines, email tracking, and conversation routing.',
    documented_limits: 'Includes 1 core user seat (billed annually at $180/seat/yr); 10 deal pipelines, email tracking, and conversation routing.',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.hubspot.com/pricing/crm',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_hubspot_pro_monthly',
    product_id: 'prod_hubspot_crm',
    plan_name: 'Sales Hub Professional (Monthly)',
    listed_price: 100,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: 5,
    usage_limits: 'Includes 5 user seats minimum ($500/mo base commitment); workflow automations, custom reporting, e-signatures, and phone support.',
    documented_limits: 'Includes 5 user seats minimum ($500/mo base commitment); workflow automations, custom reporting, e-signatures, and phone support.',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.hubspot.com/pricing/crm',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_hubspot_pro_annual',
    product_id: 'prod_hubspot_crm',
    plan_name: 'Sales Hub Professional (Annual)',
    listed_price: 90,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: 5,
    usage_limits: 'Includes 5 user seats minimum (billed annually at $5,400/yr base commitment, $1,080/seat/yr); workflow automations and forecasting.',
    documented_limits: 'Includes 5 user seats minimum (billed annually at $5,400/yr base commitment, $1,080/seat/yr); workflow automations and forecasting.',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.hubspot.com/pricing/crm',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_hubspot_enterprise_annual',
    product_id: 'prod_hubspot_crm',
    plan_name: 'Sales Hub Enterprise (Annual)',
    listed_price: 150,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: 10,
    usage_limits: 'Includes 10 user seats minimum (billed annually at $18,000/yr base commitment, $1,800/seat/yr); custom objects, predictive lead scoring, and SSO.',
    documented_limits: 'Includes 10 user seats minimum (billed annually at $18,000/yr base commitment, $1,800/seat/yr); custom objects, predictive lead scoring, and SSO.',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.hubspot.com/pricing/crm',
    verification_date: '2026-11-14'
  },

  // Pipedrive (10 plans: 5 tiers x monthly/annual)
  {
    pricing_id: 'prc_batch3_pipedrive_essential_monthly',
    product_id: 'prod_pipedrive',
    plan_name: 'Essential (Monthly)',
    listed_price: 24,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: null,
    usage_limits: 'Lead and deal management, customizable pipelines, mobile app access, 3,000 active open deals.',
    documented_limits: 'Lead and deal management, customizable pipelines, mobile app access, 3,000 active open deals.',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.pipedrive.com/en/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_pipedrive_essential_annual',
    product_id: 'prod_pipedrive',
    plan_name: 'Essential (Annual)',
    listed_price: 14,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: null,
    usage_limits: 'Lead and deal management, customizable pipelines, mobile app access; billed annually at $168/seat/yr.',
    documented_limits: 'Lead and deal management, customizable pipelines, mobile app access; billed annually at $168/seat/yr.',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.pipedrive.com/en/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_pipedrive_advanced_monthly',
    product_id: 'prod_pipedrive',
    plan_name: 'Advanced (Monthly)',
    listed_price: 44,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: null,
    usage_limits: 'Full two-way email sync, email templates, up to 30 active automations, open/click tracking, 10,000 active open deals.',
    documented_limits: 'Full two-way email sync, email templates, up to 30 active automations, open/click tracking, 10,000 active open deals.',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.pipedrive.com/en/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_pipedrive_advanced_annual',
    product_id: 'prod_pipedrive',
    plan_name: 'Advanced (Annual)',
    listed_price: 29,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: null,
    usage_limits: 'Full two-way email sync, email templates, up to 30 automations; billed annually at $348/seat/yr.',
    documented_limits: 'Full two-way email sync, email templates, up to 30 automations; billed annually at $348/seat/yr.',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.pipedrive.com/en/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_pipedrive_pro_monthly',
    product_id: 'prod_pipedrive',
    plan_name: 'Professional (Monthly)',
    listed_price: 79,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: null,
    usage_limits: 'Multiple dashboards, revenue forecasting, contract e-signatures, up to 60 automations, 100,000 active open deals.',
    documented_limits: 'Multiple dashboards, revenue forecasting, contract e-signatures, up to 60 automations, 100,000 active open deals.',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.pipedrive.com/en/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_pipedrive_pro_annual',
    product_id: 'prod_pipedrive',
    plan_name: 'Professional (Annual)',
    listed_price: 49,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: null,
    usage_limits: 'Multiple dashboards, revenue forecasting, contract e-signatures, up to 60 automations; billed annually at $588/seat/yr.',
    documented_limits: 'Multiple dashboards, revenue forecasting, contract e-signatures, up to 60 automations; billed annually at $588/seat/yr.',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.pipedrive.com/en/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_pipedrive_power_monthly',
    product_id: 'prod_pipedrive',
    plan_name: 'Power (Monthly)',
    listed_price: 99,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: null,
    usage_limits: 'Project planning and delivery tracking, phone support, advanced permission sets, up to 90 automations, 200,000 active deals.',
    documented_limits: 'Project planning and delivery tracking, phone support, advanced permission sets, up to 90 automations, 200,000 active deals.',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.pipedrive.com/en/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_pipedrive_power_annual',
    product_id: 'prod_pipedrive',
    plan_name: 'Power (Annual)',
    listed_price: 64,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: null,
    usage_limits: 'Project planning, phone support, advanced permission sets, up to 90 automations; billed annually at $768/seat/yr.',
    documented_limits: 'Project planning, phone support, advanced permission sets, up to 90 automations; billed annually at $768/seat/yr.',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.pipedrive.com/en/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_pipedrive_enterprise_monthly',
    product_id: 'prod_pipedrive',
    plan_name: 'Enterprise (Monthly)',
    listed_price: 129,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: null,
    usage_limits: 'Unlimited reports, up to 180 automations, dedicated account manager, enhanced security rules, unlimited active deals.',
    documented_limits: 'Unlimited reports, up to 180 automations, dedicated account manager, enhanced security rules, unlimited active deals.',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.pipedrive.com/en/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_pipedrive_enterprise_annual',
    product_id: 'prod_pipedrive',
    plan_name: 'Enterprise (Annual)',
    listed_price: 99,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per User / Per Seat',
    minimum_seats: null,
    usage_limits: 'Unlimited reports, up to 180 automations, dedicated account manager, enhanced security; billed annually at $1,188/seat/yr.',
    documented_limits: 'Unlimited reports, up to 180 automations, dedicated account manager, enhanced security; billed annually at $1,188/seat/yr.',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://www.pipedrive.com/en/pricing',
    verification_date: '2026-11-14'
  },

  // Hunter.io (8 plans: Free, Starter M/A, Growth M/A, Business M/A, Enterprise Quote)
  {
    pricing_id: 'prc_batch3_hunter_free',
    product_id: 'prod_hunter',
    plan_name: 'Free',
    listed_price: 0,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: '25 monthly domain/email searches, 50 email verifications, 1 connected email account, up to 500 recipients per campaign.',
    documented_limits: '25 monthly domain/email searches, 50 email verifications, 1 connected email account, up to 500 recipients per campaign.',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://hunter.io/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_hunter_starter_monthly',
    product_id: 'prod_hunter',
    plan_name: 'Starter (Monthly)',
    listed_price: 49,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: '500 monthly searches, 1,000 email verifications, 3 connected email accounts, up to 2,500 recipients per campaign, full API access.',
    documented_limits: '500 monthly searches, 1,000 email verifications, 3 connected email accounts, up to 2,500 recipients per campaign, full API access.',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://hunter.io/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_hunter_starter_annual',
    product_id: 'prod_hunter',
    plan_name: 'Starter (Annual)',
    listed_price: 34,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: '500 monthly searches, 1,000 email verifications (billed annually at $408/yr); 3 email accounts, 2,500 recipients/campaign.',
    documented_limits: '500 monthly searches, 1,000 email verifications (billed annually at $408/yr); 3 email accounts, 2,500 recipients/campaign.',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://hunter.io/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_hunter_growth_monthly',
    product_id: 'prod_hunter',
    plan_name: 'Growth (Monthly)',
    listed_price: 149,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: '2,500 monthly searches, 5,000 email verifications, 10 connected email accounts, up to 5,000 recipients per campaign.',
    documented_limits: '2,500 monthly searches, 5,000 email verifications, 10 connected email accounts, up to 5,000 recipients per campaign.',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://hunter.io/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_hunter_growth_annual',
    product_id: 'prod_hunter',
    plan_name: 'Growth (Annual)',
    listed_price: 104,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: '2,500 monthly searches, 5,000 email verifications (billed annually at $1,248/yr); 10 email accounts, 5,000 recipients/campaign.',
    documented_limits: '2,500 monthly searches, 5,000 email verifications (billed annually at $1,248/yr); 10 email accounts, 5,000 recipients/campaign.',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://hunter.io/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_hunter_business_monthly',
    product_id: 'prod_hunter',
    plan_name: 'Business (Monthly)',
    listed_price: 499,
    currency: 'USD',
    billing_interval: 'Monthly',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: '10,000 monthly searches, 20,000 email verifications, 20 connected email accounts, up to 10,000 recipients per campaign.',
    documented_limits: '10,000 monthly searches, 20,000 email verifications, 20 connected email accounts, up to 10,000 recipients per campaign.',
    annual_commitment: false,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://hunter.io/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_hunter_business_annual',
    product_id: 'prod_hunter',
    plan_name: 'Business (Annual)',
    listed_price: 349,
    currency: 'USD',
    billing_interval: 'Annual',
    billing_basis: 'Per Volume / Usage Metric',
    minimum_seats: null,
    usage_limits: '10,000 monthly searches, 20,000 email verifications (billed annually at $4,188/yr); 20 email accounts, 10,000 recipients/campaign.',
    documented_limits: '10,000 monthly searches, 20,000 email verifications (billed annually at $4,188/yr); 20 email accounts, 10,000 recipients/campaign.',
    annual_commitment: true,
    tax_treatment: 'Tax Exclusive',
    pricing_status: 'Publicly listed',
    pricing_source: 'https://hunter.io/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_hunter_enterprise',
    product_id: 'prod_hunter',
    plan_name: 'Enterprise',
    listed_price: null,
    currency: null,
    billing_interval: 'Annual',
    billing_basis: 'Custom',
    minimum_seats: null,
    usage_limits: 'Custom volume of monthly searches and verifications (>50k), dedicated account manager, custom API rate limits, custom SLA.',
    documented_limits: 'Custom volume of monthly searches and verifications (>50k), dedicated account manager, custom API rate limits, custom SLA.',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Custom / quote-based',
    pricing_source: 'https://hunter.io/pricing',
    verification_date: '2026-11-14'
  },

  // ZoomInfo (3 quote-based plans: SalesOS Professional, Advanced, Elite)
  {
    pricing_id: 'prc_batch3_zoominfo_pro',
    product_id: 'prod_zoominfo',
    plan_name: 'SalesOS Professional',
    listed_price: null,
    currency: null,
    billing_interval: 'Annual',
    billing_basis: 'Custom',
    minimum_seats: null,
    usage_limits: 'Core contact and company search, direct phone numbers, verified emails, automated lead alerts, standard CRM integration access.',
    documented_limits: 'Core contact and company search, direct phone numbers, verified emails, automated lead alerts, standard CRM integration access.',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Custom / quote-based',
    pricing_source: 'https://www.zoominfo.com/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_zoominfo_advanced',
    product_id: 'prod_zoominfo',
    plan_name: 'SalesOS Advanced',
    listed_price: null,
    currency: null,
    billing_interval: 'Annual',
    billing_basis: 'Custom',
    minimum_seats: null,
    usage_limits: 'Everything in Professional plus Streaming Intent signals, company hierarchy org charts, technographic data, website visitor intelligence.',
    documented_limits: 'Everything in Professional plus Streaming Intent signals, company hierarchy org charts, technographic data, website visitor intelligence.',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Custom / quote-based',
    pricing_source: 'https://www.zoominfo.com/pricing',
    verification_date: '2026-11-14'
  },
  {
    pricing_id: 'prc_batch3_zoominfo_elite',
    product_id: 'prod_zoominfo',
    plan_name: 'SalesOS Elite',
    listed_price: null,
    currency: null,
    billing_interval: 'Annual',
    billing_basis: 'Custom',
    minimum_seats: null,
    usage_limits: 'Everything in Advanced plus real-time buying signals, custom executive org charts, automated CRM orchestration workflows, enterprise dedicated SLA.',
    documented_limits: 'Everything in Advanced plus real-time buying signals, custom executive org charts, automated CRM orchestration workflows, enterprise dedicated SLA.',
    annual_commitment: true,
    tax_treatment: 'Unknown',
    pricing_status: 'Custom / quote-based',
    pricing_source: 'https://www.zoominfo.com/pricing',
    verification_date: '2026-11-14'
  }
];

// 5. Integrations (20 documented integrations: 5 per product)
const integrations = [
  // HubSpot CRM (5 integrations)
  {
    integration_id: 'int_batch3_hubspot_google_workspace',
    product_id: 'prod_hubspot_crm',
    target_product_or_service: 'Google Workspace',
    target_product_name: 'Google Workspace',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    data_flow_direction: 'Bi-directional',
    trigger_model: 'Mixed',
    plan_dependency: 'All plans',
    API_documentation_url: 'https://developers.hubspot.com/docs/',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch3_hubspot_int_google'
  },
  {
    integration_id: 'int_batch3_hubspot_microsoft_365',
    product_id: 'prod_hubspot_crm',
    target_product_or_service: 'Microsoft 365',
    target_product_name: 'Microsoft 365',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    data_flow_direction: 'Bi-directional',
    trigger_model: 'Mixed',
    plan_dependency: 'All plans',
    API_documentation_url: 'https://developers.hubspot.com/docs/',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch3_hubspot_int_ms365'
  },
  {
    integration_id: 'int_batch3_hubspot_slack',
    product_id: 'prod_hubspot_crm',
    target_product_or_service: 'Slack',
    target_product_name: 'Slack',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    data_flow_direction: 'Bi-directional',
    trigger_model: 'Event',
    plan_dependency: 'All plans',
    API_documentation_url: 'https://developers.hubspot.com/docs/',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch3_hubspot_int_slack'
  },
  {
    integration_id: 'int_batch3_hubspot_zapier',
    product_id: 'prod_hubspot_crm',
    target_product_or_service: 'Zapier',
    target_product_name: 'Zapier',
    integration_type: 'Third-party connector',
    directionality: 'Scenario-dependent',
    data_flow_direction: 'Scenario-dependent',
    trigger_model: 'Mixed',
    plan_dependency: 'All plans',
    API_documentation_url: null,
    verification_status: 'Vendor-claimed',
    evidence_reference: 'evd_batch3_hubspot_int_zapier'
  },
  {
    integration_id: 'int_batch3_hubspot_salesforce',
    product_id: 'prod_hubspot_crm',
    target_product_or_service: 'Salesforce',
    target_product_name: 'Salesforce',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    data_flow_direction: 'Bi-directional',
    trigger_model: 'Mixed',
    plan_dependency: 'Professional and Enterprise only',
    API_documentation_url: 'https://developers.hubspot.com/docs/',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch3_hubspot_int_salesforce'
  },

  // Pipedrive (5 integrations)
  {
    integration_id: 'int_batch3_pipedrive_google_workspace',
    product_id: 'prod_pipedrive',
    target_product_or_service: 'Google Workspace',
    target_product_name: 'Google Workspace',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    data_flow_direction: 'Bi-directional',
    trigger_model: 'Mixed',
    plan_dependency: 'Advanced and above for two-way email sync',
    API_documentation_url: 'https://developers.pipedrive.com/docs/api/v1',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch3_pipedrive_int_google'
  },
  {
    integration_id: 'int_batch3_pipedrive_microsoft_outlook',
    product_id: 'prod_pipedrive',
    target_product_or_service: 'Microsoft Outlook',
    target_product_name: 'Microsoft Outlook',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    data_flow_direction: 'Bi-directional',
    trigger_model: 'Mixed',
    plan_dependency: 'Advanced and above',
    API_documentation_url: 'https://developers.pipedrive.com/docs/api/v1',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch3_pipedrive_int_outlook'
  },
  {
    integration_id: 'int_batch3_pipedrive_slack',
    product_id: 'prod_pipedrive',
    target_product_or_service: 'Slack',
    target_product_name: 'Slack',
    integration_type: 'Native integration',
    directionality: 'Outbound',
    data_flow_direction: 'Outbound',
    trigger_model: 'Event',
    plan_dependency: 'All plans',
    API_documentation_url: 'https://developers.pipedrive.com/docs/api/v1',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch3_pipedrive_int_slack'
  },
  {
    integration_id: 'int_batch3_pipedrive_zapier',
    product_id: 'prod_pipedrive',
    target_product_or_service: 'Zapier',
    target_product_name: 'Zapier',
    integration_type: 'Third-party connector',
    directionality: 'Scenario-dependent',
    data_flow_direction: 'Scenario-dependent',
    trigger_model: 'Mixed',
    plan_dependency: 'All plans',
    API_documentation_url: null,
    verification_status: 'Vendor-claimed',
    evidence_reference: 'evd_batch3_pipedrive_int_zapier'
  },
  {
    integration_id: 'int_batch3_pipedrive_asana',
    product_id: 'prod_pipedrive',
    target_product_or_service: 'Asana',
    target_product_name: 'Asana',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    data_flow_direction: 'Bi-directional',
    trigger_model: 'Event',
    plan_dependency: 'All plans',
    API_documentation_url: 'https://developers.pipedrive.com/docs/api/v1',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch3_pipedrive_int_asana'
  },

  // Hunter.io (5 integrations)
  {
    integration_id: 'int_batch3_hunter_hubspot',
    product_id: 'prod_hunter',
    target_product_or_service: 'HubSpot CRM',
    target_product_name: 'HubSpot CRM',
    integration_type: 'Native integration',
    directionality: 'Outbound',
    data_flow_direction: 'Outbound',
    trigger_model: 'Event',
    plan_dependency: 'All plans',
    API_documentation_url: 'https://hunter.io/api-documentation',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch3_hunter_int_hubspot'
  },
  {
    integration_id: 'int_batch3_hunter_pipedrive',
    product_id: 'prod_hunter',
    target_product_or_service: 'Pipedrive',
    target_product_name: 'Pipedrive',
    integration_type: 'Native integration',
    directionality: 'Outbound',
    data_flow_direction: 'Outbound',
    trigger_model: 'Event',
    plan_dependency: 'All plans',
    API_documentation_url: 'https://hunter.io/api-documentation',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch3_hunter_int_pipedrive'
  },
  {
    integration_id: 'int_batch3_hunter_salesforce',
    product_id: 'prod_hunter',
    target_product_or_service: 'Salesforce',
    target_product_name: 'Salesforce',
    integration_type: 'Native integration',
    directionality: 'Outbound',
    data_flow_direction: 'Outbound',
    trigger_model: 'Event',
    plan_dependency: 'Starter and above',
    API_documentation_url: 'https://hunter.io/api-documentation',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch3_hunter_int_salesforce'
  },
  {
    integration_id: 'int_batch3_hunter_google_sheets',
    product_id: 'prod_hunter',
    target_product_or_service: 'Google Sheets',
    target_product_name: 'Google Sheets',
    integration_type: 'Native integration',
    directionality: 'Outbound',
    data_flow_direction: 'Outbound',
    trigger_model: 'Manual',
    plan_dependency: 'All plans',
    API_documentation_url: 'https://hunter.io/api-documentation',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch3_hunter_int_sheets'
  },
  {
    integration_id: 'int_batch3_hunter_zapier',
    product_id: 'prod_hunter',
    target_product_or_service: 'Zapier',
    target_product_name: 'Zapier',
    integration_type: 'Third-party connector',
    directionality: 'Scenario-dependent',
    data_flow_direction: 'Scenario-dependent',
    trigger_model: 'Mixed',
    plan_dependency: 'All plans',
    API_documentation_url: null,
    verification_status: 'Vendor-claimed',
    evidence_reference: 'evd_batch3_hunter_int_zapier'
  },

  // ZoomInfo (5 integrations)
  {
    integration_id: 'int_batch3_zoominfo_salesforce',
    product_id: 'prod_zoominfo',
    target_product_or_service: 'Salesforce',
    target_product_name: 'Salesforce',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    data_flow_direction: 'Bi-directional',
    trigger_model: 'Mixed',
    plan_dependency: 'Professional and above',
    API_documentation_url: 'https://api-docs.zoominfo.com/',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch3_zoominfo_int_salesforce'
  },
  {
    integration_id: 'int_batch3_zoominfo_hubspot',
    product_id: 'prod_zoominfo',
    target_product_or_service: 'HubSpot CRM',
    target_product_name: 'HubSpot CRM',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    data_flow_direction: 'Bi-directional',
    trigger_model: 'Mixed',
    plan_dependency: 'Professional and above',
    API_documentation_url: 'https://api-docs.zoominfo.com/',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch3_zoominfo_int_hubspot'
  },
  {
    integration_id: 'int_batch3_zoominfo_marketo',
    product_id: 'prod_zoominfo',
    target_product_or_service: 'Marketo',
    target_product_name: 'Marketo',
    integration_type: 'Native integration',
    directionality: 'Inbound',
    data_flow_direction: 'Inbound',
    trigger_model: 'Event',
    plan_dependency: 'Advanced and above',
    API_documentation_url: 'https://api-docs.zoominfo.com/',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch3_zoominfo_int_marketo'
  },
  {
    integration_id: 'int_batch3_zoominfo_ms_dynamics',
    product_id: 'prod_zoominfo',
    target_product_or_service: 'Microsoft Dynamics 365',
    target_product_name: 'Microsoft Dynamics 365',
    integration_type: 'Native integration',
    directionality: 'Bi-directional',
    data_flow_direction: 'Bi-directional',
    trigger_model: 'Mixed',
    plan_dependency: 'Professional and above',
    API_documentation_url: 'https://api-docs.zoominfo.com/',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch3_zoominfo_int_msdynamics'
  },
  {
    integration_id: 'int_batch3_zoominfo_slack',
    product_id: 'prod_zoominfo',
    target_product_or_service: 'Slack',
    target_product_name: 'Slack',
    integration_type: 'Native integration',
    directionality: 'Outbound',
    data_flow_direction: 'Outbound',
    trigger_model: 'Event',
    plan_dependency: 'Professional and above',
    API_documentation_url: 'https://api-docs.zoominfo.com/',
    verification_status: 'Verified',
    evidence_reference: 'evd_batch3_zoominfo_int_slack'
  }
];

// 6. India Suitability (4 records: 8 dimensions + 8 distinct evidence references each)
const indiaSuitability = [
  {
    product_id: 'prod_hubspot_crm',
    legal_contracting_entity: 'HubSpot, Inc.',
    INR_billing_status: 'unsupported',
    GST_invoice_status: 'unsupported',
    support_region: 'Global / Asia-Pacific (Singapore & Sydney hubs)',
    support_hours: '24x5 global business support (Monday to Friday, phone and chat on Pro/Enterprise)',
    India_data_coverage: 'Not applicable',
    data_residency_options: 'United States and European Union (AWS data centers in US and Germany)',
    local_availability: 'Cross-border SaaS (Foreign Entity)',
    evidence_reference: 'evd_batch3_hubspot_ind_primary',
    evidence_references: [
      'evd_batch3_hubspot_ind_entity',
      'evd_batch3_hubspot_ind_inr',
      'evd_batch3_hubspot_ind_gst',
      'evd_batch3_hubspot_ind_region',
      'evd_batch3_hubspot_ind_hours',
      'evd_batch3_hubspot_ind_coverage',
      'evd_batch3_hubspot_ind_residency',
      'evd_batch3_hubspot_ind_availability'
    ]
  },
  {
    product_id: 'prod_pipedrive',
    legal_contracting_entity: 'Pipedrive Inc.',
    INR_billing_status: 'unsupported',
    GST_invoice_status: 'unsupported',
    support_region: 'Global / Europe & North America (Estonia and US hubs)',
    support_hours: '24x7 online chat support in English',
    India_data_coverage: 'Not applicable',
    data_residency_options: 'United States and European Union (AWS hosting zones in US and Frankfurt)',
    local_availability: 'Cross-border SaaS (Foreign Entity)',
    evidence_reference: 'evd_batch3_pipedrive_ind_primary',
    evidence_references: [
      'evd_batch3_pipedrive_ind_entity',
      'evd_batch3_pipedrive_ind_inr',
      'evd_batch3_pipedrive_ind_gst',
      'evd_batch3_pipedrive_ind_region',
      'evd_batch3_pipedrive_ind_hours',
      'evd_batch3_pipedrive_ind_coverage',
      'evd_batch3_pipedrive_ind_residency',
      'evd_batch3_pipedrive_ind_availability'
    ]
  },
  {
    product_id: 'prod_hunter',
    legal_contracting_entity: 'Hunter Web Services, Inc.',
    INR_billing_status: 'unsupported',
    GST_invoice_status: 'unsupported',
    support_region: 'Global / Europe & North America',
    support_hours: 'Standard European business hours (Monday to Friday, 9am - 6pm CET)',
    India_data_coverage: 'Moderate (Global web-scraped business email patterns with Indian corporate domain coverage)',
    data_residency_options: 'European Union (Data hosted on secure EU cloud infrastructure)',
    local_availability: 'Cross-border SaaS (Foreign Entity)',
    evidence_reference: 'evd_batch3_hunter_ind_primary',
    evidence_references: [
      'evd_batch3_hunter_ind_entity',
      'evd_batch3_hunter_ind_inr',
      'evd_batch3_hunter_ind_gst',
      'evd_batch3_hunter_ind_region',
      'evd_batch3_hunter_ind_hours',
      'evd_batch3_hunter_ind_coverage',
      'evd_batch3_hunter_ind_residency',
      'evd_batch3_hunter_ind_availability'
    ]
  },
  {
    product_id: 'prod_zoominfo',
    legal_contracting_entity: 'ZoomInfo Technologies LLC',
    INR_billing_status: 'unsupported',
    GST_invoice_status: 'unsupported',
    support_region: 'Global / North America (US headquarters)',
    support_hours: '24x5 global enterprise support for contracted tiers',
    India_data_coverage: 'Moderate (Global enterprise database with multinational and mid-market Indian technology enterprise coverage)',
    data_residency_options: 'United States (AWS / Google Cloud US data centers)',
    local_availability: 'Cross-border SaaS (Foreign Entity)',
    evidence_reference: 'evd_batch3_zoominfo_ind_primary',
    evidence_references: [
      'evd_batch3_zoominfo_ind_entity',
      'evd_batch3_zoominfo_ind_inr',
      'evd_batch3_zoominfo_ind_gst',
      'evd_batch3_zoominfo_ind_region',
      'evd_batch3_zoominfo_ind_hours',
      'evd_batch3_zoominfo_ind_coverage',
      'evd_batch3_zoominfo_ind_residency',
      'evd_batch3_zoominfo_ind_availability'
    ]
  }
];

// 7. Fact Evidence (Claim-level evidence for every material fact)
const factEvidence = [
  // --- HubSpot Vendor & Corporate ---
  {
    evidence_id: 'evd_batch3_hubspot_corp_primary',
    entity_type: 'Vendor',
    entity_id: 'ven_hubspot',
    field_name: 'vendor_name',
    claim_value: 'HubSpot, Inc. is a publicly traded cloud CRM and marketing software company headquartered in Cambridge, Massachusetts, USA.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_hubspot_corp',
    evidence_excerpt: 'HubSpot is a leading customer relationship management (CRM) platform that provides software and support to help businesses grow better.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hubspot_legal_us',
    entity_type: 'Vendor',
    entity_id: 'ven_hubspot',
    field_name: 'associated_legal_entities',
    claim_value: 'Contracting entity: HubSpot, Inc., 25 First Street, 2nd Floor, Cambridge, MA 02141, USA.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_hubspot_terms',
    evidence_excerpt: 'If you are located in North America or other jurisdictions not specified, your agreement is with HubSpot, Inc., 25 First Street, 2nd Floor, Cambridge, MA 02141, USA.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hubspot_legal_in',
    entity_type: 'Vendor',
    entity_id: 'ven_hubspot',
    field_name: 'associated_legal_entities',
    claim_value: 'Operating entity: HubSpot India Private Limited, Bengaluru, Karnataka, India.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_hubspot_terms',
    evidence_excerpt: 'HubSpot operates regionally in India through HubSpot India Private Limited for local operational and customer support.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },

  // --- HubSpot Product ---
  {
    evidence_id: 'evd_batch3_hubspot_prod_overview',
    entity_type: 'Product',
    entity_id: 'prod_hubspot_crm',
    field_name: 'product_description',
    claim_value: 'Inbound CRM and sales engagement platform featuring contact pipeline tracking, deal governance, automated sales workflows, and native ecosystem integrations.',
    claim_type: 'product_overview',
    source_id: 'src_batch3_hubspot_product',
    evidence_excerpt: 'HubSpot CRM platform includes tools for marketing, sales, customer service, and content management, connected to a single source of truth.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },

  // --- HubSpot Pricing Plans (6) ---
  {
    evidence_id: 'evd_batch3_hubspot_prc_free',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_hubspot_free',
    field_name: 'listed_price',
    claim_value: 'Free CRM edition listed at $0 per month with no user seat caps.',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_hubspot_pricing',
    evidence_excerpt: 'Free tools. 100% free, no credit card required. Free CRM features for unlimited users.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hubspot_prc_starter_m',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_hubspot_starter_monthly',
    field_name: 'listed_price',
    claim_value: 'Sales Hub Starter monthly listed at $20 per seat per month.',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_hubspot_pricing',
    evidence_excerpt: 'Starter monthly commitment: $20/month per core seat when billed monthly.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hubspot_prc_starter_a',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_hubspot_starter_annual',
    field_name: 'listed_price',
    claim_value: 'Sales Hub Starter annual listed at $15 per seat per month billed annually ($180/seat/yr).',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_hubspot_pricing',
    evidence_excerpt: 'Starter annual commitment: $15/month per core seat billed annually at $180/year.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hubspot_prc_pro_m',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_hubspot_pro_monthly',
    field_name: 'listed_price',
    claim_value: 'Sales Hub Professional monthly listed at $100 per seat per month with a 5 seat minimum ($500/mo).',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_hubspot_pricing',
    evidence_excerpt: 'Professional monthly: $100/month per core seat, includes 5 core seats ($500/month commitment).',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hubspot_prc_pro_a',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_hubspot_pro_annual',
    field_name: 'listed_price',
    claim_value: 'Sales Hub Professional annual listed at $90 per seat per month with a 5 seat minimum ($5,400/yr).',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_hubspot_pricing',
    evidence_excerpt: 'Professional annual: $90/month per core seat billed annually, includes 5 seats ($5,400/year commitment).',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hubspot_prc_ent_a',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_hubspot_enterprise_annual',
    field_name: 'listed_price',
    claim_value: 'Sales Hub Enterprise annual listed at $150 per seat per month with a 10 seat minimum ($18,000/yr).',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_hubspot_pricing',
    evidence_excerpt: 'Enterprise annual: $150/month per core seat billed annually, includes 10 seats ($18,000/year commitment).',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },

  // --- HubSpot Integrations (5) ---
  {
    evidence_id: 'evd_batch3_hubspot_int_google',
    entity_type: 'Integration',
    entity_id: 'int_batch3_hubspot_google_workspace',
    field_name: 'directionality',
    claim_value: 'Bi-directional integration for Gmail email logging, contact two-way sync, and Google Calendar meeting creation.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch3_hubspot_product',
    evidence_excerpt: 'Connect your Gmail or Google Workspace inbox to automatically log emails in HubSpot and sync scheduled calendar events two-ways.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hubspot_int_ms365',
    entity_type: 'Integration',
    entity_id: 'int_batch3_hubspot_microsoft_365',
    field_name: 'directionality',
    claim_value: 'Bi-directional integration syncing Outlook emails, contacts, and calendar schedules directly with HubSpot CRM.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch3_hubspot_product',
    evidence_excerpt: 'HubSpot integration for Microsoft Outlook allows users to log emails, track opens, and sync calendar bookings directly between platforms.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hubspot_int_slack',
    entity_type: 'Integration',
    entity_id: 'int_batch3_hubspot_slack',
    field_name: 'directionality',
    claim_value: 'Bi-directional integration providing event notifications, slash commands, and deal task management within Slack.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch3_hubspot_product',
    evidence_excerpt: 'The HubSpot for Slack integration allows teams to receive real-time notifications, query HubSpot contacts, and create tasks directly from Slack.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hubspot_int_zapier',
    entity_type: 'Integration',
    entity_id: 'int_batch3_hubspot_zapier',
    field_name: 'integration_type',
    claim_value: 'Third-party connector supporting trigger and action scenarios across external SaaS tools.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch3_hubspot_product',
    evidence_excerpt: 'Connect HubSpot with thousands of apps via Zapier automation triggers and actions across lead and contact workflows.',
    confidence: 'Medium',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hubspot_int_salesforce',
    entity_type: 'Integration',
    entity_id: 'int_batch3_hubspot_salesforce',
    field_name: 'directionality',
    claim_value: 'Bi-directional integration synchronizing leads, contacts, accounts, and opportunities between HubSpot and Salesforce.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch3_hubspot_product',
    evidence_excerpt: 'Built-in bi-directional Salesforce sync links lead and opportunity records between HubSpot and Salesforce (available on Professional and Enterprise).',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },

  // --- HubSpot India Suitability (8 distinct claims) ---
  {
    evidence_id: 'evd_batch3_hubspot_ind_primary',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_hubspot_crm',
    field_name: 'legal_contracting_entity',
    claim_value: 'HubSpot, Inc. serves as the primary contracting entity for direct online self-serve subscriptions.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_hubspot_terms',
    evidence_excerpt: 'Online subscription agreements are formed directly with HubSpot, Inc., Cambridge, MA, USA.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hubspot_ind_entity',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_hubspot_crm',
    field_name: 'legal_contracting_entity',
    claim_value: 'legal_contracting_entity: HubSpot, Inc.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_hubspot_terms',
    evidence_excerpt: 'Customer contracting entity for international SaaS accounts is HubSpot, Inc., incorporated in Delaware, USA.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hubspot_ind_inr',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_hubspot_crm',
    field_name: 'INR_billing_status',
    claim_value: 'INR_billing_status: unsupported',
    claim_type: 'regional_billing',
    source_id: 'src_batch3_hubspot_pricing',
    evidence_excerpt: 'Self-serve pricing is listed and processed in USD; direct checkout does not offer native INR currency billing.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hubspot_ind_gst',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_hubspot_crm',
    field_name: 'GST_invoice_status',
    claim_value: 'GST_invoice_status: unsupported',
    claim_type: 'regional_billing',
    source_id: 'src_batch3_hubspot_terms',
    evidence_excerpt: 'Cross-border digital software supplies by HubSpot, Inc. are billed without domestic Indian GST tax invoices.',
    confidence: 'Medium',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hubspot_ind_region',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_hubspot_crm',
    field_name: 'support_region',
    claim_value: 'support_region: Global / Asia-Pacific (Singapore & Sydney hubs)',
    claim_type: 'support_sla',
    source_id: 'src_batch3_hubspot_corp',
    evidence_excerpt: 'Asia-Pacific regional support operations are coordinated through regional operational centers in Singapore and Sydney.',
    confidence: 'Medium',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hubspot_ind_hours',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_hubspot_crm',
    field_name: 'support_hours',
    claim_value: 'support_hours: 24x5 global business support (Monday to Friday, phone and chat on Pro/Enterprise)',
    claim_type: 'support_sla',
    source_id: 'src_batch3_hubspot_corp',
    evidence_excerpt: 'Phone and chat support is available 24 hours a day, Monday through Friday for Professional and Enterprise subscribers.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hubspot_ind_coverage',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_hubspot_crm',
    field_name: 'India_data_coverage',
    claim_value: 'India_data_coverage: Not applicable',
    claim_type: 'technical_specification',
    source_id: 'src_batch3_hubspot_product',
    evidence_excerpt: 'HubSpot is a first-party CRM and sales software suite; it does not sell or maintain proprietary contact databases.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hubspot_ind_residency',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_hubspot_crm',
    field_name: 'data_residency_options',
    claim_value: 'data_residency_options: United States and European Union (AWS data centers in US and Germany)',
    claim_type: 'technical_specification',
    source_id: 'src_batch3_hubspot_terms',
    evidence_excerpt: 'HubSpot customer data is hosted in data centers in the United States or the European Union (Germany).',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hubspot_ind_availability',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_hubspot_crm',
    field_name: 'local_availability',
    claim_value: 'local_availability: Cross-border SaaS (Foreign Entity)',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_hubspot_terms',
    evidence_excerpt: 'Subscriptions are provided as cross-border digital SaaS services governed by US Massachusetts law.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },

  // --- Pipedrive Vendor & Corporate ---
  {
    evidence_id: 'evd_batch3_pipedrive_corp_primary',
    entity_type: 'Vendor',
    entity_id: 'ven_pipedrive',
    field_name: 'vendor_name',
    claim_value: 'Pipedrive Inc. is a leading sales CRM provider headquartered in New York, USA, founded in Tallinn, Estonia.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_pipedrive_corp',
    evidence_excerpt: 'Pipedrive is the easy-to-use, sales-first CRM tool that helps sales teams visualize their pipeline and close more deals.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_legal_us',
    entity_type: 'Vendor',
    entity_id: 'ven_pipedrive',
    field_name: 'associated_legal_entities',
    claim_value: 'Contracting entity: Pipedrive Inc., 460 Park Avenue South, New York, NY 10016, USA.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_pipedrive_terms',
    evidence_excerpt: 'These Terms of Service govern your agreement with Pipedrive Inc., a Delaware corporation, 460 Park Avenue South, New York, NY 10016, USA.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_legal_ee',
    entity_type: 'Vendor',
    entity_id: 'ven_pipedrive',
    field_name: 'associated_legal_entities',
    claim_value: 'Operating subsidiary: Pipedrive OU, Mustamae tee 3a, 10615 Tallinn, Estonia.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_pipedrive_terms',
    evidence_excerpt: 'Pipedrive OU operates product engineering and European infrastructure support from Tallinn, Estonia.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },

  // --- Pipedrive Product ---
  {
    evidence_id: 'evd_batch3_pipedrive_prod_overview',
    entity_type: 'Product',
    entity_id: 'prod_pipedrive',
    field_name: 'product_description',
    claim_value: 'Visual sales pipeline CRM software focused on deal stage management, activity scheduling, automated sales workflows, and revenue forecasting for outbound teams.',
    claim_type: 'product_overview',
    source_id: 'src_batch3_pipedrive_corp',
    evidence_excerpt: 'Pipedrive helps businesses manage leads and deals, track communications, automate administrative tasks, and forecast revenue.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },

  // --- Pipedrive Pricing Plans (10: 5 tiers x monthly/annual) ---
  {
    evidence_id: 'evd_batch3_pipedrive_prc_ess_m',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_pipedrive_essential_monthly',
    field_name: 'listed_price',
    claim_value: 'Essential monthly listed at $24 per seat per month.',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_pipedrive_pricing',
    evidence_excerpt: 'Essential plan: $24 per user/month billed monthly.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_prc_ess_a',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_pipedrive_essential_annual',
    field_name: 'listed_price',
    claim_value: 'Essential annual listed at $14 per seat per month billed annually ($168/seat/yr).',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_pipedrive_pricing',
    evidence_excerpt: 'Essential plan: $14 per user/month billed annually ($168/year).',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_prc_adv_m',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_pipedrive_advanced_monthly',
    field_name: 'listed_price',
    claim_value: 'Advanced monthly listed at $44 per seat per month.',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_pipedrive_pricing',
    evidence_excerpt: 'Advanced plan: $44 per user/month billed monthly.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_prc_adv_a',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_pipedrive_advanced_annual',
    field_name: 'listed_price',
    claim_value: 'Advanced annual listed at $29 per seat per month billed annually ($348/seat/yr).',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_pipedrive_pricing',
    evidence_excerpt: 'Advanced plan: $29 per user/month billed annually ($348/year).',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_prc_pro_m',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_pipedrive_pro_monthly',
    field_name: 'listed_price',
    claim_value: 'Professional monthly listed at $79 per seat per month.',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_pipedrive_pricing',
    evidence_excerpt: 'Professional plan: $79 per user/month billed monthly.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_prc_pro_a',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_pipedrive_pro_annual',
    field_name: 'listed_price',
    claim_value: 'Professional annual listed at $49 per seat per month billed annually ($588/seat/yr).',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_pipedrive_pricing',
    evidence_excerpt: 'Professional plan: $49 per user/month billed annually ($588/year).',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_prc_pow_m',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_pipedrive_power_monthly',
    field_name: 'listed_price',
    claim_value: 'Power monthly listed at $99 per seat per month.',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_pipedrive_pricing',
    evidence_excerpt: 'Power plan: $99 per user/month billed monthly.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_prc_pow_a',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_pipedrive_power_annual',
    field_name: 'listed_price',
    claim_value: 'Power annual listed at $64 per seat per month billed annually ($768/seat/yr).',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_pipedrive_pricing',
    evidence_excerpt: 'Power plan: $64 per user/month billed annually ($768/year).',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_prc_ent_m',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_pipedrive_enterprise_monthly',
    field_name: 'listed_price',
    claim_value: 'Enterprise monthly listed at $129 per seat per month.',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_pipedrive_pricing',
    evidence_excerpt: 'Enterprise plan: $129 per user/month billed monthly.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_prc_ent_a',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_pipedrive_enterprise_annual',
    field_name: 'listed_price',
    claim_value: 'Enterprise annual listed at $99 per seat per month billed annually ($1,188/seat/yr).',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_pipedrive_pricing',
    evidence_excerpt: 'Enterprise plan: $99 per user/month billed annually ($1,188/year).',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },

  // --- Pipedrive Integrations (5) ---
  {
    evidence_id: 'evd_batch3_pipedrive_int_google',
    entity_type: 'Integration',
    entity_id: 'int_batch3_pipedrive_google_workspace',
    field_name: 'directionality',
    claim_value: 'Bi-directional sync with Google Workspace for Gmail email syncing and Google Calendar activity scheduling.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch3_pipedrive_corp',
    evidence_excerpt: 'Two-way email sync with Gmail and Google Calendar automatically tracks sales activities and bookings.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_int_outlook',
    entity_type: 'Integration',
    entity_id: 'int_batch3_pipedrive_microsoft_outlook',
    field_name: 'directionality',
    claim_value: 'Bi-directional integration syncing Microsoft Outlook inbox emails and calendar meetings with Pipedrive deals.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch3_pipedrive_corp',
    evidence_excerpt: 'Sync your Microsoft Outlook inbox and calendar two-ways to manage client emails and scheduled sales calls from Pipedrive.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_int_slack',
    entity_type: 'Integration',
    entity_id: 'int_batch3_pipedrive_slack',
    field_name: 'directionality',
    claim_value: 'Outbound integration notifying Slack channels when deals are won, added, or moved to another stage.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch3_pipedrive_corp',
    evidence_excerpt: 'Receive automated notifications in Slack channels whenever a deal is created, updated, or marked won in Pipedrive.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_int_zapier',
    entity_type: 'Integration',
    entity_id: 'int_batch3_pipedrive_zapier',
    field_name: 'integration_type',
    claim_value: 'Third-party connector supporting trigger and action scenarios across external SaaS tools.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch3_pipedrive_corp',
    evidence_excerpt: 'Connect Pipedrive with thousands of web applications using Zapier triggers for deals, persons, and activities.',
    confidence: 'Medium',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_int_asana',
    entity_type: 'Integration',
    entity_id: 'int_batch3_pipedrive_asana',
    field_name: 'directionality',
    claim_value: 'Bi-directional integration creating tasks in Asana when deals are won, and updating deal progress from Asana.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch3_pipedrive_corp',
    evidence_excerpt: 'Automatically create tasks and projects in Asana when a Pipedrive deal reaches a specific stage, linking project execution to sales.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },

  // --- Pipedrive India Suitability (8 distinct claims) ---
  {
    evidence_id: 'evd_batch3_pipedrive_ind_primary',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_pipedrive',
    field_name: 'legal_contracting_entity',
    claim_value: 'Pipedrive Inc. serves as the primary contracting entity for direct online self-serve subscriptions.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_pipedrive_terms',
    evidence_excerpt: 'Online subscription contracts are formed directly with Pipedrive Inc., New York, NY, USA.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_ind_entity',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_pipedrive',
    field_name: 'legal_contracting_entity',
    claim_value: 'legal_contracting_entity: Pipedrive Inc.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_pipedrive_terms',
    evidence_excerpt: 'Customer subscription agreements are entered into with Pipedrive Inc., incorporated in Delaware, USA.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_ind_inr',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_pipedrive',
    field_name: 'INR_billing_status',
    claim_value: 'INR_billing_status: unsupported',
    claim_type: 'regional_billing',
    source_id: 'src_batch3_pipedrive_pricing',
    evidence_excerpt: 'Pricing is listed and charged in US Dollars (USD) or Euros (EUR); direct INR currency billing is not supported.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_ind_gst',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_pipedrive',
    field_name: 'GST_invoice_status',
    claim_value: 'GST_invoice_status: unsupported',
    claim_type: 'regional_billing',
    source_id: 'src_batch3_pipedrive_terms',
    evidence_excerpt: 'Invoices are issued from the United States without Indian GSTIN registration numbers or input tax credits.',
    confidence: 'Medium',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_ind_region',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_pipedrive',
    field_name: 'support_region',
    claim_value: 'support_region: Global / Europe & North America (Estonia and US hubs)',
    claim_type: 'support_sla',
    source_id: 'src_batch3_pipedrive_corp',
    evidence_excerpt: 'Global customer support operations are managed across Estonia and North America support teams.',
    confidence: 'Medium',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_ind_hours',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_pipedrive',
    field_name: 'support_hours',
    claim_value: 'support_hours: 24x7 online chat support in English',
    claim_type: 'support_sla',
    source_id: 'src_batch3_pipedrive_corp',
    evidence_excerpt: 'Online chat support is available 24/7 in English to assist customers worldwide with technical queries.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_ind_coverage',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_pipedrive',
    field_name: 'India_data_coverage',
    claim_value: 'India_data_coverage: Not applicable',
    claim_type: 'technical_specification',
    source_id: 'src_batch3_pipedrive_corp',
    evidence_excerpt: 'Pipedrive is a sales CRM application for managing user-entered deal records and holds no proprietary B2B contact lists.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_ind_residency',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_pipedrive',
    field_name: 'data_residency_options',
    claim_value: 'data_residency_options: United States and European Union (AWS hosting zones in US and Frankfurt)',
    claim_type: 'technical_specification',
    source_id: 'src_batch3_pipedrive_terms',
    evidence_excerpt: 'Customer account data is stored in Amazon Web Services cloud facilities located in the United States or the European Union (Frankfurt).',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_pipedrive_ind_availability',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_pipedrive',
    field_name: 'local_availability',
    claim_value: 'local_availability: Cross-border SaaS (Foreign Entity)',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_pipedrive_terms',
    evidence_excerpt: 'Software access is provided cross-border by Pipedrive Inc., governed by New York state law.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },

  // --- Hunter.io Vendor & Corporate ---
  {
    evidence_id: 'evd_batch3_hunter_corp_primary',
    entity_type: 'Vendor',
    entity_id: 'ven_hunter',
    field_name: 'vendor_name',
    claim_value: 'Hunter Web Services, Inc. is a bootstrapped email discovery and verification software company incorporated in Delaware, USA.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_hunter_corp',
    evidence_excerpt: 'Hunter is the leading solution to find and verify professional email addresses, used by over 4 million professionals worldwide.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hunter_legal_us',
    entity_type: 'Vendor',
    entity_id: 'ven_hunter',
    field_name: 'associated_legal_entities',
    claim_value: 'Contracting entity: Hunter Web Services, Inc., 2093 Philadelphia Pike #2167, Claymont, DE 19703, USA.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_hunter_terms',
    evidence_excerpt: 'The website and services are operated by Hunter Web Services, Inc., a Delaware corporation, 2093 Philadelphia Pike #2167, Claymont, DE 19703, USA.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },

  // --- Hunter.io Product ---
  {
    evidence_id: 'evd_batch3_hunter_prod_overview',
    entity_type: 'Product',
    entity_id: 'prod_hunter',
    field_name: 'product_description',
    claim_value: 'Email prospecting and verification platform enabling domain-based contact search, structured email address discovery, deliverability verification, and outreach campaigns.',
    claim_type: 'product_overview',
    source_id: 'src_batch3_hunter_corp',
    evidence_excerpt: 'Hunter helps you find professional email addresses behind any company website, verify deliverability, and send personalized cold outreach.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },

  // --- Hunter.io Pricing Plans (8) ---
  {
    evidence_id: 'evd_batch3_hunter_prc_free',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_hunter_free',
    field_name: 'listed_price',
    claim_value: 'Free plan listed at $0 per month with 25 searches and 50 verifications.',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_hunter_pricing',
    evidence_excerpt: 'Free plan: $0/month. 25 monthly searches, 50 monthly verifications, 1 email account connected.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hunter_prc_starter_m',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_hunter_starter_monthly',
    field_name: 'listed_price',
    claim_value: 'Starter monthly listed at $49 per month with 500 searches and 1,000 verifications.',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_hunter_pricing',
    evidence_excerpt: 'Starter plan: $49/month billed monthly. 500 monthly searches, 1,000 monthly verifications.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hunter_prc_starter_a',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_hunter_starter_annual',
    field_name: 'listed_price',
    claim_value: 'Starter annual listed at $34 per month billed annually ($408/yr).',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_hunter_pricing',
    evidence_excerpt: 'Starter plan: $34/month billed annually at $408/year. 500 monthly searches, 1,000 monthly verifications.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hunter_prc_growth_m',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_hunter_growth_monthly',
    field_name: 'listed_price',
    claim_value: 'Growth monthly listed at $149 per month with 2,500 searches and 5,000 verifications.',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_hunter_pricing',
    evidence_excerpt: 'Growth plan: $149/month billed monthly. 2,500 monthly searches, 5,000 monthly verifications.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hunter_prc_growth_a',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_hunter_growth_annual',
    field_name: 'listed_price',
    claim_value: 'Growth annual listed at $104 per month billed annually ($1,248/yr).',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_hunter_pricing',
    evidence_excerpt: 'Growth plan: $104/month billed annually at $1,248/year. 2,500 monthly searches, 5,000 monthly verifications.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hunter_prc_biz_m',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_hunter_business_monthly',
    field_name: 'listed_price',
    claim_value: 'Business monthly listed at $499 per month with 10,000 searches and 20,000 verifications.',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_hunter_pricing',
    evidence_excerpt: 'Business plan: $499/month billed monthly. 10,000 monthly searches, 20,000 monthly verifications.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hunter_prc_biz_a',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_hunter_business_annual',
    field_name: 'listed_price',
    claim_value: 'Business annual listed at $349 per month billed annually ($4,188/yr).',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_hunter_pricing',
    evidence_excerpt: 'Business plan: $349/month billed annually at $4,188/year. 10,000 monthly searches, 20,000 monthly verifications.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hunter_prc_enterprise',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_hunter_enterprise',
    field_name: 'listed_price',
    claim_value: 'Enterprise plan is custom quote-based with listed_price null for high-volume search and verification needs.',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_hunter_pricing',
    evidence_excerpt: 'Enterprise plan: Custom pricing. Tailored search and verification limits, custom API rate limits, and priority enterprise support.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },

  // --- Hunter.io Integrations (5) ---
  {
    evidence_id: 'evd_batch3_hunter_int_hubspot',
    entity_type: 'Integration',
    entity_id: 'int_batch3_hunter_hubspot',
    field_name: 'directionality',
    claim_value: 'Outbound native integration syncing found email leads and company details directly into HubSpot CRM contacts.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch3_hunter_corp',
    evidence_excerpt: 'Sync leads found with Hunter directly into HubSpot CRM with one click, mapping contact fields and company properties.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hunter_int_pipedrive',
    entity_type: 'Integration',
    entity_id: 'int_batch3_hunter_pipedrive',
    field_name: 'directionality',
    claim_value: 'Outbound native integration creating contacts and deals in Pipedrive from verified Hunter search results.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch3_hunter_corp',
    evidence_excerpt: 'Connect your Pipedrive account to export verified leads and create person records with attached deal opportunities.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hunter_int_salesforce',
    entity_type: 'Integration',
    entity_id: 'int_batch3_hunter_salesforce',
    field_name: 'directionality',
    claim_value: 'Outbound native integration exporting verified leads and contact information into Salesforce CRM leads or contacts.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch3_hunter_corp',
    evidence_excerpt: 'Export contacts found on Hunter directly to Salesforce as Leads or Contacts with custom field mapping (Starter and above).',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hunter_int_sheets',
    entity_type: 'Integration',
    entity_id: 'int_batch3_hunter_google_sheets',
    field_name: 'directionality',
    claim_value: 'Outbound native add-on for Google Sheets enabling bulk domain search and email verification directly within spreadsheets.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch3_hunter_corp',
    evidence_excerpt: 'The Hunter for Google Sheets add-on lets you find and verify email addresses directly in your spreadsheets in bulk.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hunter_int_zapier',
    entity_type: 'Integration',
    entity_id: 'int_batch3_hunter_zapier',
    field_name: 'integration_type',
    claim_value: 'Third-party connector supporting workflow triggers and verification actions across external business tools.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch3_hunter_corp',
    evidence_excerpt: 'Automate lead finding and verification in thousands of applications using the Hunter Zapier connector.',
    confidence: 'Medium',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },

  // --- Hunter.io India Suitability (8 distinct claims) ---
  {
    evidence_id: 'evd_batch3_hunter_ind_primary',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_hunter',
    field_name: 'legal_contracting_entity',
    claim_value: 'Hunter Web Services, Inc. serves as the primary contracting entity for self-serve online subscriptions.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_hunter_terms',
    evidence_excerpt: 'All online subscription plans are contracted with Hunter Web Services, Inc., Delaware, USA.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hunter_ind_entity',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_hunter',
    field_name: 'legal_contracting_entity',
    claim_value: 'legal_contracting_entity: Hunter Web Services, Inc.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_hunter_terms',
    evidence_excerpt: 'The contracting party for all users is Hunter Web Services, Inc., a Delaware corporation.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hunter_ind_inr',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_hunter',
    field_name: 'INR_billing_status',
    claim_value: 'INR_billing_status: unsupported',
    claim_type: 'regional_billing',
    source_id: 'src_batch3_hunter_pricing',
    evidence_excerpt: 'Plans are priced and charged in US Dollars ($) or Euros (€); domestic INR credit card billing is not offered.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hunter_ind_gst',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_hunter',
    field_name: 'GST_invoice_status',
    claim_value: 'GST_invoice_status: unsupported',
    claim_type: 'regional_billing',
    source_id: 'src_batch3_hunter_terms',
    evidence_excerpt: 'Hunter Web Services, Inc. does not collect Indian Goods and Services Tax (GST) or issue GST-compliant tax invoices for Indian buyers.',
    confidence: 'Medium',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hunter_ind_region',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_hunter',
    field_name: 'support_region',
    claim_value: 'support_region: Global / Europe & North America',
    claim_type: 'support_sla',
    source_id: 'src_batch3_hunter_corp',
    evidence_excerpt: 'Customer technical support is managed by distributed team members operating primarily across European time zones.',
    confidence: 'Medium',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hunter_ind_hours',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_hunter',
    field_name: 'support_hours',
    claim_value: 'support_hours: Standard European business hours (Monday to Friday, 9am - 6pm CET)',
    claim_type: 'support_sla',
    source_id: 'src_batch3_hunter_corp',
    evidence_excerpt: 'Support is available during standard Central European business hours Monday through Friday via chat and email.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hunter_ind_coverage',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_hunter',
    field_name: 'India_data_coverage',
    claim_value: 'India_data_coverage: Moderate (Global web-scraped business email patterns with Indian corporate domain coverage)',
    claim_type: 'technical_specification',
    source_id: 'src_batch3_hunter_corp',
    evidence_excerpt: 'Hunter indexes public web pages globally to discover professional email patterns, providing moderate coverage across Indian corporate domains.',
    confidence: 'Medium',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hunter_ind_residency',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_hunter',
    field_name: 'data_residency_options',
    claim_value: 'data_residency_options: European Union (Data hosted on secure EU cloud infrastructure)',
    claim_type: 'technical_specification',
    source_id: 'src_batch3_hunter_terms',
    evidence_excerpt: 'Hunter customer data and search indexes are hosted in European data centers complying with GDPR requirements.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_hunter_ind_availability',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_hunter',
    field_name: 'local_availability',
    claim_value: 'local_availability: Cross-border SaaS (Foreign Entity)',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_hunter_terms',
    evidence_excerpt: 'Services are delivered remotely as a cross-border SaaS service from Hunter Web Services, Inc., governed by Delaware law.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },

  // --- ZoomInfo Vendor & Corporate ---
  {
    evidence_id: 'evd_batch3_zoominfo_corp_primary',
    entity_type: 'Vendor',
    entity_id: 'ven_zoominfo',
    field_name: 'vendor_name',
    claim_value: 'ZoomInfo Technologies LLC is an American publicly traded go-to-market software and enterprise commercial data intelligence company.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_zoominfo_corp',
    evidence_excerpt: 'ZoomInfo gives sales, marketing, and operations teams the accurate B2B intelligence and software they need to identify, engage, and close ideal buyers.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_zoominfo_legal_us',
    entity_type: 'Vendor',
    entity_id: 'ven_zoominfo',
    field_name: 'associated_legal_entities',
    claim_value: 'Contracting entity: ZoomInfo Technologies LLC, 805 Broadway Street, Suite 900, Vancouver, WA 98660, USA.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_zoominfo_terms',
    evidence_excerpt: 'These Terms of Service govern licensing agreements between ZoomInfo Technologies LLC, a Delaware limited liability company, and the subscriber.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_zoominfo_legal_parent',
    entity_type: 'Vendor',
    entity_id: 'ven_zoominfo',
    field_name: 'associated_legal_entities',
    claim_value: 'Parent company: ZoomInfo Technologies Inc., a publicly traded corporation listed on NASDAQ (ZI).',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_zoominfo_terms',
    evidence_excerpt: 'ZoomInfo Technologies LLC is a wholly owned operating subsidiary of ZoomInfo Technologies Inc., traded on the Nasdaq Global Select Market.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },

  // --- ZoomInfo Product ---
  {
    evidence_id: 'evd_batch3_zoominfo_prod_overview',
    entity_type: 'Product',
    entity_id: 'prod_zoominfo',
    field_name: 'product_description',
    claim_value: 'Enterprise B2B commercial intelligence platform delivering verified company profiles, organizational hierarchy charts, real-time buyer intent signals, and CRM data orchestration.',
    claim_type: 'product_overview',
    source_id: 'src_batch3_zoominfo_corp',
    evidence_excerpt: 'ZoomInfo SalesOS delivers real-time B2B insights, company firmographics, contact phone and email intelligence, and buyer intent.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },

  // --- ZoomInfo Pricing Plans (3 quote-based plans) ---
  {
    evidence_id: 'evd_batch3_zoominfo_prc_pro',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_zoominfo_pro',
    field_name: 'pricing_status',
    claim_value: 'SalesOS Professional is an enterprise plan with listed_price null, custom quote-based pricing, and mandatory annual commitment.',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_zoominfo_pricing',
    evidence_excerpt: 'Professional plan: Contact sales for enterprise pricing. Includes core contact and company search, direct phone numbers, and email alerts.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_zoominfo_prc_adv',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_zoominfo_advanced',
    field_name: 'pricing_status',
    claim_value: 'SalesOS Advanced is an enterprise plan with listed_price null, custom quote-based pricing, and mandatory annual commitment.',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_zoominfo_pricing',
    evidence_excerpt: 'Advanced plan: Contact sales for custom quote. Includes Streaming Intent signals, org chart hierarchy mapping, and technographic attributes.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_zoominfo_prc_elite',
    entity_type: 'PricingPlan',
    entity_id: 'prc_batch3_zoominfo_elite',
    field_name: 'pricing_status',
    claim_value: 'SalesOS Elite is an enterprise tier with listed_price null, custom quote-based pricing, and mandatory annual commitment.',
    claim_type: 'pricing_fact',
    source_id: 'src_batch3_zoominfo_pricing',
    evidence_excerpt: 'Elite plan: Custom quote for enterprise deployment. Includes dynamic buyer signals, advanced custom field enrichment, and dedicated account manager.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },

  // --- ZoomInfo Integrations (5) ---
  {
    evidence_id: 'evd_batch3_zoominfo_int_salesforce',
    entity_type: 'Integration',
    entity_id: 'int_batch3_zoominfo_salesforce',
    field_name: 'directionality',
    claim_value: 'Bi-directional integration syncing enriched contact data, account hierarchies, and intent signals directly into Salesforce CRM.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch3_zoominfo_corp',
    evidence_excerpt: 'ZoomInfo for Salesforce delivers bi-directional automated data cleansing, continuous account enrichment, and direct export from within Salesforce.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_zoominfo_int_hubspot',
    entity_type: 'Integration',
    entity_id: 'int_batch3_zoominfo_hubspot',
    field_name: 'directionality',
    claim_value: 'Bi-directional integration enabling automated contact enrichment, company firmographic syncing, and lead updates in HubSpot CRM.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch3_zoominfo_corp',
    evidence_excerpt: 'Export verified contacts and firmographic company data directly into HubSpot CRM with automated bi-directional field mapping.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_zoominfo_int_marketo',
    entity_type: 'Integration',
    entity_id: 'int_batch3_zoominfo_marketo',
    field_name: 'directionality',
    claim_value: 'Inbound integration enriching Marketo inbound form submissions with ZoomInfo firmographic and demographic data in real time.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch3_zoominfo_corp',
    evidence_excerpt: 'Integrate ZoomInfo FormComplete with Marketo to enrich inbound form leads automatically with missing contact and firmographic fields.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_zoominfo_int_msdynamics',
    entity_type: 'Integration',
    entity_id: 'int_batch3_zoominfo_ms_dynamics',
    field_name: 'directionality',
    claim_value: 'Bi-directional integration syncing enterprise accounts, contacts, and intent triggers with Microsoft Dynamics 365.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch3_zoominfo_corp',
    evidence_excerpt: 'Keep Microsoft Dynamics 365 records up to date with automated bi-directional data enrichment and account hierarchy mapping.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_zoominfo_int_slack',
    entity_type: 'Integration',
    entity_id: 'int_batch3_zoominfo_slack',
    field_name: 'directionality',
    claim_value: 'Outbound integration routing real-time buyer intent surges and news alerts directly into designated Slack channels.',
    claim_type: 'integration_evidence',
    source_id: 'src_batch3_zoominfo_corp',
    evidence_excerpt: 'Alert sales reps in Slack channels instantly when target accounts show buyer intent spikes or executive leadership changes occur.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },

  // --- ZoomInfo India Suitability (8 distinct claims) ---
  {
    evidence_id: 'evd_batch3_zoominfo_ind_primary',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_zoominfo',
    field_name: 'legal_contracting_entity',
    claim_value: 'ZoomInfo Technologies LLC serves as the primary contracting entity for enterprise licensing contracts.',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_zoominfo_terms',
    evidence_excerpt: 'Commercial licensing contracts are executed with ZoomInfo Technologies LLC, Vancouver, WA, USA.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_zoominfo_ind_entity',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_zoominfo',
    field_name: 'legal_contracting_entity',
    claim_value: 'legal_contracting_entity: ZoomInfo Technologies LLC',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_zoominfo_terms',
    evidence_excerpt: 'Corporate ordering agreements are executed with ZoomInfo Technologies LLC, a Delaware entity.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_zoominfo_ind_inr',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_zoominfo',
    field_name: 'INR_billing_status',
    claim_value: 'INR_billing_status: unsupported',
    claim_type: 'regional_billing',
    source_id: 'src_batch3_zoominfo_pricing',
    evidence_excerpt: 'Enterprise contracts are negotiated and invoiced in US Dollars (USD); native INR invoicing is not standard.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_zoominfo_ind_gst',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_zoominfo',
    field_name: 'GST_invoice_status',
    claim_value: 'GST_invoice_status: unsupported',
    claim_type: 'regional_billing',
    source_id: 'src_batch3_zoominfo_terms',
    evidence_excerpt: 'Contracts executed with the US parent entity do not provide Indian GSTIN tax credit invoices for domestic offset.',
    confidence: 'Medium',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_zoominfo_ind_region',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_zoominfo',
    field_name: 'support_region',
    claim_value: 'support_region: Global / North America (US headquarters)',
    claim_type: 'support_sla',
    source_id: 'src_batch3_zoominfo_corp',
    evidence_excerpt: 'Account management and technical customer support operations are headquartered in North America.',
    confidence: 'Medium',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_zoominfo_ind_hours',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_zoominfo',
    field_name: 'support_hours',
    claim_value: 'support_hours: 24x5 global enterprise support for contracted tiers',
    claim_type: 'support_sla',
    source_id: 'src_batch3_zoominfo_corp',
    evidence_excerpt: 'Enterprise customers receive 24x5 customer support with dedicated customer success manager options.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_zoominfo_ind_coverage',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_zoominfo',
    field_name: 'India_data_coverage',
    claim_value: 'India_data_coverage: Moderate (Global enterprise database with multinational and mid-market Indian technology enterprise coverage)',
    claim_type: 'technical_specification',
    source_id: 'src_batch3_zoominfo_corp',
    evidence_excerpt: 'ZoomInfo provides extensive global company intelligence with solid coverage of Indian technology enterprises, software exporters, and multinationals.',
    confidence: 'Medium',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_zoominfo_ind_residency',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_zoominfo',
    field_name: 'data_residency_options',
    claim_value: 'data_residency_options: United States (AWS / Google Cloud US data centers)',
    claim_type: 'technical_specification',
    source_id: 'src_batch3_zoominfo_terms',
    evidence_excerpt: 'Customer account data and enrichment databases are hosted in cloud infrastructure within the United States.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_batch3_zoominfo_ind_availability',
    entity_type: 'IndiaSuitability',
    entity_id: 'prod_zoominfo',
    field_name: 'local_availability',
    claim_value: 'local_availability: Cross-border SaaS (Foreign Entity)',
    claim_type: 'corporate_identity',
    source_id: 'src_batch3_zoominfo_terms',
    evidence_excerpt: 'Services are delivered remotely as cross-border commercial data services governed by Washington state law.',
    confidence: 'High',
    verified_at: '2026-11-14',
    publication_status: 'Internal only'
  }
];

// File writing helper
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

function writeCanonicalJson(filename, content) {
  const filePath = path.join(targetDir, filename);
  const jsonContent = JSON.stringify(content, null, 2) + '\n';
  fs.writeFileSync(filePath, jsonContent, 'utf8');
}

writeCanonicalJson('evidence_sources.json', evidenceSources);
writeCanonicalJson('vendors.json', vendors);
writeCanonicalJson('products.json', products);
writeCanonicalJson('pricing_plans.json', pricingPlans);
writeCanonicalJson('integrations.json', integrations);
writeCanonicalJson('india_suitability.json', indiaSuitability);
writeCanonicalJson('fact_evidence.json', factEvidence);

const highCount = factEvidence.filter(e => e.confidence === 'High').length;
const medCount = factEvidence.filter(e => e.confidence === 'Medium').length;

console.log(`Successfully generated canonical JSON dataset in: ${targetDir}`);
console.log({
  vendors: vendors.length,
  products: products.length,
  pricing_plans: pricingPlans.length,
  integrations: integrations.length,
  india_suitability: indiaSuitability.length,
  evidence_sources: evidenceSources.length,
  fact_evidence: factEvidence.length,
  confidence_distribution: {
    High: highCount,
    Medium: medCount,
    Low: 0,
    Unknown: 0
  }
});

