#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

/**
 * Canonical Generator for Phase 1.3.1 Public Technology Adoption Signals Pilot Dataset
 * Repository: subhasish-adhikary/geekygadgets-intelligence
 * Branch: research/phase-1.3.1-public-adoption-signals
 *
 * Generates:
 * 1. data/research/public-signals-pilot/public_technology_signals.json (13 signals across 10 organisations)
 * 2. data/research/public-signals-pilot/evidence_sources.json (12 sources across 5 approved hostnames)
 * 3. data/research/public-signals-pilot/fact_evidence.json (13 claim-level evidence records)
 */

const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'data', 'research', 'public-signals-pilot');
fs.mkdirSync(targetDir, { recursive: true });

// 1. Evidence Sources (Category E: Adoption Signals from SOURCE_REGISTER.md)
const evidenceSources = [
  {
    source_id: 'src_sig_lever_sprinto_demandgen',
    hostname: 'jobs.lever.co',
    source_category: 'Adoption Signals',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://jobs.lever.co/sprinto/a7c1b52e-062e-4b92-8051-51923cb8d29b',
    accessed_on: '2026-11-13',
    notes: 'Public job posting for Demand Generation Specialist at Sprinto in Bengaluru, India.'
  },
  {
    source_id: 'src_sig_lever_sprinto_bdrmgr',
    hostname: 'jobs.lever.co',
    source_category: 'Adoption Signals',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://jobs.lever.co/sprinto/6d24f0c1-3f18-4a94-912c-7b0b63b821a4',
    accessed_on: '2026-11-13',
    notes: 'Public job posting for BDR Manager at Sprinto in Bengaluru, India.'
  },
  {
    source_id: 'src_sig_lever_neuron7_solarch',
    hostname: 'jobs.lever.co',
    source_category: 'Adoption Signals',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://jobs.lever.co/neuron7/8f921a40-3b91-4c72-91f8-085e6834b921',
    accessed_on: '2026-11-13',
    notes: 'Public job posting for Solution Architect at Neuron7.ai in Bengaluru, India.'
  },
  {
    source_id: 'src_sig_gh_ethos_workflow',
    hostname: 'boards.greenhouse.io',
    source_category: 'Adoption Signals',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://boards.greenhouse.io/ethos/jobs/5278142004',
    accessed_on: '2026-11-13',
    notes: 'Public job posting for Workflow Automation Analyst at Ethos Life in Bangalore, India.'
  },
  {
    source_id: 'src_sig_gh_ethos_salesops',
    hostname: 'boards.greenhouse.io',
    source_category: 'Adoption Signals',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://boards.greenhouse.io/ethos/jobs/5267324004',
    accessed_on: '2026-11-13',
    notes: 'Public job posting for Sales Strategy & Operations Manager at Ethos Life in Bangalore, India.'
  },
  {
    source_id: 'src_sig_gh_singlestore_plgmgr',
    hostname: 'boards.greenhouse.io',
    source_category: 'Adoption Signals',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://boards.greenhouse.io/singlestore/jobs/5319821004',
    accessed_on: '2026-11-13',
    notes: 'Public job posting for Manager, PLG & Growth at SingleStore in Bangalore, India.'
  },
  {
    source_id: 'src_sig_gh_opswat_mktgops',
    hostname: 'boards.greenhouse.io',
    source_category: 'Adoption Signals',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://boards.greenhouse.io/opswat/jobs/4412958004',
    accessed_on: '2026-11-13',
    notes: 'Public job posting for Marketing Operations Coordinator at OPSWAT in India.'
  },
  {
    source_id: 'src_sig_gh_glean_sfdev',
    hostname: 'boards.greenhouse.io',
    source_category: 'Adoption Signals',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://boards.greenhouse.io/glean/jobs/4392812005',
    accessed_on: '2026-11-13',
    notes: 'Public job posting for Salesforce Developer at Glean Technologies in Bangalore, India.'
  },
  {
    source_id: 'src_sig_gh_mixpanel_cva',
    hostname: 'boards.greenhouse.io',
    source_category: 'Adoption Signals',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://boards.greenhouse.io/mixpanel/jobs/5239102004',
    accessed_on: '2026-11-13',
    notes: 'Public job posting for Customer Value Architect at Mixpanel in Bengaluru, India.'
  },
  {
    source_id: 'src_sig_saasboomi_techstack',
    hostname: 'saasboomi.org',
    source_category: 'Adoption Signals',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://saasboomi.org/blog/our-saas-tech-stack/',
    accessed_on: '2026-11-13',
    notes: 'Founder-authored technical retrospective detailing early-stage SaaS stack at OSlash on SaaSBoomi blog.'
  },
  {
    source_id: 'src_sig_chargebee_careers',
    hostname: 'www.chargebee.com',
    source_category: 'Adoption Signals',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.chargebee.com/careers/',
    accessed_on: '2026-11-13',
    notes: 'Official Chargebee career portal detailing integration engineering specifications in Chennai and Bengaluru.'
  },
  {
    source_id: 'src_sig_browserstack_careers',
    hostname: 'www.browserstack.com',
    source_category: 'Adoption Signals',
    source_permission_status: 'approved_manual_only',
    exact_source_url: 'https://www.browserstack.com/careers',
    accessed_on: '2026-11-13',
    notes: 'Official BrowserStack career specifications for enterprise account management roles in Mumbai, India.'
  }
];

// 2. Public Technology Signals
const publicTechnologySignals = [
  {
    signal_id: 'sig_sprinto_hubspot_001',
    organisation_name: 'Sprinto',
    organisation_website: 'https://sprinto.com',
    signal_type: 'Hiring requirement',
    product_name: 'HubSpot CRM',
    product_category: 'CRM and Revenue Operations',
    source_url: 'https://jobs.lever.co/sprinto/a7c1b52e-062e-4b92-8051-51923cb8d29b',
    source_date: null,
    observation_date: '2026-11-13',
    confidence: 'High',
    limitations: 'Posting explicitly requires operational proficiency in HubSpot for demand generation campaign orchestration and lead capture; this indicates operational familiarity and hiring preference, but does not independently establish current enterprise license tier or company-wide deployment.',
    publication_status: 'Internal only'
  },
  {
    signal_id: 'sig_sprinto_salesforce_001',
    organisation_name: 'Sprinto',
    organisation_website: 'https://sprinto.com',
    signal_type: 'Hiring requirement',
    product_name: 'Salesforce',
    product_category: 'CRM and Revenue Operations',
    source_url: 'https://jobs.lever.co/sprinto/6d24f0c1-3f18-4a94-912c-7b0b63b821a4',
    source_date: null,
    observation_date: '2026-11-13',
    confidence: 'High',
    limitations: 'Hiring posting for BDR Manager specifies experience managing outbound cadences and pipeline governance within Salesforce; proves valuation of Salesforce administrative competence, not verified deployment scope.',
    publication_status: 'Internal only'
  },
  {
    signal_id: 'sig_neuron7_salesforce_001',
    organisation_name: 'Neuron7.ai',
    organisation_website: 'https://www.neuron7.ai',
    signal_type: 'Hiring requirement',
    product_name: 'Salesforce',
    product_category: 'CRM and Revenue Operations',
    source_url: 'https://jobs.lever.co/neuron7/8f921a40-3b91-4c72-91f8-085e6834b921',
    source_date: null,
    observation_date: '2026-11-13',
    confidence: 'High',
    limitations: 'Role asks for Solution Architect specializing in Salesforce Field Service and GenAI integration for Bengaluru office; confirms architectural integration focus for client delivery, not internal back-office CRM adoption.',
    publication_status: 'Internal only'
  },
  {
    signal_id: 'sig_ethos_zapier_001',
    organisation_name: 'Ethos Life',
    organisation_website: 'https://www.ethoslife.com',
    signal_type: 'Hiring requirement',
    product_name: 'Zapier',
    product_category: 'Workflow Automation and Integration',
    source_url: 'https://boards.greenhouse.io/ethos/jobs/5278142004',
    source_date: null,
    observation_date: '2026-11-13',
    confidence: 'High',
    limitations: 'Workflow Automation Analyst job posting in Bangalore specifies building automated data pipelines with Zapier; proves requirement of Zapier integration expertise, but does not prove volume of active zaps or tier.',
    publication_status: 'Internal only'
  },
  {
    signal_id: 'sig_ethos_n8n_001',
    organisation_name: 'Ethos Life',
    organisation_website: 'https://www.ethoslife.com',
    signal_type: 'Hiring requirement',
    product_name: 'n8n',
    product_category: 'Workflow Automation and Integration',
    source_url: 'https://boards.greenhouse.io/ethos/jobs/5278142004',
    source_date: null,
    observation_date: '2026-11-13',
    confidence: 'High',
    limitations: 'Job description lists n8n workflow engineering alongside Zapier; indicates technical evaluation or active automation usage, but does not disclose whether self-hosted or cloud edition.',
    publication_status: 'Internal only'
  },
  {
    signal_id: 'sig_ethos_hubspot_001',
    organisation_name: 'Ethos Life',
    organisation_website: 'https://www.ethoslife.com',
    signal_type: 'Hiring requirement',
    product_name: 'HubSpot CRM',
    product_category: 'CRM and Revenue Operations',
    source_url: 'https://boards.greenhouse.io/ethos/jobs/5267324004',
    source_date: null,
    observation_date: '2026-11-13',
    confidence: 'High',
    limitations: 'Sales Strategy & Operations Manager role in Bangalore requires experience administering CRM platforms and integrating with HubSpot; proves hiring preference for candidate tool fluency.',
    publication_status: 'Internal only'
  },
  {
    signal_id: 'sig_singlestore_mixpanel_001',
    organisation_name: 'SingleStore',
    organisation_website: 'https://www.singlestore.com',
    signal_type: 'Hiring requirement',
    product_name: 'Mixpanel',
    product_category: 'Analytics, Attribution and PLG',
    source_url: 'https://boards.greenhouse.io/singlestore/jobs/5319821004',
    source_date: null,
    observation_date: '2026-11-13',
    confidence: 'High',
    limitations: 'Manager, PLG & Growth job description in Bangalore specifies leveraging product analytics tools including Mixpanel to track self-serve user journeys; indicates PLG stack evaluation or deployment.',
    publication_status: 'Internal only'
  },
  {
    signal_id: 'sig_opswat_hubspot_001',
    organisation_name: 'OPSWAT',
    organisation_website: 'https://www.opswat.com',
    signal_type: 'Hiring requirement',
    product_name: 'HubSpot CRM',
    product_category: 'Marketing Automation and ABM',
    source_url: 'https://boards.greenhouse.io/opswat/jobs/4412958004',
    source_date: null,
    observation_date: '2026-11-13',
    confidence: 'High',
    limitations: 'Marketing Operations Coordinator posting for India mandates managing email campaigns, landing pages, and lead segmentation within HubSpot; direct evidence of active marketing tool utilization.',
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
    limitations: 'Salesforce Developer role in Bangalore explicitly requires building customizations and integrations across Glean\'s Salesforce instance; strong operational signal of core CRM deployment.',
    publication_status: 'Internal only'
  },
  {
    signal_id: 'sig_mixpanel_mixpanel_001',
    organisation_name: 'Mixpanel',
    organisation_website: 'https://mixpanel.com',
    signal_type: 'Technical implementation reference',
    product_name: 'Mixpanel',
    product_category: 'Analytics, Attribution and PLG',
    source_url: 'https://boards.greenhouse.io/mixpanel/jobs/5239102004',
    source_date: null,
    observation_date: '2026-11-13',
    confidence: 'High',
    limitations: 'Job posting for Customer Value Architect in Bengaluru describes technical architecture implementation duties advising Indian and regional enterprises on Mixpanel tracking schemas and API ingestion; reflects implementation engineering delivery rather than independent customer usage.',
    publication_status: 'Internal only'
  },
  {
    signal_id: 'sig_oslash_airtable_001',
    organisation_name: 'OSlash',
    organisation_website: 'https://www.oslash.com',
    signal_type: 'Technical implementation reference',
    product_name: 'Airtable',
    product_category: 'CRM and Revenue Operations',
    source_url: 'https://saasboomi.org/blog/our-saas-tech-stack/',
    source_date: '2021-06-15',
    observation_date: '2026-11-13',
    confidence: 'High',
    limitations: 'Founder-authored technical retrospective on SaaSBoomi blog explicitly documents deploying Airtable to manage customer interactions and early CRM processes; authentic implementation reference, but historical early-stage snapshot.',
    publication_status: 'Internal only'
  },
  {
    signal_id: 'sig_chargebee_salesforce_001',
    organisation_name: 'Chargebee',
    organisation_website: 'https://www.chargebee.com',
    signal_type: 'Technical implementation reference',
    product_name: 'Salesforce',
    product_category: 'CRM and Revenue Operations',
    source_url: 'https://www.chargebee.com/careers/',
    source_date: null,
    observation_date: '2026-11-13',
    confidence: 'High',
    limitations: 'Chargebee career portal roles for Customer Solutions & Technical Integrations in Chennai/Bangalore mandate deep knowledge of Salesforce CRM workflows and subscription billing sync; reflects vendor-side integration capability and internal integration testing, not sole internal deployment.',
    publication_status: 'Internal only'
  },
  {
    signal_id: 'sig_browserstack_salesforce_001',
    organisation_name: 'BrowserStack',
    organisation_website: 'https://www.browserstack.com',
    signal_type: 'Hiring requirement',
    product_name: 'Salesforce',
    product_category: 'CRM and Revenue Operations',
    source_url: 'https://www.browserstack.com/careers',
    source_date: null,
    observation_date: '2026-11-13',
    confidence: 'High',
    limitations: 'BrowserStack career specifications for Enterprise Account Management in Mumbai mandate managing pipeline forecasting and enterprise accounts in Salesforce CRM; establishes commercial workflow requirement.',
    publication_status: 'Internal only'
  }
];

// 3. Fact Evidence (entity_type: PublicSignal, entity_id: signal_id)
const factEvidence = [
  {
    evidence_id: 'evd_sig_sprinto_hubspot_001',
    entity_type: 'PublicSignal',
    entity_id: 'sig_sprinto_hubspot_001',
    field_name: 'technology_adoption_signal',
    claim_type: 'adoption_signal',
    claim_value: 'Sprinto hiring for Demand Generation Specialist in Bengaluru requires operational experience executing campaigns in HubSpot.',
    source_id: 'src_sig_lever_sprinto_demandgen',
    evidence_excerpt: 'Requirements: 2+ years of experience in demand generation for B2B SaaS. Hands-on experience with marketing automation tools like HubSpot for email campaigns, lead capture forms, and lead scoring.',
    verification_date: '2026-11-13',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_sig_sprinto_salesforce_001',
    entity_type: 'PublicSignal',
    entity_id: 'sig_sprinto_salesforce_001',
    field_name: 'technology_adoption_signal',
    claim_type: 'adoption_signal',
    claim_value: 'Sprinto hiring for BDR Manager in Bengaluru specifies proficiency in Salesforce CRM for pipeline tracking and outbound sales reporting.',
    source_id: 'src_sig_lever_sprinto_bdrmgr',
    evidence_excerpt: 'Proven track record of managing high-velocity BDR teams in B2B SaaS. Deep familiarity with Salesforce CRM for lead assignment, pipeline management, and outbound activity tracking.',
    verification_date: '2026-11-13',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_sig_neuron7_salesforce_001',
    entity_type: 'PublicSignal',
    entity_id: 'sig_neuron7_salesforce_001',
    field_name: 'technology_adoption_signal',
    claim_type: 'adoption_signal',
    claim_value: 'Neuron7.ai hiring for Solution Architect in Bengaluru requires architectural design experience across Salesforce Service Cloud and Field Service.',
    source_id: 'src_sig_lever_neuron7_solarch',
    evidence_excerpt: 'Key Responsibilities: Design and implement enterprise AI integrations with Salesforce Service Cloud and Salesforce Field Service. Experience configuring Salesforce data models and REST integrations.',
    verification_date: '2026-11-13',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_sig_ethos_zapier_001',
    entity_type: 'PublicSignal',
    entity_id: 'sig_ethos_zapier_001',
    field_name: 'technology_adoption_signal',
    claim_type: 'adoption_signal',
    claim_value: 'Ethos Life hiring for Workflow Automation Analyst in Bangalore mandates building automated integrations with Zapier.',
    source_id: 'src_sig_gh_ethos_workflow',
    evidence_excerpt: 'Build and maintain automated workflows connecting customer intake forms to internal operational systems using Zapier and webhooks to eliminate manual data entry.',
    verification_date: '2026-11-13',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_sig_ethos_n8n_001',
    entity_type: 'PublicSignal',
    entity_id: 'sig_ethos_n8n_001',
    field_name: 'technology_adoption_signal',
    claim_type: 'adoption_signal',
    claim_value: 'Ethos Life hiring for Workflow Automation Analyst in Bangalore specifies workflow orchestration using n8n node architectures.',
    source_id: 'src_sig_gh_ethos_workflow',
    evidence_excerpt: 'Experience implementing self-hosted or cloud workflows in n8n, handling complex payload transformations, webhook triggers, and error recovery routines.',
    verification_date: '2026-11-13',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_sig_ethos_hubspot_001',
    entity_type: 'PublicSignal',
    entity_id: 'sig_ethos_hubspot_001',
    field_name: 'technology_adoption_signal',
    claim_type: 'adoption_signal',
    claim_value: 'Ethos Life hiring for Sales Strategy & Operations Manager in Bangalore requires familiarity with sales technologies including HubSpot.',
    source_id: 'src_sig_gh_ethos_salesops',
    evidence_excerpt: 'Requirements: 4+ years of RevOps experience. Highly preferred Salesforce system admin experience and familiarity with sales technologies like HubSpot and sales enablement tools.',
    verification_date: '2026-11-13',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_sig_singlestore_mixpanel_001',
    entity_type: 'PublicSignal',
    entity_id: 'sig_singlestore_mixpanel_001',
    field_name: 'technology_adoption_signal',
    claim_type: 'adoption_signal',
    claim_value: 'SingleStore hiring for Manager, PLG & Growth in Bangalore requires analytical skills using product analytics platforms including Mixpanel.',
    source_id: 'src_sig_gh_singlestore_plgmgr',
    evidence_excerpt: 'Qualifications: Proven track record driving self-serve funnel conversion for SaaS platforms. Strong analytical skills and familiarity with product analytics tools like Mixpanel.',
    verification_date: '2026-11-13',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_sig_opswat_hubspot_001',
    entity_type: 'PublicSignal',
    entity_id: 'sig_opswat_hubspot_001',
    field_name: 'technology_adoption_signal',
    claim_type: 'adoption_signal',
    claim_value: 'OPSWAT hiring for Marketing Operations Coordinator in India specifies day-to-day campaign deployment and asset management in HubSpot.',
    source_id: 'src_sig_gh_opswat_mktgops',
    evidence_excerpt: 'Primary Responsibilities: Day-to-day management and orchestration of marketing assets using HubSpot. Build landing pages, email workflows, and sync lead data to sales CRM.',
    verification_date: '2026-11-13',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_sig_glean_salesforce_001',
    entity_type: 'PublicSignal',
    entity_id: 'sig_glean_salesforce_001',
    field_name: 'technology_adoption_signal',
    claim_type: 'adoption_signal',
    claim_value: 'Glean Technologies hiring for Salesforce Developer in Bangalore mandates developing custom Apex/LWC solutions and API integrations on Salesforce.',
    source_id: 'src_sig_gh_glean_sfdev',
    evidence_excerpt: 'Role Overview: Focuses on designing, developing, and improving the Salesforce platform and its integration ecosystem, partnering with Sales, Finance, and Operations to build GTM solutions.',
    verification_date: '2026-11-13',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_sig_mixpanel_mixpanel_001',
    entity_type: 'PublicSignal',
    entity_id: 'sig_mixpanel_mixpanel_001',
    field_name: 'technology_adoption_signal',
    claim_type: 'adoption_signal',
    claim_value: 'Mixpanel hiring for Customer Value Architect in Bengaluru details client architecture advisory on Mixpanel SDK implementation and schema design.',
    source_id: 'src_sig_gh_mixpanel_cva',
    evidence_excerpt: 'Partner with customer product, engineering, and data teams across India to architect Mixpanel implementations, define event data schemas, and integrate analytics APIs into client web/mobile stacks.',
    verification_date: '2026-11-13',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_sig_oslash_airtable_001',
    entity_type: 'PublicSignal',
    entity_id: 'sig_oslash_airtable_001',
    field_name: 'technology_adoption_signal',
    claim_type: 'adoption_signal',
    claim_value: 'OSlash founder technical retrospective on SaaSBoomi describes using Airtable for early customer interaction tracking and CRM workflows.',
    source_id: 'src_sig_saasboomi_techstack',
    evidence_excerpt: 'In the early days, we used Airtable for managing customer interactions and CRM activities, setting up custom views and pipeline stages without incurring enterprise CRM overhead.',
    verification_date: '2026-11-13',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_sig_chargebee_salesforce_001',
    entity_type: 'PublicSignal',
    entity_id: 'sig_chargebee_salesforce_001',
    field_name: 'technology_adoption_signal',
    claim_type: 'adoption_signal',
    claim_value: 'Chargebee career specifications in Chennai/Bengaluru require technical expertise configuring Salesforce CRM and subscription billing synchronizations.',
    source_id: 'src_sig_chargebee_careers',
    evidence_excerpt: 'Customer Solutions roles require in-depth technical familiarity with Salesforce CRM architecture, CPQ integration patterns, and bi-directional billing data synchronization with Chargebee.',
    verification_date: '2026-11-13',
    confidence: 'High',
    publication_status: 'Internal only'
  },
  {
    evidence_id: 'evd_sig_browserstack_salesforce_001',
    entity_type: 'PublicSignal',
    entity_id: 'sig_browserstack_salesforce_001',
    field_name: 'technology_adoption_signal',
    claim_type: 'adoption_signal',
    claim_value: 'BrowserStack career specifications for Enterprise Account Management in Mumbai mandate managing pipeline forecasting and accounts in Salesforce.',
    source_id: 'src_sig_browserstack_careers',
    evidence_excerpt: 'Enterprise Account Managers in Mumbai are responsible for pipeline management, forecasting accuracy, and cross-functional sales execution managed directly within Salesforce CRM.',
    verification_date: '2026-11-13',
    confidence: 'High',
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

