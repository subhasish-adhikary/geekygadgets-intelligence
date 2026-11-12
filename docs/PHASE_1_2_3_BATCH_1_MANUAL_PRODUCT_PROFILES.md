# Phase 1.2.3: Batch 1 Manual Product Profiles and Research Report

**Document:** `docs/PHASE_1_2_3_BATCH_1_MANUAL_PRODUCT_PROFILES.md`  
**Milestone:** Phase 1.2.3 (Batch 1 Manual Product Profiling and Structured Research Dataset)  
**Research Date:** 12 November 2026  
**Status:** Complete (Internal Research Draft — Not Approved for Public Release)  
**Repository:** `subhasish-adhikary/geekygadgets-intelligence`  
**Governing Documents:** [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md) & [`docs/RESEARCH_DATA_DICTIONARY.md`](./RESEARCH_DATA_DICTIONARY.md)  
**Machine-Readable Dataset:** `data/research/batch-1/`

---

## 1. Executive Summary

This report establishes the first empirical, claim-level, machine-readable research dataset for five Batch 1 B2B Go-To-Market (GTM) software products within the GeekyGadgets Intelligence candidate universe.

### 1.1 Scope & Cohort Overview
Following the governance criteria established in Phase 1.2.1 and the source assessment conducted in Phase 1.2.2, Batch 1 covers five products across five canonical categories:

1. **Freshsales** (`prod_freshsales` / `ven_freshworks`) — *CRM and Revenue Operations*
2. **Clay** (`prod_clay` / `ven_clay`) — *Prospecting and Enrichment*
3. **Instantly** (`prod_instantly` / `ven_instantly`) — *Sales Engagement and Outbound*
4. **Pabbly Connect** (`prod_pabbly_connect` / `ven_magnet_brains`) — *Workflow Automation*
5. **Mixpanel** (`prod_mixpanel` / `ven_mixpanel`) — *Analytics and Attribution*

**Brevo (`cand_mkt_003` — Marketing Automation and ABM) is strictly excluded** from profiling in this milestone. In Phase 1.2.2, Brevo's hostnames (`www.brevo.com` and `developers.brevo.com`) remained classified as `unknown` because the official Terms of Use (`www.brevo.com/legal/termsofuse/`) could not be verified. In accordance with project policy, no partial profile, unverified data, or substitute product has been introduced.

### 1.2 Dataset Metrics
The structured research artifacts generated in `data/research/batch-1/` comprise:
- **Vendors:** 5 corporate entities evaluated
- **Products:** 5 software tools profiled
- **Pricing Plans:** 33 granular monthly and annual self-serve pricing tiers
- **Integrations:** 19 verified native, API, and webhook integration records
- **India Suitability:** 5 discrete multi-dimensional assessments
- **Evidence Sources:** 23 canonical URLs across 13 approved hostnames
- **Fact Claims:** 54 claim-level evidence records with verbatim excerpts ($\le 300$ characters)

All 54 claim-level records carry `publication_status = "Internal only"`. This research is an internal baseline and is not cleared for commercial public release or front-end presentation.

---

## 2. Research Methodology

GeekyGadgets Intelligence adheres to a strict **public-source-first, evidence-before-claims** standard.

### 2.1 Evidentiary Principles
1. **Manual Public Observation:** Every fact was gathered through standard browser navigation of public-facing web pages (product overviews, pricing tables, developer documentation, and public legal agreements).
2. **Zero Automated Extraction:** No automated scrapers, headless browsers, DOM crawlers, page-hash pollers, or extraction scripts were used.
3. **Zero Authenticated Access:** No customer accounts, sandboxes, or trial workspaces were created. No API keys or tokens were provisioned, and zero API requests were executed.
4. **Zero PII Collection:** No employee, recruiter, customer, or executive personal data was recorded.
5. **Claim-Level Provenance:** Every synthesized statement is mapped to a discrete `evidence_id` in `data/research/batch-1/fact_evidence.json` referencing an exact registered source URL and a verified excerpt of 300 characters or fewer.

---

## 3. Scope & Source Restrictions

Research was conducted strictly on hostnames registered and classified as `approved_manual_only` in [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md):

| Product | Approved Hostnames Used | Operational Restrictions |
|---|---|---|
| **Freshsales** | `www.freshworks.com`<br>`developer.freshsales.io` | Public pages only; no account creation; zero API calls; unauthenticated visitor legal caveat preserved. |
| **Clay** | `www.clay.com`<br>`docs.clay.com`<br>`university.clay.com`<br>`developers.clay.com` | Public documentation and guides only; no workspace creation; no Marketplace Data extraction; competitive data service restriction preserved. |
| **Instantly** | `instantly.ai`<br>`developer.instantly.ai` | Public marketing/pricing/docs only; no mailbox connections; no Lead Finder scraping; subscriber terms caveat preserved. |
| **Pabbly Connect** | `www.pabbly.com`<br>`docs.pabbly.com` | Standard browser navigation only; no customer workflow access; webhook guide distinguished from public REST API; no bulk replication. |
| **Mixpanel** | `mixpanel.com`<br>`developer.mixpanel.com`<br>`docs.mixpanel.com` | Public docs and pricing only; no project telemetry access; project-scoped API boundaries observed. |

---

## 4. Individual Product Profiles

---

### 4.1 Freshsales (CRM and Revenue Operations)

#### A. Vendor & Corporate Overview
- **Vendor ID:** `ven_freshworks`
- **Vendor Name:** Freshworks Inc.
- **Corporate Entity:** Publicly traded Delaware corporation (NASDAQ: FRSH) with headquarters in San Mateo, California, USA, and major registered operating entities including Freshworks Technologies India Pvt. Ltd. (Chennai, Tamil Nadu, India).
- **Official Website:** `https://www.freshworks.com`
- **Company Type:** Public
- **Operational Status:** Active
- **Source Reference:** `evd_batch1_freshworks_corp_001`

#### B. Product Overview
- **Product ID:** `prod_freshsales`
- **Product Name:** Freshsales
- **Canonical Slug:** `freshsales`
- **Primary Category:** `CRM and Revenue Operations`
- **Secondary Tags:** `pipeline-management`, `contact-management`, `ai-deal-insights`, `sales-automation`
- **Canonical URL:** `https://www.freshworks.com/crm/sales/`
- **Product Description:** Cloud CRM platform delivering contact management, visual sales pipelines, predictive AI deal scoring, and built-in multichannel communication for B2B sales teams. (169 characters)
- **Primary Use Cases:**
  1. Lead and contact management
  2. Deal pipeline tracking
  3. Sales email and phone communication
  4. AI-assisted deal scoring (Freddy AI)
  5. Revenue forecasting
- **Target Customer Segments:** `Early-stage Startup`, `Growth / Scaleup`, `Mid-Market`
- **Deployment Type:** `Cloud / SaaS`
- **API Status:** `Documented Public API`
- **Free Plan Status:** `Available` (Perpetual free tier for up to 3 users)
- **Trial Status:** `Free Trial Available` (21-day self-serve trial, no credit card required)

#### C. Packaging & Pricing Plans
Observed on `https://www.freshworks.com/crm/sales/pricing/` (verified 2026-11-12; USD listed prices shown; regional INR pricing is also published domestically):

| Plan ID | Plan Name | Price (Listed) | Currency | Interval | Billing Basis | Min Seats | Documented Limits & Inclusions | Commitment | Tax Status |
|---|---|---|---|---|---|---|---|---|---|
| `prc_freshsales_free` | Free | \$0.00 | USD | Monthly | Per User / Per Seat | 1 | Up to 3 users; basic contact/deal management, built-in chat, email, phone | None | Tax Exclusive |
| `prc_freshsales_growth_monthly` | Growth (Monthly) | \$11.00 | USD | Monthly | Per User / Per Seat | 1 | Visual pipeline, 2k bot sessions/mo, AI contact scoring | None | Tax Exclusive |
| `prc_freshsales_growth_annual` | Growth (Annual) | \$9.00 | USD | Annual | Per User / Per Seat | 1 | Same as Growth monthly; billed annually at \$108/user/yr | Annual | Tax Exclusive |
| `prc_freshsales_pro_monthly` | Pro (Monthly) | \$47.00 | USD | Monthly | Per User / Per Seat | 1 | Multiple pipelines, sales sequences, time-based workflows, Freddy AI | None | Tax Exclusive |
| `prc_freshsales_pro_annual` | Pro (Annual) | \$39.00 | USD | Annual | Per User / Per Seat | 1 | Same as Pro monthly; billed annually at \$468/user/yr | Annual | Tax Exclusive |
| `prc_freshsales_enterprise_monthly` | Enterprise (Monthly) | \$71.00 | USD | Monthly | Per User / Per Seat | 1 | Custom modules, AI forecasting, audit logs, dedicated account manager | None | Tax Exclusive |
| `prc_freshsales_enterprise_annual` | Enterprise (Annual) | \$59.00 | USD | Annual | Per User / Per Seat | 1 | Same as Enterprise monthly; billed annually at \$708/user/yr | Annual | Tax Exclusive |

*Note on Minimum Seats:* Freshsales enforces a 1-seat minimum on paid plans, but limits the Free tier to a maximum ceiling of 3 users.

#### D. Feature & Usage Limitations
- **Sales Sequences:** Unavailable on Free and Growth tiers; requires Pro or Enterprise.
- **Workflow Automations:** Time-based automated actions restricted to Pro (up to 50 workflows) and Enterprise (up to 100 workflows).
- **Freddy AI:** Predictive deal insights and forecasting require Pro or Enterprise; basic contact scoring is provided on Growth.
- **Custom Modules:** Only available on the Enterprise tier.

#### E. API & Technical Integrations
- **Documented API:** Freshsales REST API (`https://developer.freshsales.io/api/`), using token-based header authentication (`Authorization: Token token=<api_key>`).
- **Rate Limits:** Documented plan-based limits ranging from 100 to 250 requests per minute.
- **Native Integrations:**
  - `int_freshsales_gmail`: Google Workspace / Gmail (Bi-directional email/calendar sync, all tiers)
  - `int_freshsales_outlook`: Microsoft 365 / Outlook (Bi-directional sync, all tiers)
  - `int_freshsales_webhooks`: Outbound HTTP webhooks via sales workflow automations (Pro tier and above)

#### F. India-Market Suitability
- **INR Billing Status:** `confirmed` (Freshworks accepts direct payments in Indian Rupees via domestic payment gateways and Indian credit/debit cards).
- **GST Invoice Status:** `confirmed` (Freshworks Technologies India Pvt. Ltd. provides compliant B2B tax invoices carrying the customer's GSTIN).
- **Support Region:** `India / APAC` (Substantial support engineering presence in Chennai and Bengaluru).
- **Support Hours:** `24x5 IST business hours`
- **India Data Coverage:** `Not applicable` (First-party CRM database).
- **Local Availability:** `Direct Indian Legal Entity` (Freshworks Technologies India Pvt. Ltd.).

#### G. Material Unknowns & Profile Limitations
- Exact API burst rate throttling parameters on legacy accounts are not publicly quantified.
- The precise contractual scope of Section 5 of the Freshworks Terms of Service on unauthenticated competitive research remains an unresolved legal question.

---

### 4.2 Clay (Prospecting and Enrichment)

#### A. Vendor & Corporate Overview
- **Vendor ID:** `ven_clay`
- **Vendor Name:** Clay Software, Inc.
- **Corporate Entity:** Venture-backed Delaware corporation with headquarters in New York, NY, USA.
- **Official Website:** `https://www.clay.com`
- **Company Type:** Private / VC-backed
- **Operational Status:** Active
- **Source Reference:** `evd_batch1_clay_corp_001`

#### B. Product Overview
- **Product ID:** `prod_clay`
- **Product Name:** Clay
- **Canonical Slug:** `clay`
- **Primary Category:** `Prospecting and Enrichment`
- **Secondary Tags:** `waterfall-enrichment`, `outbound-personalization`, `lead-scoring`, `b2b-data-orchestration`
- **Canonical URL:** `https://www.clay.com`
- **Product Description:** Data orchestration and waterfall enrichment platform combining 75+ data providers into a spreadsheet UI with automated AI research agents to source, enrich, and score outbound sales leads. (196 characters)
- **Primary Use Cases:**
  1. Waterfall contact enrichment
  2. Account and lead scoring
  3. Automated prospect research via AI (Claygent)
  4. CRM data cleansing and enrichment
  5. Personalized outbound message generation
- **Target Customer Segments:** `Early-stage Startup`, `Growth / Scaleup`, `Mid-Market`, `Agency`
- **Deployment Type:** `Cloud / SaaS`
- **API Status:** `Documented Public API` (Public API & CLI at `developers.clay.com`)
- **Free Plan Status:** `Available` (100 credits/month perpetual allowance)
- **Trial Status:** `Free Trial Available` (14-day Pro trial available)

#### C. Packaging & Pricing Plans
Observed on `https://www.clay.com/pricing` (verified 2026-11-12; USD listed prices shown):

| Plan ID | Plan Name | Price (Listed) | Currency | Interval | Billing Basis | Min Seats | Documented Limits & Inclusions | Commitment | Tax Status |
|---|---|---|---|---|---|---|---|---|---|
| `prc_clay_free` | Free | \$0.00 | USD | Monthly | Per Volume / Usage Metric | 1 | 100 credits/mo, unlimited seats, 75+ enrichment tools | None | Tax Exclusive |
| `prc_clay_starter_monthly` | Starter (Monthly) | \$149.00 | USD | Monthly | Per Volume / Usage Metric | 1 | 2,000 credits/mo, unlimited seats, email support | None | Tax Exclusive |
| `prc_clay_starter_annual` | Starter (Annual) | \$134.00 | USD | Annual | Per Volume / Usage Metric | 1 | 2,000 credits/mo (billed annually at \$1,608/yr), unlimited seats | Annual | Tax Exclusive |
| `prc_clay_explorer_monthly` | Explorer (Monthly) | \$349.00 | USD | Monthly | Per Volume / Usage Metric | 1 | 10,000 credits/mo, unlimited seats, webhooks, Claygent | None | Tax Exclusive |
| `prc_clay_explorer_annual` | Explorer (Annual) | \$314.00 | USD | Annual | Per Volume / Usage Metric | 1 | 10,000 credits/mo (billed annually at \$3,768/yr), unlimited seats | Annual | Tax Exclusive |
| `prc_clay_pro_monthly` | Pro (Monthly) | \$800.00 | USD | Monthly | Per Volume / Usage Metric | 1 | 25,000 credits/mo, unlimited seats, Salesforce/HubSpot writebacks | None | Tax Exclusive |
| `prc_clay_pro_annual` | Pro (Annual) | \$720.00 | USD | Annual | Per Volume / Usage Metric | 1 | 25,000 credits/mo (billed annually at \$8,640/yr), unlimited seats | Annual | Tax Exclusive |
| `prc_clay_enterprise` | Enterprise | `null` | USD | Annual | Custom | `null` | 50k+ credits/mo, SOC 2 Type II, SSO/SAML, dedicated CSM | Annual | Tax Exclusive |

*Note on Packaging Model:* Clay operates on a credit-consumption model with **unlimited seats** on all tiers. Users pay strictly for credit volume and premium connector access rather than seat licenses.

#### D. Feature & Usage Limitations
- **Credit Consumption:** Credits do not roll over month-to-month on monthly billing; different enrichment actions consume variable credit amounts (e.g. 1 credit for standard email, 2–5 credits for mobile phone or complex waterfall).
- **Webhook Integrations:** Available starting at Explorer (\$349/mo) and above; unavailable on Starter.
- **Enterprise Integrations:** Native bi-directional Salesforce and advanced CRM writebacks require Pro (\$800/mo) or Enterprise.
- **AI Web Scraping (Claygent):** Restricted to Explorer tier and above.

#### E. API & Technical Integrations
- **Documented API:** Public REST API and CLI (`developers.clay.com`), authenticated via workspace API keys (`X-Clay-Api-Key`). Intended for workspace-scoped table operations.
- **Native Integrations:**
  - `int_clay_hubspot`: HubSpot CRM (Bi-directional contact import and data writeback, all paid tiers)
  - `int_clay_salesforce`: Salesforce CRM (Bi-directional enrichment sync, Pro tier and above)
  - `int_clay_smartlead`: Smartlead (Outbound campaign lead export, all tiers)
  - `int_clay_webhooks`: Bi-directional HTTP webhooks (Explorer tier and above)

#### F. India-Market Suitability
- **INR Billing Status:** `unknown` (Pricing is listed strictly in USD; payment processed via Stripe with international cards).
- **GST Invoice Status:** `unknown` (No self-serve Indian GSTIN collection or tax invoice mechanism documented on public pricing).
- **Support Region:** `US-East & Europe` (New York headquarters).
- **Support Hours:** `US business hours (EST)`
- **India Data Coverage:** `Moderate (Global aggregation with India samples)` (Aggregates global vendors indexing Indian tech/IT firms, but lacks direct Indian registrar/MCA filings).
- **Local Availability:** `Cross-border SaaS (Foreign Entity)` (Clay Software, Inc., Delaware entity).

#### G. Material Unknowns & Profile Limitations
- Credit consumption formulas for custom cascading waterfalls are dynamic and not fixed on public documentation pages.
- Specific international payment processing fee disclosures for Indian cardholders are not published.
- Terms of service expressly prohibit using Marketplace Data to construct competing intelligence directories.

---

### 4.3 Instantly (Sales Engagement and Outbound)

#### A. Vendor & Corporate Overview
- **Vendor ID:** `ven_instantly`
- **Vendor Name:** Instantly Technologies Inc.
- **Corporate Entity:** Venture-backed Delaware corporation operating in San Francisco, California, USA.
- **Official Website:** `https://instantly.ai`
- **Company Type:** Private / VC-backed
- **Operational Status:** Active
- **Source Reference:** `evd_batch1_instantly_corp_001`

#### B. Product Overview
- **Product ID:** `prod_instantly`
- **Product Name:** Instantly
- **Canonical Slug:** `instantly`
- **Primary Category:** `Sales Engagement and Outbound`
- **Secondary Tags:** `cold-email`, `email-warmup`, `deliverability-optimization`, `b2b-lead-database`
- **Canonical URL:** `https://instantly.ai`
- **Product Description:** Sales engagement and cold email outreach platform featuring unlimited sender account connections, automated email warmup, deliverability monitoring, and built-in B2B lead finder credits. (197 characters)
- **Primary Use Cases:**
  1. Multi-inbox cold email campaigns
  2. Automated email deliverability warmup
  3. Sales pipeline lead management
  4. B2B contact list sourcing via Lead Finder
  5. Unified master inbox for reply handling
- **Target Customer Segments:** `Early-stage Startup`, `Growth / Scaleup`, `Agency`
- **Deployment Type:** `Cloud / SaaS`
- **API Status:** `Documented Public API` (REST API v2 at `developer.instantly.ai/api-v2`)
- **Free Plan Status:** `Unavailable` (No perpetual free tier; 14-day free trial offered)
- **Trial Status:** `Free Trial Available` (14-day trial with email sending quota)

#### C. Packaging & Pricing Plans
Observed on `https://instantly.ai/pricing` (verified 2026-11-12; Sending & Warmup subscription tiers shown):

| Plan ID | Plan Name | Price (Listed) | Currency | Interval | Billing Basis | Min Seats | Documented Limits & Inclusions | Commitment | Tax Status |
|---|---|---|---|---|---|---|---|---|---|
| `prc_instantly_growth_monthly` | Growth (Monthly) | \$37.00 | USD | Monthly | Per Volume / Usage Metric | 1 | Unlimited accounts, 1,000 active leads, 5,000 emails/mo, warmup | None | Tax Exclusive |
| `prc_instantly_growth_annual` | Growth (Annual) | \$30.00 | USD | Annual | Per Volume / Usage Metric | 1 | Unlimited accounts, 1k leads, 5k emails/mo (billed annually at \$360/yr) | Annual | Tax Exclusive |
| `prc_instantly_hypergrowth_monthly` | Hypergrowth (Monthly) | \$97.00 | USD | Monthly | Per Volume / Usage Metric | 1 | Unlimited accounts, 25,000 active leads, 100,000 emails/mo, premium support | None | Tax Exclusive |
| `prc_instantly_hypergrowth_annual` | Hypergrowth (Annual) | \$77.60 | USD | Annual | Per Volume / Usage Metric | 1 | Unlimited accounts, 25k leads, 100k emails/mo (billed annually at \$931.20/yr) | Annual | Tax Exclusive |
| `prc_instantly_lightspeed_monthly` | Light Speed (Monthly) | \$358.00 | USD | Monthly | Per Volume / Usage Metric | 1 | Unlimited accounts, 100,000 active leads, 500,000 emails/mo | None | Tax Exclusive |
| `prc_instantly_lightspeed_annual` | Light Speed (Annual) | \$286.00 | USD | Annual | Per Volume / Usage Metric | 1 | Unlimited accounts, 100k leads, 500k emails/mo (billed annually at \$3,432/yr) | Annual | Tax Exclusive |
| `prc_instantly_enterprise` | Enterprise | `null` | USD | Annual | Custom | `null` | Custom lead/email quotas, custom domain setup, dedicated CSM | Annual | Tax Exclusive |

*Note on Product Architecture:* Instantly prices "Sending & Warmup" separately from its "Lead Finder" B2B database (Lead Finder plans start at \$47/mo for 1,000 credits).

#### D. Feature & Usage Limitations
- **Unlimited Mailbox Accounts:** All sending tiers allow connecting unlimited Google Workspace, Microsoft 365, or SMTP/IMAP inboxes.
- **Active Lead Quotas:** The Growth plan caps uploaded active campaign leads at 1,000 at any given time; Hypergrowth expands this to 25,000 leads.
- **Monthly Email Volume:** 5,000 emails/mo (Growth) vs 100,000 emails/mo (Hypergrowth).
- **API Access:** Documented REST API v2 access requires Hypergrowth or higher.

#### E. API & Technical Integrations
- **Documented API:** Instantly REST API v2 (`developer.instantly.ai/api-v2`), utilizing Bearer token authentication for campaign management, analytics, and mailbox health monitoring.
- **Rate Limits:** ~10 requests per second documented across API v2 endpoints.
- **Native Integrations:**
  - `int_instantly_api`: Instantly REST API v2 (Bi-directional programmatic access, Hypergrowth+)
  - `int_instantly_webhooks`: Outbound HTTP webhooks (Dispatches events on email sent, opened, clicked, replied)
  - `int_instantly_hubspot`: HubSpot CRM (Bi-directional lead sync, Hypergrowth+)

#### F. India-Market Suitability
- **INR Billing Status:** `unknown` (Billed in USD via Stripe; no INR payment gateway option).
- **GST Invoice Status:** `unknown` (No Indian GSTIN capture or B2B tax invoice mechanism published).
- **Support Region:** `Global` (Distributed remote customer support team).
- **Support Hours:** `24x7 email ticket` (Email ticket and web chat support).
- **India Data Coverage:** `Not applicable` (Outbound outreach infrastructure platform).
- **Local Availability:** `Cross-border SaaS (Foreign Entity)` (Instantly Technologies Inc., US entity).

#### G. Material Unknowns & Profile Limitations
- Terms and SLA guarantees for mailbox deliverability pools are dynamic and not legally warranted.
- Contractual restrictions under subscriber terms limit automated extraction of platform benchmarks.

---

### 4.4 Pabbly Connect (Workflow Automation)

#### A. Vendor & Corporate Overview
- **Vendor ID:** `ven_magnet_brains`
- **Vendor Name:** Magnet Brains Software Technology Pvt. Ltd.
- **Corporate Entity:** Privately held, bootstrapped Indian technology company headquartered in Bhopal, Madhya Pradesh, India.
- **Official Website:** `https://www.pabbly.com`
- **Company Type:** Bootstrapped
- **Operational Status:** Active
- **Source Reference:** `evd_batch1_pabbly_corp_001`

#### B. Product Overview
- **Product ID:** `prod_pabbly_connect`
- **Product Name:** Pabbly Connect
- **Canonical Slug:** `pabbly-connect`
- **Primary Category:** `Workflow Automation`
- **Secondary Tags:** `ipaas`, `webhook-automation`, `no-code-integration`, `cross-app-routing`
- **Canonical URL:** `https://www.pabbly.com/connect/`
- **Product Description:** Cloud integration and workflow automation platform enabling users to connect disparate web apps via automated multi-step workflows, webhooks, and routers with no task charges for internal steps. (199 characters)
- **Primary Use Cases:**
  1. Multi-step app workflow automation
  2. Webhook data ingestion and routing
  3. Lead data synchronization between marketing tools and CRMs
  4. Automated billing and invoicing triggers
  5. E-commerce order event processing
- **Target Customer Segments:** `Early-stage Startup`, `Growth / Scaleup`, `Agency`
- **Deployment Type:** `Cloud / SaaS`
- **API Status:** `No API / Undocumented` (Pabbly Connect does not offer a public REST API for programmatic workflow administration; its developer documentation at `docs.pabbly.com` guides webhook setup and custom connector development)
- **Free Plan Status:** `Available` (100 tasks/month perpetual free tier)
- **Trial Status:** `Free Trial Available` (Free tier provides immediate evaluation)

#### C. Packaging & Pricing Plans
Observed on `https://www.pabbly.com/connect/pricing/` (verified 2026-11-12; USD listed prices shown; direct INR pricing also offered domestically):

| Plan ID | Plan Name | Price (Listed) | Currency | Interval | Billing Basis | Min Seats | Documented Limits & Inclusions | Commitment | Tax Status |
|---|---|---|---|---|---|---|---|---|---|
| `prc_pabbly_free` | Free | \$0.00 | USD | Monthly | Per Volume / Usage Metric | 1 | 100 tasks/month, unlimited workflows, free internal tasks | None | Tax Exclusive |
| `prc_pabbly_standard_monthly` | Standard (Monthly) | \$19.00 | USD | Monthly | Per Volume / Usage Metric | 1 | 12,000 tasks/month, unlimited workflows, free internal tasks | None | Tax Exclusive |
| `prc_pabbly_standard_annual` | Standard (Annual) | \$16.00 | USD | Annual | Per Volume / Usage Metric | 1 | 12,000 tasks/month (billed annually at \$192/yr), unlimited workflows | Annual | Tax Exclusive |
| `prc_pabbly_pro_monthly` | Pro (Monthly) | \$39.00 | USD | Monthly | Per Volume / Usage Metric | 1 | 24,000 tasks/month, unlimited workflows, multi-step calls | None | Tax Exclusive |
| `prc_pabbly_pro_annual` | Pro (Annual) | \$33.00 | USD | Annual | Per Volume / Usage Metric | 1 | 24,000 tasks/month (billed annually at \$396/yr), unlimited workflows | Annual | Tax Exclusive |
| `prc_pabbly_ultimate_monthly` | Ultimate (Monthly) | \$79.00 | USD | Monthly | Per Volume / Usage Metric | 1 | 50,000 tasks/month, unlimited workflows, auto-retry, email notification | None | Tax Exclusive |
| `prc_pabbly_ultimate_annual` | Ultimate (Annual) | \$66.00 | USD | Annual | Per Volume / Usage Metric | 1 | 50,000 tasks/month (billed annually at \$792/yr), unlimited workflows | Annual | Tax Exclusive |

*Key Value Differentiator:* Pabbly Connect does **not consume task quotas for internal operations** (e.g. Filters, Routers, Formatters, Delay, Data Forwarder). Tasks are consumed only when executing external action steps.

#### D. Feature & Usage Limitations
- **Workflow Count:** All tiers, including Free, permit unlimited active workflows.
- **Internal Steps:** Zero task debit for internal routers, path splitting, formatters, and mathematical calculations.
- **Auto-Retry & Re-execution:** Available on the Ultimate tier; lower tiers fail without automated backoff queues.
- **Folder Management:** Dedicated organization folders restricted to Ultimate.

#### E. API & Technical Integrations
- **API Status:** No standalone public REST API for workflow management.
- **Webhook Capabilities:** Comprehensive inbound and outbound webhook support (`docs.pabbly.com`), serving as the primary mechanism for real-time integrations.
- **Native Integrations:**
  - `int_pabbly_webhooks`: Universal Inbound/Outbound Webhooks (All tiers)
  - `int_pabbly_googlesheets`: Google Sheets (Bi-directional row trigger and writeback, all tiers)
  - `int_pabbly_razorpay`: Razorpay (Native inbound payment event trigger, all tiers)

#### F. India-Market Suitability
- **INR Billing Status:** `confirmed` (Direct domestic INR payment via UPI, net banking, and Indian debit/credit cards).
- **GST Invoice Status:** `confirmed` (Magnet Brains Software Technology Pvt. Ltd. issues valid GST-compliant tax invoices with buyer GSTIN).
- **Support Region:** `India / APAC` (Headquartered in Bhopal, India).
- **Support Hours:** `24x5 IST business hours`
- **India Data Coverage:** `Not applicable` (Workflow orchestration iPaaS).
- **Local Availability:** `Direct Indian Legal Entity` (Magnet Brains Software Technology Pvt. Ltd.).

#### G. Material Unknowns & Profile Limitations
- Uptime SLA credits and multi-region failover architecture are not detailed on public marketing pages.
- Third-party app integration maintenance is dependent on community and vendor API stability.

---

### 4.5 Mixpanel (Analytics and Attribution)

#### A. Vendor & Corporate Overview
- **Vendor ID:** `ven_mixpanel`
- **Vendor Name:** Mixpanel, Inc.
- **Corporate Entity:** Venture-backed Delaware corporation headquartered in San Francisco, California, USA.
- **Official Website:** `https://mixpanel.com`
- **Company Type:** Private / VC-backed
- **Operational Status:** Active
- **Source Reference:** `evd_batch1_mixpanel_corp_001`

#### B. Product Overview
- **Product ID:** `prod_mixpanel`
- **Product Name:** Mixpanel
- **Canonical Slug:** `mixpanel`
- **Primary Category:** `Analytics and Attribution`
- **Secondary Tags:** `product-analytics`, `event-tracking`, `funnel-analysis`, `cohort-retention`
- **Canonical URL:** `https://mixpanel.com`
- **Product Description:** Product analytics platform enabling engineering, product, and growth teams to track user interactions, analyze retention funnels, build behavioural cohorts, and test conversion impact across web and mobile applications. (217 characters)
- **Primary Use Cases:**
  1. User journey and funnel conversion analysis
  2. Cohort retention and churn tracking
  3. Feature adoption measurement
  4. Session replay and qualitative product analysis
  5. A/B test impact analysis
- **Target Customer Segments:** `Early-stage Startup`, `Growth / Scaleup`, `Mid-Market`, `Enterprise`
- **Deployment Type:** `Cloud / SaaS`
- **API Status:** `Documented Public API` (Ingestion, Query, and Raw Export APIs at `docs.mixpanel.com`)
- **Free Plan Status:** `Available` (Generous free tier for up to 20 million monthly events or 1,000 monthly tracked users)
- **Trial Status:** `Free Trial Available` (Self-serve signup into Free tier with Growth feature trials)

#### C. Packaging & Pricing Plans
Observed on `https://mixpanel.com/pricing/` (verified 2026-11-12; USD listed prices shown):

| Plan ID | Plan Name | Price (Listed) | Currency | Interval | Billing Basis | Min Seats | Documented Limits & Inclusions | Commitment | Tax Status |
|---|---|---|---|---|---|---|---|---|---|
| `prc_mixpanel_free` | Free | \$0.00 | USD | Monthly | Per Volume / Usage Metric | 1 | Up to 20M events (or 1,000 MTUs), core reports, unlimited data history | None | Tax Exclusive |
| `prc_mixpanel_growth_monthly` | Growth (Monthly) | \$28.00 | USD | Monthly | Per Volume / Usage Metric | 1 | Starts at \$28/mo for 10k events/MTUs; custom alerts, saved reports | None | Tax Exclusive |
| `prc_mixpanel_growth_annual` | Growth (Annual) | \$20.00 | USD | Annual | Per Volume / Usage Metric | 1 | Starts at \$20/mo (billed annually at \$240/yr) for 10k events/MTUs | Annual | Tax Exclusive |
| `prc_mixpanel_enterprise` | Enterprise | `null` | USD | Annual | Custom | `null` | Custom volume (~from \$10k/yr); automated data pipelines, SSO/SAML, SLA | Annual | Tax Exclusive |

*Note on Billing Metric:* Mixpanel offers billing based either on Monthly Tracked Users (MTUs) or total event volume. The Free plan includes an allowance of up to 20 million monthly events, making it a compelling entry point for early-stage software companies.

#### D. Feature & Usage Limitations
- **Data History:** Unlimited historical data retention included on all plans (including Free).
- **Group Analytics:** B2B account-level analysis requires an optional paid add-on on Growth or is bundled on Enterprise.
- **Data Pipelines:** Automated export to BigQuery, Snowflake, and AWS Redshift requires the Enterprise tier or the Data Pipelines add-on.
- **Data Governance:** Advanced Lexicon data auditing and verification workflows require Enterprise.

#### E. API & Technical Integrations
- **Documented API:**
  - Ingestion API: HTTP POST endpoints for event batches (`https://docs.mixpanel.com`).
  - Query & JQL API: Programmatic analytical querying using service account credentials.
  - Raw Data Export API: High-throughput raw event stream dump for external data warehouses.
- **Native Integrations:**
  - `int_mixpanel_ingestion_api`: Inbound Event Ingestion API (All tiers)
  - `int_mixpanel_export_api`: Outbound Raw Data Export API (All tiers)
  - `int_mixpanel_snowflake`: Snowflake Warehouse Connector (Enterprise or add-on)
  - `int_mixpanel_slack`: Slack anomaly notifications and metric digests (All tiers)

#### F. India-Market Suitability
- **INR Billing Status:** `unknown` (Billed strictly in USD via international card or wire transfer).
- **GST Invoice Status:** `unknown` (No Indian GSTIN collection or tax invoice mechanism documented on public pricing).
- **Support Region:** `Global` (Offices in San Francisco, New York, London, Singapore; APAC coverage delivered from Singapore).
- **Support Hours:** `24x5 IST business hours`
- **India Data Coverage:** `Not applicable` (First-party product telemetry platform).
- **Local Availability:** `Cross-border SaaS (Foreign Entity)` (Mixpanel, Inc., US Delaware corporation).

#### G. Material Unknowns & Profile Limitations
- Pricing tiers for high-volume MTU tiers (>100k MTU) transition to custom negotiated contracts and are not published on the self-serve slider.
- Contractual terms restrict extracting telemetry or query benchmarks for competitive market reports.

---

## 5. Comparative Pricing & Packaging Analysis

| Dimension | Freshsales | Clay | Instantly | Pabbly Connect | Mixpanel |
|---|---|---|---|---|---|
| **Primary Pricing Metric** | Per User / Seat | Per Volume (Credits) | Per Volume (Leads/Emails) | Per Volume (Tasks) | Per Volume (Events/MTUs) |
| **Self-Serve Free Tier** | Yes (Up to 3 users) | Yes (100 credits/mo) | No (14-day trial only) | Yes (100 tasks/mo) | Yes (20M events / 1k MTUs) |
| **Lowest Paid Tier (Monthly)** | \$11 / user / mo | \$149 / mo | \$37 / mo | \$19 / mo | \$28 / mo |
| **Lowest Paid Tier (Annual)** | \$9 / user / mo | \$134 / mo (\$1,608/yr) | \$30 / mo (\$360/yr) | \$16 / mo (\$192/yr) | \$20 / mo (\$240/yr) |
| **Seat License Enforcement** | Enforced per user | Unlimited seats | Unlimited accounts/seats | Single/team login | Unlimited seats on paid |
| **Mandatory Annual Lock-in** | Optional (saves 18%) | Optional (saves 10%) | Optional (saves 19%) | Optional (saves 16%) | Optional (saves 28%) |

### Strategic Observations:
1. **Seat vs Volume Divergence:** Modern outbound and data platforms (Clay, Instantly, Pabbly Connect, Mixpanel) have largely abandoned seat-based licensing in favor of consumption metrics (credits, emails, tasks, events). Freshsales remains the only vendor in Batch 1 using traditional per-seat CRM billing.
2. **Free-Tier Generosity:** Mixpanel (20M events) and Freshsales (3 users) provide permanent functional free tiers. In contrast, Instantly enforces hard trial paywalls with zero perpetual free sending capacity.

---

## 6. API and Integration Architecture Findings

The technical integration capabilities of Batch 1 products reflect distinct architectural archetypes:

1. **Pure iPaaS Orchestration (Pabbly Connect):**
   - Does not expose an external REST API for managing its own platform assets.
   - Operates as a webhook consumer and dispatcher, mediating connections between third-party systems.
2. **Workspace-Scoped Data Engines (Clay & Instantly):**
   - Expose authenticated REST endpoints (`developers.clay.com`, `developer.instantly.ai/api-v2`) scoped strictly to active subscriber workspaces.
   - Rate limits are tightly enforced per token to protect underlying infrastructure and provider networks.
3. **High-Throughput Analytics Ingestion (Mixpanel):**
   - Distinct separation between low-latency event ingestion endpoints (public token authentication) and high-privilege analytical query/export APIs (service account secrets).
4. **CRM Workflow Platforms (Freshsales):**
   - REST endpoints with token authentication governing structured business records (deals, accounts, contacts).

---

## 7. India-Market Procurement & Operational Suitability

Indian B2B SaaS buyers encounter material operational divergence between domestic and cross-border vendors:

| Dimension | Freshsales | Clay | Instantly | Pabbly Connect | Mixpanel |
|---|---|---|---|---|---|
| **INR Billing Available** | Confirmed | Unknown / USD only | Unknown / USD only | Confirmed | Unknown / USD only |
| **GST-Compliant Tax Invoice** | Confirmed (with GSTIN) | Unknown | Unknown | Confirmed (with GSTIN) | Unknown |
| **Contracting Entity** | Indian Operating Entity | US Corporation | US Corporation | Indian Legal Entity | US Corporation |
| **Local Support SLA** | 24x5 IST business hours | US EST hours | 24x7 email ticket | 24x5 IST business hours | 24x5 IST business hours |
| **Procurement Friction** | Low | High (RBI mandate/FX) | High (RBI mandate/FX) | Low | Moderate (Wire transfer) |

### Key Findings for Indian Buyers:
- **Domestic Compliance Advantage:** Both Freshworks and Magnet Brains provide direct INR billing with valid Indian GST tax invoices, allowing Indian enterprises to claim input tax credit (ITC) without foreign exchange friction or RBI recurring e-mandate failures.
- **Cross-Border FX Burden:** Clay, Instantly, and Mixpanel bill exclusively in USD via foreign payment gateways. Indian purchasers must manage foreign currency credit cards, cross-border payment limits, and potential withholding tax (TDS) complications without domestic GST relief.

---

## 8. Material Unknowns & Research Limitations

The following facts could not be established through public manual documentation and remain classified as unknowns:

1. **Volume Tier Pricing Beyond Standard Sliders:** Custom enterprise pricing for Clay (>50k credits/mo), Instantly (Enterprise volume), and Mixpanel (>100k MTUs) requires private sales negotiations and cannot be verified publicly.
2. **Indian Tax Handling on Foreign SaaS:** Whether Clay, Instantly, or Mixpanel have registered under India's OIDAR (Online Information Database Access and Retrieval) tax framework is not disclosed on their public pricing pages.
3. **Sub-processor Data Transit:** Detailed data residency routing (whether India customer data remains strictly in APAC data centers or transits US regions) is not fully documented on public marketing collateral.

---

## 9. Evidence Source Index

The 23 canonical evidence sources accessed across the 13 approved hostnames are indexed below:

| Source ID | Registered Hostname | URL | Accessed | Status |
|---|---|---|---|---|
| `src_batch1_freshworks_corporate` | `www.freshworks.com` | `https://www.freshworks.com/` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_freshsales_product` | `www.freshworks.com` | `https://www.freshworks.com/crm/sales/` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_freshsales_pricing` | `www.freshworks.com` | `https://www.freshworks.com/crm/sales/pricing/` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_freshsales_api` | `developer.freshsales.io` | `https://developer.freshsales.io/api/` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_freshworks_terms` | `www.freshworks.com` | `https://www.freshworks.com/terms/` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_clay_corporate` | `www.clay.com` | `https://www.clay.com/` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_clay_pricing` | `www.clay.com` | `https://www.clay.com/pricing` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_clay_developers` | `developers.clay.com` | `https://developers.clay.com` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_clay_terms` | `www.clay.com` | `https://www.clay.com/terms` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_clay_university` | `university.clay.com` | `https://university.clay.com` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_instantly_corporate` | `instantly.ai` | `https://instantly.ai` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_instantly_pricing` | `instantly.ai` | `https://instantly.ai/pricing` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_instantly_api` | `developer.instantly.ai` | `https://developer.instantly.ai/api-v2` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_instantly_terms` | `instantly.ai` | `https://instantly.ai/terms` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_pabbly_corporate` | `www.pabbly.com` | `https://www.pabbly.com/` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_pabbly_product` | `www.pabbly.com` | `https://www.pabbly.com/connect/` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_pabbly_pricing` | `www.pabbly.com` | `https://www.pabbly.com/connect/pricing/` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_pabbly_docs` | `docs.pabbly.com` | `https://docs.pabbly.com` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_pabbly_terms` | `www.pabbly.com` | `https://www.pabbly.com/terms-conditions/` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_mixpanel_corporate` | `mixpanel.com` | `https://mixpanel.com` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_mixpanel_pricing` | `mixpanel.com` | `https://mixpanel.com/pricing/` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_mixpanel_docs` | `docs.mixpanel.com` | `https://docs.mixpanel.com` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_mixpanel_terms` | `mixpanel.com` | `https://mixpanel.com/legal/terms-of-use/` | 2026-11-12 | `approved_manual_only` |

---

## 10. Research Limitations

This research artifact was compiled subject to the following structural limitations:
1. **Observation Window:** Facts reflect public pricing and documentation observed on **12 November 2026**. SaaS packaging evolves continuously, and pricing plans may change.
2. **Unauthenticated Observations:** Researchers did not complete live checkouts, purchase subscriptions, or configure production workspaces. Claims regarding checkout tax calculation rely strictly on published vendor documentation.
3. **No Performance or Latency Benchmarks:** No empirical throughput, API latency, or deliverability tests were conducted.

---

## 11. Brevo Exclusion & Legal Caveats

### 11.1 Brevo Exclusion Rationale
In Phase 1.2.2, Brevo's candidate hostnames (`www.brevo.com` and `developers.brevo.com`) were classified as `unknown` because the official Terms of Use page (`www.brevo.com/legal/termsofuse/`) could not be reliably accessed and verified. Under GeekyGadgets Intelligence governance rules, source permission cannot be assumed or inferred. Consequently:
- Brevo is strictly **excluded** from Batch 1 profiling.
- No partial profile, synthetic records, or placeholder entries were created.
- Brevo remains blocked until its terms of use can be formally inspected and approved.

### 11.2 Legal Notice Regarding Research Classifications
The designation `approved_manual_only` in [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md) is an **internal research operational constraint** governing human observation of publicly available web pages. It does **not** constitute an affirmative legal license, vendor endorsement, or waiver of copyright, trademark, or contractual restrictions. 

Vendors (notably Freshworks and Clay) include contractual clauses restricting customers from utilizing platform data for competitive intelligence. Because GeekyGadgets Intelligence accessed these pages as an unauthenticated public visitor without creating customer accounts or calling proprietary APIs, the application of customer restrictions remains an unresolved legal question. Consequently, all 54 claims in this report are designated `publication_status = "Internal only"` and require explicit editorial and legal review before any future public dissemination.
