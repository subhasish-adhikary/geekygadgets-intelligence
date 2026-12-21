# Phase 1.2.3: Batch 1 Manual Product Profiles and Research Report

**Document:** `docs/PHASE_1_2_3_BATCH_1_MANUAL_PRODUCT_PROFILES.md`  
**Milestone:** Phase 1.2.3 (Batch 1 Manual Product Profiling and Structured Research Dataset — Remediated)  
**Research Date:** 13 November 2026  
**Status:** Complete (Internal Research Draft — Not Approved for Public Release)  
**Repository:** `subhasish-adhikary/geekygadgets-intelligence`  
**Governing Documents:** [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md) & [`docs/RESEARCH_DATA_DICTIONARY.md`](./RESEARCH_DATA_DICTIONARY.md)  
**Machine-Readable Dataset:** `data/research/batch-1/`

---

## 1. Executive Summary

This report establishes the empirical, claim-level, machine-readable research dataset for five Batch 1 B2B Go-To-Market (GTM) software products within the GeekyGadgets Intelligence candidate universe.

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
- **Vendors:** 5 corporate entities evaluated (including multi-entity legal structures with documented jurisdictions, registered addresses, and evidence references)
- **Products:** 5 software tools profiled across canonical categories with material field evidence
- **Pricing Plans:** 44 granular pricing plan records (monthly, annual, volume slider tiers, and unbundled product lines)
- **Integrations:** 19 verified native, API, and webhook integration records (`Verified` / `Vendor-claimed`)
- **India Suitability:** 5 discrete multi-dimensional assessments covering all 8 required operational dimensions (supported by 40 field-level evidence claims)
- **Evidence Sources:** 25 canonical URLs across 11 active canonical hostnames (derived from 15 evaluated in Phase 1.2.2: 13 approved manual only, 2 Brevo unknown; 2 approved hostnames act as legacy redirectors)
- **Fact Claims:** 150 claim-level evidence records with verbatim excerpts ($\le 300$ characters) and strictly valid calendar dates

All 150 claim-level records carry `publication_status = "Internal only"`. This research is an internal baseline and is not cleared for commercial public release or front-end presentation.

---

## 2. Research Methodology

GeekyGadgets Intelligence adheres to a strict **public-source-first, evidence-before-claims** standard.

### 2.1 Evidentiary Principles
1. **Manual Public Observation:** Every fact was gathered through standard browser navigation of public-facing web pages (product overviews, pricing tables, developer documentation, and public legal agreements).
2. **Zero Automated Extraction:** No automated scrapers, headless browsers, DOM crawlers, page-hash pollers, or extraction scripts were used.
3. **Zero Authenticated Access:** No customer accounts, sandboxes, or trial workspaces were created. No API keys or tokens were provisioned, and zero API requests were executed.
4. **Zero PII Collection:** No employee, recruiter, customer, or executive personal data was recorded.
5. **Claim-Level Provenance:** Every synthesized statement is mapped to a discrete `evidence_id` in `data/research/batch-1/fact_evidence.json` referencing an exact registered source URL, field name, and verified excerpt of 300 characters or fewer.
6. **Explicit Uncertainty Handling:** Tax treatments and seat minimums are explicitly designated as `Unknown` or `null` unless explicitly documented in affirmative technical terms on public vendor pricing pages.

---

## 3. Scope & Source Restrictions

### 3.1 Hostname Assessment & Reconciliation (Phase 1.2.2 Baseline)
In Phase 1.2.2, 15 hostnames associated with Batch 1 were evaluated:
- **13 Approved Manual Only:** Hostnames where unauthenticated browser research is operationally permitted while automated extraction is restricted.
- **2 Unknown (Brevo):** `www.brevo.com` and `developers.brevo.com` (unverified terms; research prohibited).

### 3.2 Canonical Active Hostnames vs Redirectors
Of the 13 approved hostnames:
- **2 Legacy Redirectors:**
  - `docs.clay.com` (redirects to `university.clay.com` and `www.clay.com`)
  - `developer.mixpanel.com` (redirects to `docs.mixpanel.com`)
- **11 Canonical Active Source Hostnames:**
  1. `www.freshworks.com`
  2. `developer.freshsales.io`
  3. `www.clay.com`
  4. `university.clay.com`
  5. `developers.clay.com`
  6. `instantly.ai`
  7. `developer.instantly.ai`
  8. `www.pabbly.com`
  9. `docs.pabbly.com`
  10. `mixpanel.com`
  11. `docs.mixpanel.com`

All 25 canonical evidence sources accessed in this batch reside on these 11 active canonical hostnames.

| Product | Approved Hostnames Used | Operational Restrictions |
|---|---|---|
| **Freshsales** | `www.freshworks.com`<br>`developer.freshsales.io` | Public pages only; no account creation; zero API calls; unauthenticated visitor legal caveat preserved. |
| **Clay** | `www.clay.com`<br>`university.clay.com`<br>`developers.clay.com` | Public documentation and guides only; no workspace creation; no Marketplace Data extraction; competitive data service restriction preserved. |
| **Instantly** | `instantly.ai`<br>`developer.instantly.ai` | Public marketing/pricing/docs only; no mailbox connections; no Lead Finder scraping; subscriber terms caveat preserved. |
| **Pabbly Connect** | `www.pabbly.com`<br>`docs.pabbly.com` | Standard browser navigation only; no customer workflow access; webhook guide distinguished from public REST API; no bulk replication. |
| **Mixpanel** | `mixpanel.com`<br>`docs.mixpanel.com` | Public docs and pricing only; no project telemetry access; project-scoped API boundaries observed. |

---

## 4. Individual Product Profiles

---

### 4.1 Freshsales (CRM and Revenue Operations)

#### A. Vendor & Corporate Overview
- **Vendor ID:** `ven_freshworks`
- **Vendor Name:** Freshworks Inc.
- **Corporate Entities:** Publicly traded Delaware corporation (NASDAQ: FRSH) headquartered in San Mateo, California, USA, operating globally with registered operating subsidiaries including Freshworks Technologies India Pvt. Ltd. (Chennai, Tamil Nadu, India).
  - Parent Entity: `Freshworks Inc.`, San Mateo, California, USA (backed by `evd_batch1_freshworks_legal_us`).
  - Operating Entity: `Freshworks Technologies India Pvt. Ltd.`, Chennai, Tamil Nadu, India (backed by `evd_batch1_freshworks_legal_in`).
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
- **Product Description:** Cloud CRM platform delivering contact management, visual sales pipelines, predictive AI deal scoring, and built-in multichannel communication for B2B sales teams. (169 characters; backed by `evd_batch1_freshsales_desc`)
- **Primary Use Cases:**
  1. Lead and contact management
  2. Deal pipeline tracking
  3. Sales email and phone communication
  4. AI-assisted deal scoring (Freddy AI)
  5. Revenue forecasting (backed by `evd_batch1_freshsales_usecases`)
- **Target Customer Segments:** `Early-stage Startup`, `Growth / Scaleup`, `Mid-Market` (backed by `evd_batch1_freshsales_segments`)
- **Deployment Type:** `Cloud / SaaS` (backed by `evd_batch1_freshsales_deploy`)
- **API Status:** `Documented Public API` (backed by `evd_batch1_freshsales_api_stat`)
- **Free Plan Status:** `Available` (Perpetual free tier for up to 3 users; backed by `evd_batch1_freshsales_free_stat`)
- **Trial Status:** `Free Trial Available` (21-day self-serve trial, no credit card required; backed by `evd_batch1_freshsales_trial_stat`)

#### C. Packaging & Pricing Plans
Observed on canonical pricing URL `https://www.freshworks.com/crm/pricing/` (verified 2026-11-12; USD listed prices shown; regional INR pricing is also published domestically):

| Plan ID | Plan Name | Price (Listed) | Currency | Interval | Billing Basis | Min Seats | Documented Limits & Inclusions | Commitment | Tax Status | Evidence ID |
|---|---|---|---|---|---|---|---|---|---|---|
| `prc_freshsales_free` | Free | \$0.00 | USD | Monthly | Per User / Per Seat | `null` | Up to 3 users; basic contact/deal management, built-in chat, email, phone | None | Unknown | `evd_batch1_freshsales_prc_free` |
| `prc_freshsales_growth_monthly` | Growth (Monthly) | \$11.00 | USD | Monthly | Per User / Per Seat | `null` | Visual pipeline, 2k bot sessions/mo, AI contact scoring | None | Unknown | `evd_batch1_freshsales_prc_growth_mo` |
| `prc_freshsales_growth_annual` | Growth (Annual) | \$9.00 | USD | Annual | Per User / Per Seat | `null` | Visual pipeline, 2k bot sessions/mo; billed annually at \$108/user/yr | Annual | Unknown | `evd_batch1_freshsales_prc_growth_ann` |
| `prc_freshsales_pro_monthly` | Pro (Monthly) | \$47.00 | USD | Monthly | Per User / Per Seat | `null` | Multiple pipelines, sales sequences, time-based workflows, Freddy AI | None | Unknown | `evd_batch1_freshsales_prc_pro_mo` |
| `prc_freshsales_pro_annual` | Pro (Annual) | \$39.00 | USD | Annual | Per User / Per Seat | `null` | Multiple pipelines, sales sequences; billed annually at \$468/user/yr | Annual | Unknown | `evd_batch1_freshsales_prc_pro_ann` |
| `prc_freshsales_enterprise_monthly` | Enterprise (Monthly) | \$71.00 | USD | Monthly | Per User / Per Seat | `null` | Custom modules, AI forecasting, audit logs, dedicated account manager | None | Unknown | `evd_batch1_freshsales_prc_ent_mo` |
| `prc_freshsales_enterprise_annual` | Enterprise (Annual) | \$59.00 | USD | Annual | Per User / Per Seat | `null` | Custom modules, AI forecasting; billed annually at \$708/user/yr | Annual | Unknown | `evd_batch1_freshsales_prc_ent_ann` |

*Seat Minimum & Tax Status:* Freshsales does not document an explicit minimum seat threshold on paid plans on its public pricing overview, and the field is recorded as `null` rather than assuming a default of 1. Tax status is designated as `Unknown` because public marketing pricing does not disclose whether prices are inclusive or exclusive of local sales tax, VAT, or GST prior to checkout.

#### D. Feature & Usage Limitations
- **Sales Sequences:** Unavailable on Free and Growth tiers; requires Pro or Enterprise.
- **Workflow Automations:** Time-based automated actions restricted to Pro (up to 50 workflows) and Enterprise (up to 100 workflows).
- **Freddy AI:** Predictive deal insights and forecasting require Pro or Enterprise; basic contact scoring is provided on Growth.
- **Custom Modules:** Only available on the Enterprise tier.

#### E. API & Technical Integrations
- **Documented API:** Freshsales REST API (`https://developer.freshsales.io/api/`), using token-based header authentication (`Authorization: Token token=<api_key>`).
- **Native Integrations:**
  - `int_freshsales_gmail`: Google Workspace / Gmail (Bi-directional email/calendar sync, all tiers; backed by `evd_batch1_freshsales_int_gmail`).
  - `int_freshsales_outlook`: Microsoft 365 / Outlook (Bi-directional sync, all tiers; backed by `evd_batch1_freshsales_int_outlook`).
  - `int_freshsales_webhooks`: Outbound HTTP webhooks via sales workflow automations (Pro tier and above; backed by `evd_batch1_freshsales_int_webhooks`).
  - `int_freshsales_api_access`: Freshsales REST API (Bi-directional programmatic access, Growth and above; backed by `evd_batch1_freshsales_int_api`).

#### F. India-Market Suitability (Eight Dimensions)
1. **Legal Contracting Entity:** `Freshworks Technologies India Pvt. Ltd. (Domestic) / Freshworks Inc. (Cross-border)` (backed by `evd_batch1_freshsales_ind_entity`).
2. **INR Billing Status:** `confirmed` (Freshworks accepts direct payments in Indian Rupees via domestic payment gateways; backed by `evd_batch1_freshsales_ind_inr`).
3. **GST Invoice Status:** `confirmed` (Freshworks Technologies India Pvt. Ltd. provides compliant B2B tax invoices carrying the customer's GSTIN; backed by `evd_batch1_freshsales_ind_gst`).
4. **Support Region:** `India / APAC` (Substantial support engineering presence in Chennai and Bengaluru; backed by `evd_batch1_freshsales_ind_sreg`).
5. **Support Hours:** `24x5 IST business hours` (backed by `evd_batch1_freshsales_ind_shours`).
6. **India Data Coverage:** `Not applicable` (First-party CRM database; backed by `evd_batch1_freshsales_ind_data`).
7. **Data Residency Options:** `Unknown` (Freshworks maintains global AWS data centers; dedicated in-country India data residency for self-serve CRM is not guaranteed; backed by `evd_batch1_freshsales_ind_res`).
8. **Local Availability:** `Direct Indian Legal Entity` (Freshworks Technologies India Pvt. Ltd.; backed by `evd_batch1_freshsales_ind_loc`).

---

### 4.2 Clay (Prospecting and Enrichment)

#### A. Vendor & Corporate Overview
- **Vendor ID:** `ven_clay`
- **Vendor Name:** Clay Software, Inc.
- **Corporate Entities:** Venture-backed Delaware corporation with headquarters in New York, NY, USA.
  - Contracting Entity: `Clay Software, Inc.`, New York, NY, USA (backed by `evd_batch1_clay_legal_us`).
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
- **Product Description:** Data orchestration and waterfall enrichment platform combining 75+ data providers into a spreadsheet UI with automated AI research agents to source, enrich, and score outbound sales leads. (196 characters; backed by `evd_batch1_clay_desc`)
- **Primary Use Cases:**
  1. Waterfall contact enrichment
  2. Account and lead scoring
  3. Automated prospect research via AI (Claygent)
  4. CRM data cleansing and enrichment
  5. Personalized outbound message generation (backed by `evd_batch1_clay_usecases`)
- **Target Customer Segments:** `Early-stage Startup`, `Growth / Scaleup`, `Mid-Market`, `Agency` (backed by `evd_batch1_clay_segments`)
- **Deployment Type:** `Cloud / SaaS` (backed by `evd_batch1_clay_deploy`)
- **API Status:** `Documented Public API` (Public API & CLI at `developers.clay.com`; backed by `evd_batch1_clay_api_stat`)
- **Free Plan Status:** `Available` (100 credits/month perpetual allowance; backed by `evd_batch1_clay_free_stat`)
- **Trial Status:** `Free Trial Available` (14-day Pro trial available; backed by `evd_batch1_clay_trial_stat`)

#### C. Packaging Architecture: Actions vs Data Credits & Documentation Reconciliation
Manual cross-examination of Clay's official public documentation reveals material divergence between the marketing pricing table and technical FAQs:

1. **Actions vs Data Credits (Dual Metering System):**
   - **Actions:** Measure platform execution, table computation, formula evaluation, CRM writeback, and AI prompt execution.
     - Launch: 15,000 Actions/month.
     - Growth: 40,000 Actions/month.
     - Actions reset every billing cycle and do not roll over.
   - **Data Credits:** Dedicated currency consumed when purchasing third-party data from Clay's 75+ enrichment providers (emails, mobile phone numbers, company signals).
     - Launch: 2,500 Data Credits/month.
     - Growth: 6,000 Data Credits/month.
     - Unused Data Credits can roll over up to 2x the monthly credit allowance.
   - **Bring Your Own Key (BYOK):** Using external provider API keys eliminates Data Credit costs, but still consumes 1 platform Action.

2. **Reconciliation of Conflicting Official Sources:**
   - **Marketing Pricing Page (`/pricing`):** Lists plans as *Starter* (\$149/mo monthly, \$134/mo annual, 2k credits), *Explorer* (\$349/mo monthly, \$314/mo annual, 10k credits), and *Pro* (\$800/mo monthly, \$720/mo annual, 25k credits).
   - **Technical FAQs (`/faq/how-much-does-it-cost` & `/faq/what-features-are-included-in-the-new-plans`):** Document restructured plans named *Launch* (starting at \$185/mo monthly, \$167/mo annual, 15k Actions + 2.5k Data Credits) and *Growth* (starting at \$495/mo monthly, \$446/mo annual, 40k Actions + 6k Data Credits).
   - **Classification Rule:** Because official vendor sources provide mutually conflicting pricing tiers and credit mechanics, paid self-serve plans are conservatively recorded as `pricing_status: "Requires verification"` with `listed_price: null`. The Free tier (\$0.00, 100 credits/mo) and Enterprise plan remain firmly validated.

| Plan ID | Plan Name | Price (Listed) | Currency | Interval | Billing Basis | Min Seats | Documented Limits & Inclusions | Commitment | Tax Status | Status | Evidence ID |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prc_clay_free` | Free | \$0.00 | USD | Monthly | Per Volume / Usage Metric | `null` | 100 credits/mo, unlimited seats, 75+ enrichment tools | None | Unknown | Publicly listed | `evd_batch1_clay_prc_free` |
| `prc_clay_starter_monthly` | Starter / Launch (Monthly) | `null` | USD | Monthly | Per Volume / Usage Metric | `null` | Conflicting sources: pricing page shows Starter at \$149/mo; FAQ shows Launch at \$185/mo (15k Actions + 2.5k Data Credits) | None | Unknown | Requires verification | `evd_batch1_clay_prc_starter_mo` |
| `prc_clay_starter_annual` | Starter / Launch (Annual) | `null` | USD | Annual | Per Volume / Usage Metric | `null` | Conflicting sources: pricing page shows Starter at \$134/mo (\$1,608/yr); FAQ shows Launch at \$167/mo (\$2,004/yr) | Annual | Unknown | Requires verification | `evd_batch1_clay_prc_starter_ann` |
| `prc_clay_explorer_monthly` | Explorer / Growth (Monthly) | `null` | USD | Monthly | Per Volume / Usage Metric | `null` | Conflicting sources: pricing page shows Explorer at \$349/mo; FAQ shows Growth at \$495/mo (40k Actions + 6k Data Credits) | None | Unknown | Requires verification | `evd_batch1_clay_prc_explorer_mo` |
| `prc_clay_explorer_annual` | Explorer / Growth (Annual) | `null` | USD | Annual | Per Volume / Usage Metric | `null` | Conflicting sources: pricing page shows Explorer at \$314/mo (\$3,768/yr); FAQ shows Growth at \$446/mo (\$5,352/yr) | Annual | Unknown | Requires verification | `evd_batch1_clay_prc_explorer_ann` |
| `prc_clay_pro_monthly` | Pro (Monthly) | `null` | USD | Monthly | Per Volume / Usage Metric | `null` | Pricing page shows Pro at \$800/mo (25k credits); FAQ indicates tier restructuring with variable add-ons | None | Unknown | Requires verification | `evd_batch1_clay_prc_pro_mo` |
| `prc_clay_pro_annual` | Pro (Annual) | `null` | USD | Annual | Per Volume / Usage Metric | `null` | Pricing page shows Pro at \$720/mo (\$8,640/yr, 25k credits); FAQ indicates tier restructuring with variable add-ons | Annual | Unknown | Requires verification | `evd_batch1_clay_prc_pro_ann` |
| `prc_clay_enterprise` | Enterprise | `null` | USD | Annual | Custom | `null` | Custom Actions and Data Credits, SOC 2 Type II, SSO/SAML, dedicated CSM | Annual | Unknown | Custom / quote-based | `evd_batch1_clay_prc_ent` |

*Seat Minimum & Tax Status:* Minimum seats is `null` (unlimited seats on all tiers). Tax status is `Unknown`.

#### D. API & Technical Integrations
- **Documented API:** Public REST API and CLI (`developers.clay.com`), authenticated via workspace API keys (`X-Clay-Api-Key`).
- **Native Integrations:**
  - `int_clay_hubspot`: HubSpot CRM (Bi-directional contact import and data writeback, all paid tiers; backed by `evd_batch1_clay_int_hubspot`).
  - `int_clay_salesforce`: Salesforce CRM (Bi-directional enrichment sync, Pro tier and above; backed by `evd_batch1_clay_int_salesforce`).
  - `int_clay_smartlead`: Smartlead (Outbound campaign lead export, all tiers; backed by `evd_batch1_clay_int_smartlead`).
  - `int_clay_webhooks`: Bi-directional HTTP webhooks (Explorer tier and above; backed by `evd_batch1_clay_int_webhooks`).
  - `int_clay_api_access`: Clay Developer API (Bi-directional programmatic access, Explorer/Growth and above; backed by `evd_batch1_clay_int_api`).

#### E. India-Market Suitability (Eight Dimensions)
1. **Legal Contracting Entity:** `Clay Software, Inc. (Delaware)` (backed by `evd_batch1_clay_ind_entity`).
2. **INR Billing Status:** `unknown` (Pricing is listed strictly in USD; payment processed via Stripe with international cards; backed by `evd_batch1_clay_ind_inr`).
3. **GST Invoice Status:** `unknown` (No self-serve Indian GSTIN collection or tax invoice mechanism documented on public pricing; backed by `evd_batch1_clay_ind_gst`).
4. **Support Region:** `US-East & Europe` (New York headquarters; backed by `evd_batch1_clay_ind_sreg`).
5. **Support Hours:** `US business hours (EST)` (backed by `evd_batch1_clay_ind_shours`).
6. **India Data Coverage:** `Moderate (Global aggregation with India samples)` (Aggregates global vendors indexing Indian tech/IT firms, but lacks direct Indian registrar/MCA filings; backed by `evd_batch1_clay_ind_data`).
7. **Data Residency Options:** `None / US data centers only` (Customer data is hosted in US data centers; in-country Indian data residency is not supported; backed by `evd_batch1_clay_ind_res`).
8. **Local Availability:** `Cross-border SaaS (Foreign Entity)` (Clay Software, Inc., Delaware entity; backed by `evd_batch1_clay_ind_loc`).

---

### 4.3 Instantly (Sales Engagement and Outbound)

#### A. Vendor & Corporate Overview
- **Vendor ID:** `ven_instantly`
- **Vendor Name:** Instantly Technologies Inc.
- **Corporate Entities:** Venture-backed Delaware corporation operating in San Francisco, California, USA.
  - Contracting Entity: `Instantly Technologies Inc.`, San Francisco, CA, USA (backed by `evd_batch1_instantly_legal_us`).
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
- **Product Description:** Sales engagement and cold email outreach platform featuring unlimited sender account connections, automated email warmup, deliverability monitoring, and built-in B2B lead finder credits. (197 characters; backed by `evd_batch1_instantly_desc`)
- **Primary Use Cases:**
  1. Multi-inbox cold email campaigns
  2. Automated email deliverability warmup
  3. Sales pipeline lead management
  4. B2B contact list sourcing via Lead Finder
  5. Unified master inbox for reply handling (backed by `evd_batch1_instantly_usecases`)
- **Target Customer Segments:** `Early-stage Startup`, `Growth / Scaleup`, `Agency` (backed by `evd_batch1_instantly_segments`)
- **Deployment Type:** `Cloud / SaaS` (backed by `evd_batch1_instantly_deploy`)
- **API Status:** `Documented Public API` (REST API v2 at `developer.instantly.ai/api-v2`; backed by `evd_batch1_instantly_api_stat`)
- **Free Plan Status:** `Unavailable` (No perpetual free tier; 14-day free trial offered; backed by `evd_batch1_instantly_free_stat`)
- **Trial Status:** `Free Trial Available` (14-day trial with email sending quota; backed by `evd_batch1_instantly_trial_stat`)

#### C. Packaging Architecture: Outreach vs Credits
Observed on `https://instantly.ai/pricing` and verified against `https://help.instantly.ai/` (verified 2026-11-12). Instantly divides its pricing into two discrete product families:

##### 1. Outreach (Sending & Warmup Subscription Plans)
Infrastructure for multi-inbox cold outreach, inbox rotation, and automated deliverability warmup:

| Plan ID | Plan Name | Price (Listed) | Currency | Interval | Billing Basis | Min Seats | Documented Limits & Inclusions | Commitment | Tax Status | Evidence ID |
|---|---|---|---|---|---|---|---|---|---|---|
| `prc_instantly_growth_monthly` | Growth (Monthly) | \$47.00 | USD | Monthly | Per Volume / Usage Metric | `null` | Unlimited accounts, 1,000 active leads/contacts, 5,000 emails/mo, email warmup | None | Unknown | `evd_batch1_instantly_prc_gw_mo` |
| `prc_instantly_growth_annual` | Growth (Annual) | \$37.60 | USD | Annual | Per Volume / Usage Metric | `null` | Unlimited accounts, 1,000 active leads, 5,000 emails/mo; billed annually at \$451.20/yr | Annual | Unknown | `evd_batch1_instantly_prc_gw_ann` |
| `prc_instantly_hypergrowth_monthly` | Hypergrowth (Monthly) | \$97.00 | USD | Monthly | Per Volume / Usage Metric | `null` | Unlimited accounts, 25,000 active leads, 100,000 emails/mo, warmup, CRM included | None | Unknown | `evd_batch1_instantly_prc_hg_mo` |
| `prc_instantly_hypergrowth_annual` | Hypergrowth (Annual) | \$77.60 | USD | Annual | Per Volume / Usage Metric | `null` | Unlimited accounts, 25k leads, 100k emails/mo; billed annually at \$931.20/yr | Annual | Unknown | `evd_batch1_instantly_prc_hg_ann` |
| `prc_instantly_lightspeed_monthly` | Light Speed (Monthly) | \$358.00 | USD | Monthly | Per Volume / Usage Metric | `null` | Unlimited accounts, 100,000 active leads, 500,000 emails/mo, SISR deliverability system | None | Unknown | `evd_batch1_instantly_prc_ls_mo` |
| `prc_instantly_lightspeed_annual` | Light Speed (Annual) | \$286.30 | USD | Annual | Per Volume / Usage Metric | `null` | Unlimited accounts, 100k leads, 500k emails/mo; billed annually at \$3,435.60/yr | Annual | Unknown | `evd_batch1_instantly_prc_ls_ann` |
| `prc_instantly_enterprise` | Enterprise | `null` | USD | Annual | Custom | `null` | Custom lead/email quotas, dedicated CSM, custom domain setup | Annual | Unknown | `evd_batch1_instantly_prc_ent` |

##### 2. Credits (Lead Finder B2B Database Plans)
Unbundled B2B contact data subscriptions for lead sourcing and waterfall email verification:

| Plan ID | Plan Name | Price (Listed) | Currency | Interval | Billing Basis | Min Seats | Documented Limits & Inclusions | Commitment | Tax Status | Evidence ID |
|---|---|---|---|---|---|---|---|---|---|---|
| `prc_instantly_leads_growth_monthly` | Growth Credits (Monthly) | \$47.00 | USD | Monthly | Per Volume / Usage Metric | `null` | 1,500 verified lead credits/month, advanced filters, waterfall email verification | None | Unknown | `evd_batch1_instantly_prc_lgw_mo` |
| `prc_instantly_leads_growth_annual` | Growth Credits (Annual) | \$37.60 | USD | Annual | Per Volume / Usage Metric | `null` | 1,500 verified lead credits/mo; billed annually at \$451.20/yr | Annual | Unknown | `evd_batch1_instantly_prc_lgw_ann` |
| `prc_instantly_leads_supersonic_monthly` | Supersonic Credits (Monthly) | \$97.00 | USD | Monthly | Per Volume / Usage Metric | `null` | 5,000 verified lead credits/month, advanced filters, waterfall email verification | None | Unknown | `evd_batch1_instantly_prc_lss_mo` |
| `prc_instantly_leads_supersonic_annual` | Supersonic Credits (Annual) | \$77.60 | USD | Annual | Per Volume / Usage Metric | `null` | 5,000 verified lead credits/mo; billed annually at \$931.20/yr | Annual | Unknown | `evd_batch1_instantly_prc_lss_ann` |
| `prc_instantly_leads_hyper_monthly` | Hyper Credits (Monthly) | \$197.00 | USD | Monthly | Per Volume / Usage Metric | `null` | 10,000 verified lead credits/month, advanced filters, waterfall email verification | None | Unknown | `evd_batch1_instantly_prc_lhyp_mo` |
| `prc_instantly_leads_hyper_annual` | Hyper Credits (Annual) | \$157.60 | USD | Annual | Per Volume / Usage Metric | `null` | 10,000 verified lead credits/mo; billed annually at \$1,891.20/yr | Annual | Unknown | `evd_batch1_instantly_prc_lhyp_ann` |
| `prc_instantly_leads_enterprise` | Enterprise Credits | `null` | USD | Annual | Custom | `null` | Custom bulk verified lead volume, dedicated account manager | Annual | Unknown | `evd_batch1_instantly_prc_lent` |

*Pricing Corrections & Observations:* Previous draft profiles cited Growth Monthly at \$37/mo, which confounded the annual effective rate with monthly list pricing. The verified monthly list price is \$47/mo for Growth, with annual billing offering a 20% discount to \$37.60/mo (\$451.20/yr). Minimum seats is `null` (unlimited inboxes and team members). Tax status is `Unknown`.

#### D. API & Technical Integrations
- **Documented API:** Instantly REST API v2 (`developer.instantly.ai/api-v2`), utilizing Bearer token authentication.
- **Native Integrations:**
  - `int_instantly_api`: Instantly REST API v2 (Bi-directional programmatic access, Hypergrowth+; backed by `evd_batch1_instantly_int_api`).
  - `int_instantly_webhooks`: Outbound HTTP webhooks (Dispatches events on email sent, opened, clicked, replied; backed by `evd_batch1_instantly_int_webhooks`).
  - `int_instantly_hubspot`: HubSpot CRM (Vendor-claimed on /pricing; directionality and trigger_model Unknown pending registered connector docs; backed by `evd_batch1_instantly_int_hubspot`).

#### E. India-Market Suitability (Eight Dimensions)
1. **Legal Contracting Entity:** `Instantly Technologies Inc. (Delaware)` (backed by `evd_batch1_instantly_ind_entity`).
2. **INR Billing Status:** `unknown` (Billed in USD via Stripe; no INR payment gateway option; backed by `evd_batch1_instantly_ind_inr`).
3. **GST Invoice Status:** `unknown` (No Indian GSTIN capture or B2B tax invoice mechanism published; backed by `evd_batch1_instantly_ind_gst`).
4. **Support Region:** `Global` (Distributed remote customer support team; backed by `evd_batch1_instantly_ind_sreg`).
5. **Support Hours:** `24x7 email ticket` (Email ticket and web chat support; backed by `evd_batch1_instantly_ind_shours`).
6. **India Data Coverage:** `Not applicable` (Outbound outreach infrastructure platform; backed by `evd_batch1_instantly_ind_data`).
7. **Data Residency Options:** `None / US data centers only` (All sending infrastructure and customer data are hosted on US-based cloud servers; backed by `evd_batch1_instantly_ind_res`).
8. **Local Availability:** `Cross-border SaaS (Foreign Entity)` (Instantly Technologies Inc., US entity; backed by `evd_batch1_instantly_ind_loc`).

---

### 4.4 Pabbly Connect (Workflow Automation)

#### A. Vendor & Corporate Overview
- **Vendor ID:** `ven_magnet_brains`
- **Vendor Name:** Magnet Brains Software Technology Pvt. Ltd.
- **Corporate Entities:** Privately held, bootstrapped software group operating through two discrete legal entities:
  - Operating Entity: `Magnet Brains Software Technology Pvt. Ltd.`, incorporated in Bhopal, Madhya Pradesh, India (backed by `evd_batch1_pabbly_legal_in`).
  - Contracting Entity: `MagnetBrains LLC`, registered at 16192 Coastal Hwy, Lewes, DE 19958, USA (backed by `evd_batch1_pabbly_legal_us`).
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
- **Product Description:** Cloud integration and workflow automation platform enabling users to connect disparate web apps via automated multi-step workflows, webhooks, and routers with no task charges for internal steps. (199 characters; backed by `evd_batch1_pabbly_desc`)
- **Primary Use Cases:**
  1. Multi-step app workflow automation
  2. Webhook data ingestion and routing
  3. Lead data synchronization between marketing tools and CRMs
  4. Automated billing and invoicing triggers
  5. E-commerce order event processing (backed by `evd_batch1_pabbly_usecases`)
- **Target Customer Segments:** `Early-stage Startup`, `Growth / Scaleup`, `Agency` (backed by `evd_batch1_pabbly_segments`)
- **Deployment Type:** `Cloud / SaaS` (backed by `evd_batch1_pabbly_deploy`)
- **API Status:** `No API / Undocumented` (Developer documentation at `docs.pabbly.com` guides webhook setup and custom connector development; backed by `evd_batch1_pabbly_api_stat`)
- **Free Plan Status:** `Available` (100 tasks/month perpetual free tier; backed by `evd_batch1_pabbly_free_stat`)
- **Trial Status:** `Free Trial Available` (Free tier provides immediate evaluation; backed by `evd_batch1_pabbly_trial_stat`)

#### C. Packaging Architecture: Internal vs External Tasks & Promotional Deals
Observed on `https://www.pabbly.com/connect/pricing/` (verified 2026-11-12; USD listed prices shown; direct INR pricing also offered domestically):

1. **Zero-Debit Internal Tasks:** Unlike competing iPaaS platforms, Pabbly Connect does **not consume task quotas for internal operations** (e.g. Filters, Routers, Formatters, Delay, Data Forwarder, Math operations). Tasks are debited strictly when executing actions on external third-party software.
2. **Promotional Lifetime Offers:** Pabbly Connect frequently advertises one-time "Lifetime Deals" (LTDs) across separate landing pages (e.g. \$249 to \$699 one-time payment for perpetual task allowances). In this research dataset, we track standard recurring subscription tiers while documenting promotional variants as a contextual note.

| Plan ID | Plan Name | Price (Listed) | Currency | Interval | Billing Basis | Min Seats | Documented Limits & Inclusions | Commitment | Tax Status | Evidence ID |
|---|---|---|---|---|---|---|---|---|---|---|
| `prc_pabbly_free` | Free | \$0.00 | USD | Monthly | Per Volume / Usage Metric | `null` | 100 tasks/month, unlimited workflows, free internal tasks (filters, routers, formatters) | None | Unknown | `evd_batch1_pabbly_prc_free` |
| `prc_pabbly_standard_monthly` | Standard (Monthly) | \$19.00 | USD | Monthly | Per Volume / Usage Metric | `null` | 12,000 tasks/month, unlimited workflows, free internal tasks | None | Unknown | `evd_batch1_pabbly_prc_std_mo` |
| `prc_pabbly_standard_annual` | Standard (Annual) | \$16.00 | USD | Annual | Per Volume / Usage Metric | `null` | 12,000 tasks/month, unlimited workflows; billed annually at \$192/yr | Annual | Unknown | `evd_batch1_pabbly_prc_std_ann` |
| `prc_pabbly_pro_monthly` | Pro (Monthly) | \$39.00 | USD | Monthly | Per Volume / Usage Metric | `null` | 24,000 tasks/month, unlimited workflows, free internal tasks, multi-step calls | None | Unknown | `evd_batch1_pabbly_prc_pro_mo` |
| `prc_pabbly_pro_annual` | Pro (Annual) | \$33.00 | USD | Annual | Per Volume / Usage Metric | `null` | 24,000 tasks/month, unlimited workflows; billed annually at \$396/yr | Annual | Unknown | `evd_batch1_pabbly_prc_pro_ann` |
| `prc_pabbly_ultimate_monthly` | Ultimate (Monthly) | \$79.00 | USD | Monthly | Per Volume / Usage Metric | `null` | 50,000 tasks/month, unlimited workflows, free internal tasks, auto-retry, email notification | None | Unknown | `evd_batch1_pabbly_prc_ult_mo` |
| `prc_pabbly_ultimate_annual` | Ultimate (Annual) | \$66.00 | USD | Annual | Per Volume / Usage Metric | `null` | 50,000 tasks/month, unlimited workflows; billed annually at \$792/yr | Annual | Unknown | `evd_batch1_pabbly_prc_ult_ann` |

*Seat Minimum & Tax Status:* Minimum seats is `null`. Tax treatment is designated as `Unknown` on public USD marketing pages (though Indian checkout provides domestic GST billing).

#### D. API & Technical Integrations
- **API Status:** No standalone public REST API for workflow management.
- **Webhook Capabilities:** Comprehensive inbound and outbound webhook support (`docs.pabbly.com`), serving as the primary real-time integration mechanism.
- **Native Integrations:**
  - `int_pabbly_webhooks`: Universal Inbound/Outbound Webhooks (All tiers; backed by `evd_batch1_pabbly_int_webhooks`).
  - `int_pabbly_googlesheets`: Google Sheets (Bi-directional row trigger and writeback, all tiers; backed by `evd_batch1_pabbly_int_googlesheets`).
  - `int_pabbly_razorpay`: Razorpay (Native inbound payment event trigger, all tiers; backed by `evd_batch1_pabbly_int_razorpay`).

#### E. India-Market Suitability (Eight Dimensions)
1. **Legal Contracting Entity:** `Magnet Brains Software Technology Pvt. Ltd. (Domestic) / MagnetBrains LLC (International)` (backed by `evd_batch1_pabbly_ind_entity`).
2. **INR Billing Status:** `confirmed` (Direct domestic INR payment via UPI, net banking, and Indian debit/credit cards; backed by `evd_batch1_pabbly_ind_inr`).
3. **GST Invoice Status:** `confirmed` (Magnet Brains Software Technology Pvt. Ltd. issues valid GST-compliant tax invoices with buyer GSTIN; backed by `evd_batch1_pabbly_ind_gst`).
4. **Support Region:** `India / APAC` (Headquartered in Bhopal, India; backed by `evd_batch1_pabbly_ind_sreg`).
5. **Support Hours:** `24x5 IST business hours` (backed by `evd_batch1_pabbly_ind_shours`).
6. **India Data Coverage:** `Not applicable` (Workflow orchestration iPaaS; backed by `evd_batch1_pabbly_ind_data`).
7. **Data Residency Options:** `Unknown` (Infrastructure runs on AWS/cloud hosting; dedicated domestic in-country data residency is not documented on public terms; backed by `evd_batch1_pabbly_ind_res`).
8. **Local Availability:** `Direct Indian Legal Entity` (Magnet Brains Software Technology Pvt. Ltd.; backed by `evd_batch1_pabbly_ind_loc`).

---

### 4.5 Mixpanel (Analytics and Attribution)

#### A. Vendor & Corporate Overview
- **Vendor ID:** `ven_mixpanel`
- **Vendor Name:** Mixpanel, Inc.
- **Corporate Entities:** Venture-backed Delaware corporation headquartered in San Francisco, California, USA.
  - Contracting Entity: `Mixpanel, Inc.`, San Francisco, CA, USA (backed by `evd_batch1_mixpanel_legal_us`).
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
- **Product Description:** Product analytics platform enabling engineering, product, and growth teams to track user interactions, analyze retention funnels, build behavioural cohorts, and test conversion impact across web and mobile applications. (217 characters; backed by `evd_batch1_mixpanel_desc`)
- **Primary Use Cases:**
  1. User journey and funnel conversion analysis
  2. Cohort retention and churn tracking
  3. Feature adoption measurement
  4. Session replay and qualitative product analysis
  5. A/B test impact analysis (backed by `evd_batch1_mixpanel_usecases`)
- **Target Customer Segments:** `Early-stage Startup`, `Growth / Scaleup`, `Mid-Market`, `Enterprise` (backed by `evd_batch1_mixpanel_segments`)
- **Deployment Type:** `Cloud / SaaS` (backed by `evd_batch1_mixpanel_deploy`)
- **API Status:** `Documented Public API` (Ingestion, Query, and Raw Export APIs at `docs.mixpanel.com`; backed by `evd_batch1_mixpanel_api_stat`)
- **Free Plan Status:** `Available` (Free tier for up to 1,000,000 monthly events or 1,000 monthly tracked users; backed by `evd_batch1_mixpanel_free_stat`)
- **Trial Status:** `Free Trial Available` (Self-serve signup into Free tier with Growth feature trials; backed by `evd_batch1_mixpanel_trial_stat`)

#### C. Packaging Architecture: Event-Volume Modeling, MEUs & Feature Flags
Observed on `https://mixpanel.com/pricing/` (verified 2026-11-12; USD listed prices shown):

1. **Free Plan Allowance Reconfirmed:** Mixpanel's Free plan includes up to **1,000,000 (1M) monthly events**, 10k session replays/month, 1k Monthly Experiment Users (MEUs)/month, 10 active feature flags, core reports, and unlimited historical data retention. Earlier draft reports citing 20M events were corrected; 20 million events represents the upper boundary of the self-serve Growth volume slider.
2. **Growth Plan Volume Model:** Mixpanel charges based on monthly event volume rather than user seats. Growth baseline starts at 10,000 events (\$28/mo monthly / \$20/mo annual at \$240/yr), including 20k free session replays/mo, 5k MEUs/mo, and 50 active feature flags. The volume slider scales continuously up to 20M events, with sample volume points documented below:

| Plan ID | Plan Name | Price (Listed) | Currency | Interval | Billing Basis | Min Seats | Documented Limits & Inclusions | Commitment | Tax Status | Evidence ID |
|---|---|---|---|---|---|---|---|---|---|---|
| `prc_mixpanel_free` | Free | \$0.00 | USD | Monthly | Per Volume / Usage Metric | `null` | Up to 1,000,000 monthly events, 10k session replays/mo, 1k MEUs/mo, 10 active feature flags, core reports, unlimited data history | None | Unknown | `evd_batch1_mixpanel_prc_free` |
| `prc_mixpanel_growth_baseline_monthly` | Growth (10k Monthly) | \$28.00 | USD | Monthly | Per Volume / Usage Metric | `null` | 10,000 monthly events baseline slider tier, 20k free session replays/mo, 5k MEUs/mo, 50 active feature flags, custom alerts, saved reports | None | Unknown | `evd_batch1_mixpanel_prc_gw_base_mo` |
| `prc_mixpanel_growth_baseline_annual` | Growth (10k Annual) | \$20.00 | USD | Annual | Per Volume / Usage Metric | `null` | 10,000 monthly events baseline (billed annually at \$240/yr), 20k free session replays/mo, 5k MEUs/mo, 50 active feature flags | Annual | Unknown | `evd_batch1_mixpanel_prc_gw_base_ann` |
| `prc_mixpanel_growth_100k_monthly` | Growth (100k Monthly) | \$42.00 | USD | Monthly | Per Volume / Usage Metric | `null` | 100,000 monthly events volume slider tier, 20k session replays/mo, 5k MEUs/mo, 50 feature flags | None | Unknown | `evd_batch1_mixpanel_prc_gw_100k_mo` |
| `prc_mixpanel_growth_100k_annual` | Growth (100k Annual) | \$30.00 | USD | Annual | Per Volume / Usage Metric | `null` | 100,000 monthly events (billed annually at \$360/yr), 20k session replays/mo, 5k MEUs/mo, 50 feature flags | Annual | Unknown | `evd_batch1_mixpanel_prc_gw_100k_ann` |
| `prc_mixpanel_growth_1m_monthly` | Growth (1M Monthly) | \$125.00 | USD | Monthly | Per Volume / Usage Metric | `null` | 1,000,000 monthly events volume slider tier, 20k session replays/mo, 5k MEUs/mo, 50 feature flags | None | Unknown | `evd_batch1_mixpanel_prc_gw_1m_mo` |
| `prc_mixpanel_growth_1m_annual` | Growth (1M Annual) | \$88.00 | USD | Annual | Per Volume / Usage Metric | `null` | 1,000,000 monthly events (billed annually at \$1,056/yr), 20k session replays/mo, 5k MEUs/mo, 50 feature flags | Annual | Unknown | `evd_batch1_mixpanel_prc_gw_1m_ann` |
| `prc_mixpanel_enterprise` | Enterprise | `null` | USD | Annual | Custom | `null` | Custom volume (>20M events); automated data pipelines, custom session replays, custom MEU volumes, SSO/SAML, SLA | Annual | Unknown | `evd_batch1_mixpanel_prc_ent` |

*Seat Minimum & Tax Status:* Minimum seats is `null` (unlimited collaborators on paid plans). Tax status is `Unknown`.

#### D. API & Technical Integrations
- **Documented API:**
  - Ingestion API: HTTP POST endpoints for event batches (`https://docs.mixpanel.com`).
  - Query & JQL API: Programmatic analytical querying using service account credentials.
  - Raw Data Export API: High-throughput raw event stream dump for external data warehouses.
- **Native Integrations:**
  - `int_mixpanel_ingestion_api`: Inbound Event Ingestion API (All tiers; backed by `evd_batch1_mixpanel_int_ingestion`).
  - `int_mixpanel_export_api`: Outbound Raw Data Export API (All tiers; backed by `evd_batch1_mixpanel_int_export`).
  - `int_mixpanel_snowflake`: Snowflake Warehouse Connector (Enterprise or add-on; backed by `evd_batch1_mixpanel_int_snowflake`).
  - `int_mixpanel_slack`: Slack anomaly notifications and metric digests (All tiers; backed by `evd_batch1_mixpanel_int_slack`).

#### E. India-Market Suitability (Eight Dimensions)
1. **Legal Contracting Entity:** `Mixpanel, Inc. (Delaware)` (backed by `evd_batch1_mixpanel_ind_entity`).
2. **INR Billing Status:** `unknown` (Billed strictly in USD via international card or wire transfer; backed by `evd_batch1_mixpanel_ind_inr`).
3. **GST Invoice Status:** `unknown` (No Indian GSTIN collection or tax invoice mechanism documented on public pricing; backed by `evd_batch1_mixpanel_ind_gst`).
4. **Support Region:** `Global` (Offices in San Francisco, New York, London, Singapore; APAC coverage delivered from Singapore; backed by `evd_batch1_mixpanel_ind_sreg`).
5. **Support Hours:** `24x5 IST business hours` (backed by `evd_batch1_mixpanel_ind_shours`).
6. **India Data Coverage:** `Not applicable` (First-party product telemetry platform; backed by `evd_batch1_mixpanel_ind_data`).
7. **Data Residency Options:** `None / US and EU residency options only` (Mixpanel offers US and EU data residency options; Indian in-country data residency is not supported; backed by `evd_batch1_mixpanel_ind_res`).
8. **Local Availability:** `Cross-border SaaS (Foreign Entity)` (Mixpanel, Inc., US Delaware corporation; backed by `evd_batch1_mixpanel_ind_loc`).

---

## 5. Comparative Pricing & Packaging Analysis

| Dimension | Freshsales | Clay | Instantly | Pabbly Connect | Mixpanel |
|---|---|---|---|---|---|
| **Primary Pricing Metric** | Per User / Seat | Per Volume (Actions & Data Credits) | Per Volume (Leads / Emails) | Per Volume (Tasks) | Per Volume (Events / MTUs) |
| **Self-Serve Free Tier** | Yes (Up to 3 users) | Yes (100 credits/mo) | No (14-day trial only) | Yes (100 tasks/mo) | Yes (1,000,000 events/mo) |
| **Lowest Paid Tier (Monthly)** | \$11 / user / mo | Requires verification (Conflicting FAQs) | \$47 / mo (Outreach Growth) | \$19 / mo | \$28 / mo (10k events) |
| **Lowest Paid Tier (Annual)** | \$9 / user / mo (\$108/yr) | Requires verification (Conflicting FAQs) | \$37.60 / mo (\$451.20/yr) | \$16 / mo (\$192/yr) | \$20 / mo (\$240/yr) |
| **Seat License Enforcement** | Per user license | Unlimited seats | Unlimited accounts/seats | Single/team login | Unlimited seats on paid |
| **Tax Transparency on Web** | Unknown (exclusive at checkout) | Unknown | Unknown | Unknown | Unknown |
| **Documented Minimum Seats** | `null` (None documented) | `null` (None documented) | `null` (None documented) | `null` (None documented) | `null` (None documented) |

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

## 7. India-Market Procurement & Operational Suitability (Eight-Dimension Synthesis)

Indian B2B SaaS buyers encounter material operational divergence between domestic and cross-border vendors:

| Dimension | Freshsales | Clay | Instantly | Pabbly Connect | Mixpanel |
|---|---|---|---|---|---|
| **1. Legal Contracting Entity** | Freshworks Tech India / Freshworks Inc. | Clay Software, Inc. (Delaware) | Instantly Technologies Inc. (Delaware) | Magnet Brains Tech / MagnetBrains LLC | Mixpanel, Inc. (Delaware) |
| **2. INR Billing Available** | Confirmed | Unknown / USD only | Unknown / USD only | Confirmed | Unknown / USD only |
| **3. GST-Compliant Tax Invoice** | Confirmed (with GSTIN) | Unknown | Unknown | Confirmed (with GSTIN) | Unknown |
| **4. Support Region** | India / APAC (Chennai/Bengaluru) | US-East & Europe (New York) | Global remote | India / APAC (Bhopal) | Global (APAC via Singapore) |
| **5. Support Hours (IST)** | 24x5 IST business hours | US EST hours | 24x7 email ticket | 24x5 IST business hours | 24x5 IST business hours |
| **6. India Data Coverage** | Not applicable | Moderate (Global aggregation) | Not applicable | Not applicable | Not applicable |
| **7. Data Residency Options** | Unknown | None / US data centers only | None / US data centers only | Unknown | None / US and EU options only |
| **8. Local Availability** | Direct Indian Legal Entity | Cross-border SaaS (Foreign Entity) | Cross-border SaaS (Foreign Entity) | Direct Indian Legal Entity | Cross-border SaaS (Foreign Entity) |

### Key Findings for Indian Buyers:
- **Domestic Compliance Advantage:** Both Freshworks and Magnet Brains provide direct INR billing with valid Indian GST tax invoices, allowing Indian enterprises to claim input tax credit (ITC) without foreign exchange friction or RBI recurring e-mandate failures.
- **Cross-Border FX Burden:** Clay, Instantly, and Mixpanel bill exclusively in USD via foreign payment gateways. Indian purchasers must manage foreign currency credit cards, cross-border payment limits, and potential withholding tax (TDS) complications without domestic GST relief.
- **Data Residency Limitation:** None of the cross-border SaaS vendors offer guaranteed in-country Indian data residency.

---

## 8. Material Unknowns & Research Limitations

The following facts could not be established through public manual documentation and remain classified as unknowns:

1. **Volume Tier Pricing Beyond Standard Sliders:** Custom enterprise pricing for Clay (>50k credits/mo), Instantly (Enterprise volume), and Mixpanel (>20M events) requires private sales negotiations and cannot be verified publicly.
2. **Indian Tax Handling on Foreign SaaS:** Whether Clay, Instantly, or Mixpanel have registered under India's OIDAR (Online Information Database Access and Retrieval) tax framework is not disclosed on their public pricing pages.
3. **Sub-processor Data Transit:** Detailed data residency routing (whether India customer data remains strictly in APAC data centers or transits US regions) is not fully documented on public marketing collateral.

---

## 9. Evidence Source Index

The 25 canonical evidence sources accessed across the 11 active canonical hostnames are indexed below:

| Source ID | Registered Hostname | URL | Accessed | Status |
|---|---|---|---|---|
| `src_batch1_freshworks_corporate` | `www.freshworks.com` | `https://www.freshworks.com/` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_freshsales_product` | `www.freshworks.com` | `https://www.freshworks.com/crm/sales/` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_freshsales_pricing` | `www.freshworks.com` | `https://www.freshworks.com/crm/pricing/` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_freshsales_api` | `developer.freshsales.io` | `https://developer.freshsales.io/api/` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_freshworks_terms` | `www.freshworks.com` | `https://www.freshworks.com/terms/` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_clay_corporate` | `www.clay.com` | `https://www.clay.com/` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_clay_pricing` | `www.clay.com` | `https://www.clay.com/pricing` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_clay_faq_pricing` | `www.clay.com` | `https://www.clay.com/faq/how-much-does-it-cost` | 2026-11-12 | `approved_manual_only` |
| `src_batch1_clay_faq_features` | `www.clay.com` | `https://www.clay.com/faq/what-features-are-included-in-the-new-plans-how-do-i-pick-the-right-plan` | 2026-11-12 | `approved_manual_only` |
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
1. **Observation Window:** Facts reflect public pricing and documentation observed on **12–13 November 2026**. SaaS packaging evolves continuously, and pricing plans may change.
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

Vendors (notably Freshworks and Clay) include contractual clauses restricting customers from utilizing platform data for competitive intelligence. Because GeekyGadgets Intelligence accessed these pages as an unauthenticated public visitor without creating customer accounts or calling proprietary APIs, the application of customer restrictions remains an unresolved legal question. Consequently, all 150 claims in this report are designated `publication_status = "Internal only"` and require explicit editorial and legal review before any future public dissemination.
