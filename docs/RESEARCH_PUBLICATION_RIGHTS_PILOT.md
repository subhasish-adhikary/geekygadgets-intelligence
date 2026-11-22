# Research Pilot: Publication Rights and Five-Product Desk Research

**Document Version:** 1.2.0 (Remediated Baseline)  
**Research Snapshot Date:** 21 November 2026  
**Reconciled & Re-Verified Date:** 22 November 2026  
**Milestone:** Phase 3 Research Pilot (Pre-Phase 3D Source Rights Baseline)  
**Base Commit:** `0d23841c19f7267b79f64d39ac8021513a9f44e5`  
**Repository Branch:** `research/publication-rights-pilot`  
**Pull Request:** #24  
**Status:** Pilot Research Document (Informational / Governance Evaluation Only)

> **Universe Governance Boundary:** This document records an independent five-product source-rights and desk-research pilot. PostHog is an existing candidate within the approved 30-product candidate universe (`cand_ana_001`). The remaining four products (**Mautic**, **Activepieces**, **EspoCRM**, and **Umami**) are evaluated strictly as a methodological and legal pilot; they are **not** added to the approved 30-product candidate universe.
> 
> **Zero Publication Clearances:** In accordance with the repository's strict fail-closed governance, `src/config/catalogue_governance.json` contains zero clearances (`"clearances": []`). **No field in this pilot is approved for publication.** Factual feasibility or potential analytical reuse must never be conflated with publication authorization.

---

## 1. Executive Summary & Governance Reconciliation

### 1.1 Objective

The purpose of this research pilot is to establish source-grounded legal and governance boundaries for public software intelligence platforms. Specifically, it determines:
1. The legal distinction between open-source software code execution rights and public content/brand rights.
2. The enforceability of website terms, contractual covenants, and potential database rights against factual pricing data.
3. The exact boundaries between potential factual reuse (Layer 3 editorial synthesis) and actual publication authorization (Layer 4 governance manifest clearance).
4. The preliminary source permission assessments for pilot hostnames outside the base Source Register under the canonical six-dimension model.
5. The verified technical, pricing, and operational profiles for five open-source and open-core GTM products.

### 1.2 The Five Independent Rights Dimensions

A critical error in technology aggregation is conflating open-source software licenses with public content rights. Open-source code licenses grant rights to inspect, execute, modify, and distribute software; they do **not** grant rights to crawl, reproduce, or commercially republish vendor marketing copy, documentation prose, tabular pricing layouts, or proprietary trademarks and brand assets.

Every evaluated product is assessed across five separate rights dimensions:

```
┌────────────────────────────────────────────────────────────────────────┐
│               THE FIVE INDEPENDENT RIGHTS DIMENSIONS                   │
├────────────────────────────────────────────────────────────────────────┤
│ 1. Software Licence             │ Code execution, modification, forks  │
│ 2. Documentation Content Licence│ User guides, tutorials, API docs     │
│ 3. Website & Marketing Rights   │ Web copy, landing pages, graphics    │
│ 4. Pricing & Commercial Reuse   │ Contractual terms vs factual data    │
│ 5. Trademark & Brand Asset Rights│ Wordmarks, logos, distinctive marks  │
└────────────────────────────────────────────────────────────────────────┘
```

1. **Software Licence:** Governs underlying source code (e.g., GPLv3, AGPLv3, MIT, Commercial Enterprise). Grants software execution and self-hosting rights; does not govern marketing, documentation, or pricing text.
2. **Documentation Content Licence:** Governs developer documentation, user manuals, and API specifications. May be permissive (Apache 2.0, MIT), copyleft/ShareAlike (CC BY-SA 4.0), or proprietary all-rights-reserved.
3. **Website and Marketing Content Rights:** Governs public website pages (`/`, `/features`, `/about`). Governed by website Terms of Use/Service. Typically restricts commercial republication, automated crawling, or unauthorized distribution.
4. **Pricing and Commercial Information Reuse:** Governs plan tiers, price points, billing intervals, and quota limits. While bare numerical facts lack copyright originality, website Terms of Service, potential database rights, and platform Source Register restrictions govern systematic harvesting and commercial republication.
5. **Trademark, Logo, and Brand Asset Permissions:** Governs vendor names, logos, mascots, and trade dress. Open-source software licenses explicitly exclude trademark rights. Commercial logo display requires an affirmative license agreement or express brand policy authorization.

### 1.3 Reconciliation with Four-Layer Preflight Governance

In strict adherence to `docs/PHASE_3B_PUBLICATION_ELIGIBILITY_PREFLIGHT.md` (Section 1.2, item 4) and `docs/DATA_ARCHITECTURE_AUDIT.md`, this evaluation enforces the repository's four distinct permission and governance layers:

```
┌────────────────────────────────────────────────────────────────────────┐
│                    THE FOUR PREFLIGHT GOVERNANCE LAYERS                │
├────────────────────────────────────────────────────────────────────────┤
│ Layer 1: Source Permission      │ Evaluated in SOURCE_REGISTER.md      │
│ Layer 2: Factual Provenance     │ Verified in fact_evidence.json       │
│ Layer 3: Editorial Synthesis    │ Independent original factual prose   │
│ Layer 4: Publication Clearance  │ Affirmative decision in manifest     │
└────────────────────────────────────────────────────────────────────────┘
```

- **Layer 1: Source Permission (Hostname Level):** Evaluates whether the originating website allows viewing, manual recording, and commercial republication (Dimension 6).
- **Layer 2: Factual Provenance (Record Level):** Confirms that raw facts are verified against primary documentation.
- **Layer 3: Editorial Synthesis (Content Level):** Determines whether an attribute can be expressed in original, non-infringing analytical language without copying protected expression. *This is an internal content-creation control; it does not confer legal authorization or override source terms.*
- **Layer 4: Explicit Publication Authorization (Governance Level):** An affirmative clearance in `src/config/catalogue_governance.json` approving an exact field for public display.

> **Mandatory Governance Rule:** Fulfilling Layers 1, 2, or 3 does **not** grant publication clearance. Only Layer 4 establishes publication eligibility.
> 
> **Zero Affirmative Clearances:** Under the canonical `PublicationDecision` enum (`approved_for_publication`, `internal_only`, `permission_required`, `restricted`, `unknown`), **exactly zero fields (0.0%) in this pilot are `approved_for_publication`.** All data remains classified under default-deny governance (`internal_only`, `permission_required`, or `restricted`).

### 1.4 Pricing Republication Reassessment: Contractual Terms & Qualified Database Rights

A common assumption in technology indexing is that because bare numerical pricing values (e.g., "$20/month", "1,000 tasks") lack copyright originality under *Feist Publications, Inc. v. Rural Telephone Service Co.* (or equivalent international doctrine), they can be freely scraped, compiled, and published without restriction.

This pilot reassesses pricing republication under a strict legal standard:

1. **Contractual Enforceability (Terms of Service):** Online SaaS platforms bind users, crawlers, and researchers via Terms of Service or Terms of Use. These contracts routinely contain explicit covenants prohibiting commercial use, data extraction, competitive aggregation, or unauthorized reproduction. Contractual restrictions are legally distinct from copyright law and can be enforceable even where copyright fair use or non-protectability of facts applies.
2. **Qualified EU Sui Generis Database Rights:**
   - Under the European Union Database Directive (Directive 96/9/EC) and UK database regulations, database makers receive sui generis protection against the unauthorized extraction or re-utilization of all or a substantial part of the contents of a database.
   - *Legal Thresholds:* Protection is **not** automatic for every SaaS pricing page. It requires qualitatively and/or quantitatively a **substantial investment** in obtaining, verifying, or presenting the contents (independent of creating the underlying data itself, per CJEU *British Horseracing Board v. William Hill* and *Fixtures Marketing* jurisprudence).
   - *Infringement Criteria:* Infringement requires either the **substantial extraction or re-utilization** of the contents, or the **repeated and systematic extraction or re-utilization of insubstantial parts** that conflicts with normal exploitation or unreasonably prejudices the legitimate interests of the database maker.
   - *Assessment:* While simple HTML pricing tables may not satisfy the "substantial investment" threshold in obtaining/verifying data, EU database rights remain a **potential legal risk** that must be evaluated rather than casually dismissed.
3. **Platform Source Register Alignment:** Factual pricing data derived from commercial hostnames where commercial republication has not been affirmatively permitted must remain **`internal_only`** until affirmative commercial clearance or formal legal review is executed.

### 1.5 Source Register Reconciliation & Six-Dimension Permission Model

The research document distinguishes existing base Source Register decisions from pilot-only preliminary assessments:

- **Base Source Register (Section 6):** Contains exactly **78 registered hostnames** tied to the approved 30-product candidate universe. Of the five pilot products, **only `posthog.com`** is registered in the base register (Category A, Row 62, Dimension 6: `Restricted`).
- **Pilot Hostnames Outside Base Register:** `mautic.org`, `docs.mautic.org`, `activepieces.com`, `espocrm.com`, and `umami.is` are **not** registered in the base 78-hostname Section 6 register. They are evaluated as **independent preliminary pilot assessments** (documented in Section 8 of `docs/SOURCE_REGISTER.md` without expanding the approved 30-product universe).

To prevent collapsing disparate permissions into a single approval, every source is evaluated under the repository's canonical **Six-Dimension Permission Model** across **seven separately assessed operational fields** (with Dimension 1, Manual Research, distinguishing two distinct operational subactivities):
- **Dimension 1: Manual Research**
  - *Field 1: Human Viewing:* Visual inspection and reading of publicly accessible pages without automated tooling.
  - *Field 2: Manual Recording:* Factual note-taking, manual transcription, and capturing information.
- **Dimension 2 (Field 3): Public API Access:** Programmatic query access via documented, official vendor API endpoints.
- **Dimension 3 (Field 4): Automated Monitoring:** Lightweight HTTP HEAD/GET polling of specific URLs for change detection.
- **Dimension 4 (Field 5): Automated Extraction:** Automated DOM parsing and bulk data scraping of web pages.
- **Dimension 5 (Field 6): Factual Storage:** Storing factual data points (prices, features, dates) in the research repository.
- **Dimension 6 (Field 7): Commercial Republication:** Publishing synthesized comparisons and research reports derived from factual findings.

> **Operational Principle:** Permission is never inferred from public accessibility, robots.txt permissiveness, or open-source software licensing.

---

## 2. Product-by-Product Desk Research & Rights Analysis

### 2.1 Product 1: Mautic

```
┌────────────────────────────────────────────────────────────────────────┐
│ PRODUCT: Mautic                                                        │
│ CANONICAL CATEGORY: Marketing Automation and ABM                       │
│ PRIMARY HOSTNAMES: mautic.org, docs.mautic.org, github.com/mautic      │
└────────────────────────────────────────────────────────────────────────┘
```

#### A. Category & Original Description
- **Canonical Category:** Marketing Automation and ABM.
- **Original Analytical Description:** Mautic is an open-source marketing automation platform providing contact management, multi-channel campaign orchestration, email marketing, lead scoring, and web activity tracking for organizations seeking self-hosted data control over their marketing operations.

#### B. Core Capabilities & Primary Use Cases
- **Multi-Channel Campaign Builder:** Visual workflow builder for automated drip sequences, behavioral event triggers, decision trees, and lead nurturing.
- **Contact Management & Segmentation:** Contact filtering and list segmenting based on page views, tags, custom fields, and engagement points.
- **Email Marketing & Personalization:** Email template builder, dynamic content replacement, broadcast newsletters, and delivery tracking.
- **Lead Capture Tools:** Web forms, standalone landing pages, and gated asset download tracking.
- **Lead Scoring & Attribution:** Configurable point scoring models based on page visits, email opens, and form submissions.

#### C. Deployment & Hosting Options
- **Self-Hosted Community Edition:** Requires Linux server environment, PHP (8.0–8.2), MySQL (8.0+) or MariaDB (10.3+), Apache/Nginx web server, and background cron daemon. Deployable natively or via official Docker containers.
- **Commercial Cloud Partners:** Independent commercial hosting providers (e.g., Webmecanik, Friendly Automate, Avari) provide managed Mautic hosting and maintenance under their respective commercial terms.

#### D. API, Webhook, and Integration Capabilities
- **REST API:** Comprehensive REST API (v1/v2) with OAuth 2.0 and Basic Authentication for programmatically querying and managing contacts, companies, campaigns, segments, forms, and assets.
- **Webhooks:** Native outgoing webhook engine triggering on contact creation/update, email open, points change, and form submission.
- **Integrations:** Integration plugins for major CRMs (Salesforce, HubSpot, Zoho CRM, SugarCRM), CMS platforms (WordPress, Drupal, Joomla), and SMTP relay providers (Amazon SES, SendGrid, Mailgun, Postmark).

#### E. The Five Rights Dimensions
1. **Software Licence:** **GNU General Public License v3.0 (GPLv3)** (`github.com/mautic/mautic/blob/HEAD/LICENSE.txt`).
   - *Scope:* Permits unrestricted self-hosting, modification, and private commercial use. Any distribution of modified software versions must be open-sourced under GPLv3.
2. **Documentation Content Licence:** **Apache License 2.0** (`github.com/mautic/user-documentation` and `docs.mautic.org`).
   - *Scope:* Documentation prose and guides are licensed under Apache 2.0. Content reuse is permitted provided that copyright notices, the Apache 2.0 license text, and required attribution notices are preserved.
3. **Website & Marketing Content Rights:** **Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)** (`mautic.org`).
   - *Scope:* The official `mautic.org` website places its written text and public web content under CC BY-SA 4.0. Legal and operational analysis requires distinguishing the exact rights and conditions under this license:
     - **Reproduction of Licensed Material:** Verbatim copying and distribution of unmodified website text is legally permitted under CC BY-SA 4.0, conditioned on satisfying the license's attribution requirements. Unmodified reproduction does not trigger the ShareAlike clause.
     - **Adaptation of Licensed Material:** Remixing, transforming, translating, or creating derivative works from the licensed prose constitutes an "Adaptation" (Adapted Material).
     - **Attribution Requirements:** Under Section 3(a), any public sharing of licensed material or adaptations requires providing reasonable attribution: identification of creators/contributors, a copyright notice, a license notice, a disclaimer notice, and a URI or hyperlink to the licensed material and license text.
     - **ShareAlike Requirements for Adaptations:** Under Section 3(b), if Adapted Material is produced and shared publicly, it must be licensed under CC BY-SA 4.0 or a compatible license. While mere compilation in an independent collective work does not subject separate works to ShareAlike, modifying and redistributing the prose itself triggers ShareAlike licensing obligations for that adaptation.
     - **Independent Recording of Factual Information:** Factual attributes, technical specifications, supported protocols, and capability lists described on the website are non-protectable facts under copyright law. Extracting, storing, and expressing these facts in original, independent analytical prose does not constitute reproduction or adaptation of CC BY-SA 4.0 protected expression, and does not trigger attribution or ShareAlike obligations.
     - **Conservative Operational Restriction:** To avoid legal ambiguity and eliminate disputes over whether synthesized text constitutes an adaptation, platform policy enforces a strict operational restriction prohibiting any copying or paraphrasing of `mautic.org` website prose. All product descriptions must be authored independently from raw factual specifications.
4. **Pricing & Commercial Information Reuse:** **Factual Open Source / Independent Commercial Terms**.
   - *Scope:* The core software code is $0 (free download under GPLv3). Third-party managed hosting partner pricing is governed by the respective terms of each commercial host. Public display of commercial partner pricing is restricted under Dimension 6 and contractual limits.
5. **Trademark, Logo & Brand Asset Permissions:** **Open Source Collective Trademark Policy**.
   - *Scope:* The registered wordmark "Mautic" and official project logos are owned and held legally by the **Open Source Collective** (a 501(c)(6) non-profit fiscal host) on behalf of the Mautic open-source community project.
   - *Policy Boundary:* Open-source licenses (GPLv3, Apache 2.0, CC BY-SA 4.0) explicitly **exclude** trademark rights. Under the official Mautic Trademark Policy (`mautic.org/trademark-policy`):
     - **Explicit Nominative Fair Use Provision:** The policy explicitly permits referring to the software product by its wordmark "Mautic" in an informational directory, software comparison, or factual index to accurately identify the software, subject to strict conditions: it must not imply sponsorship, partnership, or official endorsement, and must maintain clear distinction between the project and commercial offerings.
     - **Licensed Logo & Promotional Use:** Displaying official Mautic logos, graphic badges, or brand marks for commercial or promotional purposes requires an affirmative license (either qualifying under specific community rules or granted via formal trademark application).

#### F. Attribution & ShareAlike Obligations
- **Documentation Prose (`docs.mautic.org`):** Governed by Apache 2.0. Any direct utilization of documentation prose requires retaining copyright notices, the Apache 2.0 license text, and explicit disclaimer notices.
- **Website Content (`mautic.org`):** Governed by CC BY-SA 4.0.
  - Verbatim reproduction of website text requires prominent Section 3(a) attribution ("Source: Mautic Project, licensed under CC BY-SA 4.0").
  - Creating and sharing adaptations of website text requires licensing the derivative work under CC BY-SA 4.0 per Section 3(b).
- **Independent Factual Synthesis:** Fact extraction and independent prose authoring do not trigger CC BY-SA 4.0 obligations, as facts and functional features are not copyrightable.
- **Mandatory Platform Restriction:** To maintain strict separation and eliminate any potential copyright entanglement, researchers must not reproduce or adapt website text from `mautic.org`. All product capabilities and architecture summaries must be recorded as structured factual data points and authored in original, independent analytical prose.

#### G. Pricing Observations
- **Community Edition:** $0 (Free, open-source download under GPLv3).
- **Hosting & Delivery Infrastructure:** User-provided infrastructure. Typical self-hosting cost: server compute (VPS), plus SMTP relay charges (e.g., AWS SES at $0.10 per 1,000 emails).
- **Source URLs:** `https://www.mautic.org/` and `https://contribute.mautic.org/` (Accessed: 21 November 2026; re-verified: 22 November 2026).

#### H. India-Market Facts & Unresolved Unknowns
- **Adoption Context:** Localized enterprise and agency adoption penetration in India is `unknown` in the absence of verified empirical market surveys.
- **Billing Entity & Currency:** No commercial billing entity in India for the open-source community project.
- **INR Billing Support:** `not_applicable` for open-source self-hosting; `unknown` for third-party hosting partners.
- **GST Invoicing:** `not_applicable` for community software download; `unknown` for third-party hosting partners.
- **Data Residency:** Fully controllable by the deploying organization (can be deployed in AWS Mumbai `ap-south-1` or local Indian datacenters).

#### I. Exact Sources Supporting Factual Claims
1. Software License: `https://github.com/mautic/mautic/blob/HEAD/LICENSE.txt` (Accessed: 21 November 2026).
2. Documentation License: `https://github.com/mautic/user-documentation` (Apache 2.0, Accessed: 21 November 2026).
3. Website Terms & CC Notice: `https://www.mautic.org/` (Footer CC BY-SA 4.0 notice, Accessed: 21 November 2026).
4. Trademark Policy: `https://www.mautic.org/trademark-policy` (Open Source Collective, Accessed: 21 November 2026).
5. Technical Documentation: `https://docs.mautic.org/en/5.x/` (Accessed: 21 November 2026).

#### J. Field-Level Governance Evaluation: Mautic

| Field | Source Type | Layer 3 Factual Reuse Suitability | Layer 4 Governance Decision | Rationale & Governance Condition |
|---|---|---|---|---|
| `product_name` | Public Fact | Suitable for original factual reuse | `internal_only` | Policy explicitly allows nominative fair use; Layer 4 clearance unissued. |
| `category` | Analytical | Suitable for original factual reuse | `internal_only` | Aligned with canonical Marketing Automation and ABM; Layer 4 clearance unissued. |
| `description` | Original Synthesis | Suitable for original factual reuse | `internal_only` | Original editorial synthesis; zero clearances in manifest. |
| `capabilities` | Technical Docs | Suitable for original factual reuse | `internal_only` | Derived from technical capabilities; written in original prose. |
| `deployment_options` | Technical Docs | Suitable for original factual reuse | `internal_only` | Self-hosted PHP/MySQL and Docker. |
| `software_licence` | Source Code | Suitable for original factual reuse | `internal_only` | GPLv3 factual statement verified via Git repo. |
| `pricing_plans` | Public Fact | Suitable for original factual reuse | `internal_only` | Core software is $0; commercial hosting pricing kept internal. |
| `integrations` | Technical Docs | Suitable for original factual reuse | `internal_only` | Verified native integration capabilities. |
| `india_suitability` | Analytical | Suitable for original factual reuse | `internal_only` | Self-hosted data residency controllable; billing N/A. |
| `trademark_logo` | Brand Asset | Unsuitable for unapproved reuse | `restricted` | Logo display requires affirmative license from Open Source Collective. |
| `verbatim_copy` | Website Text | Unsuitable for unapproved reuse | `restricted` | Prohibited by platform policy to avoid attribution, adaptation, and CC BY-SA 4.0 licensing complexity. |

---

### 2.2 Product 2: PostHog

```
┌────────────────────────────────────────────────────────────────────────┐
│ PRODUCT: PostHog                                                       │
│ CANONICAL CATEGORY: Analytics and Attribution                          │
│ CANDIDATE UNIVERSE ID: cand_ana_001 (Phase 2 Batch 5 Profiled)         │
│ PRIMARY HOSTNAMES: posthog.com, github.com/PostHog                     │
└────────────────────────────────────────────────────────────────────────┘
```

#### A. Category & Original Description
- **Canonical Category:** Analytics and Attribution.
- **Original Analytical Description:** PostHog is an open-core product intelligence platform combining event analytics, session replay, feature flags, A/B testing, and user feedback surveys into an integrated telemetry and experimentation suite.

#### B. Core Capabilities & Primary Use Cases
- **Product & Event Analytics:** Custom event tracking, conversion funnels, retention tables, user path analysis, and trend visualizations.
- **Session Replay:** Browser user session recordings with network timeline analysis, DOM event inspection, and console log tracking.
- **Feature Flags & Experimentation:** Remote feature flag evaluation, multivariate rollout, and statistically evaluated A/B testing.
- **User Surveys:** Targeted in-app qualitative survey forms triggered by user behavior or event cohorts.
- **Data Warehouse Sync:** Bidirectional syncing to external data warehouses (ClickHouse, BigQuery, Snowflake, S3).

#### C. Deployment & Hosting Options
- **PostHog Cloud:** Multi-tenant managed cloud infrastructure hosted in the United States (`us.posthog.com`) or the European Union (`eu.posthog.com`).
- **Self-Hosted Open Source (Legacy/Hobby):** Community-supported single-instance deployment via Docker Compose for open-source core features.

#### D. API, Webhook, and Integration Capabilities
- **Ingestion & Capture API:** High-volume `/capture/` and `/batch/` endpoints for real-time telemetry events.
- **Query & Project API:** RESTful API for querying analytics insights, managing feature flags, configuring cohorts, and creating surveys.
- **CDP Destinations & Webhooks:** Real-time webhooks, Zapier integration, Slack notifications, and direct export pipelines to cloud storage buckets.
- **Client SDKs:** Official SDKs for JavaScript, React, Next.js, Node.js, Python, Ruby, Go, PHP, iOS, Android, and Flutter.

#### E. The Five Rights Dimensions
1. **Software Licence:** **Open-Core Model (MIT License + PostHog Enterprise License)** (`github.com/PostHog/posthog`).
   - *Scope:* Core code outside the `ee/` directory is licensed under the permissive MIT License. Code inside `ee/` is proprietary and governed by the PostHog Enterprise License, prohibiting unlicensed commercial deployment.
2. **Documentation Content Licence:** **MIT License restricted to `/contents/` path** (`github.com/PostHog/posthog.com`).
   - *Scope:* Markdown documentation, guides, tutorials, and handbook entries residing specifically within the `/contents/` directory of the `PostHog/posthog.com` repository are licensed under the MIT License. They may be referenced with attribution.
3. **Website & Marketing Content Rights:** **Proprietary All Rights Reserved / PolyForm Strict License** (`posthog.com`).
   - *Scope:* The general `posthog.com` website design, layout, landing page copy, marketing graphics, and custom hedgehog illustrations are strictly proprietary and governed by restricted licensing. Sourced under Category A, Row 62 of `docs/SOURCE_REGISTER.md` (Dimension 3: `Restricted`, Dimension 4: `Permission required`).
4. **Pricing & Commercial Information Reuse:** **Proprietary Website Content / Internal Research Only**.
   - *Scope:* `posthog.com/pricing` is part of the proprietary website and is **not** covered by the `/contents/` MIT license. Copying tabular pricing HTML, marketing value statements, or plan comparison copy is prohibited by website terms. While raw numbers represent factual volume thresholds, systematic harvesting and commercial publication is constrained by contractual terms (`posthog.com/terms`) and Source Register Dimension 6 (`Restricted`). Factual pricing data must remain internal-only.
5. **Trademark, Logo & Brand Asset Permissions:** **Proprietary Trademarks**.
   - *Scope:* The name "PostHog", the hedgehog logo, and associated brand icons are proprietary trademarks of PostHog, Inc. No commercial republication rights exist without written authorization. Nominative fair use of the wordmark is not a blanket vendor grant and is subject to jurisdiction-specific legal review.

#### F. Path Distinction Analysis
A critical governance boundary for PostHog research:
- **`github.com/PostHog/posthog.com/tree/master/contents/`**: MIT-licensed documentation, manuals, and tutorials. Factual content within this directory may be referenced and analyzed under MIT terms.
- **All other `posthog.com` web paths (`/`, `/pricing`, `/features`, `/blog`, etc.)**: Unlicensed proprietary marketing content. Must not be crawled, duplicated, or republished. Raw facts must be extracted manually under Dimension 1 (Allowed) and stored as structured attributes under Dimension 5 (Allowed for internal research).

#### G. Official Event Pricing Verification (Anonymous vs. Identified)
Verified against official PostHog pricing documentation on **21 November 2026** and re-verified on **22 November 2026** (`https://posthog.com/docs/billing/what-you-pay-for-per-event` and `https://posthog.com/docs/data/anonymous-vs-identified-events`):

PostHog structures Product Analytics event billing into two distinct categories based on whether events create or maintain persistent Person Profiles:

1. **Combined Free Monthly Event Allowance:**
   - The first **1,000,000 monthly events are free ($0.00)** across anonymous and identified events **combined**.
   - This 1M monthly free tier is a single combined allowance shared between both event types. Events count toward this single quota regardless of whether they are anonymous or identified.

2. **Anonymous Events (Base Event Rate):**
   - *Definition:* Events that do not contain persistent user profile identifiers or merge user identities (e.g., anonymous marketing website traffic, pre-login activity, unauthenticated app telemetry).
   - *Volume-Based Rate Tiers:*
     - First 1M events/month: **Covered under the combined 1M free allowance ($0.00)**. *(Important: This is not an additional or independent free allowance; anonymous events draw from the single shared 1M combined event pool).*
     - 1M – 2M events/month (first 1M paid events): **$0.0000500 per event** ($50 per 1M)
     - 2M – 15M events/month: **$0.0000343 per event**
     - 15M – 50M events/month: **$0.0000295 per event**
     - 50M – 100M events/month: **$0.0000218 per event**
     - 100M – 250M events/month: **$0.0000150 per event**
     - 250M+ events/month: **$0.0000090 per event**

3. **Identified Events (Base Event Rate + Person Profiles Processing):**
   - *Definition:* Events associated with specific logged-in users via `identify()` calls or events setting custom person properties. Incurs additional computational and storage overhead for maintaining persistent person profiles, identity resolution, and cross-device property merging.
   - *Pricing Structure & Unverified Add-on Charge:*
     - Identified events consume the same single combined 1M free allowance as anonymous events.
     - Beyond the combined free allowance, identified events incur the base event rate (matching the volume tiers above) plus an additional charge for maintaining Person Profiles.
     - Official documentation confirms the existence of this person-profile charge, but does not publish a universal fixed dollar rate across public marketing pages.
     - Per repository governance standards, **do not estimate, model, or invent this charge**. It is recorded as **unverified in public marketing documentation**. All pricing data remains strictly `internal_only`.

4. **Other Usage Products (Snapshot Date: 21–22 November 2026):**
   - *Session Replays:* First 5,000 recordings/month free; then tiered rates.
   - *Feature Flags:* First 1,000,000 requests/month free; then $0.0001/request.
   - *Surveys:* First 250 responses/month free; then $0.20/response.

#### H. India-Market Facts & Unresolved Unknowns
- **Adoption Context:** Localized adoption penetration across Indian engineering organizations is `unknown` without primary survey evidence.
- **Billing Entity & Currency:** Contracts with PostHog, Inc. (Delaware, USA). Billed in USD via Stripe.
- **INR Billing Support:** `unknown` (Standard checkout defaults to USD; native INR payment routing unconfirmed).
- **GST Invoicing:** `unknown` (Unverified by primary tax documentation; no domestic Indian registered entity identified in official billing guides).
- **Data Residency:** Hosted in US (AWS US-East) or EU (AWS Frankfurt). No local Indian datacenter option.

#### I. Exact Sources Supporting Factual Claims
1. Software License: `https://github.com/PostHog/posthog/blob/master/LICENSE` (Accessed: 21 November 2026).
2. Content Repository License: `https://github.com/PostHog/posthog.com` (`/contents/` path, Accessed: 21 November 2026).
3. Cloud Terms of Service: `https://posthog.com/terms` (Accessed: 21 November 2026; re-verified: 22 November 2026).
4. Official Event Pricing Documentation: `https://posthog.com/docs/billing/what-you-pay-for-per-event` (Accessed: 22 November 2026).
5. Anonymous vs Identified Events Guide: `https://posthog.com/docs/data/anonymous-vs-identified-events` (Accessed: 22 November 2026).
6. Person Profiles Documentation: `https://posthog.com/docs/data/persons` (Accessed: 22 November 2026).

#### J. Field-Level Governance Evaluation: PostHog

| Field | Source Type | Layer 3 Factual Reuse Suitability | Layer 4 Governance Decision | Rationale & Governance Condition |
|---|---|---|---|---|
| `product_name` | Public Fact | Suitable for original factual reuse | `internal_only` | Wordmark use subject to legal review; Layer 4 clearance unissued. |
| `category` | Analytical | Suitable for original factual reuse | `internal_only` | Aligned with canonical Analytics and Attribution; Layer 4 clearance unissued. |
| `description` | Original Synthesis | Suitable for original factual reuse | `internal_only` | Original editorial synthesis; zero clearances in manifest. |
| `capabilities` | Repository | Suitable for original factual reuse | `internal_only` | Derived from technical capabilities; written in original prose. |
| `deployment_options` | Cloud / Docs | Suitable for original factual reuse | `internal_only` | PostHog Cloud (US/EU) and open-source hobby. |
| `software_licence` | Source Code | Suitable for original factual reuse | `internal_only` | Open-Core (MIT + Enterprise License). |
| `pricing_plans` | Factual Pricing | Subject to website Terms of Service | `internal_only` | Source terms restrict commercial republication; kept internal. |
| `integrations` | Technical Docs | Suitable for original factual reuse | `internal_only` | Verified API endpoints and destinations. |
| `india_suitability` | Factual Audit | Suitable for original factual reuse | `internal_only` | INR: unknown, GST: unknown, Data: US/EU. |
| `trademark_logo` | Brand Asset | Unsuitable for unapproved reuse | `restricted` | Wordmark/logo proprietary; no commercial display without license. |
| `website_marketing_copy`| Website Text | Unsuitable for unapproved reuse | `restricted` | Dimension 3 Restricted; keep strictly internal. |

---

### 2.3 Product 3: Activepieces

```
┌────────────────────────────────────────────────────────────────────────┐
│ PRODUCT: Activepieces                                                  │
│ CANONICAL CATEGORY: Workflow Automation                                │
│ PRIMARY HOSTNAMES: activepieces.com, github.com/activepieces           │
└────────────────────────────────────────────────────────────────────────┘
```

#### A. Category & Original Description
- **Canonical Category:** Workflow Automation.
- **Original Analytical Description:** Activepieces is an open-source workflow automation platform providing a visual drag-and-drop flow builder, community-contributed integration pieces, and self-hosted execution for business process automation and data orchestration.

#### B. Core Capabilities & Primary Use Cases
- **Visual Automation Builder:** Flowchart interface for assembling multi-step integration sequences with branch logic, loops, and error handling.
- **Modular Integration Pieces:** 100+ open-source pieces (connectors) covering CRM, communication, databases, and developer utilities.
- **Custom Code Execution:** In-line TypeScript and Node.js execution steps for custom data transformations and webhook payloads.
- **Webhook Ingestion:** Real-time incoming webhook triggers with payload validation and routing.
- **Extensible Connector SDK:** Community-driven Piece framework allowing developers to author custom internal integration pieces.

#### C. Deployment & Hosting Options
- **Self-Hosted Community Edition:** Deployable via Docker, Docker Compose, or Kubernetes cluster environments.
- **Activepieces Cloud:** Managed multi-tenant cloud SaaS offering automated maintenance, worker scaling, and managed execution queues.

#### D. API, Webhook, and Integration Capabilities
- **REST API:** Administrative and execution API for programmatically managing flows, triggering workflow runs, and inspecting run execution logs.
- **Webhooks:** Instant trigger support for incoming webhooks; catch webhook endpoints available per workflow.
- **Integrations:** Extensible pieces library connecting to tools including Google Workspace, Slack, HubSpot, Discord, GitHub, and OpenAI.

#### E. The Five Rights Dimensions
1. **Software Licence:** **Dual-License Model (MIT License + Activepieces Enterprise License)** (`github.com/activepieces/activepieces/blob/main/LICENSE`).
   - *Scope:* The core automation engine, standard connectors/pieces, and self-hosted Community Edition are licensed under the permissive MIT License. Enterprise components located under `packages/ee/` are governed by a proprietary commercial license requiring a paid subscription.
2. **Documentation Content Licence:** **Conditional Status (Investigation of Repository Licence Scope)**.
   - *Scope:* While the primary source code repository contains a root `LICENSE` file granting MIT permissions, documentation files located under the repository do not carry an explicit separate Creative Commons or open documentation license. Because documentation prose is distinct from software source code, documentation reuse is marked **permission_required** pending affirmative confirmation of documentation license scope.
3. **Website & Customer Agreement Scope:** **Terms of Service and Subscription Agreement** (`https://www.activepieces.com/terms`).
   - *Legal Context:* The legal text on `activepieces.com/terms` is a customer subscription agreement governing the purchase and operational use of Activepieces cloud software and enterprise services.
   - *Benchmark Testing Exception (Section 5.2):* Section 5.2 explicitly provides that benchmark testing and comparative analysis are **not prohibited**. The agreement does not categorically bar independent commercial market research or analytical comparisons.
   - *Website Scraping & Public Content Status:* Because the subscription agreement governs software usage rather than public browsing, rights to scrape or commercially republish marketing pages and pricing tables are not affirmatively granted. Where website-content permission has not been established, it is recorded as **`unknown`** or **`permission_required`**, rather than inventing unstated contractual restrictions.
4. **Pricing & Commercial Information Reuse:** **Proprietary Marketing Content / Internal Research Only**.
   - *Scope:* Pricing tables on `activepieces.com/pricing` are not covered by the MIT software license. While raw credit and task allowances ($0 for 1,000 tasks, $20/month for 10,000 tasks, $200/month for 50,000 tasks) represent factual data points, commercial republication of compiled pricing schedules has not received affirmative permission. Factual pricing data must remain internal-only.
5. **Trademark, Logo & Brand Asset Permissions:** **Proprietary Trademarks**.
   - *Scope:* "Activepieces" and the Activepieces puzzle-piece brandmark are proprietary marks of Activepieces, Inc. Commercial display of the logo is prohibited without an affirmative license. Nominative use of the wordmark is subject to jurisdiction-specific legal review and fair use doctrine.

#### F. Documentation Scope Investigation
- Activepieces maintains documentation within its primary GitHub repository and on `activepieces.com/docs`.
- *Finding:* The repository root `LICENSE` applies to the software codebase. Unlike repositories that explicitly include a `docs/LICENSE` specifying Creative Commons or Apache terms, the documentation prose in Activepieces inherits ambiguity regarding whether it is intended to be licensed as MIT code or copyrighted literary prose.
- *Governance Verdict:* Mark documentation prose reuse as **`permission_required`**. For catalogue publication, rely solely on raw functional facts (piece names, supported triggers, API methods) expressed in original platform language rather than excerpting documentation guides.

#### G. Pricing Observations
- **Community Edition:** $0 (Free, self-hosted MIT License).
- **Cloud Free Tier:** $0/month; includes 1,000 credits (tasks) per month.
- **Cloud Plus Tier:** $20/month; includes 10,000 credits per month (extra credits at $0.007/task).
- **Cloud Team Tier:** $200/month; includes 50,000 credits per month, unlimited projects, 25 users.
- **Source URL:** `https://www.activepieces.com/pricing` (Accessed: 21 November 2026; re-verified: 22 November 2026).

#### H. India-Market Facts & Unresolved Unknowns
- **Adoption Context:** Localized adoption penetration across Indian developers and organizations is `unknown` without verified market data.
- **Billing Entity & Currency:** Contracts with Activepieces, Inc. Cloud billing is conducted in USD via Stripe.
- **INR Billing Support:** `unknown` (Unconfirmed; standard checkout defaults to USD).
- **GST Invoicing:** `unknown` (Unconfirmed; no dedicated Indian registered tax entity identified).
- **Data Residency:** Cloud hosted in US datacenters; self-hosted community edition allows full data residency control within Indian cloud infrastructure.

#### I. Exact Sources Supporting Factual Claims
1. Repository Root License: `https://github.com/activepieces/activepieces/blob/main/LICENSE` (Accessed: 21 November 2026).
2. Enterprise License Notice: `https://github.com/activepieces/activepieces/blob/main/packages/ee/` (Accessed: 21 November 2026).
3. Terms of Service and Subscription Agreement: `https://www.activepieces.com/terms` (Section 5.2, Accessed: 21 November 2026; re-verified: 22 November 2026).
4. Cloud Pricing Page: `https://www.activepieces.com/pricing` (Accessed: 21 November 2026; re-verified: 22 November 2026).
5. Technical Documentation: `https://www.activepieces.com/docs` (Accessed: 21 November 2026).

#### J. Field-Level Governance Evaluation: Activepieces

| Field | Source Type | Layer 3 Factual Reuse Suitability | Layer 4 Governance Decision | Rationale & Governance Condition |
|---|---|---|---|---|
| `product_name` | Public Fact | Suitable for original factual reuse | `internal_only` | Wordmark use subject to legal review; Layer 4 clearance unissued. |
| `category` | Analytical | Suitable for original factual reuse | `internal_only` | Aligned with canonical Workflow Automation; Layer 4 clearance unissued. |
| `description` | Original Synthesis | Suitable for original factual reuse | `internal_only` | Original editorial synthesis; zero clearances in manifest. |
| `capabilities` | Repository | Suitable for original factual reuse | `internal_only` | Derived from technical capabilities; written in original prose. |
| `deployment_options` | Technical Docs | Suitable for original factual reuse | `internal_only` | Self-hosted Docker/K8s and Activepieces Cloud. |
| `software_licence` | Source Code | Suitable for original factual reuse | `internal_only` | Open-Core (MIT + Enterprise License). |
| `pricing_plans` | Factual Pricing | Subject to website Terms of Service | `internal_only` | Commercial republication permission unestablished; kept internal. |
| `integrations` | Technical Docs | Suitable for original factual reuse | `internal_only` | Verified piece names and connector actions. |
| `india_suitability` | Analytical | Suitable for original factual reuse | `internal_only` | INR: unknown, GST: unknown, Data: US or self-hosted. |
| `trademark_logo` | Brand Asset | Unsuitable for unapproved reuse | `restricted` | Wordmark/logo proprietary; no commercial display without license. |
| `documentation_prose` | Documentation | Requires affirmative permission | `permission_required` | Unclear documentation license scope; permission required. |
| `website_marketing_copy`| Website Text | Permission unestablished | `restricted` | Website marketing copy unapproved for commercial republication. |

---

### 2.4 Product 4: EspoCRM

```
┌────────────────────────────────────────────────────────────────────────┐
│ PRODUCT: EspoCRM                                                       │
│ CANONICAL CATEGORY: CRM and Revenue Operations                         │
│ PRIMARY HOSTNAMES: espocrm.com, docs.espocrm.com, github.com/espocrm   │
└────────────────────────────────────────────────────────────────────────┘
```

#### A. Category & Original Description
- **Canonical Category:** CRM and Revenue Operations.
- **Original Analytical Description:** EspoCRM is an open-source web-based customer relationship management platform designed for lead management, sales pipeline tracking, and customer workflow automation with full database schema customization.

#### B. Core Capabilities & Primary Use Cases
- **Contact & Lead Management:** Tracking of leads, contacts, accounts, and relationship networks.
- **Opportunity Pipeline Tracking:** Multi-stage sales deal tracking with conversion probabilities, closing dates, and currency handling.
- **Email & Calendar Integration:** Two-way IMAP/SMTP email syncing, email archiving against CRM records, and calendar scheduling.
- **Customer Portal:** Self-service web portal for external customers to view cases, submit tickets, and review documents.
- **Custom Entity & Layout Configurator:** Built-in web administration tools for creating custom fields, new entities, and dynamic layout rules without editing PHP code.

#### C. Deployment & Hosting Options
- **Self-Hosted Community Edition:** Requires Linux OS, PHP (8.1–8.3), MySQL (8.0+) or MariaDB (10.5+), and web server (Nginx/Apache). Deployable natively or via Docker.
- **EspoCRM Cloud:** Managed multi-tenant cloud hosting managed by EspoCRM, Inc. with automated daily backups, SSL certificates, and pre-bundled extension packs.

#### D. API, Webhook, and Integration Capabilities
- **REST API:** RESTful API supporting CRUD operations across all standard and custom entities with API Key and HMAC signature authentication.
- **Webhooks:** Webhook triggers executing on entity creation, update, and deletion.
- **Integrations:** Integrates natively or via extensions with Google Calendar/Contacts, Microsoft Outlook, VoIP telephone servers (Asterisk, Twilio), and Mailchimp.

#### E. The Five Rights Dimensions
1. **Software Licence:** **GNU Affero General Public License v3.0 (AGPLv3)** (`github.com/espocrm/espocrm/blob/master/LICENSE.txt`).
   - *Scope:* Network copyleft. Free to self-host, modify, and inspect. If modified and operated as a network service, modified source code must be made available to network users. A separate Commercial License is offered by EspoCRM, Inc. for embedding into proprietary applications.
2. **Documentation Content Licence:** **Proprietary Copyright (All Rights Reserved)** (`docs.espocrm.com`).
   - *Scope:* EspoCRM documentation is copyrighted by EspoCRM, Inc. No open-source or Creative Commons documentation license is declared. Documentation text cannot be republished or syndicated.
3. **Website Terms of Service:** **Official Website Terms** (`https://www.espocrm.com/tos/`).
   - *Official URL:* Current terms are officially hosted at `https://www.espocrm.com/tos/`.
   - *Actual Covenants:*
     - **Crawling:** Explicitly permitted when compliant with the website's `robots.txt` directives.
     - **Scraping:** Explicitly prohibited under the terms.
     - **Intellectual Property Reservation:** All original content, features, layout, design, and intellectual property remain the exclusive property of EspoCRM, Inc.
     - **Trademarks & Trade Dress:** The name, logos, and trade dress of EspoCRM require prior written consent for use.
   - *Separation from Extension License Agreement:* Restrictive covenants regarding derivative software use, commercial extension licensing, and competitive software distribution originate in the separate **Extension License Agreement** (`https://www.espocrm.com/extension-license-agreement/`). Those restrictions apply to licensees of commercial extensions and software packages, not automatically to public website visitors.
4. **Pricing & Commercial Information Reuse:** **Proprietary Website Content / Internal Research Only**.
   - *Scope:* While the self-hosted AGPLv3 software is $0, Cloud hosting tiers ($15/user/month Basic, $25/user/month Enterprise, $69/user/month Ultimate) and extension pack prices (e.g., Advanced Pack at $395) are published on `espocrm.com`. Because scraping is prohibited and website content is proprietary, pricing data must remain strictly internal-only.
5. **Trademark, Logo & Brand Asset Permissions:** **Protected Trademarks**.
   - *Scope:* "EspoCRM" is a registered trademark of EspoCRM, Inc. Under `espocrm.com/tos/`, trademarks and trade dress require prior written consent. Commercial logo display is prohibited without authorization. Nominative fair use of the wordmark is subject to jurisdiction-specific legal review.

#### F. Website Terms Governance
- *Operational Distinction:* Crawling compliant with `robots.txt` is permitted for search indexing, but automated data scraping is prohibited.
- *Operational Rule:* All website-derived marketing narratives, feature descriptions, documentation text, and pricing matrices must remain strictly **`internal_only`**. No publication clearance can be granted without affirmative written consent.

#### G. Pricing Observations
- **Community Edition:** $0 (Free, self-hosted under AGPLv3).
- **Cloud Basic Tier:** $15.00 per user / month (Minimum 3 users; includes 3 GB storage per user, 100k records).
- **Cloud Enterprise Tier:** $25.00 per user / month (Minimum 5 users; includes 10 GB storage per user, 10M records).
- **Cloud Ultimate Tier:** $69.00 per user / month (Minimum 10 users; includes 400 GB storage, unlimited records).
- **Source URLs:** `https://www.espocrm.com/cloud-pricing/` and `https://www.espocrm.com/pricing/` (Accessed: 21 November 2026; re-verified: 22 November 2026).

#### H. India-Market Facts & Unresolved Unknowns
- **Adoption Context:** Localized adoption penetration across Indian IT and consulting agencies is `unknown` without empirical survey verification.
- **Billing Entity & Currency:** Contracts with EspoCRM, Inc. Cloud services and extension packs billed in USD or EUR via FastSpring or Stripe.
- **INR Billing Support:** `unknown` (Unconfirmed; standard checkout in USD/EUR).
- **GST Invoicing:** `unknown` (Unconfirmed; no dedicated Indian registered tax entity identified).
- **Data Residency:** Cloud hosted in European/US datacenters. Self-hosting enables local Indian cloud deployment.

#### I. Exact Sources Supporting Factual Claims
1. Software License: `https://github.com/espocrm/espocrm/blob/master/LICENSE.txt` (Accessed: 21 November 2026).
2. Website Terms of Service: `https://www.espocrm.com/tos/` (Accessed: 22 November 2026).
3. Extension License Agreement (Separate Software Context): `https://www.espocrm.com/extension-license-agreement/` (Accessed: 22 November 2026).
4. Cloud Pricing Page: `https://www.espocrm.com/cloud-pricing/` (Accessed: 21 November 2026; re-verified: 22 November 2026).
5. Extensions Pricing: `https://www.espocrm.com/pricing/` (Accessed: 21 November 2026; re-verified: 22 November 2026).
6. Developer API Documentation: `https://docs.espocrm.com/development/api/` (Accessed: 21 November 2026).

#### J. Field-Level Governance Evaluation: EspoCRM

| Field | Source Type | Layer 3 Factual Reuse Suitability | Layer 4 Governance Decision | Rationale & Governance Condition |
|---|---|---|---|---|
| `product_name` | Public Fact | Suitable for original factual reuse | `internal_only` | Wordmark use subject to legal review; Layer 4 clearance unissued. |
| `category` | Analytical | Suitable for original factual reuse | `internal_only` | Aligned with canonical CRM and Revenue Operations; Layer 4 clearance unissued. |
| `description` | Original Synthesis | Suitable for original factual reuse | `internal_only` | Original editorial synthesis; zero clearances in manifest. |
| `capabilities` | Technical Docs | Suitable for original factual reuse | `internal_only` | Derived from technical capabilities; original prose. |
| `deployment_options` | Technical Docs | Suitable for original factual reuse | `internal_only` | Self-hosted AGPLv3 and EspoCRM Cloud. |
| `software_licence` | Source Code | Suitable for original factual reuse | `internal_only` | AGPLv3 factual statement. |
| `pricing_plans` | Factual Pricing | Subject to website Terms of Service | `internal_only` | Scraping barred by terms; pricing kept internal. |
| `integrations` | Technical Docs | Suitable for original factual reuse | `internal_only` | Verified integration and webhook endpoints. |
| `india_suitability` | Analytical | Suitable for original factual reuse | `internal_only` | INR: unknown, GST: unknown, Data: EU/US or local. |
| `trademark_logo` | Brand Asset | Unsuitable for unapproved reuse | `restricted` | Wordmark/logo proprietary; no commercial display without prior written consent. |
| `website_marketing_copy`| Website Text | Unsuitable for unapproved reuse | `restricted` | Content, layout, and features reserved; keep internal. |
| `documentation_prose` | Documentation | Requires affirmative permission | `restricted` | Proprietary copyright; do not syndicate or republish. |

---

### 2.5 Product 5: Umami

```
┌────────────────────────────────────────────────────────────────────────┐
│ PRODUCT: Umami                                                         │
│ CANONICAL CATEGORY: Analytics and Attribution                          │
│ PRIMARY HOSTNAMES: umami.is, github.com/umami-software/umami           │
└────────────────────────────────────────────────────────────────────────┘
```

#### A. Category & Original Description
- **Canonical Category:** Analytics and Attribution.
- **Original Analytical Description:** Umami is an open-source, privacy-oriented web analytics platform designed to collect website traffic metrics without personal data tracking, third-party cookies, or invasive user profiling.

#### B. Core Capabilities & Primary Use Cases
- **Privacy-Oriented Web Analytics:** Collects web traffic metrics using cookieless telemetry scripts, anonymized session identifiers, and aggregated pageview summaries.
- **Traffic Overview & Dashboards:** Metrics for pageviews, unique visitors, bounce rates, visit duration, referrers, and top pages.
- **Geographic & Client Segmentation:** Non-invasive identification of visitor countries, operating systems, browsers, and device categories.
- **Custom Event Tracking:** Tracking of custom button clicks, form submissions, and conversion funnel milestones via JavaScript data attributes.
- **UTM Campaign Tracking:** Capture and breakdown of UTM source, medium, campaign, term, and content parameters.

#### C. Deployment & Hosting Options
- **Self-Hosted Community Edition:** Requires Node.js (18+), relational database (PostgreSQL or MySQL), deployable on Linux servers, Docker containers, or platform-as-a-service providers.
- **Umami Cloud:** Managed cloud analytics platform hosted by Umami Software, Inc. with automated maintenance, global CDN endpoints, and retention options.

#### D. API, Webhook, and Integration Capabilities
- **Tracking Client API:** Lightweight tracking script (`script.js` / `umami.js`) supporting declarative tracking attributes (`data-umami-event`) and JavaScript API (`umami.track()`).
- **REST API:** RESTful management and analytics API for authenticating, adding websites, creating share tokens, and querying metrics programmatically.
- **Integrations:** Model Context Protocol (MCP) server integration and streaming metrics API available on advanced cloud tiers.

#### E. The Five Rights Dimensions
1. **Software Licence:** **MIT License** (`github.com/umami-software/umami/blob/master/LICENSE`).
   - *Scope:* Permissive open-source license. Unrestricted right to self-host, inspect, modify, fork, and execute for private or commercial purposes.
2. **Documentation Content Licence:** **Proprietary Website Content** (`umami.is/docs`).
   - *Scope:* Documentation is hosted under the primary `umami.is` domain and is governed by website Terms of Service. No independent Creative Commons documentation license is declared.
3. **Website & Service Terms Scope:** **Terms of Service** (`https://umami.is/terms`).
   - *Scope & Permissions Distinction:*
     - **Commercial Use of Software & Cloud:** Commercial use of the Umami open-source software and Umami Cloud services is fully permitted under the MIT license and customer subscription terms.
     - **Content Access for Business Purposes:** Customers and authorized visitors may access, view, and download content for their lawful business purposes in connection with their use of the services.
     - **Commercial Aggregation & Republication:** Systematically harvesting, compiling, republishing, or commercially exploiting website text, marketing content, or data outside authorized customer use is restricted without express written permission.
     - **Automated Access:** Automated website access or scraping outside permitted API interfaces is restricted.
4. **Pricing & Commercial Information Reuse:** **Proprietary Website Content / Internal Research Only**.
   - *Scope:* While the self-hosted MIT software is $0, Umami Cloud pricing tiers ($0 Hobby, $20/month Pro, $200/month Business) are published on `umami.is/pricing`. Under the conservative governance posture restricting commercial aggregation and republication without permission, pricing schedules must remain internal-only.
5. **Trademark, Logo & Brand Asset Permissions:** **Proprietary Trademarks**.
   - *Scope:* "Umami", the Umami logo, and associated brand artwork are the intellectual property of Umami Software, Inc. Commercial logo display is prohibited without authorization. Nominative fair use of the wordmark is subject to jurisdiction-specific legal review.

#### F. Qualified Privacy and India DPDP Act Analysis
- **Vendor Architectural Claims:** Umami markets its software as "cookie-free" and asserts that it eliminates the legal necessity for cookie consent banners under international data privacy regulations.
- **European Regulatory Qualification:**
  - *Vendor-Asserted Architecture vs. Statutory Compliance:* Stating that Umami is universally compliant or inherently exempt from consent obligations is an unverified vendor marketing assertion, not an established legal determination.
  - *Regulatory Scrutiny on Cookieless Tracking:* Under European regulatory guidance (e.g., EDPB, CNIL) and court decisions (e.g., CJEU *Breyer*), unique identifiers generated via server-side IP hashing, user-agent fingerprints, or rotating cryptographic salts can still be legally classified as **pseudonymous personal data**. If an identifier allows distinguishing a specific terminal equipment or user across sessions, Article 5(3) of the ePrivacy Directive (transposed into EU Member State laws) or GDPR principles may still require user consent or legitimate interest balancing.
- **India DPDP Act (2023) Phased Commencement Chronology:**
  - *Controlling Source:* Official Gazette notification issued by the Ministry of Electronics and Information Technology (MeitY) on **13 November 2025** appointing dates for phased enforcement.
  - *Tranche 1 (Immediate / 13 November 2025):* Administrative provisions, definitions, and rule-making powers (including establishment of the Data Protection Board of India) commenced immediately upon Gazette publication.
  - *Tranche 2 (Intermediate One-Year Tranche — Effective 13 November 2026):*
    - **Section 6(9):** Statutory provisions governing the registration, technical, operational, and financial qualifications of Consent Managers.
    - **Section 27(1)(d):** Statutory powers of the Data Protection Board to direct Data Fiduciaries or Data Processors to adopt measures or take action (or call for information / conduct inquiries).
    - These specific provisions took effect exactly one year following the notification, on **13 November 2026**.
  - *Tranche 3 (18-Month Tranche — Effective 13 May 2027):*
    - Core substantive compliance obligations, processing grounds, and data principal rights:
      - Section 3 (Application of Act)
      - Section 4 (Grounds for Processing)
      - Section 5 (Notice)
      - Section 6 (Consent, other than subsection (9))
      - Section 7 (Certain Legitimate Uses)
      - Sections 8–17 (General obligations of Data Fiduciaries, Additional obligations of Significant Data Fiduciaries, and Rights and duties of Data Principals)
      - Associated penalties under the Schedule.
    - These substantive provisions commence **18 months post-notification, on 13 May 2027**.
  - *Distinction:* As of the 22 November 2026 research date, administrative provisions and the intermediate one-year tranche (Section 6(9) and Section 27(1)(d)) are in force, but the core substantive obligations (Sections 3–17 and Section 7) remain future-effective obligations taking effect on 13 May 2027. Do not generalize the commencement status across all provisions.

#### G. Pricing Observations
- **Community Edition:** $0 (Free, self-hosted under MIT License).
- **Cloud Hobby Tier:** $0/month (Includes 1 website, 100,000 events/month, 6-month retention).
- **Cloud Pro Tier:** $20/month (Includes up to 20 websites, 1,000,000 events/month, 2-year retention; extra events at $0.00003/event).
- **Cloud Business Tier:** $200/month (Includes unlimited websites, 10,000,000 events/month, 5-year retention, session replays; extra events at $0.00002/event).
- **Source URL:** `https://umami.is/pricing` (Accessed: 21 November 2026; re-verified: 22 November 2026).

#### H. India-Market Facts & Unresolved Unknowns
- **Adoption Context:** Localized adoption penetration across Indian web applications and agencies is `unknown` without empirical survey verification.
- **Billing Entity & Currency:** Contracts with Umami Software, Inc. (Delaware, USA). Cloud subscriptions billed in USD via Stripe.
- **INR Billing Support:** `unknown` (Unconfirmed; standard checkout defaults to USD).
- **GST Invoicing:** `unknown` (Unconfirmed; no dedicated Indian registered tax entity identified).
- **Data Residency:** Cloud hosted in US/EU cloud regions; self-hosting allows full data residency within Indian datacenters.

#### I. Exact Sources Supporting Factual Claims
1. Software License: `https://github.com/umami-software/umami/blob/master/LICENSE` (Accessed: 21 November 2026).
2. Terms of Service: `https://umami.is/terms` (Accessed: 22 November 2026).
3. Cloud Pricing Page: `https://umami.is/pricing` (Accessed: 21 November 2026; re-verified: 22 November 2026).
4. Developer API Documentation: `https://umami.is/docs` (Accessed: 21 November 2026).
5. Community Repository: `https://github.com/umami-software/umami` (Accessed: 21 November 2026).
6. India DPDP Phased Commencement Notification: MeitY Notification dated 13 November 2025 (Accessed: 22 November 2026).

#### J. Field-Level Governance Evaluation: Umami

| Field | Source Type | Layer 3 Factual Reuse Suitability | Layer 4 Governance Decision | Rationale & Governance Condition |
|---|---|---|---|---|
| `product_name` | Public Fact | Suitable for original factual reuse | `internal_only` | Wordmark use subject to legal review; Layer 4 clearance unissued. |
| `category` | Analytical | Suitable for original factual reuse | `internal_only` | Aligned with canonical Analytics and Attribution; Layer 4 clearance unissued. |
| `description` | Original Synthesis | Suitable for original factual reuse | `internal_only` | Original editorial synthesis; zero clearances in manifest. |
| `capabilities` | Repository / Docs | Suitable for original factual reuse | `internal_only` | Derived from technical capabilities; original prose. |
| `deployment_options` | Technical Docs | Suitable for original factual reuse | `internal_only` | Self-hosted Node/Postgres and Umami Cloud. |
| `software_licence` | Source Code | Suitable for original factual reuse | `internal_only` | MIT License factual statement. |
| `pricing_plans` | Factual Pricing | Subject to website Terms of Service | `internal_only` | Commercial aggregation restricted; kept internal. |
| `integrations` | Technical Docs | Suitable for original factual reuse | `internal_only` | Verified tracking script, REST API, and endpoints. |
| `india_suitability` | Factual Audit | Suitable for original factual reuse | `internal_only` | INR: unknown, GST: unknown, Data: US/EU or local. |
| `trademark_logo` | Brand Asset | Unsuitable for unapproved reuse | `restricted` | Wordmark/logo proprietary; no commercial display without license. |
| `website_marketing_copy`| Website Text | Unsuitable for unapproved reuse | `restricted` | Commercial aggregation restricted; keep internal. |
| `documentation_prose` | Documentation | Requires affirmative permission | `restricted` | Proprietary copyright; do not syndicate or copy. |

---

## 3. Cross-Product Rights & Governance Comparison Matrix

The table below contrasts the legal rights, canonical classifications, pricing reuse boundaries, and current governance clearance statuses across all five evaluated products:

| Evaluation Dimension | Mautic | PostHog | Activepieces | EspoCRM | Umami |
|---|---|---|---|---|---|
| **Canonical Category** | **Marketing Automation and ABM** | **Analytics and Attribution** | **Workflow Automation** | **CRM and Revenue Operations** | **Analytics and Attribution** |
| **Software Licence** | GPLv3 (Copyleft) | Open-Core (MIT + Enterprise) | Open-Core (MIT + Enterprise) | AGPLv3 (Network Copyleft) | MIT License (Permissive) |
| **Documentation Content Licence** | Apache 2.0 (Open) | MIT (Limited to `/contents/` path) | Conditional (Root MIT vs docs scope) | Proprietary (All Rights Reserved) | Proprietary (Website Terms) |
| **Website Terms Status** | CC BY-SA 4.0 (Attribution / ShareAlike) | Restricted (Proprietary / PolyForm) | Subscription Agreement (Sec. 5.2 benchmarks allowed) | Crawling allowed per robots.txt; scraping prohibited | Commercial software/cloud allowed; aggregation restricted |
| **Commercial Pricing Reuse Assessment** | Subject to commercial partner terms | Subject to `posthog.com/terms` | Subject to `activepieces.com/terms` | Subject to `espocrm.com/tos/` | Subject to `umami.is/terms` |
| **Trademark Custodian / Ownership** | Open Source Collective | PostHog, Inc. | Activepieces, Inc. | EspoCRM, Inc. | Umami Software, Inc. |
| **Nominative Fair Use (Wordmark)** | Explicit policy provision & conditions | Subject to legal review & doctrine | Subject to legal review & doctrine | Prior written consent under terms; subject to legal review | Subject to legal review & doctrine |
| **Commercial Logo Display** | Requires license / policy grant | Requires affirmative license | Requires affirmative license | Requires prior written consent | Requires affirmative license |
| **Documentation Syndication** | Permitted with Apache 2.0 notice | Permitted strictly from `/contents/` | Permission required | Prohibited (Keep Internal) | Prohibited (Keep Internal) |
| **ShareAlike Licensing Risk** | Avoided via platform policy (no website text copied/adapted) | No (avoid website copy) | No (avoid website copy) | No (avoid website copy) | No (avoid website copy) |
| **Layer 3 Potential Factual Reuse** | High (Original analytical prose) | High (Original analytical prose) | High (Original analytical prose) | High (Original analytical prose) | High (Original analytical prose) |
| **Layer 4 Publication Governance Decision** | **Zero clearances (`internal_only` / `restricted`)** | **Zero clearances (`internal_only` / `restricted`)** | **Zero clearances (`internal_only` / `restricted`)** | **Zero clearances (`internal_only` / `restricted`)** | **Zero clearances (`internal_only` / `restricted`)** |
| **Approved for Publication Count** | **0 fields (0.0%)** | **0 fields (0.0%)** | **0 fields (0.0%)** | **0 fields (0.0%)** | **0 fields (0.0%)** |

---

## 4. Key Takeaways & Unresolved Legal Questions

### 4.1 Core Takeaways

1. **Software Licenses Do Not Extend to Web Assets or Trademarks:**
   In all five products, open-source software licenses (GPLv3, AGPLv3, MIT) grant developers the right to execute and modify code, but convey zero permission to crawl, copy, or syndicate marketing copy, product positioning text, or visual brand assets from vendor websites.
2. **Pricing Information Cannot Bypass Contractual Restrictions:**
   The assumption that factual numbers automatically override website Terms of Service or potential database rights is legally unsound. Online terms, potential sui generis database rights (where substantial investment criteria are satisfied), and platform source governance restrict commercial harvesting and public display. Pricing schedules from proprietary pages must remain internal-only.
3. **Qualified Database Rights Analysis:**
   EU sui generis database rights are a potential risk to evaluate rather than an automatic barrier for every vendor page. Protection requires substantial investment in obtaining or verifying data, which simple HTML pricing tables often do not satisfy.
4. **Distinguishing Software Usage Contracts from Public Browsing:**
   Customer subscription agreements (e.g. Activepieces Section 5.2, which allows benchmark testing) govern software usage. Public web-content rights must be assessed separately based on website terms, rather than inventing unstated contractual restrictions.
5. **Trademark Boundaries: Explicit Policy vs. Statutory Fair Use:**
   Only Mautic includes an explicit contractual nominative fair use clause with documented conditions. For other vendors, nominative use of wordmarks relies on statutory fair-use defense under jurisdiction-specific trademark law (e.g. Lanham Act § 43(a), EU Trademark Regulation Art. 14) and remains subject to legal review.
6. **India DPDP Act (2023) Phased Implementation:**
   Under the controlling MeitY Gazette notification of 13 November 2025:
   - Immediate provisions (administrative and rulemaking) commenced on 13 November 2025.
   - Intermediate one-year provisions—Section 6(9) (Consent Managers) and Section 27(1)(d) (Data Protection Board directions)—commenced on 13 November 2026.
   - Core substantive data processing obligations (Sections 3–17 and Section 7) commence on 13 May 2027 (18 months post-notification).
   As of 22 November 2026, substantive consent and fiduciary duty requirements are not yet enforceable, while administrative and intermediate tranches have commenced.
7. **Strict Governance Separation:**
   Potential factual reuse (Layer 3 editorial synthesis) must never be conflated with publication authorization (Layer 4 governance manifest clearance). Exactly zero fields in this pilot are cleared for public display.

### 4.2 Unresolved Legal & Governance Questions

1. **Contractual Enforceability vs. Factual Compilation:**
   To what extent do browsewrap or clickwrap Terms of Service legally restrict a third-party directory from publishing independently compiled, uncopyrightable pricing facts, and how does this vary between US (contractual primacy) and EU (database right / fair competition) jurisdictions?
2. **Sui Generis Database Rights in Cross-Border SaaS Aggregation:**
   Under what specific circumstances does a SaaS vendor's published pricing and feature schedule satisfy the "substantial investment in obtaining or verification" threshold under Directive 96/9/EC to trigger sui generis database protection?
3. **Scope of Nominative Fair Use in Commercial Software Catalogues:**
   Where is the exact legal boundary between permissible nominative fair use of vendor wordmarks in software index cards versus trademark infringement or false designation of origin under Lanham Act § 43(a) or international equivalents, particularly if monetized features or lead generation are introduced?
4. **Activepieces Documentation Licensing Ambiguity:**
   Does the root MIT license in the Activepieces GitHub repository legally cover markdown documentation prose within the repository, or does the absence of a distinct documentation license reserve literary copyright to Activepieces, Inc.?
5. **Regulatory Status of Server-Side Cookieless Telemetry:**
   Under evolving European data protection enforcement (e.g., CNIL guidance on cookieless analytics), does Umami's server-side hashing of IP addresses and user agents constitute processing of personal data requiring user consent under GDPR / ePrivacy Directive, and what will be the compliance posture when India's DPDPA substantive obligations take effect on 13 May 2027 (following the intermediate commencement of Section 6(9) and Section 27(1)(d) on 13 November 2026)?
6. **Verification Standards for Indian Enterprise Billing:**
   In the absence of dedicated Indian legal subsidiaries, under what conditions can a SaaS vendor be verified as supporting GST invoicing (e.g., through third-party Merchant of Record entities like Stripe, Paddle, or FastSpring), and how should unconfirmed payment routing be represented in public suitability cards?
