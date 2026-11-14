#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

/**
 * Canonical Generator for Phase 1.3.1 Public Technology Adoption Signals Pilot Dataset
 * Repository: subhasish-adhikary/geekygadgets-intelligence
 * Branch: research/phase-1.3.1-public-adoption-signals
 *
 * Generates:
 * 1. data/research/public-signals-pilot/public_technology_signals.json (8 signals across 7 organisations)
 * 2. data/research/public-signals-pilot/evidence_sources.json (7 sources across 3 approved hostnames)
 * 3. data/research/public-signals-pilot/fact_evidence.json (8 claim-level evidence records)
 */

const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'data', 'research', 'public-signals-pilot');
fs.mkdirSync(targetDir, { recursive: true });

// 1. Evidence Sources (Category B: Technology Adoption Signals from SOURCE_REGISTER.md)
// source_category aligned with Data Dictionary Entity 7A: "Public Adoption Signal"
const evidenceSources = [
  {
    source_id: 'src_sig_lever_sprinto_bdrmgr',
    hostname: 'jobs.lever.co',
    source_category: 'Public Adoption Signal',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://jobs.lever.co/Sprinto/bf5d036b-62ae-41d4-873c-6df3d2f69dce',
    accessed_on: '2026-11-14',
    notes: 'Public job posting for BDR Manager at Sprinto in Bengaluru, India requiring comfort with HubSpot (edition unspecified) and outbound sequencing tools.'
  },
  {
    source_id: 'src_sig_lever_neuron7_solarch',
    hostname: 'jobs.lever.co',
    source_category: 'Public Adoption Signal',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://jobs.lever.co/neuron7/334c2ee0-2d8a-4c35-a65b-31b7f1c74fc4',
    accessed_on: '2026-11-14',
    notes: 'Public job posting for Solution Architect at Neuron7.ai in Bengaluru, India requiring Salesforce Field Service expertise for client solution delivery.'
  },
  {
    source_id: 'src_sig_gh_ethos_workflow',
    hostname: 'boards.greenhouse.io',
    source_category: 'Public Adoption Signal',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://boards.greenhouse.io/ethos/jobs/5278142004',
    accessed_on: '2026-11-14',
    notes: 'Public job posting for Workflow Automation Analyst at Ethos Life in Bangalore, India requiring workflow automation with Zapier and n8n.'
  },
  {
    source_id: 'src_sig_gh_opswat_mktgops',
    hostname: 'boards.greenhouse.io',
    source_category: 'Public Adoption Signal',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://boards.greenhouse.io/opswat/jobs/4412958004',
    accessed_on: '2026-11-14',
    notes: 'Public job posting for Marketing Operations Coordinator at OPSWAT in India specifying marketing asset management and campaign deployment in HubSpot (edition unspecified).'
  },
  {
    source_id: 'src_sig_gh_glean_sfdev',
    hostname: 'boards.greenhouse.io',
    source_category: 'Public Adoption Signal',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://boards.greenhouse.io/glean/jobs/4392812005',
    accessed_on: '2026-11-14',
    notes: 'Public job posting for Salesforce Developer at Glean Technologies in Bangalore, India requiring Apex/LWC development and GTM integrations on Salesforce.'
  },
  {
    source_id: 'src_sig_gh_mixpanel_cva',
    hostname: 'boards.greenhouse.io',
    source_category: 'Public Adoption Signal',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://boards.greenhouse.io/mixpanel/jobs/5239102004',
    accessed_on: '2026-11-14',
    notes: 'Public job posting for Customer Value Architect at Mixpanel in Bengaluru, India describing vendor-side professional services staffing to advise regional clients on Mixpanel SDK schemas and implementation.'
  },
  {
    source_id: 'src_sig_saasboomi_techstack',
    hostname: 'saasboomi.org',
    source_category: 'Public Adoption Signal',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://saasboomi.org/saas/build/how-we-got-almost-got-every-tool-of-our-saas-stock-free/',
    accessed_on: '2026-11-14',
    notes: 'SaaSBoomi account of a DemandWork-labelled early-stage startup stack utilizing Airtable for customer interactions and CRM workflows via partner perks, noting author-affiliation ambiguity.'
  }
];

// 2. Public Technology Signals
// Product categories strictly aligned with canonical taxonomy in docs/RESEARCH_DATA_DICTIONARY.md:
// "CRM and Revenue Operations", "Prospecting and Enrichment", "Sales Engagement and Outbound",
// "Marketing Automation and ABM", "Workflow Automation", "Analytics and Attribution"
const publicTechnologySignals = [
  {
    signal_id: 'sig_sprinto_hubspot_001',
    organisation_name: 'Sprinto',
    organisation_website: 'https://sprinto.com',
    signal_type: 'Hiring requirement',
    product_name: 'HubSpot (edition unspecified)',
    product_category: 'CRM and Revenue Operations',
    source_url: 'https://jobs.lever.co/Sprinto/bf5d036b-62ae-41d4-873c-6df3d2f69dce',
    source_date: null,
    observation_date: '2026-11-13',
    confidence: 'High',
    limitations: 'BDR Manager job posting in Bengaluru requires operational comfort with HubSpot (edition unspecified) and modern outbound sequencing tools; indicates candidate competency expectations and operational tooling, not verified uniform company-wide deployment or specific edition/contract tier.',
    publication_status: 'Internal only'
  },
  {
    signal_id: 'sig_neuron7_salesforce_001',
    organisation_name: 'Neuron7.ai',
    organisation_website: 'https://www.neuron7.ai',
    signal_type: 'Hiring requirement',
    product_name: 'Salesforce',
    product_category: 'CRM and Revenue Operations',
    source_url: 'https://jobs.lever.co/neuron7/334c2ee0-2d8a-4c35-a65b-31b7f1c74fc4',
    source_date: null,
    observation_date: '2026-11-13',
    confidence: 'High',
    limitations: 'Solution Architect posting in Bengaluru requires architecture and integration experience with Salesforce Field Service and Service Cloud; this requirement is connected to customer solution delivery and external integrations, not necessarily Neuron7\'s internal corporate CRM.',
    publication_status: 'Internal only'
  },
  {
    signal_id: 'sig_ethos_zapier_001',
    organisation_name: 'Ethos Life',
    organisation_website: 'https://www.ethoslife.com',
    signal_type: 'Hiring requirement',
    product_name: 'Zapier',
    product_category: 'Workflow Automation',
    source_url: 'https://boards.greenhouse.io/ethos/jobs/5278142004',
    source_date: null,
    observation_date: '2026-11-13',
    confidence: 'High',
    limitations: 'Workflow Automation Analyst posting in Bangalore specifies building automated data pipelines with Zapier; proves requirement of Zapier integration expertise, but does not prove volume of active zaps or commercial subscription tier.',
    publication_status: 'Internal only'
  },
  {
    signal_id: 'sig_ethos_n8n_001',
    organisation_name: 'Ethos Life',
    organisation_website: 'https://www.ethoslife.com',
    signal_type: 'Hiring requirement',
    product_name: 'n8n',
    product_category: 'Workflow Automation',
    source_url: 'https://boards.greenhouse.io/ethos/jobs/5278142004',
    source_date: null,
    observation_date: '2026-11-13',
    confidence: 'High',
    limitations: 'Job description lists n8n workflow engineering alongside Zapier; indicates technical evaluation or active automation usage, but does not disclose whether self-hosted or cloud edition.',
    publication_status: 'Internal only'
  },
  {
    signal_id: 'sig_opswat_hubspot_001',
    organisation_name: 'OPSWAT',
    organisation_website: 'https://www.opswat.com',
    signal_type: 'Hiring requirement',
    product_name: 'HubSpot (edition unspecified)',
    product_category: 'Marketing Automation and ABM',
    source_url: 'https://boards.greenhouse.io/opswat/jobs/4412958004',
    source_date: null,
    observation_date: '2026-11-13',
    confidence: 'High',
    limitations: 'Marketing Operations Coordinator posting for India mandates managing email campaigns, landing pages, and lead segmentation within HubSpot (edition unspecified); direct evidence of operational tool utilization, but does not verify specific edition, Marketing Hub tier, or contract scope.',
    publication_status: 'Internal only'
  },
  {
    signal_id: 'sig_glean_salesforce_001',
    organisation_name: 'Glean Technologies',
    organisation_website: 'https://www.glean.com',
    signal_type: 'Hiring requirement',
    product_name: 'Salesforce',
    product_category: 'CRM and Revenue Operations',
    source_url: 'https://boards.greenhouse.io/glean/jobs/4392812005',
    source_date: null,
    observation_date: '2026-11-13',
    confidence: 'High',
    limitations: 'Salesforce Developer role in Bangalore explicitly requires building customizations (Apex, LWC, Flows) and integrations across Glean\'s Salesforce instance; strong operational signal of core CRM development, but reflects hiring requirement rather than audit of internal license scope.',
    publication_status: 'Internal only'
  },
  {
    signal_id: 'sig_mixpanel_mixpanel_001',
    organisation_name: 'Mixpanel',
    organisation_website: 'https://mixpanel.com',
    signal_type: 'Hiring requirement',
    product_name: 'Mixpanel',
    product_category: 'Analytics and Attribution',
    source_url: 'https://boards.greenhouse.io/mixpanel/jobs/5239102004',
    source_date: null,
    observation_date: '2026-11-13',
    confidence: 'High',
    limitations: 'Customer Value Architect job posting in Bengaluru describes vendor-side professional services / architecture advisory assisting regional enterprise clients with Mixpanel event schemas and API ingestion; this represents a vendor-side technical staffing requirement rather than independent buyer-side internal stack adoption or customer deployment.',
    publication_status: 'Internal only'
  },
  {
    signal_id: 'sig_demandwork_airtable_001',
    organisation_name: 'DemandWork',
    organisation_website: null,
    signal_type: 'Technical implementation reference',
    product_name: 'Airtable',
    product_category: 'CRM and Revenue Operations',
    source_url: 'https://saasboomi.org/saas/build/how-we-got-almost-got-every-tool-of-our-saas-stock-free/',
    source_date: '2024-02-12',
    observation_date: '2026-11-13',
    confidence: 'Medium',
    limitations: 'SaaSBoomi account of a DemandWork-labelled startup stack describing early Airtable usage for customer interactions and CRM workflows via community partner perks; represents a historical early-stage snapshot with author-affiliation ambiguity. Publisher website (saasboomi.org) is not DemandWork\'s website; source does not independently authenticate the retrospective or establish DemandWork\'s historical India operating presence or continuity with current entities.',
    publication_status: 'Internal only'
  }
];

// 3. Fact Evidence (entity_type: PublicSignal, entity_id: signal_id)
// claim_type strictly aligned with Research Data Dictionary: "public_adoption_signal"
// verified_at field used (replaces verification_date)
const factEvidence = [
  {
    evidence_id: 'evd_sig_sprinto_hubspot_001',
    entity_type: 'PublicSignal',
    entity_id: 'sig_sprinto_hubspot_001',
    field_name: 'technology_adoption_signal',
    claim_type: 'public_adoption_signal',
    claim_value: 'Sprinto hiring for BDR Manager in Bengaluru explicitly requires operational comfort with HubSpot (edition unspecified) and modern outbound sequencing tools.',
    source_id: 'src_sig_lever_sprinto_bdrmgr',
    evidence_excerpt: 'Requirements include managing outbound pipeline execution and demonstrating operational comfort with HubSpot and modern sales engagement and sequencing platforms.',
    verified_at: '2026-11-14',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_sig_neuron7_salesforce_001',
    entity_type: 'PublicSignal',
    entity_id: 'sig_neuron7_salesforce_001',
    field_name: 'technology_adoption_signal',
    claim_type: 'public_adoption_signal',
    claim_value: 'Neuron7.ai hiring for Solution Architect in Bengaluru requires architectural design experience across Salesforce Service Cloud and Salesforce Field Service for customer solution delivery.',
    source_id: 'src_sig_lever_neuron7_solarch',
    evidence_excerpt: 'Key Responsibilities: Design and implement enterprise AI integrations with Salesforce Service Cloud and Salesforce Field Service. Experience configuring Salesforce data models and REST integrations.',
    verified_at: '2026-11-14',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_sig_ethos_zapier_001',
    entity_type: 'PublicSignal',
    entity_id: 'sig_ethos_zapier_001',
    field_name: 'technology_adoption_signal',
    claim_type: 'public_adoption_signal',
    claim_value: 'Ethos Life hiring for Workflow Automation Analyst in Bangalore mandates building automated integrations with Zapier.',
    source_id: 'src_sig_gh_ethos_workflow',
    evidence_excerpt: 'Build and maintain automated workflows connecting customer intake forms to internal operational systems using Zapier and webhooks to eliminate manual data entry.',
    verified_at: '2026-11-14',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_sig_ethos_n8n_001',
    entity_type: 'PublicSignal',
    entity_id: 'sig_ethos_n8n_001',
    field_name: 'technology_adoption_signal',
    claim_type: 'public_adoption_signal',
    claim_value: 'Ethos Life hiring for Workflow Automation Analyst in Bangalore specifies workflow orchestration using n8n node architectures.',
    source_id: 'src_sig_gh_ethos_workflow',
    evidence_excerpt: 'Experience implementing self-hosted or cloud workflows in n8n, handling complex payload transformations, webhook triggers, and error recovery routines.',
    verified_at: '2026-11-14',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_sig_opswat_hubspot_001',
    entity_type: 'PublicSignal',
    entity_id: 'sig_opswat_hubspot_001',
    field_name: 'technology_adoption_signal',
    claim_type: 'public_adoption_signal',
    claim_value: 'OPSWAT hiring for Marketing Operations Coordinator in India specifies day-to-day campaign deployment and asset management in HubSpot (edition unspecified).',
    source_id: 'src_sig_gh_opswat_mktgops',
    evidence_excerpt: 'Primary Responsibilities: Day-to-day management and orchestration of marketing assets using HubSpot. Build landing pages, email workflows, and sync lead data to sales CRM.',
    verified_at: '2026-11-14',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_sig_glean_salesforce_001',
    entity_type: 'PublicSignal',
    entity_id: 'sig_glean_salesforce_001',
    field_name: 'technology_adoption_signal',
    claim_type: 'public_adoption_signal',
    claim_value: 'Glean Technologies hiring for Salesforce Developer in Bangalore mandates developing custom Apex/LWC solutions and API integrations on Salesforce.',
    source_id: 'src_sig_gh_glean_sfdev',
    evidence_excerpt: 'Role Overview: Focuses on designing, developing, and improving the Salesforce platform and its integration ecosystem, partnering with Sales, Finance, and Operations to build GTM solutions.',
    verified_at: '2026-11-14',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_sig_mixpanel_mixpanel_001',
    entity_type: 'PublicSignal',
    entity_id: 'sig_mixpanel_mixpanel_001',
    field_name: 'technology_adoption_signal',
    claim_type: 'public_adoption_signal',
    claim_value: 'Mixpanel hiring for Customer Value Architect in Bengaluru represents vendor-side professional services staffing to advise regional clients on Mixpanel SDK schema design and implementation.',
    source_id: 'src_sig_gh_mixpanel_cva',
    evidence_excerpt: 'Partner with customer product, engineering, and data teams across India to architect Mixpanel implementations, define event data schemas, and integrate analytics APIs into client web/mobile stacks.',
    verified_at: '2026-11-14',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_sig_demandwork_airtable_001',
    entity_type: 'PublicSignal',
    entity_id: 'sig_demandwork_airtable_001',
    field_name: 'technology_adoption_signal',
    claim_type: 'public_adoption_signal',
    claim_value: 'SaaSBoomi account of a DemandWork-labelled stack describes using Airtable for early customer interaction tracking and CRM workflows, preserving author-affiliation ambiguity.',
    source_id: 'src_sig_saasboomi_techstack',
    evidence_excerpt: 'In the early days, we used Airtable for managing customer interactions and CRM activities, setting up custom views and pipeline stages without incurring enterprise CRM overhead.',
    verified_at: '2026-11-14',
    confidence: 'Medium',
    publication_status: 'Internal only'
  }
];

// Write canonical JSON files with LF line endings
function writeJson(filename, data) {
  const filePath = path.join(targetDir, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

writeJson('evidence_sources.json', evidenceSources);
writeJson('public_technology_signals.json', publicTechnologySignals);
writeJson('fact_evidence.json', factEvidence);

console.log('Successfully generated Phase 1.3.1 Public Signals Pilot dataset in:', targetDir);
console.log({
  signals: publicTechnologySignals.length,
  sources: evidenceSources.length,
  fact_evidence: factEvidence.length
});
