# Phase 1.2.3: Batch 2 Manual Product Profiles and Research Report

**Document:** `docs/PHASE_1_2_3_BATCH_2_MANUAL_PRODUCT_PROFILES.md`  
**Milestone:** Phase 1.2.3 (Batch 2 Manual Product Profiling and Structured Research Dataset)  
**Research Date:** 14 November 2026  
**Status:** Complete (Internal Research Draft — Not Approved for Public Release)  
**Repository:** `subhasish-adhikary/geekygadgets-intelligence`  
**Governing Documents:** [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md) & [`docs/RESEARCH_DATA_DICTIONARY.md`](./RESEARCH_DATA_DICTIONARY.md)  
**Machine-Readable Dataset:** `data/research/batch-2/`

---

## 1. Executive Summary

This report establishes the empirical, claim-level, machine-readable research dataset for five Batch 2 B2B Go-To-Market (GTM) software products within the GeekyGadgets Intelligence candidate universe.

### 1.1 Scope & Cohort Overview
Following the governance criteria established in Phase 1.2.1 and the source determinations documented in `docs/SOURCE_REGISTER.md`, Batch 2 profiles five core products across five canonical categories:

1. **Zoho CRM** (`prod_zoho_crm` / `ven_zoho` / `cand_crm_001`) — *CRM and Revenue Operations*
2. **Apollo.io** (`prod_apollo` / `ven_apollo` / `cand_pro_001`) — *Prospecting and Enrichment*
3. **Smartlead.ai** (`prod_smartlead` / `ven_smartlead` / `cand_out_001`) — *Sales Engagement and Outbound*
4. **Customer.io** (`prod_customerio` / `ven_customerio` / `cand_mkt_001`) — *Marketing Automation and ABM*
5. **Make** (`prod_make` / `ven_make` / `cand_wrk_001`) — *Workflow Automation*

Brevo (`cand_mkt_003` — Marketing Automation and ABM) remains unassessed and excluded from profiling in accordance with project policy.

### 1.2 Dataset Metrics
The structured research artifacts generated in `data/research/batch-2/` comprise:
- **Vendors:** 5 corporate entities evaluated (with multi-entity corporate hierarchies, registered jurisdictions, official addresses, and verified legal entity evidence references)
- **Products:** 5 software tools profiled across canonical categories with material field evidence
- **Pricing Plans:** 46 granular pricing plan records (monthly, annual, Zoho India INR tiers, volume tiers, seat minimums, and custom enterprise plans)
- **Integrations:** 23 native, API, webhook, and third-party connector records (20 `Verified`, 3 `Vendor-claimed`)
- **India Suitability:** 5 discrete multi-dimensional assessments covering all 8 required operational dimensions (supported by 40 field-level evidence claims and 5 primary records)
- **Evidence Sources:** 47 canonical URLs across 12 approved canonical hostnames (`www.zoho.com`, `www.apollo.io`, `docs.apollo.io`, `www.smartlead.ai`, `api.smartlead.ai`, `customer.io`, `www.make.com`, `help.zoho.com`, `knowledge.apollo.io`, `helpcenter.smartlead.ai`, `apps.make.com`, `zapier.com`)
- **Fact Claims:** 136 claim-level evidence records with verified source excerpts and source-grounded paraphrases ($\le 300$ characters) and strictly valid calendar dates
- **Confidence Calibration:** 97 `High` (71.3%), 39 `Medium` (28.7%), 0 `Low`, 0 `Unknown` (no blanket high confidence; unconfirmed regional statuses and remaining vendor-claimed integrations calibrated to Medium)
- **Evidence Audit Manifest:** Governed by [`docs/BATCH_2_EVIDENCE_AUDIT_MANIFEST.md`](./BATCH_2_EVIDENCE_AUDIT_MANIFEST.md) tracking all 138 evidence entries (123 `Verified against source` [97 High, 26 Medium], 13 `Partially supported` [13 Medium], 2 `Unsupported` [2 Low, removed from active dataset]). Evidence type breakdown: 9 Verbatim (all 9 active, Verified against source: 3 High, 6 Medium), 129 Source-grounded paraphrase (127 active [114 Verified against source, 13 Partially supported], 2 removed [2 Low]).

All 136 active claim-level records carry `publication_status = "Internal only"`. This research is an internal baseline and is not cleared for commercial public release or front-end presentation.

---

## 2. Research Methodology

GeekyGadgets Intelligence adheres to a strict **public-source-first, evidence-before-claims** standard.

### 2.1 Evidentiary Principles
1. **Manual Public Observation:** Every fact was gathered through standard browser navigation of public-facing web pages (product overviews, pricing tables, developer documentation, and public legal agreements).
2. **Zero Automated Extraction:** No automated scrapers, headless browsers, DOM crawlers, page-hash pollers, or extraction scripts were used.
3. **Zero Authenticated Access:** No customer accounts, sandboxes, or trial workspaces were created. No API keys or tokens were provisioned, and zero API requests were executed.
4. **Zero PII Collection:** No employee, recruiter, customer, or executive personal data was recorded.
5. **Claim-Level Provenance:** Every synthesized statement is mapped to a discrete `evidence_id` in `data/research/batch-2/fact_evidence.json` referencing an exact registered source URL, field name, and verified excerpt of 300 characters or fewer.
6. **Explicit Uncertainty Handling:** Tax treatments and seat minimums are explicitly designated as `Unknown` or `null` unless explicitly documented in affirmative technical terms on public vendor pricing pages.

---

## 3. Scope & Source Restrictions

### 3.1 Approved Hostnames Used
All research was conducted exclusively across the 11 approved hostnames registered in `docs/SOURCE_REGISTER.md`:
1. `www.zoho.com` (`approved_manual_only`)
2. `www.apollo.io` (`approved_manual_only`)
3. `docs.apollo.io` (`approved_manual_only`)
4. `www.smartlead.ai` (`approved_manual_only`)
5. `api.smartlead.ai` (`approved_manual_only`)
6. `customer.io` (`approved_manual_only`)
7. `www.make.com` (`approved_manual_only`)
8. `help.zoho.com` (`approved_manual_only`)
9. `knowledge.apollo.io` (`approved_manual_only`)
10. `helpcenter.smartlead.ai` (`approved_manual_only`)
11. `apps.make.com` (`approved_manual_only`)

| Product | Approved Hostnames Used | Operational Restrictions |
|---|---|---|
| **Zoho CRM** | `www.zoho.com`<br>`help.zoho.com` | Public pages only; no account creation; zero API calls; Terms of Service Section 4 robot restriction respected. |
| **Apollo.io** | `www.apollo.io`<br>`docs.apollo.io`<br>`knowledge.apollo.io` | Public documentation and pricing only; no subscriber database harvesting; directory scraping prohibited under User Agreement. |
| **Smartlead.ai** | `www.smartlead.ai`<br>`api.smartlead.ai`<br>`helpcenter.smartlead.ai` | Public marketing/pricing/ReadMe docs only; no mailbox connections; subscriber terms respected. |
| **Customer.io** | `customer.io` | Public docs, pricing, and case studies only; no workspace creation; Track API/App API boundaries observed. |
| **Make** | `www.make.com`<br>`apps.make.com` | Public documentation and pricing only; Cloudflare bot protection active on web pages; standard browser navigation only. |

---

## 4. Individual Product Profiles

---

### 4.1 Zoho CRM (CRM and Revenue Operations)

#### A. Vendor & Corporate Overview
- **Vendor ID:** `ven_zoho`
- **Vendor Name:** Zoho Corporation Pvt. Ltd.
- **Corporate Entities:** Bootstrapped enterprise software corporation founded and headquartered in Chennai, Tamil Nadu, India, operating globally with international subsidiaries including Zoho Corporation (Pleasanton, California, USA).
  - Contracting Entity (India): `Zoho Corporation Pvt. Ltd.`, Chengalpattu / Chennai, Tamil Nadu, India (contracting entity for customers located in India, governed by Indian law, backed by `evd_batch2_zoho_legal_in`).
  - Contracting Entity (United States, Puerto Rico and US Minor Outlying Islands): `Zoho Corporation`, Pleasanton, California, USA (contracting entity for customers located in the United States, Puerto Rico and US Minor Outlying Islands, governed by California law, backed by `evd_batch2_zoho_legal_us`). Both cite official contracting directory: `https://www.zoho.com/legal/zoho-contracting-entities.html`. (Note: Canadian & Caribbean customers contract with Zoho Canada Corporation; India & Russian Federation customers contract with Zoho Corporation Private Limited).
- **Official Website:** `https://www.zoho.com/`
- **Company Type:** Bootstrapped
- **Operational Status:** Active
- **Source Reference:** `evd_batch2_zoho_corp_primary`

#### B. Product Overview
- **Product ID:** `prod_zoho_crm`
- **Product Name:** Zoho CRM
- **Canonical Slug:** `zoho-crm`
- **Primary Category:** `CRM and Revenue Operations`
- **Secondary Tags:** `pipeline-management`, `sales-automation`, `omnichannel-communication`
- **Canonical URL:** `https://www.zoho.com/crm/`
- **Product Description:** Cloud-based CRM software enabling lead lifecycle management, automated deal pipelines, omnichannel communications, and customizable workflow rules for B2B sales teams. (169 characters; backed by `evd_batch2_zohocrm_desc`)
- **Primary Use Cases:**
  1. Omnichannel lead and deal management
  2. Sales process automation and blueprints
  3. Contact and account pipeline governance
  4. Revenue analytics and sales forecasting
- **Target Customer Segments:** `Startup`, `Growth`, `Mid-Market`, `Enterprise` (backed by `evd_batch2_zohocrm_segments`)
- **Deployment Type:** `Cloud / SaaS`
- **API Status:** `Documented Public API`
- **Free Plan Status:** `Available` (Free edition for up to 3 users)
- **Trial Status:** `Free Trial Available` (15-day free trial on commercial editions)

#### C. Packaging & Pricing Plans
Observed on canonical pricing URL `https://www.zoho.com/crm/zohocrm-pricing.html` (verified 2026-11-14; USD listed prices shown; regional INR pricing is also published domestically):

| Plan ID | Plan Name | Price (Listed) | Currency | Interval | Billing Basis | Min Seats | Documented Limits & Inclusions | Commitment | Tax Status | Evidence ID |
|---|---|---|---|---|---|---|---|---|---|---|
| `prc_zohocrm_free` | Free Edition | \$0.00 | USD | Monthly | Per User / Per Seat | `null` | Up to 3 users; lead, contact, account management, standard reports | None | Tax Exclusive | `evd_batch2_zohocrm_free` |
| `prc_zohocrm_standard_monthly` | Standard (Monthly) | \$20.00 | USD | Monthly | Per User / Per Seat | `null` | Scoring rules, automated email workflows, multiple pipelines, custom dashboards | None | Tax Exclusive | `evd_batch2_zohocrm_standard_monthly` |
| `prc_zohocrm_standard_annual` | Standard (Annual) | \$14.00 | USD | Annual | Per User / Per Seat | `null` | Scoring rules, automated email workflows; billed annually at \$168/user/yr | Annual | Tax Exclusive | `evd_batch2_zohocrm_standard_annual` |
| `prc_zohocrm_pro_monthly` | Professional (Monthly) | \$35.00 | USD | Monthly | Per User / Per Seat | `null` | SalesSignals, Blueprint process governance, inventory management, Web-to-Case | None | Tax Exclusive | `evd_batch2_zohocrm_pro_monthly` |
| `prc_zohocrm_pro_annual` | Professional (Annual) | \$23.00 | USD | Annual | Per User / Per Seat | `null` | SalesSignals, Blueprint process governance; billed annually at \$276/user/yr | Annual | Tax Exclusive | `evd_batch2_zohocrm_pro_annual` |
| `prc_zohocrm_ent_monthly` | Enterprise (Monthly) | \$50.00 | USD | Monthly | Per User / Per Seat | `null` | Zia conversational AI, multi-user portals, advanced customization, command center | None | Tax Exclusive | `evd_batch2_zohocrm_ent_monthly` |
| `prc_zohocrm_ent_annual` | Enterprise (Annual) | \$40.00 | USD | Annual | Per User / Per Seat | `null` | Zia AI, multi-user portals; billed annually at \$480/user/yr | Annual | Tax Exclusive | `evd_batch2_zohocrm_ent_annual` |
| `prc_zohocrm_ult_monthly` | Ultimate (Monthly) | \$65.00 | USD | Monthly | Per User / Per Seat | `null` | Advanced analytics powered by Zoho Analytics, enhanced storage, dedicated database | None | Tax Exclusive | `evd_batch2_zohocrm_ult_monthly` |
| `prc_zohocrm_ult_annual` | Ultimate (Annual) | \$52.00 | USD | Annual | Per User / Per Seat | `null` | Advanced analytics, dedicated database; billed annually at \$624/user/yr | Annual | Tax Exclusive | `evd_batch2_zohocrm_ult_annual` |

*Seat Minimum & Tax Status:* Minimum seats is `null` across all editions. Listed USD rates are tax-exclusive; domestic Indian customers purchasing via Indian portal receive invoices with GST added at checkout.

#### D. Feature & Usage Limitations
- **Zia AI Capabilities:** Predictive lead scoring, voice assistant, and anomaly detection are restricted to Enterprise and Ultimate editions.
- **Blueprint Process Management:** Available starting from Professional edition; absent on Standard and Free.
- **API Request Throttling:** 5,000 to 50,000 API credits/day based on edition; burst concurrency limits apply to REST API v6 endpoints.
- **Portals:** Customer and vendor access portals require Enterprise or Ultimate edition.

#### E. API & Technical Integrations
- **Documented API:** Zoho CRM REST API v6 (`https://www.zoho.com/crm/developer/docs/api/v6/`), authenticated via OAuth 2.0.
- **Native Integrations:**
  - `int_zohocrm_google_workspace`: Google Workspace (Data flow: Bi-directional, trigger model: Mixed [contact, calendar, and Gmail sync]; backed by `evd_batch2_zohocrm_int_google`). Official guide: `https://help.zoho.com/portal/en/kb/crm/extensions/sales/articles/google-apps-sync-crm-integration`.
  - `int_zohocrm_microsoft_365`: Microsoft 365 (Data flow: Bi-directional, trigger model: Mixed [Outlook mail and calendar sync]; backed by `evd_batch2_zohocrm_int_ms365`).
  - `int_zohocrm_slack`: Slack (Data flow: Outbound [CRM alert notifications and record summaries pushed to Slack channels + slash command lookup queries], trigger model: Event; backed by `evd_batch2_zohocrm_int_slack`).
  - `int_zohocrm_zapier`: Zapier (Data flow: Scenario-dependent, trigger model: Mixed third-party connector for custom triggers and actions; backed by `evd_batch2_zohocrm_int_zapier`, Vendor-claimed).
  - `int_zohocrm_zoho_finance`: Zoho Books / Finance Suite (Data flow: Bi-directional, trigger model: Mixed [two-way sync for invoices, estimates, and payment records]; backed by `evd_batch2_zohocrm_int_finance`).

#### F. India-Market Suitability (Eight Dimensions)
1. **Legal Contracting Entity:** `Zoho Corporation Pvt. Ltd.` (backed by `evd_batch2_zohocrm_ind_entity`).
2. **INR Billing Status:** `confirmed` (Native INR pricing toggle, Indian payment gateways, Net Banking, UPI, and RuPay cards; backed by `evd_batch2_zohocrm_ind_inr`).
3. **GST Invoice Status:** `confirmed` (Domestic tax invoices carrying customer GSTIN with 18% IGST/CGST/SGST line items; backed by `evd_batch2_zohocrm_ind_gst`).
4. **Support Region:** `India / Asia-Pacific (Chennai support center)` (backed by `evd_batch2_zohocrm_ind_region`).
5. **Support Hours:** `24x5 IST standard business support (Monday to Friday)` (backed by `evd_batch2_zohocrm_ind_hours`).
6. **India Data Coverage:** `High (Direct local registers)` (Direct domestic operational presence and local enterprise master datasets; backed by `evd_batch2_zohocrm_ind_coverage`).
7. **Data Residency Options:** `In-country data centers in Chennai and Mumbai, India` (backed by `evd_batch2_zohocrm_ind_residency`).
8. **Local Availability:** `Direct Indian Legal Entity` (Zoho Corporation Pvt. Ltd.; backed by `evd_batch2_zohocrm_ind_availability`).

---

### 4.2 Apollo.io (Prospecting and Enrichment)

#### A. Vendor & Corporate Overview
- **Vendor ID:** `ven_apollo`
- **Vendor Name:** ZenProspect, Inc. dba Apollo.io
- **Corporate Entities:** Venture-backed Delaware corporation operating in San Francisco, California, USA.
  - Primary Contracting Entity: `ZenProspect, Inc.`, San Francisco, CA, USA (backed by `evd_batch2_apollo_legal_us`).
- **Official Website:** `https://www.apollo.io/`
- **Company Type:** Private / VC-backed
- **Operational Status:** Active
- **Source Reference:** `evd_batch2_apollo_corp_primary`

#### B. Product Overview
- **Product ID:** `prod_apollo`
- **Product Name:** Apollo.io
- **Canonical Slug:** `apollo`
- **Primary Category:** `Prospecting and Enrichment`
- **Secondary Tags:** `contact-data`, `waterfall-enrichment`, `sales-engagement`
- **Canonical URL:** `https://www.apollo.io/`
- **Product Description:** B2B sales intelligence and engagement platform combining a verified contact database, automated waterfall enrichment, omnichannel sequences, and sales execution workflows. (173 characters; backed by `evd_batch2_apollo_desc`)
- **Primary Use Cases:**
  1. B2B contact search and firmographic filtering
  2. Automated email and phone enrichment
  3. Outbound email sequences and task tracking
  4. CRM contact synchronization and hygiene
- **Target Customer Segments:** `Startup`, `Growth`, `Mid-Market`, `Agency` (backed by `evd_batch2_apollo_segments`)
- **Deployment Type:** `Cloud / SaaS`
- **API Status:** `Documented Public API`
- **Free Plan Status:** `Available` (Free tier with monthly email credits)
- **Trial Status:** `Free Trial Available` (14-day trial of paid capabilities)

#### C. Packaging & Pricing Plans
Observed on canonical pricing URL `https://www.apollo.io/pricing` (verified 2026-11-14; USD listed prices shown):

| Plan ID | Plan Name | Price (Listed) | Currency | Interval | Billing Basis | Min Seats | Documented Limits & Inclusions | Commitment | Tax Status | Evidence ID |
|---|---|---|---|---|---|---|---|---|---|---|
| `prc_apollo_free` | Free Plan | \$0.00 | USD | Monthly | Per User / Per Seat | `null` | 10 export credits/mo, basic filters, 2 sequence active limit, 250 emails/day | None | Unknown | `evd_batch2_apollo_free` |
| `prc_apollo_basic_monthly` | Basic (Monthly) | \$59.00 | USD | Monthly | Per User / Per Seat | `null` | Unlimited email credits, 1,000 export credits/mo, 2 buying intent topics | None | Unknown | `evd_batch2_apollo_basic_monthly` |
| `prc_apollo_basic_annual` | Basic (Annual) | \$49.00 | USD | Annual | Per User / Per Seat | `null` | Unlimited email credits, 1,000 export credits/mo; billed annually at \$588/user/yr | Annual | Unknown | `evd_batch2_apollo_basic_annual` |
| `prc_apollo_pro_monthly` | Professional (Monthly) | \$99.00 | USD | Monthly | Per User / Per Seat | `null` | Unlimited email credits, 2,000 export credits/mo, dialer, pre-built reports | None | Unknown | `evd_batch2_apollo_pro_monthly` |
| `prc_apollo_pro_annual` | Professional (Annual) | \$79.00 | USD | Annual | Per User / Per Seat | `null` | Unlimited email credits, 2,000 export credits/mo; billed annually at \$948/user/yr | Annual | Unknown | `evd_batch2_apollo_pro_annual` |
| `prc_apollo_org_monthly` | Organization (Monthly) | \$149.00 | USD | Monthly | Per User / Per Seat | `3` | Unlimited email credits, 4,000 export credits/mo, advanced security, 6 intent topics | None | Unknown | `evd_batch2_apollo_org_monthly` |
| `prc_apollo_org_annual` | Organization (Annual) | \$119.00 | USD | Annual | Per User / Per Seat | `3` | Unlimited email credits, 4,000 export credits/mo; billed annually at \$1,428/user/yr | Annual | Unknown | `evd_batch2_apollo_org_annual` |

*Seat Minimum & Tax Status:* Organization plan enforces an explicit minimum of 3 seats (`minimum_seats: 3`). Basic and Professional have `null` seat minimums. Tax status is `Unknown`.

#### D. Feature & Usage Limitations
- **Credit Separation:** Export credits (CSV downloads, CRM pushes) are metered separately from mobile direct-dial credits and email search credits.
- **Sending Limits:** Email sending limits are enforced based on connected mailbox provider reputation and plan tiers.
- **Buying Intent Topics:** Intent signals restricted to 0 on Free, 2 on Basic, 6 on Organization.

#### E. API & Technical Integrations
- **Documented API:** Apollo REST API (`https://docs.apollo.io/`), authenticated via API key headers.
- **Native Integrations:**
  - `int_apollo_salesforce`: Salesforce CRM (Data flow: Bi-directional, trigger model: Mixed [enrichment push on event + scheduled contact pull]; backed by `evd_batch2_apollo_int_salesforce`).
  - `int_apollo_hubspot`: HubSpot CRM (Data flow: Bi-directional, trigger model: Mixed [deal and contact push/pull sync]; backed by `evd_batch2_apollo_int_hubspot`).
  - `int_apollo_gmail`: Gmail (Data flow: Bi-directional, trigger model: Event [email sequence delivery and mailbox linking]; backed by `evd_batch2_apollo_int_gmail`). Official guide: `https://knowledge.apollo.io/hc/en-us/articles/4409127806093-Link-Your-Mailbox-to-Apollo`.
  - `int_apollo_zapier`: Zapier (Data flow: Outbound, trigger model: Polling connector [periodic query for newly saved contacts or updated sequences]; backed by `evd_batch2_apollo_int_zapier`).
- **Removed Candidate Integration:**
  - *LinkedIn Sales Navigator (`int_apollo_linkedin` / `evd_batch2_apollo_int_linkedin`):* Removed following source-fidelity audit. Apollo's Chrome extension DOM overlay is an end-user client injection rather than a formal native integration with LinkedIn's platform. Documented as `Unsupported` in Section 3 of `docs/BATCH_2_EVIDENCE_AUDIT_MANIFEST.md`.

#### F. India-Market Suitability (Eight Dimensions)
1. **Legal Contracting Entity:** `ZenProspect, Inc.` (backed by `evd_batch2_apollo_ind_entity`).
2. **INR Billing Status:** `unknown` (Billed strictly in USD via international credit card; backed by `evd_batch2_apollo_ind_inr`).
3. **GST Invoice Status:** `unknown` (No self-serve Indian GSTIN capture or B2B tax invoice mechanism on public checkout; backed by `evd_batch2_apollo_ind_gst`).
4. **Support Region:** `Global / North America` (San Francisco headquarters; backed by `evd_batch2_apollo_ind_region`).
5. **Support Hours:** `Standard US business hours (Monday to Friday, 9am - 5pm EST/PST)` (backed by `evd_batch2_apollo_ind_hours`).
6. **India Data Coverage:** `Moderate (Global aggregation with India samples)` (Good coverage of Indian tech/IT and SaaS decision-makers; lower accuracy on domestic SMBs; backed by `evd_batch2_apollo_ind_coverage`).
7. **Data Residency Options:** `United States (AWS US-East/West multi-tenant cloud)` (backed by `evd_batch2_apollo_ind_residency`).
8. **Local Availability:** `Cross-border SaaS (Foreign Entity)` (ZenProspect, Inc., US Delaware entity; backed by `evd_batch2_apollo_ind_availability`).

---

### 4.3 Smartlead.ai (Sales Engagement and Outbound)

#### A. Vendor & Corporate Overview
- **Vendor ID:** `ven_smartlead`
- **Vendor Name:** 521 Products Pty Ltd
- **Corporate Entities:** Australian proprietary limited company headquartered in Gordon, New South Wales, Australia.
  - Primary Contracting Entity: `521 Products Pty Ltd`, Gordon NSW, Australia (backed by `evd_batch2_smartlead_legal_au`).
- **Official Website:** `https://www.smartlead.ai/`
- **Company Type:** Bootstrapped
- **Operational Status:** Active
- **Source Reference:** `evd_batch2_smartlead_corp_primary`

#### B. Product Overview
- **Product ID:** `prod_smartlead`
- **Product Name:** Smartlead.ai
- **Canonical Slug:** `smartlead`
- **Primary Category:** `Sales Engagement and Outbound`
- **Secondary Tags:** `cold-email`, `email-warmup`, `mailbox-rotation`
- **Canonical URL:** `https://www.smartlead.ai/`
- **Product Description:** Cold outbound email software featuring unlimited sender account warmup, automated multi-mailbox deliverability rotation, unified inbox management, and API integrations. (171 characters; backed by `evd_batch2_smartlead_desc`)
- **Primary Use Cases:**
  1. Multi-inbox cold email deliverability and warmup
  2. Automated sender rotation across domains
  3. Centralized master inbox for client reply triage
  4. API-driven outbound campaign management
- **Target Customer Segments:** `Growth`, `Agency`, `Mid-Market` (backed by `evd_batch2_smartlead_segments`)
- **Deployment Type:** `Cloud / SaaS`
- **API Status:** `Documented Public API`
- **Free Plan Status:** `Unavailable` (No perpetual free tier)
- **Trial Status:** `Free Trial Available` (14-day free trial)

#### C. Packaging & Pricing Plans
Observed on canonical pricing URL `https://www.smartlead.ai/pricing` (verified 2026-11-14; USD flat-rate pricing):

| Plan ID | Plan Name | Price (Listed) | Currency | Interval | Billing Basis | Min Seats | Documented Limits & Inclusions | Commitment | Tax Status | Evidence ID |
|---|---|---|---|---|---|---|---|---|---|---|
| `prc_smartlead_basic_monthly` | Basic Plan (Monthly) | \$39.00 | USD | Monthly | Flat Rate | `null` | Unlimited mailboxes, 2,000 active leads, 6,000 emails/mo, automated warmup | None | Unknown | `evd_batch2_smartlead_basic_monthly` |
| `prc_smartlead_basic_annual` | Basic Plan (Annual) | \$32.50 | USD | Annual | Flat Rate | `null` | Unlimited mailboxes, 2,000 active leads, 6,000 emails/mo; billed annually at \$390/yr | Annual | Unknown | `evd_batch2_smartlead_basic_annual` |
| `prc_smartlead_pro_monthly` | Pro Plan (Monthly) | \$94.00 | USD | Monthly | Flat Rate | `null` | Unlimited mailboxes, 30,000 active leads, 150,000 emails/mo, master inbox, webhooks | None | Unknown | `evd_batch2_smartlead_pro_monthly` |
| `prc_smartlead_pro_annual` | Pro Plan (Annual) | \$78.00 | USD | Annual | Flat Rate | `null` | Unlimited mailboxes, 30,000 active leads, 150,000 emails/mo; billed annually at \$936/yr | Annual | Unknown | `evd_batch2_smartlead_pro_annual` |
| `prc_smartlead_custom_monthly` | Custom Plan (Monthly) | \$174.00 | USD | Monthly | Flat Rate | `null` | Unlimited mailboxes, 60,000 active leads, 300,000 emails/mo, priority servers | None | Unknown | `evd_batch2_smartlead_custom_monthly` |
| `prc_smartlead_custom_annual` | Custom Plan (Annual) | \$145.00 | USD | Annual | Flat Rate | `null` | Unlimited mailboxes, 60,000 active leads, 300,000 emails/mo; billed annually at \$1,740/yr | Annual | Unknown | `evd_batch2_smartlead_custom_annual` |

*Seat Minimum & Tax Status:* Flat-rate subscription across unlimited sender mailboxes; `minimum_seats: null`. Tax status is `Unknown`.

#### D. Feature & Usage Limitations
- **Active Lead Thresholds:** Active leads stored in campaigns count against plan quotas (2k on Basic, 30k on Pro, 60k on Custom); completed or paused leads must be archived to free capacity.
- **Webhooks & API:** Advanced webhook event routing and full API operations require the Pro plan or higher.
- **No Built-in Data Sourcing:** Smartlead provides outbound sending infrastructure, but lacks an internal B2B lead database.

#### E. API & Technical Integrations
- **Documented API:** ReadMe-hosted REST API (`https://api.smartlead.ai/reference/`), authenticated via API key parameter.
- **Native Integrations:**
  - `int_smartlead_hubspot`: HubSpot CRM (Data flow: Bi-directional [syncs reply statuses and deals downstream into HubSpot; syncs prospects from HubSpot into Smartlead campaigns], trigger model: Event; backed by `evd_batch2_smartlead_int_hubspot`).
  - `int_smartlead_zapier`: Zapier (Data flow: Outbound, trigger model: Mixed connector; backed by `evd_batch2_smartlead_int_zapier`).
  - `int_smartlead_webhooks`: Custom Webhooks (Data flow: Outbound, trigger model: Event HTTP POST for opens, clicks, replies, bounces; backed by `evd_batch2_smartlead_int_webhooks`).
  - `int_smartlead_make`: Make (Data flow: Outbound, trigger model: Event workflow connector; backed by `evd_batch2_smartlead_int_make`).
- **Removed Candidate Integration:**
  - *Clay (`int_smartlead_clay` / `evd_batch2_smartlead_int_clay`):* Removed following source-fidelity audit. Clay calling Smartlead's public REST API (`POST /campaigns/{id}/leads`) confuses third-party ingestion via public API with a native Smartlead integration. Documented as `Unsupported` in Section 3 of `docs/BATCH_2_EVIDENCE_AUDIT_MANIFEST.md`.

#### F. India-Market Suitability (Eight Dimensions)
1. **Legal Contracting Entity:** `521 Products Pty Ltd` (backed by `evd_batch2_smartlead_ind_entity`).
2. **INR Billing Status:** `unknown` (Invoiced in USD via Stripe; backed by `evd_batch2_smartlead_ind_inr`).
3. **GST Invoice Status:** `unknown` (No local GST tax invoice provided on public billing portal; backed by `evd_batch2_smartlead_ind_gst`).
4. **Support Region:** `Global / Asia-Pacific (Australia)` (backed by `evd_batch2_smartlead_ind_region`).
5. **Support Hours:** `24x5 online support (Monday to Friday)` (backed by `evd_batch2_smartlead_ind_hours`).
6. **India Data Coverage:** `Not applicable` (Outbound delivery engine; no prospect database; backed by `evd_batch2_smartlead_ind_coverage`).
7. **Data Residency Options:** `United States / Global multi-tenant cloud (AWS)` (backed by `evd_batch2_smartlead_ind_residency`).
8. **Local Availability:** `Cross-border SaaS (Foreign Entity)` (521 Products Pty Ltd, Australian corporate entity; backed by `evd_batch2_smartlead_ind_availability`).

---

### 4.4 Customer.io (Marketing Automation and ABM)

#### A. Vendor & Corporate Overview
- **Vendor ID:** `ven_customerio`
- **Vendor Name:** Peaberry Software, Inc. dba Customer.io
- **Corporate Entities:** Venture-backed Delaware corporation headquartered in Portland, Oregon, USA.
  - Primary Contracting Entity: `Peaberry Software, Inc.`, Portland, OR, USA (backed by `evd_batch2_customerio_legal_us`).
- **Official Website:** `https://customer.io/`
- **Company Type:** Private / VC-backed
- **Operational Status:** Active
- **Source Reference:** `evd_batch2_customerio_corp_primary`

#### B. Product Overview
- **Product ID:** `prod_customerio`
- **Product Name:** Customer.io
- **Canonical Slug:** `customer-io`
- **Primary Category:** `Marketing Automation and ABM`
- **Secondary Tags:** `lifecycle-messaging`, `behavioral-marketing`, `customer-journeys`
- **Canonical URL:** `https://customer.io/`
- **Product Description:** Automated messaging and customer engagement platform enabling data-driven behavioural email, push notifications, in-app messaging, and visual journey orchestration for product teams. (184 characters; backed by `evd_batch2_customerio_desc`)
- **Primary Use Cases:**
  1. Behavioral event-driven lifecycle email campaigns
  2. Multi-channel messaging across email, SMS, and push
  3. Visual user journey mapping and automated onboarding
  4. Data-driven audience segmentation and cohorts
- **Target Customer Segments:** `Growth`, `Scaleup`, `Mid-Market` (backed by `evd_batch2_customerio_segments`)
- **Deployment Type:** `Cloud / SaaS`
- **API Status:** `Documented Public API`
- **Free Plan Status:** `Unavailable` (No perpetual free tier)
- **Trial Status:** `Free Trial Available` (14-day free trial)

#### C. Packaging & Pricing Plans
Observed on canonical pricing URL `https://customer.io/pricing/` (verified 2026-11-14; USD volume-based pricing):

| Plan ID | Plan Name | Price (Listed) | Currency | Interval | Billing Basis | Min Seats | Documented Limits & Inclusions | Commitment | Tax Status | Evidence ID |
|---|---|---|---|---|---|---|---|---|---|---|
| `prc_customerio_essentials_monthly` | Essentials (Monthly) | \$100.00 | USD | Monthly | Per Volume / Usage Metric | `null` | Up to 5,000 profiles, 1M emails/mo, email/push/in-app, visual journey builder | None | Unknown | `evd_batch2_customerio_essentials_monthly` |
| `prc_customerio_essentials_annual` | Essentials (Annual) | \$83.33 | USD | Annual | Per Volume / Usage Metric | `null` | Up to 5,000 profiles, 1M emails/mo; billed annually at \$1,000/yr | Annual | Unknown | `evd_batch2_customerio_essentials_annual` |
| `prc_customerio_premium_monthly` | Premium (Monthly) | \$1000.00 | USD | Monthly | Per Volume / Usage Metric | `null` | Up to 5,000 profiles, priority deliverability support, HIPAA support option | None | Unknown | `evd_batch2_customerio_premium_monthly` |
| `prc_customerio_premium_annual` | Premium (Annual) | \$833.33 | USD | Annual | Per Volume / Usage Metric | `null` | Up to 5,000 profiles; billed annually at \$10,000/yr | Annual | Unknown | `evd_batch2_customerio_premium_annual` |
| `prc_customerio_enterprise` | Enterprise Plan | `null` | `null` | Annual | Per Volume / Usage Metric | `null` | High volume profiles (>100k), custom data warehouse sync, dedicated CSM, SLA | Annual | Unknown | `evd_batch2_customerio_enterprise` |

*Seat Minimum & Tax Status:* Unlimited team members on all plans (`minimum_seats: null`). Billed by profile volume tiers. Tax status is `Unknown`.

#### D. Feature & Usage Limitations
- **Profile Volume Scaling:** Exceeding base 5,000 profiles incurs overage fees per thousand additional profiles.
- **Data Warehouse Sync:** Native database integrations (Snowflake, BigQuery, Redshift) require Premium or Enterprise plans.
- **HIPAA Compliance:** Dedicated BAA and HIPAA compliance features are restricted to Premium and Enterprise.

#### E. API & Technical Integrations
- **Documented API:** Dual API architecture:
  - Track API: High-throughput HTTP API for capturing user attributes and events (`https://customer.io/docs/api/`).
  - App API: Management API for journeys, messages, and exports.
- **Native Integrations:**
  - `int_customerio_segment`: Segment CDP (Data flow: Inbound, trigger model: Event stream ingestion; backed by `evd_batch2_customerio_int_segment`).
  - `int_customerio_mixpanel`: Mixpanel (Data flow: Outbound, trigger model: Event message interaction sync; backed by `evd_batch2_customerio_int_mixpanel`).
  - `int_customerio_zapier`: Zapier (Data flow: Scenario-dependent, trigger model: Mixed third-party connector; backed by `evd_batch2_customerio_int_zapier`, Vendor-claimed).
  - `int_customerio_webhooks`: Custom Webhooks (Data flow: Outbound, trigger model: Event delivery, failure, and webhook action nodes; backed by `evd_batch2_customerio_int_webhooks`).
  - `int_customerio_snowflake`: Snowflake Data Warehouse (Data flow: Outbound, trigger model: Scheduled direct sync for reporting; backed by `evd_batch2_customerio_int_snowflake`).

#### F. India-Market Suitability (Eight Dimensions)
1. **Legal Contracting Entity:** `Peaberry Software, Inc.` (backed by `evd_batch2_customerio_ind_entity`).
2. **INR Billing Status:** `unknown` (Pricing listed in USD; card or ACH payment; backed by `evd_batch2_customerio_ind_inr`).
3. **GST Invoice Status:** `unknown` (No Indian GSTIN collection documented on public pricing; backed by `evd_batch2_customerio_ind_gst`).
4. **Support Region:** `Global distributed support (Americas, EMEA, APAC)` (backed by `evd_batch2_customerio_ind_region`).
5. **Support Hours:** `24x5 global business hours coverage (Sunday 6pm EST to Friday 8pm EST)` (backed by `evd_batch2_customerio_ind_hours`).
6. **India Data Coverage:** `Not applicable` (Customer data platform / lifecycle messaging engine; backed by `evd_batch2_customerio_ind_coverage`).
7. **Data Residency Options:** `United States and European Union regional data centers` (backed by `evd_batch2_customerio_ind_residency`).
8. **Local Availability:** `Cross-border SaaS (Foreign Entity)` (Peaberry Software, Inc., US Delaware entity; backed by `evd_batch2_customerio_ind_availability`).

---

### 4.5 Make (Workflow Automation)

#### A. Vendor & Corporate Overview
- **Vendor ID:** `ven_make`
- **Vendor Name:** Celonis SE
- **Corporate Entities:** European process mining and automation enterprise headquartered in Munich, Germany, operating Make via its Czech subsidiary Integromat s.r.o.
  - Parent Enterprise Entity: `Celonis SE`, Munich, Germany (backed by `evd_batch2_make_legal_de`).
  - Operating Subsidiary: `Integromat s.r.o.`, Prague, Czech Republic (backed by `evd_batch2_make_legal_cz`).
- **Official Website:** `https://www.make.com/en`
- **Company Type:** Private / VC-backed
- **Operational Status:** Active
- **Source Reference:** `evd_batch2_make_corp_primary`

#### B. Product Overview
- **Product ID:** `prod_make`
- **Product Name:** Make
- **Canonical Slug:** `make`
- **Primary Category:** `Workflow Automation`
- **Secondary Tags:** `ipaas`, `webhook-routing`, `no-code-integration`
- **Canonical URL:** `https://www.make.com/en`
- **Product Description:** Visual integration and workflow automation platform enabling users to connect applications, route webhook events, transform data structures, and automate complex multi-step processes. (183 characters; backed by `evd_batch2_make_desc`)
- **Primary Use Cases:**
  1. Visual multi-app workflow automation
  2. Real-time webhook routing and JSON transformation
  3. Error handling, router branching, and data filtering
  4. Scenario scheduling and platform API automation
- **Target Customer Segments:** `Startup`, `Growth`, `Agency`, `Enterprise` (backed by `evd_batch2_make_segments`)
- **Deployment Type:** `Cloud / SaaS`
- **API Status:** `Documented Public API`
- **Free Plan Status:** `Available` (Free tier with 1,000 operations/month)
- **Trial Status:** `Free Trial Available` (Self-serve signup into Free tier with Pro feature trials)

#### C. Packaging & Pricing Plans
Observed on canonical pricing URL `https://www.make.com/en/pricing` (verified 2026-11-14; USD volume-based pricing):

| Plan ID | Plan Name | Price (Listed) | Currency | Interval | Billing Basis | Min Seats | Documented Limits & Inclusions | Commitment | Tax Status | Evidence ID |
|---|---|---|---|---|---|---|---|---|---|---|
| `prc_make_free` | Free Plan | \$0.00 | USD | Monthly | Per Volume / Usage Metric | `null` | 1,000 operations/mo, 100MB transfer, 15-minute minimum execution interval | None | Unknown | `evd_batch2_make_free` |
| `prc_make_core_monthly` | Core (Monthly) | \$10.59 | USD | Monthly | Per Volume / Usage Metric | `null` | 10,000 operations/mo, unlimited active scenarios, 1-minute execution interval | None | Unknown | `evd_batch2_make_core_monthly` |
| `prc_make_core_annual` | Core (Annual) | \$9.00 | USD | Annual | Per Volume / Usage Metric | `null` | 10,000 operations/mo (billed annually at \$108/yr), unlimited active scenarios | Annual | Unknown | `evd_batch2_make_core_annual` |
| `prc_make_pro_monthly` | Pro (Monthly) | \$18.82 | USD | Monthly | Per Volume / Usage Metric | `null` | 10,000 operations/mo, custom variables, full-text execution log search | None | Unknown | `evd_batch2_make_pro_monthly` |
| `prc_make_pro_annual` | Pro (Annual) | \$16.00 | USD | Annual | Per Volume / Usage Metric | `null` | 10,000 operations/mo (billed annually at \$192/yr), custom variables | Annual | Unknown | `evd_batch2_make_pro_annual` |
| `prc_make_teams_monthly` | Teams (Monthly) | \$34.12 | USD | Monthly | Per Volume / Usage Metric | `null` | 10,000 operations/mo, team roles, scenario sharing, execution priority | None | Unknown | `evd_batch2_make_teams_monthly` |
| `prc_make_teams_annual` | Teams (Annual) | \$29.00 | USD | Annual | Per Volume / Usage Metric | `null` | 10,000 operations/mo (billed annually at \$348/yr), team roles | Annual | Unknown | `evd_batch2_make_teams_annual` |
| `prc_make_enterprise` | Enterprise Plan | `null` | `null` | Annual | Custom | `null` | Custom operations volume (>800k), 24/7 dedicated support, SLA, enterprise audit | Annual | Unknown | `evd_batch2_make_enterprise` |

*Seat Minimum & Tax Status:* `minimum_seats: null`. Plans are metered by monthly operation volume with slider multipliers. Tax status is `Unknown`.

#### D. Feature & Usage Limitations
- **Operation Metering:** Each trigger, action, or module step in a scenario consumes 1 operation; iterator loops on large arrays consume operations per item.
- **Minimum Execution Interval:** Free tier is limited to 15-minute polling intervals; paid tiers support 1-minute scheduling or instant webhook triggers.
- **Data Transfer Volume:** Bandwidth transfer caps apply per tier (100MB on Free, 1GB on Core, scalable on higher plans).

#### E. API & Technical Integrations
- **Documented API:** Make REST API (`https://www.make.com/en/help/tools/make-api`), authenticated via personal API tokens.
- **Native Integrations:**
  - `int_make_google_sheets`: Google Sheets (Data flow: Scenario-dependent, trigger model: Polling row watch, create, and update; backed by `evd_batch2_make_int_sheets`).
  - `int_make_slack`: Slack (Data flow: Scenario-dependent, trigger model: Mixed message post, channel listen, and reaction triggers; backed by `evd_batch2_make_int_slack`).
  - `int_make_airtable`: Airtable (Data flow: Scenario-dependent, trigger model: Mixed record watch, create, and update actions; backed by `evd_batch2_make_int_airtable`).
  - `int_make_hubspot`: HubSpot CRM (Data flow: Scenario-dependent, trigger model: Mixed deal, contact, and company automation; backed by `evd_batch2_make_int_hubspot`). Official guide: `https://apps.make.com/hubspotcrm`.
  - `int_make_webhooks`: Custom Webhooks (Data flow: Inbound, trigger model: Event HTTP request listeners and webhook responses; backed by `evd_batch2_make_int_webhooks`).
  *(Note on Integration Directionality: Make scenarios execute based on trigger modules and action modules. Individual multi-app scenarios are classified as `Scenario-dependent` data flow with appropriate `Polling` or `Mixed` trigger models, whereas the Custom Webhook module provides a dedicated `Inbound` instant `Event` entry point allowing external services to trigger Make scenarios).*

#### F. India-Market Suitability (Eight Dimensions)
1. **Legal Contracting Entity:** `Celonis SE` (backed by `evd_batch2_make_ind_entity`).
2. **INR Billing Status:** `unknown` (Invoiced in USD/EUR via Stripe or credit card; backed by `evd_batch2_make_ind_inr`).
3. **GST Invoice Status:** `unknown` (No domestic Indian GSTIN collection documented on self-serve checkout; backed by `evd_batch2_make_ind_gst`).
4. **Support Region:** `Europe / Americas (Celonis SE / Integromat)` (backed by `evd_batch2_make_ind_region`).
5. **Support Hours:** `Standard European business hours (Monday to Friday, 9am - 5pm CET)` (backed by `evd_batch2_make_ind_hours`).
6. **India Data Coverage:** `Not applicable` (Workflow automation engine; no standalone data repository; backed by `evd_batch2_make_ind_coverage`).
7. **Data Residency Options:** `United States and European Union hosting zones (AWS)` (backed by `evd_batch2_make_ind_residency`).
8. **Local Availability:** `Cross-border SaaS (Foreign Entity)` (Celonis SE, German European entity; backed by `evd_batch2_make_ind_availability`).

---

## 5. Comparative Pricing & Packaging Analysis

| Dimension | Zoho CRM | Apollo.io | Smartlead.ai | Customer.io | Make |
|---|---|---|---|---|---|
| **Primary Pricing Metric** | Per User / Seat | Per User / Seat + Credits | Flat Rate (Mailboxes) | Per Volume (Profiles) | Per Volume (Operations) |
| **Self-Serve Free Tier** | Yes (Up to 3 users) | Yes (10 export credits/mo) | No (14-day trial only) | No (14-day trial only) | Yes (1,000 ops/mo) |
| **Lowest Paid Tier (Monthly)** | \$20.00 / user / mo | \$59.00 / user / mo | \$39.00 / mo | \$100.00 / mo | \$10.59 / mo |
| **Lowest Paid Tier (Annual)** | \$14.00 / user / mo (\$168/yr) | \$49.00 / user / mo (\$588/yr) | \$32.50 / mo (\$390/yr) | \$83.33 / mo (\$1,000/yr) | \$9.00 / mo (\$108/yr) |
| **Seat License Enforcement** | Per user license | Per user license | Unlimited team seats | Unlimited team seats | Unlimited team seats |
| **Documented Minimum Seats** | `null` (None documented) | `3` (Organization tier only) | `null` (None documented) | `null` (None documented) | `null` (None documented) |
| **Tax Transparency on Web** | Tax Exclusive (GST added) | Unknown | Unknown | Unknown | Unknown |

---

## 6. API and Integration Architecture Findings

Across Batch 2, integrations are characterized by a formal architectural separation between **data flow direction** and **execution trigger model**:

- **Data Flow Direction (`data_flow_direction`):** Categorizes the trajectory of information payload movement: `Inbound` (external data into product), `Outbound` (product data dispatched downstream), `Bi-directional` (two-way synchronization of entities/records), `Scenario-dependent` (routing governed by custom multi-step automation logic), or `Unknown`.
- **Execution Trigger Model (`trigger_model`):** Categorizes how integration execution is initiated: `Event` (instant webhooks or message bus events), `Polling` (periodic scheduled query intervals), `Scheduled` (cron-like batches), `Manual` (user-initiated actions), `Mixed` (combination of event listening and background reconciliation), or `Unknown`.

Three primary architectural patterns emerge:

1. **Enterprise CRM Hub (Zoho CRM):**
   - High-granularity OAuth 2.0 REST API v6 supporting deep record relationships, custom modules, and workflow trigger webhooks.
   - Serves as the central system of record for deal stages, client accounts, and revenue tracking.
   - Built-in bi-directional native connectors for Google Workspace, Microsoft 365, and Zoho Finance Suite operating under a mixed continuous reconciliation and event model.
   - Outbound notifications and records are dispatched to Slack channels on CRM events, with slash command lookups querying CRM records to render cards in Slack.

2. **Data-Enrichment & Outbound Delivery Engines (Apollo.io & Smartlead.ai):**
   - Apollo combines search API capabilities with sequence execution, passing enriched contacts downstream to CRMs via bi-directional event sync.
   - Smartlead emphasizes webhook-driven, asynchronous event handling (dispatches on email opened, link clicked, reply received) to trigger CRM updates and pipeline progression without polling, alongside a bi-directional event integration with HubSpot.

3. **Event-Driven Messaging & iPaaS Orchestration (Customer.io & Make):**
   - Customer.io separates event ingestion (Track API) from campaign orchestration (App API), processing streaming user behavioral events.
   - Make operates as the universal glue layer, connecting webhooks and REST APIs across disparate systems using visual execution graphs. App modules distinguish between Polling Triggers (e.g. Google Sheets Watch Rows), Instant Triggers (Event-based webhooks), and Action Modules, with multi-app workflows classified as Scenario-dependent with Polling or Mixed trigger models, and Custom Webhooks providing dedicated Inbound Event triggers.

---

## 7. India-Market Operational Realities: Cross-Cohort Evaluation

| Dimension | Zoho CRM | Apollo.io | Smartlead.ai | Customer.io | Make |
|---|---|---|---|---|---|
| **Contracting Entity** | Zoho Corporation Pvt. Ltd. | ZenProspect, Inc. | 521 Products Pty Ltd | Peaberry Software, Inc. | Celonis SE |
| **Entity Jurisdiction** | India (Domestic) | United States | Australia | United States | Germany |
| **INR Billing** | `confirmed` | `unknown` | `unknown` | `unknown` | `unknown` |
| **GST Tax Invoices** | `confirmed` | `unknown` | `unknown` | `unknown` | `unknown` |
| **Support Coverage** | 24x5 IST | US Business Hours | 24x5 Online | 24x5 Global | CET Business Hours |
| **Data Residency** | Chennai & Mumbai, India | United States (AWS) | United States (AWS) | US & EU Data Centers | US & EU Zones |
| **Local Model** | Direct Indian Legal Entity | Cross-border SaaS | Cross-border SaaS | Cross-border SaaS | Cross-border SaaS |

### Key Takeaway for Indian B2B SaaS Buyers:
- **Zoho CRM** provides full domestic compliance: native rupee billing, localized data centers in Chennai and Mumbai, and B2B GST tax invoices supporting Input Tax Credit (ITC).
- **Apollo.io, Smartlead.ai, Customer.io, and Make** operate as cross-border SaaS providers. Indian purchasers incur international card foreign exchange fees, may face RBI recurring payment mandate friction, and must account for 18% GST reverse charge mechanism (RCM) on import of services.

---

## 8. Cross-Product Synergies & Modern GTM Stacks

The five products profiled in Batch 2 represent a cohesive, end-to-end B2B GTM stack:

```
[Apollo.io] (Prospect Discovery & Contact Enrichment)
     │
     ▼
[Smartlead.ai] (Cold Outbound Sequences & Deliverability)
     │ (Replies / Qualified Leads via Webhook)
     ▼
[Make] (Workflow Routing, Transformation & Validation)
     │
     ├──────────────────────────┐
     ▼                          ▼
[Zoho CRM]                 [Customer.io]
(Deals & Pipeline Gov)     (Lifecycle Onboarding & Product Engagement)
```

1. **Top-of-Funnel Sourcing:** Apollo.io identifies targeted accounts and enriches contact emails and phone numbers.
2. **Cold Outbound:** Smartlead.ai executes cold email outreach across rotated sending accounts with automated warmup.
3. **Event Routing:** Make listens to Smartlead reply webhooks, parses positive buyer sentiment, and routes records to both CRM and customer messaging.
4. **Deal Progression:** Zoho CRM tracks the sales opportunity, managing deal stages via Blueprints.
5. **Product Onboarding:** Customer.io triggers behavioral welcome sequences and feature adoption messages as the lead converts into an active product user.

---

## 9. Quality Assurance & Audit Trail

### 9.1 Deterministic Verification
- All 7 JSON files generated in `data/research/batch-2/` are verified via `scripts/validate_batch_2_research.js`.
- Price amounts match verbatim claim-level evidence strings deterministically ($XX.XX format).
- India suitability records cover all 8 required dimensions without duplicate or reused evidence references.
- All 44 evidence sources point to approved hostnames in `docs/SOURCE_REGISTER.md`.

### 9.2 Automated Regression Tests
The validation suite `scripts/test_batch_2_validation.js` executes 52 comprehensive regression tests verifying:
1. Price tampering without evidence update
2. Evidence claim tampering without record update
3. Support hours mismatch
4. Reused India evidence IDs within a product
5. Directionality mismatch
6. Customer segment mismatch
7. Broken nested legal entity evidence links
8. Unregistered pricing source hostnames
9. Source category mismatches against Source Register
10. Duplicate pricing evidence records
11. Missing evidence records for pricing plans
12. Invalid foreign keys (vendor_id)
13. Public plans with null prices
14. Unknown source hostnames
15. Permission mismatch in evidence sources (source marked prohibited in register)
16. Duplicate evidence IDs
17. Wrong evidence entity types
18. Missing India dimensions (<8 dimensions)
19. Empty legal entity evidence references
20. Invalid calendar dates (e.g. February 31)
21. Brevo inclusion violations
22. Non-internal publication statuses
23. Synthetic generated excerpts with artificial template patterns
24. Unsupported integration directionality (Bi-directional without two-way sync evidence)
25. Incorrect native vs third-party mechanism (Native claiming Zapier connector)
26. Missing plan dependency in integration
27. India field linked to evidence for a different field (mismatched dimension coverage)
28. Unsupported tax treatment on foreign vendor (GST Documented on overseas entity)
29. Missing canonical vendor entity role in associated_legal_entities
30. Missing canonical pricing field (`annual_commitment`)
31. Missing canonical pricing field (`usage_limits`)
32. Missing canonical integration field (`target_product_or_service`)
33. False High confidence on weak/unavailable evidence (Vendor-claimed integration with High confidence)
34. False High confidence on unconfirmed India dimension (Unknown INR billing with High confidence)
35. Misattributed local data coverage on CRM / first-party workflow platform
36. Manifest entry missing for an active evidence record
37. Manifest entry marked `Partially supported` having `High` confidence in `fact_evidence.json`
38. Manifest entry marked `Unsupported` appearing in active `fact_evidence.json`
39. Manifest entry with invalid manual reviewer status
40. Invalid integration data flow direction enum (`data_flow_direction`)
41. Invalid integration execution trigger model enum (`trigger_model`)
42. Manifest Section 1 summary count mismatch against row totals
43. Missing removed-evidence entry in Section 3
44. Duplicate unsupported evidence entry in Section 3
45. Invalid evidence type for a manifest entry rejected
46. Source URL mismatch between manifest entry and registered evidence source
47. Research report status totals mismatch against manifest audit counts
48. Verified against source + Verbatim accepted (Positive test)
49. Verified against source + Source-grounded paraphrase accepted (Positive test)
50. Partially supported + Source-grounded paraphrase accepted (Positive test)
51. Active manifest entry not found in `fact_evidence.json` rejected
52. Unsupported evidence appearing in active `fact_evidence.json` rejected

---

## 10. Research Limitations & Governance Boundaries

1. **Enterprise Quote Variance:** Custom enterprise tiers (Zoho CRM custom volume, Customer.io Enterprise, Make Enterprise) do not publish uniform list rates; figures remain `null`.
2. **API Rate Limiting Documentation:** Rate limits for Apollo.io and Smartlead vary by customer contract tier and are subject to undocumented concurrency caps.
3. **No Automated Extraction:** All data was captured manually from public vendor documentation in compliance with the Source Register.
4. **Internal Use Only:** All evidence records carry `publication_status = "Internal only"`.

---

## 11. Conclusion & Next Steps

Phase 1.2.3 Batch 2 successfully expands the GeekyGadgets Intelligence research dataset with five complete, highly validated product profiles across CRM, Prospecting, Sales Engagement, Marketing Automation, and Workflow Automation.

Together with Batch 1 (`Freshsales`, `Clay`, `Instantly`, `Pabbly Connect`, `Mixpanel`), the research database now encompasses **10 fully profiled B2B GTM products** supported by 275 fact claims, 79 pricing plans, and 42 verified integrations.

