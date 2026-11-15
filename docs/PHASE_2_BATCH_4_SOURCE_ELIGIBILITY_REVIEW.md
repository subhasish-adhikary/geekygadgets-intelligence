# Phase 2 Batch 4: Source Eligibility & Legal Scope Review

**Document:** `docs/PHASE_2_BATCH_4_SOURCE_ELIGIBILITY_REVIEW.md`  
**Phase:** Phase 2: Data Foundation — Milestone Phase 2.2: Batch 4 Source Eligibility and Legal Scope Review  
**Version:** 2.0.0 (Final Legal-Scope Remediation)  
**Assessment Date:** 15 November 2026  
**Status:** Completed (15 Hostnames Evaluated; 2 Candidates Approved Conditionally for Internal Research Only; 4 Candidates on Administrative / Conditional Factual-Storage Holds; Brevo Remains Gated)  
**Governing Documents:**
- [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md) (Public Source Register & Data Permission Assessment v1.4.1)
- [`docs/RESEARCH_DATA_DICTIONARY.md`](./RESEARCH_DATA_DICTIONARY.md) (Canonical Research Schema Specification v1.5.3)
- [`docs/PHASE_1_2_PRODUCT_UNIVERSE.md`](./PHASE_1_2_PRODUCT_UNIVERSE.md) (30-Product Research Universe Matrix)
- [`docs/PHASE_2_SOURCE_ASSESSMENT.md`](./PHASE_2_SOURCE_ASSESSMENT.md) (Phase 2 Source Permission Assessment Report)
- [`docs/PHASE_2_COHORT_STATUS_AND_BATCH_PLAN.md`](./PHASE_2_COHORT_STATUS_AND_BATCH_PLAN.md) (Phase 2 Cohort Status & Batch Plan)
- [`docs/PROJECT_STATUS.md`](./PROJECT_STATUS.md) (Single Source of Truth & Project Execution History)

---

## 1. Executive Summary & Remediation Objectives

This document provides a source-grounded, contractually calibrated legal-scope and eligibility review for **Phase 2 Batch 4** (Sales Engagement & Outbound, Marketing Automation & ABM).

Earlier drafts marked several candidate products as `Fact Storage: Allowed` with `Verified / High` confidence based primarily on the observation that marketing and developer documentation pages were publicly accessible without authentication. That reasoning conflated unauthenticated visual browser viewing with affirmative contractual authorization for systematic factual storage, internal database retention, and commercial publication.

In this remediated review, each candidate product is evaluated under its actual current legal documents across **seven distinct operational dimensions**. Permissions and confidence tiers are calibrated to reflect the real ambiguities of vendor terms:
- Where contractual terms define "Services" to encompass vendor websites and prohibit copying, scraping, or data-gathering, factual storage cannot be declared unconditionally permitted.
- Where public visitor terms cannot be verified, permission cannot be invented or presumed.
- Where a vendor's non-compete or content restrictions could plausibly apply to an independent commercial software directory, commercial republication is marked `Permission required`, and private internal research retention is strictly distinguished and marked conditional.

### Key Assessment Findings
1. **Reconciled Hostname Inventory (15 Hostnames):** Exactly 15 unique hostnames were evaluated across the six candidates. 14 hostnames are classified as `approved_manual_only` for visual browser viewing. Exactly 1 hostname (`docs.factors.ai`) is classified as `unknown` due to SSL certificate mismatch (`DNS:api-prod.factors.ai`) and HTTP 404, and is strictly barred from citation.
2. **Two Candidates Conditionally Cleared for Internal Research Only:**
   - **Lemlist (`cand_out_003`):** Manual browser viewing of public marketing pages is permitted. Section 4.3.6.3(k) extraction tool bans are respected by 100% manual review. However, Section 4.3.6.3(a) restricts developing competing products and derivative works; whether an independent commercial comparison directory falls within this restriction remains an open question. Factual storage is approved **conditionally for internal research only**; commercial directory publication is gated pending legal review (`Confidence: Medium`).
   - **ActiveCampaign (`cand_mkt_002`):** Manual browser viewing of public pricing and documentation is permitted. Section 5.1 bans automated scraping tools. However, Section 8 broadly restricts data gathering and copying of ActiveCampaign Content. Factual storage is approved **conditionally for internal research only** (limited strictly to high-level tier metadata, with zero verbatim text); commercial publication is gated pending legal review (`Confidence: Medium`).
3. **Four Candidates Placed on Administrative / Conditional Factual-Storage Holds:**
   - **Saleshandy (`cand_out_004`):** Terms of Service (May 5, 2026) define "Services" to expressly include websites and state use constitutes agreement. Section 6 explicitly prohibits "crawling, scraping, copying, or reverse engineering the Services". Because copying website content is contractually barred, systematically storing plan, pricing, and API metadata carries unmitigated contractual risk. Placed on **Administrative Factual-Storage Hold** (`Confidence: Medium`).
   - **Outreach (`cand_out_005`):** Outreach Services Terms of Service (last updated April 12, 2024; `https://www.outreach.ai/terms`) define Services to include websites and state use constitutes agreement. The Responsibilities section prohibits copying, downloading, or sharing content without rights. Furthermore, Outreach publishes zero self-serve pricing (`listed_price: null`). Placed on **Administrative Factual-Storage Hold** (`Confidence: Medium`).
   - **WebEngage (`cand_mkt_004`):** WebEngage's India Master Subscription Agreement (`https://dev.webengage.com/legal/msa-in/`, updated December 19, 2025) Section 3.8 restricts Platform reverse engineering and derivative works, but Section 2.1 ties Platform access strictly to executing an Order Form. No standalone public website terms governing unauthenticated visitors on `webengage.com` or `docs.webengage.com` were identified. In the absence of verified public visitor terms, permission to systematically collect or store facts cannot be presumed. Placed on **Administrative Factual-Storage Hold** (`Confidence: Unresolved`).
   - **Factors.ai (`cand_mkt_005`):** Customer Agreement (May 17, 2026) Section 2.2(viii) explicitly prohibits crawling, scraping, or spidering any page or data of Website(s) **"through the use of manual or automated means"**, and Website Terms ban systematic data collection. Placed on **Administrative Factual-Storage Hold** (`Confidence: Verified / High`).
4. **One Candidate Remains Legally Gated:**
   - **Brevo (`cand_mkt_003`):** Retains its formal legal profiling block under Terms of Use Section 5.4 (intelligent agent ban) and Section 8.2 (scraping/recording ban). Excluded from Batch 4 (`Confidence: Verified / High`).

---

## 2. Seven Operational Dimensions of Source Governance

GeekyGadgets Intelligence decouples data collection and utilization across seven distinct operational and legal dimensions:

1. **Human Viewing of Public Pages:** A human researcher visiting unauthenticated, publicly accessible marketing, pricing, or developer documentation pages in a standard desktop browser.
2. **Manual Extraction or Recording of Factual Information:** A human researcher manually observing and taking notes on objective facts (e.g. tier names, numeric prices, feature limits, integration names).
3. **Retention of Structured Facts in Private Research Repository:** Writing and storing machine-readable JSON records (`vendors.json`, `products.json`, `pricing_plans.json`, `integrations.json`, `india_suitability.json`) in the project's private Git repository.
4. **Internal Comparative Analysis:** Programmatically or editorially comparing stored facts side-by-side to understand market fit, segment alignment, and trade-offs for research purposes.
5. **Publication of Factual Comparisons in a Commercial Directory:** Publishing structured comparison cards, matrix tables, and product listings on a publicly accessible commercial website or intelligence product.
6. **Publication of Original Editorial Synthesis:** Publishing original narrative reports, stack architecture blueprints, and analytical summaries that do not quote or reproduce vendor proprietary text.
7. **Automated Extraction and Public API Use:** Deploying automated scripts, scrapers, headless browsers, or making API calls to extract data. (Automated extraction on vendor web pages is strictly `Prohibited` across all categories; account-holder APIs do not authorize public research extraction).

---

## 3. Vendor-by-Vendor Contractual Scope & Terms Analysis

### 3.1 Lemlist (`cand_out_003`)
- **Corporate Entity:** lempire SAS (Paris, France)
- **Governing Agreement:** Terms and Conditions of Sale & Terms of Service
- **Effective / Updated Date:** November 4, 2026
- **Terms URL:** `https://www.lemlist.com/legal/terms`
- **Operative Contractual Excerpts ($\le 300$ chars):**
  > **Section 4.3.6.3(a):** *"reproduce, adapt or modify the Services, create derivative works of the Services or develop competing products;"*
  > **Section 4.3.6.3(k):** *"use data mining techniques, robots, or similar data gathering and extraction tools (except via the official API and MCP within their defined limitations, and never for bulk operations);"*
- **Seven-Dimension Analysis:**
  1. *Human Viewing:* `Allowed`. Visiting `www.lemlist.com` or `developer.lemlist.com` in a desktop browser is standard public viewing. Section 1.1 defines the website and services, but Section 1.3 and 1.5 link full agreement to Order Form execution.
  2. *Manual Recording:* `Allowed`. Observing plan names and pricing does not deploy robots or data-gathering tools under §4.3.6.3(k).
  3. *Retention in Private Repository:* `Conditional`. Storing factual tier metadata (e.g. email limits, CRM integration support) for internal evaluation is permitted, provided zero verbatim marketing text or visual assets are stored.
  4. *Internal Comparative Analysis:* `Allowed`. Comparing Lemlist's feature set against alternatives for private research does not create a market product.
  5. *Commercial Directory Publication:* `Permission required`. Section 4.3.6.3(a) restricts developing "competing products" and creating "derivative works". While GeekyGadgets is not a cold email tool, whether a commercial software directory that monetizes comparative reviews of Lemlist could be argued to fall within this restriction is an unresolved question.
  6. *Original Editorial Synthesis:* `Restricted (Pending Legal Review)`. Synthesizing general commentary is permissible under copyright, but commercial marketing of recommendations requires caution.
  7. *Automated Extraction / API:* `Prohibited` (Section 4.3.6.3(k) and Source Register rules).
- **Unresolved Legal-Scope Questions:**
  - *Question 1:* Does Section 4.3.6.3(a) apply to public website visitors who have not registered an account or executed an Order Form?
  - *Question 2:* Could an independent commercial B2B software intelligence directory evaluating Lemlist against competitors be construed as a "competing product" or "derivative work" under lempire SAS terms?
- **Operational Disposition:** **`Conditional Proceed (Internal Factual Storage Only; Commercial Republication Gated Pending Legal Review)`**  
  *Confidence:* `Medium`.

---

### 3.2 Saleshandy (`cand_out_004`)
- **Corporate Entity:** Saleshandy Inc. (Middletown, DE, USA) / Saleshandy – Ikigai Infotech LLP (Ahmedabad, Gujarat, India)
- **Governing Agreement:** Terms of Service
- **Effective / Updated Date:** May 5, 2026
- **Terms URL:** `https://www.saleshandy.com/terms` (and `https://www.saleshandy.com/terms-of-service/`)
- **Operative Contractual Excerpts ($\le 300$ chars):**
  > **Section 6 (Acceptable Use):** *"Crawl, scrape, copy, or reverse engineer the Services."*
  > **Section 12 (Intellectual Property):** *"The Services, the 'Saleshandy' trademark, and all materials made available by Saleshandy—including but not limited to software, code, designs... and documentation—are the exclusive property of Saleshandy – Ikigai Infotech LLP."*
- **Seven-Dimension Analysis:**
  1. *Human Viewing:* `Allowed`. Ordinary viewing of public pages in a browser.
  2. *Manual Recording:* `Permission required`. The Terms explicitly define "Services" to encompass the vendor's websites, applications, and documentation, and state that use of the Services in any way constitutes agreement. Section 6 explicitly prohibits "copying... the Services".
  3. *Retention in Private Repository:* `Permission required`. Because "Services" includes the website, and copying the Services is barred by contract, systematically recording and storing plan names, prices, limits, and API parameters in a structured JSON database represents copying of website information that cannot be defended without affirmative written permission. Non-copyrightability of raw facts does not override contractual promises where a contract is deemed formed.
  4. *Internal Comparative Analysis:* `Conditional / Restricted` (Dependent on clearing storage).
  5. *Commercial Directory Publication:* `Permission required`.
  6. *Original Editorial Synthesis:* `Restricted`.
  7. *Automated Extraction / API:* `Prohibited`.
- **Unresolved Legal-Scope Questions:**
  - *Question 1:* Does Section 6's contractual ban on "copying... the Services" enforceably bind unauthenticated website visitors who browse public pricing pages?
  - *Question 2:* Does Saleshandy interpret recording factual plan names and prices from its website as "copying the Services"?
- **Operational Disposition:** **`Hold (Administrative Factual-Storage Hold)`**  
  *Confidence:* `Medium`. Structured factual capture is paused pending formal written permission or documented legal advice. Strictly zero structured research records will be generated in Batch 4.

---

### 3.3 Outreach (`cand_out_005`)
- **Corporate Entity:** Outreach, Inc. (Seattle, WA, USA)
- **Governing Agreements:**
  1. Outreach Services Terms of Service (Last updated: April 12, 2024; `https://www.outreach.ai/terms` / `https://www.outreach.io/legal/terms-of-service`)
  2. Outreach Acceptable Use Policy (`https://www.outreach.io/legal/acceptable-use-policy`)
- **Operative Contractual Excerpts ($\le 300$ chars):**
  > **Customer Responsibilities:** *"You must not... copy, download, or share content or information unless you have the required rights and licenses."*
  > **Software & Updates:** *"You must not attempt to reverse engineer the Software or encourage or assist anyone else to do so."*
- **Seven-Dimension Analysis:**
  1. *Human Viewing:* `Allowed` across all four registered hostnames (`www.outreach.io`, `www.outreach.ai`, `api.outreach.io`, `developers.outreach.io`).
  2. *Manual Recording:* `Permission required`. The Terms of Service state that "Services" includes the Outreach website, hosted services, and software, and that any use of the Services constitutes acceptance. The Responsibilities clause restricts copying, downloading, or sharing content without rights.
  3. *Retention in Private Repository:* `Permission required`. Outreach does not publish transparent pricing on its website; its commercials are strictly sales-led enterprise contracts (`listed_price: null`). Systematically extracting capability data and developer documentation into an internal repository raises contractual copying concerns under the broad definition of Services.
  4. *Internal Comparative Analysis:* `Conditional / Restricted`.
  5. *Commercial Directory Publication:* `Permission required`.
  6. *Original Editorial Synthesis:* `Restricted`.
  7. *Automated Extraction / API:* `Prohibited`.
- **Unresolved Legal-Scope Questions:**
  - *Question 1:* Do the Outreach Services Terms of Service (April 12, 2024) enforceably restrict unauthenticated public visitors from recording factual feature availability from `developers.outreach.io`?
  - *Question 2:* Does Outreach assert proprietary database rights over API endpoint descriptions hosted at `developers.outreach.io`?
- **Operational Disposition:** **`Hold (Administrative Factual-Storage Hold)`**  
  *Confidence:* `Medium`. Structured factual capture is paused pending written permission or documented legal review. Strictly zero structured research records will be created in Batch 4.

---

### 3.4 ActiveCampaign (`cand_mkt_002`)
- **Corporate Entity:** ActiveCampaign, LLC (Chicago, IL, USA)
- **Governing Agreement:** Terms of Service & Acceptable Use Policy
- **Effective / Updated Date:** October 19, 2026
- **Terms URL:** `https://www.activecampaign.com/legal/terms-of-service`
- **Operative Contractual Excerpts ($\le 300$ chars):**
  > **Section 5.1 (Prohibited Conduct):** *"use any robot, spider, scraper, deep link or other similar automated data gathering or extraction tools, program, algorithm or methodology to access, acquire, copy or monitor our Services"*
  > **Section 8 (Intellectual Property Rights):** *"ActiveCampaign owns all rights, title, and interest in and to the Services, websites, documentation, software, trademarks, and content. You may not copy, reproduce, modify, or distribute proprietary materials without authorization."*
- **Seven-Dimension Analysis:**
  1. *Human Viewing:* `Allowed`. Public viewing of marketing and documentation portals.
  2. *Manual Recording:* `Allowed`. Human observation of tier names (Starter, Plus, Pro, Enterprise) and contact tier bands does not use automated devices under §5.1.
  3. *Retention in Private Repository:* `Conditional`. Section 8 broadly protects ActiveCampaign websites, documentation, and content against copying, reproduction, or commercial use without authorization. One-time human recording of public pricing tier limits and feature flags does not reproduce creative expression, but systematic extraction of entire documentation trees would raise intellectual property concerns. Factual storage is approved strictly for high-level plan metadata, with zero verbatim text capture.
  4. *Internal Comparative Analysis:* `Allowed`.
  5. *Commercial Directory Publication:* `Permission required`. Section 8 limits commercial reproduction and distribution of materials derived from ActiveCampaign content without authorization.
  6. *Original Editorial Synthesis:* `Restricted (Pending Legal Review)`. Commercial publication must consist exclusively of original editorial analysis.
  7. *Automated Extraction / API:* `Prohibited`.
- **Unresolved Legal-Scope Questions:**
  - *Question 1:* Does Section 8's reservation of rights over "documentation and content" restrict publishing commercial comparison tables containing plan names and contact limits?
  - *Question 2:* Does referencing REST API endpoints from `developers.activecampaign.com` require a developer partner agreement?
- **Operational Disposition:** **`Conditional Proceed (Internal Factual Storage Only; Commercial Republication Gated Pending Legal Review)`**  
  *Confidence:* `Medium`.

---

### 3.5 WebEngage (`cand_mkt_004`)
- **Corporate Entity:** Webklipper Technologies Pvt. Ltd. (Mumbai, Maharashtra, India)
- **Governing Agreement Assessed:** Master Subscription Agreement (India)
- **Effective / Updated Date:** December 19, 2025
- **Agreement URL:** `https://dev.webengage.com/legal/msa-in/`
- **Operative Contractual Excerpts ($\le 300$ chars):**
  > **Section 3.8 (Customer Responsibilities):** *"shall not modify, reproduce, reverse engineer, sublicense, distribute, assign, transfer, rent, lease or create any derivative work of any part of the Platform;"*
  > **Section 2.1 (Platform Access):** *"WebEngage shall provide Customer access to the Platform, subject to execution of an Order Form and receipt of applicable Fees."*
- **Seven-Dimension Analysis:**
  1. *Human Viewing:* `Allowed`. Public browsing of `webengage.com` and `docs.webengage.com` is technically unrestricted.
  2. *Manual Recording:* `Permission required (Unresolved)`. The Master Subscription Agreement explicitly governs contracted customers who execute an Order Form (§2.1). Section 3.8 restricts customer actions regarding the Platform.
  3. *Retention in Private Repository:* `Permission required`. No standalone Website Terms of Use governing unauthenticated visitors on `webengage.com` or `docs.webengage.com` was identified. In the absence of verified public visitor terms, permission to systematically harvest or store facts from WebEngage's website and developer documentation cannot be presumed.
  4. *Internal Comparative Analysis:* `Conditional / Restricted`.
  5. *Commercial Directory Publication:* `Permission required`.
  6. *Original Editorial Synthesis:* `Restricted`.
  7. *Automated Extraction / API:* `Prohibited`.
- **Unresolved Legal-Scope Questions:**
  - *Question 1:* What specific website terms or acceptable use policies govern unauthenticated public visitors browsing `webengage.com` and `docs.webengage.com`?
  - *Question 2:* Does Webklipper Technologies assert proprietary rights over public developer documentation that restrict third-party structured research compilation?
- **Operational Disposition:** **`Hold (Administrative Factual-Storage Hold — Unverified Public Terms)`**  
  *Confidence:* `Unresolved`. Structured factual capture is paused pending formal identification of public visitor terms or written permission. Strictly zero structured research records will be created in Batch 4.

---

### 3.6 Factors.ai (`cand_mkt_005`) — Administrative Hold Preserved
- **Corporate Entity:** Slashbit Inc. d/b/a Factors.ai (Wilmington, DE, USA / Bengaluru, Karnataka, India)
- **Governing Agreements:**
  1. Factors.ai Customer Agreement (Effective: May 17, 2026; `https://www.factors.ai/customer-agreement`)
  2. Factors.ai Website Terms and Conditions (`https://www.factors.ai/terms-of-service`)
- **Operative Contractual Excerpts ($\le 300$ chars):**
  > **Customer Agreement Section 2.2(viii):** *"“crawl,” “scrape,” or “spider” any page, data, or portion of or relating to the Website(s) or the Services (through the use of manual or automated means);"*
  > **Website Terms and Conditions:** *"conduct any systematic or automated data collection activities (including without limitation scraping, data mining, data extraction, and data harvesting) on or in relation to this Website without Our express written consent."*
- **Seven-Dimension Analysis:**
  1. *Human Viewing:* `Allowed` (Casual browser inspection only).
  2. *Manual Recording:* `Permission required`. Section 2.2(viii) explicitly bars scraping or spidering any page or data of Website(s) "through the use of manual or automated means".
  3. *Retention in Private Repository:* `Permission required`. Website Terms explicitly ban "systematic or automated data collection activities" without express written consent.
  4. *Internal Comparative Analysis:* `Restricted / On Hold`.
  5. *Commercial Directory Publication:* `Restricted / On Hold`.
  6. *Original Editorial Synthesis:* `Restricted / On Hold`.
  7. *Automated Extraction / API:* `Prohibited`.
- **Operational Disposition:** **`Hold (Administrative Factual-Storage Hold)`**  
  *Confidence:* `Verified / High` (The contractual prohibition is explicit in primary source text). Strictly zero structured research records will be generated.

---

### 3.7 Brevo (`cand_mkt_003`) — Legal Profiling Gate Preserved
- **Corporate Entity:** Brevo SAS (Paris, France)
- **Governing Agreement:** Terms of Use (`https://www.brevo.com/legal/termsofuse/`)
- **Effective / Updated Date:** 2026
- **Operative Contractual Excerpts ($\le 300$ chars):**
  > **Section 5.4 (Intelligent Agents Ban):** *"You are strictly prohibited from... using any engine, software, tool, agent or other device or mechanism (including browsers, spiders, robots, avatars, or intelligent agents) to navigate or search the Site, the Software and the Services..."*
  > **Section 8.2 (Scraping Ban):** *"No license to or regarding any of the Contents is granted... reproduce, make derivative works from... scrape, display, perform, post electronically, transmit, record, or mirror any of the Contents without our prior written permission."*
- **Operational Disposition:** **`Gated (Legal Profiling Block)`**  
  *Confidence:* `Verified / High`. Profiling remains blocked. Excluded from Batch 4.

---

## 4. Reconciled Hostname Inventory (15 Hostnames)

| Hostname | Associated Vendor | Candidate ID | Canonical Role | Hostname Status | Manual Research | Fact Storage | Commercial Republication | Automated Extraction | Public API | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| `www.lemlist.com` | Lemlist | `cand_out_003` | Marketing & Pricing | `approved_manual_only` | Allowed | Conditional | Permission required | Prohibited | Permission required | Standard marketing site; desktop browser review only. |
| `developer.lemlist.com` | Lemlist | `cand_out_003` | API Documentation | `approved_manual_only` | Allowed | Conditional | Permission required | Prohibited | Permission required | Mintlify-hosted portal; 308 redirects to `/api-reference/...`. |
| `www.saleshandy.com` | Saleshandy | `cand_out_004` | Marketing & Pricing | `approved_manual_only` | Allowed | Permission required | Permission required | Prohibited | Permission required | Terms §6 bans copying Services (websites); Fact Storage on hold. |
| `open-api.saleshandy.com` | Saleshandy | `cand_out_004` | Public OpenAPI / Swagger | `approved_manual_only` | Allowed | Permission required | Permission required | Prohibited | Permission required | Canonical Swagger UI active at `/api-doc/`; Fact Storage on hold. |
| `www.outreach.io` | Outreach | `cand_out_005` | Legacy Marketing URL | `approved_manual_only` | Allowed | Permission required | Permission required | Prohibited | Permission required | HTTP 301 permanently redirecting to `www.outreach.ai`. |
| `www.outreach.ai` | Outreach | `cand_out_005` | Canonical Marketing & Pricing | `approved_manual_only` | Allowed | Permission required | Permission required | Prohibited | Permission required | Terms define Services to include website; Fact Storage on hold. |
| `api.outreach.io` | Outreach | `cand_out_005` | Legacy API Docs URL | `approved_manual_only` | Allowed | Permission required | Permission required | Prohibited | Permission required | HTTP 301 redirecting via S3 bridge to `developers.outreach.io`. |
| `developers.outreach.io` | Outreach | `cand_out_005` | Canonical Developer Portal | `approved_manual_only` | Allowed | Permission required | Permission required | Prohibited | Permission required | Developer API documentation portal; Fact Storage on hold. |
| `www.activecampaign.com` | ActiveCampaign | `cand_mkt_002` | Marketing & Pricing | `approved_manual_only` | Allowed | Conditional | Permission required | Prohibited | Permission required | Public tier pricing matrix; internal storage conditional. |
| `developers.activecampaign.com` | ActiveCampaign | `cand_mkt_002` | Developer Portal | `approved_manual_only` | Allowed | Conditional | Permission required | Prohibited | Permission required | v3 REST API documentation; internal storage conditional. |
| `webengage.com` | WebEngage | `cand_mkt_004` | Marketing & Pricing | `approved_manual_only` | Allowed | Permission required | Permission required | Prohibited | Permission required | Unverified public visitor terms; Fact Storage on hold. |
| `docs.webengage.com` | WebEngage | `cand_mkt_004` | Public Documentation Portal | `approved_manual_only` | Allowed | Permission required | Permission required | Prohibited | Permission required | Unverified public visitor terms; Fact Storage on hold. |
| `www.factors.ai` | Factors.ai | `cand_mkt_005` | Marketing & Pricing | `approved_manual_only` | Allowed | Permission required | Restricted / Hold | Prohibited | Permission required | Customer Agreement §2.2(viii) manual scraping ban; Hold. |
| `help.factors.ai` | Factors.ai | `cand_mkt_005` | Knowledge Base | `approved_manual_only` | Allowed | Permission required | Restricted / Hold | Prohibited | Permission required | Intercom-hosted; §2.2(viii) manual scraping ban; Hold. |
| `docs.factors.ai` | Factors.ai | `cand_mkt_005` | Legacy Docs | `unknown` | Unknown | Unknown | Unknown | Unknown | Unknown | SSL certificate mismatch (`DNS:api-prod.factors.ai`) and 404; strictly excluded. |

---

## 5. Reconciled Vendor Decision Matrix

| Candidate ID | Vendor & Product | Primary Source Hostnames | Key Governing Terms | Effective Date | Manual Research | Fact Storage | Internal Comparison | Commercial Republication | Automated Extraction | Public API | Reviewer Status & Confidence | Final Disposition |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `cand_out_003` | **Lemlist**<br>(lempire SAS) | `www.lemlist.com`<br>`developer.lemlist.com` | Terms & Conditions §4.3.6.3 | 04 Nov 2026 | Allowed | Conditional (Internal) | Allowed | Permission required | Prohibited | Permission required | Unresolved / Medium | **Conditional Proceed (Internal Only)** |
| `cand_out_004` | **Saleshandy**<br>(Saleshandy Inc.) | `www.saleshandy.com`<br>`open-api.saleshandy.com` | Terms of Service §6 | 05 May 2026 | Allowed | **Permission required** | Conditional / Hold | Permission required | Prohibited | Permission required | Verified / Medium | **Hold (Admin Factual-Storage Hold)** |
| `cand_out_005` | **Outreach**<br>(Outreach, Inc.) | `www.outreach.io`<br>`www.outreach.ai`<br>`api.outreach.io`<br>`developers.outreach.io` | Terms of Service (Services def) | 12 Apr 2024 | Allowed | **Permission required** | Conditional / Hold | Permission required | Prohibited | Permission required | Verified / Medium | **Hold (Admin Factual-Storage Hold)** |
| `cand_mkt_002` | **ActiveCampaign**<br>(ActiveCampaign, LLC) | `www.activecampaign.com`<br>`developers.activecampaign.com` | Terms of Service §5.1, §8 | 19 Oct 2026 | Allowed | Conditional (Internal) | Allowed | Permission required | Prohibited | Permission required | Unresolved / Medium | **Conditional Proceed (Internal Only)** |
| `cand_mkt_004` | **WebEngage**<br>(Webklipper Tech.) | `webengage.com`<br>`docs.webengage.com` | India MSA §3.8; Public Terms Unverified | 19 Dec 2025 | Allowed | **Permission required** | Conditional / Hold | Permission required | Prohibited | Permission required | Unresolved | **Hold (Unverified Terms Hold)** |
| `cand_mkt_005` | **Factors.ai**<br>(Factors.ai Inc.) | `www.factors.ai`<br>`help.factors.ai`<br>*(excl. `docs.factors.ai`)* | Customer Agreement §2.2(viii); Website Terms | 17 May 2026 | Allowed (Viewing only) | **Permission required** | Restricted / Hold | Restricted / Hold | Prohibited | Permission required | Verified / High | **Hold (Admin Factual-Storage Hold)** |
| `cand_mkt_003` | **Brevo**<br>(Brevo SAS) | `www.brevo.com`<br>`developers.brevo.com` | Terms of Use §5.4, §8.2 | 2026 | **Gated** | **Gated** | **Gated** | **Gated** | Prohibited | Permission required | Verified / High | **Gated (Legal Profiling Block)** |

---

## 6. Recalculated 30-Product Research Universe Arithmetic

Following rigorous legal reassessment, the 30-product candidate universe is categorized as follows:

```
30-Product Research Universe (100.0%)
├── Completed & Verified Profiles (13 products, 43.3%) [Batches 1, 2, 3]
│   ├── Batch 1 (5): Freshsales [cand_crm_003], Clay [cand_pro_002], Instantly [cand_out_002], Pabbly Connect [cand_wrk_004], Mixpanel [cand_ana_002]
│   ├── Batch 2 (5): Zoho CRM [cand_crm_001], Apollo.io [cand_pro_001], Smartlead.ai [cand_out_001], Customer.io [cand_mkt_001], Make [cand_wrk_001]
│   └── Batch 3 (3): HubSpot CRM [cand_crm_002], Pipedrive [cand_crm_005], ZoomInfo [cand_pro_005]
│
├── Batch 4 Conditional Candidates (2 products, 6.7%)
│   └── Lemlist [cand_out_003], ActiveCampaign [cand_mkt_002]
│       (Approved strictly for internal research/factual storage; commercial republication gated)
│
├── Batch 5 Scheduled Candidates (7 products, 23.3%)
│   └── Zapier [cand_wrk_002], n8n [cand_wrk_003], Workato [cand_wrk_005], PostHog [cand_ana_001], Amplitude [cand_ana_003], Plausible Analytics [cand_ana_004], June.so [cand_ana_005]
│
├── Administrative / Conditional Factual-Storage Holds (7 products, 23.3%)
│   ├── CRM (1): LeadSquared [cand_crm_004 — Terms §5.1 / WAF 403]
│   ├── Prospecting (2): Lusha [cand_pro_003 — Terms §4 / Zero-PII], Hunter.io [cand_pro_004 — Terms §4.1 Copying Ban]
│   ├── Sales Engagement (2): Saleshandy [cand_out_004 — Terms §6 Copying Ban], Outreach [cand_out_005 — Terms Copying Ban & Quote-based]
│   └── Marketing Automation (2): WebEngage [cand_mkt_004 — Unverified Public Terms], Factors.ai [cand_mkt_005 — Agreement §2.2(viii) Manual Scraping Ban]
│
└── Legally Gated (1 product, 3.3%)
    └── Marketing Automation (1): Brevo [cand_mkt_003 — Terms of Use §5.4 / §8.2 Intelligent Agent Ban]
```

### Exact Universe Distribution
- **Completed Profiles:** 13 (43.3%)
- **Conditionally Cleared for Internal Research (Batch 4):** 2 (6.7%) [`Lemlist`, `ActiveCampaign`]
- **Scheduled Candidates (Batch 5):** 7 (23.3%) [`Zapier`, `n8n`, `Workato`, `PostHog`, `Amplitude`, `Plausible Analytics`, `June.so`]
- **Administrative Factual-Storage Holds:** 7 (23.3%) [`LeadSquared`, `Lusha`, `Hunter.io`, `Saleshandy`, `Outreach`, `WebEngage`, `Factors.ai`]
- **Legally Gated Candidate:** 1 (3.3%) [`Brevo`]
- **Total Universe:** 13 + 2 + 7 + 7 + 1 = **30 products (100.0%)**

---

## 7. Operational Directives for Batch 4 Execution

1. **Permitted Scope:** If the steering committee authorizes Batch 4 manual profiling to proceed under conditional terms, it must be restricted strictly to the **two conditionally cleared candidates**: Lemlist (`cand_out_003`) and ActiveCampaign (`cand_mkt_002`).
2. **Internal Research Only:** Factual storage for Lemlist and ActiveCampaign is approved strictly for private internal research datasets (`data/research/batch-4/`). Zero commercial republication, external marketing, or public comparative directory deployment is authorized without prior documented legal advice on lempire SAS §4.3.6.3(a) and ActiveCampaign §8.
3. **Four Batch 4 Holds Enforced:** Strictly zero structured research records (`vendors.json`, `products.json`, `pricing_plans.json`, `integrations.json`, `india_suitability.json`, `fact_evidence.json`) will be generated for:
   - Saleshandy (`cand_out_004`)
   - Outreach (`cand_out_005`)
   - WebEngage (`cand_mkt_004`)
   - Factors.ai (`cand_mkt_005`)
4. **Brevo Profiling Gate Enforced:** Brevo (`cand_mkt_003`) remains strictly gated.
5. **100% Manual Browser Research:** All data capture will be performed manually in standard desktop browser sessions. Zero scraping, automated crawling, or headless browser automation will be deployed.
6. **No Authenticated Account APIs:** No customer API keys, private tokens, or authenticated sessions will be used for research.
7. **Zero PII Standard:** No individual names, phone numbers, or personal email addresses will be collected.
