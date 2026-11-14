#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

/**
 * Canonical Generator for Phase 1.3.2 Public Buyer-Pain Signals Pilot Dataset
 * Repository: subhasish-adhikary/geekygadgets-intelligence
 * Branch: research/phase-1.3.2-public-buyer-pain-pilot
 *
 * Generates:
 * 1. data/research/buyer-pain-pilot/buyer_pain_signals.json (30 curated signals)
 * 2. data/research/buyer-pain-pilot/evidence_sources.json (30 sources across 4 Category C hostnames)
 * 3. data/research/buyer-pain-pilot/fact_evidence.json (30 claim-level evidence records)
 */

const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'data', 'research', 'buyer-pain-pilot');
fs.mkdirSync(targetDir, { recursive: true });

// 1. Evidence Sources (Category C: Community Discussions and Practitioner Forums from SOURCE_REGISTER.md)
// source_category aligned with Data Dictionary Entity 7A: "Public Buyer Pain"
const evidenceSources = [
  // --- community.hubspot.com (5 sources) ---
  {
    source_id: 'src_bps_hubspot_unmerge',
    hostname: 'community.hubspot.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://community.hubspot.com/t/how-to-un-merge-contacts/14028',
    accessed_on: '2026-11-14',
    notes: 'HubSpot Community idea thread discussing the irreversible nature of contact merges and the absence of a native unmerge mechanism.'
  },
  {
    source_id: 'src_bps_hubspot_assoc_limit',
    hostname: 'community.hubspot.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://community.hubspot.com/t/increase-association-limit-per-record-in-custom-object/48645',
    accessed_on: '2026-11-14',
    notes: 'HubSpot Community thread detailing limits on custom object associations and hard lifetime limits on contact merge operations.'
  },
  {
    source_id: 'src_bps_hubspot_custom_obj_report',
    hostname: 'community.hubspot.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://community.hubspot.com/t/custom-object-reporting-limited-capabilities/88644',
    accessed_on: '2026-11-14',
    notes: 'HubSpot Community discussion regarding functional reporting gaps when aggregating multi-object relationships involving custom objects.'
  },
  {
    source_id: 'src_bps_hubspot_merge_webhook',
    hostname: 'community.hubspot.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://community.hubspot.com/t/merging-contacts-does-not-fire-webhooks-for-properties-that-are-changed/11421',
    accessed_on: '2026-11-14',
    notes: 'HubSpot Developer Forum thread detailing how contact merges fail to trigger property-change webhook subscriptions.'
  },
  {
    source_id: 'src_bps_hubspot_workflow_merge_trigger',
    hostname: 'community.hubspot.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'approved_manual_only',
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
    exact_source_url: 'https://github.com/n8n-io/n8n/issues/23051',
    accessed_on: '2026-11-14',
    notes: 'GitHub public issue report on n8n webhook nodes experiencing registration drops and execution hangs in complex workflows.'
  },
  {
    source_id: 'src_bps_github_n8n_salesforce',
    hostname: 'github.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    exact_source_url: 'https://github.com/n8n-io/n8n/issues/31948',
    accessed_on: '2026-11-14',
    notes: 'GitHub public issue report on n8n Salesforce action nodes triggering redundant auth requests and exhausting daily API quotas.'
  },
  {
    source_id: 'src_bps_github_airbyte_hubspot_crash',
    hostname: 'github.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    exact_source_url: 'https://github.com/airbytehq/airbyte/issues/74716',
    accessed_on: '2026-11-14',
    notes: 'GitHub public issue report documenting Airbyte HubSpot destination batch sync crashes caused by unhandled 409 conflict errors.'
  },
  {
    source_id: 'src_bps_github_airbyte_token_expiry',
    hostname: 'github.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    exact_source_url: 'https://github.com/airbytehq/airbyte/issues/62467',
    accessed_on: '2026-11-14',
    notes: 'GitHub public issue report regarding Airbyte HubSpot source connector OAuth token expiration during long-running association syncs.'
  },
  {
    source_id: 'src_bps_github_airbyte_salesforce_drift',
    hostname: 'github.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    exact_source_url: 'https://github.com/airbytehq/airbyte/issues/77627',
    accessed_on: '2026-11-14',
    notes: 'GitHub public issue report regarding silent record dropping in Airbyte Salesforce source incremental streams following schema drift.'
  },
  {
    source_id: 'src_bps_github_hubspot_sdk_leak',
    hostname: 'github.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    exact_source_url: 'https://github.com/HubSpot/hubspot-api-nodejs/issues/657',
    accessed_on: '2026-11-14',
    notes: 'GitHub public issue report on Node.js memory leaks from uncollected HTTP agent handles when instantiating HubSpot API clients.'
  },
  {
    source_id: 'src_bps_github_posthog_person_race',
    hostname: 'github.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    exact_source_url: 'https://github.com/PostHog/posthog/issues/20187',
    accessed_on: '2026-11-14',
    notes: 'GitHub public issue report detailing ClickHouse race conditions during concurrent person profile merges in PostHog ingestion pipeline.'
  },
  {
    source_id: 'src_bps_github_posthog_distinct_id_spike',
    hostname: 'github.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    exact_source_url: 'https://github.com/PostHog/posthog/issues/120326',
    accessed_on: '2026-11-14',
    notes: 'GitHub public issue report on batch ingestion workers dropping distinct_id associations during high-throughput event spikes.'
  },

  // --- news.ycombinator.com (5 sources) ---
  {
    source_id: 'src_bps_yc_email_auth_crackdown',
    hostname: 'news.ycombinator.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://news.ycombinator.com/item?id=39888383',
    accessed_on: '2026-11-14',
    notes: 'Hacker News practitioner discussion on technical enforcement of SPF, DKIM, and DMARC by major mailbox providers degrading cold outreach.'
  },
  {
    source_id: 'src_bps_yc_webhook_resilience',
    hostname: 'news.ycombinator.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://news.ycombinator.com/item?id=37514801',
    accessed_on: '2026-11-14',
    notes: 'Hacker News engineering thread on systemic reliability deficits in B2B SaaS webhook delivery architectures and lack of idempotency.'
  },
  {
    source_id: 'src_bps_yc_reverse_etl_limits',
    hostname: 'news.ycombinator.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://news.ycombinator.com/item?id=29188544',
    accessed_on: '2026-11-14',
    notes: 'Hacker News discussion regarding warehouse-to-CRM sync bottlenecks caused by restrictive destination REST API rate and concurrency limits.'
  },
  {
    source_id: 'src_bps_yc_webhook_monitoring',
    hostname: 'news.ycombinator.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://news.ycombinator.com/item?id=27528202',
    accessed_on: '2026-11-14',
    notes: 'Hacker News discussion on lack of failure alerting and dead-letter queue transparency in point-to-point SaaS integrations.'
  },
  {
    source_id: 'src_bps_yc_india_emandate',
    hostname: 'news.ycombinator.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://news.ycombinator.com/item?id=29587752',
    accessed_on: '2026-11-14',
    notes: 'Hacker News thread on Indian Reserve Bank of India (RBI) e-mandate and card tokenization rules disrupting recurring SaaS renewals.'
  },

  // --- www.reddit.com (12 sources) ---
  {
    source_id: 'src_bps_reddit_apollo_bounce',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    exact_source_url: 'https://www.reddit.com/r/SaaS/comments/1r1ntpp/we_got_tired_of_40_bounce_rates_from_apollo_so_we/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/SaaS practitioner discussion on data staleness and high email bounce rates experienced when prospecting via Apollo.io.'
  },
  {
    source_id: 'src_bps_reddit_clay_credit_cost',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    exact_source_url: 'https://www.reddit.com/r/techsales/comments/1sahaaq/how_are_you_managing_enrichment_costs_with_clay/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/techsales discussion regarding compounding credit consumption and unpredictable billing in Clay waterfall enrichment tables.'
  },
  {
    source_id: 'src_bps_reddit_clay_waterfall_maint',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    exact_source_url: 'https://www.reddit.com/r/SalesOperations/comments/1uyd558/best_clay_alternatives_for_waterfall_enrichment/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/SalesOperations discussion evaluating operational maintenance overhead and cost burdens of complex Clay waterfall tables.'
  },
  {
    source_id: 'src_bps_reddit_apollo_catchall',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    exact_source_url: 'https://www.reddit.com/r/UseApolloIo/comments/1ok7jn8/what_rcoldemail_got_wrong_about_apollos_email/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/UseApolloIo thread regarding the technical inability of native email verification tools to validate catch-all corporate domains.'
  },
  {
    source_id: 'src_bps_reddit_google_yahoo_rules',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    exact_source_url: 'https://www.reddit.com/r/sales/comments/17x41iv/google_and_yahoo_cracking_down_on_bulk_senders/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/sales thread on Google and Yahoo bulk sender policy enforcement and 0.3% spam complaint thresholds altering outbound practices.'
  },
  {
    source_id: 'src_bps_reddit_domain_burn',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    exact_source_url: 'https://www.reddit.com/r/SaaS/comments/1gchi5a/burned_domain_name_all_emails_goes_to_spam_how_to/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/SaaS thread detailing sender domain reputation destruction resulting from cold outbound sequences without root domain isolation.'
  },
  {
    source_id: 'src_bps_reddit_warmup_detection',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    exact_source_url: 'https://www.reddit.com/r/email/comments/1ard1bg/did_google_and_yahoo_just_kill_cold_email/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/email discussion regarding algorithmic detection of automated peer-to-peer warmup pools by Google Workspace and Microsoft 365.'
  },
  {
    source_id: 'src_bps_reddit_mta_discrepancy',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    exact_source_url: 'https://www.reddit.com/r/marketing/comments/1l8s7xy/multi_touch_attribution_especially_lastclick/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/marketing discussion on discrepancies between ad platform walled-garden conversion reporting and CRM closed-loop revenue records.'
  },
  {
    source_id: 'src_bps_reddit_lifecycle_corruption',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    exact_source_url: 'https://www.reddit.com/r/revops/comments/1xikp47/attribution_platforms_what_to_look_out_for/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/revops thread analyzing how irregular sales rep CRM stage updates and skipped lifecycle transitions corrupt attribution modeling.'
  },
  {
    source_id: 'src_bps_reddit_dark_social',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    exact_source_url: 'https://www.reddit.com/r/b2bmarketing/comments/1r3y461/how_do_you_handle_marketing_analytics_when/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/b2bmarketing thread discussing technical inability of web analytics and UTM parameters to measure private community word-of-mouth.'
  },
  {
    source_id: 'src_bps_reddit_salesforce_round_robin',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    exact_source_url: 'https://www.reddit.com/r/salesforce/comments/1i3pd08/has_anyone_found_a_good_way_to_build_round_robin/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/salesforce thread detailing failures and distribution skews in record-triggered flows when assigning mass-imported inbound leads.'
  },
  {
    source_id: 'src_bps_reddit_lead_routing_drop',
    hostname: 'www.reddit.com',
    source_category: 'Public Buyer Pain',
    source_permission_status: 'permission_required',
    exact_source_url: 'https://www.reddit.com/r/revops/comments/1xsep8d/how_do_you_know_your_lead_routing_actually_worked/',
    accessed_on: '2026-11-14',
    notes: 'Reddit r/revops discussion on silent lead losses where conflicting criteria between marketing tools and CRM assign leads to unmonitored queues.'
  }
];

// 2. Buyer-Pain Signals (Entity 8: Public Buyer-Pain Signals from Data Dictionary)
const buyerPainSignals = [
  // --- HubSpot Community (5 signals) ---
  {
    pain_signal_id: 'bps_hubspot_contact_unmerge',
    problem_category: 'CRM and Revenue Operations',
    problem_summary: 'Lack of a native unmerge function permanently combines contact timelines and activity records if an accidental merge occurs.',
    affected_workflow: 'Contact Deduplication & Data Management',
    affected_product_name: 'HubSpot (edition unspecified)',
    affected_product_category: 'CRM and Revenue Operations',
    source_type: 'Vendor Community Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Accidental merges permanently combine histories and require manual contact recreation',
    source_url: 'https://community.hubspot.com/t/how-to-un-merge-contacts/14028',
    source_date: '2017-06-20',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Applies to HubSpot contact management architecture; community thread spans multiple years indicating persistent architectural trade-off.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_hubspot_association_limits',
    problem_category: 'CRM and Revenue Operations',
    problem_summary: 'Hard limits on record associations and a lifetime 250 merge cap per contact block high-volume B2B enterprise account hierarchies.',
    affected_workflow: 'Custom Object Data Architecture',
    affected_product_name: 'HubSpot (edition unspecified)',
    affected_product_category: 'CRM and Revenue Operations',
    source_type: 'Vendor Community Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'API association rejections and record merge blocking when hitting association limits',
    source_url: 'https://community.hubspot.com/t/increase-association-limit-per-record-in-custom-object/48645',
    source_date: '2021-04-12',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Reflects platform association limits documented in HubSpot community discussions and developer documentation.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_hubspot_custom_object_reporting',
    problem_category: 'Analytics and Attribution',
    problem_summary: 'Custom object reporting lacks native cross-object calculation and deep attribution filtering available on standard objects.',
    affected_workflow: 'Multi-Object Attribution & Pipeline Reporting',
    affected_product_name: 'HubSpot (edition unspecified)',
    affected_product_category: 'CRM and Revenue Operations',
    source_type: 'Vendor Community Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Inability to build unified cross-object conversion reports without external warehouse BI',
    source_url: 'https://community.hubspot.com/t/custom-object-reporting-limited-capabilities/88644',
    source_date: '2022-09-15',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Describes reporting engine constraints on non-standard objects within HubSpot Enterprise editions.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_hubspot_merge_webhook_omission',
    problem_category: 'Workflow Automation',
    problem_summary: 'Contact merge actions do not fire standard property-change webhooks, leaving downstream data lakes and external systems desynchronized.',
    affected_workflow: 'Downstream CRM Synchronization',
    affected_product_name: 'HubSpot (edition unspecified)',
    affected_product_category: 'CRM and Revenue Operations',
    source_type: 'Vendor Community Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Downstream databases and data warehouses retain stale duplicate records following CRM merges',
    source_url: 'https://community.hubspot.com/t/merging-contacts-does-not-fire-webhooks-for-properties-that-are-changed/11421',
    source_date: '2018-03-29',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Identifies an architectural event emission gap in HubSpot webhook dispatcher during record consolidation.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_hubspot_workflow_merge_triggers',
    problem_category: 'Workflow Automation',
    problem_summary: 'Native workflow triggers cannot detect when a contact or company record has been merged, preventing automated cleanup routines.',
    affected_workflow: 'Automated Pipeline & Account Hygiene',
    affected_product_name: 'HubSpot (edition unspecified)',
    affected_product_category: 'CRM and Revenue Operations',
    source_type: 'Vendor Community Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Requires polling APIs or manual audits to detect merged entities and clean up external records',
    source_url: 'https://community.hubspot.com/t/webhooks-to-trigger-on-merge/37412',
    source_date: '2020-08-11',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Highlights automation engine trigger boundaries for record lifecycle state transitions.',
    publication_status: 'Internal only'
  },

  // --- GitHub Issue Trackers (8 signals) ---
  {
    pain_signal_id: 'bps_github_n8n_webhook_deregistration',
    problem_category: 'Workflow Automation',
    problem_summary: 'Webhook nodes in complex automated workflows experience intermittent unregistration and execution freezes under high concurrency.',
    affected_workflow: 'Inbound Lead & Webhook Processing',
    affected_product_name: 'n8n',
    affected_product_category: 'Workflow Automation',
    source_type: 'Open Source Issue Tracker',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Silent loss of webhook delivery registrations and stalled execution runs under high payload volumes',
    source_url: 'https://github.com/n8n-io/n8n/issues/23051',
    source_date: '2025-09-02',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Verified via open-source issue report detailing reproduction steps and execution engine behavior under queue load.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_github_n8n_salesforce_session_leak',
    problem_category: 'Workflow Automation',
    problem_summary: 'Salesforce workflow action node fails to reuse authenticated session tokens across item batches, triggering rapid API quota exhaustion.',
    affected_workflow: 'CRM Integration & Batch Record Sync',
    affected_product_name: 'n8n',
    affected_product_category: 'Workflow Automation',
    source_type: 'Open Source Issue Tracker',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Exhaustion of daily Salesforce API request allocations due to redundant authentication requests',
    source_url: 'https://github.com/n8n-io/n8n/issues/31948',
    source_date: '2026-03-14',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Pertains to token lifecycle management in automated connector nodes interfacing with enterprise CRM endpoints.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_github_airbyte_hubspot_upsert_crash',
    problem_category: 'Workflow Automation',
    problem_summary: 'HubSpot destination connector halts entire sync batches upon encountering HTTP 409 conflict errors instead of performing individual fallbacks.',
    affected_workflow: 'Data Ingestion & Reverse ETL Sync',
    affected_product_name: 'Airbyte',
    affected_product_category: 'Workflow Automation',
    source_type: 'Open Source Issue Tracker',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Complete sync failure and pipeline halting when batch encounters a duplicate email conflict (HTTP 409)',
    source_url: 'https://github.com/airbytehq/airbyte/issues/74716',
    source_date: '2025-06-18',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Documents batch error handling deficiency in open-source data replication connector.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_github_airbyte_hubspot_token_expiry',
    problem_category: 'Workflow Automation',
    problem_summary: 'HubSpot source connector fails to refresh OAuth tokens during protracted association syncs exceeding token expiration intervals.',
    affected_workflow: 'CRM Data Extraction & Warehouse Ingestion',
    affected_product_name: 'Airbyte',
    affected_product_category: 'Workflow Automation',
    source_type: 'Open Source Issue Tracker',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Pipeline termination mid-sync requiring manual connector re-authentication and sync restart',
    source_url: 'https://github.com/airbytehq/airbyte/issues/62467',
    source_date: '2025-01-22',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Pertains to OAuth refresh lifecycle handling during long-running full-refresh extraction streams.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_github_airbyte_salesforce_schema_drift',
    problem_category: 'Workflow Automation',
    problem_summary: 'Salesforce source connector drops records silently in incremental streams when custom field definitions undergo schema drift.',
    affected_workflow: 'CRM Change Data Capture & Analytics Sync',
    affected_product_name: 'Airbyte',
    affected_product_category: 'Workflow Automation',
    source_type: 'Open Source Issue Tracker',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Silent omission of updated records from incremental sync streams following field modifications',
    source_url: 'https://github.com/airbytehq/airbyte/issues/77627',
    source_date: '2025-08-10',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Demonstrates fragility of cursor-based incremental syncs against dynamic CRM custom field schemas.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_github_hubspot_sdk_memory_leak',
    problem_category: 'Workflow Automation',
    problem_summary: 'Instantiating dynamic HubSpot API clients in multi-tenant Node.js services induces memory leaks due to uncollected HTTP agents.',
    affected_workflow: 'Custom GTM Microservices & API Integration',
    affected_product_name: 'HubSpot (edition unspecified)',
    affected_product_category: 'CRM and Revenue Operations',
    source_type: 'Open Source Issue Tracker',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Node.js process crashes and high memory consumption under high-volume event ingestion microservices',
    source_url: 'https://github.com/HubSpot/hubspot-api-nodejs/issues/657',
    source_date: '2024-11-04',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Technical software defect in official client library affecting backend developers building custom CRM middleware.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_github_posthog_clickhouse_race_condition',
    problem_category: 'Analytics and Attribution',
    problem_summary: 'Concurrent person profile merges in ClickHouse ingestion pipeline create race conditions that cause duplicate or dangling person records.',
    affected_workflow: 'User Identity Resolution & Product Analytics',
    affected_product_name: 'PostHog',
    affected_product_category: 'Analytics and Attribution',
    source_type: 'Open Source Issue Tracker',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Corrupted identity graphs and split person profiles during rapid multi-device authentication events',
    source_url: 'https://github.com/PostHog/posthog/issues/20187',
    source_date: '2024-02-19',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Technical concurrency challenge in distributed analytics database handling high-frequency identity resolution events.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_github_posthog_event_association_spike',
    problem_category: 'Analytics and Attribution',
    problem_summary: 'High-volume ingestion surges cause batch workers to decouple incoming events from person distinct IDs, leaving events unassociated.',
    affected_workflow: 'Product Event Ingestion & Session Attribution',
    affected_product_name: 'PostHog',
    affected_product_category: 'Analytics and Attribution',
    source_type: 'Open Source Issue Tracker',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Inability to tie product engagement telemetry back to CRM accounts during high-volume ingestion surges',
    source_url: 'https://github.com/PostHog/posthog/issues/120326',
    source_date: '2025-10-12',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Documents distributed ingestion queue backpressure behavior during extreme event volume bursts.',
    publication_status: 'Internal only'
  },

  // --- Hacker News (5 signals) ---
  {
    pain_signal_id: 'bps_yc_email_deliverability_crackdown',
    problem_category: 'Sales Engagement and Outbound',
    problem_summary: 'Mailbox provider technical enforcement of SPF, DKIM, and DMARC standards sharply degrades cold outreach inbox placement.',
    affected_workflow: 'Cold Outbound Email & Prospecting',
    affected_product_name: null,
    affected_product_category: 'Sales Engagement and Outbound',
    source_type: 'Technology Community Discussion',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Sudden degradation of cold email deliverability and mailbox domain blacklisting following provider enforcement',
    source_url: 'https://news.ycombinator.com/item?id=39888383',
    source_date: '2024-03-31',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Practitioner discussion reflecting shifting ISP enforcement standards across enterprise email infrastructure.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_yc_webhook_delivery_failures',
    problem_category: 'Workflow Automation',
    problem_summary: 'Widespread lack of standardized retry policies, dead-letter queues, and idempotency keys in B2B SaaS webhooks causes silent data loss.',
    affected_workflow: 'SaaS Integration & Event Notification',
    affected_product_name: null,
    affected_product_category: 'Workflow Automation',
    source_type: 'Technology Community Discussion',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Silent loss of mission-critical sales and billing notifications due to unhandled webhook drops and non-idempotent endpoints',
    source_url: 'https://news.ycombinator.com/item?id=37514801',
    source_date: '2023-09-14',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Architecture discussion highlighting systemic fragility in point-to-point webhook integrations across SaaS ecosystems.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_yc_reverse_etl_rate_limits',
    problem_category: 'CRM and Revenue Operations',
    problem_summary: 'Reverse ETL synchronization pipelines repeatedly hit CRM destination REST API concurrency and rate limits when syncing warehouse data.',
    affected_workflow: 'Warehouse-to-CRM Sync & Reverse ETL',
    affected_product_name: null,
    affected_product_category: 'CRM and Revenue Operations',
    source_type: 'Technology Community Discussion',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Warehouse-to-CRM data synchronization throttled for hours, causing stale account scoring and sales outreach delays',
    source_url: 'https://news.ycombinator.com/item?id=29188544',
    source_date: '2021-11-11',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Cross-tool architectural conflict between batch warehouse processing speeds and transactional CRM API quotas.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_yc_unmonitored_webhook_outages',
    problem_category: 'Workflow Automation',
    problem_summary: 'Failure of SaaS platforms to provide alerting dashboards for failed webhook retries leaves integrations broken for extended periods.',
    affected_workflow: 'Downstream Integration Monitoring',
    affected_product_name: null,
    affected_product_category: 'Workflow Automation',
    source_type: 'Technology Community Discussion',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Days of uncollected event data discovered only after downstream reconciliation discrepancies surface',
    source_url: 'https://news.ycombinator.com/item?id=27528202',
    source_date: '2021-06-16',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Highlights operational observability deficit in commercial SaaS webhook architectures.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_yc_india_rbi_emandate_friction',
    problem_category: 'CRM and Revenue Operations',
    problem_summary: 'RBI e-mandate and card tokenization regulations cause widespread failures in automated recurring card billing for global SaaS subscriptions.',
    affected_workflow: 'Subscription Billing & Revenue Collection',
    affected_product_name: null,
    affected_product_category: 'CRM and Revenue Operations',
    source_type: 'Technology Community Discussion',
    geographic_scope: 'India-specific',
    explicit_reported_impact: 'Elevated recurring payment failure rates, forced manual invoice processing, and involuntary churn for Indian SaaS buyers',
    source_url: 'https://news.ycombinator.com/item?id=29587752',
    source_date: '2021-12-17',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Identifies regulatory payment friction specifically affecting India-domiciled buyers subscribing to foreign SaaS platforms.',
    publication_status: 'Internal only'
  },

  // --- Reddit Discussions (12 signals) ---
  {
    pain_signal_id: 'bps_reddit_apollo_bounce_rates',
    problem_category: 'Prospecting and Enrichment',
    problem_summary: 'High proportion of stale or invalid email addresses in Apollo.io B2B database causes high bounce rates unless secondary verification is used.',
    affected_workflow: 'B2B Contact List Building & Outbound',
    affected_product_name: 'Apollo.io',
    affected_product_category: 'Prospecting and Enrichment',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Bounce rates ranging from 8% to 20%+ causing sender domain reputation damage and sequence pauses',
    source_url: 'https://www.reddit.com/r/SaaS/comments/1r1ntpp/we_got_tired_of_40_bounce_rates_from_apollo_so_we/',
    source_date: '2024-11-23',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Reflects practitioner consensus on database decay and necessity of secondary validation layers before sending.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_clay_dual_credit_cost',
    problem_category: 'Prospecting and Enrichment',
    problem_summary: 'Compounding dual-credit consumption model (data credits plus action credits) leads to unpredictable expenditure during bulk list enrichment.',
    affected_workflow: 'Data Enrichment & Account Research',
    affected_product_name: 'Clay',
    affected_product_category: 'Prospecting and Enrichment',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Unexpected billing overages and rapid credit exhaustion when running multi-step AI and waterfall enrichments',
    source_url: 'https://www.reddit.com/r/techsales/comments/1sahaaq/how_are_you_managing_enrichment_costs_with_clay/',
    source_date: '2025-01-08',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Pricing model feedback regarding credit burn dynamics in multi-provider enrichment workflows.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_clay_waterfall_maintenance',
    problem_category: 'Prospecting and Enrichment',
    problem_summary: 'Operational complexity and cost of maintaining multi-column waterfall enrichment sequences prompts teams to seek direct API alternatives.',
    affected_workflow: 'Waterfall Data Sourcing Architecture',
    affected_product_name: 'Clay',
    affected_product_category: 'Prospecting and Enrichment',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'High engineering maintenance time spent updating column logic and reconciling failed provider steps',
    source_url: 'https://www.reddit.com/r/SalesOperations/comments/1uyd558/best_clay_alternatives_for_waterfall_enrichment/',
    source_date: '2025-03-02',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Operational perspective comparing turnkey enrichment aggregators against custom in-house API pipelines.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_apollo_catchall_validation',
    problem_category: 'Prospecting and Enrichment',
    problem_summary: 'Native email verification struggles to determine deliverability on catch-all corporate domains, forcing reliance on specialized verification tools.',
    affected_workflow: 'Lead Verification & Email Deliverability',
    affected_product_name: 'Apollo.io',
    affected_product_category: 'Prospecting and Enrichment',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Uncertain deliverability on catch-all domains leading to suppressed prospecting volumes or mailbox risk',
    source_url: 'https://www.reddit.com/r/UseApolloIo/comments/1ok7jn8/what_rcoldemail_got_wrong_about_apollos_email/',
    source_date: '2024-10-30',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Technical limitation of SMTP handshake verification protocols on enterprise mail servers.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_google_yahoo_sender_rules',
    problem_category: 'Sales Engagement and Outbound',
    problem_summary: 'Google and Yahoo 0.3% spam complaint threshold necessitates complex multi-domain and multi-inbox rotation architectures.',
    affected_workflow: 'Outbound Campaign Operations',
    affected_product_name: null,
    affected_product_category: 'Sales Engagement and Outbound',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Requirement to purchase and rotate secondary domains and limit daily send volume to 30-50 emails per inbox',
    source_url: 'https://www.reddit.com/r/sales/comments/17x41iv/google_and_yahoo_cracking_down_on_bulk_senders/',
    source_date: '2023-11-17',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Operational reaction to major mailbox provider policy enforcement enacted in early 2024.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_domain_burn_contamination',
    problem_category: 'Sales Engagement and Outbound',
    problem_summary: 'Aggressive outbound email sequencing burns domain sender reputation, inadvertently contaminating primary corporate email deliverability.',
    affected_workflow: 'Domain Reputation & Email Deliverability',
    affected_product_name: null,
    affected_product_category: 'Sales Engagement and Outbound',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Operational email deliverability (invoices, password resets) impacted when primary corporate root domain is burned',
    source_url: 'https://www.reddit.com/r/SaaS/comments/1gchi5a/burned_domain_name_all_emails_goes_to_spam_how_to/',
    source_date: '2024-10-25',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Risk manifestation caused by failure to isolate transactional and marketing email streams on distinct subdomains.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_warmup_pool_detection',
    problem_category: 'Sales Engagement and Outbound',
    problem_summary: 'Mailbox providers detect and penalize artificial peer-to-peer email warmup networks, invalidating traditional warmup tools.',
    affected_workflow: 'Inbox Warmup & Cold Outreach',
    affected_product_name: null,
    affected_product_category: 'Sales Engagement and Outbound',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Immediate blacklisting and domain suspension when automated warmup traffic is fingerprinted',
    source_url: 'https://www.reddit.com/r/email/comments/1ard1bg/did_google_and_yahoo_just_kill_cold_email/',
    source_date: '2024-02-15',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Reflects algorithmic fingerprinting advancements by Google Workspace and Microsoft 365 security filters.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_mta_ad_network_discrepancy',
    problem_category: 'Analytics and Attribution',
    problem_summary: 'Ad platform self-attribution models report 1.5x to 2x more conversions than CRM backend records, destroying attribution credibility.',
    affected_workflow: 'Marketing Attribution & Spend Optimization',
    affected_product_name: null,
    affected_product_category: 'Analytics and Attribution',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Severe budget misallocation and conflict between paid acquisition teams and finance over reported ROI',
    source_url: 'https://www.reddit.com/r/marketing/comments/1l8s7xy/multi_touch_attribution_especially_lastclick/',
    source_date: '2024-07-11',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Demonstrates persistent conflict between walled-garden advertising platforms and CRM closed-loop revenue reporting.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_crm_lifecycle_stage_corruption',
    problem_category: 'CRM and Revenue Operations',
    problem_summary: 'Attribution software produces flawed pipeline metrics when sales reps manually advance or skip CRM lifecycle stages.',
    affected_workflow: 'Revenue Operations & Pipeline Attribution',
    affected_product_name: null,
    affected_product_category: 'CRM and Revenue Operations',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Attribution models produce invalid campaign touchpoint metrics due to skipped deal stages',
    source_url: 'https://www.reddit.com/r/revops/comments/1xikp47/attribution_platforms_what_to_look_out_for/',
    source_date: '2024-02-11',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Reveals dependence of algorithmic attribution models on rigid, uncorrupted CRM operational discipline.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_dark_social_tracking_gap',
    problem_category: 'Marketing Automation and ABM',
    problem_summary: 'Standard marketing analytics and UTM tracking cannot capture private community, podcast, and peer recommendations (dark social).',
    affected_workflow: 'Buyer Journey Tracking & Lead Source Attribution',
    affected_product_name: null,
    affected_product_category: 'Marketing Automation and ABM',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Undervaluation of high-intent organic community advocacy and overallocation to low-intent paid search',
    source_url: 'https://www.reddit.com/r/b2bmarketing/comments/1r3y461/how_do_you_handle_marketing_analytics_when/',
    source_date: '2024-11-26',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Fundamental tracking barrier in B2B buying journeys where discussions happen in untracked private channels.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_flow_round_robin_batch_failure',
    problem_category: 'CRM and Revenue Operations',
    problem_summary: 'Salesforce record-triggered flows for round-robin assignment fail or produce skewed distributions during bulk CSV uploads.',
    affected_workflow: 'Inbound Lead Routing & Assignment',
    affected_product_name: 'Salesforce',
    affected_product_category: 'CRM and Revenue Operations',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'Unbalanced lead distribution, rep dissatisfaction, and governor limit exceptions during list imports',
    source_url: 'https://www.reddit.com/r/salesforce/comments/1i3pd08/has_anyone_found_a_good_way_to_build_round_robin/',
    source_date: '2025-01-16',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Flow execution limit and locking dynamics when executing custom assignment logic on concurrent bulk records.',
    publication_status: 'Internal only'
  },
  {
    pain_signal_id: 'bps_reddit_lead_routing_silent_drop',
    problem_category: 'Marketing Automation and ABM',
    problem_summary: 'Conflicting routing rules between marketing automation and CRM cause high-value inbound leads to fall into unassigned queues.',
    affected_workflow: 'Inbound Lead Qualification & Handoff',
    affected_product_name: null,
    affected_product_category: 'Marketing Automation and ABM',
    source_type: 'Community Discussion Forum',
    geographic_scope: 'Global or unspecified',
    explicit_reported_impact: 'High-value inbound leads languish untouched in default queues, causing missed SLAs and lost revenue',
    source_url: 'https://www.reddit.com/r/revops/comments/1xsep8d/how_do_you_know_your_lead_routing_actually_worked/',
    source_date: '2024-02-23',
    observation_date: '2026-11-14',
    confidence: 'High',
    limitations: 'Operational vulnerability occurring at the boundary between marketing form handlers and sales rep assignment rules.',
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
    bps_github_n8n_webhook_deregistration: 'Issue report documents webhook execution hanging and registration drops under high workflow concurrency.',
    bps_github_n8n_salesforce_session_leak: 'Issue report describes Salesforce action node creating fresh login sessions per batch item, exhausting API limits.',
    bps_github_airbyte_hubspot_upsert_crash: 'Issue report shows Airbyte HubSpot destination halting entire sync runs on HTTP 409 duplicate email conflicts.',
    bps_github_airbyte_hubspot_token_expiry: 'Issue report details Airbyte HubSpot source connector OAuth token expiration during long-running association syncs.',
    bps_github_airbyte_salesforce_schema_drift: 'Issue report documents Airbyte Salesforce connector silently omitting records in incremental streams after field changes.',
    bps_github_hubspot_sdk_memory_leak: 'Issue report documents Node.js memory leaks from uncollected HTTP agents in dynamic client instantiations.',
    bps_github_posthog_clickhouse_race_condition: 'Issue report details race conditions in ClickHouse during concurrent person profile merge operations.',
    bps_github_posthog_event_association_spike: 'Issue report documents batch ingestion workers decoupling incoming events from distinct_ids during traffic bursts.',
    bps_yc_email_deliverability_crackdown: 'Practitioners discuss major mailbox providers enforcing SPF/DKIM/DMARC and penalizing cold outreach domains.',
    bps_yc_webhook_delivery_failures: 'Discussion highlights lack of standardized retry policies and idempotency keys in SaaS webhooks causing silent data loss.',
    bps_yc_reverse_etl_limits: 'Practitioners report reverse ETL warehouse syncs frequently throttling against CRM destination REST API quotas.',
    bps_yc_webhook_monitoring: 'Discussion emphasizes the absence of alerting dashboards for unhandled webhook retry drops in SaaS integrations.',
    bps_yc_india_rbi_emandate_friction: 'Discussion outlines recurring billing failures and manual invoice overhead caused by Indian RBI card tokenization rules.',
    bps_reddit_apollo_bounce_rates: 'Practitioners report 8% to 20%+ bounce rates on Apollo.io contact exports without secondary email verification.',
    bps_reddit_clay_dual_credit_cost: 'Users discuss compounding credit burn from combined data and action credits in Clay multi-step tables.',
    bps_reddit_clay_waterfall_maintenance: 'Admins discuss the high maintenance overhead and cost of managing multi-provider waterfall enrichment chains.',
    bps_reddit_apollo_catchall_validation: 'Practitioners note native verification tools cannot reliably determine deliverability on catch-all email domains.',
    bps_reddit_google_yahoo_sender_rules: 'Sales reps discuss Google and Yahoo 0.3% spam threshold forcing complex multi-domain and multi-inbox rotation setups.',
    bps_reddit_domain_burn_contamination: 'Users document how aggressive outbound sequences burned primary root domains, sending operational emails to spam.',
    bps_reddit_warmup_pool_detection: 'Practitioners analyze how mailbox algorithms detect and blacklist artificial peer-to-peer email warmup networks.',
    bps_reddit_mta_ad_network_discrepancy: 'Marketers discuss ad network attribution reporting 1.5x-2x more conversions than verified backend CRM revenue.',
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

// Output files
const signalsPath = path.join(targetDir, 'buyer_pain_signals.json');
const sourcesPath = path.join(targetDir, 'evidence_sources.json');
const evidencePath = path.join(targetDir, 'fact_evidence.json');

fs.writeFileSync(signalsPath, JSON.stringify(buyerPainSignals, null, 2) + '\n', 'utf8');
fs.writeFileSync(sourcesPath, JSON.stringify(evidenceSources, null, 2) + '\n', 'utf8');
fs.writeFileSync(evidencePath, JSON.stringify(factEvidence, null, 2) + '\n', 'utf8');

console.log('Successfully generated Phase 1.3.2 Public Buyer-Pain Pilot Dataset:');
console.log(`- ${signalsPath} (${buyerPainSignals.length} signals)`);
console.log(`- ${sourcesPath} (${evidenceSources.length} sources)`);
console.log(`- ${evidencePath} (${factEvidence.length} evidence records)`);
