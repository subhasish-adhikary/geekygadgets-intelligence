import type {
  GtmCategory,
  PublicCatalogueDataset,
  PublicCatalogueMetadata,
  PublicIndiaSuitability,
  PublicIntegration,
  PublicPricingPlan,
  PublicProduct,
  PublicVendor,
} from '@/types/catalogue';

/**
 * Separated Synthetic Demonstration Catalogue
 *
 * Governance boundary:
 * - Zero connection to `src/config/catalogue_governance.json`, `src/data/catalogue/*.json`,
 *   or restricted `data/research/**` files.
 * - Uses non-colliding `demo-*` slugs exclusively for UI & workflow demonstration when
 *   Layer 4 public clearances stand at zero.
 * - Strictly typed against `@/types/catalogue` and omits all Gate 6 restricted keys.
 */

export const PROTOTYPE_DEMO_GENERATED_AT = '2026-12-07T00:00:00Z';

export interface PrototypeDemoVerificationMeta {
  product_slug: string;
  last_checked_at: string;
  availability_badge: string;
  source_attribution: string;
  official_reference_url: string;
  missing_fields: string[];
}

export interface PrototypeDemoBundle {
  product: PublicProduct;
  vendor: PublicVendor | null;
  pricingPlans: PublicPricingPlan[];
  integrations: PublicIntegration[];
  indiaSuitability: PublicIndiaSuitability | null;
  verification: PrototypeDemoVerificationMeta;
}

const DEMO_VENDORS: readonly PublicVendor[] = [
  {
    name: 'Pulse Revenue Labs (Synthetic Demo)',
    slug: 'demo-pulse-systems',
    website_url: 'https://demo.geekygadgets.example/vendors/pulse-revenue-labs',
    hq_country: 'India',
  },
  {
    name: 'SignalGraph Data Inc. (Synthetic Demo)',
    slug: 'demo-signal-data',
    website_url: 'https://demo.geekygadgets.example/vendors/signalgraph-data',
    hq_country: 'United States',
  },
  {
    name: 'OutreachFlow Labs (Synthetic Demo)',
    slug: 'demo-outreach-ops',
    website_url: 'https://demo.geekygadgets.example/vendors/outreachflow-labs',
    hq_country: 'United States',
  },
  {
    name: 'CampaignGrid Systems (Synthetic Demo)',
    slug: 'demo-campaign-works',
    website_url: 'https://demo.geekygadgets.example/vendors/campaigngrid-systems',
    hq_country: 'United Kingdom',
  },
  {
    name: 'RouteBridge Cloud (Synthetic Demo)',
    slug: 'demo-route-automation',
    website_url: 'https://demo.geekygadgets.example/vendors/routebridge-cloud',
    hq_country: 'India',
  },
  {
    name: 'FunnelLens Analytics (Synthetic Demo)',
    slug: 'demo-funnel-metrics',
    website_url: 'https://demo.geekygadgets.example/vendors/funnellens-analytics',
    hq_country: 'United States',
  },
];

const DEMO_PRODUCTS: readonly PublicProduct[] = [
  {
    name: 'PulseCRM Cloud',
    slug: 'demo-pulse-crm',
    category: 'CRM and Revenue Operations',
    description:
      'Synthetic demo CRM designed for startup and mid-market revenue teams managing deal pipelines, contacts, and SLA routing.',
    vendor_slug: 'demo-pulse-systems',
    product_url: 'https://demo.geekygadgets.example/products/demo-pulse-crm',
    primary_use_cases: [
      'Pipeline and deal tracking',
      'CRM pipeline and contact management',
      'Sales reporting and forecasting',
    ],
    target_customer_segments: ['Startup', 'Growth / Scale-up', 'Mid-Market', 'Small Business'],
    deployment_type: 'Cloud SaaS',
    api_status: 'Documented Public API',
    api_available: true,
    trial_status: 'Free Trial Available',
    free_trial_available: true,
    free_plan_available: true,
  },
  {
    name: 'SignalGraph Enrich',
    slug: 'demo-signal-enrich',
    category: 'Prospecting and Enrichment',
    description:
      'Synthetic demo prospecting engine supplying firmographic enrichment, buying-committee discovery, and CRM sync.',
    vendor_slug: 'demo-signal-data',
    product_url: 'https://demo.geekygadgets.example/products/demo-signal-enrich',
    primary_use_cases: [
      'Lead prospecting and contact enrichment',
      'B2B contact and company enrichment',
      'Technographic filtering and lead scoring',
    ],
    target_customer_segments: ['Startup', 'Growth / Scale-up', 'Mid-Market'],
    deployment_type: 'Cloud SaaS',
    api_status: 'Documented Public API',
    api_available: true,
    trial_status: 'Credit Card Required Trial',
    free_trial_available: true,
    free_plan_available: false,
  },
  {
    name: 'OutreachFlow Sequences',
    slug: 'demo-outreach-flow',
    category: 'Sales Engagement and Outbound',
    description:
      'Synthetic demo outbound engagement suite supporting multi-step email cadences, call tasks, and CRM activity logging.',
    vendor_slug: 'demo-outreach-ops',
    product_url: 'https://demo.geekygadgets.example/products/demo-outreach-flow',
    primary_use_cases: [
      'Outbound sales engagement and sequencing',
      'Multi-channel email sequence automation',
      'Outbound SDR task queues',
    ],
    target_customer_segments: ['Startup', 'Growth / Scale-up', 'Mid-Market'],
    deployment_type: 'Cloud SaaS',
    api_status: 'Private / Partner API only',
    api_available: true,
    trial_status: 'Free Trial Available',
    free_trial_available: true,
    free_plan_available: false,
  },
  {
    name: 'CampaignGrid Automation',
    slug: 'demo-campaign-grid',
    category: 'Marketing Automation and ABM',
    description:
      'Synthetic demo lifecycle marketing tool illustrating incomplete commercial and integration records for transparency testing.',
    vendor_slug: 'demo-campaign-works',
    product_url: 'https://demo.geekygadgets.example/products/demo-campaign-grid',
    primary_use_cases: [
      'Inbound marketing automation and lead nurturing',
      'Account-based marketing and campaign orchestration',
      'Product-led lifecycle nurture and messaging',
    ],
    target_customer_segments: ['Growth / Scale-up', 'Mid-Market'],
    deployment_type: 'Cloud SaaS',
    api_status: 'No API / Undocumented',
    api_available: false,
    trial_status: 'Unknown',
    free_trial_available: null,
    free_plan_available: false,
  },
  {
    name: 'RouteBridge Workflows',
    slug: 'demo-route-bridge',
    category: 'Workflow Automation',
    description:
      'Synthetic demo event orchestration platform connecting CRM webhooks, billing alerts, and enrichment waterfalls.',
    vendor_slug: 'demo-route-automation',
    product_url: 'https://demo.geekygadgets.example/products/demo-route-bridge',
    primary_use_cases: [
      'Workflow automation and cross-tool routing',
      'Webhook and event-driven automation',
      'Cross-app CRM data sync',
    ],
    target_customer_segments: ['Small Business', 'Startup', 'Growth / Scale-up', 'Agency'],
    deployment_type: 'Cloud SaaS / Hybrid Worker',
    api_status: 'Documented Public API',
    api_available: true,
    trial_status: 'Free Trial Available',
    free_trial_available: true,
    free_plan_available: true,
  },
  {
    name: 'FunnelLens Attribution',
    slug: 'demo-funnel-lens',
    category: 'Analytics and Attribution',
    description:
      'Synthetic demo revenue analytics tool correlating product activation events with CRM pipeline velocity.',
    vendor_slug: 'demo-funnel-metrics',
    product_url: 'https://demo.geekygadgets.example/products/demo-funnel-lens',
    primary_use_cases: [
      'GTM analytics and revenue attribution',
      'Multi-touch revenue attribution',
      'Cohort retention reporting',
    ],
    target_customer_segments: ['Startup', 'Growth / Scale-up', 'Mid-Market'],
    deployment_type: 'Cloud SaaS',
    api_status: 'Documented Public API',
    api_available: true,
    trial_status: 'Free Trial Available',
    free_trial_available: true,
    free_plan_available: true,
  },
];

const DEMO_PRICING_PLANS: readonly PublicPricingPlan[] = [
  {
    product_slug: 'demo-pulse-crm',
    plan_name: 'Starter Free',
    listed_price: 0,
    currency: 'USD',
    billing_interval: 'month',
    billing_basis: 'account',
    minimum_seats: 1,
    usage_limits: 'Up to 3 users and 2,500 contact records',
    annual_commitment: false,
    pricing_status: 'listed',
  },
  {
    product_slug: 'demo-pulse-crm',
    plan_name: 'Growth',
    listed_price: 29,
    currency: 'USD',
    billing_interval: 'month',
    billing_basis: 'seat',
    minimum_seats: 2,
    usage_limits: 'Automated lead routing, custom pipeline stages, native webhooks',
    annual_commitment: false,
    pricing_status: 'listed',
  },
  {
    product_slug: 'demo-pulse-crm',
    plan_name: 'Scale',
    listed_price: 59,
    currency: 'USD',
    billing_interval: 'month',
    billing_basis: 'seat',
    minimum_seats: 5,
    usage_limits: 'Multi-team permissions, revenue forecasting, bi-directional sync',
    annual_commitment: true,
    pricing_status: 'listed',
  },
  {
    product_slug: 'demo-signal-enrich',
    plan_name: 'Pro Data',
    listed_price: 149,
    currency: 'USD',
    billing_interval: 'month',
    billing_basis: 'account',
    minimum_seats: 1,
    usage_limits: '5,000 monthly enrichment credits and REST/CRM field sync',
    annual_commitment: false,
    pricing_status: 'listed',
  },
  {
    product_slug: 'demo-signal-enrich',
    plan_name: 'Enterprise Data',
    listed_price: null,
    currency: null,
    billing_interval: 'year',
    billing_basis: 'account',
    minimum_seats: null,
    usage_limits: 'Custom credit volume and dedicated enrichment SLAs',
    annual_commitment: true,
    pricing_status: 'quote_required',
  },
  {
    product_slug: 'demo-outreach-flow',
    plan_name: 'SDR Standard',
    listed_price: 65,
    currency: 'USD',
    billing_interval: 'month',
    billing_basis: 'user',
    minimum_seats: 1,
    usage_limits: 'Unlimited sequences, CRM two-way sync, A/B testing',
    annual_commitment: false,
    pricing_status: 'listed',
  },
  {
    product_slug: 'demo-outreach-flow',
    plan_name: 'Enterprise',
    listed_price: null,
    currency: null,
    billing_interval: 'year',
    billing_basis: 'other',
    minimum_seats: 10,
    usage_limits: 'Custom governance, regional dialer packs',
    annual_commitment: true,
    pricing_status: 'contact_sales',
  },
  {
    product_slug: 'demo-campaign-grid',
    plan_name: 'Enterprise Suite',
    listed_price: null,
    currency: null,
    billing_interval: 'year',
    billing_basis: 'account',
    minimum_seats: null,
    usage_limits: 'Quote-based pricing with ABM orchestration; public list rates unavailable',
    annual_commitment: true,
    pricing_status: 'contact_sales',
  },
  {
    product_slug: 'demo-route-bridge',
    plan_name: 'Sandbox Free',
    listed_price: 0,
    currency: 'INR',
    billing_interval: 'month',
    billing_basis: 'account',
    minimum_seats: 1,
    usage_limits: '1,000 monthly workflow runs and community connectors',
    annual_commitment: false,
    pricing_status: 'listed',
  },
  {
    product_slug: 'demo-route-bridge',
    plan_name: 'Ops Team',
    listed_price: 49,
    currency: 'USD',
    billing_interval: 'month',
    billing_basis: 'flat',
    minimum_seats: 1,
    usage_limits: '50,000 monthly workflow runs, webhook listeners, retry queues',
    annual_commitment: false,
    pricing_status: 'listed',
  },
  {
    product_slug: 'demo-funnel-lens',
    plan_name: 'Core Free',
    listed_price: 0,
    currency: 'USD',
    billing_interval: 'month',
    billing_basis: 'account',
    minimum_seats: 1,
    usage_limits: 'Up to 100k tracked events/month and standard funnel reports',
    annual_commitment: false,
    pricing_status: 'listed',
  },
  {
    product_slug: 'demo-funnel-lens',
    plan_name: 'Revenue Analytics',
    listed_price: 99,
    currency: 'USD',
    billing_interval: 'month',
    billing_basis: 'flat',
    minimum_seats: 1,
    usage_limits: 'Multi-touch CRM revenue attribution, API warehouse sync',
    annual_commitment: false,
    pricing_status: 'listed',
  },
];

const DEMO_INTEGRATIONS: readonly PublicIntegration[] = [
  {
    product_slug: 'demo-pulse-crm',
    target_name: 'Slack',
    target_product_name: 'Slack',
    integration_type: 'native',
    data_flow_direction: 'outbound',
    trigger_model: 'real_time',
    plan_dependency: 'Growth',
    api_documentation_url: 'https://demo.geekygadgets.example/integrations/demo-pulse-crm/slack',
    verification_status: 'verified',
  },
  {
    product_slug: 'demo-pulse-crm',
    target_name: 'RouteBridge Workflows',
    target_product_name: 'RouteBridge Workflows',
    integration_type: 'webhook',
    data_flow_direction: 'bidirectional',
    trigger_model: 'event_driven',
    plan_dependency: 'Growth',
    api_documentation_url: 'https://demo.geekygadgets.example/integrations/demo-pulse-crm/routebridge',
    verification_status: 'verified',
  },
  {
    product_slug: 'demo-pulse-crm',
    target_name: 'OutreachFlow Sequences',
    target_product_name: 'OutreachFlow Sequences',
    integration_type: 'native',
    data_flow_direction: 'bidirectional',
    trigger_model: 'event_driven',
    plan_dependency: 'Growth',
    api_documentation_url: 'https://demo.geekygadgets.example/integrations/demo-pulse-crm/outreachflow',
    verification_status: 'verified',
  },
  {
    product_slug: 'demo-signal-enrich',
    target_name: 'PulseCRM Cloud',
    target_product_name: 'PulseCRM Cloud',
    integration_type: 'native',
    data_flow_direction: 'outbound',
    trigger_model: 'scheduled',
    plan_dependency: 'Pro Data',
    api_documentation_url: 'https://demo.geekygadgets.example/integrations/demo-signal-enrich/pulsecrm',
    verification_status: 'verified',
  },
  {
    product_slug: 'demo-signal-enrich',
    target_name: 'REST Webhook Target',
    target_product_name: 'REST Webhook Target',
    integration_type: 'public_api',
    data_flow_direction: 'outbound',
    trigger_model: 'real_time',
    plan_dependency: 'Pro Data',
    api_documentation_url: 'https://demo.geekygadgets.example/integrations/demo-signal-enrich/api',
    verification_status: 'verified',
  },
  {
    product_slug: 'demo-outreach-flow',
    target_name: 'PulseCRM Cloud',
    target_product_name: 'PulseCRM Cloud',
    integration_type: 'native',
    data_flow_direction: 'bidirectional',
    trigger_model: 'event_driven',
    plan_dependency: 'SDR Standard',
    api_documentation_url: 'https://demo.geekygadgets.example/integrations/demo-outreach-flow/pulsecrm',
    verification_status: 'verified',
  },
  {
    product_slug: 'demo-outreach-flow',
    target_name: 'Gmail & Google Workspace',
    target_product_name: 'Gmail & Google Workspace',
    integration_type: 'native',
    data_flow_direction: 'bidirectional',
    trigger_model: 'real_time',
    plan_dependency: 'SDR Standard',
    api_documentation_url: 'https://demo.geekygadgets.example/integrations/demo-outreach-flow/google',
    verification_status: 'verified',
  },
  // Intentionally zero integrations for `demo-campaign-grid` to exercise empty integration states
  {
    product_slug: 'demo-route-bridge',
    target_name: 'PulseCRM Cloud',
    target_product_name: 'PulseCRM Cloud',
    integration_type: 'native',
    data_flow_direction: 'bidirectional',
    trigger_model: 'event_driven',
    plan_dependency: 'Ops Team',
    api_documentation_url: 'https://demo.geekygadgets.example/integrations/demo-route-bridge/pulsecrm',
    verification_status: 'verified',
  },
  {
    product_slug: 'demo-route-bridge',
    target_name: 'Generic HTTP Webhook',
    target_product_name: 'Generic HTTP Webhook',
    integration_type: 'webhook',
    data_flow_direction: 'bidirectional',
    trigger_model: 'event_driven',
    plan_dependency: 'Ops Team',
    api_documentation_url: 'https://demo.geekygadgets.example/integrations/demo-route-bridge/webhooks',
    verification_status: 'verified',
  },
  {
    product_slug: 'demo-funnel-lens',
    target_name: 'PulseCRM Cloud',
    target_product_name: 'PulseCRM Cloud',
    integration_type: 'public_api',
    data_flow_direction: 'inbound',
    trigger_model: 'scheduled',
    plan_dependency: 'Revenue Analytics',
    api_documentation_url: 'https://demo.geekygadgets.example/integrations/demo-funnel-lens/pulsecrm',
    verification_status: 'verified',
  },
  {
    product_slug: 'demo-funnel-lens',
    target_name: 'RouteBridge Workflows',
    target_product_name: 'RouteBridge Workflows',
    integration_type: 'webhook',
    data_flow_direction: 'outbound',
    trigger_model: 'event_driven',
    plan_dependency: 'Revenue Analytics',
    api_documentation_url: 'https://demo.geekygadgets.example/integrations/demo-funnel-lens/routebridge',
    verification_status: 'verified',
  },
];

const DEMO_INDIA_SUITABILITY: readonly PublicIndiaSuitability[] = [
  {
    product_slug: 'demo-pulse-crm',
    legal_contracting_entity: 'Pulse Revenue Labs India Pvt. Ltd. (Demo)',
    inr_billing_status: 'confirmed',
    gst_invoice_status: 'confirmed',
    inr_billing_supported: true,
    gst_invoice_supported: true,
    support_region: 'India / APAC',
    support_hours: '9:30 AM – 7:30 PM IST (Mon–Fri)',
    data_residency_options: 'ap-south-1 (Mumbai) option documented',
    local_availability: 'Available directly for Indian businesses',
  },
  {
    product_slug: 'demo-signal-enrich',
    legal_contracting_entity: 'SignalGraph Data Inc. (US)',
    inr_billing_status: 'not_supported',
    gst_invoice_status: 'not_supported',
    inr_billing_supported: false,
    gst_invoice_supported: false,
    support_region: 'US Eastern',
    data_residency_options: 'US / EU data hosting only',
    local_availability: 'Available via international card/wire billing in USD',
  },
  {
    product_slug: 'demo-outreach-flow',
    inr_billing_status: 'confirmed',
    gst_invoice_status: 'unknown',
    inr_billing_supported: true,
    gst_invoice_supported: null,
    support_region: 'Global + APAC coverage window',
    support_hours: '6:00 AM – 6:00 PM IST',
    local_availability: 'INR checkout supported; GST tax invoicing requires confirmation',
  },
  // Intentionally omit `demo-campaign-grid` India suitability record to demonstrate missing data fallback cleanly
  {
    product_slug: 'demo-route-bridge',
    legal_contracting_entity: 'RouteBridge Cloud Pvt. Ltd. (Demo)',
    inr_billing_status: 'confirmed',
    gst_invoice_status: 'confirmed',
    inr_billing_supported: true,
    gst_invoice_supported: true,
    support_region: 'Bengaluru, India',
    support_hours: '9:00 AM – 8:00 PM IST',
    data_residency_options: 'Mumbai & Singapore regional workers',
    local_availability: 'INR Razorpay/UPI + GSTIN invoicing available',
  },
  {
    product_slug: 'demo-funnel-lens',
    inr_billing_status: 'unknown',
    gst_invoice_status: 'unknown',
    inr_billing_supported: null,
    gst_invoice_supported: null,
    data_residency_options: 'US-East primary store',
    local_availability: 'International USD SaaS billing',
  },
];

const DEMO_VERIFICATION_META: readonly PrototypeDemoVerificationMeta[] = [
  {
    product_slug: 'demo-pulse-crm',
    last_checked_at: '2026-12-07',
    availability_badge: 'Synthetic Demo • Complete Fixture',
    source_attribution: 'Synthetic Demonstration Dataset (Illustrative GTM Benchmark)',
    official_reference_url: 'https://demo.geekygadgets.example/reference/demo-pulse-crm',
    missing_fields: [],
  },
  {
    product_slug: 'demo-signal-enrich',
    last_checked_at: '2026-12-07',
    availability_badge: 'Synthetic Demo • Partial Fixture',
    source_attribution: 'Synthetic Demonstration Dataset (Enterprise Quote Pending)',
    official_reference_url: 'https://demo.geekygadgets.example/reference/demo-signal-enrich',
    missing_fields: ['Enterprise tier numeric pricing', 'India support window'],
  },
  {
    product_slug: 'demo-outreach-flow',
    last_checked_at: '2026-12-07',
    availability_badge: 'Synthetic Demo • Partial Fixture',
    source_attribution: 'Synthetic Demonstration Dataset (Commercial Rate Card Demo)',
    official_reference_url: 'https://demo.geekygadgets.example/reference/demo-outreach-flow',
    missing_fields: [
      'GST tax invoice confirmation',
      'Legal contracting entity',
      'India data residency',
      'Enterprise rate',
    ],
  },
  {
    product_slug: 'demo-campaign-grid',
    last_checked_at: '2026-12-07',
    availability_badge: 'Synthetic Demo • Incomplete Verification',
    source_attribution: 'Synthetic Demonstration Dataset (Unverified Fields Example)',
    official_reference_url: 'https://demo.geekygadgets.example/reference/demo-campaign-grid',
    missing_fields: [
      'Public numeric pricing',
      'Verified integration directory',
      'India INR/GST suitability record',
    ],
  },
  {
    product_slug: 'demo-route-bridge',
    last_checked_at: '2026-12-07',
    availability_badge: 'Synthetic Demo • Complete Fixture',
    source_attribution: 'Synthetic Demonstration Dataset (Illustrative Workflow Fixture)',
    official_reference_url: 'https://demo.geekygadgets.example/reference/demo-route-bridge',
    missing_fields: [],
  },
  {
    product_slug: 'demo-funnel-lens',
    last_checked_at: '2026-12-07',
    availability_badge: 'Synthetic Demo • Partial Fixture',
    source_attribution: 'Synthetic Demonstration Dataset (Illustrative Analytics Fixture)',
    official_reference_url: 'https://demo.geekygadgets.example/reference/demo-funnel-lens',
    missing_fields: [
      'INR billing status',
      'GST tax invoice verification',
      'Legal contracting entity & India support hours',
    ],
  },
];

export function isPrototypeDemoSlug(slug: string | null | undefined): boolean {
  if (!slug) return false;
  return slug.trim().toLowerCase().startsWith('demo-');
}

export function getPrototypeDemoProducts(): PublicProduct[] {
  return [...DEMO_PRODUCTS];
}

export function getPrototypeDemoProductBySlug(slug: string): PublicProduct | null {
  if (!isPrototypeDemoSlug(slug)) return null;
  const normalized = slug.trim().toLowerCase();
  return DEMO_PRODUCTS.find((p) => p.slug.toLowerCase() === normalized) ?? null;
}

export function getPrototypeDemoProductsByCategory(category: GtmCategory): PublicProduct[] {
  return DEMO_PRODUCTS.filter((p) => p.category === category);
}

export function getPrototypeDemoVendors(): PublicVendor[] {
  return [...DEMO_VENDORS];
}

export function getPrototypeDemoVendorBySlug(slug: string): PublicVendor | null {
  const normalized = slug.trim().toLowerCase();
  return DEMO_VENDORS.find((v) => v.slug.toLowerCase() === normalized) ?? null;
}

export function getPrototypeDemoPricingPlans(productSlug: string): PublicPricingPlan[] {
  const normalized = productSlug.trim().toLowerCase();
  return DEMO_PRICING_PLANS.filter((p) => p.product_slug.toLowerCase() === normalized);
}

export function getPrototypeDemoIntegrations(productSlug: string): PublicIntegration[] {
  const normalized = productSlug.trim().toLowerCase();
  return DEMO_INTEGRATIONS.filter((i) => i.product_slug.toLowerCase() === normalized);
}

export function getPrototypeDemoIndiaSuitability(
  productSlug: string
): PublicIndiaSuitability | null {
  const normalized = productSlug.trim().toLowerCase();
  return DEMO_INDIA_SUITABILITY.find((i) => i.product_slug.toLowerCase() === normalized) ?? null;
}

export function getPrototypeDemoVerificationMeta(
  productSlug: string
): PrototypeDemoVerificationMeta | null {
  const normalized = productSlug.trim().toLowerCase();
  return DEMO_VERIFICATION_META.find((m) => m.product_slug.toLowerCase() === normalized) ?? null;
}

export function getPrototypeDemoCatalogueMetadata(): PublicCatalogueMetadata {
  return {
    generated_at: PROTOTYPE_DEMO_GENERATED_AT,
    total_products: DEMO_PRODUCTS.length,
    total_vendors: DEMO_VENDORS.length,
    total_pricing_plans: DEMO_PRICING_PLANS.length,
    total_integrations: DEMO_INTEGRATIONS.length,
    total_india_suitability: DEMO_INDIA_SUITABILITY.length,
  };
}

export function getPrototypeDemoDataset(): PublicCatalogueDataset {
  return {
    metadata: getPrototypeDemoCatalogueMetadata(),
    products: [...DEMO_PRODUCTS],
    vendors: [...DEMO_VENDORS],
    pricing_plans: [...DEMO_PRICING_PLANS],
    integrations: [...DEMO_INTEGRATIONS],
    india_suitability: [...DEMO_INDIA_SUITABILITY],
  };
}

export function getPrototypeDemoBundleBySlug(slug: string): PrototypeDemoBundle | null {
  const product = getPrototypeDemoProductBySlug(slug);
  if (!product) return null;
  const vendor = product.vendor_slug ? getPrototypeDemoVendorBySlug(product.vendor_slug) : null;
  const pricingPlans = getPrototypeDemoPricingPlans(product.slug);
  const integrations = getPrototypeDemoIntegrations(product.slug);
  const indiaSuitability = getPrototypeDemoIndiaSuitability(product.slug);
  const verification = getPrototypeDemoVerificationMeta(product.slug) ?? {
    product_slug: product.slug,
    last_checked_at: PROTOTYPE_DEMO_GENERATED_AT.slice(0, 10),
    availability_badge: 'Synthetic Demo',
    source_attribution: 'Synthetic Demonstration Dataset',
    official_reference_url: product.product_url ?? 'https://demo.geekygadgets.example',
    missing_fields: [],
  };
  return {
    product,
    vendor,
    pricingPlans,
    integrations,
    indiaSuitability,
    verification,
  };
}
