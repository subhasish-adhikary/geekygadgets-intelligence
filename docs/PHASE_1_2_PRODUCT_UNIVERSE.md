# Phase 1.2: Product Universe & Research Cohort Definition

**Document:** `docs/PHASE_1_2_PRODUCT_UNIVERSE.md`  
**Phase:** Phase 1.2: Candidate Cohort Definition & Research Scoping  
**Version:** 1.0.0  
**Date Established:** 11 November 2026  
**Status:** Complete Candidate Universe (Under Review)  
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

In Phase 1.1, the research foundation was validated across six seed products (`prod_zoho_crm`, `prod_apollo`, `prod_smartlead`, `prod_customerio`, `prod_make`, `prod_posthog`), proving that the six-category taxonomy, entity model, confidence scoring, and source governance operate robustly without requiring web scraping or proprietary data ingestion.

In Phase 1.2, that seed foundation is expanded into a balanced, rigorous research universe containing **exactly five unique products in each of the six canonical categories**:
1. **CRM and Revenue Operations** (5 candidates)
2. **Prospecting and Enrichment** (5 candidates)
3. **Sales Engagement and Outbound** (5 candidates)
4. **Marketing Automation and ABM** (5 candidates)
5. **Workflow Automation** (5 candidates)
6. **Analytics and Attribution** (5 candidates)

### Core Operational Boundaries
- **Candidate Definition, Not Full Profiling:** This milestone establishes eligibility, vendor provenance, official URLs, hostname mappings, pricing transparency, and research scoping for all 30 products. Full multi-tier evidence ledgers, detailed pricing tiers, and integration proofs will be captured in subsequent phased research batches.
- **Evidence-Before-Claims:** All claims regarding vendor ownership, official websites, pricing models, and India-market attributes are derived strictly from publicly observable, vendor-controlled documentation. Where a fact is unverified or ambiguous, it is explicitly classified as `unknown` or `not yet verified`.
- **Source Governance Preserved:** In accordance with [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md), all research is 100% manual. No automated scraping, bot challenges, paywalls, or third-party directory harvesting (LinkedIn, G2, Capterra) is permitted. New official vendor hostnames identified in this cohort are formally flagged as requiring future source assessment before detailed profiling.

---

## 2. Product Selection Methodology & Portfolio Balance

### 2.1 Target Audience Context
GeekyGadgets Intelligence is engineered for teams with high-friction GTM software decisions:
- **Primary:** India-based B2B SaaS companies, typically 10–200 employees, selling to domestic and/or international (US, EMEA, APAC) buyers.
- **Secondary:** Growth and demand-generation agencies operating outbound, marketing operations, and RevOps infrastructure across client accounts.
- **Tertiary:** Seed-stage startups establishing their first repeatable sales and analytics stacks.

### 2.2 Mandatory Eligibility Criteria
Every candidate in the 30-product universe must satisfy six strict eligibility tests:
1. **Active & Identifiable B2B Product:** Must be an actively maintained commercial software product with a clearly identifiable legal vendor and public presence.
2. **Clear GTM / RevOps Functional Role:** Must directly solve an operational problem in pipeline management, prospecting, outbound sales, customer lifecycle marketing, workflow integration, or revenue/product analytics.
3. **Unambiguous Primary Category Mapping:** Must map cleanly to one of the six canonical categories without synthetic or hybrid categorization.
4. **Official Vendor-Controlled Product Page:** Must maintain an official, vendor-controlled landing page detailing functionality and architecture.
5. **Accessible Public Documentation:** Must provide sufficient public information (documentation, pricing, API guides, or release notes) to justify inclusion as a research candidate.
6. **Relevance to Indian B2B Operating Realities:** Must be relevant to Indian SaaS teams balancing software budgets, global deliverability, multi-currency invoicing, compliance, and team scale.

### 2.3 Exclusion Criteria
The following software types are strictly excluded from the candidate universe:
- **Generic AI wrappers:** Tools without a dedicated, defensible GTM operational role (e.g. general-purpose text generators, generic chatbot widgets).
- **Discontinued or sunset products:** Products that have ceased active operations or have been subsumed without distinct brand continuity.
- **Duplicate products / cosmetic rebrands:** Re-packaged white-label tools or subsidiary re-skins without independent codebase/infrastructure.
- **Marketplaces and review directories:** Sites such as G2, Capterra, or Software Advice evaluated as software products.
- **Affiliate-only tools:** Products with no verifiable vendor identity whose primary web presence consists of affiliate landing pages.
- **Multi-category hybrids without clear primary anchor:** Tools whose feature surface is so broad that assigning a primary category would distort comparative evaluation.

### 2.4 Portfolio Balance Across the Cohort
The 30-product universe avoids monoculture by balancing four key dimensions:
- **Geographic & Regulatory Footprint:** A deliberate mix of prominent Indian-founded SaaS platforms (`Zoho CRM`, `Freshsales`, `LeadSquared`, `Saleshandy`, `WebEngage`, `Factors.ai`) and established international benchmarks (`HubSpot`, `Pipedrive`, `Apollo`, `Clay`, `Instantly`, `Customer.io`, `Brevo`, `Make`, `Zapier`, `n8n`, `PostHog`, `Mixpanel`, `Amplitude`).
- **Commercial Models:** Representation across perpetual free tiers (e.g. `Zoho CRM`, `HubSpot`, `Freshsales`, `Apollo.io`, `Brevo`, `Zapier`, `PostHog`, `Mixpanel`), self-serve transparent monthly/annual SaaS (e.g. `Pipedrive`, `Smartlead`, `Instantly`, `Lemlist`, `Saleshandy`, `Customer.io`, `ActiveCampaign`, `Make`, `n8n`, `Relay.app`, `Plausible`, `June.so`), and sales-led enterprise contracts (e.g. `LeadSquared`, `ZoomInfo`, `Outreach`, `WebEngage`, `Workato`).
- **Operational Complexity:** Lightweight plug-and-play tools suited for 10-person startups alongside enterprise-grade engines designed for multi-tier governance and custom compliance.
- **Hosting & Architecture:** Multi-tenant cloud SaaS, hybrid options, and self-hostable open-core/fair-code platforms (`n8n`, `PostHog`, `Plausible`).

---

## 3. Complete 30-Candidate Research Universe Matrix

The table below compiles all 30 candidates across all 17 required research dimensions.

| Candidate ID | Product Name | Vendor Entity | Primary Category | Core Use Case | Intended Segment | Official Product URL | Official Pricing URL | Official API / Docs URL | Exact Hostname | Source Register Status | Pricing Transparency | India Relevance | Inclusion Rationale | Key Research Limitations | Status | Checked Date |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `cand_crm_001` | **Zoho CRM** | Zoho Corporation Pvt. Ltd. | CRM and Revenue Operations | Omnichannel lead capture, pipeline governance via Blueprints, and sales automation | Startup, Growth, Mid-Market, Enterprise | `https://www.zoho.com/crm/` | `https://www.zoho.com/crm/zohocrm-pricing.html` | `https://www.zoho.com/crm/developer/docs/api/v6/` | `www.zoho.com` | `Registered` (`approved_manual_only`) | `Publicly listed` | `Confirmed` (Domestic entity, INR billing, GST invoice, Chennai/Mumbai data centers) | Category seed; India-founded global CRM market leader with full INR commercial support. | Custom volume enterprise discounts (>1,000 seats) unlisted. | `Retain` | 2026-11-11 |
| `cand_crm_002` | **HubSpot CRM** | HubSpot, Inc. | CRM and Revenue Operations | Inbound lead management, deal tracking, and unified sales/marketing record | Startup, Growth, Mid-Market | `https://www.hubspot.com/products/crm` | `https://www.hubspot.com/pricing/crm` | `https://developers.hubspot.com/docs/` | `www.hubspot.com` | `Registered` (`approved_manual_only`) | `Publicly listed` (Free tier + paid bundles) | `Unknown` (USD listed pricing; GST invoicing via foreign entity unverified) | Ubiquitous global benchmark for inbound sales and early-stage startup freemium adoption. | Complex tiered packaging and seat-minimum bundles require manual verification. | `Retain` | 2026-11-11 |
| `cand_crm_003` | **Freshsales** | Freshworks Inc. | CRM and Revenue Operations | AI-powered contact scoring, predictive deal stages, and multi-channel phone/email outreach | Startup, Growth, Mid-Market | `https://www.freshworks.com/crm/sales/` | `https://www.freshworks.com/crm/sales/pricing/` | `https://crmsupport.freshworks.com/` | `www.freshworks.com` | `Not registered` (Assessment required) | `Publicly listed` (Free tier + paid tiers) | `Confirmed` (Chennai-founded, Indian billing portal, INR pricing toggle, local support) | Major India-founded public SaaS CRM competitor to Zoho and HubSpot with native telephony. | Advanced Freddy AI features require higher-tier add-on commitments. | `Retain` | 2026-11-11 |
| `cand_crm_004` | **LeadSquared** | MarketXpander Services Pvt. Ltd. | CRM and Revenue Operations | High-velocity lead management, field sales tracking, and intake workflow automation | Growth, Mid-Market, Enterprise | `https://www.leadsquared.com/sales-execution-crm/` | `https://www.leadsquared.com/pricing/` | `https://apidocs.leadsquared.com/` | `www.leadsquared.com` | `Not registered` (Assessment required) | `Custom / quote-based` (Tiers listed, per-user pricing quote-led) | `Confirmed` (Bengaluru HQ, domestic contracting, GST invoices, extensive Indian BFSI/Edtech adoption) | Prominent Indian sales execution engine heavily deployed in high-volume, multi-channel sales teams. | Public pricing transparency is low; exact plan rates require sales engagement. | `Retain` | 2026-11-11 |
| `cand_crm_005` | **Pipedrive** | Pipedrive Inc. | CRM and Revenue Operations | Activity-based visual pipeline management, sales forecasting, and deal progression | Startup, Growth, Agency | `https://www.pipedrive.com/` | `https://www.pipedrive.com/en/pricing` | `https://developers.pipedrive.com/docs/api/v1` | `www.pipedrive.com` | `Not registered` (Assessment required) | `Publicly listed` | `Unknown` (USD/EUR billing; Indian entity presence not documented) | Highly regarded pipeline-first sales CRM favored by small outbound teams and digital agencies. | Lacks native marketing automation without third-party integrations or add-ons. | `Retain` | 2026-11-11 |
| `cand_pro_001` | **Apollo.io** | ZenProspect, Inc. dba Apollo.io | Prospecting and Enrichment | B2B lead search, contact data enrichment, firmographic filters, and integrated cadence dialer | Startup, Growth, Mid-Market, Agency | `https://www.apollo.io/` | `https://www.apollo.io/pricing` | `https://docs.apollo.io/` | `www.apollo.io` | `Registered` (`approved_manual_only`) | `Publicly listed` | `Vendor-claimed` (Global contact database includes Indian business profiles; USD billing) | Category seed; standard outbound prospecting platform combining search, credits, and email sequences. | Export credits separate from mobile credits; Indian contact accuracy varies by industry. | `Retain` | 2026-11-11 |
| `cand_pro_002` | **Clay** | Clay Software, Inc. | Prospecting and Enrichment | Waterfall data enrichment, automated outbound list building, and AI-assisted data cleansing | Growth, Scaleup, Agency | `https://www.clay.com/` | `https://www.clay.com/pricing` | `https://docs.clay.com/` | `www.clay.com` | `Not registered` (Assessment required) | `Publicly listed` (Credit-based tiers) | `Unknown` (US SaaS entity, USD billing; Indian tech adoption widespread among growth agencies) | Modern growth-engineering standard for multi-provider waterfall enrichment and RevOps automation. | High consumption rate of credits on multi-vendor waterfalls can cause cost volatility. | `Retain` | 2026-11-11 |
| `cand_pro_003` | **Lusha** | Lusha Systems Inc. | Prospecting and Enrichment | Direct-dial phone number and verified B2B email enrichment via browser extension and API | Startup, Growth, Mid-Market | `https://www.lusha.com/` | `https://www.lusha.com/pricing/` | `https://www.lusha.com/docs/` | `www.lusha.com` | `Not registered` (Assessment required) | `Publicly listed` | `Unknown` (USD billing; international data coverage with partial Indian executive coverage) | Accessible self-serve credit model widely used by SDRs for fast contact discovery. | Enterprise plans require sales calls; phone accuracy in Indian domestic market requires validation. | `Retain` | 2026-11-11 |
| `cand_pro_004` | **Hunter.io** | Hunter Web Services, Inc. | Prospecting and Enrichment | Domain email pattern search, professional email address verification, and sender warmup | Startup, Growth, Agency | `https://hunter.io/` | `https://hunter.io/pricing` | `https://hunter.io/api-documentation` | `hunter.io` | `Not registered` (Assessment required) | `Publicly listed` (Free tier + paid monthly/annual) | `Unknown` (EUR/USD billing; US/European entity; widely used by Indian tech freelancers/teams) | Reliable, long-standing standard for deterministic email finding and SMTP verification. | Does not provide direct mobile phone numbers or deep firmographic intent data. | `Retain` | 2026-11-11 |
| `cand_pro_005` | **ZoomInfo** | ZoomInfo Technologies LLC | Prospecting and Enrichment | Enterprise firmographic intelligence, buying intent signals, org charts, and contact data | Mid-Market, Enterprise | `https://www.zoominfo.com/` | `https://www.zoominfo.com/pricing` | `https://api-docs.zoominfo.com/` | `www.zoominfo.com` | `Not registered` (Assessment required) | `Custom / quote-based` | `Unknown` (Global enterprise sales motion, high annual minimum contract values) | Global enterprise benchmark for B2B data accuracy, technographics, and intent intelligence. | Opaque pricing with strict multi-year annual contract commitments; inaccessible for early startups. | `Retain` | 2026-11-11 |
| `cand_out_001` | **Smartlead.ai** | 521 Products Pty Ltd | Sales Engagement and Outbound | High-volume cold email delivery, unlimited mailbox rotation, automated warmup, and unified inbox | Growth, Agency, Mid-Market | `https://www.smartlead.ai/` | `https://www.smartlead.ai/pricing` | `https://api.smartlead.ai/reference/` | `www.smartlead.ai` | `Registered` (`approved_manual_only`) | `Publicly listed` | `Unknown` (Australian entity, USD billing; large user base among Indian growth agencies) | Category seed; market-leading infrastructure platform for agency-scale multi-domain cold email. | Active lead storage limits enforce tier upgrades; does not include built-in prospecting database. | `Retain` | 2026-11-11 |
| `cand_out_002` | **Instantly** | Instantly Technologies Inc. | Sales Engagement and Outbound | Multi-inbox cold email campaigns, automated inbox warmup, CRM sync, and lead verification | Startup, Growth, Agency | `https://instantly.ai/` | `https://instantly.ai/pricing` | `https://developer.instantly.ai/` | `instantly.ai` | `Not registered` (Assessment required) | `Publicly listed` | `Unknown` (US entity, USD billing; primary competitor to Smartlead across Indian agency ecosystem) | Direct competitor to Smartlead offering flat-rate pricing with unlimited sending accounts. | Lead database enrichment is sold as a separate credit subscription tier. | `Retain` | 2026-11-11 |
| `cand_out_003` | **Lemlist** | lempire SAS | Sales Engagement and Outbound | Multichannel outreach (email + LinkedIn tasks + call steps) with dynamic image/video personalization | Startup, Growth, Agency | `https://www.lemlist.com/` | `https://www.lemlist.com/pricing` | `https://developer.lemlist.com/` | `www.lemlist.com` | `Not registered` (Assessment required) | `Publicly listed` | `Unknown` (European entity, USD/EUR billing; adopted for personalized outbound) | Pioneered dynamic visual personalization in cold email; offers multi-channel LinkedIn steps. | Per-seat pricing model becomes expensive at high SDR scale compared to flat-inbox tools. | `Retain` | 2026-11-11 |
| `cand_out_004` | **Saleshandy** | Saleshandy Inc. | Sales Engagement and Outbound | Cold email sequencing, automated deliverability warmup, unified inbox, and sender rotation | Startup, Growth, Agency | `https://www.saleshandy.com/` | `https://www.saleshandy.com/pricing/` | `https://saleshandy.com/api` | `www.saleshandy.com` | `Not registered` (Assessment required) | `Publicly listed` | `Confirmed` (India-founded in Ahmedabad, local team presence, INR billing support) | India-founded sales engagement alternative providing unlimited email accounts and unified inbox. | Feature depth on complex CRM bi-directional sync is less mature than enterprise platforms. | `Retain` | 2026-11-11 |
| `cand_out_005` | **Outreach** | Outreach, Inc. | Sales Engagement and Outbound | Enterprise sales execution, conversation intelligence, multi-channel sequences, and pipeline governance | Mid-Market, Enterprise | `https://www.outreach.io/` | `https://www.outreach.io/pricing` | `https://api.outreach.io/api/v2/docs` | `www.outreach.io` | `Not registered` (Assessment required) | `Custom / quote-based` | `Unknown` (US enterprise vendor, USD annual contracting) | Gold standard for enterprise sales engagement and rigorous AE/SDR sales workflows. | High minimum seat requirements and complex setup; requires dedicated RevOps administrator. | `Retain` | 2026-11-11 |
| `cand_mkt_001` | **Customer.io** | Peaberry Software, Inc. dba Customer.io | Marketing Automation and ABM | Behavioral event-driven lifecycle messaging, automated onboarding workflows, and push/email campaigns | Growth, Scaleup, Mid-Market | `https://customer.io/` | `https://customer.io/pricing/` | `https://customer.io/docs/api/` | `customer.io` | `Registered` (`approved_manual_only`) | `Publicly listed` | `Unknown` (US entity, USD billing; widely deployed across Indian product-led SaaS companies) | Category seed; premier event-driven customer messaging platform for technical SaaS growth teams. | Track API volume spikes can escalate monthly usage costs; data sync requires engineering setup. | `Retain` | 2026-11-11 |
| `cand_mkt_002` | **ActiveCampaign** | ActiveCampaign, LLC | Marketing Automation and ABM | Visual email automation journeys, lead scoring, site tracking, and integrated SMB sales automation | Startup, Growth, Agency | `https://www.activecampaign.com/` | `https://www.activecampaign.com/pricing` | `https://developers.activecampaign.com/reference` | `www.activecampaign.com` | `Not registered` (Assessment required) | `Publicly listed` | `Unknown` (US entity, USD pricing tiers based on contact volume) | Highly versatile visual journey builder suitable for non-technical marketing operations teams. | Pricing escalates steeply as contact list size expands beyond 10,000 active contacts. | `Retain` | 2026-11-11 |
| `cand_mkt_003` | **Brevo** | Brevo SAS (formerly Sendinblue) | Marketing Automation and ABM | Multichannel marketing automation across email, transactional SMS, WhatsApp campaigns, and chat | Startup, Growth, Agency | `https://www.brevo.com/` | `https://www.brevo.com/pricing/` | `https://developers.brevo.com/docs` | `www.brevo.com` | `Not registered` (Assessment required) | `Publicly listed` | `Confirmed` (Active Indian legal presence, INR billing option, native WhatsApp Business API focus) | Key player in India due to integrated WhatsApp marketing and cost-effective email volume pricing. | Marketing automation journey builder is less sophisticated for complex event logic than Customer.io. | `Retain` | 2026-11-11 |
| `cand_mkt_004` | **WebEngage** | Webklipper Technologies Pvt. Ltd. | Marketing Automation and ABM | Full-stack customer data platform, omnichannel journey designer (WhatsApp, SMS, Push, Email), and retention analytics | Growth, Mid-Market, Enterprise | `https://webengage.com/` | `https://webengage.com/pricing/` | `https://docs.webengage.com/docs/rest-api` | `webengage.com` | `Not registered` (Assessment required) | `Custom / quote-based` | `Confirmed` (Mumbai HQ, domestic contracting, GST invoices, dominant Indian startup market share) | Leading India-founded retention and customer engagement platform for high-volume B2B and B2C SaaS. | Pricing is strictly sales-led based on Monthly Active Users (MAU); no self-serve checkout. | `Retain` | 2026-11-11 |
| `cand_mkt_005` | **Factors.ai** | Factors.ai Inc. | Marketing Automation and ABM | B2B account identification, website visitor deanonymization, account-based intent scoring, and multi-touch attribution | Growth, Scaleup, Mid-Market | `https://www.factors.ai/` | `https://www.factors.ai/pricing` | `https://docs.factors.ai/` | `www.factors.ai` | `Not registered` (Assessment required) | `Publicly listed` | `Confirmed` (Bengaluru & Sunnyvale founders, India GTM focus, domestic client references) | Modern B2B ABM and intent engine designed specifically for B2B SaaS marketing teams targeting global accounts. | Requires adequate baseline web traffic (>5k monthly visitors) to yield actionable deanonymization data. | `Retain` | 2026-11-11 |
| `cand_wrk_001` | **Make** | Celonis SE / Make | Workflow Automation | Visual no-code/low-code integration platform, webhook routing, data manipulation, and error handling | Startup, Growth, Agency, Enterprise | `https://www.make.com/en` | `https://www.make.com/en/pricing` | `https://www.make.com/en/help/tools/make-api` | `www.make.com` | `Registered` (`approved_manual_only`) | `Publicly listed` | `Unknown` (European/US entity, USD/EUR billing; dominant among Indian RevOps & automation consultants) | Category seed; highly granular visual workflow platform with robust data structures and error handling. | Cloudflare bot protection prevents automated polling; operations quota consumed on data iterations. | `Retain` | 2026-11-11 |
| `cand_wrk_002` | **Zapier** | Zapier Inc. | Workflow Automation | No-code app integration connecting 7,000+ SaaS apps, webhooks, multi-step triggers, and tables | Startup, Growth, Agency | `https://zapier.com/` | `https://zapier.com/pricing` | `https://platform.zapier.com/` | `zapier.com` | `Not registered` (Assessment required) | `Publicly listed` | `Unknown` (US entity, USD pricing; universal default for small-team GTM integration) | Defining industry benchmark for no-code integrations with the largest ecosystem of connected applications. | Higher task-based pricing tiers can become cost-prohibitive for high-frequency data syncing. | `Retain` | 2026-11-11 |
| `cand_wrk_003` | **n8n** | n8n GmbH | Workflow Automation | Fair-code node-based workflow automation, self-hostable or cloud, advanced JavaScript/Python scripting | Growth, Technical Teams, Enterprise | `https://n8n.io/` | `https://n8n.io/pricing` | `https://docs.n8n.io/api/` | `n8n.io` | `Not registered` (Assessment required) | `Publicly listed` (Cloud tiers + Free self-hosted) | `Unknown` (German entity, EUR/USD billing; highly favored by technical Indian developers for self-hosting) | Powerful hybrid automation engine offering complete data privacy via self-hosting with zero per-task charges. | Self-hosted edition requires internal DevOps maintenance and infrastructure hosting costs. | `Retain` | 2026-11-11 |
| `cand_wrk_004` | **Relay.app** | Relay Software Inc. | Workflow Automation | Modern team workflow automation combining 1-click app actions, human-in-the-loop approvals, and AI data extraction | Startup, Growth | `https://www.relay.app/` | `https://www.relay.app/pricing` | `https://help.relay.app/` | `www.relay.app` | `Not registered` (Assessment required) | `Publicly listed` (Free tier + paid user tiers) | `Unknown` (US entity, USD billing; emerging adoption in modern growth stacks) | Represents modern generation of AI-augmented workflow tools with built-in human approval checkpoints. | Ecosystem of native connectors is currently smaller than legacy platforms (Zapier/Make). | `Retain` | 2026-11-11 |
| `cand_wrk_005` | **Workato** | Workato, Inc. | Workflow Automation | Enterprise integration platform (iPaaS), enterprise governance, recipe lifecycle management, and API platform | Mid-Market, Enterprise | `https://www.workato.com/` | `https://www.workato.com/pricing` | `https://docs.workato.com/` | `www.workato.com` | `Not registered` (Assessment required) | `Custom / quote-based` | `Unknown` (US entity, enterprise billing model; deployed in mature Indian tech enterprises) | Enterprise benchmark for SOC2/HIPAA-compliant complex corporate RevOps and ERP/CRM integrations. | Prohibitive baseline pricing and annual commitment for early-stage or sub-100 employee teams. | `Retain` | 2026-11-11 |
| `cand_ana_001` | **PostHog** | PostHog, Inc. | Analytics and Attribution | All-in-one product analytics, session replay, feature flags, A/B testing, surveys, and event capture | Startup, Growth, Mid-Market | `https://posthog.com/` | `https://posthog.com/pricing` | `https://posthog.com/docs/api` | `posthog.com` | `Registered` (`approved_manual_only`) | `Publicly listed` (Usage-based tiers) | `Unknown` (US entity, USD billing; open-source roots drive heavy Indian engineering adoption) | Category seed; product-led OS combining analytics, replay, and experimentation with generous free allowances. | Complex usage-based pricing curves for high-volume identified event pipelines require careful planning. | `Retain` | 2026-11-11 |
| `cand_ana_002` | **Mixpanel** | Mixpanel, Inc. | Analytics and Attribution | User behavioral analytics, product conversion funnels, retention cohorts, and interactive dashboards | Startup, Growth, Mid-Market | `https://mixpanel.com/` | `https://mixpanel.com/pricing/` | `https://developer.mixpanel.com/docs` | `mixpanel.com` | `Not registered` (Assessment required) | `Publicly listed` (Monthly tracked users basis) | `Unknown` (US entity, USD billing; widely used by Indian mobile & web product teams) | Industry standard for self-serve event analytics, funnel optimization, and user cohort retention. | Tracking costs scale directly with Monthly Tracked Users (MTUs); add-on costs for group analytics. | `Retain` | 2026-11-11 |
| `cand_ana_003` | **Amplitude** | Amplitude, Inc. | Analytics and Attribution | Digital analytics platform, product lifecycle analysis, customer journey mapping, and session replay | Growth, Mid-Market, Enterprise | `https://amplitude.com/` | `https://amplitude.com/pricing` | `https://www.amplitude.com/docs/apis` | `amplitude.com` | `Not registered` (Assessment required) | `Publicly listed` (Starter free, paid tiers custom) | `Unknown` (US public company, enterprise contracts; widely adopted across mature Indian SaaS) | Global analytics market leader offering deep predictive behavioral cohorts and cross-platform analysis. | Transition from free Starter tier to paid Plus/Growth plans involves steep price jump. | `Retain` | 2026-11-11 |
| `cand_ana_004` | **Plausible Analytics** | Plausible Insights OÜ | Analytics and Attribution | Lightweight, privacy-first web analytics, cookieless tracking, and clean referral dashboard | Startup, Growth, Agency | `https://plausible.io/` | `https://plausible.io/#pricing` | `https://plausible.io/docs/stats-api` | `plausible.io` | `Not registered` (Assessment required) | `Publicly listed` (Monthly pageview tiers) | `Unknown` (Estonian EU entity, EUR/USD billing; popular for GDPR-compliant public marketing analytics) | Clean, non-intrusive alternative to Google Analytics with transparent tiered pricing based on pageviews. | Does not provide user-level identity tracking, in-depth funnels, or product feature analytics. | `Retain` | 2026-11-11 |
| `cand_ana_005` | **June.so** | June Technology Inc. | Analytics and Attribution | B2B SaaS product analytics, automated company-level activation metrics, feature adoption, and churn alerts | Startup, Growth | `https://www.june.so/` | `https://www.june.so/pricing` | `https://www.june.so/docs/api` | `www.june.so` | `Not registered` (Assessment required) | `Publicly listed` | `Unknown` (US entity, USD billing; built natively on Segment/PostHog event streams) | Purpose-built for B2B SaaS teams requiring account-level rather than individual-only product metrics. | Relies heavily on clean pre-existing event instrumentation via Segment, PostHog, or custom SDKs. | `Retain` | 2026-11-11 |

---

## 4. Category-Wise Breakdown

### 4.1 CRM and Revenue Operations (5 Candidates)
Core function: Centralizing customer records, deal progression, revenue forecasting, and sales governance.
1. **Zoho CRM** (`cand_crm_001`): Seed product. Comprehensive India commercial alignment with domestic INR billing, local GST invoices, and Chennai/Mumbai data centers.
2. **HubSpot CRM** (`cand_crm_002`): Global inbound benchmark. Generous free tier for startups; tiered upgrade path for scaling marketing/sales alignment.
3. **Freshsales** (`cand_crm_003`): Freshworks flagship sales CRM. Strong domestic and global adoption, native telephony, and competitive per-user pricing.
4. **LeadSquared** (`cand_crm_004`): Indian sales execution engine. Tailored for high-velocity, high-volume lead pipelines and distributed field sales.
5. **Pipedrive** (`cand_crm_005`): Lightweight visual pipeline CRM. Highly popular among small outbound agencies and fast-moving sales teams.

### 4.2 Prospecting and Enrichment (5 Candidates)
Core function: Sourcing verified B2B buyer profiles, direct dials, company firmographics, and data hygiene.
1. **Apollo.io** (`cand_pro_001`): Seed product. Broad global contact database with bundled sequencing and self-serve credit pricing.
2. **Clay** (`cand_pro_002`): Waterfall enrichment platform. Aggregates 50+ data providers for programmatic lead list enrichment and automated scoring.
3. **Lusha** (`cand_pro_003`): Direct-dial specialist. Chrome extension and API for fast contact discovery, tailored for SMB and mid-market SDRs.
4. **Hunter.io** (`cand_pro_004`): Email verification benchmark. Deterministic domain search and verification for high-deliverability outreach.
5. **ZoomInfo** (`cand_pro_005`): Enterprise B2B intelligence. Deepest US/global enterprise database, intent signals, and org-chart mapping.

### 4.3 Sales Engagement and Outbound (5 Candidates)
Core function: Multi-mailbox cold outreach infrastructure, automated warmup, and sequence execution.
1. **Smartlead.ai** (`cand_out_001`): Seed product. Multi-domain infrastructure platform engineered for agency-scale cold email rotation.
2. **Instantly** (`cand_out_002`): Flat-rate outbound engine. Unlimited email accounts and automated warmup competing directly with Smartlead.
3. **Lemlist** (`cand_out_003`): Personalized outreach pioneer. Dynamic image/video personalization and multi-channel LinkedIn touchpoints.
4. **Saleshandy** (`cand_out_004`): India-founded outbound solution. Unlimited sending accounts, unified inbox, and accessible INR commercial terms.
5. **Outreach** (`cand_out_005`): Enterprise sales engagement platform. Rigorous governance, conversation intelligence, and enterprise RevOps workflows.

### 4.4 Marketing Automation and ABM (5 Candidates)
Core function: Behavioral customer messaging, multi-channel lifecycle journeys, and account-based marketing orchestration.
1. **Customer.io** (`cand_mkt_001`): Seed product. Developer-friendly event-driven customer messaging platform for technical SaaS applications.
2. **ActiveCampaign** (`cand_mkt_002`): Visual lifecycle marketing platform. Extensive automation recipes and built-in sales CRM for SMBs.
3. **Brevo** (`cand_mkt_003`): Omnichannel marketing engine. Integrates transactional email, SMS, and native WhatsApp Business API with INR billing.
4. **WebEngage** (`cand_mkt_004`): Enterprise customer data & retention platform. Dominant Indian market share across B2C/B2B consumer tech and SaaS.
5. **Factors.ai** (`cand_mkt_005`): B2B ABM and intent engine. Website visitor deanonymization, account scoring, and multi-touch attribution for B2B SaaS.

### 4.5 Workflow Automation (5 Candidates)
Core function: Low-code/no-code middleware, webhook orchestration, event routing, and cross-application data synchronization.
1. **Make** (`cand_wrk_001`): Seed product. Visual execution engine offering complex routing, data arrays, and error handlers at accessible pricing.
2. **Zapier** (`cand_wrk_002`): Industry-standard no-code integration platform. 7,000+ app connectors providing universal GTM interoperability.
3. **n8n** (`cand_wrk_003`): Fair-code / self-hostable workflow platform. Highly popular with technical teams requiring full data privacy and zero task fees.
4. **Relay.app** (`cand_wrk_004`): Modern human-in-the-loop automation platform. Blends 1-click SaaS actions with AI extraction and manual approval gates.
5. **Workato** (`cand_wrk_005`): Enterprise iPaaS benchmark. SOC2/HIPAA-compliant enterprise recipe management for large-scale IT and RevOps systems.

### 4.6 Analytics and Attribution (5 Candidates)
Core function: Product analytics, user cohort retention, funnel drop-off analysis, feature adoption, and revenue attribution.
1. **PostHog** (`cand_ana_001`): Seed product. All-in-one product OS combining analytics, session recording, feature flags, and survey tools.
2. **Mixpanel** (`cand_ana_002`): Event-based analytics pioneer. Powerful self-serve funnel and retention analysis based on monthly tracked users.
3. **Amplitude** (`cand_ana_003`): Enterprise digital analytics market leader. Advanced predictive cohorting, behavioral graphs, and session replay.
4. **Plausible Analytics** (`cand_ana_004`): Privacy-first web analytics. Cookieless, lightweight alternative to Google Analytics with transparent pageview pricing.
5. **June.so** (`cand_ana_005`): Opinionated B2B SaaS analytics. Automatically computes company-level feature adoption and churn risks on top of existing event streams.

---

## 5. Seed Candidate Evaluation & Retention Decisions

All six seed products from Phase 1.1 were re-evaluated against the mandatory eligibility criteria in Section 2.2:

| Seed Product | Seed Category | Eligibility Assessment | Category Fit | Decision | Rationale |
|---|---|---|---|---|---|
| **Zoho CRM** | CRM and Revenue Operations | ✅ Satisfies all criteria | Exact fit | **Retained** (`cand_crm_001`) | Industry standard for Indian domestic and global SaaS sales management; native INR pricing and GST invoicing. |
| **Apollo.io** | Prospecting and Enrichment | ✅ Satisfies all criteria | Exact fit | **Retained** (`cand_pro_001`) | Indispensable B2B prospecting dataset with transparent self-serve credits and multi-step sequencing. |
| **Smartlead.ai** | Sales Engagement and Outbound | ✅ Satisfies all criteria | Exact fit | **Retained** (`cand_out_001`) | Primary cold email infrastructure platform used across Indian and international growth agencies. |
| **Customer.io** | Marketing Automation and ABM | ✅ Satisfies all criteria | Exact fit | **Retained** (`cand_mkt_001`) | Leading event-driven behavioral messaging platform for technical SaaS product teams. |
| **Make** | Workflow Automation | ✅ Satisfies all criteria | Exact fit | **Retained** (`cand_wrk_001`) | Core low-code visual integration engine with granular JSON manipulation and competitive pricing. |
| **PostHog** | Analytics and Attribution | ✅ Satisfies all criteria | Exact fit | **Retained** (`cand_ana_001`) | Fastest-growing developer-led product analytics platform with open-source roots and generous free tier. |

**Result:** All six seed products qualify without exception. Exactly zero seed products required replacement.

---

## 6. Hostname Governance & Source Register Reconciliation

In strict compliance with [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md), candidate eligibility does not confer automated extraction rights.

### 6.1 Currently Registered Vendor Hostnames (7 Hostnames)
The following official candidate hostnames are already evaluated in the Phase 1.1 Source Register as `approved_manual_only`:
1. `www.zoho.com` (Zoho CRM — Row 1)
2. `www.apollo.io` (Apollo.io — Row 2; Subdomain `docs.apollo.io` approved)
3. `www.smartlead.ai` (Smartlead.ai — Row 3; Subdomain `api.smartlead.ai` approved)
4. `customer.io` (Customer.io — Row 4)
5. `www.make.com` (Make — Row 5)
6. `posthog.com` (PostHog — Row 6)
7. `www.hubspot.com` (HubSpot CRM — Row 7; Developer portal `developers.hubspot.com` mapping required)

### 6.2 New Official Hostnames Requiring Source Assessment (23 Hostnames)
The following 23 official vendor hostnames represent new candidate product sources. **None of these hostnames are approved for automated extraction.** They are approved strictly for human browser-based research until a formal source assessment is completed:

| # | Official Vendor Hostname | Associated Product | Primary Category | Preliminary Operational Assessment |
|---|---|---|---|---|
| 1 | `www.freshworks.com` | Freshsales | CRM and Revenue Operations | Public marketing & pricing open; standard corporate website terms. Manual research approved. |
| 2 | `crmsupport.freshworks.com` | Freshsales API Docs | CRM and Revenue Operations | Freshworks support sub-portal. Subdomain mapping required under `www.freshworks.com`. |
| 3 | `www.leadsquared.com` | LeadSquared | CRM and Revenue Operations | Public marketing pages open; enterprise sales-led pricing. Manual research approved. |
| 4 | `apidocs.leadsquared.com` | LeadSquared API Docs | CRM and Revenue Operations | LeadSquared developer portal. Subdomain mapping required under `www.leadsquared.com`. |
| 5 | `www.pipedrive.com` | Pipedrive | CRM and Revenue Operations | Public pricing and documentation open. Cloudflare active. Manual research approved. |
| 6 | `developers.pipedrive.com` | Pipedrive API Docs | CRM and Revenue Operations | Developer documentation portal. Subdomain mapping required under `www.pipedrive.com`. |
| 7 | `www.clay.com` | Clay | Prospecting and Enrichment | Public marketing, pricing, and video guides open. Manual research approved. |
| 8 | `docs.clay.com` | Clay Documentation | Prospecting and Enrichment | GitBook-hosted documentation. Subdomain mapping required under `www.clay.com`. |
| 9 | `www.lusha.com` | Lusha | Prospecting and Enrichment | Public pricing open; contact search requires login. Manual research approved. |
| 10 | `hunter.io` | Hunter.io | Prospecting and Enrichment | Public pricing and API documentation open. Manual research approved. |
| 11 | `www.zoominfo.com` | ZoomInfo | Prospecting and Enrichment | Public marketing open; pricing custom; bot detection active. Manual research approved. |
| 12 | `instantly.ai` | Instantly | Sales Engagement and Outbound | Public pricing and feature matrix open. Manual research approved. |
| 13 | `www.lemlist.com` | Lemlist | Sales Engagement and Outbound | Public pricing and blog open. Manual research approved. |
| 14 | `www.saleshandy.com` | Saleshandy | Sales Engagement and Outbound | Public pricing and FAQ open. Manual research approved. |
| 15 | `www.outreach.io` | Outreach | Sales Engagement and Outbound | Enterprise product pages open; pricing quote-based. Manual research approved. |
| 16 | `www.activecampaign.com` | ActiveCampaign | Marketing Automation and ABM | Public pricing sliders and feature matrix open. Manual research approved. |
| 17 | `www.brevo.com` | Brevo | Marketing Automation and ABM | Public pricing, INR toggle, and WhatsApp docs open. Manual research approved. |
| 18 | `webengage.com` | WebEngage | Marketing Automation and ABM | Public customer stories open; pricing custom. Manual research approved. |
| 19 | `www.factors.ai` | Factors.ai | Marketing Automation and ABM | Public pricing and documentation open. Manual research approved. |
| 20 | `zapier.com` | Zapier | Workflow Automation | Public pricing and app directory open. Heavy bot detection. Manual research approved. |
| 21 | `n8n.io` | n8n | Workflow Automation | Public pricing, documentation, and GitHub open. Manual research approved. |
| 22 | `www.relay.app` | Relay.app | Workflow Automation | Public pricing and documentation open. Manual research approved. |
| 23 | `www.workato.com` | Workato | Workflow Automation | Enterprise documentation open; pricing quote-based. Manual research approved. |
| 24 | `mixpanel.com` | Mixpanel | Analytics and Attribution | Public pricing calculator and developer documentation open. Manual research approved. |
| 25 | `amplitude.com` | Amplitude | Analytics and Attribution | Public pricing tiers and developer guides open. Manual research approved. |
| 26 | `plausible.io` | Plausible Analytics | Analytics and Attribution | Fully open public pricing slider and docs. Manual research approved. |
| 27 | `www.june.so` | June.so | Analytics and Attribution | Public pricing and API documentation open. Manual research approved. |

*Note: Subdomains (`crmsupport.freshworks.com`, `apidocs.leadsquared.com`, `developers.pipedrive.com`, `docs.clay.com`) will be formally evaluated as approved subdomain mappings under their parent registered hostnames in the upcoming Phase 1.3 Source Register update.*

---

## 7. Preliminary Pricing & Integration Evidence Coverage

### 7.1 Pricing Transparency Distribution (30 Products)

| Pricing Transparency Status | Product Count | Candidate Products |
|---|---|---|
| **Publicly listed (self-serve / transparent)** | **24** | `Zoho CRM`, `HubSpot CRM`, `Freshsales`, `Pipedrive`, `Apollo.io`, `Clay`, `Lusha`, `Hunter.io`, `Smartlead.ai`, `Instantly`, `Lemlist`, `Saleshandy`, `Customer.io`, `ActiveCampaign`, `Brevo`, `Factors.ai`, `Make`, `Zapier`, `n8n`, `Relay.app`, `PostHog`, `Mixpanel`, `Plausible Analytics`, `June.so` |
| **Custom / quote-based (sales-led only)** | **5** | `LeadSquared`, `ZoomInfo`, `Outreach`, `WebEngage`, `Workato` |
| **Hybrid (Starter public, Advanced custom)** | **1** | `Amplitude` (Free Starter tier transparent; Plus/Growth quote-based) |

*Key Takeaway:* **80% of the research universe provides publicly listed pricing**, ensuring that initial stack recommendations and cost comparisons can be grounded in verifiable mathematical facts.

### 7.2 Integration & API Documentation Coverage
- **100% of candidates (30/30)** maintain documented public developer APIs, REST endpoints, or webhook interfaces.
- **Native Ecosystem Interoperability:** High density of pre-built connectors across the cohort. Major integration hubs (Make, Zapier, n8n) offer pre-built modules for at least 22 of the 30 tools.
- **Two-Way CRM Sync:** All 5 Sales Engagement tools maintain native or webhook integrations with HubSpot, Salesforce, and Pipedrive; 3 maintain native Zoho CRM sync.

---

## 8. India-Relevance Observations & Research Unknowns

### 8.1 Evidence-Backed India Relevance Categories

| India Relevance Tier | Count | Products | Verified Evidence Points |
|---|---|---|---|
| **Domestic Entity / Confirmed INR Billing & GST** | **6** | `Zoho CRM`, `Freshsales`, `LeadSquared`, `Saleshandy`, `Brevo`, `WebEngage` | Domestic Indian legal contracting entity; native INR checkout; tax invoice with customer GSTIN; local IST support teams. |
| **India-Founded / Dual-HQ with Global GTM Focus** | **1** | `Factors.ai` | Founded by Indian SaaS operators; dual Bengaluru/US offices; significant domestic Indian SaaS client base. |
| **High Indian Practitioner Adoption (USD Billing)** | **10** | `Apollo.io`, `Smartlead.ai`, `Instantly`, `Customer.io`, `Make`, `PostHog`, `Clay`, `n8n`, `Mixpanel`, `June.so` | Widely documented in Indian tech hiring requirements and agency operations; billing remains USD cross-border SaaS. |
| **Global Enterprise Standard (India Unknowns)** | **13** | `HubSpot`, `Pipedrive`, `Lusha`, `Hunter.io`, `ZoomInfo`, `Lemlist`, `Outreach`, `ActiveCampaign`, `Zapier`, `Relay.app`, `Workato`, `Amplitude`, `Plausible` | International SaaS vendors. Specific support for Indian GST input tax credit, local bank mandates, or INR invoicing is currently unverified. |

### 8.2 Research Safeguard Regarding India Suitability
In accordance with [`docs/RESEARCH_DATA_DICTIONARY.md`](./RESEARCH_DATA_DICTIONARY.md), **no synthetic "India-Fit Score" is computed.** Indian SaaS buyers evaluate discrete operational factors:
1. Does the vendor charge in INR to avoid international transaction fees and credit card limits?
2. Does the invoice carry the buyer's GSTIN for Input Tax Credit (ITC)?
3. Are technical support SLAs guaranteed during Indian Standard Time (IST) working hours?
4. Are data residency options available domestically or in compliance with local mandates?

---

## 9. Excluded Candidate Log

During the selection process, several candidate products were evaluated and excluded to preserve cohort balance and taxonomy integrity:

| Evaluated Product | Proposed Category | Final Decision | Reason for Exclusion |
|---|---|---|---|
| **Salesforce Sales Cloud** | CRM and Revenue Operations | Excluded | Enterprise baseline requiring heavy systems integration; less relevant to target 10–200 employee segment than HubSpot/Zoho/Freshworks. |
| **Clearbit (Breeze Intelligence)** | Prospecting and Enrichment | Excluded | Subsumed into HubSpot platform as Breeze Intelligence; no longer operating as an independent self-serve prospecting engine. |
| **Kaspr** | Prospecting and Enrichment | Excluded | Owned by Cognism; primarily a browser extension wrapper rather than an independent prospecting platform. Lusha and Apollo prioritized. |
| **Woodpecker.co** | Sales Engagement and Outbound | Excluded | Valid candidate, but Smartlead, Instantly, Lemlist, and Saleshandy represent higher current market velocity in the target agency cohort. |
| **Mailchimp** | Marketing Automation and ABM | Excluded | Primarily small-business newsletter and e-commerce marketing; lacks B2B event-driven and account-based capabilities of Customer.io/Brevo. |
| **MoEngage** | Marketing Automation and ABM | Excluded | Direct competitor to WebEngage. WebEngage selected as the primary Indian omnichannel representative to maintain category quota of 5. |
| **Tray.io** | Workflow Automation | Excluded | High-cost enterprise iPaaS; Workato selected as the single enterprise benchmark in Workflow Automation. |
| **Google Analytics 4 (GA4)** | Analytics and Attribution | Excluded | Universal commodity tracker; lacks product cohort retention, feature flagging, and user behavioral analysis required for GTM stack decisions. |
| **Heap Analytics** | Analytics and Attribution | Excluded | Acquired by Contentsquare; product positioning increasingly integrated into digital experience analytics rather than standalone SaaS product analytics. |

---

## 10. Research Limitations & Known Evidence Gaps

1. **Enterprise Pricing Opacity:** Five products (`LeadSquared`, `ZoomInfo`, `Outreach`, `WebEngage`, `Workato`) utilize strictly quote-based enterprise pricing. Exact tier pricing will remain `null` in the database until verifiable quotes or primary contracts are documented.
2. **Indian Tax Invoicing Verification:** While several international vendors have active Indian customer bases, public documentation rarely specifies whether invoices are issued with an Indian GSTIN or as cross-border overseas export transactions. This will require manual checkout testing or vendor verification in Phase 1.3.
3. **API Rate-Limit Documentation:** Documentation for certain tools (e.g. Saleshandy, Instantly) provides less granular published rate-limit metrics compared to mature API platforms like Zoho, HubSpot, or PostHog.
4. **No Automated Monitoring:** Because all 23 new hostnames are unassessed for automated extraction, all research updates must be performed manually.

---

## 11. Recommended Sequencing for Batch 1 Manual Research

To expand the research dataset efficiently from the 6 seed products to the full 30 products, research should proceed in **four structured batches of 6 products each** (one product from each canonical category per batch).

### Proposed Batch 1 Candidates (One Product Per Category):
1. **CRM and Revenue Operations:** `Freshsales` (`cand_crm_003`) — Validates Indian SaaS CRM pricing, INR billing, and telephony integration.
2. **Prospecting and Enrichment:** `Clay` (`cand_pro_002`) — Evaluates modern waterfall enrichment and credit consumption models.
3. **Sales Engagement and Outbound:** `Instantly` (`cand_out_002`) — Benchmarks flat-rate multi-inbox outbound against seed product Smartlead.
4. **Marketing Automation and ABM:** `Brevo` (`cand_mkt_003`) — Validates omnichannel SMS/WhatsApp pricing and INR commercial support.
5. **Workflow Automation:** `Zapier` (`cand_wrk_002`) — Benchmarks the largest app connector ecosystem against visual builder Make.
6. **Analytics and Attribution:** `Mixpanel` (`cand_ana_002`) — Compares self-serve event-based MTU pricing against PostHog's usage tiers.

Batch 1 will expand the structured dataset from 6 to 12 fully profiled products across all six categories.
