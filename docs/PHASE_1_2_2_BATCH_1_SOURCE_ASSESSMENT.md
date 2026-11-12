# Phase 1.2.2: Batch 1 Source Assessment and Documentation Governance

**Document:** `docs/PHASE_1_2_2_BATCH_1_SOURCE_ASSESSMENT.md`  
**Assessment Date:** 12 November 2026  
**Status:** Underway (Brevo Unresolved — Terms Verification Required)  
**Scope:** Legal, contractual, and technical evaluation of 12 original hostnames and 3 canonical documentation destinations across the initial six Batch 1 candidate products.  
**Applicable Policy:** [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md) & [`docs/RESEARCH_DATA_DICTIONARY.md`](./RESEARCH_DATA_DICTIONARY.md)

---

## 1. Executive Summary & Assessment Overview

GeekyGadgets Intelligence operates under a strict **public-source-first, evidence-before-claims** research methodology. In accordance with project governance, before commencing detailed product profiling or creating structured product records for the initial six candidates in Batch 1, every source hostname must be evaluated against official terms of service, robots.txt directives, technical controls, and intellectual property constraints.

### 1.1 Assessed Product Cohort (Batch 1)
Batch 1 evaluates six candidate products representing each of the six canonical GTM categories:
1. **Freshsales** (`cand_crm_003` — CRM and Revenue Operations)
2. **Clay** (`cand_pro_002` — Prospecting and Enrichment)
3. **Instantly** (`cand_out_002` — Sales Engagement and Outbound)
4. **Brevo** (`cand_mkt_003` — Marketing Automation and ABM)
5. **Pabbly Connect** (`cand_wrk_004` — Workflow Automation)
6. **Mixpanel** (`cand_ana_002` — Analytics and Attribution)

### 1.2 Summary of Assessment Outcomes (15 Hostnames Evaluated)
Across the 12 original product, pricing, and documentation hostnames plus 3 observed canonical destinations:
- **13 Hostnames Approved for Manual Research (`approved_manual_only`):** Human browser inspection and original factual note-taking are permitted on public-facing marketing, pricing, and documentation pages only.
- **2 Hostnames Unresolved / Pending Verification (`unknown`):** `www.brevo.com` and `developers.brevo.com` cannot be approved because the official Terms of Use page (`www.brevo.com/legal/termsofuse/`) could not be reliably inspected during the initial assessment. Permission cannot be inferred from robots.txt or other Brevo domains.
- **Zero Hostnames Approved for Automated Extraction:** Automated extraction, HTML scraping, and programmatic DOM parsing remain strictly prohibited across all assessed sources.
- **Zero Hostnames Approved for Automated Monitoring Under Project Assessment:** Automated monitoring is restricted; project policy blocks automation until a specific source and method receive affirmative approval.
- **Brevo Source-Level Permission Remains Unknown:** All six operational dimensions for Brevo are classified as `Unknown` pending official terms verification. Internal project policy independently restricts all automated polling, extraction, and API calls during this unresolved period.
- **Service Data & Competitive Scraping Bars:** Absolute contractual bans apply to using authenticated customer accounts, workspace datasets, marketplace outputs, or API result sets for competitive intelligence across Freshsales, Clay, Instantly, and Mixpanel.

> [!IMPORTANT]
> **Operational Definition of `approved_automated`:**  
> A hostname receives `approved_automated` only when at least one explicitly scoped automated collection method has affirmative permission under applicable terms or an affirmative licence. The exact method, endpoints, purpose, rate limit, and allowed data use must be documented in its six-dimensional permission matrix.  
> *Core distinctions:*  
> 1. Approval for automated monitoring does not imply approval for automated extraction.  
> 2. Approval for an official API does not imply permission to scrape the website.  
> 3. Approval for a public RSS feed does not imply permission to extract full article text.  
> 4. Approval must be strictly scoped to the documented source and collection method.  
> Currently, **zero** assessed Batch 1 hostnames hold `approved_automated` status.

> [!IMPORTANT]
> **Operational Stop Condition for Batch 1:**  
> Detailed manual profiling of Brevo cannot begin until its official Terms of Use are independently inspected and verified. Manual research for the remaining five products is strictly bounded to public marketing and documentation pages.

---

## 2. Assessment Methodology & Governance Standards

### 2.1 The Six-Dimensional Permission Model
To avoid oversimplifying complex legal and operational boundaries into a single binary approval, each hostname is assessed across six distinct operational dimensions:
1. **Manual Research:** Human researcher inspection and factual note-taking via standard web browser.
2. **Public API Access:** Programmatic query access via documented, official public API endpoints.
3. **Automated Monitoring:** Lightweight HTTP HEAD/GET polling of specific URLs for change detection.
4. **Automated Extraction:** Automated DOM parsing, HTML crawling, or bulk data extraction.
5. **Factual Storage:** Storing factual observations (pricing tiers, feature availability, limits, dates) in the research dataset.
6. **Commercial Republication:** Publishing synthesized comparative analyses and market intelligence reports derived from factual findings.

Canonical permission values: `Allowed`, `Restricted`, `Permission required`, `Prohibited`, `Unknown`, `Not applicable`.

### 2.2 Core Governance Principles
1. **Subdomains Do Not Automatically Inherit Root Domain Status:** Subdomains and documentation portals operate under separate technical infrastructure, distinct robots.txt files, and specialized developer terms. Each subdomain is evaluated as an independent source hostname.
2. **Redirects and Canonical Destinations Must Be Independently Assessed:** When an original URL permanently redirects (e.g. `docs.clay.com` → `university.clay.com`, `developer.mixpanel.com` → `docs.mixpanel.com`), both the original hostname and the destination hostname are registered and assessed independently.
3. **Product Terms vs. Website Terms:** Subscription agreements and API licenses govern authenticated customer accounts; they do not grant rights to scrape public marketing websites. Conversely, restrictions on customer accounts (e.g. non-compete clauses on platform outputs) must not be violated by creating test accounts or extracting workspace data.
4. **Zero-PII Compliance:** Under no circumstances will personal email addresses, phone numbers, individual employee profiles, or applicant resumes be collected or stored.
5. **Factual Storage Scope:** Factual storage applies strictly to original factual observations. It does not authorise storing proprietary database records, customer data, copyrighted text, or complete pricing table structures.

---

## 3. Batch 1 Hostname Inventory & Canonical Destinations

### 3.1 Original Hostname Inventory (12 Hostnames)

| # | Product | Original Hostname | Purpose in Batch 1 | Preliminary Status |
|---|---|---|---|---|
| 1 | Freshsales | `www.freshworks.com` | Product and pricing pages | `approved_manual_only` |
| 2 | Freshsales | `developer.freshsales.io` | API and developer reference documentation | `approved_manual_only` |
| 3 | Clay | `www.clay.com` | Product and pricing pages | `approved_manual_only` |
| 4 | Clay | `docs.clay.com` | Product documentation (HTTP 301 redirect) | `approved_manual_only` |
| 5 | Instantly | `instantly.ai` | Product and pricing pages | `approved_manual_only` |
| 6 | Instantly | `developer.instantly.ai` | API documentation (API v2) | `approved_manual_only` |
| 7 | Brevo | `www.brevo.com` | Product and pricing pages | `unknown` (Terms pending) |
| 8 | Brevo | `developers.brevo.com` | Developer documentation (REST API v3) | `unknown` (Terms pending) |
| 9 | Pabbly Connect | `www.pabbly.com` | Product and pricing pages | `approved_manual_only` |
| 10 | Pabbly Connect | `docs.pabbly.com` | Webhook integration guide | `approved_manual_only` |
| 11 | Mixpanel | `mixpanel.com` | Product and pricing pages | `approved_manual_only` |
| 12 | Mixpanel | `developer.mixpanel.com` | Developer documentation (HTTP 301 redirect) | `approved_manual_only` |

### 3.2 Canonical Documentation Destinations & Dedicated Developer Portals (3 Hostnames)

| # | Associated Product | Canonical / Destination Hostname | Relationship to Original Hostname | Governance Status |
|---|---|---|---|---|
| 13 | Clay | `university.clay.com` | Observed permanent redirect destination for `docs.clay.com` (Clay University) | `approved_manual_only` |
| 14 | Clay | `developers.clay.com` | Dedicated Clay Developer Platform (Public API & CLI documentation) | `approved_manual_only` |
| 15 | Mixpanel | `docs.mixpanel.com` | Observed permanent redirect destination for `developer.mixpanel.com` | `approved_manual_only` |

---

## 4. Detailed Hostname Assessments

### 4.1 Freshsales (`cand_crm_003`)

#### 4.1.1 `www.freshworks.com`
- **Hostname:** `www.freshworks.com`
- **Owner:** Freshworks Inc. (San Mateo, CA, USA / Chennai, India)
- **Role:** Primary Product & Pricing Pages for Freshsales CRM
- **Exact URLs:**
  - Product: `https://www.freshworks.com/crm/sales/`
  - Pricing: `https://www.freshworks.com/crm/sales/pricing/`
  - Terms of Service: `https://www.freshworks.com/terms/`
  - Robots.txt: `https://www.freshworks.com/robots.txt`
- **Terms Analysis:** Section 5 of Freshworks Terms of Service (effective April 1, 2026) restricts "Customers" from using "Freshworks Technology" (defined to include websites and published website content) for competitive intelligence and benchmarking. However, GeekyGadgets Intelligence does not access an authenticated Freshworks customer account or workspace, nor does it invoke the Freshsales API. Whether and how this Customer restriction applies to unauthenticated public-page visitors remains an unresolved legal question. Furthermore, there is an established legal distinction between human factual observation (recording prices and features) and copying protected creative or proprietary content. Accordingly, `approved_manual_only` is retained strictly as a limited operational research classification, accompanied by an explicit contractual-scope caveat.
- **Robots.txt Analysis:** Standard disallows for internal search, tracking endpoints, and user account consoles. Public marketing paths (`/crm/sales/*`) are accessible.
- **Technical & Access Controls:** Cloudflare CDN protection active; standard HTTP browser requests succeed without challenges (no active anti-bot challenge was encountered).
- **Programmatic Interface:** N/A (Marketing and pricing portal).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Public pages only; subject to contractual-scope caveat)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Original factual pricing and feature notes)
  - *Commercial Republication:* `Restricted` (Comparative editorial analysis; legal review required before commercial comparative publication)
- **Final Decision:** `approved_manual_only`
- **Operational Boundary & Conditions:**
  1. Do not create or use a Freshworks customer account for competitive research.
  2. Do not invoke Freshsales APIs.
  3. Do not collect customer CRM data.
  4. Do not reproduce substantial website or documentation content.
  5. Require legal review before relying on comparative publication derived from Freshworks material.
  *(This classification does not assert that Freshworks terms affirmatively authorize competitive research on public pages.)*

#### 4.1.2 `developer.freshsales.io`
- **Hostname:** `developer.freshsales.io`
- **Owner:** Freshworks Inc.
- **Role:** Freshsales API Reference & Developer Documentation Portal
- **Exact URLs:**
  - API Reference: `https://developer.freshsales.io/api/`
  - Developer Terms: `https://www.freshworks.com/terms/`
  - Robots.txt: `https://developer.freshsales.io/robots.txt`
- **Terms Analysis:** Developer documentation is publicly readable. However, invoking documented REST API endpoints requires customer authentication (`Authorization: Token token=<api_key>`). Calling the API for competitive research or harvesting CRM records is prohibited under Freshworks terms. GeekyGadgets will not provision an API token or execute API calls against Freshsales endpoints.
- **Robots.txt Analysis:** Minimal disallows; public documentation paths are crawlable by search engines.
- **Technical & Access Controls:** Public documentation is open. API endpoints require account authentication and enforce per-minute and daily rate limits based on CRM plan tiers (e.g. 100 calls/min for Growth, 250 calls/min for Enterprise).
- **Programmatic Interface:** Account-Holder REST API. Requires active API key. Permitted for account data sync; **does not support public research or external data extraction**.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Inspecting public API schemas, parameter types, and rate limits)
  - *Public API Access:* `Permission required` (Requires active customer account API key; not used for research)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Factual endpoint names, limits, and authentication types)
  - *Commercial Republication:* `Restricted` (Subject to Freshworks legal caveat)
- **Final Decision:** `approved_manual_only`
- **Operational Boundary:** Manual inspection of public API documentation only. Zero API calls executed against Freshsales endpoints for research.

---

### 4.2 Clay (`cand_pro_002`)

#### 4.2.1 `www.clay.com`
- **Hostname:** `www.clay.com`
- **Owner:** Clay Software, Inc. (New York, NY, USA)
- **Role:** Primary Product & Pricing Pages for Clay Waterfall Enrichment
- **Exact URLs:**
  - Product: `https://www.clay.com/`
  - Pricing: `https://www.clay.com/pricing`
  - Terms of Service: `https://www.clay.com/terms`
  - Robots.txt: `https://www.clay.com/robots.txt`
- **Terms Analysis:** Clay Terms of Service (updated November 1, 2026) impose strict contractual restrictions: users and subscribers may not use the Services, Marketplace Data, or Outputs to develop, train, or improve any competing data service, directory, enrichment product, or dataset. Public marketing pages may be browsed, but no platform data or outputs may be used in GeekyGadgets research.
- **Robots.txt Analysis:** Disallows search, application app endpoints (`/app/*`), and onboarding funnels.
- **Technical & Access Controls:** Standard Webflow/Cloudflare CDN hosting. Public pricing page renders cleanly.
- **Programmatic Interface:** N/A (Marketing site).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Public pages only; substantial service-data restrictions)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Public credit pricing tiers and documented provider lists)
  - *Commercial Republication:* `Restricted`
- **Final Decision:** `approved_manual_only`
- **Operational Boundary:** Public marketing and pricing inspection only. Strictly barred from using Clay application workspace, marketplace data, or AI enrichment outputs.

#### 4.2.2 `docs.clay.com`
- **Hostname:** `docs.clay.com`
- **Owner:** Clay Software, Inc.
- **Role:** Legacy Product Documentation URL (Redirector)
- **Exact URLs:**
  - Docs Home: `https://docs.clay.com/`
  - Redirect Destination: `https://university.clay.com/`
  - Robots.txt: `https://docs.clay.com/robots.txt`
- **Terms Analysis:** Subject to Clay's general website terms.
- **Robots.txt & Technical Analysis:** Issues HTTP 301 Moved Permanently redirecting all traffic to `https://university.clay.com/`.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Follows canonical redirect to `university.clay.com`)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Decision:** `approved_manual_only`
- **Operational Boundary:** Documented as an active canonical redirector.

#### 4.2.3 `university.clay.com` (Canonical Documentation Destination)
- **Hostname:** `university.clay.com`
- **Owner:** Clay Software, Inc.
- **Role:** Clay University & Product Tutorial Knowledge Base
- **Exact URLs:**
  - University Home: `https://university.clay.com/`
  - Terms of Service: `https://www.clay.com/terms`
  - Robots.txt: `https://university.clay.com/robots.txt`
- **Terms Analysis:** Governed by Clay general terms. Provides educational articles, video guides, and feature walk-throughs.
- **Robots.txt Analysis:** Standard educational platform configuration; public learning paths open.
- **Technical & Access Controls:** Cloud-hosted LMS/knowledge platform.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human review of documented features and integration tutorials)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Documented feature capabilities and setup steps)
  - *Commercial Republication:* `Restricted`
- **Final Decision:** `approved_manual_only`
- **Operational Boundary:** Manual inspection of published tutorials only.

#### 4.2.4 `developers.clay.com` (Clay Developer Platform)
- **Hostname:** `developers.clay.com`
- **Owner:** Clay Software, Inc.
- **Role:** Official Clay Developer Platform & Public API / CLI Documentation
- **Exact URLs:**
  - Developer Portal: `https://developers.clay.com/`
  - Terms of Service: `https://www.clay.com/terms`
  - Robots.txt: `https://developers.clay.com/robots.txt`
- **Terms Analysis:** Clay provides a documented **Public API and CLI** for programmatic workspace interactions (Searches, Routines, Tables, Audiences, and Signals). All API operations require an authenticated user API key or personal access token and are strictly scoped to the customer's workspace. (Note: Clay provides free tiers with starter credits, so operations are not restricted solely to paid tiers, but all API access requires account-scoped authentication.) Clay Developer Terms strictly forbid using the API to extract data for competitive intelligence or external dataset compilation.
- **Robots.txt Analysis:** Public documentation paths open for indexing.
- **Technical & Access Controls:** Public documentation open. API endpoints require `X-Clay-Api-Key` authentication and are rate-limited per workspace.
- **Programmatic Interface:** Account-Holder REST API & CLI. Authenticated and workspace-scoped. **Does not support public research or market data extraction.**
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Reading public API schemas, CLI commands, and technical specifications)
  - *Public API Access:* `Permission required` (Requires active Clay workspace account credentials)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (API architecture, CLI capabilities, and rate limit facts)
  - *Commercial Republication:* `Restricted`
- **Final Decision:** `approved_manual_only`
- **Operational Boundary:** Manual review of developer documentation. No API keys provisioned; zero research calls made to Clay API/CLI.

---

### 4.3 Instantly (`cand_out_002`)

#### 4.3.1 `instantly.ai`
- **Hostname:** `instantly.ai`
- **Owner:** Instantly Technologies Inc. (Claymont, DE, USA)
- **Role:** Primary Product & Pricing Pages for Instantly Cold Outreach
- **Exact URLs:**
  - Product: `https://instantly.ai/`
  - Pricing: `https://instantly.ai/pricing`
  - Terms of Service: `https://instantly.ai/terms`
  - Robots.txt: `https://instantly.ai/robots.txt`
- **Terms Analysis:** Section 4 of Instantly Terms of Service (updated November 10, 2026) states that subscribers may not use the Platform or Service for competitive analysis, benchmarking, or developing a competing product. A clear legal distinction exists between contractual restrictions governing subscribers/authenticated service usage and the separate activity of an unauthenticated visitor manually reviewing publicly accessible marketing and pricing pages. GeekyGadgets Intelligence will not create an Instantly account, connect mailboxes, access Lead Finder, use warmup services, or invoke authenticated API endpoints. The subscriber restriction must not be presented as an unequivocal ban on unauthenticated public visitors, but commercial comparative publication requires ongoing legal review.
- **Robots.txt Analysis:** Excludes application paths (`/app/*`), login, and redirect query strings.
- **Technical & Access Controls:** Cloudflare CDN is present; public marketing and pricing pages are accessible via standard web browser.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Public pages only; subscriber restrictions noted)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Documented tier costs, active lead counts, and mailbox allowances)
  - *Commercial Republication:* `Restricted` (Flagged for ongoing legal review)
- **Final Decision:** `approved_manual_only`
- **Operational Boundary:** Manual public pricing inspection only. Strictly barred from creating an account or accessing Lead Finder/warmup service data.

#### 4.3.2 `developer.instantly.ai`
- **Hostname:** `developer.instantly.ai`
- **Owner:** Instantly Technologies Inc.
- **Role:** Instantly REST API v2 Documentation Portal
- **Exact URLs:**
  - API Reference: `https://developer.instantly.ai/`
  - Terms of Service: `https://instantly.ai/terms`
  - Robots.txt: `https://developer.instantly.ai/robots.txt`
- **Terms Analysis:** Public documentation describes REST API v2 endpoints for campaigns, analytics, accounts, and leads. API endpoints require account authentication (`Authorization: Bearer <api_key>`). Utilizing API credentials to extract campaign or platform performance benchmarks for commercial publication is prohibited under subscriber terms. GeekyGadgets will not provision tokens or call the API.
- **Robots.txt Analysis:** Standard developer documentation portal; public routes crawlable.
- **Technical & Access Controls:** Public documentation open. API requests require customer bearer tokens.
- **Programmatic Interface:** Account-Holder REST API (API v2). Scoped to user campaigns; **does not support public research**.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Documenting endpoint schemas, webhook payloads, and authentication models)
  - *Public API Access:* `Permission required` (Requires active customer account token; not used for research)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (API version, endpoint types, and rate limit documentation)
  - *Commercial Republication:* `Restricted`
- **Final Decision:** `approved_manual_only`
- **Operational Boundary:** Manual inspection of public API v2 specifications only.

---

### 4.4 Brevo (`cand_mkt_003`) — Status: UNRESOLVED / PENDING VERIFICATION

#### 4.4.1 `www.brevo.com`
- **Hostname:** `www.brevo.com`
- **Owner:** Brevo SAS (formerly Sendinblue; Paris, France / New York, NY, USA)
- **Role:** Primary Product & Pricing Pages for Brevo Multichannel Platform
- **Exact URLs:**
  - Product: `https://www.brevo.com/`
  - Pricing: `https://www.brevo.com/pricing/`
  - Terms of Use: `https://www.brevo.com/legal/termsofuse/`
  - Robots.txt: `https://www.brevo.com/robots.txt`
- **Terms Analysis:** **UNRESOLVED.** During the initial assessment, the canonical Terms of Use page at `www.brevo.com/legal/termsofuse/` could not be reliably retrieved and parsed due to geo-redirects and dynamic rendering controls. Under project governance, permission cannot be inferred from `robots.txt` or extrapolated from third-party summaries. Therefore, official contractual access terms remain unverified.
- **Robots.txt Analysis:** Accessible; disallows internal search, customer login, and tracking parameters.
- **Technical & Access Controls:** Cloudflare enterprise protection with dynamic locale switching (`/en/`, `/fr/`, `/in/`); automated access to legal terms encountered challenges during initial evaluation.
- **Permission Matrix:**
  - *Manual Research:* `Unknown` (Pending verified retrieval of Terms of Use)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Unknown`
  - *Automated Extraction:* `Unknown`
  - *Factual Storage:* `Unknown`
  - *Commercial Republication:* `Unknown`
- **Final Decision:** `unknown`
- **Internal Project Restrictions (GeekyGadgets Risk Governance):**
  Independent of Brevo's unverified contractual posture, project governance enforces strict operational restrictions:
  - No automated monitoring will be performed.
  - No automated extraction will be performed.
  - No authenticated API calls will be made.
  - No detailed Brevo profiling will begin.
  - No Brevo facts will be published until terms verification is complete.
  *(These restrictions reflect internal risk management, not confirmed contractual prohibitions by Brevo.)*
- **Operational Boundary:** **BLOCKED.** No research data or product profile may be finalized until official Terms of Use are inspected and verified.

#### 4.4.2 `developers.brevo.com`
- **Hostname:** `developers.brevo.com`
- **Owner:** Brevo SAS
- **Role:** Brevo REST API v3 Documentation Portal
- **Exact URLs:**
  - API Reference: `https://developers.brevo.com/docs`
  - Terms of Service: `https://www.brevo.com/legal/termsofuse/`
  - Robots.txt: `https://developers.brevo.com/robots.txt`
- **Terms Analysis:** **UNRESOLVED.** Governed by the same parent legal agreement as `www.brevo.com`. Developer portal outlines REST API v3, API-key authentication, and tiered rate limits, but the overarching contractual conditions remain pending verification. Technical authentication requirements do not equate to contractual permission for research.
- **Robots.txt Analysis:** Public documentation paths open.
- **Technical & Access Controls:** ReadMe-hosted developer portal; documentation is publicly readable.
- **Programmatic Interface:** Account-Holder REST API v3. Requires active account API key.
- **Permission Matrix:**
  - *Manual Research:* `Unknown` (Pending terms verification)
  - *Public API Access:* `Unknown pending terms verification`
  - *Automated Monitoring:* `Unknown`
  - *Automated Extraction:* `Unknown`
  - *Factual Storage:* `Unknown`
  - *Commercial Republication:* `Unknown`
- **Final Decision:** `unknown`
- **Internal Project Restrictions (GeekyGadgets Risk Governance):**
  - No automated monitoring will be performed.
  - No automated extraction will be performed.
  - No authenticated API calls will be made.
  - No detailed Brevo profiling will begin.
  - No Brevo facts will be published until terms verification is complete.
- **Operational Boundary:** **BLOCKED.** Status remains `unknown` until parent terms are verified.

---

### 4.5 Pabbly Connect (`cand_wrk_004`)

#### 4.5.1 `www.pabbly.com`
- **Hostname:** `www.pabbly.com`
- **Owner:** Magnet Brains Software Technology Pvt. Ltd. (Bhopal, MP, India)
- **Role:** Primary Product & Pricing Pages for Pabbly Connect
- **Exact URLs:**
  - Product: `https://www.pabbly.com/connect/`
  - Pricing: `https://www.pabbly.com/connect/pricing/`
  - Terms and Conditions: `https://www.pabbly.com/terms-conditions/`
  - Robots.txt: `https://www.pabbly.com/robots.txt`
- **Terms Analysis:** Pabbly Terms and Conditions (updated October 22, 2026) prohibit the use of spiders, robots, crawlers, data mining tools, or automated software to navigate, copy, or monitor the website. However, standard navigation via generally available third-party web browsers is expressly permitted. Intellectual property provisions protect website text and graphics from copying.
- **Robots.txt Analysis:** Disallows search queries, affiliate redirect links (`/out/*`), and account administrative consoles.
- **Technical & Access Controls:** Standard web server with Cloudflare; public pricing tables (Free, Monthly, Annual, Lifetime) accessible via browser.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human browser inspection only)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Documented tier pricing, task allocation rules, and INR billing facts)
  - *Commercial Republication:* `Restricted`
- **Final Decision:** `approved_manual_only`
- **Operational Boundary:** Human browser inspection only. Automated extraction and scraping tools are contractually barred.

#### 4.5.2 `docs.pabbly.com`
- **Hostname:** `docs.pabbly.com`
- **Owner:** Magnet Brains Software Technology Pvt. Ltd.
- **Role:** Webhook Integration Guide & Application Integration Documentation
- **Exact URLs:**
  - Integration Guide: `https://docs.pabbly.com/pabbly/doc/how-to-integrate-your-application-with-pabbly-connect-integration-guide.21`
  - Terms and Conditions: `https://www.pabbly.com/terms-conditions/`
  - Robots.txt: `https://docs.pabbly.com/robots.txt`
- **Terms Analysis:** Governed by Pabbly general terms. Provides technical documentation for third-party developers building custom webhook-based integration modules for Pabbly Connect.
- **Technical Classification:** **Webhook-Based Integration Documentation.** This guide details how to receive webhook POST payloads, trigger workflows, and register custom apps. **It is not a dedicated public REST API for Pabbly Connect itself.**
- **Robots.txt Analysis:** Documentation paths are accessible.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Reviewing webhook setup guides and app submission rules)
  - *Public API Access:* `Not applicable` (No public REST API documented)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Integration protocol details and webhook architecture notes)
  - *Commercial Republication:* `Restricted`
- **Final Decision:** `approved_manual_only`
- **Operational Boundary:** Manual inspection of webhook integration documentation.

---

### 4.6 Mixpanel (`cand_ana_002`)

#### 4.6.1 `mixpanel.com`
- **Hostname:** `mixpanel.com`
- **Owner:** Mixpanel, Inc. (San Francisco, CA, USA)
- **Role:** Primary Product & Pricing Pages for Mixpanel Behavioral Analytics
- **Exact URLs:**
  - Product: `https://mixpanel.com/`
  - Pricing: `https://mixpanel.com/pricing/`
  - Terms of Use: `https://mixpanel.com/legal/terms-of-use/`
  - Robots.txt: `https://mixpanel.com/robots.txt`
- **Terms Analysis:** Mixpanel Terms of Use (updated June 2, 2026) govern its Application Services and restrict customer use to internal business operations. Reselling, sublicensing, or extracting application outputs for external commercial datasets is barred. Public marketing and pricing pages may be manually browsed for factual evaluation.
- **Robots.txt Analysis:** Standard disallows for app consoles (`/app/*`), login endpoints, and tracking queries.
- **Technical & Access Controls:** Enterprise CDN; clean public page delivery.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Public pages only)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (MTU pricing tiers, feature add-on costs, and free tier limits)
  - *Commercial Republication:* `Restricted`
- **Final Decision:** `approved_manual_only`
- **Operational Boundary:** Manual browser review of public plans. No customer project data or application event streams may be accessed.

#### 4.6.2 `developer.mixpanel.com`
- **Hostname:** `developer.mixpanel.com`
- **Owner:** Mixpanel, Inc.
- **Role:** Legacy Developer Documentation URL (Redirector)
- **Exact URLs:**
  - Developer Home: `https://developer.mixpanel.com/`
  - Redirect Destination: `https://docs.mixpanel.com/`
  - Robots.txt: `https://developer.mixpanel.com/robots.txt`
- **Terms Analysis:** Subject to Mixpanel terms.
- **Robots.txt & Technical Analysis:** Issues HTTP 301 Moved Permanently redirecting to `https://docs.mixpanel.com/`.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Follows canonical redirect to `docs.mixpanel.com`)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Decision:** `approved_manual_only`
- **Operational Boundary:** Documented as an active canonical redirector.

#### 4.6.3 `docs.mixpanel.com` (Canonical Documentation Destination)
- **Owner:** Mixpanel, Inc.
- **Role:** Mixpanel Developer & Product Documentation Portal
- **Exact URLs:**
  - Docs Home: `https://docs.mixpanel.com/`
  - Ingestion API: `https://docs.mixpanel.com/docs/tracking-methods/apis`
  - Terms of Use: `https://mixpanel.com/legal/terms-of-use/`
  - Robots.txt: `https://docs.mixpanel.com/robots.txt`
- **Terms Analysis:** Outlines Ingestion API, Query API, and JQL capabilities. API calls require Project Tokens or Service Account Secrets. Using Mixpanel APIs for competitive benchmarking or external commercial data compilation violates service terms.
- **Robots.txt Analysis:** Search engine indexing permitted; internal tools excluded.
- **Technical & Access Controls:** Public documentation is open. APIs enforce strict concurrency and request rate limits.
- **Programmatic Interface:** Account-Holder REST API (Ingestion & Query APIs). Scoped to authenticated projects; **does not support public research**.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Documenting API protocols, SDK support, and data export formats)
  - *Public API Access:* `Permission required` (Requires active project token/secret)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Documented API rate limits and data retention specifications)
  - *Commercial Republication:* `Restricted`
- **Final Decision:** `approved_manual_only`
- **Operational Boundary:** Manual inspection of published developer documentation only.

---

## 5. Comprehensive Six-Dimension Decision Matrix (15 Hostnames)

The table below reconciles all 15 evaluated hostnames across all six operational permission dimensions:

| # | Hostname | Product | Hostname Role | Manual Research | Public API | Auto Monitoring | Auto Extraction | Fact Storage | Commercial Republication | Final Source Decision |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `www.freshworks.com` | Freshsales | Product & Pricing | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 2 | `developer.freshsales.io` | Freshsales | API Docs Portal | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 3 | `www.clay.com` | Clay | Product & Pricing | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 4 | `docs.clay.com` | Clay | Docs Redirector | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 5 | `university.clay.com` | Clay | Canonical Learning Portal | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 6 | `developers.clay.com` | Clay | Developer Platform / API | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 7 | `instantly.ai` | Instantly | Product & Pricing | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 8 | `developer.instantly.ai` | Instantly | API Docs Portal | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 9 | `www.brevo.com` | Brevo | Product & Pricing | Unknown | Not applicable | Unknown | Unknown | Unknown | Unknown | `unknown` |
| 10 | `developers.brevo.com` | Brevo | Developer Portal | Unknown | Unknown pending terms verification | Unknown | Unknown | Unknown | Unknown | `unknown` |
| 11 | `www.pabbly.com` | Pabbly Connect | Product & Pricing | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 12 | `docs.pabbly.com` | Pabbly Connect | Webhook Integration Guide | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 13 | `mixpanel.com` | Mixpanel | Product & Pricing | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 14 | `developer.mixpanel.com` | Mixpanel | Docs Redirector | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 15 | `docs.mixpanel.com` | Mixpanel | Canonical Docs Portal | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |

---

## 6. Canonical Destinations & Redirect Reconciliation

To ensure no hostnames are silently dropped or erroneously assumed to share permissions, redirects and separate developer portals are tracked explicitly:

```mermaid
graph TD
    A["docs.clay.com<br/>(Original Docs URL)"] -->|HTTP 301 Redirect| B["university.clay.com<br/>(Clay University / Tutorials)"]
    C["Clay Developer Platform"] -->|Separate Portal| D["developers.clay.com<br/>(Public API & CLI Reference)"]
    E["developer.mixpanel.com<br/>(Original Docs URL)"] -->|HTTP 301 Redirect| F["docs.mixpanel.com<br/>(Canonical Developer Portal)"]
```

1. **Clay Product Documentation (`docs.clay.com` → `university.clay.com`):**
   - The original URL `https://docs.clay.com/` returns an HTTP 301 redirect to `https://university.clay.com/`.
   - Both hostnames are retained in the register: `docs.clay.com` as the primary documentation URL from the candidate matrix, and `university.clay.com` as the canonical destination.
2. **Clay Developer Platform (`developers.clay.com`):**
   - Technical documentation for Clay's Public API and CLI is hosted at `developers.clay.com`, separate from `university.clay.com`.
   - Assessed independently as an Account-Holder API reference portal.
3. **Mixpanel Developer Documentation (`developer.mixpanel.com` → `docs.mixpanel.com`):**
   - The original URL `https://developer.mixpanel.com/docs` permanently redirects to `https://docs.mixpanel.com/`.
   - Both hostnames are retained in the register: `developer.mixpanel.com` as the primary documentation URL, and `docs.mixpanel.com` as the canonical destination.

---

## 7. Unresolved Issues & Conditions for Proceeding (Brevo Blocker)

### 7.1 Brevo Terms Verification Blocker
- **Issue:** The official Terms of Use page at `https://www.brevo.com/legal/termsofuse/` could not be reliably accessed during the initial assessment due to dynamic localization redirects and bot detection barriers.
- **Contractual Ambiguity:** Because Brevo operates under European Union jurisdiction (Brevo SAS, Paris) and offers dual-entity billing (Brevo CRM Solutions Ltd for India), specific contractual clauses regarding competitive research, pricing display, and automated access must be confirmed.
- **Prohibition on Assumptions:** In strict compliance with project governance, permission cannot be inferred from `robots.txt` or copied from other Brevo domains.
- **Action Required Before Profiling:** A human researcher must access `https://www.brevo.com/legal/termsofuse/` using a clean browser session, extract the binding terms on data collection and competitive use, and record the verified findings before `www.brevo.com` and `developers.brevo.com` can be promoted from `unknown`.

### 7.2 Permitted Scope of Work
Pending resolution of the Brevo terms verification:
- **Permitted:** Manual browser research of public pricing and documentation for Freshsales, Clay, Instantly, Pabbly Connect, and Mixpanel.
- **Blocked:** Creating a detailed product profile, pricing record, or evidence ledger for Brevo.
- **Blocked:** All automated scraping, crawler execution, and authenticated API querying across all six products.

---

## 8. Data and Legal Safeguards (Mandatory Constraints)

1. **No Automated Extraction:** Zero automated scraping scripts, headless browsers, or DOM-parsing tools may be executed against any assessed hostnames.
2. **No Automated Monitoring:** No automated change-detection or polling bots may run against marketing websites.
3. **No Paid Accounts or Workspace Data:** Researchers must never create paid vendor accounts, use internal customer workspaces, or extract API query results for competitive intelligence.
4. **No Service-Derived Data or Lead Harvesting:**
   - No Lead Finder, enrichment, mailbox, or warmup data from Instantly.
   - No Marketplace Data, workspace tables, or enrichment outputs from Clay.
   - No project analytics or event capture data from Mixpanel.
   - No customer CRM data from Freshsales.
   - No customer workflow payloads from Pabbly Connect.
5. **No Personal Data (Zero PII):** No individual contact records, personal emails, or employee profiles may enter the repository.
6. **No Wholesale Content Copying:** Do not copy complete pricing tables, full-text documentation articles, or proprietary diagrams. Record only discrete, verifiable factual observations.
7. **No Anti-Bot Bypass:** Do not attempt to bypass CAPTCHAs, Cloudflare challenges, login screens, or rate limits.

---

## 9. Legal Disclaimer

> [!NOTE]
> **Operational Engineering Disclaimer:**  
> This document represents an operational engineering and research-governance assessment of publicly available terms of service, robots.txt directives, technical controls, and industry practices as of 12 November 2026. It is prepared solely to guide manual research activities for GeekyGadgets Intelligence and does not constitute formal legal advice, statutory interpretation, or contractual indemnification.

