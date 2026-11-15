# Phase 2 Source Permission Assessment & Hostname Evaluation Report

**Document:** `docs/PHASE_2_SOURCE_ASSESSMENT.md`  
**Phase:** Phase 2.0.1: Cohort Reconciliation and Source Permission Assessment  
**Version:** 1.1.0  
**Assessment Date:** 14 November 2026  
**Date Updated:** 15 November 2026  
**Status:** Completed (36 Candidate Hostnames & 4 Canonical Destinations Evaluated; Brevo Retained as Gated)  
**Governing Documents:**
- [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md) (Public Source Register & Data Permission Assessment v1.4.3)
- [`docs/RESEARCH_DATA_DICTIONARY.md`](./RESEARCH_DATA_DICTIONARY.md) (Canonical Research Schema Specification v1.5.3)
- [`docs/PHASE_1_2_PRODUCT_UNIVERSE.md`](./PHASE_1_2_PRODUCT_UNIVERSE.md) (30-Product Research Universe)
- [`docs/PHASE_2_COHORT_STATUS_AND_BATCH_PLAN.md`](./PHASE_2_COHORT_STATUS_AND_BATCH_PLAN.md) (Phase 2 Cohort Status & Batch Plan)

---

## 1. Executive Summary & Assessment Scope

This report establishes the source permission assessments, legal/contractual terms reviews, robots directives analyses, and technical accessibility checks required to prepare the GeekyGadgets Intelligence repository for **Phase 2: Data Foundation**.

### 1.1 Context & Background
In Phase 1.2.3, structured product profiling was completed across 10 candidates:
- **Batch 1 (5 products):** `Freshsales` (`cand_crm_003`), `Clay` (`cand_pro_002`), `Instantly` (`cand_out_002`), `Pabbly Connect` (`cand_wrk_004`), `Mixpanel` (`cand_ana_002`) (merged via PR #9).
- **Batch 2 (5 products):** `Zoho CRM` (`cand_crm_001`), `Apollo.io` (`cand_pro_001`), `Smartlead.ai` (`cand_out_001`), `Customer.io` (`cand_mkt_001`), `Make` (`cand_wrk_001`) (merged via PR #12).

To expand research coverage across the remaining **20 candidates** of the balanced 30-product universe (5 products per category across 6 canonical GTM categories), source permissions must be formally evaluated before any manual or automated data collection occurs.

### 1.2 Evaluated Scope (41 Total Hostnames)
This assessment evaluates the **36 candidate hostnames** associated with the 20 remaining products plus **4 canonical redirect / destination hostnames** discovered during technical probing, plus canonical legal hostname `legal.hubspot.com`:

1. **4 Previously Registered Hostnames Re-evaluated:**
   - `www.hubspot.com` (Category A — Reaffirmed `approved_manual_only`)
   - `posthog.com` (Category A — Reaffirmed `approved_manual_only`)
   - `www.brevo.com` (Category A — Re-evaluated; **retained as `unknown`**; Brevo remains gated)
   - `developers.brevo.com` (Category A — Re-evaluated; **retained as `unknown`**; Brevo remains gated)
2. **33 New Candidate & Legal Hostnames Evaluated:**
   - CRM & Prospecting: `developers.hubspot.com`, `legal.hubspot.com`, `www.leadsquared.com`, `apidocs.leadsquared.com`, `www.pipedrive.com`, `developers.pipedrive.com`, `www.lusha.com`, `hunter.io`, `www.zoominfo.com`, `api-docs.zoominfo.com`
   - Outbound & Marketing Automation: `www.lemlist.com`, `developer.lemlist.com`, `www.saleshandy.com`, `open-api.saleshandy.com`, `www.outreach.io`, `api.outreach.io`, `www.activecampaign.com`, `developers.activecampaign.com`, `webengage.com`, `docs.webengage.com`, `www.factors.ai`, `docs.factors.ai`
   - Workflow & Analytics: `zapier.com`, `platform.zapier.com`, `n8n.io`, `docs.n8n.io`, `www.workato.com`, `docs.workato.com`, `amplitude.com`, `www.amplitude.com`, `plausible.io`, `www.june.so`, `help.june.so`
3. **4 Canonical Redirect / Destination Hostnames Registered:**
   - `www.outreach.ai` (Canonical product destination for `www.outreach.io`)
   - `developers.outreach.io` (Canonical developer documentation portal for `api.outreach.io`)
   - `docs.zapier.com` (Canonical documentation platform for `platform.zapier.com`)
   - `help.factors.ai` (Canonical active documentation portal for Factors.ai, due to `docs.factors.ai` SSL failure and 404)

### 1.3 High-Level Assessment Findings

| Status Determination | Hostname Count | Hostnames | Key Conditions & Operational Posture |
|---|---|---|---|
| **`approved_manual_only`** | **38** | `developers.hubspot.com`, `legal.hubspot.com`, `www.leadsquared.com`, `apidocs.leadsquared.com`, `www.pipedrive.com`, `developers.pipedrive.com`, `www.lusha.com`, `hunter.io`, `www.zoominfo.com`, `api-docs.zoominfo.com`, `www.lemlist.com`, `developer.lemlist.com`, `www.saleshandy.com`, `open-api.saleshandy.com`, `www.outreach.io`, `www.outreach.ai`, `api.outreach.io`, `developers.outreach.io`, `www.activecampaign.com`, `developers.activecampaign.com`, `webengage.com`, `docs.webengage.com`, `www.factors.ai`, `help.factors.ai`, `zapier.com`, `platform.zapier.com`, `docs.zapier.com`, `n8n.io`, `docs.n8n.io`, `www.workato.com`, `docs.workato.com`, `amplitude.com`, `www.amplitude.com`, `plausible.io`, `www.june.so`, `help.june.so`, plus existing `www.hubspot.com`, `posthog.com` | Approved strictly for human manual browser inspection. Automated extraction, web scraping, and bulk archiving remain **strictly prohibited**. Visual viewing does NOT automatically imply affirmative contractual permission for systematic factual storage or structured database capture; factual storage is an independent operational dimension governed by candidate-level terms of service, acceptable use policies, and administrative hold determinations. Account-holder APIs do **not** grant public research extraction rights. |
| **`unknown`** | **3** | `www.brevo.com`, `developers.brevo.com`, `docs.factors.ai` | **Brevo (2 hostnames):** Terms of Use (`www.brevo.com/legal/termsofuse/`) inspected; Section 5.4 broadly restricts intelligent agents, Section 8.2 bans scraping and commercial republication, and multi-entity jurisdiction rules introduce material ambiguity. Brevo remains **gated and blocked**.<br>**`docs.factors.ai` (1 hostname):** SSL certificate mismatch (`DNS:api-prod.factors.ai`) and HTTP 404; active documentation is served at `help.factors.ai`. |
| **`approved_automated`** | **0** | None | No vendor website grants affirmative contractual permission for automated HTML scraping or DOM parsing. |
| **`permission_required`** | **0** | (None in Category A; Category C maintains `github.com` and `www.reddit.com`) | Account-holder APIs require paid credentials; no public vendor research APIs exist. |
| **`prohibited`** | **0** | (None in Category A; Category D maintains G2, Capterra, TrustRadius, LinkedIn) | Direct vendor websites permit public viewing for evaluation purposes. |
| **Total Evaluated** | **41** | — | — |

---

## 2. Assessment Methodology & Governance Principles

Every source hostname is evaluated in accordance with the standards established in [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md):

### 2.1 Six-Dimension Operational Permission Model
Permissions are never collapsed into a single boolean approval. Each hostname is independently scored across six operational dimensions:
1. **Manual Research:** Human browser inspection, navigation, and manual factual recording.
2. **Public API Access:** Availability of unauthenticated or developer-accessible programmatic endpoints for public market data.
3. **Automated Monitoring:** Lightweight HTTP HEAD/GET polling of specific URLs for change detection without scraping page content.
4. **Automated Extraction:** Automated DOM parsing, HTML crawling, or programmatic extraction of web page text and structure.
5. **Factual Storage:** Storing objective factual data points (pricing figures, plan names, integration names, legal entities) in internal repositories.
6. **Commercial Republication:** Publishing synthesized comparative analyses, reports, or stack recommendations derived from factual findings.

### 2.2 Core Operational Constraints
- **Public Accessibility $\neq$ Automated Permission:** A 200 OK HTTP response or permissive `robots.txt` does not constitute a contractual licence to scrape or bulk-extract data.
- **Website Terms vs. Product Terms:** Product subscription agreements (governing authenticated app usage) are distinct from website terms of use (governing public marketing and documentation pages).
- **Account-Holder API $\neq$ Public Research API:** Vendor APIs (e.g. HubSpot Private Apps, Pipedrive API tokens, Zapier developer platform) require user workspace authentication and are intended for CRM/data operations within that workspace. They do **not** authorise competitor intelligence, dataset compilation, or public scraping.
- **Strict Prohibition on Bypassing Controls:** No automated bypass of Cloudflare Turnstile, AWS WAF, bot challenges, CAPTCHAs, or paywalls is permitted. Where automated requests encounter HTTP 403 (e.g. LeadSquared), do not retry through alternate clients, proxies, or challenge workarounds.
- **Zero-PII Compliance:** No personal email addresses, phone numbers, employee names, or recruiter contacts may be collected.

### 2.1 Separate Permission for Browser Viewing and Factual Recording
`approved_manual_only` is a hostname-level decision about the permitted collection method. It does **not** automatically authorize copying, caching, recording, or retaining facts from that source. The `Factual Storage` dimension must independently be `Allowed` for the exact material being recorded. Where `Factual Storage` is `Permission required` or `Unknown`, do not create product, pricing, integration, or evidence records from that vendor until written permission or a documented terms/legal review confirms that the proposed factual note-taking is within scope. Never store verbatim page content unless separately licensed.

---

## 3. Detailed Hostname Assessments by Product Cohort

### 3.1 Batch 3: CRM and Revenue Operations (3 Candidates, 7 Hostnames)

#### 1. HubSpot CRM (`cand_crm_002`)
- **Vendor:** HubSpot, Inc. (Cambridge, MA, USA)
- **Hostnames:** `www.hubspot.com` (existing registered), `developers.hubspot.com` (evaluated), `legal.hubspot.com` (evaluated)
- **URLs:**
  - Product: `https://www.hubspot.com/products/crm`
  - Pricing: `https://www.hubspot.com/pricing/crm`
  - Developer Docs: `https://developers.hubspot.com/docs/`
  - Jurisdiction Specific Terms (India): `https://legal.hubspot.com/jst-india`
  - Customer Terms of Service: `https://legal.hubspot.com/terms-of-service`
  - Developer Terms: `https://legal.hubspot.com/developer-terms`
  - Robots: `https://developers.hubspot.com/robots.txt`, `https://legal.hubspot.com/robots.txt`
- **Contractual Findings:** HubSpot Terms of Service Section 4.2 prohibits using automated systems or software to extract data from the website (screen scraping, web scraping). Developer Terms govern API integration with customer portals; API access does not authorise scraping public documentation or marketing pages.
- **Technical Observations:** `developers.hubspot.com` returns HTTP 200. Robots.txt disallows search endpoints and internal app paths.
- **Six Dimensions:**
  - Manual Research: `Allowed`
  - Public API Access: `Permission required` (Private App / OAuth token for customer portal; no public research API)
  - Automated Monitoring: `Restricted`
  - Automated Extraction: `Prohibited` (Explicit terms prohibition)
  - Factual Storage: `Allowed` (Internal research use)
  - Commercial Republication: `Restricted` (Original editorial synthesis)
- **Final Determination:** `approved_manual_only`

#### 2. LeadSquared (`cand_crm_004`)
- **Vendor:** MarketXpander Services Pvt. Ltd. (Bengaluru, Karnataka, India)
- **Hostnames:** `www.leadsquared.com`, `apidocs.leadsquared.com`
- **URLs:**
  - Product: `https://www.leadsquared.com/sales-execution-crm/`
  - Pricing: `https://www.leadsquared.com/pricing/`
  - API Docs: `https://apidocs.leadsquared.com/`
  - Terms of Service: `https://www.leadsquared.com/terms-of-service/`
  - Robots: `https://www.leadsquared.com/robots.txt`
- **Contractual Findings:** Terms of Service Section 5.1 prohibits copying, crawling, scraping, or caching any content on the site or service without express written permission. Domestic Indian contracting entity (MarketXpander Services Pvt. Ltd., Bengaluru).
- **Technical Observations:** `www.leadsquared.com` returns HTTP 403 to automated scripts/crawlers via Cloudflare WAF bot management; human browser navigation succeeds normally. `apidocs.leadsquared.com` returns HTTP 200.
- **Six Dimensions:**
  - Manual Research: `Allowed` for standard human-browser viewing of public product/pricing pages only; do not download, copy, cache, or reproduce page content
  - Public API Access: `Permission required` (Access Key + Secret Key for customer tenant)
  - Automated Monitoring: `Prohibited` (Cloudflare anti-bot blocks automated requests)
  - Automated Extraction: `Prohibited` (Contractually barred and technically blocked)
  - Factual Storage: `Permission required` (Terms of Service Section 5.1 broadly restricts copying/caching site or service content. Do not retain source-derived facts or create profile rows until written permission or a documented terms/legal review confirms that the proposed factual note-taking is permitted)
  - Commercial Republication: `Restricted`
- **Final Determination:** `approved_manual_only` (hostname-level human-viewing classification only; it does not clear factual storage)
- **Operational Hold:** LeadSquared remains in the Batch 3 planning cohort, but structured fact capture is paused pending the clarification above. Do not create product, pricing, integration, or evidence records from LeadSquared sources until the factual-storage gate is cleared.

#### 3. Pipedrive (`cand_crm_005`)
- **Vendor:** Pipedrive Inc. (New York, NY, USA / Tallinn, Estonia)
- **Hostnames:** `www.pipedrive.com`, `developers.pipedrive.com`
- **URLs:**
  - Product: `https://www.pipedrive.com/`
  - Pricing: `https://www.pipedrive.com/en/pricing`
  - Developer Docs: `https://developers.pipedrive.com/docs/api/v1`
  - Terms of Service: `https://www.pipedrive.com/en/terms-of-service`
  - Developer Terms: `https://www.pipedrive.com/en/developer-terms-of-service`
  - Robots: `https://www.pipedrive.com/robots.txt`
- **Contractual Findings:** Pipedrive Terms Section 6.2 strictly forbids using spiders, robots, or other automated tools to scrape, harvest, or index data from the website or service. Developer terms govern marketplace app creation.
- **Technical Observations:** Both hostnames return HTTP 200. Robots.txt disallows account admin paths.
- **Six Dimensions:**
  - Manual Research: `Allowed`
  - Public API Access: `Permission required` (API Token / OAuth for account holders)
  - Automated Monitoring: `Restricted`
  - Automated Extraction: `Prohibited` (Explicit terms prohibition)
  - Factual Storage: `Allowed`
  - Commercial Republication: `Restricted`
- **Final Determination:** `approved_manual_only`

---

### 3.2 Batch 3: Prospecting and Enrichment (3 Candidates, 4 Hostnames)

#### 4. Lusha (`cand_pro_003`)
- **Vendor:** Lusha Systems Inc. (New York, NY, USA / Tel Aviv, Israel)
- **Hostname:** `www.lusha.com`
- **URLs:**
  - Product: `https://www.lusha.com/`
  - Pricing: `https://www.lusha.com/pricing/`
  - API Docs: `https://www.lusha.com/docs/`
  - Terms and Conditions: `https://www.lusha.com/legal/terms_and_conditions/`
  - Robots: `https://www.lusha.com/robots.txt`
- **Contractual Findings:** Terms and Conditions Section 4 explicitly bans scraping, crawling, or extracting data from Lusha's B2B contact directory or website. Proprietary database protection clauses are strictly enforced.
- **Technical Observations:** Returns HTTP 200. Robots.txt disallows tracking query strings and search result routes.
- **Six Dimensions:**
  - Manual Research: `Allowed` only for public product/pricing pages and public API documentation; no account access, contact-directory inspection, contact records, or lead data
  - Public API Access: `Permission required` (Commercial API key for contact enrichment)
  - Automated Monitoring: `Restricted`
  - Automated Extraction: `Prohibited` (Strict prohibition on directory scraping)
  - Factual Storage: `Permission required` (Terms and Conditions Section 4 wording also refers to extraction from the Lusha website. Do not retain source-derived profile facts or create product/pricing/integration records until written permission or a documented terms/legal review confirms that the proposed factual note-taking is within scope)
  - Commercial Republication: `Restricted`
- **Final Determination:** `approved_manual_only` (limited hostname-level viewing classification; it does not clear factual storage or authorize contact-directory data collection)
- **Operational Hold:** Keep Lusha in the Batch 3 planning ledger, but pause structured fact capture until the factual-storage gate is cleared. Contact-directory and person-level data remain out of scope in all cases.

#### 5. Hunter.io (`cand_pro_004`)
- **Vendor:** Hunter Web Services, Inc. (Wilmington, DE, USA / Europe)
- **Hostname:** `hunter.io`
- **URLs:**
  - Product: `https://hunter.io/`
  - Pricing: `https://hunter.io/pricing`
  - API Docs: `https://hunter.io/api-documentation`
  - Terms of Service: `https://hunter.io/terms-of-service`
  - Robots: `https://hunter.io/robots.txt`
- **Contractual Findings:** Terms of Service Section 4 prohibit automated collection, scraping, or harvesting of email data or web pages outside documented API quotas. In addition, Hunter Terms of Service explicitly restrict using any manual process to monitor or copy any of the material on the Website or for any other unauthorized purpose without prior written consent.
- **Technical Observations:** `hunter.io` returns HTTP 200. Clean robots.txt.
- **Six Dimensions:**
  - Manual Research: `Allowed` for public product/pricing pages and public documentation only; no email, contact, or directory data harvesting
  - Public API Access: `Permission required` (API key required for email verification)
  - Automated Monitoring: `Restricted`
  - Automated Extraction: `Prohibited`
  - Factual Storage: `Permission required` (Terms of Service restriction on manual copying/monitoring of website material without prior written consent; structured fact capture is placed on hold pending written permission or documented legal review)
  - Commercial Republication: `Restricted`
- **Final Determination:** `approved_manual_only`

#### 6. ZoomInfo (`cand_pro_005`)
- **Vendor:** ZoomInfo Technologies LLC (Vancouver, WA, USA)
- **Hostnames:** `www.zoominfo.com`, `api-docs.zoominfo.com`
- **URLs:**
  - Product: `https://www.zoominfo.com/`
  - Pricing: `https://www.zoominfo.com/pricing`
  - API Docs: `https://api-docs.zoominfo.com/`
  - Terms of Use: `https://www.zoominfo.com/about-zoominfo/terms-of-service`
  - Robots: `https://www.zoominfo.com/robots.txt`
- **Contractual Findings:** ZoomInfo Terms of Use Section 3 strictly ban any crawler, spider, robot, or automated technology from accessing, harvesting, or extracting content. ZoomInfo aggressively protects its enterprise intelligence database under US copyright and CFAA claims.
- **Technical Observations:** Returns HTTP 200. Heavy anti-bot monitoring on search pages.
- **Six Dimensions:**
  - Manual Research: `Allowed` for public marketing/pricing pages and public API documentation only; no account access, contact-directory inspection, company/contact records, or other database extracts
  - Public API Access: `Permission required` (Enterprise contract and client credentials)
  - Automated Monitoring: `Prohibited` (Active bot mitigation)
  - Automated Extraction: `Prohibited` (Aggressively barred)
  - Factual Storage: `Allowed` for non-personal documented plan and feature facts only; no person-level/company-level database records
  - Commercial Republication: `Restricted`
- **Final Determination:** `approved_manual_only`

---

### 3.3 Batch 4: Outbound and Marketing Automation (6 Candidates, 15 Hostnames)

#### 7. Lemlist (`cand_out_003`)
- **Vendor:** lempire SAS (Paris, France)
- **Hostnames:** `www.lemlist.com`, `developer.lemlist.com`
- **URLs:**
  - Product: `https://www.lemlist.com/`
  - Pricing: `https://www.lemlist.com/pricing`
  - API Docs: `https://developer.lemlist.com/`
  - Terms of Service: `https://www.lemlist.com/legal/terms`
  - Robots: `https://www.lemlist.com/robots.txt`
- **Contractual Findings:** Terms and Conditions of Sale & Terms of Service (updated November 4, 2026). Section 4.3.6.3(k) bans automated extraction tools. Section 4.3.6.3(a) restricts developing competing products and derivative works. Sections 1.1, 1.3, and 1.5 link formal contractual acceptance to Order Form validation.
- **Technical Observations:** `developer.lemlist.com` returns HTTP 308 redirect to `/api-reference/getting-started/overview` (Mintlify-hosted portal).
- **Six Dimensions:**
  - Manual Research: `Viewing: Allowed; Recording: Conditional (internal research only; zero verbatim text capture)`
  - Public API Access: `Permission required` (API Key tied to active account)
  - Automated Monitoring: `Restricted`
  - Automated Extraction: `Prohibited`
  - Factual Storage: `Conditional` (Internal research only; Steering Committee approval required; zero verbatim assets)
  - Commercial Republication: `Permission required`
- **Final Determination:** `approved_manual_only` (hostname visual viewing only; internal storage conditional upon steering committee approval)

#### 8. Saleshandy (`cand_out_004`)
- **Vendor:** Saleshandy Inc. (Ahmedabad, Gujarat, India / Middletown, DE, USA)
- **Hostnames:** `www.saleshandy.com`, `open-api.saleshandy.com`
- **URLs:**
  - Product: `https://www.saleshandy.com/`
  - Pricing: `https://www.saleshandy.com/pricing/`
  - API Docs: `https://open-api.saleshandy.com/api-doc/`
  - Terms of Service: `https://www.saleshandy.com/terms`
  - Robots: `https://www.saleshandy.com/robots.txt`
- **Contractual Findings:** Terms of Service (May 5, 2026) define Services to include websites and state use constitutes agreement. Section 6 explicitly prohibits crawling, scraping, copying, or reverse engineering the Services. Section 12 governs intellectual property, content ownership, publication, distribution, and derivative works. Billing is processed via Paddle.com as Merchant of Record.
- **Technical Observations:** `open-api.saleshandy.com` root returns 404, but `/api-doc` redirects 301 to `/api-doc/` serving Swagger UI.
- **Six Dimensions:**
  - Manual Research: `Viewing: Allowed; Recording: Permission required`
  - Public API Access: `Permission required` (API key required for outbound sequence actions)
  - Automated Monitoring: `Restricted`
  - Automated Extraction: `Prohibited`
  - Factual Storage: `Permission required` (Administrative Hold enforced due to Section 6 ban on copying Services/websites and Section 12 IP/derivative-work restrictions)
  - Commercial Republication: `Permission required`
- **Final Determination:** `approved_manual_only` (hostname visual viewing only; factual storage on administrative hold)

#### 9. Outreach (`cand_out_005`)
- **Vendor:** Outreach, Inc. (Seattle, WA, USA)
- **Hostnames:** `www.outreach.io` (redirector), `www.outreach.ai` (canonical product destination), `api.outreach.io` (redirector), `developers.outreach.io` (canonical developer portal)
- **URLs:**
  - Product (Legacy): `https://www.outreach.io/` -> 301 Redirects to `https://www.outreach.ai/`
  - Pricing: `https://www.outreach.ai/pricing`
  - API Docs (Legacy): `https://api.outreach.io/api/v2/docs` -> 301 Redirects to S3 bridge -> `https://developers.outreach.io/api/`
  - Terms of Service: `https://www.outreach.ai/terms`
  - Robots: `https://www.outreach.ai/robots.txt`
- **Contractual Findings:** Outreach Services Terms of Service (last updated April 12, 2024; `https://www.outreach.ai/terms`) define Services to include websites and state use constitutes agreement. Under the **Your Responsibilities** heading, users are instructed not to copy, upload, download, or share content without required rights. Under the **Software and Updates** heading, reverse engineering the Software is prohibited. Pricing is 100% quote-based (`listed_price: null`).
- **Technical Observations:** Outreach rebranded its primary marketing presence from `outreach.io` to `outreach.ai`. Both domain variants must be registered to prevent broken evidence linkages.
- **Six Dimensions:**
  - Manual Research: `Viewing: Allowed; Recording: Permission required`
  - Public API Access: `Permission required` (OAuth 2.0 customer credentials)
  - Automated Monitoring: `Restricted`
  - Automated Extraction: `Prohibited`
  - Factual Storage: `Permission required` (Administrative Hold enforced due to copying restrictions on Services/websites under Your Responsibilities)
  - Commercial Republication: `Permission required`
- **Final Determination:** `approved_manual_only` (hostname visual viewing only; factual storage on administrative hold)

#### 10. ActiveCampaign (`cand_mkt_002`)
- **Vendor:** ActiveCampaign, LLC (Chicago, IL, USA)
- **Hostnames:** `www.activecampaign.com`, `developers.activecampaign.com`
- **URLs:**
  - Product: `https://www.activecampaign.com/`
  - Pricing: `https://www.activecampaign.com/pricing`
  - Developer Docs: `https://developers.activecampaign.com/reference`
  - Terms of Service: `https://www.activecampaign.com/legal/terms-of-service`
  - Developer Terms: `https://www.activecampaign.com/legal/developer-terms`
  - Robots: `https://www.activecampaign.com/robots.txt`
- **Contractual Findings:** Terms of Service (October 19, 2026; `https://www.activecampaign.com/legal/terms-of-service`) Section 5.1 restricts automated extraction/scraping devices. Section 8 broadly reserves intellectual property rights in websites, documentation, and content, restricting unauthorized copying, reproduction, or data-gathering.
- **Technical Observations:** Returns HTTP 200. Standard robots.txt.
- **Six Dimensions:**
  - Manual Research: `Viewing: Allowed; Recording: Conditional (internal research only; zero verbatim text capture)`
  - Public API Access: `Permission required` (API URL + Key for account holders)
  - Automated Monitoring: `Restricted`
  - Automated Extraction: `Prohibited`
  - Factual Storage: `Conditional` (Internal research only; Steering Committee approval required; zero verbatim assets)
  - Commercial Republication: `Permission required`
- **Final Determination:** `approved_manual_only` (hostname visual viewing only; internal storage conditional upon steering committee approval)

#### 11. WebEngage (`cand_mkt_004`)
- **Vendor:** Webklipper Technologies Pvt. Ltd. (Mumbai, Maharashtra, India)
- **Hostnames:** `webengage.com`, `docs.webengage.com`
- **URLs:**
  - Product: `https://webengage.com/`
  - Pricing: `https://webengage.com/pricing/`
  - API Docs: `https://docs.webengage.com/docs/rest-api`
  - Master Subscription Agreement (India): `https://dev.webengage.com/legal/msa-in/`
  - Robots: `https://webengage.com/robots.txt`
- **Contractual Findings:** WebEngage India Master Subscription Agreement (last updated December 19, 2025; `https://dev.webengage.com/legal/msa-in/`) Section 3.8 restricts Platform reverse engineering, reproduction, and derivative works, but governs contracted customers executing an Order Form (§2.1). Standalone public website terms governing unauthenticated visitors on `webengage.com` and `docs.webengage.com` were not identified (Section 11 governs limitation of liability, not IP or derivative works). In the absence of verified public visitor terms, permission to systematically collect or store facts cannot be presumed.
- **Technical Observations:** `docs.webengage.com` returns HTTP 302 redirecting to `/docs`. Clean HTTP 200 responses.
- **Six Dimensions:**
  - Manual Research: `Viewing: Allowed; Recording: Permission required`
  - Public API Access: `Permission required` (License Code + API Key)
  - Automated Monitoring: `Restricted`
  - Automated Extraction: `Prohibited`
  - Factual Storage: `Permission required` (Administrative Hold enforced due to unverified public visitor terms)
  - Commercial Republication: `Permission required`
- **Final Determination:** `approved_manual_only` (hostname visual viewing only; factual storage on administrative hold)

#### 12. Factors.ai (`cand_mkt_005`)
- **Vendor:** Factors.ai Inc. (Wilmington, DE, USA / Bengaluru, Karnataka, India)
- **Hostnames:** `www.factors.ai`, `docs.factors.ai` (technical failure), `help.factors.ai` (canonical destination)
- **URLs:**
  - Product: `https://www.factors.ai/`
  - Pricing: `https://www.factors.ai/pricing`
  - Legacy Docs Host: `https://docs.factors.ai/` (SSL Certificate Mismatch: cert issued for `api-prod.factors.ai`; returns 404)
  - Canonical Help & Docs: `https://help.factors.ai/` -> 302 redirects to `https://help.factors.ai/en/` (Intercom-hosted knowledge base)
  - Website Terms: `https://www.factors.ai/legal/terms-and-conditions`
  - Customer Agreement: `https://www.factors.ai/legal/customer-agreement`
  - Robots: `https://www.factors.ai/robots.txt`
- **Contractual Findings:** Governed for public visitors by Factors.ai Website Terms and Conditions (`https://www.factors.ai/legal/terms-and-conditions`, Section 4), which explicitly prohibit conducting "any systematic or automated data collection activities (including without limitation scraping, data mining, data extraction, and data harvesting)" on the Website without express written consent. In addition, the Factors.ai Customer Agreement (`https://www.factors.ai/legal/customer-agreement`, effective May 17, 2026; Section 2.2(viii)) governs account holders, prohibiting crawling, scraping, or spidering any page or data "through the use of manual or automated means" (Section 6 of the Customer Agreement governs AI Features, not data extraction).
- **Technical Observations:** `docs.factors.ai` suffers from an unmaintained SSL certificate (`DNS:api-prod.factors.ai`) and returns HTTP 404. Factors.ai has consolidated its public user documentation on `help.factors.ai`.
- **Six Dimensions:**
  - `www.factors.ai` and `help.factors.ai`:
    - Manual Research: `Viewing: Allowed; Recording: Permission required`
    - Public API Access: `Permission required` (SDK token)
    - Automated Monitoring: `Restricted`
    - Automated Extraction: `Prohibited`
    - Factual Storage: `Permission required` (Administrative hold enforced due to Section 2.2(viii) manual/automated scraping prohibition and Website Terms systematic data collection restriction. Do not retain source-derived facts or create profile records until written permission or documented legal review confirms scope)
    - Commercial Republication: `Restricted`
    - Final Determination: `approved_manual_only` (hostname-level human-viewing classification only; does not clear factual storage)
  - `docs.factors.ai`:
    - All dimensions: `Unknown` (Technical SSL failure & 404; cannot be inspected)
    - Final Determination: `unknown`
- **Operational Hold:** Factors.ai remains in the Batch 4 planning ledger, but structured fact capture is placed on administrative hold. Do not create vendor, product, pricing, integration, or evidence records from Factors.ai sources until the factual-storage gate is cleared. See `docs/PHASE_2_BATCH_4_SOURCE_ELIGIBILITY_REVIEW.md`. Sourcing for general reference must utilize `www.factors.ai` and `help.factors.ai`; `docs.factors.ai` must not be referenced.

---

### 3.4 Batch 5: Workflow and Analytics (7 Candidates, 13 Hostnames: 12 Newly Evaluated + 1 Previously Registered PostHog Hostname)

#### 13. Zapier (`cand_wrk_002`)
- **Vendor:** Zapier Inc. (San Francisco, CA, USA)
- **Hostnames:** `zapier.com`, `platform.zapier.com` (redirector), `docs.zapier.com` (canonical destination)
- **URLs:**
  - Product: `https://zapier.com/`
  - Pricing: `https://zapier.com/pricing`
  - Legacy Platform: `https://platform.zapier.com/` -> 301 Redirects to `https://docs.zapier.com/platform/`
  - Developer Docs: `https://docs.zapier.com/` (Mintlify platform)
  - Terms of Service: `https://zapier.com/legal/terms-of-service`
  - Platform Developer Terms: `https://zapier.com/legal/platform-developer-terms`
  - Robots: `https://zapier.com/robots.txt`
- **Contractual Findings:** Terms of Service Section 5 ban spiders, robots, crawlers, and automated tools for copying, monitoring, or scraping content. Developer terms govern public/private connector publication in the Zapier directory.
- **Technical Observations:** `platform.zapier.com` redirects 301 to `docs.zapier.com`. Both hostnames registered.
- **Six Dimensions:**
  - Manual Research: `Allowed`
  - Public API Access: `Permission required` (Developer token for app builder; no public research API)
  - Automated Monitoring: `Restricted`
  - Automated Extraction: `Prohibited`
  - Factual Storage: `Allowed`
  - Commercial Republication: `Restricted`
- **Final Determination:** `approved_manual_only`

#### 14. n8n (`cand_wrk_003`)
- **Vendor:** n8n GmbH (Berlin, Germany)
- **Hostnames:** `n8n.io`, `docs.n8n.io`
- **URLs:**
  - Product: `https://n8n.io/`
  - Pricing: `https://n8n.io/pricing`
  - Documentation: `https://docs.n8n.io/`
  - Terms: `https://n8n.io/terms/`
  - Fair-Code License: Sustainable Use License (Fair-code distribution)
  - Robots: `https://n8n.io/robots.txt`
- **Contractual Findings:** n8n website terms govern `n8n.io` and cloud services, prohibiting malicious crawling and automated scraping. The core software is source-available under Sustainable Use License; self-hosted documentation is publicly inspectable.
- **Technical Observations:** Both hostnames return HTTP 200. Documentation is hosted on custom static pages.
- **Six Dimensions:**
  - Manual Research: `Allowed`
  - Public API Access: `Permission required` (Instance API key for self-hosted/cloud management)
  - Automated Monitoring: `Restricted`
  - Automated Extraction: `Prohibited`
  - Factual Storage: `Allowed`
  - Commercial Republication: `Restricted`
- **Final Determination:** `approved_manual_only`

#### 15. Workato (`cand_wrk_005`)
- **Vendor:** Workato, Inc. (Mountain View, CA, USA)
- **Hostnames:** `www.workato.com`, `docs.workato.com`
- **URLs:**
  - Product: `https://www.workato.com/`
  - Pricing: `https://www.workato.com/pricing`
  - Documentation: `https://docs.workato.com/`
  - Terms of Service: `https://www.workato.com/terms_of_service`
  - Robots: `https://www.workato.com/robots.txt`
- **Contractual Findings:** Terms of Service Section 4 prohibit using robots, spiders, scrapers, or other automated means to access the services. Enterprise subscription agreements govern platform APIs.
- **Technical Observations:** Returns HTTP 200. Documentation portal is open to public inspection.
- **Six Dimensions:**
  - Manual Research: `Allowed`
  - Public API Access: `Permission required` (Enterprise API Platform token)
  - Automated Monitoring: `Restricted`
  - Automated Extraction: `Prohibited`
  - Factual Storage: `Allowed`
  - Commercial Republication: `Restricted`
- **Final Determination:** `approved_manual_only`

#### 16. Amplitude (`cand_ana_003`)
- **Vendor:** Amplitude, Inc. (San Francisco, CA, USA)
- **Hostnames:** `amplitude.com`, `www.amplitude.com`
- **URLs:**
  - Product: `https://amplitude.com/`
  - Pricing: `https://amplitude.com/pricing`
  - Developer Docs: `https://www.amplitude.com/docs/apis` (also `https://amplitude.com/docs/apis`)
  - Terms of Service: `https://amplitude.com/terms`
  - Robots: `https://amplitude.com/robots.txt`
- **Contractual Findings:** Terms of Service Section 4 ban reverse engineering, copying, modifying, and automated scraping. Developer docs specify HTTP event ingestion APIs for customers.
- **Technical Observations:** Both `amplitude.com` and `www.amplitude.com` serve public marketing and documentation pages over Vercel/Next.js infrastructure without redirecting to a single host. Both must be registered.
- **Six Dimensions:**
  - Manual Research: `Allowed`
  - Public API Access: `Permission required` (API Key + Secret Key for customer project)
  - Automated Monitoring: `Restricted`
  - Automated Extraction: `Prohibited`
  - Factual Storage: `Allowed`
  - Commercial Republication: `Restricted`
- **Final Determination:** `approved_manual_only`

#### 17. Plausible Analytics (`cand_ana_004`)
- **Vendor:** Plausible Insights OÜ (Tallinn, Estonia)
- **Hostname:** `plausible.io`
- **URLs:**
  - Product & Pricing: `https://plausible.io/#pricing`
  - Stats API: `https://plausible.io/docs/stats-api`
  - Terms of Service: `https://plausible.io/terms`
  - Robots: `https://plausible.io/robots.txt`
- **Contractual Findings:** Terms of Service govern open-source and cloud analytics. Commercial scraping of site visitor dashboards is barred. Stats API requires site owner API key.
- **Technical Observations:** Returns HTTP 200. Open, clean documentation on Elixir/Phoenix stack.
- **Six Dimensions:**
  - Manual Research: `Allowed`
  - Public API Access: `Permission required` (Stats API key linked to active site)
  - Automated Monitoring: `Restricted`
  - Automated Extraction: `Prohibited`
  - Factual Storage: `Allowed`
  - Commercial Republication: `Restricted`
- **Final Determination:** `approved_manual_only`

#### 18. June.so (`cand_ana_005`)
- **Vendor:** June Technology Inc. (San Francisco, CA, USA)
- **Hostnames:** `www.june.so`, `help.june.so`
- **URLs:**
  - Product & Pricing: `https://www.june.so/pricing`
  - API Docs: `https://help.june.so/en/articles/9832226-api-documentation`
  - Terms of Service: `https://www.june.so/terms`
  - Robots: `https://www.june.so/robots.txt`
- **Contractual Findings:** Terms of Service restrict unauthorized data extraction and account sharing. Documentation is hosted on Intercom help articles.
- **Technical Observations:** `help.june.so` returns HTTP 302 redirecting to `/en/`.
- **Six Dimensions:**
  - Manual Research: `Allowed`
  - Public API Access: `Permission required` (June API Key / Segment write key)
  - Automated Monitoring: `Restricted`
  - Automated Extraction: `Prohibited`
  - Factual Storage: `Allowed`
  - Commercial Republication: `Restricted`
- **Final Determination:** `approved_manual_only`

#### 19. PostHog (`cand_ana_001`)
- **Vendor:** PostHog, Inc. (San Francisco, CA, USA)
- **Hostname:** `posthog.com` (Registered in Phase 1; evaluated for Batch 5 manual research)
- **URLs:**
  - Product: `https://posthog.com/`
  - Pricing: `https://posthog.com/pricing`
  - Developer Docs: `https://posthog.com/docs`
  - Terms of Service: `https://posthog.com/terms`
  - Robots: `https://posthog.com/robots.txt`
- **Contractual Findings:** Terms of Service govern open-source and cloud telemetry. Automated extraction and bulk competitive scraping are restricted. Manual browser review of documentation and public pricing is permitted.
- **Technical Observations:** High-reliability Next.js/Vercel site. `posthog.com` serves all marketing, documentation, and product console routes.
- **Six Dimensions:**
  - Manual Research: `Allowed`
  - Public API Access: `Restricted` (API tokens required for project analytics)
  - Automated Monitoring: `Restricted`
  - Automated Extraction: `Permission required`
  - Factual Storage: `Allowed`
  - Commercial Republication: `Restricted`
- **Final Determination:** `approved_manual_only`

---

## 4. Brevo Gate Audit & Legal Re-evaluation

### 4.1 Background & Prior Blocker
In Phase 1.2.2 (12 November 2026), `www.brevo.com` and `developers.brevo.com` were classified as `unknown` because the official Terms of Use page at `https://www.brevo.com/legal/termsofuse/` could not be reliably inspected due to dynamic localization redirects and bot detection barriers. Consequently, Brevo (`cand_mkt_003`) was formally placed on an administrative profiling block.

### 4.2 Re-inspection of Brevo Terms of Use (14 November 2026)
Ordinary browser navigation to `https://www.brevo.com/legal/termsofuse/` succeeded (HTTP 200 OK via Next.js edge runtime, canonical `https://www.brevo.com/legal/termsofuse/`).

Inspection of the full binding contract reveals the following explicit clauses:

1. **Section 5.4 (Prohibited Use & Intelligent Agents):**
   > *"You are strictly prohibited from... using any engine, software, tool, agent or other device or mechanism (including browsers, spiders, robots, avatars, or intelligent agents) to navigate or search the Site, the Software and the Services..."*

2. **Section 8.2 (Our Intellectual Property Rights & Scraping Ban):**
   > *"No license to or regarding any of the Contents is granted... reproduce, make derivative works from, distribute, republish... scrape, display, perform, post electronically or mechanically, transmit, record, or mirror any of the Contents without our prior written permission."*

3. **Multi-Entity Contracting & Jurisdiction Complexity:**
   - Primary Entity: `Brevo SAS` (France)
   - Indian Contracting Entity: `Brevo CRM Solutions Ltd` (formerly Sendinblue India, governing INR-denominated accounts)
   - US Entity: `Sendinblue Inc.` (governing US contracts)
   - Governing Law: French law (Paris commercial court) for Brevo SAS contracts; Indian law for domestic transactions.

### 4.3 Governance Decision: Brevo Remains Gated (`unknown`)
While ordinary human viewing of public marketing pages is customary for commercial evaluation, Brevo's Terms of Use contain uncommonly broad restrictions:
- Explicit prohibition against using **intelligent agents** to navigate or search the site.
- Strict requirement for **prior written permission** to "record, display, or reproduce" site contents.
- Potential conflict between third-party comparative research and French database sui generis protection rights.

**Decision:**
- `www.brevo.com` and `developers.brevo.com` remain classified as **`unknown`**.
- Brevo (`cand_mkt_003`) remains strictly **gated and blocked from profiling**.
- No partial profile, pricing record, or integration row will be created for Brevo.
- No substitute product will be introduced into Marketing Automation without explicit project steering committee approval.

---

## 5. Comprehensive 41-Hostname Assessment Matrix

| # | Hostname | Role in Research | Associated Candidate | Category | Manual Research | Public API | Auto Monitoring | Auto Extraction | Fact Storage | Commercial Republication | Final Determination |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `www.hubspot.com` | Product & Pricing | HubSpot CRM (`cand_crm_002`) | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 2 | `developers.hubspot.com` | Developer & API Docs | HubSpot CRM (`cand_crm_002`) | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 3 | `www.leadsquared.com` | Product & Pricing | LeadSquared (`cand_crm_004`) | Official Vendor | Allowed (view only) | Permission required | Prohibited | Prohibited | Permission required | Restricted | `approved_manual_only` |
| 4 | `apidocs.leadsquared.com` | API Documentation | LeadSquared (`cand_crm_004`) | Official Vendor | Allowed (view only) | Permission required | Restricted | Prohibited | Permission required | Restricted | `approved_manual_only` |
| 5 | `www.pipedrive.com` | Product & Pricing | Pipedrive (`cand_crm_005`) | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 6 | `developers.pipedrive.com` | Developer Portal | Pipedrive (`cand_crm_005`) | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 7 | `www.lusha.com` | Product, Pricing & Docs | Lusha (`cand_pro_003`) | Official Vendor | Allowed (public pages only) | Permission required | Restricted | Prohibited | Permission required | Restricted | `approved_manual_only` |
| 8 | `hunter.io` | Product, Pricing & Docs | Hunter.io (`cand_pro_004`) | Official Vendor | Allowed (public pages only) | Permission required | Restricted | Prohibited | Permission required | Restricted | `approved_manual_only` |
| 9 | `www.zoominfo.com` | Product & Pricing | ZoomInfo (`cand_pro_005`) | Official Vendor | Allowed | Permission required | Prohibited | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 10 | `api-docs.zoominfo.com` | API Documentation | ZoomInfo (`cand_pro_005`) | Official Vendor | Allowed | Permission required | Prohibited | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 11 | `www.lemlist.com` | Product & Pricing | Lemlist (`cand_out_003`) | Official Vendor | Viewing: Allowed; Recording: Conditional (internal only) | Permission required | Restricted | Prohibited | Conditional (Steering Committee approval required) | Permission required | `approved_manual_only` |
| 12 | `developer.lemlist.com` | Developer Docs Portal | Lemlist (`cand_out_003`) | Official Vendor | Viewing: Allowed; Recording: Conditional (internal only) | Permission required | Restricted | Prohibited | Conditional (Steering Committee approval required) | Permission required | `approved_manual_only` |
| 13 | `www.saleshandy.com` | Product & Pricing | Saleshandy (`cand_out_004`) | Official Vendor | Viewing: Allowed; Recording: Permission required | Permission required | Restricted | Prohibited | Permission required | Permission required | `approved_manual_only` |
| 14 | `open-api.saleshandy.com` | Swagger API Docs | Saleshandy (`cand_out_004`) | Official Vendor | Viewing: Allowed; Recording: Permission required | Permission required | Restricted | Prohibited | Permission required | Permission required | `approved_manual_only` |
| 15 | `www.outreach.io` | Product Redirector | Outreach (`cand_out_005`) | Official Vendor | Viewing: Allowed; Recording: Permission required | Not applicable | Restricted | Prohibited | Permission required | Permission required | `approved_manual_only` |
| 16 | `www.outreach.ai` | Canonical Product Host | Outreach (`cand_out_005`) | Official Vendor | Viewing: Allowed; Recording: Permission required | Permission required | Restricted | Prohibited | Permission required | Permission required | `approved_manual_only` |
| 17 | `api.outreach.io` | API Docs Redirector | Outreach (`cand_out_005`) | Official Vendor | Viewing: Allowed; Recording: Permission required | Not applicable | Restricted | Prohibited | Permission required | Permission required | `approved_manual_only` |
| 18 | `developers.outreach.io` | Canonical Developer Portal | Outreach (`cand_out_005`) | Official Vendor | Viewing: Allowed; Recording: Permission required | Permission required | Restricted | Prohibited | Permission required | Permission required | `approved_manual_only` |
| 19 | `www.activecampaign.com` | Product & Pricing | ActiveCampaign (`cand_mkt_002`) | Official Vendor | Viewing: Allowed; Recording: Conditional (internal only) | Permission required | Restricted | Prohibited | Conditional (Steering Committee approval required) | Permission required | `approved_manual_only` |
| 20 | `developers.activecampaign.com` | Developer Portal | ActiveCampaign (`cand_mkt_002`) | Official Vendor | Viewing: Allowed; Recording: Conditional (internal only) | Permission required | Restricted | Prohibited | Conditional (Steering Committee approval required) | Permission required | `approved_manual_only` |
| 21 | `www.brevo.com` | Product & Pricing | Brevo (`cand_mkt_003`) | Official Vendor | Unknown | Not applicable | Unknown | Unknown | Unknown | Unknown | `unknown` |
| 22 | `developers.brevo.com` | Developer Docs | Brevo (`cand_mkt_003`) | Official Vendor | Unknown | Unknown | Unknown | Unknown | Unknown | Unknown | `unknown` |
| 23 | `webengage.com` | Product & Pricing | WebEngage (`cand_mkt_004`) | Official Vendor | Viewing: Allowed; Recording: Permission required | Permission required | Restricted | Prohibited | Permission required | Permission required | `approved_manual_only` |
| 24 | `docs.webengage.com` | REST API Docs | WebEngage (`cand_mkt_004`) | Official Vendor | Viewing: Allowed; Recording: Permission required | Permission required | Restricted | Prohibited | Permission required | Permission required | `approved_manual_only` |
| 25 | `www.factors.ai` | Product & Pricing | Factors.ai (`cand_mkt_005`) | Official Vendor | Viewing: Allowed; Recording: Permission required | Permission required | Restricted | Prohibited | Permission required | Restricted | `approved_manual_only` |
| 26 | `docs.factors.ai` | Legacy Docs (SSL Error) | Factors.ai (`cand_mkt_005`) | Official Vendor | Viewing: Unknown; Recording: Unknown | Unknown | Unknown | Unknown | Unknown | Unknown | `unknown` |
| 27 | `help.factors.ai` | Canonical Help & Docs | Factors.ai (`cand_mkt_005`) | Official Vendor | Viewing: Allowed; Recording: Permission required | Permission required | Restricted | Prohibited | Permission required | Restricted | `approved_manual_only` |
| 28 | `zapier.com` | Product & Pricing | Zapier (`cand_wrk_002`) | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 29 | `platform.zapier.com` | Platform Redirector | Zapier (`cand_wrk_002`) | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 30 | `docs.zapier.com` | Canonical Docs Platform | Zapier (`cand_wrk_002`) | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 31 | `n8n.io` | Product & Pricing | n8n (`cand_wrk_003`) | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 32 | `docs.n8n.io` | Documentation & API | n8n (`cand_wrk_003`) | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 33 | `www.workato.com` | Product & Pricing | Workato (`cand_wrk_005`) | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 34 | `docs.workato.com` | Documentation Portal | Workato (`cand_wrk_005`) | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 35 | `posthog.com` | Product, Pricing & Docs | PostHog (`cand_ana_001`) | Official Vendor | Allowed | Restricted | Restricted | Permission required | Allowed | Restricted | `approved_manual_only` |
| 36 | `amplitude.com` | Product & Pricing | Amplitude (`cand_ana_003`) | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 37 | `www.amplitude.com` | Developer Documentation | Amplitude (`cand_ana_003`) | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 38 | `plausible.io` | Product, Pricing & Docs | Plausible Analytics (`cand_ana_004`) | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 39 | `www.june.so` | Product & Pricing | June.so (`cand_ana_005`) | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 40 | `help.june.so` | Help Center Docs | June.so (`cand_ana_005`) | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 41 | `legal.hubspot.com` | Terms & Legal Policies | HubSpot CRM (`cand_crm_002`) | Official Vendor | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |

---

## 6. Unresolved Issues & Operational Conditions for Future Batches

1. **Brevo Profiling Gate:**
   - Brevo remains gated. No research data may be committed to `data/research/` for `cand_mkt_003` until formal project steering committee approval is recorded.
2. **Factors.ai Documentation Endpoint:**
   - Researchers must source technical integration evidence from `help.factors.ai`, completely avoiding `docs.factors.ai` due to SSL mismatch and 404 status.
3. **Outreach & Zapier Canonical Destinations:**
   - Sourcing for Outreach must reflect `www.outreach.ai` and `developers.outreach.io`.
   - Sourcing for Zapier platform docs must cite `docs.zapier.com`.
4. **LeadSquared Cloudflare Restrictions:**
   - Automated testing or scraping of `www.leadsquared.com` will fail with HTTP 403. All data capture must be performed manually in standard desktop browser sessions.
5. **No Automated Extraction Code in Phase 2:**
   - In accordance with project policy, no automated web scraping code or crawler infrastructure will be implemented during Phase 2. All 19 approved candidates will be researched 100% manually.

