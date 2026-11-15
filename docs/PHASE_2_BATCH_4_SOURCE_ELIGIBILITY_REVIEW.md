# Phase 2 Batch 4: Source Eligibility & Legal Scope Review

**Document:** `docs/PHASE_2_BATCH_4_SOURCE_ELIGIBILITY_REVIEW.md`  
**Phase:** Phase 2: Data Foundation — Milestone Phase 2.2: Batch 4 Source Eligibility and Legal Scope Review  
**Version:** 1.0.0  
**Assessment Date:** 15 November 2026  
**Status:** Completed (15 Unique Hostnames Evaluated; 5 Candidates Approved for Profiling; 1 Candidate Placed on Administrative Hold; Brevo Remains Gated)  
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

The primary objective is to verify whether the source permissions recorded in the preliminary Phase 2 Source Assessment legitimately permit the **actual intended commercial use case** of GeekyGadgets Intelligence, or whether restrictive contractual terms necessitate administrative holds similar to those enforced for LeadSquared, Lusha, and Hunter.io.

### Key Assessment Findings
1. **Reconciled Hostname Inventory:** Exactly **15 unique hostnames** were evaluated across the six candidates. 14 hostnames are confirmed as `approved_manual_only`. Exactly 1 hostname (`docs.factors.ai`) is classified as `unknown` due to SSL certificate mismatch (`DNS:api-prod.factors.ai`) and HTTP 404, and is strictly barred from citation.
2. **Five Candidates Cleared for Manual Profiling:**
   - **Lemlist (`cand_out_003`):** Terms & Conditions (Nov 4, 2026) Section 4.3.6.3(a) non-compete applies to competing outreach services, not independent market directories; Section 4.3.6.3(k) bans automated extraction, which is fully satisfied by 100% manual browser research.
   - **Saleshandy (`cand_out_004`):** Terms of Service (May 5, 2026) Sections 6 and 12 prohibit automated scraping, reverse engineering, and copying proprietary software/design assets. Manual observation of public pricing and OpenAPI documentation is permitted.
   - **Outreach (`cand_out_005`):** Terms of Service Section 4 prohibit reverse engineering and platform scraping. Manual inspection of public pricing (`outreach.ai`) and developer documentation (`developers.outreach.io`) is permitted.
   - **ActiveCampaign (`cand_mkt_002`):** Terms of Service (Oct 19, 2026) Sections 5.1 and 8 prohibit automated extraction and unauthorized reproduction of proprietary materials. Public pricing and API reference review is permitted.
   - **WebEngage (`cand_mkt_004`):** Terms of Service Section 6 prohibit reverse engineering and unauthorized platform resale. Public marketing and REST API documentation inspection is permitted.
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

## 3. Review Against the GeekyGadgets Intelligence Business Model

To ensure source governance remains robust under scrutiny, vendor terms of use are evaluated against the specific operational activities of GeekyGadgets Intelligence:

1. **Commercial GTM Software Discovery & Categorization:**
   - *Activity:* Categorizing software vendors into functional GTM buckets (e.g. Sales Engagement vs Marketing Automation).
   - *Legal Analysis:* Pure factual taxonomy; non-infringing under copyright and fair use. Permitted across all approved sources.
2. **Vendor Feature, Plan, and Pricing Comparisons:**
   - *Activity:* Comparing publicly disclosed subscription prices, tier limits, contact allowances, and native integrations.
   - *Legal Analysis:* Objective facts (pricing numbers, feature names, plan names) are not copyrightable subject matter under US (`Feist Publications`), EU, or Indian copyright doctrine. However, contractual terms of service can create private restrictions on data gathering that bind visitors. Where a contract prohibits "systematic data collection" or "manual scraping", factual storage must be paused.
3. **Source-Backed Product Intelligence & Claim Auditing:**
   - *Activity:* Storing concise source excerpts ($\le 300$ characters) as evidentiary proof supporting verified claims.
   - *Legal Analysis:* Excerpts are short factual quotations used for transformative verification, attribution, and auditing. Under copyright fair use / fair dealing (Section 52 of Indian Copyright Act, 1957; 17 U.S.C. § 107), short quotations for criticism, review, and reporting are permissible.
4. **GTM Stack Recommendations & Architecture Blueprints:**
   - *Activity:* Synthesizing comparative software recommendations (e.g. "Lemlist + HubSpot vs Saleshandy + Pipedrive").
   - *Legal Analysis:* Original editorial synthesis and proprietary analytical work product. Fully permitted provided no vendor proprietary text or assets are plagiarized.
5. **Future Public-Facing Commercial Intelligence Database:**
   - *Activity:* Publishing searchable directory cards and comparison matrices to business users.
   - *Legal Analysis:* Requires strict decoupling of *Factual Storage* from *Commercial Republication*. Even where factual storage for internal research is permitted, direct commercial republication of vendor documentation, proprietary screenshots, or copied marketing text is prohibited. All public descriptions must be original GeekyGadgets editorial summaries.

---

## 4. Vendor-by-Vendor Contractual Scope & Terms Analysis

### 4.1 Lemlist (`cand_out_003`)
- **Corporate Entity:** lempire SAS (Paris, France)
- **Governing Agreement:** Terms and Conditions of Sale & Terms of Service
- **Effective / Updated Date:** November 4, 2026
- **Terms URL:** `https://www.lemlist.com/terms-of-service`
- **Exact Contractual Excerpts:**
  > **Section 4.3.6.3(a):** *"reproduce, adapt or modify the Services, create derivative works of the Services or develop competing products;"*
  > **Section 4.3.6.3(k):** *"use data mining techniques, robots, or similar data gathering and extraction tools (except via the official API and MCP within their defined limitations, and never for bulk operations);"*
- **Legal Scope Analysis:**
  - *Competing Products Clause (Section 4.3.6.3(a)):* Lemlist's "Services" are cold outreach and email deliverability software. GeekyGadgets Intelligence is an independent B2B research directory and comparison engine, not an email automation platform. We do not develop, distribute, or operate a competing outbound sending product.
  - *Data Gathering Clause (Section 4.3.6.3(k)):* Restricts automated data mining, bots, and crawlers. GeekyGadgets enforces 100% manual browser research with zero automated scraping or bulk tools.
  - *Customer Agreement vs Public Web:* Section 4.3.6 governs registered Customers of the SaaS platform. Public website inspection is conducted without an account.
- **Permission Determinations:**
  - Manual Research: `Allowed`
  - Factual Storage: `Allowed`
  - Internal Comparative Analysis: `Allowed`
  - Commercial Republication: `Restricted` (Original editorial synthesis; no reproduction of Lemlist documentation or marketing copy)
  - Automated Extraction: `Prohibited`
  - Public API Access: `Permission required` (Requires active customer account)
- **Final Disposition:** **`Proceed`** (Approved for manual profiling in Batch 4)

---

### 4.2 Saleshandy (`cand_out_004`)
- **Corporate Entity:** Saleshandy Inc. (Middletown, DE, USA) / Saleshandy – Ikigai Infotech LLP (Ahmedabad, Gujarat, India)
- **Governing Agreement:** Terms of Service
- **Effective / Updated Date:** May 5, 2026
- **Terms URL:** `https://www.saleshandy.com/terms-of-service/`
- **Exact Contractual Excerpts:**
  > **Section 6 (Acceptable Use):** *"Crawl, scrape, copy, or reverse engineer the Services."*
  > **Section 12 (Intellectual Property):** *"The Services, the 'Saleshandy' trademark, and all materials made available by Saleshandy—including but not limited to software, code, designs, HTML/CSS, JavaScript, graphics, visual elements, and documentation—are the exclusive property of Saleshandy – Ikigai Infotech LLP..."*
- **Legal Scope Analysis:**
  - *Crawling & Scraping (Section 6):* Automated extraction is strictly barred. Manual viewing of public pricing pages (`www.saleshandy.com/pricing/`) and OpenAPI documentation (`open-api.saleshandy.com/api-doc/`) in a standard browser does not constitute crawling or scraping.
  - *Intellectual Property (Section 12):* Protects proprietary software, visual design, and documentation from unauthorized reproduction or derivative works. Factual plan details (e.g. Outreach Starter vs Pro plans, 2,000 to 25,000 emails/day caps, warmup limits) are unprotected factual metadata.
  - *Merchant of Record & Contracting Entity:* Billing is processed via Paddle.com as Merchant of Record (MoR) in USD, while the operational vendor entity is Ikigai Infotech LLP in India.
- **Permission Determinations:**
  - Manual Research: `Allowed`
  - Factual Storage: `Allowed`
  - Internal Comparative Analysis: `Allowed`
  - Commercial Republication: `Restricted` (Original analysis only; zero asset reproduction)
  - Automated Extraction: `Prohibited`
  - Public API Access: `Permission required` (API key required for sequence management)
- **Final Disposition:** **`Proceed`** (Approved for manual profiling in Batch 4)

---

### 4.3 Outreach (`cand_out_005`)
- **Corporate Entity:** Outreach, Inc. (Seattle, WA, USA)
- **Governing Agreement:** Terms of Service & Website Terms of Use
- **Effective / Updated Date:** September 2025 / 2026
- **Terms URL:** `https://www.outreach.ai/terms-of-service` (and legacy `https://www.outreach.io/terms-of-service`)
- **Exact Contractual Excerpts:**
  > **Section 4 (Software Restrictions):** *"You must not attempt to reverse engineer the Software or encourage or assist anyone else to do so; however, this restriction will not prohibit reverse engineering for interoperability in the European Union to the extent European Union law forbids such a restriction."*
  > **Website Terms:** Prohibits using crawlers, spiders, or automated scripts to copy, monitor, or mirror site content or probe platform security.
- **Legal Scope Analysis:**
  - *Domain Redirection & Scope:* Outreach rebranded its web presence to `www.outreach.ai`, with `www.outreach.io` executing 301 redirects. Developer docs reside canonically on `developers.outreach.io`. All four hostnames must be tracked to maintain referential integrity.
  - *Competitive Research:* Contractual restrictions govern unauthorized reverse engineering and platform tampering by software licensees. Outreach offers quote-based enterprise pricing; public product marketing and developer documentation disclose enterprise capabilities, integration endpoints, and CRM connectors without requiring account creation.
  - *Commercial Calibration:* Because Outreach does not publish fixed self-serve pricing figures, records must maintain `listed_price: null` and `pricing_status: "Custom / quote-based"`. Zero synthetic pricing may be fabricated.
- **Permission Determinations:**
  - Manual Research: `Allowed` (across all 4 hostnames)
  - Factual Storage: `Allowed` (for publicly disclosed features, plan names, and integrations)
  - Internal Comparative Analysis: `Allowed`
  - Commercial Republication: `Restricted` (Original editorial synthesis only)
  - Automated Extraction: `Prohibited`
  - Public API Access: `Permission required` (OAuth 2.0 customer credentials)
- **Final Disposition:** **`Proceed`** (Approved for manual profiling in Batch 4 across all 4 hostnames)

---

### 4.4 ActiveCampaign (`cand_mkt_002`)
- **Corporate Entity:** ActiveCampaign, LLC (Chicago, IL, USA)
- **Governing Agreement:** Terms of Service & Acceptable Use Policy
- **Effective / Updated Date:** October 19, 2026
- **Terms URL:** `https://www.activecampaign.com/legal/terms-of-service`
- **Exact Contractual Excerpts:**
  > **Section 5.1 (Prohibited Conduct):** Restricts using automated devices, spiders, robots, or extraction methods; prohibits unauthorized access or overloading infrastructure.
  > **Section 8 (Intellectual Property Rights):** *"ActiveCampaign owns all rights, title, and interest in and to the Services, websites, documentation, software, trademarks, and content. You may not copy, reproduce, modify, or distribute proprietary materials without authorization."*
- **Legal Scope Analysis:**
  - *Data Gathering & Access:* Banning data mining and automated extraction applies to automated crawlers. Manual browser viewing of public pricing tiers (Starter, Plus, Pro, Enterprise) and contact scale limits (1,000 to 50,000+ contacts) is permitted.
  - *Documentation & APIs:* Public developer reference at `developers.activecampaign.com` provides complete v3 REST API specifications for integration verification.
  - *Commercial Republication:* Proprietary text, marketing copy, and screenshots may not be republished. Synthesized tier tables and factual attributes are permissible.
- **Permission Determinations:**
  - Manual Research: `Allowed`
  - Factual Storage: `Allowed`
  - Internal Comparative Analysis: `Allowed`
  - Commercial Republication: `Restricted` (Synthesis only)
  - Automated Extraction: `Prohibited`
  - Public API Access: `Permission required` (API key required)
- **Final Disposition:** **`Proceed`** (Approved for manual profiling in Batch 4)

---

### 4.5 WebEngage (`cand_mkt_004`)
- **Corporate Entity:** Webklipper Technologies Pvt. Ltd. (Mumbai, Maharashtra, India)
- **Governing Agreement:** Master Subscription Agreement & Website Terms
- **Effective / Updated Date:** 2026
- **Terms URL:** `https://webengage.com/terms-of-service/`
- **Exact Contractual Excerpts:**
  > **Section 6 (Platform Restrictions):** *"Shall not modify, reproduce, reverse engineer, sublicense, distribute, assign, transfer, rent, lease or create any derivative work of any part of the Platform; not permit any third parties to use the Platform other than the authorized Users; ... or alter, remove or suppress in any manner any of WebEngage Intellectual Property Rights..."*
- **Legal Scope Analysis:**
  - *Platform Use vs Public Website:* Terms restrict modifying, reverse engineering, or creating derivative software of the WebEngage platform. Inspecting public marketing and developer documentation (`docs.webengage.com`) does not infringe platform IP.
  - *India Market Alignment:* WebEngage is a domestic Indian entity (Webklipper Technologies Pvt. Ltd., Mumbai) providing INR billing, GST invoices, and domestic data hosting options.
  - *Custom Pricing:* WebEngage uses sales-led, MAU-based custom pricing. All pricing plan records will carry `listed_price: null` and `pricing_status: "Custom / quote-based"`.
- **Permission Determinations:**
  - Manual Research: `Allowed`
  - Factual Storage: `Allowed`
  - Internal Comparative Analysis: `Allowed`
  - Commercial Republication: `Restricted` (Original synthesis only)
  - Automated Extraction: `Prohibited`
  - Public API Access: `Permission required` (License Code + API Key)
- **Final Disposition:** **`Proceed`** (Approved for manual profiling in Batch 4)

---

### 4.6 Factors.ai (`cand_mkt_005`) — Detailed Administrative Hold Analysis
- **Corporate Entity:** Slashbit Inc. d/b/a Factors.ai (Wilmington, DE, USA / Bengaluru, Karnataka, India)
- **Governing Agreements:**
  1. Factors.ai Customer Agreement (Effective: May 17, 2026; `https://www.factors.ai/customer-agreement`)
  2. Factors.ai Website Terms and Conditions (`https://www.factors.ai/terms-of-service`)
- **Evaluated Hostnames:**
  - `www.factors.ai` (Primary marketing & pricing)
  - `help.factors.ai` (Canonical knowledge base & documentation; Intercom-hosted)
  - `docs.factors.ai` (Technical failure; SSL mismatch `DNS:api-prod.factors.ai` and 404; **Unknown**)
- **Exact Contractual Excerpts:**
  > **Customer Agreement Section 2.2(viii):** *"“crawl,” “scrape,” or “spider” any page, data, or portion of or relating to the Website(s) or the Services (through the use of manual or automated means);"*
  > **Customer Agreement Section 2.2(x):** *"access or use the Services for the purpose of building a competitive product or service or copying its features or user interface;"*
  > **Website Terms and Conditions:** *"conduct any systematic or automated data collection activities (including without limitation scraping, data mining, data extraction, and data harvesting) on or in relation to this Website without Our express written consent."*
- **Legal & Governance Analysis:**
  1. **The "Manual or Automated Means" Restriction:** Unlike typical SaaS terms that restrict only automated scripts, crawlers, or bots, Section 2.2(viii) of the Factors.ai Customer Agreement explicitly prohibits crawling, scraping, or spidering any page or data of the Website(s) **"through the use of manual or automated means"**. This language directly mirrors the restrictive manual monitoring prohibitions found in Hunter.io Terms of Service Section 4.1.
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
| `cand_out_005` | **Outreach**<br>(Outreach, Inc.) | `www.outreach.io`<br>`www.outreach.ai`<br>`api.outreach.io`<br>`developers.outreach.io` | Terms of Service §4 | Sep 2025 / 2026 | Allowed | Allowed | Allowed | Restricted (Synthesis) | Prohibited | Permission required | Verified / High | **Proceed** |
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
│   ├── Batch 1 (5): Freshsales, Clay, Instantly, Pabbly Connect, Mixpanel [PR #9 Merged]
│   ├── Batch 2 (5): Zoho CRM, Apollo.io, Smartlead.ai, Customer.io, Make [PR #12 Merged]
│   └── Batch 3 (3): HubSpot CRM, Pipedrive, ZoomInfo [PR #14 Merged]
│
├── Remaining Eligible Candidates for Manual Profiling (12 products)
│   ├── Batch 4 Cleared Candidates (5): Lemlist, Saleshandy, Outreach, ActiveCampaign, WebEngage
│   └── Batch 5 Candidates (7): Zapier, n8n, Workato, PostHog, Amplitude, Plausible Analytics, June.so
│
├── Administrative Factual-Storage Holds (4 products)
│   ├── CRM (1): LeadSquared [cand_crm_004 — Terms 5.1 / WAF 403]
│   ├── Prospecting (2): Lusha [cand_pro_003 — Terms 4 / Zero-PII], Hunter.io [cand_pro_004 — Terms 4.1 Copying Ban]
│   └── Marketing Automation (1): Factors.ai [cand_mkt_005 — Terms 2.2(viii) Manual Scraping Ban]
│
└── Gated Candidate (1 product)
    └── Marketing Automation (1): Brevo [cand_mkt_003 — Terms 5.4 / 8.2 Intelligent Agent Ban]
```

### Quantitative Distribution (30 Products)
- **Completed Profiles:** 13 (43.3%)
- **Eligible Candidates for Profiling:** 12 (40.0%) [5 in Batch 4, 7 in Batch 5]
- **Administrative Factual-Storage Holds:** 4 (13.3%) [LeadSquared, Lusha, Hunter.io, Factors.ai]
- **Legal Profiling Block / Gated:** 1 (3.3%) [Brevo]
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

