# Phase 1.2: Product Universe & Research Cohort Definition

**Document:** `docs/PHASE_1_2_PRODUCT_UNIVERSE.md`  
**Phase:** Phase 1.2: Candidate Cohort Definition & Research Scoping  
**Version:** 1.1.0 (Remediated)  
**Date Established:** 11 November 2026  
**Status:** Candidate Universe under Review (Remediated for Eligibility, Hostname Reconciliation & Evidence Integrity)  
**Governing Documents:**
- [Phase 1 Public Data Research Plan](./PHASE_1_PUBLIC_DATA_RESEARCH_PLAN.md)
- [Public Source Register & Permission Assessment](./SOURCE_REGISTER.md)
- [Research Data Dictionary & Schema Specification](./RESEARCH_DATA_DICTIONARY.md)
- [Sample Research Dataset (Phase 1.1)](./SAMPLE_RESEARCH_DATASET.md)
- [Editorial & Evidence Standards](./EDITORIAL_STANDARDS.md)
- [Validation Plan](./VALIDATION_PLAN.md)

---

## 1. Executive Summary

This document establishes the initial research universe of **exactly 30 B2B GTM software products** for GeekyGadgets Intelligence.

In Phase 1.1, the research foundation was validated across six seed products (`prod_zoho_crm`, `prod_apollo`, `prod_smartlead`, `prod_customerio`, `prod_make`, `prod_posthog`), demonstrating that the six-category taxonomy, entity schema, confidence scoring, and source governance operate without web scraping or unverified data claims.

In Phase 1.2, that seed foundation is expanded into a balanced candidate universe containing **exactly five unique products in each of the six canonical categories**:
1. **CRM and Revenue Operations** (5 candidates)
2. **Prospecting and Enrichment** (5 candidates)
3. **Sales Engagement and Outbound** (5 candidates)
4. **Marketing Automation and ABM** (5 candidates)
5. **Workflow Automation** (5 candidates — Relay.app removed due to shutdown; Pabbly Connect added as active replacement)
6. **Analytics and Attribution** (5 candidates)

### Core Operational Boundaries
- **Candidate Scoping, Not Completed Profiling:** This milestone establishes candidate eligibility, verified vendor provenance, direct official URLs, exact hostname classification, pricing transparency, and research scoping. Full claim-level evidence ledgers, pricing tiers, and integration proofs will be captured in subsequent phased manual research batches.
- **Evidence-Before-Claims:** All claims regarding vendor legal entities, pricing models, and India-market attributes are derived strictly from publicly observable, vendor-controlled documentation. Where a fact is unverified or ambiguous on public self-serve documentation, it is explicitly classified as `unknown` or `vendor-claimed`.
- **Source Governance Preserved:** In accordance with [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md), all research is 100% manual. No automated scraping, bot challenges, paywalls, or third-party directory harvesting (LinkedIn, G2, Capterra) is permitted. New official vendor hostnames identified in this cohort are formally classified as **pending source assessment**. No unassessed source is approved for automated extraction or inferred to inherit permission from parent domains.

---

## 2. Product Selection Methodology & Portfolio Balance

### 2.1 Target Audience Context
GeekyGadgets Intelligence is engineered for teams with high-friction GTM software decisions:
- **Primary:** India-based B2B SaaS companies, typically 10–200 employees, selling to domestic and/or international (US, EMEA, APAC) buyers.
- **Secondary:** Growth and demand-generation agencies operating outbound, marketing operations, and RevOps infrastructure across client accounts.
- **Tertiary:** Seed-stage startups establishing their first repeatable sales and analytics stacks.

### 2.2 Mandatory Eligibility Criteria
Every candidate in the 30-product universe must satisfy six strict eligibility tests:
1. **Active & Identifiable B2B Product:** Must be an actively maintained commercial software product with a clearly identifiable legal vendor and public presence. Inactive, acquired-and-sunset, or decommissioned products (such as Relay.app, which ceased operations in September 2026) are ineligible.
2. **Clear GTM / RevOps Functional Role:** Must directly address an operational problem in pipeline management, prospecting, outbound sales, customer lifecycle marketing, workflow integration, or revenue/product analytics.
3. **Unambiguous Primary Category Mapping:** Must map cleanly to one of the six canonical categories without synthetic or hybrid categorization.
4. **Official Vendor-Controlled Product Page:** Must maintain an official, vendor-controlled landing page detailing functionality and architecture.
5. **Accessible Public Documentation:** Must provide sufficient public information (documentation, pricing, API guides, or release notes) to justify inclusion as a research candidate.
6. **Relevance to Indian B2B Operating Realities:** Must be relevant to Indian SaaS teams balancing software budgets, global deliverability, multi-currency invoicing, compliance, and team scale.

### 2.3 Exclusion Criteria
The following software types are strictly excluded from the candidate universe:
- **Inactive, discontinued, or shutdown products:** Platforms that have ceased operations (e.g. Relay.app) or have been subsumed without distinct brand continuity.
- **Generic AI wrappers:** Tools without a dedicated, defensible GTM operational role (e.g. general-purpose text generators, generic chatbot widgets).
- **Duplicate products / cosmetic rebrands:** Re-packaged white-label tools or subsidiary re-skins without independent codebase/infrastructure.
- **Marketplaces and review directories:** Sites such as G2, Capterra, or Software Advice evaluated as software products.
- **Affiliate-only tools:** Products with no verifiable vendor identity whose primary web presence consists of affiliate landing pages.
- **Multi-category hybrids without clear primary anchor:** Tools whose feature surface is so broad that assigning a primary category would distort comparative evaluation.

### 2.4 Portfolio Balance Across the Cohort
The 30-product universe provides meaningful balance across four key dimensions:
- **Geographic & Regulatory Footprint:** A deliberate mix of prominent Indian-founded SaaS platforms (`Zoho CRM`, `Freshsales`, `LeadSquared`, `Saleshandy`, `WebEngage`, `Factors.ai`, `Pabbly Connect`) and established international benchmarks (`HubSpot`, `Pipedrive`, `Apollo`, `Clay`, `Instantly`, `Customer.io`, `Brevo`, `Make`, `Zapier`, `n8n`, `PostHog`, `Mixpanel`, `Amplitude`).
- **Commercial Models:** Representation across perpetual free tiers (e.g. `Zoho CRM`, `HubSpot`, `Freshsales`, `Apollo.io`, `Brevo`, `Pabbly Connect`, `Zapier`, `PostHog`, `Mixpanel`), self-serve transparent monthly/annual SaaS (e.g. `Pipedrive`, `Smartlead`, `Instantly`, `Lemlist`, `Saleshandy`, `Customer.io`, `ActiveCampaign`, `Make`, `n8n`, `Plausible`, `June.so`), and sales-led enterprise contracts (e.g. `LeadSquared`, `ZoomInfo`, `Outreach`, `WebEngage`, `Workato`).
- **Operational Complexity:** Lightweight plug-and-play tools suited for 10-person startups alongside enterprise-grade engines designed for multi-tier governance and custom compliance.
- **Hosting & Architecture:** Multi-tenant cloud SaaS, hybrid options, and self-hostable open-core/fair-code platforms (`n8n`, `PostHog`, `Plausible`).

---

## 3. Complete 30-Candidate Research Universe Matrix

The table below compiles all 30 candidates across all 17 required research dimensions. Hostnames reflect the primary product page URL; full multi-URL hostname reconciliation across pricing and documentation endpoints is documented in Section 6.

| Candidate ID | Product Name | Vendor Entity | Primary Category | Core Use Case | Intended Segment | Official Product URL | Official Pricing URL | Official API / Docs URL | Exact Hostname | Source Register Status | Pricing Transparency | India Relevance | Inclusion Rationale | Key Research Limitations | Status | Checked Date |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `cand_crm_001` | **Zoho CRM** | Zoho Corporation Pvt. Ltd. | CRM and Revenue Operations | Omnichannel lead capture, pipeline governance via Blueprints, and sales automation | Startup, Growth, Mid-Market, Enterprise | `https://www.zoho.com/crm/` | `https://www.zoho.com/crm/zohocrm-pricing.html` | `https://www.zoho.com/crm/developer/docs/api/v6/` | `www.zoho.com` | `Registered` (`approved_manual_only`) | `Publicly listed` | `Confirmed` (Domestic entity, INR billing, GST invoice, Chennai/Mumbai data centers) | Category seed; India-headquartered CRM with documented domestic INR billing and GST invoicing. | Custom volume enterprise discounts (>1,000 seats) unlisted. | `Profiled (Batch 2)` | 2026-11-14 |
| `cand_crm_002` | **HubSpot CRM** | HubSpot, Inc. | CRM and Revenue Operations | Inbound lead management, deal tracking, and unified sales/marketing customer record | Startup, Growth, Mid-Market | `https://www.hubspot.com/products/crm` | `https://www.hubspot.com/pricing/crm` | `https://developers.hubspot.com/docs/` | `www.hubspot.com` | `Registered` (`approved_manual_only`) | `Publicly listed` (Free tier + paid bundles) | `Unknown` (USD listed pricing; GST invoicing via foreign entity unverified on self-serve checkout) | Prominent international inbound sales and CRM platform evaluated by early-stage and growth teams. | Complex tiered packaging and seat-minimum bundles require manual verification. | `Eligible for Assessment (Pending Phase 2 Batch Approval)` | 2026-11-14 |
| `cand_crm_003` | **Freshsales** | Freshworks Inc. | CRM and Revenue Operations | Contact management, predictive deal stages, and multi-channel phone/email outreach | Startup, Growth, Mid-Market | `https://www.freshworks.com/crm/sales/` | `https://www.freshworks.com/crm/sales/pricing/` | `https://developer.freshsales.io/api/` | `www.freshworks.com` | `Registered` (`approved_manual_only`) | `Publicly listed` (Free tier + paid tiers) | `Confirmed` (Indian operating entity Freshworks Technologies Pvt. Ltd., INR pricing toggle, local support) | India-founded CRM platform from Freshworks with native telephony and INR pricing toggle. | Advanced Freddy AI features require higher-tier add-on commitments. | `Profiled (Batch 1)` | 2026-11-14 |
| `cand_crm_004` | **LeadSquared** | MarketXpander Services Pvt. Ltd. | CRM and Revenue Operations | High-velocity lead management, field sales tracking, and intake workflow automation | Growth, Mid-Market, Enterprise | `https://www.leadsquared.com/sales-execution-crm/` | `https://www.leadsquared.com/pricing/` | `https://apidocs.leadsquared.com/` | `www.leadsquared.com` | `Registered` (`approved_manual_only`) | `Custom / quote-based` (Tiers listed, per-user pricing quote-led) | `Confirmed` (Bengaluru HQ, domestic contracting entity; specific GST invoice and INR billing terms quote-negotiated) | Indian sales execution CRM platform deployed in high-volume pipeline and field sales environments. | Public pricing transparency is low; exact plan rates require sales engagement. | `Eligible for Assessment (Pending Phase 2 Batch Approval)` | 2026-11-14 |
| `cand_crm_005` | **Pipedrive** | Pipedrive Inc. | CRM and Revenue Operations | Activity-based visual pipeline management, sales forecasting, and deal progression | Startup, Growth, Agency | `https://www.pipedrive.com/` | `https://www.pipedrive.com/en/pricing` | `https://developers.pipedrive.com/docs/api/v1` | `www.pipedrive.com` | `Registered` (`approved_manual_only`) | `Publicly listed` | `Unknown` (USD/EUR billing; Indian entity presence not documented on website) | Visual activity-based sales CRM evaluated by small sales teams and digital agencies. | Lacks native marketing automation without third-party integrations or add-ons. | `Eligible for Assessment (Pending Phase 2 Batch Approval)` | 2026-11-14 |
| `cand_pro_001` | **Apollo.io** | ZenProspect, Inc. dba Apollo.io | Prospecting and Enrichment | B2B lead search, contact data enrichment, firmographic filters, and integrated cadence dialer | Startup, Growth, Mid-Market, Agency | `https://www.apollo.io/` | `https://www.apollo.io/pricing` | `https://docs.apollo.io/` | `www.apollo.io` | `Registered` (`approved_manual_only`) | `Publicly listed` | `Vendor-claimed` (Global contact database includes Indian business profiles; USD billing) | Category seed; B2B prospecting database with integrated search filters and email sequencing. | Export credits separate from mobile credits; Indian contact accuracy varies by industry. | `Profiled (Batch 2)` | 2026-11-14 |
| `cand_pro_002` | **Clay** | Clay Software, Inc. | Prospecting and Enrichment | Waterfall data enrichment, automated outbound list building, and AI-assisted data cleansing | Growth, Scaleup, Agency | `https://www.clay.com/` | `https://www.clay.com/pricing` | `https://docs.clay.com/` | `www.clay.com` | `Registered` (`approved_manual_only`) | `Publicly listed` (Credit-based tiers) | `Unknown` (US SaaS entity, USD billing; adoption observed in agency outbound workflows) | Waterfall data enrichment platform aggregating multiple contact providers for outbound list building. Supported by an authenticated workspace-scoped Public API and CLI (documented at developers.clay.com). | High consumption rate of credits on multi-vendor waterfalls can cause cost volatility; Public API is workspace-scoped and requires active account credentials. | `Profiled (Batch 1)` | 2026-11-14 |
| `cand_pro_003` | **Lusha** | Lusha Systems Inc. | Prospecting and Enrichment | Direct-dial phone number and verified B2B email enrichment via browser extension and API | Startup, Growth, Mid-Market | `https://www.lusha.com/` | `https://www.lusha.com/pricing/` | `https://www.lusha.com/docs/` | `www.lusha.com` | `Registered` (`approved_manual_only`) | `Publicly listed` | `Unknown` (USD billing; international data coverage with partial Indian executive coverage) | Contact discovery platform focusing on direct dials and B2B email addresses via browser extension and API. | Enterprise plans require sales calls; phone accuracy in Indian domestic market requires validation. | `Eligible for Assessment (Pending Phase 2 Batch Approval)` | 2026-11-14 |
| `cand_pro_004` | **Hunter.io** | Hunter Web Services, Inc. | Prospecting and Enrichment | Domain email pattern search, professional email address verification, and sender warmup | Startup, Growth, Agency | `https://hunter.io/` | `https://hunter.io/pricing` | `https://hunter.io/api-documentation` | `hunter.io` | `Registered` (`approved_manual_only`) | `Publicly listed` (Free tier + paid monthly/annual) | `Unknown` (EUR/USD billing; US/European entity; widely used by tech teams for domain verification) | Deterministic email pattern search and SMTP address verification platform. | Does not provide direct mobile phone numbers or deep firmographic intent data. | `Eligible for Assessment (Pending Phase 2 Batch Approval)` | 2026-11-14 |
| `cand_pro_005` | **ZoomInfo** | ZoomInfo Technologies LLC | Prospecting and Enrichment | Enterprise firmographic intelligence, buying intent signals, org charts, and contact data | Mid-Market, Enterprise | `https://www.zoominfo.com/` | `https://www.zoominfo.com/pricing` | `https://api-docs.zoominfo.com/` | `www.zoominfo.com` | `Registered` (`approved_manual_only`) | `Custom / quote-based` | `Unknown` (Global enterprise sales motion, high annual minimum contract values) | Enterprise B2B intelligence benchmark for US/global firmographics and org-chart intent data. | Opaque pricing with strict multi-year annual contract commitments; inaccessible for early startups. | `Eligible for Assessment (Pending Phase 2 Batch Approval)` | 2026-11-14 |
| `cand_out_001` | **Smartlead.ai** | 521 Products Pty Ltd | Sales Engagement and Outbound | High-volume cold email delivery, unlimited mailbox rotation, automated warmup, and unified inbox | Growth, Agency, Mid-Market | `https://www.smartlead.ai/` | `https://www.smartlead.ai/pricing` | `https://api.smartlead.ai/reference/` | `www.smartlead.ai` | `Registered` (`approved_manual_only`) | `Publicly listed` | `Unknown` (Australian entity, USD billing; user base observed among growth agencies) | Category seed; cold outreach infrastructure platform supporting multi-domain sender rotation. | Active lead storage limits enforce tier upgrades; does not include built-in prospecting database. | `Profiled (Batch 2)` | 2026-11-14 |
| `cand_out_002` | **Instantly** | Instantly Technologies Inc. | Sales Engagement and Outbound | Multi-inbox cold email campaigns, automated inbox warmup, CRM sync, and lead verification | Startup, Growth, Agency | `https://instantly.ai/` | `https://instantly.ai/pricing` | `https://developer.instantly.ai/` | `instantly.ai` | `Registered` (`approved_manual_only`) | `Publicly listed` | `Unknown` (US entity, USD billing; evaluated as direct alternative to Smartlead) | Cold outreach platform providing unlimited sending accounts and automated warmup. | Lead database enrichment is sold as a separate credit subscription tier. | `Profiled (Batch 1)` | 2026-11-14 |
| `cand_out_003` | **Lemlist** | lempire SAS | Sales Engagement and Outbound | Multichannel outreach (email + LinkedIn tasks + call steps) with dynamic image/video personalization | Startup, Growth, Agency | `https://www.lemlist.com/` | `https://www.lemlist.com/pricing` | `https://developer.lemlist.com/` | `www.lemlist.com` | `Registered` (`approved_manual_only`) | `Publicly listed` | `Unknown` (European entity, USD/EUR billing; adopted for personalized outbound) | Outbound sequencing platform offering dynamic visual personalization and multi-channel steps. | Per-seat pricing model becomes expensive at high SDR scale compared to flat-inbox tools. | `Eligible for Assessment (Pending Phase 2 Batch Approval)` | 2026-11-14 |
| `cand_out_004` | **Saleshandy** | Saleshandy Inc. | Sales Engagement and Outbound | Cold email sequencing, automated deliverability warmup, unified inbox, and sender rotation | Startup, Growth, Agency | `https://www.saleshandy.com/` | `https://www.saleshandy.com/pricing/` | `https://open-api.saleshandy.com/api-doc` | `www.saleshandy.com` | `Registered` (`approved_manual_only`) | `Publicly listed` | `Vendor-claimed` (Founded Ahmedabad; self-serve billing processed via Paddle MoR in USD; direct domestic entity billing unconfirmed on self-serve checkout) | Outbound email sequencing tool offering unified inbox and email account rotation. | Feature depth on complex CRM bi-directional sync is less mature than enterprise platforms. | `Eligible for Assessment (Pending Phase 2 Batch Approval)` | 2026-11-14 |
| `cand_out_005` | **Outreach** | Outreach, Inc. | Sales Engagement and Outbound | Enterprise sales execution, conversation intelligence, multi-channel sequences, and pipeline governance | Mid-Market, Enterprise | `https://www.outreach.io/` | `https://www.outreach.io/pricing` | `https://api.outreach.io/api/v2/docs` | `www.outreach.io` | `Registered` (`approved_manual_only`) | `Custom / quote-based` | `Unknown` (US enterprise vendor, USD annual contracting) | Enterprise sales execution platform providing sequence governance and pipeline workflows. | High minimum seat requirements and complex setup; requires dedicated RevOps administrator. | `Eligible for Assessment (Pending Phase 2 Batch Approval)` | 2026-11-14 |
| `cand_mkt_001` | **Customer.io** | Peaberry Software, Inc. dba Customer.io | Marketing Automation and ABM | Behavioral event-driven lifecycle messaging, automated onboarding workflows, and push/email campaigns | Growth, Scaleup, Mid-Market | `https://customer.io/` | `https://customer.io/pricing/` | `https://customer.io/docs/api/` | `customer.io` | `Registered` (`approved_manual_only`) | `Publicly listed` | `Unknown` (US entity, USD billing; deployed across product-led SaaS companies) | Category seed; event-driven behavioral messaging platform for technical SaaS product teams. | Track API volume spikes can escalate monthly usage costs; data sync requires engineering setup. | `Profiled (Batch 2)` | 2026-11-14 |
| `cand_mkt_002` | **ActiveCampaign** | ActiveCampaign, LLC | Marketing Automation and ABM | Visual email automation journeys, lead scoring, site tracking, and integrated SMB sales automation | Startup, Growth, Agency | `https://www.activecampaign.com/` | `https://www.activecampaign.com/pricing` | `https://developers.activecampaign.com/reference` | `www.activecampaign.com` | `Registered` (`approved_manual_only`) | `Publicly listed` | `Unknown` (US entity, USD pricing tiers based on contact volume) | Visual automation platform combining email marketing journeys and SMB contact management. | Pricing escalates steeply as contact list size expands beyond 10,000 active contacts. | `Eligible for Assessment (Pending Phase 2 Batch Approval)` | 2026-11-14 |
| `cand_mkt_003` | **Brevo** | Brevo SAS (formerly Sendinblue) | Marketing Automation and ABM | Multichannel marketing automation across email, transactional SMS, WhatsApp campaigns, and chat | Startup, Growth, Agency | `https://www.brevo.com/` | `https://www.brevo.com/pricing/` | `https://developers.brevo.com/docs` | `www.brevo.com` | `Registered` (`unknown`) | `Publicly listed` | `Confirmed` (Invoices issued by Brevo SAS or domestic entity Brevo CRM Solutions Ltd depending on currency/portal; INR billing option; WhatsApp API focus) | Multichannel platform combining email, SMS, and WhatsApp messaging with dual-entity billing options. | Marketing automation journey builder is less sophisticated for complex event logic than Customer.io. | `Gated / Blocked (Terms Verification Pending)` | 2026-11-14 |
| `cand_mkt_004` | **WebEngage** | Webklipper Technologies Pvt. Ltd. | Marketing Automation and ABM | Full-stack customer data platform, omnichannel journey designer (WhatsApp, SMS, Push, Email), and retention analytics | Growth, Mid-Market, Enterprise | `https://webengage.com/` | `https://webengage.com/pricing/` | `https://docs.webengage.com/docs/rest-api` | `webengage.com` | `Registered` (`approved_manual_only`) | `Custom / quote-based` | `Confirmed` (Mumbai HQ, domestic contracting entity Webklipper Technologies Pvt. Ltd., GST invoices) | Customer data and retention platform for omnichannel customer engagement (WhatsApp, SMS, push, email). | Pricing is strictly sales-led based on Monthly Active Users (MAU); no self-serve checkout. | `Eligible for Assessment (Pending Phase 2 Batch Approval)` | 2026-11-14 |
| `cand_mkt_005` | **Factors.ai** | Factors.ai Inc. | Marketing Automation and ABM | B2B account identification, website visitor deanonymization, account-based intent scoring, and multi-touch attribution | Growth, Scaleup, Mid-Market | `https://www.factors.ai/` | `https://www.factors.ai/pricing` | `https://docs.factors.ai/` | `www.factors.ai` | `Registered` (`approved_manual_only`) | `Publicly listed` | `Vendor-claimed` (Bengaluru & Sunnyvale founders; domestic Indian client references; USD billing listed) | B2B account identification and attribution platform for B2B SaaS marketing teams. | Requires adequate baseline web traffic (>5k monthly visitors) to yield actionable deanonymization data. | `Eligible for Assessment (Pending Phase 2 Batch Approval)` | 2026-11-14 |
| `cand_wrk_001` | **Make** | Celonis SE / Make | Workflow Automation | Visual no-code/low-code integration platform, webhook routing, data manipulation, and error handling | Startup, Growth, Agency, Enterprise | `https://www.make.com/en` | `https://www.make.com/en/pricing` | `https://www.make.com/en/help/tools/make-api` | `www.make.com` | `Registered` (`approved_manual_only`) | `Publicly listed` | `Unknown` (European/US entity, USD/EUR billing; adopted among RevOps & automation consultants) | Category seed; visual low-code workflow engine with granular data mapping and webhook routing. | Cloudflare bot protection prevents automated polling; operations quota consumed on data iterations. | `Profiled (Batch 2)` | 2026-11-14 |
| `cand_wrk_002` | **Zapier** | Zapier Inc. | Workflow Automation | No-code app integration connecting 7,000+ SaaS apps, webhooks, multi-step triggers, and tables | Startup, Growth, Agency | `https://zapier.com/` | `https://zapier.com/pricing` | `https://platform.zapier.com/` | `zapier.com` | `Registered` (`approved_manual_only`) | `Publicly listed` | `Unknown` (US entity, USD pricing; widely evaluated for small-team GTM integration) | No-code integration platform featuring a large directory of pre-built SaaS connectors. | Higher task-based pricing tiers can become cost-prohibitive for high-frequency data syncing. | `Profiled (Batch 5)` | 2026-11-16 |
| `cand_wrk_003` | **n8n** | n8n GmbH | Workflow Automation | Fair-code node-based workflow automation, self-hostable or cloud, advanced JavaScript/Python scripting | Growth, Technical Teams, Enterprise | `https://n8n.io/` | `https://n8n.io/pricing` | `https://docs.n8n.io/api/` | `n8n.io` | `Registered` (`approved_manual_only`) | `Publicly listed` (Cloud tiers + Free self-hosted) | `Unknown` (German entity, EUR/USD billing; adopted by technical teams for self-hosting) | Fair-code node-based workflow automation platform offering self-hosted and cloud execution options. | Self-hosted edition requires internal DevOps maintenance and infrastructure hosting costs. | `Profiled (Batch 5)` | 2026-11-16 |
| `cand_wrk_004` | **Pabbly Connect** | Magnet Brains Software Technology Pvt. Ltd. | Workflow Automation | Multi-step webhook and application automation connecting 2,000+ apps (vendor-claimed), routers, formatters, and internal routing | Startup, Growth, Agency | `https://www.pabbly.com/connect/` | `https://www.pabbly.com/connect/pricing/` | `https://docs.pabbly.com/pabbly/doc/how-to-integrate-your-application-with-pabbly-connect-integration-guide.21` | `www.pabbly.com` | `Registered` (`approved_manual_only`) | `Publicly listed` (Free tier + paid monthly/annual/one-time) | `Confirmed` (Bhopal HQ, domestic contracting entity Magnet Brains Software Technology Pvt. Ltd., INR billing, GST invoice) | India-founded workflow automation platform offering multi-step webhook routing and 2,000+ integration modules (vendor-claimed). | Workflow builder and debugging tools are less granular than Make; documentation focuses on webhook-based integrations rather than a dedicated public REST API. | `Profiled (Batch 1)` | 2026-11-14 |
| `cand_wrk_005` | **Workato** | Workato, Inc. | Workflow Automation | Enterprise integration platform (iPaaS), enterprise governance, recipe lifecycle management, and API platform | Mid-Market, Enterprise | `https://www.workato.com/` | `https://www.workato.com/pricing` | `https://docs.workato.com/` | `www.workato.com` | `Registered` (`approved_manual_only`) | `Custom / quote-based` | `Unknown` (US entity, enterprise billing model; deployed in mature corporate environments) | Enterprise iPaaS platform providing governed recipe lifecycle management and corporate integrations. | Prohibitive baseline pricing and annual commitment for early-stage or sub-100 employee teams. | `Profiled (Batch 5)` | 2026-11-16 |
| `cand_ana_001` | **PostHog** | PostHog, Inc. | Analytics and Attribution | All-in-one product analytics, session replay, feature flags, A/B testing, surveys, and event capture | Startup, Growth, Mid-Market | `https://posthog.com/` | `https://posthog.com/pricing` | `https://posthog.com/docs/api` | `posthog.com` | `Registered` (`approved_manual_only`) | `Publicly listed` (Usage-based tiers) | `Unknown` (US entity, USD billing; open-source roots drive engineering adoption) | Category seed; product analytics and experimentation platform with open-source roots. | Complex usage-based pricing curves for high-volume identified event pipelines require careful planning. | `Profiled (Batch 5)` | 2026-11-16 |
| `cand_ana_002` | **Mixpanel** | Mixpanel, Inc. | Analytics and Attribution | User behavioral analytics, product conversion funnels, retention cohorts, and interactive dashboards | Startup, Growth, Mid-Market | `https://mixpanel.com/` | `https://mixpanel.com/pricing/` | `https://developer.mixpanel.com/docs` | `mixpanel.com` | `Registered` (`approved_manual_only`) | `Publicly listed` (Monthly tracked users basis) | `Unknown` (US entity, USD billing; adopted across web and mobile product teams) | Event-based behavioral analytics platform focusing on conversion funnels and retention cohorts. | Tracking costs scale directly with Monthly Tracked Users (MTUs); add-on costs for group analytics. | `Profiled (Batch 1)` | 2026-11-14 |
| `cand_ana_003` | **Amplitude** | Amplitude, Inc. | Analytics and Attribution | Digital analytics platform, product lifecycle analysis, customer journey mapping, and session replay | Growth, Mid-Market, Enterprise | `https://amplitude.com/` | `https://amplitude.com/pricing` | `https://www.amplitude.com/docs/apis` | `amplitude.com` | `Registered` (`approved_manual_only`) | `Publicly listed` (Starter free, paid tiers custom) | `Unknown` (US public company, enterprise contracts; evaluated in mature SaaS teams) | Digital analytics platform offering behavioral cohort analysis and session replay. | Transition from free Starter tier to paid Plus/Growth plans involves steep price jump. | `Profiled (Batch 5)` | 2026-11-16 |
| `cand_ana_004` | **Plausible Analytics** | Plausible Insights OÜ | Analytics and Attribution | Lightweight, privacy-first web analytics, cookieless tracking, and clean referral dashboard | Startup, Growth, Agency | `https://plausible.io/` | `https://plausible.io/#pricing` | `https://plausible.io/docs/stats-api` | `plausible.io` | `Registered` (`approved_manual_only`) | `Publicly listed` (Monthly pageview tiers) | `Unknown` (Estonian EU entity, EUR/USD billing; adopted for GDPR-compliant marketing analytics) | Lightweight, privacy-focused web analytics platform with cookieless tracking. | Does not provide user-level identity tracking, in-depth funnels, or product feature analytics. | `Profiled (Batch 5)` | 2026-11-16 |
| `cand_ana_005` | **June.so** | June Technology Inc. | Analytics and Attribution | B2B SaaS product analytics, automated company-level activation metrics, feature adoption, and churn alerts | Startup, Growth | `https://www.june.so/` | `https://www.june.so/pricing` | `https://help.june.so/en/articles/9832226-api-documentation` | `www.june.so` | `Registered` (`approved_manual_only`) | `Publicly listed` | `Unknown` (US entity, USD billing; built on Segment/PostHog event streams) | B2B SaaS product analytics tool generating account-level activation and feature adoption metrics. | Relies heavily on clean pre-existing event instrumentation via Segment, PostHog, or custom SDKs. | `Profiled (Batch 5)` | 2026-11-16 |

---

## 4. Category-Wise Breakdown

### 4.1 CRM and Revenue Operations (5 Candidates)
Core function: Centralizing customer records, deal progression, revenue forecasting, and sales governance.
1. **Zoho CRM** (`cand_crm_001`): Seed product. Comprehensive India commercial alignment with domestic INR billing, local GST invoices, and Chennai/Mumbai data centers.
2. **HubSpot CRM** (`cand_crm_002`): Global inbound benchmark. Generous free tier for startups; tiered upgrade path for scaling marketing/sales alignment.
3. **Freshsales** (`cand_crm_003`): Freshworks sales CRM. Indian operating entity (Freshworks Technologies Pvt. Ltd.), native telephony, and INR pricing toggle.
4. **LeadSquared** (`cand_crm_004`): Indian sales execution platform. Tailored for high-velocity, high-volume lead pipelines and distributed field sales.
5. **Pipedrive** (`cand_crm_005`): Visual activity-based pipeline CRM popular among small sales teams and digital agencies.

### 4.2 Prospecting and Enrichment (5 Candidates)
Core function: Sourcing verified B2B buyer profiles, direct dials, company firmographics, and data hygiene.
1. **Apollo.io** (`cand_pro_001`): Seed product. Broad global contact database with bundled sequencing and self-serve credit pricing.
2. **Clay** (`cand_pro_002`): Waterfall enrichment platform aggregating multiple contact providers for automated outbound list building. Supported by an authenticated workspace-scoped Public API and CLI (`developers.clay.com`).
3. **Lusha** (`cand_pro_003`): Direct-dial and email enrichment platform via browser extension and API.
4. **Hunter.io** (`cand_pro_004`): Deterministic domain email search and SMTP verification platform.
5. **ZoomInfo** (`cand_pro_005`): Enterprise B2B intelligence benchmark for US/global firmographics and org-chart intent data.

### 4.3 Sales Engagement and Outbound (5 Candidates)
Core function: Multi-mailbox cold outreach infrastructure, automated warmup, and sequence execution.
1. **Smartlead.ai** (`cand_out_001`): Seed product. Multi-domain cold email deliverability platform supporting automated sender rotation.
2. **Instantly** (`cand_out_002`): Flat-rate outbound platform providing unlimited sending accounts and automated warmup.
3. **Lemlist** (`cand_out_003`): Outbound sequencing platform offering dynamic visual personalization and multi-channel steps.
4. **Saleshandy** (`cand_out_004`): Outbound email platform offering unified inbox and email account rotation (self-serve billing via Paddle MoR).
5. **Outreach** (`cand_out_005`): Enterprise sales engagement platform providing sequence governance and pipeline workflows.

### 4.4 Marketing Automation and ABM (5 Candidates)
Core function: Behavioral customer messaging, multi-channel lifecycle journeys, and account-based marketing orchestration.
1. **Customer.io** (`cand_mkt_001`): Seed product. Event-driven customer messaging platform for technical SaaS product teams.
2. **ActiveCampaign** (`cand_mkt_002`): Visual automation platform combining email marketing journeys and SMB contact management.
3. **Brevo** (`cand_mkt_003`): Multichannel platform combining email, SMS, and WhatsApp messaging with dual-entity billing options (Brevo SAS or Brevo CRM Solutions Ltd).
4. **WebEngage** (`cand_mkt_004`): Full-stack customer data and retention platform for omnichannel customer engagement (WhatsApp, SMS, push, email).
5. **Factors.ai** (`cand_mkt_005`): B2B account identification and attribution platform for B2B SaaS marketing teams.

### 4.5 Workflow Automation (5 Candidates)
Core function: Low-code/no-code middleware, webhook orchestration, event routing, and cross-application data synchronization.
1. **Make** (`cand_wrk_001`): Seed product. Visual low-code workflow engine with granular data mapping, webhook routing, and error handlers.
2. **Zapier** (`cand_wrk_002`): No-code integration platform featuring a large directory of pre-built SaaS connectors.
3. **n8n** (`cand_wrk_003`): Fair-code node-based workflow automation platform offering self-hosted and cloud execution options.
4. **Pabbly Connect** (`cand_wrk_004`): Active replacement for Relay.app. India-founded workflow automation platform offering multi-step webhook routing and 2,000+ integration modules (vendor-claimed). Documented via webhook-based integration guide rather than dedicated public REST API.
5. **Workato** (`cand_wrk_005`): Enterprise iPaaS platform providing governed recipe lifecycle management and corporate integrations.

### 4.6 Analytics and Attribution (5 Candidates)
Core function: Product analytics, user cohort retention, funnel drop-off analysis, feature adoption, and revenue attribution.
1. **PostHog** (`cand_ana_001`): Seed product. All-in-one product analytics and experimentation platform with open-source roots.
2. **Mixpanel** (`cand_ana_002`): Event-based behavioral analytics platform focusing on conversion funnels and retention cohorts.
3. **Amplitude** (`cand_ana_003`): Digital analytics platform offering behavioral cohort analysis and session replay.
4. **Plausible Analytics** (`cand_ana_004`): Lightweight, privacy-focused web analytics platform with cookieless tracking.
5. **June.so** (`cand_ana_005`): B2B SaaS product analytics tool generating account-level activation and feature adoption metrics.

---

## 5. Seed Candidate Evaluation & Replacement Decisions

### 5.1 Re-evaluation of Six Seed Products
All six seed products from Phase 1.1 were re-evaluated against the mandatory eligibility criteria in Section 2.2:

| Seed Product | Seed Category | Eligibility Assessment | Category Fit | Decision | Rationale |
|---|---|---|---|---|---|
| **Zoho CRM** | CRM and Revenue Operations | ✅ Satisfies all criteria | Exact fit | **Retained** (`cand_crm_001`) | India-headquartered CRM with documented domestic INR billing, GST invoicing, and local data centers. |
| **Apollo.io** | Prospecting and Enrichment | ✅ Satisfies all criteria | Exact fit | **Retained** (`cand_pro_001`) | Core B2B lead search and contact enrichment dataset with transparent self-serve credits. |
| **Smartlead.ai** | Sales Engagement and Outbound | ✅ Satisfies all criteria | Exact fit | **Retained** (`cand_out_001`) | Multi-domain cold email deliverability platform widely used by growth teams. |
| **Customer.io** | Marketing Automation and ABM | ✅ Satisfies all criteria | Exact fit | **Retained** (`cand_mkt_001`) | Event-driven behavioral messaging platform for technical SaaS product teams. |
| **Make** | Workflow Automation | ✅ Satisfies all criteria | Exact fit | **Retained** (`cand_wrk_001`) | Visual low-code workflow platform with granular JSON manipulation and competitive pricing. |
| **PostHog** | Analytics and Attribution | ✅ Satisfies all criteria | Exact fit | **Retained** (`cand_ana_001`) | All-in-one product OS combining event analytics, session recording, and feature flags. |

### 5.2 Replacement of Ineligible Candidate: Relay.app → Pabbly Connect
- **Removal of Relay.app:** In the initial candidate draft, Relay.app was listed under Workflow Automation (`cand_wrk_004`). Public verification confirmed that **Relay.app officially shut down in September 2026** (announced July 16, 2026; service decommissioned September 14, 2026; team rejoined Google). It violates the mandatory active-product eligibility criterion and was removed immediately.
- **Shortlisted Alternatives Evaluated:**
  - *Activepieces:* Open-source no-code automation platform; active and viable, but smaller documented adoption among Indian agencies compared to Pabbly Connect.
  - *Integrately:* India-founded platform (CompanyHub IT Solutions); viable, but smaller integration ecosystem and less active user community than Pabbly Connect.
  - *Tray.io:* Enterprise iPaaS; excluded to maintain portfolio balance, as Workato already represents the enterprise tier.
  - *Pabbly Connect:* Selected. Actively maintained by Magnet Brains Software Technology Pvt. Ltd. (Bhopal, India), connects 2,000+ applications (vendor-claimed), offers transparent pricing with domestic INR billing and GST invoicing, and has a strong user community among Indian growth agencies and SMBs seeking a cost-effective alternative to Zapier's task-based pricing.
- **Selection Decision:** Pabbly Connect is formally adopted as `cand_wrk_004`. The cohort maintains exactly five unique products in Workflow Automation and exactly 30 products overall.

---

## 6. Comprehensive Hostname Reconciliation & Governance

In strict compliance with [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md), candidate eligibility does not confer automated extraction rights. Furthermore, subdomains and documentation portals do **not** automatically inherit permissions from their parent root domains.

Standard URL parsing across all three URL fields (Product URL, Pricing URL, API / Docs URL) across all 30 candidate products plus canonical documentation destinations, technology adoption signals, buyer-pain sources, and category directories reconciles across **78 unique hostnames** (governed under Source Register v1.4.3 and documented in [`docs/PHASE_2_SOURCE_ASSESSMENT.md`](./PHASE_2_SOURCE_ASSESSMENT.md)):
- **65 Category A Official Vendor hostnames** (62 `approved_manual_only`, 3 `unknown` [`www.brevo.com`, `developers.brevo.com`, `docs.factors.ai`]).
- **5 Category B Technology Adoption Signal hostnames** (5 `approved_manual_only`).
- **4 Category C Buyer-Pain & Tech Limitation hostnames** (2 `approved_manual_only`, 2 `permission_required` [`github.com`, `www.reddit.com`]).
- **4 Category D Category Research & Directory hostnames** (4 `prohibited` [`www.g2.com`, `www.capterra.com`, `www.trustradius.com`, `www.linkedin.com`]).

> [!IMPORTANT]
> **Source Assessment Policy for Candidate Hostnames:**  
> All candidate vendor hostnames for Batches 1–5 have been evaluated under [`docs/PHASE_2_SOURCE_ASSESSMENT.md`](./PHASE_2_SOURCE_ASSESSMENT.md) and registered in [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md). None of these hostnames are approved for automated extraction or scraping (`approved_automated: 0`). Research across all approved hostnames is conducted strictly via manual, browser-based inspection. Brevo hostnames remain `unknown` and gated.

### 6.1 Reconciled Hostname Inventory by Category (78 Hostnames)

| Category | Total Hostnames | `approved_automated` | `approved_manual_only` | `permission_required` | `prohibited` | `unknown` |
|---|---|---|---|---|---|---|
| **Category A: Official Vendor Info** | 65 | 0 | 62 | 0 | 0 | 3 (`www.brevo.com`, `developers.brevo.com`, `docs.factors.ai`) |
| **Category B: Technology Adoption Signals** | 5 | 0 | 5 | 0 | 0 | 0 |
| **Category C: Buyer-Pain & Tech Limitations** | 4 | 0 | 2 | 2 (`github.com`, `www.reddit.com`) | 0 | 0 |
| **Category D: Category Research & Directories** | 4 | 0 | 0 | 0 | 4 (`www.g2.com`, `www.capterra.com`, `www.trustradius.com`, `www.linkedin.com`) | 0 |
| **Total** | **78** | **0** | **69** | **2** | **4** | **3** |

*Summary Reconciliation:* Full hostname inventory, terms analysis, robots directives, and six-dimension matrices are established in [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md) (v1.4.3).

---

## 7. Preliminary Pricing & Integration Evidence Coverage

### 7.1 Pricing Transparency Distribution (30 Products)

| Pricing Transparency Status | Product Count | Candidate Products |
|---|---|---|
| **Publicly listed (self-serve / transparent)** | **24** | `Zoho CRM`, `HubSpot CRM`, `Freshsales`, `Pipedrive`, `Apollo.io`, `Clay`, `Lusha`, `Hunter.io`, `Smartlead.ai`, `Instantly`, `Lemlist`, `Saleshandy`, `Customer.io`, `ActiveCampaign`, `Brevo`, `Factors.ai`, `Make`, `Zapier`, `n8n`, `Pabbly Connect`, `PostHog`, `Mixpanel`, `Plausible Analytics`, `June.so` |
| **Custom / quote-based (sales-led only)** | **5** | `LeadSquared`, `ZoomInfo`, `Outreach`, `WebEngage`, `Workato` |
| **Hybrid (Starter free public, Advanced custom)** | **1** | `Amplitude` (Starter tier transparent; Plus/Growth tiers quote-based) |

*Key Takeaway:* **80% of the candidate universe (24/30) publishes self-serve pricing tables**, ensuring that initial budget comparisons can be grounded in mathematical facts rather than speculation.

### 7.2 Programmatic Interface & API Coverage
In accordance with review standards, public documentation is distinguished from open public data access, reconciling across all 30 candidate products (29 + 1 = 30):
- **Authenticated Account-Holder APIs (29 / 30 products):** Require active user credentials, API keys, or OAuth 2.0 tokens to access data within the customer's authenticated workspace (e.g. Zoho CRM OAuth v6, Freshsales API key header, HubSpot Private App tokens, PostHog project keys, and Clay Public API & CLI at `developers.clay.com` for workspace tables, routines, and audiences). None of these APIs grant rights for competitive intelligence or public market data extraction.
- **Webhook-Based Integration Architectures (1 / 30 products):** `Pabbly Connect` (`cand_wrk_004`) prioritizes webhook-based integration documentation (`docs.pabbly.com`) and HTTP POST triggers rather than a dedicated public REST API.
- **Public Data Extraction APIs (0 / 30 products):** Zero products offer unauthenticated, unrestricted public data querying. All automated extraction remains prohibited under the Source Register.

### 7.3 Integration Ecosystem Statements (Research Hypotheses)
- *Workflow Connector Breadth:* While marketplace directories (Make, Zapier, n8n, Pabbly Connect) display connectors for many candidate tools, the exact implementation mechanism (native pre-built integration vs. community module vs. generic webhook) is classified as a **research hypothesis** to be systematically verified during Phase 1.3 profiling.
- *CRM Interoperability:* Marketing claims that sales engagement tools connect bidirectionally with HubSpot, Salesforce, or Zoho represent **vendor claims** until proven by setup documentation or hands-on tests in subsequent batches.

---

## 8. India-Market Relevance & Evidence Breakdown

In accordance with [`docs/RESEARCH_DATA_DICTIONARY.md`](./RESEARCH_DATA_DICTIONARY.md), **no synthetic "India-Fit Score" is computed.** Instead, Indian B2B SaaS buyers require discrete operational clarity across six distinct dimensions:
1. Vendor legal entity and registration jurisdiction.
2. Contracting entity for Indian customers.
3. Native Indian Rupee (INR) billing availability.
4. GST-compliant tax invoicing carrying the buyer's GSTIN.
5. Technical support SLAs and operational coverage in Indian Standard Time (IST).
6. Local data residency or domestic hosting options.

### 8.1 Evidence-Backed India Categorisation (30 Products)

| India Market Category | Count | Products | Verified Evidence & Operational Caveats |
|---|---|---|---|
| **Confirmed Domestic Entity & Local Tax Terms** | **4** | `Zoho CRM`, `Freshsales`, `Pabbly Connect`, `Brevo` | Domestic Indian legal contracting entity (`Zoho Corporation Pvt. Ltd.`, `Freshworks Technologies Pvt. Ltd.`, `Magnet Brains Software Technology Pvt. Ltd.`, `Brevo CRM Solutions Ltd`); native INR billing; tax invoice carrying customer GSTIN; local IST support. |
| **Confirmed Indian Corporate Entity (Quote-Based Commercials)** | **2** | `LeadSquared`, `WebEngage` | Domestic Indian incorporated entities (`MarketXpander Services Pvt. Ltd.`, `Webklipper Technologies Pvt. Ltd.`); domestic contracting. Note: specific GST invoice delivery format and INR billing terms are negotiated on quote-based commercial contracts (`unknown` on public self-serve documentation). |
| **Dual-HQ / Indian GTM Focus (USD Listed Pricing)** | **1** | `Factors.ai` | Founded by Indian SaaS operators; dual Bengaluru/US offices; domestic Indian SaaS customer base. Listed pricing is in USD; domestic contracting and GST invoice availability on rupee contracts is `vendor-claimed / pending verification`. |
| **Merchant of Record (Paddle) Processing (USD Listed)** | **1** | `Saleshandy` | Founded in Ahmedabad, India, but self-serve subscriptions are billed in USD via Merchant of Record (Paddle.com Market Ltd, UK/USA). Taxes are collected by Paddle based on customer location; direct domestic entity contracting and native INR billing are unconfirmed on self-serve checkout (`vendor-claimed / unverified`). |
| **International SaaS with Observed Practitioner Signals** | **9** | `Apollo.io`, `Smartlead.ai`, `Instantly`, `Customer.io`, `Make`, `PostHog`, `Clay`, `n8n`, `June.so` | Frequently observed in Indian B2B tech job requirements, agency service stacks, and practitioner discussions. Cross-border SaaS contracting in USD/EUR; Indian GST input tax credit availability is `unknown`. |
| **Global Enterprise Benchmarks (Indian Terms Unverified)** | **13** | `HubSpot`, `Pipedrive`, `Lusha`, `Hunter.io`, `ZoomInfo`, `Lemlist`, `Outreach`, `ActiveCampaign`, `Zapier`, `Workato`, `Mixpanel`, `Amplitude`, `Plausible` | International SaaS vendors. Support for Indian GSTIN invoicing, domestic card recurring mandates, or local data residency is unverified on public marketing/pricing pages (`unknown`). |

---

## 9. Excluded Candidates & Evaluation Log

| Evaluated Product | Proposed Category | Final Decision | Reason for Exclusion |
|---|---|---|---|
| **Relay.app** | Workflow Automation | **Excluded (Decommissioned)** | **Platform shut down permanently in September 2026** (announced July 16, 2026; service terminated September 14, 2026; team rejoined Google). Violates the mandatory active-product eligibility criterion. Replaced by Pabbly Connect. |
| **Salesforce Sales Cloud** | CRM and Revenue Operations | Excluded | Enterprise baseline requiring heavy systems integration; less relevant to target 10–200 employee segment than HubSpot/Zoho/Freshworks. |
| **Clearbit (Breeze Intelligence)** | Prospecting and Enrichment | Excluded | Subsumed into HubSpot platform as Breeze Intelligence; no longer operating as an independent self-serve prospecting engine. |
| **Kaspr** | Prospecting and Enrichment | Excluded | Owned by Cognism; primarily a browser extension wrapper rather than an independent prospecting platform. Lusha and Apollo prioritized. |
| **Woodpecker.co** | Sales Engagement and Outbound | Excluded | Valid candidate, but Smartlead, Instantly, Lemlist, and Saleshandy represent higher current market velocity in the target agency cohort. |
| **Mailchimp** | Marketing Automation and ABM | Excluded | Primarily small-business newsletter and e-commerce marketing; lacks B2B event-driven and account-based capabilities of Customer.io/Brevo. |
| **MoEngage** | Marketing Automation and ABM | Excluded | Direct competitor to WebEngage. WebEngage selected as the primary Indian omnichannel representative to maintain category quota of 5. |
| **Tray.io** | Workflow Automation | Excluded | High-cost enterprise iPaaS; Workato selected as the single enterprise benchmark in Workflow Automation. |
| **Activepieces** | Workflow Automation | Excluded | Open-source alternative evaluated during Relay.app replacement; Pabbly Connect selected due to higher documented adoption in Indian growth agency ecosystem. |
| **Google Analytics 4 (GA4)** | Analytics and Attribution | Excluded | Universal commodity tracker; lacks product cohort retention, feature flagging, and user behavioral analysis required for GTM stack decisions. |
| **Heap Analytics** | Analytics and Attribution | Excluded | Acquired by Contentsquare; product positioning increasingly integrated into digital experience analytics rather than standalone SaaS product analytics. |

---

## 10. Research Limitations & Known Gaps

1. **Enterprise Pricing Opacity:** Five products (`LeadSquared`, `ZoomInfo`, `Outreach`, `WebEngage`, `Workato`) utilize quote-based enterprise pricing. Exact tier figures will remain `null` in the database until primary quotes or enterprise contracts are documented.
2. **Indian Tax Invoicing Verification on Cross-Border SaaS:** For US/EU vendors (`Clay`, `Instantly`, `Customer.io`, `HubSpot`), public pricing pages do not document whether invoices carry customer GSTINs for Indian Input Tax Credit (ITC) or are processed as overseas B2C export services. This requires empirical checkout verification in Phase 1.3 / Phase 2.
3. **Adoption Signal Evidentiary Weight:** Observations of tools in hiring posts or practitioner articles indicate team familiarity; they do **not** prove widespread internal stack adoption or commercial satisfaction.
4. **Source Governance & Manual Research Discipline:** Following Phase 2.0.1 source assessment under [`docs/PHASE_2_SOURCE_ASSESSMENT.md`](./PHASE_2_SOURCE_ASSESSMENT.md) (41 hostnames evaluated, 78 hostnames total registered in `docs/SOURCE_REGISTER.md`), all research remains 100% manual. Zero automated monitoring or web scraping will be deployed. Brevo remains gated.

---

## 11. Completed Research Batches & Validation Milestones

1. **Batch 1 Manual Profiling (Completed 13 November 2026, PR #9):**
   - 5 products profiled: `Freshsales` (`cand_crm_003`), `Clay` (`cand_pro_002`), `Instantly` (`cand_out_002`), `Pabbly Connect` (`cand_wrk_004`), `Mixpanel` (`cand_ana_002`).
   - Delivered 44 pricing plans, 19 integrations, 5 India suitability records, 25 evidence sources, and 150 verified fact claims in `data/research/batch-1/`. Documented in [`docs/PHASE_1_2_3_BATCH_1_MANUAL_PRODUCT_PROFILES.md`](./PHASE_1_2_3_BATCH_1_MANUAL_PRODUCT_PROFILES.md).

2. **Phase 1.3.1 Public Technology Adoption Signals Pilot (Completed 14 November 2026, PR #10):**
   - Delivered 8 verified signals across 7 organizations in `data/research/public-signals-pilot/`. Documented in [`docs/PHASE_1_3_1_PUBLIC_ADOPTION_SIGNAL_PILOT.md`](./PHASE_1_3_1_PUBLIC_ADOPTION_SIGNAL_PILOT.md).

3. **Batch 2 Manual Profiling (Completed 14 November 2026, PR #12):**
   - 5 products profiled: `Zoho CRM` (`cand_crm_001`), `Apollo.io` (`cand_pro_001`), `Smartlead.ai` (`cand_out_001`), `Customer.io` (`cand_mkt_001`), `Make` (`cand_wrk_001`).
   - Delivered 35 pricing plans, 23 integrations, 5 India suitability records, 44 evidence sources, and 125 verified fact claims in `data/research/batch-2/`. Documented in [`docs/PHASE_1_2_3_BATCH_2_MANUAL_PRODUCT_PROFILES.md`](./PHASE_1_2_3_BATCH_2_MANUAL_PRODUCT_PROFILES.md).

4. **Phase 1.3.2 Public Buyer-Pain Signals Pilot (Completed 14 November 2026, PR #11):**
   - Delivered 30 verified buyer-pain signals across 7 problem categories in `data/research/buyer-pain-pilot/`. Documented in [`docs/PHASE_1_3_2_PUBLIC_BUYER_PAIN_PILOT.md`](./PHASE_1_3_2_PUBLIC_BUYER_PAIN_PILOT.md).

5. **Batch 3 Manual Profiling (Completed 15 November 2026, PR #14 / PR #15):**
   - 3 products profiled: `HubSpot CRM` (`cand_crm_002`), `Pipedrive` (`cand_crm_005`), `ZoomInfo` (`cand_pro_005`). (LeadSquared, Lusha, and Hunter.io on administrative hold).
   - Delivered 17 pricing plans, 15 integrations, 3 India suitability records, 13 evidence sources, and 71 fact claims in `data/research/batch-3/`. Documented in [`docs/PHASE_2_BATCH_3_MANUAL_PRODUCT_PROFILES.md`](./PHASE_2_BATCH_3_MANUAL_PRODUCT_PROFILES.md).

6. **Batch 5 Manual Profiling (Completed 16 November 2026):**
   - 7 products profiled: `Zapier` (`cand_wrk_002`), `n8n` (`cand_wrk_003`), `Workato` (`cand_wrk_005`), `PostHog` (`cand_ana_001`), `Amplitude` (`cand_ana_003`), `Plausible Analytics` (`cand_ana_004`), `June.so` (`cand_ana_005`).
   - Delivered 34 pricing plans, 21 integrations, 7 India suitability records, 27 evidence sources, and 146 fact claims in `data/research/batch-5/`. Documented in [`docs/PHASE_2_BATCH_5_MANUAL_PRODUCT_PROFILES.md`](./PHASE_2_BATCH_5_MANUAL_PRODUCT_PROFILES.md).

---

## 12. Phase 2 Transition & Batch Execution Plan

With 20 of 30 product profiles complete (66.7%), the repository advances through Phase 2 (Data Foundation):
- **Phase 2.0.1 Source Assessment & Plan:** All candidate hostnames are assessed in [`docs/PHASE_2_SOURCE_ASSESSMENT.md`](./PHASE_2_SOURCE_ASSESSMENT.md) and registered in [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md).
- **Execution Plan:** Governed by [`docs/PHASE_2_COHORT_STATUS_AND_BATCH_PLAN.md`](./PHASE_2_COHORT_STATUS_AND_BATCH_PLAN.md):
  - **Batch 3 (3 products profiled, 3 held):** CRM & Prospecting (`HubSpot CRM`, `Pipedrive`, `ZoomInfo` profiled; `LeadSquared`, `Lusha`, `Hunter.io` on administrative hold).
  - **Batch 4 (2 conditional, 4 held):** Outbound & Marketing Automation (`Lemlist`, `ActiveCampaign` conditional pending Steering Committee review; `Saleshandy`, `Outreach`, `WebEngage`, `Factors.ai` on administrative hold).
  - **Batch 5 (7 products profiled):** Workflow Automation & Analytics (`Zapier`, `n8n`, `Workato`, `PostHog`, `Amplitude`, `Plausible Analytics`, `June.so` profiled).
  - **Gated (1 product):** `Brevo` (`cand_mkt_003`) remains gated due to Terms of Use Section 5.4 (intelligent agent ban) and Section 8.2 (scraping/recording ban).

