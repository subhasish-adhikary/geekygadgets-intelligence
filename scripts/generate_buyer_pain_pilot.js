#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

/**
 * Canonical Generator for Phase 1.3.2 Public Buyer-Pain Signals Pilot Dataset
 * Repository: subhasish-adhikary/geekygadgets-intelligence
 * Branch: research/phase-1.3.2-public-buyer-pain-pilot
 *
 * Remediated for Evidence Quality, Provenance, and Research Integrity:
 * - Publication date audit: Verified dates from authoritative APIs; null for unestablished dates.
 * - Source provenance extension: access_method, research_use_permission, reuse_restriction, source_verification_status.
 * - Evidence classification: Controlled enum separating buyer problems, technical defects, architectural discussions, and regulatory context.
 * - Confidence recalibration: High (18), Medium (11), Low (1: RBI regulatory context), Unknown (0).
 * - RBI e-mandate correction: Removed unsupported 50% failure and forced wire transfer assertions; classified as Cross-Category / Unclassified.
 * - Programmatic recurrence mapping: Generates recurrence_clusters.json with 5 multi-source themes and 5 unclustered observations.
 */

const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'data', 'research', 'buyer-pain-pilot');
fs.mkdirSync(targetDir, { recursive: true });

// 1. Evidence Sources (Category C: Community Discussions and Practitioner Forums from SOURCE_REGISTER.md)
// Extended with provenance attributes: access_method, metadata_verification_method, research_use_permission, reuse_restriction, source_verification_status
const evidenceSources = [
  // --- community.hubspot.com (5 sources) ---
  {
    source_id: 'src_bps_hubspot_unmerge',
    hostname: 'community.hubspot.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'approved_manual_only',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'unverified_static_inspection',
    research_use_permission: 'allowed_manual_research',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://community.hubspot.com/t/how-to-un-merge-contacts/14028',
    accessed_on: '2026-11-14',
    notes: 'HubSpot Community idea thread discussing the irreversible nature of contact merges and the absence of a native unmerge mechanism.'
  },
  {
    source_id: 'src_bps_hubspot_assoc_limit',
    hostname: 'community.hubspot.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'approved_manual_only',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'unverified_static_inspection',
    research_use_permission: 'allowed_manual_research',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://community.hubspot.com/t/increase-association-limit-per-record-in-custom-object/48645',
    accessed_on: '2026-11-14',
    notes: 'HubSpot Community thread detailing limits on custom object associations and hard lifetime limits on contact merge operations.'
  },
  {
    source_id: 'src_bps_hubspot_custom_obj_report',
    hostname: 'community.hubspot.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'approved_manual_only',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'unverified_static_inspection',
    research_use_permission: 'allowed_manual_research',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://community.hubspot.com/t/custom-object-reporting-limited-capabilities/88644',
    accessed_on: '2026-11-14',
    notes: 'HubSpot Community discussion regarding functional reporting gaps when aggregating multi-object relationships involving custom objects.'
  },
  {
    source_id: 'src_bps_hubspot_merge_webhook',
    hostname: 'community.hubspot.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'approved_manual_only',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'unverified_static_inspection',
    research_use_permission: 'allowed_manual_research',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://community.hubspot.com/t/merging-contacts-does-not-fire-webhooks-for-properties-that-are-changed/11421',
    accessed_on: '2026-11-14',
    notes: 'HubSpot Developer Forum thread detailing how contact merges fail to trigger property-change webhook subscriptions.'
  },
  {
    source_id: 'src_bps_hubspot_workflow_merge_trigger',
    hostname: 'community.hubspot.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'approved_manual_only',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'unverified_static_inspection',
    research_use_permission: 'allowed_manual_research',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://community.hubspot.com/t/webhooks-to-trigger-on-merge/37412',
    accessed_on: '2026-11-14',
    notes: 'HubSpot Community feature request thread highlighting the inability of workflow automation engines to enroll records on merge events.'
  },

  // --- github.com (8 sources) ---
  {
    source_id: 'src_bps_github_n8n_webhook',
    hostname: 'github.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'authoritative_api_lookup',
    research_use_permission: 'terms_governed',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://github.com/n8n-io/n8n/issues/23051',
    accessed_on: '2026-11-14',
    notes: 'GitHub public issue report on n8n webhook nodes experiencing execution hanging; closed as a support issue rather than verified bug.'
  },
  {
    source_id: 'src_bps_github_n8n_salesforce',
    hostname: 'github.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'authoritative_api_lookup',
    research_use_permission: 'terms_governed',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://github.com/n8n-io/n8n/issues/31948',
    accessed_on: '2026-11-14',
    notes: 'GitHub public issue report on n8n Salesforce action nodes triggering redundant auth requests and exhausting daily API quotas.'
  },
  {
    source_id: 'src_bps_github_airbyte_hubspot_crash',
    hostname: 'github.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'authoritative_api_lookup',
    research_use_permission: 'terms_governed',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://github.com/airbytehq/airbyte/issues/74716',
    accessed_on: '2026-11-14',
    notes: 'GitHub public issue report documenting Airbyte HubSpot destination batch sync crashes caused by unhandled 409 conflict errors.'
  },
  {
    source_id: 'src_bps_github_airbyte_token_expiry',
    hostname: 'github.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'authoritative_api_lookup',
    research_use_permission: 'terms_governed',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://github.com/airbytehq/airbyte/issues/62467',
    accessed_on: '2026-11-14',
    notes: 'GitHub public issue report regarding Airbyte HubSpot source connector OAuth token expiration during long-running association syncs.'
  },
  {
    source_id: 'src_bps_github_airbyte_salesforce_drift',
    hostname: 'github.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'authoritative_api_lookup',
    research_use_permission: 'terms_governed',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://github.com/airbytehq/airbyte/issues/77627',
    accessed_on: '2026-11-14',
    notes: 'GitHub public issue report regarding silent record dropping in Airbyte Salesforce source incremental streams following schema drift.'
  },
  {
    source_id: 'src_bps_github_hubspot_sdk_leak',
    hostname: 'github.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'authoritative_api_lookup',
    research_use_permission: 'terms_governed',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://github.com/HubSpot/hubspot-api-nodejs/issues/657',
    accessed_on: '2026-11-14',
    notes: 'GitHub public issue report on Node.js memory leaks from uncollected HTTP agent handles when instantiating HubSpot API clients.'
  },
  {
    source_id: 'src_bps_github_posthog_person_race',
    hostname: 'github.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'authoritative_api_lookup',
    research_use_permission: 'terms_governed',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://github.com/PostHog/posthog/issues/20187',
    accessed_on: '2026-11-14',
    notes: 'GitHub public issue report detailing ClickHouse race conditions during concurrent person profile merges in PostHog ingestion pipeline.'
  },
  {
    source_id: 'src_bps_github_posthog_distinct_id_spike',
    hostname: 'github.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'authoritative_api_lookup',
    research_use_permission: 'terms_governed',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://github.com/PostHog/posthog/issues/120326',
    accessed_on: '2026-11-14',
    notes: 'GitHub public issue report on PostHog Workflows push-step defect where Distinct ID input was ignored during token lookup; resolved via PR #120237.'
  },

  // --- news.ycombinator.com (5 sources) ---
  {
    source_id: 'src_bps_yc_email_auth_crackdown',
    hostname: 'news.ycombinator.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'approved_manual_only',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'authoritative_api_lookup',
    research_use_permission: 'allowed_manual_research',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://news.ycombinator.com/item?id=39888383',
    accessed_on: '2026-11-14',
    notes: 'Hacker News practitioner discussion on technical enforcement of mandatory SPF, DKIM, and DMARC authentication standards by major mailbox providers.'
  },
  {
    source_id: 'src_bps_yc_webhook_resilience',
    hostname: 'news.ycombinator.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'approved_manual_only',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'authoritative_api_lookup',
    research_use_permission: 'allowed_manual_research',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://news.ycombinator.com/item?id=37514801',
    accessed_on: '2026-11-14',
    notes: 'Hacker News engineering thread on technical webhook failure scenarios, timeouts, duplicate payloads, and consumer idempotency requirements.'
  },
  {
    source_id: 'src_bps_yc_reverse_etl_limits',
    hostname: 'news.ycombinator.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'approved_manual_only',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'authoritative_api_lookup',
    research_use_permission: 'allowed_manual_research',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://news.ycombinator.com/item?id=29188544',
    accessed_on: '2026-11-14',
    notes: 'Hacker News launch discussion detailing the engineering burden of brittle custom warehouse-to-SaaS scripts and organizational reliance on manual CSV uploads.'
  },
  {
    source_id: 'src_bps_yc_webhook_monitoring',
    hostname: 'news.ycombinator.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'approved_manual_only',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'authoritative_api_lookup',
    research_use_permission: 'allowed_manual_research',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://news.ycombinator.com/item?id=27528202',
    accessed_on: '2026-11-14',
    notes: 'Hacker News launch discussion highlighting the engineering complexity of managing webhook retries, queue isolation, rate limiting, and failure monitoring.'
  },
  {
    source_id: 'src_bps_yc_india_emandate',
    hostname: 'news.ycombinator.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'approved_manual_only',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'authoritative_api_lookup',
    research_use_permission: 'allowed_manual_research',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://news.ycombinator.com/item?id=29587752',
    accessed_on: '2026-11-14',
    notes: 'Hacker News historical thread (Dec 2021) discussing practitioner concerns regarding RBI card-on-file data storage restrictions and tokenization rules.'
  },

  // --- www.reddit.com (12 sources) ---
  {
    source_id: 'src_bps_reddit_apollo_bounce',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'unverified_static_inspection',
    research_use_permission: 'terms_governed',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://www.reddit.com/r/SaaS/comments/1r1ntpp/we_got_tired_of_40_bounce_rates_from_apollo_so_we/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/SaaS practitioner discussion on data staleness and email bounce rates experienced when prospecting via Apollo.io.'
  },
  {
    source_id: 'src_bps_reddit_clay_credit_cost',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'unverified_static_inspection',
    research_use_permission: 'terms_governed',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://www.reddit.com/r/techsales/comments/1sahaaq/how_are_you_managing_enrichment_costs_with_clay/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/techsales discussion regarding compounding credit consumption and unpredictable billing in Clay waterfall enrichment tables.'
  },
  {
    source_id: 'src_bps_reddit_clay_waterfall_maint',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'unverified_static_inspection',
    research_use_permission: 'terms_governed',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://www.reddit.com/r/SalesOperations/comments/1uyd558/best_clay_alternatives_for_waterfall_enrichment/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/SalesOperations discussion evaluating operational maintenance overhead and cost burdens of complex Clay waterfall tables.'
  },
  {
    source_id: 'src_bps_reddit_apollo_catchall',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'unverified_static_inspection',
    research_use_permission: 'terms_governed',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://www.reddit.com/r/UseApolloIo/comments/1ok7jn8/what_rcoldemail_got_wrong_about_apollos_email/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/UseApolloIo thread regarding the technical inability of native email verification tools to validate catch-all corporate domains.'
  },
  {
    source_id: 'src_bps_reddit_google_yahoo_rules',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'unverified_static_inspection',
    research_use_permission: 'terms_governed',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://www.reddit.com/r/sales/comments/17x41iv/google_and_yahoo_cracking_down_on_bulk_senders/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/sales thread on Google and Yahoo bulk sender policy enforcement and 0.3% spam complaint thresholds altering outbound practices.'
  },
  {
    source_id: 'src_bps_reddit_domain_burn',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'unverified_static_inspection',
    research_use_permission: 'terms_governed',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://www.reddit.com/r/SaaS/comments/1gchi5a/burned_domain_name_all_emails_goes_to_spam_how_to/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/SaaS thread detailing sender domain reputation destruction resulting from cold outbound sequences without root domain isolation.'
  },
  {
    source_id: 'src_bps_reddit_warmup_pool_detection',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'unverified_static_inspection',
    research_use_permission: 'terms_governed',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://www.reddit.com/r/email/comments/1ard1bg/did_google_and_yahoo_just_kill_cold_email/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/email discussion regarding algorithmic detection of automated peer-to-peer warmup pools by Google Workspace and Microsoft 365.'
  },
  {
    source_id: 'src_bps_reddit_mta_discrepancy',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'unverified_static_inspection',
    research_use_permission: 'terms_governed',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://www.reddit.com/r/marketing/comments/1l8s7xy/multi_touch_attribution_especially_lastclick/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/marketing discussion on discrepancies between ad platform walled-garden conversion reporting and CRM closed-loop revenue records.'
  },
  {
    source_id: 'src_bps_reddit_lifecycle_corruption',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'unverified_static_inspection',
    research_use_permission: 'terms_governed',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://www.reddit.com/r/revops/comments/1xikp47/attribution_platforms_what_to_look_out_for/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/revops thread analyzing how irregular sales rep CRM stage updates and skipped lifecycle transitions corrupt attribution modeling.'
  },
  {
    source_id: 'src_bps_reddit_dark_social',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'unverified_static_inspection',
    research_use_permission: 'terms_governed',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://www.reddit.com/r/b2bmarketing/comments/1r3y461/how_do_you_handle_marketing_analytics_when/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/b2bmarketing thread discussing technical inability of web analytics and UTM parameters to measure private community word-of-mouth.'
  },
  {
    source_id: 'src_bps_reddit_salesforce_round_robin',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'unverified_static_inspection',
    research_use_permission: 'terms_governed',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://www.reddit.com/r/salesforce/comments/1i3pd08/has_anyone_found_a_good_way_to_build_round_robin/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/salesforce thread detailing failures and distribution skews in record-triggered flows when assigning mass-imported inbound leads.'
  },
  {
    source_id: 'src_bps_reddit_lead_routing_drop',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    access_method: 'manual_browser_review',
    metadata_verification_method: 'unverified_static_inspection',
    research_use_permission: 'terms_governed',
    reuse_restriction: 'internal_research_only_no_republication',
    source_verification_status: 'verified_canonical_url',
    exact_source_url: 'https://www.reddit.com/r/revops/comments/1xsep8d/how_do_you_know_your_lead_routing_actually_worked/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/revops discussion on silent lead losses where conflicting criteria between marketing tools and CRM assign leads to unmonitored queues.'
  }
];

// 2. Buyer-Pain Signals (Entity 8: Public Buyer-Pain Signals from Data Dictionary)
// Extended with evidence_classification and recalibrated confidence & dates
const buyerPainSignals = [
  // --- HubSpot Community (5 signals) ---
  {
    pain_signal_id: 'bps_hubspot_contact_unmerge',
    evidence_classification: 'Buyer-reported operational problem',
    problem_category: 'CRM and Revenue Operations',
    problem_summary: 'Lack of a native unmerge function permanently combines contact timelines and activity records if an accidental merge occurs.',
    affected_workflow: 'Contact Deduplication & Data Management',
    affected_product_name: 'HubSpot (edition unspecified)',
    affected_product_category: 'CRM and Revenue Operations',
    source_type: 'Vendor Community Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Accidental merges permanently combine histories and require manual contact recreation',
    source_url: 'https://community.hubspot.com/t/how-to-un-merge-contacts/14028',
    source_date: null,
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Applies to HubSpot contact management architecture; community thread spans multiple years. Source publication date unverified from static HTML; researcher observation date recorded.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_hubspot_association_limits',
    evidence_classification: 'Technical defect or limitation',
    problem_category: 'CRM and Revenue Operations',
    problem_summary: 'Hard limits on record associations and a lifetime 250 merge cap per contact block high-volume B2B enterprise account hierarchies.',
    affected_workflow: 'Custom Object Data Architecture',
    affected_product_name: 'HubSpot (edition unspecified)',
    affected_product_category: 'CRM and Revenue Operations',
    source_type: 'Vendor Community Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'API association rejections and record merge blocking when hitting association limits',
    source_url: 'https://community.hubspot.com/t/increase-association-limit-per-record-in-custom-object/48645',
    source_date: null,
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Reflects platform association limits documented in HubSpot community discussions and developer documentation. Thread publication date unverified from static HTML.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_hubspot_custom_object_reporting',
    evidence_classification: 'Technical defect or limitation',
    problem_category: 'Analytics and Attribution',
    problem_summary: 'Custom object reporting lacks native cross-object calculation and deep attribution filtering available on standard objects.',
    affected_workflow: 'Multi-Object Attribution & Pipeline Reporting',
    affected_product_name: 'HubSpot (edition unspecified)',
    affected_product_category: 'CRM and Revenue Operations',
    source_type: 'Vendor Community Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Inability to build unified cross-object conversion reports without external warehouse BI',
    source_url: 'https://community.hubspot.com/t/custom-object-reporting-limited-capabilities/88644',
    source_date: null,
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Describes reporting engine constraints on non-standard objects within HubSpot Enterprise editions. Publication date unverified from static inspection.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_hubspot_merge_webhook_omission',
    evidence_classification: 'Technical defect or limitation',
    problem_category: 'Workflow Automation',
    problem_summary: 'Contact merge actions do not fire standard property-change webhooks, leaving downstream data lakes and external systems desynchronized.',
    affected_workflow: 'Downstream CRM Synchronization',
    affected_product_name: 'HubSpot (edition unspecified)',
    affected_product_category: 'CRM and Revenue Operations',
    source_type: 'Vendor Community Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Downstream databases and data warehouses retain stale duplicate records following CRM merges',
    source_url: 'https://community.hubspot.com/t/merging-contacts-does-not-fire-webhooks-for-properties-that-are-changed/11421',
    source_date: null,
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Identifies an architectural event emission gap in HubSpot webhook dispatcher during record consolidation. Exact publication date unverified from static HTML.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_hubspot_workflow_merge_triggers',
    evidence_classification: 'Technical defect or limitation',
    problem_category: 'Workflow Automation',
    problem_summary: 'Native workflow triggers cannot detect when a contact or company record has been merged, preventing automated cleanup routines.',
    affected_workflow: 'Automated Pipeline & Account Hygiene',
    affected_product_name: 'HubSpot (edition unspecified)',
    affected_product_category: 'CRM and Revenue Operations',
    source_type: 'Vendor Community Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Requires polling APIs or manual audits to detect merged entities and clean up external records',
    source_url: 'https://community.hubspot.com/t/webhooks-to-trigger-on-merge/37412',
    source_date: null,
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Highlights automation engine trigger boundaries for record lifecycle state transitions. Exact publication date unverified from static inspection.',
    publication_status: 'Internal only'
  },

  // --- GitHub Issue Trackers (8 signals) ---
  {
    pain_signal_id: 'bps_github_n8n_webhook_deregistration',
    evidence_classification: 'Technical defect or limitation',
    problem_category: 'Workflow Automation',
    problem_summary: 'Webhook node execution hanging in complex workflows reported on issue tracker; issue closed and classified as support query rather than core defect.',
    affected_workflow: 'Inbound Lead & Webhook Processing',
    affected_product_name: 'n8n',
    affected_product_category: 'Workflow Automation',
    source_type: 'Open Source Issue Tracker',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'User reported execution hangs under specific workflow configurations; closed as support issue',
    source_url: 'https://github.com/n8n-io/n8n/issues/23051',
    source_date: '2025-12-10',
    observation_date: '2026-11-14',
    confidence: 'Medium',
    limitations: 'Closed GitHub issue labelled as closed:support-issue rather than confirmed product bug. Captures reported friction, not verified systemic defect.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_github_n8n_salesforce_session_leak',
    evidence_classification: 'Technical defect or limitation',
    problem_category: 'Workflow Automation',
    problem_summary: 'Salesforce workflow action node fails to reuse authenticated session tokens across item batches, triggering rapid API quota exhaustion.',
    affected_workflow: 'CRM Integration & Batch Record Sync',
    affected_product_name: 'n8n',
    affected_product_category: 'Workflow Automation',
    source_type: 'Open Source Issue Tracker',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Exhaustion of daily Salesforce API request allocations due to redundant authentication requests',
    source_url: 'https://github.com/n8n-io/n8n/issues/31948',
    source_date: '2026-06-09',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Pertains to token lifecycle management in automated connector nodes interfacing with enterprise CRM endpoints; confirmed in node codebase.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_github_airbyte_hubspot_upsert_crash',
    evidence_classification: 'Technical defect or limitation',
    problem_category: 'Workflow Automation',
    problem_summary: 'HubSpot destination connector halts entire sync batches upon encountering HTTP 409 conflict errors instead of performing individual fallbacks.',
    affected_workflow: 'Data Ingestion & Reverse ETL Sync',
    affected_product_name: 'Airbyte',
    affected_product_category: 'Workflow Automation',
    source_type: 'Open Source Issue Tracker',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Complete sync failure and pipeline halting when batch encounters a duplicate email conflict (HTTP 409)',
    source_url: 'https://github.com/airbytehq/airbyte/issues/74716',
    source_date: '2026-03-10',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Documents batch error handling deficiency in open-source data replication connector; verified with stack trace reproduction.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_github_airbyte_hubspot_token_expiry',
    evidence_classification: 'Technical defect or limitation',
    problem_category: 'Workflow Automation',
    problem_summary: 'HubSpot source connector fails to refresh OAuth tokens during protracted association syncs exceeding token expiration intervals.',
    affected_workflow: 'CRM Data Extraction & Warehouse Ingestion',
    affected_product_name: 'Airbyte',
    affected_product_category: 'Workflow Automation',
    source_type: 'Open Source Issue Tracker',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Pipeline termination mid-sync requiring manual connector re-authentication and sync restart',
    source_url: 'https://github.com/airbytehq/airbyte/issues/62467',
    source_date: '2025-07-01',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Pertains to OAuth refresh lifecycle handling during long-running full-refresh extraction streams on large accounts.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_github_airbyte_salesforce_schema_drift',
    evidence_classification: 'Technical defect or limitation',
    problem_category: 'Workflow Automation',
    problem_summary: 'Salesforce source connector drops records silently in incremental streams when custom field definitions undergo schema drift.',
    affected_workflow: 'CRM Change Data Capture & Analytics Sync',
    affected_product_name: 'Airbyte',
    affected_product_category: 'Workflow Automation',
    source_type: 'Open Source Issue Tracker',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Silent omission of updated records from incremental sync streams following field modifications',
    source_url: 'https://github.com/airbytehq/airbyte/issues/77627',
    source_date: '2026-04-30',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Demonstrates fragility of cursor-based incremental syncs against dynamic CRM custom field schemas; open community bug.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_github_hubspot_sdk_memory_leak',
    evidence_classification: 'Technical defect or limitation',
    problem_category: 'Workflow Automation',
    problem_summary: 'Instantiating dynamic HubSpot API clients in multi-tenant Node.js services induces memory leaks due to uncollected HTTP agents.',
    affected_workflow: 'Custom GTM Microservices & API Integration',
    affected_product_name: 'HubSpot (edition unspecified)',
    affected_product_category: 'CRM and Revenue Operations',
    source_type: 'Open Source Issue Tracker',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Node.js process crashes and high memory consumption under high-volume event ingestion microservices',
    source_url: 'https://github.com/HubSpot/hubspot-api-nodejs/issues/657',
    source_date: '2025-08-25',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Technical software defect in official client library affecting backend developers building custom CRM middleware.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_github_posthog_clickhouse_race_condition',
    evidence_classification: 'Technical defect or limitation',
    problem_category: 'Analytics and Attribution',
    problem_summary: 'Concurrent person profile merges in ClickHouse ingestion pipeline create race conditions that cause duplicate or dangling person records.',
    affected_workflow: 'User Identity Resolution & Product Analytics',
    affected_product_name: 'PostHog',
    affected_product_category: 'Analytics and Attribution',
    source_type: 'Open Source Issue Tracker',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Corrupted identity graphs and split person profiles during rapid multi-device authentication events',
    source_url: 'https://github.com/PostHog/posthog/issues/20187',
    source_date: '2024-02-08',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Technical concurrency challenge in distributed analytics database handling high-frequency identity resolution events.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_github_posthog_event_association_spike',
    evidence_classification: 'Technical defect or limitation',
    problem_category: 'Analytics and Attribution',
    problem_summary: "PostHog Workflows push-step defect where Distinct ID input failed token lookup against the run's person; resolved via PR #120237 (closed).",
    affected_workflow: 'Workflow Automation & Push Notification Dispatch',
    affected_product_name: 'PostHog',
    affected_product_category: 'Analytics and Attribution',
    source_type: 'Open Source Issue Tracker',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Push notification delivery failure in Workflows step when looking up user tokens for distinct IDs; resolved in PR #120237',
    source_url: 'https://github.com/PostHog/posthog/issues/120326',
    source_date: '2026-10-20',
    observation_date: '2026-11-14',
    confidence: 'Medium',
    limitations: "Documents a software defect in PostHog Workflows push-step token lookup (issue #120326). Closed following resolution in PR #120237; verified creation date 2026-10-20.",
    publication_status: 'Internal only'
  },

  // --- Hacker News (5 signals) ---
  {
    pain_signal_id: 'bps_yc_email_deliverability_crackdown',
    evidence_classification: 'Architectural or practitioner discussion',
    problem_category: 'Sales Engagement and Outbound',
    problem_summary: 'Major mailbox providers enforce strict technical authentication standards (SPF, DKIM, DMARC, and one-click unsubscribe), increasing infrastructure configuration complexity and spam penalties for non-compliant senders.',
    affected_workflow: 'Email Authentication Infrastructure & Inbox Placement',
    affected_product_name: null,
    affected_product_category: 'Sales Engagement and Outbound',
    source_type: 'Technology Community Discussion',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Mail delivery rejection, spam-folder placement, or domain reputation degradation when sending infrastructures fail strict SPF/DKIM alignment or DMARC authentication policies',
    source_url: 'https://news.ycombinator.com/item?id=39888383',
    source_date: '2024-03-31',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Practitioner engineering discussion analyzing technical email authentication requirements and mailbox provider inbox-placement standards in 2024. Distinct from individual cold-outbound SDR complaints.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_yc_webhook_delivery_failures',
    evidence_classification: 'Architectural or practitioner discussion',
    problem_category: 'Workflow Automation',
    problem_summary: 'Technical failure scenarios in webhook implementations (network timeouts, duplicate payloads, and out-of-order delivery) require consumers to implement defensive idempotency and retry handling.',
    affected_workflow: 'Webhook Event Consumption & Idempotent Processing',
    affected_product_name: null,
    affected_product_category: 'Workflow Automation',
    source_type: 'Technology Community Discussion',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Integration state inconsistency and duplicate record processing when webhook consumers lack idempotent event handlers or fail to handle network timeouts',
    source_url: 'https://news.ycombinator.com/item?id=37514801',
    source_date: '2023-09-14',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Architectural analysis of webhook failure modes (timeouts, out-of-order delivery, duplicate processing) and defensive consumer design. Does not prove systemic silent loss across commercial SaaS.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_yc_reverse_etl_rate_limits',
    evidence_classification: 'Architectural or practitioner discussion',
    problem_category: 'CRM and Revenue Operations',
    problem_summary: 'Engineers face high maintenance burdens writing and maintaining brittle scripts to sync warehouse data into CRMs (Salesforce, HubSpot), leaving business teams dependent on manual CSV uploads.',
    affected_workflow: 'Warehouse-to-CRM Sync & Data Pipeline Maintenance',
    affected_product_name: null,
    affected_product_category: 'CRM and Revenue Operations',
    source_type: 'Technology Community Discussion',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'High engineering maintenance burden from brittle warehouse-to-SaaS sync scripts, and reliance on manual CSV exports and uploads when engineering time is unavailable',
    source_url: 'https://news.ycombinator.com/item?id=29188544',
    source_date: '2021-11-11',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Practitioner and founder discussion in Hightouch launch thread documenting operational fragility of custom warehouse-to-SaaS scripts and manual CSV workflows. Does not establish destination API concurrency limits.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_yc_unmonitored_webhook_outages',
    evidence_classification: 'Architectural or practitioner discussion',
    problem_category: 'Workflow Automation',
    problem_summary: 'Building and maintaining reliable webhook delivery infrastructure requires substantial engineering overhead to manage endpoint failures, retry scheduling, queue isolation, rate limiting, and failure alerting.',
    affected_workflow: 'Webhook Delivery Infrastructure & Integration Monitoring',
    affected_product_name: null,
    affected_product_category: 'Workflow Automation',
    source_type: 'Technology Community Discussion',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Significant engineering time and ongoing maintenance required to manage customer endpoint failures, retries, and delivery monitoring without degrading core systems',
    source_url: 'https://news.ycombinator.com/item?id=27528202',
    source_date: '2021-06-16',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Practitioner and founder discussion in Svix launch thread documenting the architectural complexity and operational burden of managing webhook retries and delivery recovery. Does not prove widespread silent data loss.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_yc_india_emandate_friction',
    evidence_classification: 'Regulatory or policy context',
    problem_category: 'Cross-Category / Unclassified',
    problem_summary: 'Historical practitioner discussion (Dec 2021) regarding operational uncertainty and merchant transition friction during the implementation of RBI Card-on-File (CoF) storage restrictions and tokenization rules.',
    affected_workflow: 'Card-on-File Data Storage & Tokenization Compliance',
    affected_product_name: null,
    affected_product_category: null,
    source_type: 'Technology Community Discussion',
    geographic_scope: 'India-specific',
    explicit_reported_impact: 'Operational uncertainty regarding payment gateway readiness and tokenization compliance workflows during initial regulatory transition',
    source_url: 'https://news.ycombinator.com/item?id=29587752',
    source_date: '2021-12-17',
    observation_date: '2026-11-14',
    confidence: 'Low',
    limitations: 'Documents historical December 2021 practitioner commentary regarding the initial RBI Card-on-File Tokenization circular (prohibiting merchants/aggregators from storing actual card data). Distinct from subsequent recurring e-mandate AFA requirements and 2026 consolidated Digital Payments Master Directions (which operate on distinct legal bases and do not repeal card storage restrictions). Does not establish SaaS subscription renewal failures, customer churn, or forced wire transfers.',
    publication_status: 'Internal only'
  },

  // --- Reddit Discussions (12 signals) ---
  {
    pain_signal_id: 'bps_reddit_apollo_bounce_rates',
    evidence_classification: 'Buyer-reported operational problem',
    problem_category: 'Prospecting and Enrichment',
    problem_summary: 'Practitioners report high email bounce rates on Apollo.io contact exports, indicating database staleness unless gated by secondary real-time verification.',
    affected_workflow: 'B2B Contact List Building & Outbound',
    affected_product_name: 'Apollo.io',
    affected_product_category: 'Prospecting and Enrichment',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Users report bounce rates exceeding acceptable thresholds causing domain sender reputation damage',
    source_url: 'https://www.reddit.com/r/SaaS/comments/1r1ntpp/we_got_tired_of_40_bounce_rates_from_apollo_so_we/',
    source_date: null,
    observation_date: '2026-11-14',
    confidence: 'Medium',
    limitations: 'Practitioner post claiming high bounce rates; specific rate claims reflect anecdotal experience rather than audited benchmark. Source date unverified from static HTML.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_clay_dual_credit_cost',
    evidence_classification: 'Buyer-reported operational problem',
    problem_category: 'Prospecting and Enrichment',
    problem_summary: 'Compounding dual-credit consumption model (data credits plus action credits) leads to unpredictable expenditure during bulk list enrichment.',
    affected_workflow: 'Data Enrichment & Account Research',
    affected_product_name: 'Clay',
    affected_product_category: 'Prospecting and Enrichment',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Unexpected billing overages and rapid credit exhaustion when running multi-step AI and waterfall enrichments',
    source_url: 'https://www.reddit.com/r/techsales/comments/1sahaaq/how_are_you_managing_enrichment_costs_with_clay/',
    source_date: null,
    observation_date: '2026-11-14',
    confidence: 'Medium',
    limitations: 'Practitioner pricing feedback regarding credit burn dynamics; cost impact varies by individual table workflow configuration. Publication date unverified.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_clay_waterfall_maintenance',
    evidence_classification: 'Buyer-reported operational problem',
    problem_category: 'Prospecting and Enrichment',
    problem_summary: 'Operational complexity and cost of maintaining multi-column waterfall enrichment sequences prompts teams to seek direct API alternatives.',
    affected_workflow: 'Waterfall Data Sourcing Architecture',
    affected_product_name: 'Clay',
    affected_product_category: 'Prospecting and Enrichment',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'High engineering maintenance time spent updating column logic and reconciling failed provider steps',
    source_url: 'https://www.reddit.com/r/SalesOperations/comments/1uyd558/best_clay_alternatives_for_waterfall_enrichment/',
    source_date: null,
    observation_date: '2026-11-14',
    confidence: 'Medium',
    limitations: 'Operational perspective comparing turnkey enrichment aggregators against custom in-house API pipelines. Publication date unverified from static HTML.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_apollo_catchall_validation',
    evidence_classification: 'Technical defect or limitation',
    problem_category: 'Prospecting and Enrichment',
    problem_summary: 'Native email verification struggles to determine deliverability on catch-all corporate domains, forcing reliance on specialized verification tools.',
    affected_workflow: 'Lead Verification & Email Deliverability',
    affected_product_name: 'Apollo.io',
    affected_product_category: 'Prospecting and Enrichment',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Uncertain deliverability on catch-all domains leading to suppressed prospecting volumes or mailbox risk',
    source_url: 'https://www.reddit.com/r/UseApolloIo/comments/1ok7jn8/what_rcoldemail_got_wrong_about_apollos_email/',
    source_date: null,
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Technical limitation of SMTP handshake verification protocols on enterprise mail servers. Publication date unverified from static inspection.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_google_yahoo_sender_rules',
    evidence_classification: 'Regulatory or policy context',
    problem_category: 'Sales Engagement and Outbound',
    problem_summary: 'Google and Yahoo 0.3% spam complaint threshold necessitates complex multi-domain and multi-inbox rotation architectures.',
    affected_workflow: 'Outbound Campaign Operations',
    affected_product_name: null,
    affected_product_category: 'Sales Engagement and Outbound',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Requirement to purchase and rotate secondary domains and limit daily send volume to 30-50 emails per inbox',
    source_url: 'https://www.reddit.com/r/sales/comments/17x41iv/google_and_yahoo_cracking_down_on_bulk_senders/',
    source_date: null,
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Operational reaction to major mailbox provider policy enforcement enacted in early 2024. Publication date unverified from static inspection.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_domain_burn_contamination',
    evidence_classification: 'Buyer-reported operational problem',
    problem_category: 'Sales Engagement and Outbound',
    problem_summary: 'Aggressive outbound email sequencing burns domain sender reputation, inadvertently contaminating primary corporate email deliverability.',
    affected_workflow: 'Domain Reputation & Email Deliverability',
    affected_product_name: null,
    affected_product_category: 'Sales Engagement and Outbound',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Operational email deliverability (invoices, password resets) impacted when primary corporate root domain is burned',
    source_url: 'https://www.reddit.com/r/SaaS/comments/1gchi5a/burned_domain_name_all_emails_goes_to_spam_how_to/',
    source_date: null,
    observation_date: '2026-11-14',
    confidence: 'Medium',
    limitations: 'Risk manifestation caused by failure to isolate transactional and marketing email streams on distinct subdomains. Publication date unverified.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_warmup_pool_detection',
    evidence_classification: 'Technical defect or limitation',
    problem_category: 'Sales Engagement and Outbound',
    problem_summary: 'Mailbox providers detect and penalize artificial peer-to-peer email warmup networks, invalidating traditional warmup tools.',
    affected_workflow: 'Inbox Warmup & Cold Outreach',
    affected_product_name: null,
    affected_product_category: 'Sales Engagement and Outbound',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Immediate blacklisting and domain suspension when automated warmup traffic is fingerprinted',
    source_url: 'https://www.reddit.com/r/email/comments/1ard1bg/did_google_and_yahoo_just_kill_cold_email/',
    source_date: null,
    observation_date: '2026-11-14',
    confidence: 'Medium',
    limitations: 'Reflects algorithmic fingerprinting advancements by Google Workspace and Microsoft 365 security filters. Publication date unverified from static HTML.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_mta_ad_network_discrepancy',
    evidence_classification: 'Buyer-reported operational problem',
    problem_category: 'Analytics and Attribution',
    problem_summary: 'Ad platform self-attribution models report substantially more conversions than CRM backend records, creating attribution discrepancy.',
    affected_workflow: 'Marketing Attribution & Spend Optimization',
    affected_product_name: null,
    affected_product_category: 'Analytics and Attribution',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Severe budget misallocation and conflict between paid acquisition teams and finance over reported ROI',
    source_url: 'https://www.reddit.com/r/marketing/comments/1l8s7xy/multi_touch_attribution_especially_lastclick/',
    source_date: null,
    observation_date: '2026-11-14',
    confidence: 'Medium',
    limitations: 'Demonstrates persistent conflict between walled-garden advertising platforms and CRM closed-loop revenue reporting. Publication date unverified.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_crm_lifecycle_stage_corruption',
    evidence_classification: 'Buyer-reported operational problem',
    problem_category: 'CRM and Revenue Operations',
    problem_summary: 'Attribution software produces flawed pipeline metrics when sales reps manually advance or skip CRM lifecycle stages.',
    affected_workflow: 'Revenue Operations & Pipeline Attribution',
    affected_product_name: null,
    affected_product_category: 'CRM and Revenue Operations',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Attribution models produce invalid campaign touchpoint metrics due to skipped deal stages',
    source_url: 'https://www.reddit.com/r/revops/comments/1xikp47/attribution_platforms_what_to_look_out_for/',
    source_date: null,
    observation_date: '2026-11-14',
    confidence: 'Medium',
    limitations: 'Reveals dependence of algorithmic attribution models on rigid CRM operational discipline. Publication date unverified from static HTML.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_dark_social_tracking_gap',
    evidence_classification: 'Architectural or practitioner discussion',
    problem_category: 'Marketing Automation and ABM',
    problem_summary: 'Standard marketing analytics and UTM tracking cannot capture private community, podcast, and peer recommendations (dark social).',
    affected_workflow: 'Buyer Journey Tracking & Lead Source Attribution',
    affected_product_name: null,
    affected_product_category: 'Marketing Automation and ABM',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Undervaluation of high-intent organic community advocacy and overallocation to low-intent paid search',
    source_url: 'https://www.reddit.com/r/b2bmarketing/comments/1r3y461/how_do_you_handle_marketing_analytics_when/',
    source_date: null,
    observation_date: '2026-11-14',
    confidence: 'Medium',
    limitations: 'Fundamental tracking barrier in B2B buying journeys where discussions happen in untracked private channels. Publication date unverified.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_flow_round_robin_batch_failure',
    evidence_classification: 'Technical defect or limitation',
    problem_category: 'CRM and Revenue Operations',
    problem_summary: 'Salesforce record-triggered flows for round-robin assignment fail or produce skewed distributions during bulk CSV uploads.',
    affected_workflow: 'Inbound Lead Routing & Assignment',
    affected_product_name: 'Salesforce',
    affected_product_category: 'CRM and Revenue Operations',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Unbalanced lead distribution, rep dissatisfaction, and governor limit exceptions during list imports',
    source_url: 'https://www.reddit.com/r/salesforce/comments/1i3pd08/has_anyone_found_a_good_way_to_build_round_robin/',
    source_date: null,
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Flow execution limit and locking dynamics when executing custom assignment logic on concurrent bulk records. Publication date unverified.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_lead_routing_silent_drop',
    evidence_classification: 'Buyer-reported operational problem',
    problem_category: 'Marketing Automation and ABM',
    problem_summary: 'Conflicting routing rules between marketing automation and CRM cause high-value inbound leads to fall into unassigned queues.',
    affected_workflow: 'Inbound Lead Qualification & Handoff',
    affected_product_name: null,
    affected_product_category: 'Marketing Automation and ABM',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'High-value inbound leads languish untouched in default queues, causing missed SLAs and lost revenue',
    source_url: 'https://www.reddit.com/r/revops/comments/1xsep8d/how_do_you_know_your_lead_routing_actually_worked/',
    source_date: null,
    observation_date: '2026-11-14',
    confidence: 'Medium',
    limitations: 'Operational vulnerability occurring at the boundary between marketing form handlers and sales rep assignment rules. Publication date unverified.',
    publication_status: 'Internal only'
  }
];

// Helper to generate claim-level fact evidence for each buyer-pain signal
// entity_type: "PublicBuyerPain", claim_type: "public_buyer_pain" per Data Dictionary
const factEvidence = buyerPainSignals.map((signal) => {
  const source = evidenceSources.find(s => s.exact_source_url === signal.source_url);
  if (!source) {
    throw new Error(`No matching evidence source found for signal URL: ${signal.source_url}`);
  }

  const excerptMap = {
    bps_hubspot_contact_unmerge: 'Practitioners report accidental contact merges permanently blend history and notes with no unmerge rollback option.',
    bps_hubspot_association_limits: 'Users encounter custom object association caps and a hard 250 lifetime merge limit on contact records.',
    bps_hubspot_custom_object_reporting: 'Community members document limitations in cross-object attribution and filtering on custom object data.',
    bps_hubspot_merge_webhook_omission: 'Developers observe that merging contact records does not fire property change webhooks for updated fields.',
    bps_hubspot_workflow_merge_triggers: 'Admins highlight that HubSpot workflows lack enrollment triggers to automate actions when records are merged.',
    bps_github_n8n_webhook_deregistration: 'Issue report documents webhook execution hanging; closed and classified as support query rather than core defect.',
    bps_github_n8n_salesforce_session_leak: 'Issue report describes Salesforce action node creating fresh login sessions per batch item, exhausting API limits.',
    bps_github_airbyte_hubspot_upsert_crash: 'Issue report shows Airbyte HubSpot destination halting entire sync runs on HTTP 409 duplicate email conflicts.',
    bps_github_airbyte_hubspot_token_expiry: 'Issue report details Airbyte HubSpot source connector OAuth token expiration during long-running association syncs.',
    bps_github_airbyte_salesforce_schema_drift: 'Issue report documents Airbyte Salesforce connector silently omitting records in incremental streams after field changes.',
    bps_github_hubspot_sdk_memory_leak: 'Issue report documents Node.js memory leaks from uncollected HTTP agents in dynamic client instantiations.',
    bps_github_posthog_clickhouse_race_condition: 'Issue report details race conditions in ClickHouse during concurrent person profile merge operations.',
    bps_github_posthog_event_association_spike: "Issue report documents Workflows push step ignoring Distinct ID input and failing token lookup; resolved via PR #120237.",
    bps_yc_email_deliverability_crackdown: 'Discussion analyzes technical mailbox provider enforcement of SPF, DKIM, DMARC authentication standards and inbox placement penalties.',
    bps_yc_webhook_delivery_failures: 'Discussion analyzes technical webhook failure scenarios including timeouts, out-of-order delivery, duplicates, and the necessity of consumer idempotency.',
    bps_yc_reverse_etl_limits: 'Discussion documents high maintenance overhead of brittle custom scripts to sync warehouse data to CRMs and reliance on manual CSV uploads.',
    bps_yc_unmonitored_webhook_outages: 'Discussion highlights the engineering complexity and maintenance burden of managing webhook retries, monitoring, queue isolation, and endpoint failure recovery.',
    bps_yc_india_emandate_friction: 'Historical discussion outlines practitioner uncertainty regarding the initial implementation of RBI card-on-file data storage restrictions and tokenization guidelines.',
    bps_reddit_apollo_bounce_rates: 'Practitioners report elevated bounce rates on Apollo.io contact exports without secondary email verification.',
    bps_reddit_clay_dual_credit_cost: 'Users discuss compounding credit burn from combined data and action credits in Clay multi-step tables.',
    bps_reddit_clay_waterfall_maintenance: 'Admins discuss the high maintenance overhead and cost of managing multi-provider waterfall enrichment chains.',
    bps_reddit_apollo_catchall_validation: 'Practitioners note native verification tools cannot reliably determine deliverability on catch-all email domains.',
    bps_reddit_google_yahoo_sender_rules: 'Sales reps discuss Google and Yahoo 0.3% spam threshold forcing complex multi-domain and multi-inbox rotation setups.',
    bps_reddit_domain_burn_contamination: 'Users document how aggressive outbound sequences burned primary root domains, sending operational emails to spam.',
    bps_reddit_warmup_pool_detection: 'Practitioners analyze how mailbox algorithms detect and blacklist artificial peer-to-peer email warmup networks.',
    bps_reddit_mta_ad_network_discrepancy: 'Marketers discuss ad network attribution reporting substantially more conversions than verified backend CRM revenue.',
    bps_reddit_crm_lifecycle_stage_corruption: 'RevOps practitioners explain how skipped deal stages and delayed CRM updates invalidate attribution modeling.',
    bps_reddit_dark_social_tracking_gap: 'Marketers outline the inability of UTMs and web analytics to track B2B buyer conversations in private channels.',
    bps_reddit_flow_round_robin_batch_failure: 'Admins report Salesforce record-triggered flows failing or skewing lead distribution during bulk CSV imports.',
    bps_reddit_lead_routing_silent_drop: 'RevOps managers identify scenarios where conflicting routing rules cause inbound leads to sit unnoticed in default queues.'
  };

  const idSuffix = signal.pain_signal_id.replace(/^bps_/, '');
  const excerpt = excerptMap[signal.pain_signal_id] || signal.problem_summary;

  return {
    evidence_id: `evd_bps_${idSuffix}`,
    entity_type: 'PublicBuyerPain',
    entity_id: signal.pain_signal_id,
    field_name: 'problem_summary',
    claim_value: signal.problem_summary,
    claim_type: 'public_buyer_pain',
    source_id: source.source_id,
    evidence_excerpt: excerpt,
    verified_at: '2026-11-14',
    confidence: signal.confidence,
    publication_status: 'Internal only'
  };
});

// 4. Recurrence Clusters & Unclustered Mapping
// Canonical 5 multi-source themes and 5 unclustered/isolated observations.
// Note: Metrics, classification subtotals, and confidence distributions are computed programmatically from canonical signals.
const recurrenceThemes = [
  {
    theme_id: 'theme_webhook_connector_fragility',
    theme_name: 'Webhook & Connector Integration Fragility',
    description: 'Integration failures resulting from silent webhook de-registrations, connection session leaks, unhandled schema drift, and token refresh crashes across automation platforms and CRM connectors.',
    recurrence_classification: 'Recurring technical limitation within this sample',
    supporting_signal_ids: [
      'bps_github_n8n_webhook_deregistration',
      'bps_github_n8n_salesforce_session_leak',
      'bps_github_airbyte_hubspot_upsert_crash',
      'bps_github_airbyte_hubspot_token_expiry',
      'bps_github_airbyte_salesforce_schema_drift',
      'bps_hubspot_merge_webhook_omission',
      'bps_yc_webhook_delivery_failures',
      'bps_yc_unmonitored_webhook_outages'
    ]
  },
  {
    theme_id: 'theme_crm_record_immutability_limits',
    theme_name: 'CRM Record Immutability, Limits & Routing',
    description: 'Operational friction in core CRM databases arising from irreversible contact merges, hard association limits, silent workflow merge trigger omissions, and round-robin lead assignment failures.',
    recurrence_classification: 'Repeated observation within this sample',
    supporting_signal_ids: [
      'bps_hubspot_contact_unmerge',
      'bps_hubspot_association_limits',
      'bps_hubspot_workflow_merge_triggers',
      'bps_reddit_flow_round_robin_batch_failure',
      'bps_reddit_lead_routing_silent_drop'
    ]
  },
  {
    theme_id: 'theme_outbound_email_authentication_deliverability',
    theme_name: 'Outbound Email Authentication & Deliverability',
    description: 'Deliverability degradation, spam placement, and domain contamination caused by mailbox provider authentication enforcement (SPF/DKIM/DMARC), shared warmup pool fingerprinting, and lack of domain isolation.',
    recurrence_classification: 'Repeated observation within this sample',
    supporting_signal_ids: [
      'bps_yc_email_deliverability_crackdown',
      'bps_reddit_google_yahoo_sender_rules',
      'bps_reddit_domain_burn_contamination',
      'bps_reddit_warmup_pool_detection'
    ]
  },
  {
    theme_id: 'theme_prospecting_data_decay_credit_economics',
    theme_name: 'Prospecting Data Decay & Credit Economics',
    description: 'Friction in B2B contact prospecting caused by database contact decay, catch-all server validation inaccuracies, multi-provider waterfall script maintenance, and platform credit consumption economics.',
    recurrence_classification: 'Potential buyer-pain hypothesis requiring validation',
    supporting_signal_ids: [
      'bps_reddit_apollo_bounce_rates',
      'bps_reddit_clay_dual_credit_cost',
      'bps_reddit_clay_waterfall_maintenance',
      'bps_reddit_apollo_catchall_validation'
    ]
  },
  {
    theme_id: 'theme_attribution_gaps_crm_stage_corruption',
    theme_name: 'Attribution Gaps & CRM Stage Corruption',
    description: 'Revenue attribution discrepancies between self-attributing ad platforms, custom object reporting limitations, manual CRM lifecycle stage corruption, and uncaptured dark social touchpoints.',
    recurrence_classification: 'Potential buyer-pain hypothesis requiring validation',
    supporting_signal_ids: [
      'bps_hubspot_custom_object_reporting',
      'bps_reddit_mta_ad_network_discrepancy',
      'bps_reddit_crm_lifecycle_stage_corruption',
      'bps_reddit_dark_social_tracking_gap'
    ]
  }
];

const unclusteredObservations = [
  {
    signal_id: 'bps_yc_reverse_etl_rate_limits',
    reason: 'Analyzes the engineering burden of maintaining custom warehouse-to-SaaS sync scripts and business team dependency on manual CSV uploads. Kept unclustered from connector bug themes because it represents a broad architectural discussion on data warehousing vs. point-to-point scripts rather than a reproducible connector defect.'
  },
  {
    signal_id: 'bps_yc_india_emandate_friction',
    reason: 'Documents historical December 2021 practitioner uncertainty regarding the implementation of the RBI Card-on-File Tokenization directive. Kept unclustered due to its unique statutory central bank focus.'
  },
  {
    signal_id: 'bps_github_hubspot_sdk_memory_leak',
    reason: 'Documents Node.js HTTP agent handle leaks in dynamic client instantiations. Unclustered as a specialized code-level client library middleware defect.'
  },
  {
    signal_id: 'bps_github_posthog_clickhouse_race_condition',
    reason: 'ClickHouse concurrency race condition during person profile merges. Unclustered as a database-internal distributed concurrency defect.'
  },
  {
    signal_id: 'bps_github_posthog_event_association_spike',
    reason: 'Closed Workflows push-step defect where the step ignored Distinct ID input during token lookup (resolved via PR #120237, created 2026-10-20). Unclustered as a specific application feature defect.'
  }
];

// Programmatic calculation of theme and summary metrics
const signalMap = new Map();
buyerPainSignals.forEach(s => {
  signalMap.set(s.pain_signal_id, s);
});

const themesWithMetrics = recurrenceThemes.map(theme => {
  const classificationCounts = {
    'Buyer-reported operational problem': 0,
    'Technical defect or limitation': 0,
    'Architectural or practitioner discussion': 0,
    'Regulatory or policy context': 0
  };
  const confidenceCounts = {
    'High': 0,
    'Medium': 0,
    'Low': 0,
    'Unknown': 0
  };

  theme.supporting_signal_ids.forEach(id => {
    const signal = signalMap.get(id);
    if (!signal) {
      throw new Error(`Signal ${id} not found in canonical dataset.`);
    }
    classificationCounts[signal.evidence_classification] = (classificationCounts[signal.evidence_classification] || 0) + 1;
    confidenceCounts[signal.confidence] = (confidenceCounts[signal.confidence] || 0) + 1;
  });

  return {
    theme_id: theme.theme_id,
    theme_name: theme.theme_name,
    description: theme.description,
    recurrence_classification: theme.recurrence_classification,
    supporting_signal_ids: theme.supporting_signal_ids,
    signal_count: theme.supporting_signal_ids.length,
    classification_counts: classificationCounts,
    confidence_counts: confidenceCounts
  };
});

const unclusteredClassificationCounts = {
  'Buyer-reported operational problem': 0,
  'Technical defect or limitation': 0,
  'Architectural or practitioner discussion': 0,
  'Regulatory or policy context': 0
};
const unclusteredConfidenceCounts = {
  'High': 0,
  'Medium': 0,
  'Low': 0,
  'Unknown': 0
};

unclusteredObservations.forEach(obs => {
  const signal = signalMap.get(obs.signal_id);
  if (!signal) {
    throw new Error(`Signal ${obs.signal_id} not found in canonical dataset.`);
  }
  unclusteredClassificationCounts[signal.evidence_classification] = (unclusteredClassificationCounts[signal.evidence_classification] || 0) + 1;
  unclusteredConfidenceCounts[signal.confidence] = (unclusteredConfidenceCounts[signal.confidence] || 0) + 1;
});

const clusteredClassificationTotals = {
  'Buyer-reported operational problem': 0,
  'Technical defect or limitation': 0,
  'Architectural or practitioner discussion': 0,
  'Regulatory or policy context': 0
};
const clusteredConfidenceTotals = {
  'High': 0,
  'Medium': 0,
  'Low': 0,
  'Unknown': 0
};

themesWithMetrics.forEach(t => {
  for (const [k, v] of Object.entries(t.classification_counts)) {
    clusteredClassificationTotals[k] = (clusteredClassificationTotals[k] || 0) + v;
  }
  for (const [k, v] of Object.entries(t.confidence_counts)) {
    clusteredConfidenceTotals[k] = (clusteredConfidenceTotals[k] || 0) + v;
  }
});

const totalClassificationTotals = {
  'Buyer-reported operational problem': clusteredClassificationTotals['Buyer-reported operational problem'] + unclusteredClassificationCounts['Buyer-reported operational problem'],
  'Technical defect or limitation': clusteredClassificationTotals['Technical defect or limitation'] + unclusteredClassificationCounts['Technical defect or limitation'],
  'Architectural or practitioner discussion': clusteredClassificationTotals['Architectural or practitioner discussion'] + unclusteredClassificationCounts['Architectural or practitioner discussion'],
  'Regulatory or policy context': clusteredClassificationTotals['Regulatory or policy context'] + unclusteredClassificationCounts['Regulatory or policy context']
};

const totalConfidenceTotals = {
  'High': clusteredConfidenceTotals['High'] + unclusteredConfidenceCounts['High'],
  'Medium': clusteredConfidenceTotals['Medium'] + unclusteredConfidenceCounts['Medium'],
  'Low': clusteredConfidenceTotals['Low'] + unclusteredConfidenceCounts['Low'],
  'Unknown': clusteredConfidenceTotals['Unknown'] + unclusteredConfidenceCounts['Unknown']
};

const recurrenceClustersArtifact = {
  themes: themesWithMetrics,
  unclustered_observations: unclusteredObservations,
  summary: {
    total_signals: buyerPainSignals.length,
    clustered_signals_count: themesWithMetrics.reduce((sum, t) => sum + t.signal_count, 0),
    unclustered_signals_count: unclusteredObservations.length,
    themes_count: themesWithMetrics.length,
    classification_subtotals: {
      clustered: clusteredClassificationTotals,
      unclustered: unclusteredClassificationCounts,
      total: totalClassificationTotals
    },
    confidence_subtotals: {
      clustered: clusteredConfidenceTotals,
      unclustered: unclusteredConfidenceCounts,
      total: totalConfidenceTotals
    }
  }
};

// Output files
const signalsPath = path.join(targetDir, 'buyer_pain_signals.json');
const sourcesPath = path.join(targetDir, 'evidence_sources.json');
const evidencePath = path.join(targetDir, 'fact_evidence.json');
const clustersPath = path.join(targetDir, 'recurrence_clusters.json');

fs.writeFileSync(signalsPath, JSON.stringify(buyerPainSignals, null, 2) + '\n', 'utf8');
fs.writeFileSync(sourcesPath, JSON.stringify(evidenceSources, null, 2) + '\n', 'utf8');
fs.writeFileSync(evidencePath, JSON.stringify(factEvidence, null, 2) + '\n', 'utf8');
fs.writeFileSync(clustersPath, JSON.stringify(recurrenceClustersArtifact, null, 2) + '\n', 'utf8');

console.log('Successfully generated Phase 1.3.2 Public Buyer-Pain Pilot Dataset:');
console.log(`- ${signalsPath} (${buyerPainSignals.length} signals)`);
console.log(`- ${sourcesPath} (${evidenceSources.length} sources)`);
console.log(`- ${evidencePath} (${factEvidence.length} evidence records)`);
console.log(`- ${clustersPath} (${themesWithMetrics.length} themes, ${unclusteredObservations.length} unclustered)`);
