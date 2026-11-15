# Phase 2 Batch 4: Source Eligibility & Legal Scope Review

**Document:** `docs/PHASE_2_BATCH_4_SOURCE_ELIGIBILITY_REVIEW.md`  
**Phase:** Phase 2: Data Foundation — Milestone Phase 2.2: Batch 4 Source Eligibility and Legal Scope Review  
**Version:** 1.1.0 (Remediated Governance Review)  
**Assessment Date:** 15 November 2026  
**Status:** Completed (15 Unique Hostnames Evaluated; 5 Candidates Approved for Manual Profiling; 1 Candidate Placed on Administrative Hold; Brevo Remains Gated)  
**Governing Documents:**
- [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md) (Public Source Register & Data Permission Assessment v1.4.1)
- [`docs/RESEARCH_DATA_DICTIONARY.md`](./RESEARCH_DATA_DICTIONARY.md) (Canonical Research Schema Specification v1.5.3)
- [`docs/PHASE_1_2_PRODUCT_UNIVERSE.md`](./PHASE_1_2_PRODUCT_UNIVERSE.md) (30-Product Research Universe Matrix)
- [`docs/PHASE_2_SOURCE_ASSESSMENT.md`](./PHASE_2_SOURCE_ASSESSMENT.md) (Phase 2 Source Permission Assessment Report)
- [`docs/PHASE_2_COHORT_STATUS_AND_BATCH_PLAN.md`](./PHASE_2_COHORT_STATUS_AND_BATCH_PLAN.md) (Phase 2 Cohort Status & Batch Plan)
- [`docs/PROJECT_STATUS.md`](./PROJECT_STATUS.md) (Single Source of Truth & Project Execution History)

---

## 1. Executive Summary & Review Objectives

Before any claim-level product records, pricing structures, or integration mappings are captured for **Phase 2 Batch 4** (Sales Engagement & Outbound, Marketing Automation & ABM), this review conducts a rigorous, independent contractual-scope and source-eligibility evaluation across all six candidate products.

The primary objective is to verify whether the source permissions recorded in the preliminary Phase 2 Source Assessment legitimately permit the **actual intended commercial use case** of GeekyGadgets Intelligence, or whether restrictive contractual terms necessitate administrative holds similar to those enforced for LeadSquared (`cand_crm_004`), Lusha (`cand_pro_003`), and Hunter.io (`cand_pro_004`).

### Key Assessment Findings
1. **Reconciled Hostname Inventory:** Exactly **15 unique hostnames** were evaluated across the six candidates. 14 hostnames are confirmed as `approved_manual_only`. Exactly 1 hostname (`docs.factors.ai`) is classified as `unknown` due to SSL certificate mismatch (`DNS:api-prod.factors.ai`) and HTTP 404, and is strictly barred from citation.
2. **Five Candidates Cleared for Manual Profiling:**
   - **Lemlist (`cand_out_003`):** Unauthenticated manual review of public marketing pages is permitted. Automated extraction tools and robots are prohibited under Terms & Conditions (Nov 4, 2026) §4.3.6.3(k), which is respected by 100% manual browser research. The non-compete provision in §4.3.6.3(a) is evaluated; while GeekyGadgets is not an outbound email sequencer, the scope of "competing products" is recorded as an open legal-scope question. Cleared for manual research and factual storage.
   - **Saleshandy (`cand_out_004`):** Terms of Service (May 5, 2026) Section 6 prohibits crawling, scraping, copying, or reverse engineering the Services. Manual browser viewing of public marketing pages and OpenAPI documentation is distinct from authenticated platform use. The relationship between contractual copying restrictions and factual metadata is evaluated, with unresolved interpretation recorded. Cleared for manual research and factual storage.
   - **Outreach (`cand_out_005`):** Outreach Terms of Service (last updated April 12, 2024) and website terms govern customer software and public sites. Public marketing and developer documentation are accessible without authentication. Reverse engineering restrictions apply to Software licensees. Enterprise quote-based commercials require `listed_price: null`. Cleared for manual research and factual storage across 4 hostnames.
   - **ActiveCampaign (`cand_mkt_002`):** Terms of Service (Oct 19, 2026) Section 5.1 prohibits automated scraping devices. Manual browser viewing of public tier matrices (Starter to Enterprise) and public REST API documentation is permitted. Permissions across manual research and factual storage are decoupled, and derivative commercial publication is restricted to original editorial synthesis. Cleared for manual research and factual storage.
   - **WebEngage (`cand_mkt_004`):** Master Subscription Agreement Section 6 restricts platform reverse engineering and derivative works of the software. Public marketing and developer documentation are viewable. Domestic Indian contracting entity (Webklipper Technologies Pvt. Ltd.) confirmed. Sales-led custom pricing requires `listed_price: null`. Cleared for manual research and factual storage.
3. **One Candidate Placed on Administrative Factual-Storage Hold:**
   - **Factors.ai (`cand_mkt_005`):** While human browser inspection (`www.factors.ai`, `help.factors.ai`) is technically accessible, Factors.ai's Customer Agreement (effective May 17, 2026) Section 2.2(viii) explicitly prohibits crawling, scraping, or spidering any page or data of the Website(s) **"through the use of manual or automated means"**, and its Website Terms prohibit **"systematic or automated data collection activities ... without Our express written consent"**. Structured factual capture for Factors.ai is therefore placed on **immediate administrative hold** pending written permission or documented legal review. Strictly zero structured research records will be created in Batch 4.
4. **Brevo Remains Legally Gated:**
   - **Brevo (`cand_mkt_003`):** Retains its formal legal profiling block under Terms of Use Section 5.4 (intelligent agent ban) and Section 8.2 (scraping/recording ban). Brevo is excluded from Batch 4.

---

## 2. Reconciled Batch 4 Hostname Inventory (15 Unique Hostnames)

The table below establishes the authoritative hostname inventory for Batch 4 across all six candidate products:

| Vendor & Product | Candidate ID | Evaluated Hostname | Canonical Role | Hostname Decision | Manual Research | Fact Storage | Commercial Republication | Automated Extraction | Public API | Technical / Operational Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| **Lemlist**<br>(lempire SAS) | `cand_out_003` | `www.lemlist.com` | Primary Marketing & Pricing | `approved_manual_only` | Allowed | Allowed | Restricted | Prohibited | Permission required | Standard marketing site; desktop browser review only. |
| **Lemlist**<br>(lempire SAS) | `cand_out_003` | `developer.lemlist.com` | Developer API Documentation | `approved_manual_only` | Allowed | Allowed | Restricted | Prohibited | Permission required | Mintlify-hosted portal; 308 redirects to `/api-reference/...`. |
| **Saleshandy**<br>(Saleshandy Inc.) | `cand_out_004` | `www.saleshandy.com` | Primary Marketing & Pricing | `approved_manual_only` | Allowed | Allowed | Restricted | Prohibited | Permission required | Paddle.com Merchant of Record USD billing. |
| **Saleshandy**<br>(Saleshandy Inc.) | `cand_out_004` | `open-api.saleshandy.com` | Public OpenAPI / Swagger | `approved_manual_only` | Allowed | Allowed | Restricted | Prohibited | Permission required | Root `/` returns 404; canonical Swagger UI active at `/api-doc/`. |
| **Outreach**<br>(Outreach, Inc.) | `cand_out_005` | `www.outreach.io` | Legacy Marketing URL | `approved_manual_only` | Allowed | Allowed | Restricted | Prohibited | Permission required | Returns HTTP 301 permanently redirecting to `www.outreach.ai`. |
| **Outreach**<br>(Outreach, Inc.) | `cand_out_005` | `www.outreach.ai` | Canonical Marketing & Pricing | `approved_manual_only` | Allowed | Allowed | Restricted | Prohibited | Permission required | Enterprise quote-based commercial packaging. |
| **Outreach**<br>(Outreach, Inc.) | `cand_out_005` | `api.outreach.io` | Legacy API Docs URL | `approved_manual_only` | Allowed | Allowed | Restricted | Prohibited | Permission required | Returns HTTP 301 redirecting via S3 bridge to `developers.outreach.io`. |
| **Outreach**<br>(Outreach, Inc.) | `cand_out_005` | `developers.outreach.io` | Canonical Developer Portal | `approved_manual_only` | Allowed | Allowed | Restricted | Prohibited | Permission required | Canonical developer API documentation portal. |
| **ActiveCampaign**<br>(ActiveCampaign, LLC) | `cand_mkt_002` | `www.activecampaign.com` | Primary Marketing & Pricing | `approved_manual_only` | Allowed | Allowed | Restricted | Prohibited | Permission required | Public tier pricing matrix (Starter, Plus, Pro, Enterprise). |
| **ActiveCampaign**<br>(ActiveCampaign, LLC) | `cand_mkt_002` | `developers.activecampaign.com` | Developer Portal | `approved_manual_only` | Allowed | Allowed | Restricted | Prohibited | Permission required | Comprehensive v3 REST API documentation. |
| **WebEngage**<br>(Webklipper Tech.) | `cand_mkt_004` | `webengage.com` | Primary Marketing & Pricing | `approved_manual_only` | Allowed | Allowed | Restricted | Prohibited | Permission required | Enterprise sales-led custom pricing; domestic Indian entity. |
| **WebEngage**<br>(Webklipper Tech.) | `cand_mkt_004` | `docs.webengage.com` | Public Documentation Portal | `approved_manual_only` | Allowed | Allowed | Restricted | Prohibited | Permission required | HTTP 302 redirects to `/docs`; public integration guides. |
| **Factors.ai**<br>(Factors.ai Inc.) | `cand_mkt_005` | `www.factors.ai` | Primary Marketing & Pricing | `approved_manual_only` | Allowed | Permission required | Restricted | Prohibited | Permission required | Human viewing allowed; factual storage held under Terms Section 2.2(viii). |
| **Factors.ai**<br>(Factors.ai Inc.) | `cand_mkt_005` | `help.factors.ai` | Canonical Knowledge Base | `approved_manual_only` | Allowed | Permission required | Restricted | Prohibited | Permission required | Intercom-hosted knowledge base; factual storage held under Terms Section 2.2(viii). |
| **Factors.ai**<br>(Factors.ai Inc.) | `cand_mkt_005` | `docs.factors.ai` | Legacy Unmaintained Docs | `unknown` | Unknown | Unknown | Unknown | Unknown | Unknown | SSL certificate mismatch (`DNS:api-prod.factors.ai`) and 404; strictly excluded. |

### Inventory Summary
- **Total Unique Hostnames Evaluated:** 15
- **Approved for Manual Research (`approved_manual_only`):** 14
- **Technical Failures / Unusable (`unknown`):** 1 (`docs.factors.ai`)
- **Approved for Automated Scraping (`approved_automated`):** 0
- **Public Market Research APIs (`approved_automated`):** 0

---

## 3. Legal and Governance Framework: Distinguishing Key Concepts

To evaluate source eligibility rigorously without making sweeping or unsupported legal assertions, this review distinguishes six operational and legal concepts:

1. **Copyright in Facts versus Expression:**
   Copyright law protects original creative expression, but generally does not protect raw factual information such as product names, numeric tier prices, feature availability flags, or API parameter names. However, copyright protects the vendor's original narrative text, visual layout, marketing copy, and documentation structure.
2. **Contractual Restrictions versus Copyright Limitations:**
   Independent of whether facts are copyrightable, website terms of use and customer contracts may impose private contractual restrictions on users or visitors (such as restrictions on copying, monitoring, systematic data gathering, or scraping). While copyright exceptions exist, contractual restrictions may be independently asserted where an enforceable contract exists. Therefore, absence of copyright protection does not automatically imply absence of contractual risk.
3. **Database Rights (Where Applicable):**
   In specific jurisdictions (notably the European Union under Directive 96/9/EC and the United Kingdom), sui generis database rights can protect substantial investment in obtaining, verifying, or presenting the contents of a database, restricting unauthorized systematic extraction of substantial parts.
4. **Website Terms of Use versus Customer Platform Terms:**
   A critical distinction exists between unauthenticated visitors browsing public marketing or pricing pages and authenticated customers who sign a Master Subscription Agreement or Terms of Service to access a SaaS platform. Clauses restricting "use of the Services" typically govern platform subscribers, whereas website browsing terms govern public site traffic. The enforceability of website browsewrap terms varies across jurisdictions.
5. **Separation of Operational Permission Dimensions:**
   Permission cannot be treated as a binary switch. GeekyGadgets maintains strict separation across six dimensions:
   - *Manual Research:* Visual inspection by a human researcher in a standard browser.
   - *Factual Storage:* Recording verified, structured data points in internal machine-readable datasets.
   - *Internal Comparative Analysis:* Analyzing products side-by-side for research evaluation.
   - *Commercial Republication:* Publishing reports, matrices, or recommendations to third parties.
   - *Automated Extraction:* Scripted, programmatic, or headless fetching of pages (strictly prohibited).
   - *Public API Access:* Programmatic interaction with vendor endpoints (requires formal authorization).
6. **Internal Evidence Retention versus Commercial Republication:**
   Retaining concise evidentiary excerpts ($\le 300$ characters) in internal audit files for provenance and fact verification is legally and operationally distinct from publishing commercial directory profiles. All commercial publications must consist entirely of original editorial analysis and synthesis, with zero verbatim reproduction of vendor marketing collateral.

---

## 4. Vendor-by-Vendor Contractual Scope & Terms Analysis

### 4.1 Lemlist (`cand_out_003`)
- **Corporate Entity:** lempire SAS (Paris, France)
- **Governing Agreement:** Terms and Conditions of Sale & Terms of Service
- **Effective / Updated Date:** November 4, 2026
- **Terms URL:** `https://www.lemlist.com/terms-of-service`
- **Operative Excerpts:**
  > **Section 4.3.6.3(a):** *"reproduce, adapt or modify the Services, create derivative works of the Services or develop competing products;"*
  > **Section 4.3.6.3(k):** *"use data mining techniques, robots, or similar data gathering and extraction tools (except via the official API and MCP within their defined limitations, and never for bulk operations);"*
- **Legal Scope Analysis & Dimension Review:**
  - *Manual Research:* A human researcher viewing `www.lemlist.com` or `developer.lemlist.com` in a standard desktop browser without logging in does not deploy automated data extraction tools.
  - *Automated Extraction:* Section 4.3.6.3(k) explicitly restricts robots and data gathering tools. GeekyGadgets enforces 100% manual browser research; automated extraction is `Prohibited`.
  - *Contractual Scope of "Competing Products" (§4.3.6.3(a)):* Lemlist's core Service is cold email outreach and sales engagement software. GeekyGadgets Intelligence is an independent B2B research directory and comparison platform; it does not build or operate cold email infrastructure. However, whether developing an independent comparative software database could be broadly characterized as developing a "competing product" or "derivative work" under French or international contract law remains an unresolved question.
  - *Customer Terms vs Public Browsing:* Section 4.3.6 appears within customer obligations for users of the Services. Public web visitors do not enter into a subscription agreement merely by viewing pricing.
  - *Factual Storage vs Commercial Republication:* Factual storage of tier names and prices for internal evaluation is distinct from public publication. Public directory profiles must contain original editorial text only.
- **Unresolved Legal-Scope Questions:**
  - *Question 1:* Does Section 4.3.6.3(a) apply to public website visitors who have not registered an account or agreed to Customer Terms?
  - *Question 2:* Could a commercial software intelligence platform containing structured comparative records of Lemlist be construed as a "competing product" or "derivative work" under lempire SAS terms?
- **Permission Determinations:**
  - Manual Research: `Allowed`
  - Factual Storage: `Allowed` (Internal research records of public facts)
  - Internal Comparative Analysis: `Allowed`
  - Commercial Republication: `Restricted` (Original editorial synthesis only; seek legal review regarding public commercial directory)
  - Automated Extraction: `Prohibited`
  - Public API Access: `Permission required`
- **Final Disposition:** **`Proceed`** (Approved for manual profiling in Batch 4; unresolved scope questions recorded)

---

### 4.2 Saleshandy (`cand_out_004`)
- **Corporate Entity:** Saleshandy Inc. (Middletown, DE, USA) / Saleshandy – Ikigai Infotech LLP (Ahmedabad, Gujarat, India)
- **Governing Agreement:** Terms of Service
- **Effective / Updated Date:** May 5, 2026
- **Terms URL:** `https://www.saleshandy.com/terms-of-service/`
- **Operative Excerpts:**
  > **Section 6 (Acceptable Use):** *"Crawl, scrape, copy, or reverse engineer the Services."*
  > **Section 12 (Intellectual Property):** *"The Services, the 'Saleshandy' trademark, and all materials made available by Saleshandy—including but not limited to software, code, designs... and documentation—are the exclusive property of Saleshandy – Ikigai Infotech LLP."*
- **Legal Scope Analysis & Dimension Review:**
  - *Services vs Public Marketing Pages:* Section 6 prohibits crawling, scraping, copying, or reverse engineering "the Services". In SaaS agreements, "the Services" typically refers to the hosted software application and authenticated user portal. Public marketing pages (`www.saleshandy.com/pricing/`) and the public OpenAPI endpoint (`open-api.saleshandy.com/api-doc/`) are unauthenticated public documents.
  - *Contractual Restrictions on Copying:* Even though factual metadata (e.g. email limits, plan names) is not copyrightable, contractual terms could attempt to restrict copying. If Section 6 is interpreted to extend to public marketing pages, copying text could be restricted. GeekyGadgets relies on manual observation and internal factual storage, not automated scraping or verbatim text reproduction.
  - *Commercial Billing Architecture:* Operational vendor is Ikigai Infotech LLP in India; self-serve billing is processed via Paddle.com as Merchant of Record in USD.
- **Unresolved Legal-Scope Questions:**
  - *Question 1:* Does Section 6's prohibition on "copying... the Services" extend to recording public subscription plan names and pricing numbers from unauthenticated marketing pages?
  - *Question 2:* Does the OpenAPI specification hosted at `open-api.saleshandy.com/api-doc/` carry an implied public evaluation license for API metadata documentation?
- **Permission Determinations:**
  - Manual Research: `Allowed`
  - Factual Storage: `Allowed` (Factual plan metadata)
  - Internal Comparative Analysis: `Allowed`
  - Commercial Republication: `Restricted` (Original editorial synthesis; no reproduction of documentation)
  - Automated Extraction: `Prohibited`
  - Public API Access: `Permission required`
- **Final Disposition:** **`Proceed`** (Approved for manual profiling in Batch 4)

---

### 4.3 Outreach (`cand_out_005`)
- **Corporate Entity:** Outreach, Inc. (Seattle, WA, USA)
- **Governing Agreements:**
  1. Outreach Services Terms of Service (Last updated: April 12, 2024; `https://www.outreach.io/legal/terms-of-service`)
  2. Outreach Acceptable Use Policy (`https://www.outreach.io/legal/acceptable-use-policy`)
  3. Website Terms of Use & Privacy Policy (`https://www.outreach.ai/`)
- **Operative Excerpts:**
  > **Terms of Service (Software & Updates):** *"You must not attempt to reverse engineer the Software or encourage or assist anyone else to do so."*
  > **Acceptable Use Policy:** Restricts platform abuse, unauthorized system monitoring, or transmitting malicious code.
- **Legal Scope Analysis & Dimension Review:**
  - *Terms Version & Date Calibration:* Outreach legal terms are governed by the April 12, 2024 Terms of Service. Previous informal references to 2025 or 2026 revisions are corrected to April 12, 2024.
  - *Customer Terms vs Public Website:* The Services Terms of Service govern customers who execute an Order Form or use the Outreach hosted platform. Public marketing pages (`www.outreach.ai`, redirected from `www.outreach.io`) and developer documentation (`developers.outreach.io`, redirected from `api.outreach.io`) are accessible without accepting the customer contract.
  - *Reverse Engineering Restrictions:* Restrictions on reverse engineering apply to software binary inspection, decompilation, or decompiling the Outreach platform. Inspecting public feature overviews and developer documentation endpoints does not constitute software reverse engineering.
  - *Enterprise Commercial Model:* Outreach operates an enterprise quote-based sales motion. Public pricing figures are not listed; records will carry `listed_price: null` and `pricing_status: "Custom / quote-based"`.
- **Unresolved Legal-Scope Questions:**
  - *Question 1:* Does Outreach assert proprietary database rights over API endpoint descriptions hosted at `developers.outreach.io`?
  - *Question 2:* What specific restrictions govern commercial comparative reviews under Outreach's general Website Terms of Use?
- **Permission Determinations:**
  - Manual Research: `Allowed` (across all 4 hostnames)
  - Factual Storage: `Allowed` (Public capability and integration facts; `listed_price: null`)
  - Internal Comparative Analysis: `Allowed`
  - Commercial Republication: `Restricted` (Original editorial analysis only)
  - Automated Extraction: `Prohibited`
  - Public API Access: `Permission required`
- **Final Disposition:** **`Proceed`** (Approved for manual profiling in Batch 4 across 4 hostnames)

---

### 4.4 ActiveCampaign (`cand_mkt_002`)
- **Corporate Entity:** ActiveCampaign, LLC (Chicago, IL, USA)
- **Governing Agreement:** Terms of Service & Acceptable Use Policy
- **Effective / Updated Date:** October 19, 2026
- **Terms URL:** `https://www.activecampaign.com/legal/terms-of-service`
- **Operative Excerpts:**
  > **Section 5.1 (Prohibited Conduct):** Restricts using automated devices, spiders, robots, or extraction methods; prohibits unauthorized access or overloading infrastructure.
  > **Section 8 (Intellectual Property Rights):** *"ActiveCampaign owns all rights, title, and interest in and to the Services, websites, documentation, software, trademarks, and content. You may not copy, reproduce, modify, or distribute proprietary materials without authorization."*
- **Legal Scope Analysis & Dimension Review:**
  - *Manual Research vs Systematic Factual Storage:* Public browsing of pricing tables (`www.activecampaign.com/pricing`) is permitted. However, permission to view public pages does not automatically grant a broad license to systematically harvest entire website contents. GeekyGadgets enforces manual extraction limited to high-level plan tiers (Starter, Plus, Pro, Enterprise) and contact tier bands.
  - *Automated Extraction Ban:* Section 5.1 explicitly prohibits automated scraping devices. GeekyGadgets strictly enforces 100% manual desktop browser research.
  - *Proprietary Documentation & Intellectual Property:* Section 8 reserves proprietary rights in documentation and site content. Internal audit evidence stores only concise excerpts ($\le 300$ characters) for verification. Commercial directory descriptions must be entirely original editorial text.
- **Unresolved Legal-Scope Questions:**
  - *Question 1:* Does systematic compilation of multi-tier pricing matrices from public tables conflict with Section 8's reproduction restrictions if published commercially?
  - *Question 2:* Does unauthenticated review of `developers.activecampaign.com` grant an implied license to reference API endpoints in independent technical compatibility matrices?
- **Permission Determinations:**
  - Manual Research: `Allowed`
  - Factual Storage: `Allowed` (Plan tiers, limits, and public API capabilities)
  - Internal Comparative Analysis: `Allowed`
  - Commercial Republication: `Restricted` (Original editorial synthesis only)
  - Automated Extraction: `Prohibited`
  - Public API Access: `Permission required`
- **Final Disposition:** **`Proceed`** (Approved for manual profiling in Batch 4)

---

### 4.5 WebEngage (`cand_mkt_004`)
- **Corporate Entity:** Webklipper Technologies Pvt. Ltd. (Mumbai, Maharashtra, India)
- **Governing Agreement:** Master Subscription Agreement & Website Terms of Use
- **Effective / Updated Date:** 2026
- **Terms URL:** `https://webengage.com/terms-of-service/`
- **Operative Excerpts:**
  > **Section 6 (Platform Restrictions):** *"Shall not modify, reproduce, reverse engineer, sublicense, distribute, assign, transfer, rent, lease or create any derivative work of any part of the Platform; not permit any third parties to use the Platform other than the authorized Users..."*
- **Legal Scope Analysis & Dimension Review:**
  - *Customer Agreement vs Public Site:* Section 6 of the Master Subscription Agreement governs subscribers accessing the WebEngage Platform. Public visitors inspecting marketing pages (`webengage.com`) and developer documentation (`docs.webengage.com`) do not enter into the Master Subscription Agreement.
  - *Platform Derivative Works:* The prohibition against creating "derivative works of any part of the Platform" refers to competing software or modified software packages derived from WebEngage code. An independent research directory evaluating WebEngage's capabilities is not a derivative work of the software platform.
  - *Commercial Calibration:* WebEngage employs sales-led, custom quote pricing based on Monthly Active Users (MAU). Records will carry `listed_price: null` and `pricing_status: "Custom / quote-based"`.
  - *Domestic Alignment:* Webklipper Technologies Pvt. Ltd. is an Indian entity providing domestic INR billing, GST invoices, and local support.
- **Unresolved Legal-Scope Questions:**
  - *Question 1:* What specific website terms govern unauthenticated visitors on `webengage.com` and `docs.webengage.com`?
  - *Question 2:* Does Webklipper Technologies assert proprietary rights over documentation structure on `docs.webengage.com`?
- **Permission Determinations:**
  - Manual Research: `Allowed`
  - Factual Storage: `Allowed` (High-level capabilities and integration facts)
  - Internal Comparative Analysis: `Allowed`
  - Commercial Republication: `Restricted` (Original editorial synthesis only)
  - Automated Extraction: `Prohibited`
  - Public API Access: `Permission required`
- **Final Disposition:** **`Proceed`** (Approved for manual profiling in Batch 4)

---

### 4.6 Factors.ai (`cand_mkt_005`) — Administrative Hold Analysis
- **Corporate Entity:** Slashbit Inc. d/b/a Factors.ai (Wilmington, DE, USA / Bengaluru, Karnataka, India)
- **Governing Agreements:**
  1. Factors.ai Customer Agreement (Effective: May 17, 2026; `https://www.factors.ai/customer-agreement`)
  2. Factors.ai Website Terms and Conditions (`https://www.factors.ai/terms-of-service`)
- **Evaluated Hostnames:**
  - `www.factors.ai` (Primary marketing & pricing)
  - `help.factors.ai` (Canonical knowledge base & documentation; Intercom-hosted)
  - `docs.factors.ai` (Technical failure; SSL mismatch `DNS:api-prod.factors.ai` and 404; **Unknown**)
- **Operative Excerpts:**
  > **Customer Agreement Section 2.2(viii):** *"“crawl,” “scrape,” or “spider” any page, data, or portion of or relating to the Website(s) or the Services (through the use of manual or automated means);"*
  > **Customer Agreement Section 2.2(x):** *"access or use the Services for the purpose of building a competitive product or service or copying its features or user interface;"*
  > **Website Terms and Conditions:** *"conduct any systematic or automated data collection activities (including without limitation scraping, data mining, data extraction, and data harvesting) on or in relation to this Website without Our express written consent."*
- **Legal Scope Analysis & Dimension Review:**
  1. **The "Manual or Automated Means" Restriction:** Unlike typical SaaS terms that restrict only automated tools or bots, Section 2.2(viii) of the Factors.ai Customer Agreement explicitly prohibits crawling, scraping, or spidering any page or data of the Website(s) **"through the use of manual or automated means"**. This language directly mirrors the restrictive manual monitoring prohibitions found in Hunter.io Terms of Service Section 4.1.
  2. **Systematic Data Collection Ban:** The Website Terms explicitly prohibit **"any systematic or automated data collection activities (including without limitation scraping, data mining, data extraction, and data harvesting) on or in relation to this Website without Our express written consent"**. Compiling a machine-readable catalog of pricing plans, tier limits, and integration mappings represents a systematic factual data collection process.
  3. **Competitive Products & Commercial Database Risk:** Section 2.2(x) bars accessing or using the services to build a competitive product or service. While an independent software intelligence database is not an attribution/ABM tool, the broad drafting creates legal ambiguity regarding commercial derivative databases.
  4. **Strict Compliance Policy:** In accordance with Section 5.1 of [`docs/PHASE_2_COHORT_STATUS_AND_BATCH_PLAN.md`](./PHASE_2_COHORT_STATUS_AND_BATCH_PLAN.md) and project governance guidelines, where contractual terms explicitly restrict manual extraction or systematic data gathering, the project **must not declare factual storage Allowed without affirmative authorization**.
- **Unresolved Contractual Questions:**
  - *Question 1:* Does manual review of public marketing (`www.factors.ai/pricing`) and help pages (`help.factors.ai`) by a human researcher for an independent comparative directory violate Section 2.2(viii)'s prohibition on manual scraping of the Website(s)?
  - *Question 2:* Does storing public pricing tiers and feature names in an internal research repository constitute "systematic data collection" requiring express written consent under the Website Terms?
- **Operational Determination & Governance Action:**
  - **Manual Research (Human Viewing):** `Allowed` for casual browser inspection only.
  - **Factual Storage:** **`Permission required` (Administrative Hold Enforced)**.
  - **Commercial Republication:** `Restricted / On Hold`.
  - **Automated Extraction:** `Prohibited`.
  - **Public API Access:** `Permission required`.
  - **Final Disposition:** **`Hold (Administrative Factual-Storage Hold)`**
  - **Remediation Protocol:** Strictly zero structured research records (`vendors.json`, `products.json`, `pricing_plans.json`, `integrations.json`, `india_suitability.json`, `fact_evidence.json`) will be generated for Factors.ai in Batch 4. Structured capture is paused pending formal written permission from Slashbit Inc. / Factors.ai Inc. or documented legal review.

---

## 5. Vendor Decision Matrix

The table below synthesizes the legal determinations across all six Batch 4 candidates and the gated candidate Brevo:

| Candidate ID | Vendor & Product | Primary Source Hostnames | Key Governing Terms | Effective Date | Manual Research | Fact Storage | Internal Comparison | Commercial Republication | Automated Extraction | Public API | Reviewer Status & Confidence | Final Disposition |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `cand_out_003` | **Lemlist**<br>(lempire SAS) | `www.lemlist.com`<br>`developer.lemlist.com` | Terms & Conditions §4.3.6.3 | 04 Nov 2026 | Allowed | Allowed | Allowed | Restricted (Synthesis) | Prohibited | Permission required | Verified / High | **Proceed** |
| `cand_out_004` | **Saleshandy**<br>(Saleshandy Inc.) | `www.saleshandy.com`<br>`open-api.saleshandy.com` | Terms of Service §6, §12 | 05 May 2026 | Allowed | Allowed | Allowed | Restricted (Synthesis) | Prohibited | Permission required | Verified / High | **Proceed** |
| `cand_out_005` | **Outreach**<br>(Outreach, Inc.) | `www.outreach.io`<br>`www.outreach.ai`<br>`api.outreach.io`<br>`developers.outreach.io` | Terms of Service & AUP | 12 Apr 2024 | Allowed | Allowed | Allowed | Restricted (Synthesis) | Prohibited | Permission required | Verified / High | **Proceed** |
| `cand_mkt_002` | **ActiveCampaign**<br>(ActiveCampaign, LLC) | `www.activecampaign.com`<br>`developers.activecampaign.com` | Terms of Service §5.1, §8 | 19 Oct 2026 | Allowed | Allowed | Allowed | Restricted (Synthesis) | Prohibited | Permission required | Verified / High | **Proceed** |
| `cand_mkt_004` | **WebEngage**<br>(Webklipper Tech.) | `webengage.com`<br>`docs.webengage.com` | Master Subscription Agmt §6 | 2026 | Allowed | Allowed | Allowed | Restricted (Synthesis) | Prohibited | Permission required | Verified / High | **Proceed** |
| `cand_mkt_005` | **Factors.ai**<br>(Factors.ai Inc.) | `www.factors.ai`<br>`help.factors.ai`<br>*(excl. `docs.factors.ai`)* | Customer Agreement §2.2(viii); Website Terms | 17 May 2026 | Allowed (Viewing only) | **Permission required** | Restricted / Hold | Restricted / Hold | Prohibited | Permission required | Verified / High | **Hold (Admin Factual-Storage Hold)** |
| `cand_mkt_003` | **Brevo**<br>(Brevo SAS) | `www.brevo.com`<br>`developers.brevo.com` | Terms of Use §5.4, §8.2 | 2026 | **Gated** | **Gated** | **Gated** | **Gated** | Prohibited | Permission required | Verified / High | **Gated (Legal Profiling Block)** |

---

## 6. Revised 30-Product Research Universe Arithmetic

With the placement of Factors.ai on administrative factual-storage hold, the 30-product research universe ledger is calibrated as follows:

```
30-Product Research Universe
├── Completed Profiles (13 products) [Batches 1, 2, 3]
│   ├── Batch 1 (5): Freshsales [cand_crm_003], Clay [cand_pro_002], Instantly [cand_out_002], Pabbly Connect [cand_wrk_004], Mixpanel [cand_ana_002]
│   ├── Batch 2 (5): Zoho CRM [cand_crm_001], Apollo.io [cand_pro_001], Smartlead.ai [cand_out_001], Customer.io [cand_mkt_001], Make [cand_wrk_001]
│   └── Batch 3 (3): HubSpot CRM [cand_crm_002], Pipedrive [cand_crm_005], ZoomInfo [cand_pro_005]
│
├── Remaining Eligible Candidates for Manual Profiling (12 products)
│   ├── Batch 4 Cleared Candidates (5): Lemlist [cand_out_003], Saleshandy [cand_out_004], Outreach [cand_out_005], ActiveCampaign [cand_mkt_002], WebEngage [cand_mkt_004]
│   └── Batch 5 Scheduled Candidates (7): Zapier [cand_wrk_002], n8n [cand_wrk_003], Workato [cand_wrk_005], PostHog [cand_ana_001], Amplitude [cand_ana_003], Plausible Analytics [cand_ana_004], June.so [cand_ana_005]
│
├── Administrative Factual-Storage Holds (4 products)
│   ├── CRM (1): LeadSquared [cand_crm_004 — Terms 5.1 / WAF 403]
│   ├── Prospecting (2): Lusha [cand_pro_003 — Terms 4 / Zero-PII], Hunter.io [cand_pro_004 — Terms 4.1 Copying Ban]
│   └── Marketing Automation (1): Factors.ai [cand_mkt_005 — Terms 2.2(viii) Manual Scraping Ban / Website Terms]
│
└── Gated Candidate (1 product)
    └── Marketing Automation (1): Brevo [cand_mkt_003 — Terms 5.4 / 8.2 Intelligent Agent Ban]
```

### Quantitative Distribution (30 Products)
- **Completed Profiles:** 13 (43.3%)
- **Eligible Candidates for Profiling:** 12 (40.0%) [5 in Batch 4, 7 in Batch 5]
- **Administrative Factual-Storage Holds:** 4 (13.3%) [LeadSquared `cand_crm_004`, Lusha `cand_pro_003`, Hunter.io `cand_pro_004`, Factors.ai `cand_mkt_005`]
- **Legal Profiling Block / Gated:** 1 (3.3%) [Brevo `cand_mkt_003`]
- **Total Universe:** 30 products (100.0%)

---

## 7. Operational Guidelines for Batch 4 Execution

Following approval of this Source Eligibility Review:
1. **Scope of Profiling:** Manual product profiling will proceed exclusively for the **five cleared candidates**: Lemlist (`cand_out_003`), Saleshandy (`cand_out_004`), Outreach (`cand_out_005`), ActiveCampaign (`cand_mkt_002`), and WebEngage (`cand_mkt_004`).
2. **Strict Exclusion of Factors.ai:** Strictly zero records will be written to `data/research/batch-4/` for Factors.ai (`cand_mkt_005`).
3. **Strict Exclusion of Brevo:** Brevo (`cand_mkt_003`) remains gated and outside profiling.
4. **100% Manual Browser Research:** All data capture will be performed manually in standard desktop browser sessions. Zero scraping, automated crawling, or headless browser automation will be deployed.
5. **No Authenticated Account APIs:** No customer API keys, private tokens, or authenticated sessions will be used for research.
6. **Zero PII Standard:** No individual names, phone numbers, or personal email addresses will be collected.
7. **Quote-Based Packaging Standard:** Outreach and WebEngage records will use `listed_price: null` and `pricing_status: "Custom / quote-based"`.
