# Phase 2 Cohort Status & Batch Plan: 30-Product Research Universe

**Document:** `docs/PHASE_2_COHORT_STATUS_AND_BATCH_PLAN.md`  
**Phase:** Phase 2.0.1: Cohort Reconciliation and Source Permission Assessment  
**Version:** 1.0.0  
**Date Established:** 14 November 2026  
**Status:** Active Research Plan (20 Profiled, 2 Conditional Batch 4, 7 Administrative Holds, 1 Gated)  
**Governing Documents:**
- [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md) (Public Source Register & Data Permission Assessment v1.4.3)
- [`docs/RESEARCH_DATA_DICTIONARY.md`](./RESEARCH_DATA_DICTIONARY.md) (Canonical Research Schema Specification v1.5.4)
- [`docs/PHASE_1_2_PRODUCT_UNIVERSE.md`](./PHASE_1_2_PRODUCT_UNIVERSE.md) (30-Product Research Universe Matrix)
- [`docs/PHASE_2_SOURCE_ASSESSMENT.md`](./PHASE_2_SOURCE_ASSESSMENT.md) (Phase 2 Source Permission Assessment Report v1.1.0)
- [`docs/ROADMAP.md`](./ROADMAP.md) (Product Roadmap)

---

## 1. Executive Summary & Reconciliation Baseline

This document establishes the official tracking ledger, cohort status, and structured batch plan for completing the GeekyGadgets Intelligence **30-Product Research Universe** during Phase 2 (Data Foundation).

### 1.1 Current Dataset State
Structured product research was executed across two manual profiling batches in Phase 1 and two in Phase 2:
- **Batch 1 (5 products):** `Freshsales` (`cand_crm_003`), `Clay` (`cand_pro_002`), `Instantly` (`cand_out_002`), `Pabbly Connect` (`cand_wrk_004`), `Mixpanel` (`cand_ana_002`) — merged into `main` via PR #9 (commit `ac78471`).
- **Batch 2 (5 products):** `Zoho CRM` (`cand_crm_001`), `Apollo.io` (`cand_pro_001`), `Smartlead.ai` (`cand_out_001`), `Customer.io` (`cand_mkt_001`), `Make` (`cand_wrk_001`) — merged into `main` via PR #12 (commit `8c2bf0e`).
- **Batch 3 (3 products):** `HubSpot CRM` (`cand_crm_002`), `Pipedrive` (`cand_crm_005`), `ZoomInfo` (`cand_pro_005`) — merged into `main` via PR #14 (commit `e6bf5a6`). (LeadSquared, Lusha, and Hunter.io paused under administrative factual-storage holds).
- **Batch 5 (7 products):** `Zapier` (`cand_wrk_002`), `n8n` (`cand_wrk_003`), `Workato` (`cand_wrk_005`), `PostHog` (`cand_ana_001`), `Amplitude` (`cand_ana_003`), `Plausible Analytics` (`cand_ana_004`), `June.so` (`cand_ana_005`) — profiled in Phase 2 Batch 5 (139 fact claims, 27 pricing plans, 21 integrations, 7 India suitability records, 51 evidence sources across 13 hostnames).

### 1.2 Cohort Reconciliation Summary (30 Products)

| Status Category | Product Count | Percentage | Products |
|---|---|---|---|
| **Completed Product Profiles** | **20** | 66.7% | `Zoho CRM`, `Freshsales`, `HubSpot CRM`, `Pipedrive`, `Apollo.io`, `Clay`, `ZoomInfo`, `Smartlead.ai`, `Instantly`, `Customer.io`, `Make`, `Pabbly Connect`, `Mixpanel`, `Zapier`, `n8n`, `Workato`, `PostHog`, `Amplitude`, `Plausible Analytics`, `June.so` |
| **Batch 4 Conditional (Internal Only)** | **2** | 6.7% | `Lemlist` (`cand_out_003`), `ActiveCampaign` (`cand_mkt_002`) — Steering Committee Approval Prerequisite |
| **Administrative Factual-Storage Holds** | **7** | 23.3% | `LeadSquared` (`cand_crm_004` — Terms 5.1 / WAF 403), `Lusha` (`cand_pro_003` — Terms 4 / Zero-PII), `Hunter.io` (`cand_pro_004` — Terms copying/monitoring restriction), `Saleshandy` (`cand_out_004` — Terms 6 copying restriction), `Outreach` (`cand_out_005` — Terms Responsibilities content restriction), `WebEngage` (`cand_mkt_004` — India MSA 3.8 / unverified public terms), `Factors.ai` (`cand_mkt_005` — Terms 2.2(viii) manual/automated scraping ban / Website Terms systematic data collection ban) |
| **Legal Profiling Block / Gated** | **1** | 3.3% | `Brevo` (`cand_mkt_003` — Terms Section 5.4 / 8.2) |
| **Total Universe** | **30** | 100.0% | 5 products across 6 canonical GTM categories |

---

## 2. Master 30-Candidate Cohort Status Tracking Ledger

The table below tracks all 30 candidate products across their canonical category, research batch allocation, profiling status, source permission status, required hostname inventory, technical/legal caveats, and scheduled next action:

| Candidate ID | Product and Vendor | Canonical Category | Research Batch | Profile Status | Source Permission Status | Required Hostnames | Unresolved Permission Issues & Technical Caveats | Next Action |
|---|---|---|---|---|---|---|---|---|
| `cand_crm_001` | **Zoho CRM**<br>(Zoho Corporation Pvt. Ltd.) | CRM and Revenue Operations | Batch 2 | Complete | Approved (`approved_manual_only`) | 2 (`www.zoho.com`, `help.zoho.com`) | None | Profiled and merged via PR #12 (commit `8c2bf0e`) |
| `cand_crm_002` | **HubSpot CRM**<br>(HubSpot, Inc.) | CRM and Revenue Operations | Batch 3 | Complete | Approved (`approved_manual_only`) | 3 (`www.hubspot.com`, `developers.hubspot.com`, `legal.hubspot.com`) | Developer API requires customer portal token; domestic Indian contracting entity confirmed | Profiled and merged via PR #14 (commit `e6bf5a6`) |
| `cand_crm_003` | **Freshsales**<br>(Freshworks Inc.) | CRM and Revenue Operations | Batch 1 | Complete | Approved (`approved_manual_only`) | 2 (`www.freshworks.com`, `developer.freshsales.io`) | None | Profiled and merged via PR #9 (commit `ac78471`) |
| `cand_crm_004` | **LeadSquared**<br>(MarketXpander Services Pvt. Ltd.) | CRM and Revenue Operations | Batch 3 | Held (Terms 5.1 / WAF 403) | Permission required | 2 (`www.leadsquared.com`, `apidocs.leadsquared.com`) | Cloudflare WAF returns HTTP 403 to automated scripts; Terms 5.1 factual storage hold | Paused on Administrative Hold |
| `cand_crm_005` | **Pipedrive**<br>(Pipedrive Inc.) | CRM and Revenue Operations | Batch 3 | Complete | Approved (`approved_manual_only`) | 2 (`www.pipedrive.com`, `developers.pipedrive.com`) | API requires account holder token | Profiled and merged via PR #14 (commit `e6bf5a6`) |
| `cand_pro_001` | **Apollo.io**<br>(ZenProspect, Inc.) | Prospecting and Enrichment | Batch 2 | Complete | Approved (`approved_manual_only`) | 3 (`www.apollo.io`, `docs.apollo.io`, `knowledge.apollo.io`) | None | Profiled and merged via PR #12 (commit `8c2bf0e`) |
| `cand_pro_002` | **Clay**<br>(Clay Software, Inc.) | Prospecting and Enrichment | Batch 1 | Complete | Approved (`approved_manual_only`) | 4 (`www.clay.com`, `docs.clay.com`, `university.clay.com`, `developers.clay.com`) | None | Profiled and merged via PR #9 (commit `ac78471`) |
| `cand_pro_003` | **Lusha**<br>(Lusha Systems Inc.) | Prospecting and Enrichment | Batch 3 | Held (Terms 4 / Zero-PII) | Permission required | 1 (`www.lusha.com`) | Terms 4 factual storage hold; contact-directory data permanently outside scope | Paused on Administrative Hold |
| `cand_pro_004` | **Hunter.io**<br>(Hunter Web Services, Inc.) | Prospecting and Enrichment | Batch 3 | Held (Terms: Copying Ban) | Permission required | 1 (`hunter.io`) | Terms restrict manual copying/monitoring of website material without prior written consent; factual storage held pending written permission or documented legal review | Paused on Administrative Hold |
| `cand_pro_005` | **ZoomInfo**<br>(ZoomInfo Technologies LLC) | Prospecting and Enrichment | Batch 3 | Complete | Approved (`approved_manual_only`) | 2 (`www.zoominfo.com`, `api-docs.zoominfo.com`) | Cloudflare anti-bot active; quote-based enterprise commercials | Profiled and merged via PR #14 (commit `e6bf5a6`) |
| `cand_out_001` | **Smartlead.ai**<br>(521 Products Pty Ltd) | Sales Engagement and Outbound | Batch 2 | Complete | Approved (`approved_manual_only`) | 3 (`www.smartlead.ai`, `api.smartlead.ai`, `helpcenter.smartlead.ai`) | None | Profiled and merged via PR #12 (commit `8c2bf0e`) |
| `cand_out_002` | **Instantly**<br>(Instantly Technologies Inc.) | Sales Engagement and Outbound | Batch 1 | Complete | Approved (`approved_manual_only`) | 2 (`instantly.ai`, `developer.instantly.ai`) | None | Profiled and merged via PR #9 (commit `ac78471`) |
| `cand_out_003` | **Lemlist**<br>(lempire SAS) | Sales Engagement and Outbound | Batch 4 | Conditional (Internal Only) | Viewing: Allowed; Recording: Conditional (internal only); Storage: Conditional (Steering Comm. Approval Required) | 2 (`www.lemlist.com`, `developer.lemlist.com`) | Section 4.3.6.3(a) non-compete scope for commercial directories unresolved; manual recording conditional strictly for private internal research (zero verbatim assets); structured factual storage requires explicit steering committee approval before profiling begins; commercial publication requires permission | Await steering committee approval; internal research only (zero verbatim assets) |
| `cand_out_004` | **Saleshandy**<br>(Saleshandy Inc.) | Sales Engagement and Outbound | Batch 4 | Held (Terms Section 6, 12) | Viewing: Allowed; Recording: Permission required; Storage: Permission required | 2 (`www.saleshandy.com`, `open-api.saleshandy.com`) | Terms (May 5, 2026) define Services to include websites; Section 6 prohibits crawling, scraping, copying, or reverse engineering Services; Section 12 restricts copyright, distribution, and derivative works; factual storage held pending written permission or documented legal review | Paused on Administrative Hold |
| `cand_out_005` | **Outreach**<br>(Outreach, Inc.) | Sales Engagement and Outbound | Batch 4 | Held (Terms Your Responsibilities) | Viewing: Allowed; Recording: Permission required; Storage: Permission required | 4 (`www.outreach.io`, `www.outreach.ai`, `api.outreach.io`, `developers.outreach.io`) | Terms (April 12, 2024 at `https://www.outreach.ai/terms`) define Services to include websites; Your Responsibilities clause restricts copying or downloading content without rights; Software and Updates restricts reverse engineering; quote-based pricing; factual storage held pending written permission or documented legal review | Paused on Administrative Hold |
| `cand_mkt_001` | **Customer.io**<br>(Peaberry Software, Inc.) | Marketing Automation and ABM | Batch 2 | Complete | Approved (`approved_manual_only`) | 1 (`customer.io`) | None | Profiled and merged via PR #12 (commit `8c2bf0e`) |
| `cand_mkt_002` | **ActiveCampaign**<br>(ActiveCampaign, LLC) | Marketing Automation and ABM | Batch 4 | Conditional (Internal Only) | Viewing: Allowed; Recording: Conditional (internal only); Storage: Conditional (Steering Comm. Approval Required) | 2 (`www.activecampaign.com`, `developers.activecampaign.com`) | Section 5.1 restricts automated scripts/scrapers; Section 8 restricts copying ActiveCampaign Content; manual recording conditional strictly for private internal research (zero verbatim assets); structured factual storage requires explicit steering committee approval before profiling begins; commercial publication requires permission | Await steering committee approval; internal research only (zero verbatim assets) |
| `cand_mkt_003` | **Brevo**<br>(Brevo SAS) | Marketing Automation and ABM | Gated | Gated / Blocked | Unknown (`unknown`) | 2 (`www.brevo.com`, `developers.brevo.com`) | Terms Section 5.4 bans intelligent agents; Section 8.2 bans scraping and recording | Retain profiling block; seek steering committee guidance |
| `cand_mkt_004` | **WebEngage**<br>(Webklipper Technologies Pvt. Ltd.) | Marketing Automation and ABM | Batch 4 | Held (MSA Section 3.8 / Unverified Public Terms) | Viewing: Allowed; Recording: Permission required; Storage: Permission required | 2 (`webengage.com`, `docs.webengage.com`) | India MSA (`https://dev.webengage.com/legal/msa-in/`, Dec 19, 2025; Section 3.8) restricts reverse engineering and derivative works for contracted users; standalone public website terms not identified; factual storage held pending identification of applicable public terms | Paused on Administrative Hold |
| `cand_mkt_005` | **Factors.ai**<br>(Factors.ai Inc.) | Marketing Automation and ABM | Batch 4 | Held (Terms 2.2(viii) / Systematic Data Ban) | Viewing: Allowed; Recording: Permission required; Storage: Permission required; Republication: Restricted | 3 (`www.factors.ai`, `help.factors.ai`, `docs.factors.ai` [unknown]) | Customer Agreement (May 17, 2026 at `https://www.factors.ai/legal/customer-agreement`) §2.2(viii) manual/automated scraping ban; Website Terms (`https://www.factors.ai/legal/terms-and-conditions`) Section 4 systematic data collection ban; docs.factors.ai SSL mismatch & 404; Factual storage held pending written permission or documented legal review; Commercial republication: Restricted | Paused on Administrative Hold |
| `cand_wrk_001` | **Make**<br>(Celonis SE / Make) | Workflow Automation | Batch 2 | Complete | Approved (`approved_manual_only`) | 2 (`www.make.com`, `apps.make.com`) | None | Profiled and merged via PR #12 (commit `8c2bf0e`) |
| `cand_wrk_002` | **Zapier**<br>(Zapier, Inc.) | Workflow Automation | Batch 5 | Complete | Approved (`approved_manual_only`) | 3 (`zapier.com`, `platform.zapier.com`, `docs.zapier.com`) | `platform.zapier.com` 301 redirects; canonical platform docs at `docs.zapier.com` | Profiled in Batch 5 |
| `cand_wrk_003` | **n8n**<br>(n8n GmbH) | Workflow Automation | Batch 5 | Complete | Approved (`approved_manual_only`) | 2 (`n8n.io`, `docs.n8n.io`) | Core software under Sustainable Use License; cloud pricing transparent | Profiled in Batch 5 |
| `cand_wrk_004` | **Pabbly Connect**<br>(Magnet Brains Software Technology Pvt. Ltd.) | Workflow Automation | Batch 1 | Complete | Approved (`approved_manual_only`) | 2 (`www.pabbly.com`, `docs.pabbly.com`) | None | Profiled and merged via PR #9 (commit `ac78471`) |
| `cand_wrk_005` | **Workato**<br>(Workato, Inc.) | Workflow Automation | Batch 5 | Complete | Approved (`approved_manual_only`) | 2 (`www.workato.com`, `docs.workato.com`) | Enterprise quote-based pricing; API platform token required | Profiled in Batch 5 |
| `cand_ana_001` | **PostHog**<br>(PostHog, Inc.) | Analytics and Attribution | Batch 5 | Complete | Approved (`approved_manual_only`) | 1 (`posthog.com`) | Self-serve usage pricing transparent | Profiled in Batch 5 |
| `cand_ana_002` | **Mixpanel**<br>(Mixpanel, Inc.) | Analytics and Attribution | Batch 1 | Complete | Approved (`approved_manual_only`) | 3 (`mixpanel.com`, `developer.mixpanel.com`, `docs.mixpanel.com`) | None | Profiled and merged via PR #9 (commit `ac78471`) |
| `cand_ana_003` | **Amplitude**<br>(Amplitude, Inc.) | Analytics and Attribution | Batch 5 | Complete | Approved (`approved_manual_only`) | 2 (`amplitude.com`, `www.amplitude.com`) | Both root and www hostnames active without redirect | Profiled in Batch 5 |
| `cand_ana_004` | **Plausible Analytics**<br>(Plausible Insights OÜ) | Analytics and Attribution | Batch 5 | Complete | Approved (`approved_manual_only`) | 1 (`plausible.io`) | Open-source & cloud analytics; Stats API requires token | Profiled in Batch 5 |
| `cand_ana_005` | **June.so**<br>(June Inc.) | Analytics and Attribution | Batch 5 | Complete | Approved (`approved_manual_only`) | 2 (`www.june.so`, `help.june.so`) | None | Profiled in Batch 5 |

---

## 3. Phased Batch Plan Architecture

To ensure meticulous source verification and schema compliance without overloading reviewer capacity, the remaining universe of 17 candidates is organized across completed profiles, conditional research cohorts, scheduled batches, administrative holds, and legal gates:

```
30-Product Research Universe
├── Completed Profiles (20 products)
│   ├── Batch 1 (5 products): Freshsales, Clay, Instantly, Pabbly Connect, Mixpanel [PR #9 Merged]
│   ├── Batch 2 (5 products): Zoho CRM, Apollo.io, Smartlead.ai, Customer.io, Make [PR #12 Merged]
│   ├── Batch 3 (3 products): HubSpot CRM, Pipedrive, ZoomInfo [PR #14 Merged]
│   └── Batch 5 (7 products): Zapier, n8n, Workato, PostHog, Amplitude, Plausible Analytics, June.so [Batch 5 Complete]
│
├── Batch 4 Conditional Candidates (2 products — Private Internal Research Only; Steering Committee Approval Prerequisite)
│   ├── Outbound (1): Lemlist [Conditional / Zero Verbatim Assets / Steering Committee Approval Prerequisite]
│   └── Marketing (1): ActiveCampaign [Conditional / Zero Verbatim Assets / Steering Committee Approval Prerequisite]
│
├── Administrative Factual-Storage Holds (7 products)
│   ├── CRM (1): LeadSquared [Terms 5.1 / WAF 403]
│   ├── Prospecting (2): Lusha [Terms 4 / Zero-PII], Hunter.io [Terms 4.1 Copying/Monitoring]
│   ├── Outbound (2): Saleshandy [Terms 6 Copying Restriction], Outreach [Terms Responsibilities]
│   └── Marketing Automation (2): WebEngage [India MSA 3.8 / Unverified Public Terms], Factors.ai [Terms 2.2(viii) Scraping Ban]
│
└── Gated Candidate (1 product)
    └── Marketing (1): Brevo [Terms Section 5.4 / 8.2 intelligent agent & recording ban]
```

### 3.1 Batch 3: CRM and Prospecting Cohort (6 Products)
- **Target Functional Scope:** Core revenue record management, contact data enrichment, and lead qualification.
- **Candidate Products:**
  1. `cand_crm_002` — **HubSpot CRM** (Inbound sales benchmark; freemium to enterprise) — *Profiled in Batch 3*
  2. `cand_crm_004` — **LeadSquared** (Indian domestic high-velocity sales execution benchmark) — *Administrative Hold (Terms 5.1 / WAF 403)*
  3. `cand_crm_005` — **Pipedrive** (SMB visual pipeline management) — *Profiled in Batch 3*
  4. `cand_pro_003` — **Lusha** (Direct dial and email enrichment) — *Administrative Hold (Terms 4 / Zero-PII boundary)*
  5. `cand_pro_004` — **Hunter.io** (Domain search and email verification) — *Administrative Hold (Terms Copying/Monitoring Restriction)*
  6. `cand_pro_005` — **ZoomInfo** (Global enterprise firmographic intelligence benchmark) — *Profiled in Batch 3*
- **Hostnames Assessed:** 11 hostnames (`www.hubspot.com`, `developers.hubspot.com`, `legal.hubspot.com`, `www.leadsquared.com`, `apidocs.leadsquared.com`, `www.pipedrive.com`, `developers.pipedrive.com`, `www.lusha.com`, `hunter.io`, `www.zoominfo.com`, `api-docs.zoominfo.com`).
- **Research Complexity & Execution State:**
  - **3 Profiled Products:** HubSpot CRM, Pipedrive, and ZoomInfo completed and merged into `main` via PR #14 (commit `e6bf5a6`) with 17 pricing plans, 15 integrations (13 verified native, 2 vendor-claimed Zapier connectors), and 71 claim-level evidence records (68 verified against source, 3 partially supported).
  - **3 Held Candidates:** LeadSquared remains on administrative hold due to Terms Section 5.1 restrictions on copying/caching and Cloudflare WAF HTTP 403. Lusha remains on administrative hold due to Terms Section 4 restrictions and project Zero-PII boundaries against person-level directories. Hunter.io remains on administrative hold due to Terms of Service restrictions on manual copying/monitoring of website material without prior written consent.
  - **Deliverables & PR:** Merged via PR #14 into `main` (commit `e6bf5a6`). Dataset in `data/research/batch-3/`, report in [`docs/PHASE_2_BATCH_3_MANUAL_PRODUCT_PROFILES.md`](./PHASE_2_BATCH_3_MANUAL_PRODUCT_PROFILES.md), audit manifest in [`docs/BATCH_3_EVIDENCE_AUDIT_MANIFEST.md`](./BATCH_3_EVIDENCE_AUDIT_MANIFEST.md), validation in `scripts/validate_batch_3_research.js` and `scripts/test_batch_3_validation.js` (35 passing negative tests).

### 3.2 Batch 4: Outbound Sales and Marketing Automation Cohort (6 Candidates, 15 Evaluated Hostnames)
- **Target Functional Scope:** Cold outbound sequencing, multichannel deliverability, lifecycle messaging, and ABM attribution.
- **Candidate Products:**
  1. `cand_out_003` — **Lemlist** (Multichannel outbound sequencing with dynamic personalization) — *Conditional Proceed (Private Internal Research Only; Steering Committee Approval Prerequisite)*
  2. `cand_out_004` — **Saleshandy** (Email warmup and inbox rotation; MoR USD billing) — *Administrative Hold (Terms Sections 6 & 12)*
  3. `cand_out_005` — **Outreach** (Enterprise sales execution platform benchmark) — *Administrative Hold (Terms Your Responsibilities)*
  4. `cand_mkt_002` — **ActiveCampaign** (Visual SMB customer journey automation) — *Conditional Proceed (Private Internal Research Only; Steering Committee Approval Prerequisite)*
  5. `cand_mkt_004` — **WebEngage** (Indian omnichannel retention and CDP benchmark) — *Administrative Hold (India MSA Section 3.8 / Unverified Public Terms)*
  6. `cand_mkt_005` — **Factors.ai** (B2B account deanonymization and attribution) — *Administrative Hold (Customer Agreement §2.2(viii) / Website Terms §4; Republication: Restricted)*
- **Hostnames Assessed:** Exactly 15 unique hostnames evaluated:
  - 14 `approved_manual_only`: `www.lemlist.com`, `developer.lemlist.com`, `www.saleshandy.com`, `open-api.saleshandy.com`, `www.outreach.io`, `www.outreach.ai`, `api.outreach.io`, `developers.outreach.io`, `www.activecampaign.com`, `developers.activecampaign.com`, `webengage.com`, `docs.webengage.com`, `www.factors.ai`, `help.factors.ai`.
  - 1 `unknown` (excluded from citation): `docs.factors.ai` (SSL certificate mismatch and HTTP 404).
- **Research Complexity & Execution State:**
  - **2 Conditionally Cleared Candidates:** Lemlist and ActiveCampaign are conditional strictly for private internal research note-taking (zero verbatim asset capture); structured factual storage requires explicit steering committee approval before profiling begins. Steering Committee approval does NOT authorize commercial directory publication; commercial publication in a comparative directory remains `Permission required` pending formal legal advice.
  - **4 Candidates on Administrative Hold:** Saleshandy, Outreach, WebEngage, and Factors.ai are placed on administrative hold due to broad terms restrictions on copying/services, unverified public terms, or systematic data extraction prohibitions. Strictly zero structured research records (`vendors.json`, `products.json`, etc.) will be created for these vendors in Batch 4.
  - **Governing Review Report:** [`docs/PHASE_2_BATCH_4_SOURCE_ELIGIBILITY_REVIEW.md`](./PHASE_2_BATCH_4_SOURCE_ELIGIBILITY_REVIEW.md).

### 3.3 Batch 5: Workflow Automation and Analytics Cohort (7 Products)
- **Target Functional Scope:** Low-code iPaaS integration, event-driven pipelines, product behavioral analytics, and privacy-first web tracking.
- **Candidate Products:**
  1. `cand_wrk_002` — **Zapier** (Ecosystem connector benchmark) — *Profiled in Batch 5*
  2. `cand_wrk_003` — **n8n** (Fair-code self-hosted / cloud workflow engine) — *Profiled in Batch 5*
  3. `cand_wrk_005` — **Workato** (Enterprise iPaaS benchmark) — *Profiled in Batch 5*
  4. `cand_ana_001` — **PostHog** (Open-core product analytics and session recording) — *Profiled in Batch 5*
  5. `cand_ana_003` — **Amplitude** (Enterprise behavioral analytics benchmark) — *Profiled in Batch 5*
  6. `cand_ana_004` — **Plausible Analytics** (Lightweight privacy-first web analytics) — *Profiled in Batch 5*
  7. `cand_ana_005` — **June.so** (B2B SaaS product analytics on Segment/PostHog) — *Profiled in Batch 5*
- **Hostnames Assessed:** 13 total hostnames across 7 candidates (12 newly evaluated hostnames plus 1 previously registered hostname `posthog.com`).
- **Research Complexity & Execution State:**
  - Completed with 7 product profiles, 7 vendors, 27 pricing plans, 21 integrations, 7 India suitability records, 51 evidence sources, and 139 fact claims (108 verified against source, 9 partially supported, 22 unable to verify; 108 High, 9 Medium, 22 Unknown).
  - Open-core/fair-code licensing models (`n8n`, `PostHog`, `Plausible`) balanced against enterprise iPaaS contracts (`Workato`) and volume-based SaaS pricing (`Zapier`, `Amplitude`, `June.so`).
  - Governed by [`docs/PHASE_2_BATCH_5_MANUAL_PRODUCT_PROFILES.md`](./PHASE_2_BATCH_5_MANUAL_PRODUCT_PROFILES.md) and [`docs/BATCH_5_EVIDENCE_AUDIT_MANIFEST.md`](./BATCH_5_EVIDENCE_AUDIT_MANIFEST.md).

### 3.4 Gated Product: Brevo Governance Plan
- **Candidate Product:** `cand_mkt_003` — **Brevo** (Marketing Automation and ABM)
- **Assessment Finding:** Terms of Use Section 5.4 explicitly prohibits using intelligent agents to navigate or search the site; Section 8.2 requires prior written permission for scraping or recording content.
- **Operational Policy:** Brevo remains strictly **gated and blocked from profiling**.
- **Action Plan:** Present findings to the project steering committee for formal guidance (whether to pursue explicit written permission or designate an approved alternate candidate, e.g. MoEngage).

---

## 4. Operational Guardrails & Quality Standards

1. **100% Manual Browser Research:**  
   In strict compliance with [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md), all data capture across Batches 3–5 will be performed manually in standard desktop browser sessions. Zero automated web scraping, crawler infrastructure, or DOM extraction scripts will be executed.

2. **Claim-Level Evidence Standard:**  
   Every factual claim (pricing figure, currency, seat minimum, integration directionality, India entity) must be grounded in an exact source URL with a recorded `source_date`, verbatim excerpt or verified paraphrase, and confidence tier.

3. **Decoupled Evidence Model:**  
   `evidence_type` (`verbatim` vs `source_grounded_paraphrase`) and `reviewer_verification_status` (`verified_against_source` vs `partially_supported`) must remain strictly decoupled independent dimensions.

4. **Integration Directionality Verification:**  
   Integrations may only be labelled `bi-directional` if the official documentation explicitly confirms two-way synchronization. One-way triggers/actions must be labelled `inbound_only` or `outbound_only`.

5. **India Market Suitability Rigour:**  
   No synthetic "India scores". Each dimension (domestic contracting entity, INR billing, GSTIN invoice delivery, IST support, data residency) must cite explicit vendor documentation.

6. **Zero-PII Compliance:**  
   No personal names, direct phone numbers, personal email addresses, or recruiter contact details may be recorded in research datasets.

---

## 5. Batch Entry & Exit Criteria

### 5.1 Batch Entry Criteria
Before research on any batch begins:
- All required hostnames must be formally registered with the appropriate hostname-level status in `docs/SOURCE_REGISTER.md`.
- The specific `Manual Research` dimension must permit the proposed human inspection, and the specific `Factual Storage` dimension must be `Allowed` for every fact to be persisted. `approved_manual_only` alone is not sufficient authorization to copy or store facts.
- Where factual storage is `Permission required` or `Unknown`, pause the affected vendor's structured profile and evidence records until written permission or a documented terms/legal review clears the exact activity. LeadSquared, Lusha, Hunter.io, Saleshandy, Outreach, WebEngage, and Factors.ai are maintained on this administrative hold.
- Canonical destination hostnames must be confirmed for all redirecting URLs.
- The research branch must be cleanly branched from the latest `main` commit in an isolated worktree.
- Root workspace and unrelated uncommitted files must be strictly preserved.

### 5.2 Batch Exit Criteria
Before any batch pull request is merged:
- 100% of candidate profiles in the batch contain complete JSON records matching the Data Dictionary v1.5.4 schema.
- Programmatic audit ledger (`data/research/batch-X/evidence_audit_manifest.json`) passes automated validation with 0 errors.
- Both standalone test scripts (`test_batch_X_validation.js`) and Vitest unit tests pass.
- Application test suite (`npm run lint`, `npm run typecheck`, `npm test`, `npm run build`) completes with zero failures.
- PR description contains accurate, programmatically derived counts reflecting the exact manifest state.

