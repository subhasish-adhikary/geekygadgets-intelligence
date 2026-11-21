# Research Pilot: Publication Rights and Five-Product Desk Research

**Document Version:** 1.0.0  
**Research Snapshot Date:** 21 November 2026  
**Milestone:** Phase 3 Research Pilot (Pre-Phase 3D Source Rights Baseline)  
**Base Commit:** `0d23841c19f7267b79f64d39ac8021513a9f44e5`  
**Repository Branch:** `research/publication-rights-pilot`  
**Status:** Pilot Research Document (Informational / Governance Evaluation Only)

> **Universe Governance Boundary:** This document records an independent five-product source-rights and desk-research pilot. PostHog is an existing candidate within the approved 30-product candidate universe (`cand_ana_001`). The remaining four products (**Mautic**, **Activepieces**, **EspoCRM**, and **Umami**) are evaluated strictly as a methodological and legal pilot; they are **not** added to the approved 30-product candidate universe.

---

## 1. Executive Summary & Research Methodology

### 1.1 Objective

The purpose of this research pilot is to establish clear, source-grounded legal boundaries for public software intelligence platforms. Specifically, it determines:
1. Which software attributes and product facts can be published affirmatively to the public catalogue without infringing copyright or vendor terms.
2. Which information must remain restricted to private internal research storage.
3. What affirmative licenses, contractual permissions, or attribution obligations are required before any field-level clearance can be executed in `src/config/catalogue_governance.json`.

### 1.2 The Five Independent Rights Dimensions

A critical error in technology intelligence and SaaS aggregation is conflating open-source software licenses with public content rights. Open-source code licenses grant rights to inspect, execute, modify, and distribute computer software; they do **not** grant rights to crawl, reproduce, or commercially republish vendor marketing copy, documentation prose, tabular pricing layouts, or proprietary trademarks and brand assets.

To maintain strict source governance and legal compliance, every evaluated product is assessed across five separate rights dimensions:

```
┌────────────────────────────────────────────────────────────────────────┐
│               THE FIVE INDEPENDENT RIGHTS DIMENSIONS                   │
├────────────────────────────────────────────────────────────────────────┤
│ 1. Software Licence             │ Code execution, modification, forks  │
│ 2. Documentation Content Licence│ User guides, tutorials, API docs     │
│ 3. Website & Marketing Rights   │ Web copy, landing pages, graphics    │
│ 4. Pricing & Commercial Reuse   │ Numerical plan facts vs layout/copy  │
│ 5. Trademark & Brand Asset Rights│ Wordmarks, logos, distinctive marks  │
└────────────────────────────────────────────────────────────────────────┘
```

1. **Software Licence:** Governs the underlying source code (e.g., GPLv3, AGPLv3, MIT, Commercial Enterprise). Grants software execution and self-hosting rights; does not govern marketing or pricing text.
2. **Documentation Content Licence:** Governs official developer documentation, user manuals, and API specifications. May be permissive (Apache 2.0, MIT), copyleft/ShareAlike (CC BY-SA 4.0), or proprietary all-rights-reserved.
3. **Website and Marketing Content Rights:** Governs public website pages (`/`, `/features`, `/about`). Governed by website Terms of Use. Typically restricts commercial republication, automated crawling, or unauthorized distribution.
4. **Pricing and Commercial Information Reuse:** Governs plan tiers, price points, billing intervals, and quota limits. Under international copyright doctrine, raw factual pricing data (e.g., "$20/month for 10,000 tasks") is not copyrightable, but proprietary descriptions, marketing slogans, and tabular presentation layouts are copyright-protected.
5. **Trademark, Logo, and Brand Asset Permissions:** Governs vendor names, logos, mascots, and trade dress. Open-source software licenses explicitly exclude trademark rights. Logos cannot be republished commercially without affirmative trademark licenses or express brand policy compliance.

### 1.3 Publication Taxonomy & Clearance Decision Rules

In alignment with `docs/DATA_ARCHITECTURE_AUDIT.md` and `docs/PHASE_3B_PUBLICATION_ELIGIBILITY_PREFLIGHT.md`, field-level recommendations in this pilot follow a strict 4-state taxonomy:

- **`publishable_factual`**: Raw factual attributes (e.g., product name, canonical category, standard capabilities, numerical starting prices, billing intervals, verified deployment modes) synthesized in original analytical language and supported by verified primary source URLs.
- **`conditional`**: Content that may be published only upon satisfying explicit legal prerequisites (e.g., preserving CC BY-SA 4.0 attribution and ShareAlike notices, or including mandatory Apache 2.0 attribution notices).
- **`internal_only`**: Proprietary descriptions, complex plan conditions, internal notes, unverified claims, or text derived from websites whose terms restrict commercial republication. Must remain in private research storage.
- **`restricted`**: Protected assets (such as vendor logos, proprietary screenshots, or substantial verbatim marketing copy) that must never appear in public datasets or client build artifacts without an explicit written license.

---

## 2. Product-by-Product Desk Research & Rights Analysis

### 2.1 Product 1: Mautic

```
┌────────────────────────────────────────────────────────────────────────┐
│ PRODUCT: Mautic                                                        │
│ CANONICAL CATEGORY: Marketing Automation                               │
│ PRIMARY HOSTNAMES: mautic.org, docs.mautic.org, github.com/mautic      │
└────────────────────────────────────────────────────────────────────────┘
```

#### A. Category & Original Description
- **Canonical Category:** Marketing Automation.
- **Original Analytical Description:** Mautic is an open-source marketing automation platform providing contact management, multi-channel campaign orchestration, email marketing, lead scoring, and web activity tracking for businesses seeking full ownership over their marketing customer data.

#### B. Core Capabilities & Primary Use Cases
- **Multi-Channel Campaign Builder:** Visual workflow builder for automated drip campaigns, event triggers, decision trees, and lead nurturing.
- **Contact Management & Segmentation:** Dynamic contact filtering based on behavioral activity, tags, custom fields, and lead points.
- **Email Marketing & Personalization:** Email template builder, dynamic content replacement, broadcast newsletters, and delivery tracking.
- **Lead Generation Tools:** Native landing page generator, web form builder, and asset download tracking.
- **Lead Scoring & Attribution:** Configurable point scoring models based on page visits, email clicks, and form submissions.

#### C. Deployment & Hosting Options
- **Self-Hosted Community Edition:** Requires Linux/Unix server environment, PHP (8.0–8.2), MySQL (8.0+) or MariaDB (10.3+), Apache/Nginx web server, and cron daemon. Deployable natively or via official Docker containers.
- **Managed Commercial Cloud Partners:** Independent commercial hosting providers (e.g., Webmecanik, Friendly Automate, Avari) offer managed Mautic hosting and maintenance.

#### D. API, Webhook, and Integration Capabilities
- **REST API:** Comprehensive REST API (v1/v2) with OAuth 2.0 and Basic Authentication for programmatically creating, updating, and querying contacts, companies, campaigns, segments, forms, and assets.
- **Webhooks:** Native outgoing webhook system triggering on events including contact creation/update, email open, points change, and form submission.
- **Integrations:** Native integration plugins for major CRMs (Salesforce, HubSpot, Zoho CRM, SugarCRM), CMS platforms (WordPress, Drupal, Joomla), and email transport services (Amazon SES, SendGrid, Mailgun, Postmark).

#### E. The Five Rights Dimensions
1. **Software Licence:** **GNU General Public License v3.0 (GPLv3)** (`github.com/mautic/mautic/blob/HEAD/LICENSE.txt`).
   - *Scope:* Permits unrestricted self-hosting, modification, and private commercial use. Any distribution of modified versions must be open-sourced under GPLv3.
2. **Documentation Content Licence:** **Apache License 2.0** (`github.com/mautic/user-documentation` and `docs.mautic.org`).
   - *Scope:* Documentation prose and guide materials are licensed under Apache 2.0. Content reuse is legally permitted provided that copyright notices, the Apache 2.0 license text, and required attribution notices are preserved.
3. **Website & Marketing Content Rights:** **Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)** (`mautic.org`).
   - *Scope:* The official `mautic.org` website explicitly places its text, guides, and written website content under CC BY-SA 4.0. Commercial reproduction is allowed, but strictly conditioned on:
     - Prominent attribution acknowledging Mautic contributors.
     - Distribution of any derivative work or modified collection under an identical ShareAlike license.
4. **Pricing & Commercial Information Reuse:** **Factual Open Source / Independent Commercial**.
   - *Scope:* The core software is $0 (free). Infrastructure costs (server hosting, compute, storage) and external email delivery fees (e.g., AWS SES at approximately $0.10 per 1,000 emails) are raw market facts. Third-party managed hosting vendor pricing structures constitute independent commercial facts.
5. **Trademark, Logo & Brand Asset Permissions:** **Restricted Trademark Policy**.
   - *Scope:* "Mautic" is a protected registered trademark owned by Open Source Matters, Inc. / Mautic Community. Trademark rights are explicitly **not** granted under GPLv3, Apache 2.0, or CC BY-SA 4.0. Using the Mautic logo or name for commercial promotion requires compliance with the official Mautic Trademark Policy (`mautic.org/trademark-policy`). Logos must not be displayed publicly without affirmative approval.

#### F. Attribution & ShareAlike Obligations
- If any documentation content from `docs.mautic.org` is referenced publicly: Must include an explicit Apache 2.0 attribution notice and link to `http://www.apache.org/licenses/LICENSE-2.0`.
- If any website text from `mautic.org` is incorporated: Must state "Source: Mautic Project (CC BY-SA 4.0)" and ensure the consuming publication module adheres to ShareAlike compatibility.
- *Recommended Platform Practice:* Avoid direct verbatim copying of website paragraphs. Synthesize all product capabilities into original, independent editorial language to avoid triggering ShareAlike licensing contamination on the platform.

#### G. Pricing Observations
- **Community Edition:** $0 (Free, open-source download).
- **Hosting & Delivery Infrastructure:** User-provided infrastructure. Typical self-hosting cost: $10–$40/month for a VPS (DigitalOcean/Linode/AWS), plus SMTP relay charges (e.g., AWS SES at $0.10 per 1,000 emails).
- **Source URL:** `https://www.mautic.org/` and `https://contribute.mautic.org/` (Accessed: 21 November 2026).

#### H. India-Market Facts & Unresolved Unknowns
- **Adoption Context:** Highly popular among Indian SMBs, performance marketing agencies, and growth consultancies seeking to avoid exponential per-contact pricing tiers from proprietary SaaS platforms (e.g., HubSpot or ActiveCampaign).
- **Billing Entity & Currency:** No direct commercial billing entity in India for the open-source community project. Commercial hosting partners contract in USD or EUR.
- **INR Billing Support:** `not_applicable` for open-source self-hosting; `unknown` for third-party hosting partners.
- **GST Invoicing:** `not_applicable` for community software download; `unknown` for hosting partners.
- **Data Residency:** Fully controllable by the deploying organization (can be deployed in AWS Mumbai `ap-south-1` or local Indian datacenters).

#### I. Exact Sources Supporting Factual Claims
1. Software License: `https://github.com/mautic/mautic/blob/HEAD/LICENSE.txt` (Accessed: 21 November 2026).
2. Documentation License: `https://github.com/mautic/user-documentation` (Apache 2.0, Accessed: 21 November 2026).
3. Website Terms & CC Notice: `https://www.mautic.org/` (Footer CC BY-SA 4.0 notice, Accessed: 21 November 2026).
4. Trademark Policy: `https://www.mautic.org/trademark-policy` (Accessed: 21 November 2026).
5. Technical Documentation: `https://docs.mautic.org/en/5.x/` (Accessed: 21 November 2026).

#### J. Field-Level Publication Recommendation: Mautic

| Field | Source Type | Evidence Basis | Publication Recommendation | Rationale & Governance Condition |
|---|---|---|---|---|
| `product_name` | Public Fact | Primary Open Source Project | `publishable_factual` | Factual entity name; non-infringing nominative use. |
| `category` | Analytical | Architectural Taxonomy | `publishable_factual` | Classified as Marketing Automation. |
| `description` | Original Synthesis | Research Synthesis | `publishable_factual` | Original editorial synthesis; zero verbatim copying. |
| `capabilities` | Technical Docs | `docs.mautic.org` (Apache 2.0) | `publishable_factual` | Derived from technical capabilities; written in original prose. |
| `deployment_options` | Technical Docs | `docs.mautic.org` | `publishable_factual` | Self-hosted PHP/MySQL and Docker. |
| `software_licence` | Source Code | `github.com/mautic/mautic` | `publishable_factual` | GPLv3 factual statement. |
| `pricing_plans` | Public Fact | `mautic.org` | `publishable_factual` | Self-hosted is $0; noted as free open-source. |
| `integrations` | Technical Docs | `docs.mautic.org` | `publishable_factual` | Verified native integration capabilities. |
| `india_suitability` | Analytical | Infrastructure Analysis | `publishable_factual` | Self-hosted data residency controllable; billing N/A. |
| `trademark_logo` | Brand Asset | `mautic.org` | `restricted` | Logo reuse requires formal trademark policy compliance. |
| `verbatim_copy` | Website Text | `mautic.org` | `internal_only` | Avoid ShareAlike licensing contamination on platform. |

---

### 2.2 Product 2: PostHog

```
┌────────────────────────────────────────────────────────────────────────┐
│ PRODUCT: PostHog                                                       │
│ CANONICAL CATEGORY: Product Analytics & Session Recording              │
│ CANDIDATE UNIVERSE ID: cand_ana_001 (Phase 2 Batch 5 Profiled)         │
│ PRIMARY HOSTNAMES: posthog.com, github.com/PostHog                     │
└────────────────────────────────────────────────────────────────────────┘
```

#### A. Category & Original Description
- **Canonical Category:** Product Analytics & Session Recording.
- **Original Analytical Description:** PostHog is an open-core product intelligence platform combining event-based product analytics, session replay, feature flags, A/B testing, and user feedback surveys into an integrated product development suite.

#### B. Core Capabilities & Primary Use Cases
- **Product & Event Analytics:** Custom event tracking, conversion funnels, retention tables, user path analysis, and trend visualizations.
- **Session Replay:** Full browser user session recordings with network timeline analysis, DOM event inspection, and console log tracking.
- **Feature Flags & Experimentation:** Remote feature flag evaluation, multivariate rollout, and statistically evaluated A/B testing.
- **User Surveys:** Targeted in-app qualitative survey forms triggered by user behavior or event cohorts.
- **Data Warehouse Sync:** Bidirectional syncing to external data warehouses (ClickHouse, BigQuery, Snowflake, S3).

#### C. Deployment & Hosting Options
- **PostHog Cloud:** Multi-tenant managed cloud infrastructure hosted in the United States (`us.posthog.com`) or the European Union (`eu.posthog.com`).
- **Self-Hosted Open Source (Legacy/Hobby):** Community-supported single-instance deployment via Docker Compose or Kubernetes for open-source core features.

#### D. API, Webhook, and Integration Capabilities
- **Ingestion & Capture API:** High-volume `/capture/` and `/batch/` endpoints for real-time telemetry events.
- **Query & Project API:** RESTful API for querying analytics insights, managing feature flags, configuring cohorts, and creating surveys.
- **CDP Destinations & Webhooks:** Real-time webhooks, Zapier integration, Slack notifications, and direct export pipelines to cloud storage buckets.
- **Client Libraries:** Official SDKs for JavaScript, React, Next.js, Node.js, Python, Ruby, Go, PHP, iOS, Android, and Flutter.

#### E. The Five Rights Dimensions
1. **Software Licence:** **Open-Core Model (MIT License + PostHog Enterprise License)** (`github.com/PostHog/posthog`).
   - *Scope:* Core code outside the `ee/` directory is licensed under the permissive MIT License. Code inside `ee/` is proprietary and governed by the PostHog Enterprise License, prohibiting unlicensed commercial deployment.
2. **Documentation Content Licence:** **MIT License restricted to `/contents/` path** (`github.com/PostHog/posthog.com`).
   - *Scope:* The markdown files, documentation guides, tutorials, and public handbook entries residing specifically within the `/contents/` directory of the `PostHog/posthog.com` repository are licensed under the MIT License. They may be repurposed with appropriate attribution.
3. **Website & Marketing Content Rights:** **Proprietary All Rights Reserved / PolyForm Strict License** (`posthog.com`).
   - *Scope:* The general `posthog.com` website design, layout, landing page copy, marketing graphics, and custom hedgehog illustrations are strictly proprietary and governed by restricted licensing (including PolyForm Strict License for brand and frontend design assets). The existing Source Register restriction on `posthog.com` (Dimension 3: `Restricted`, Dimension 4: `Permission required`) remains active and legally binding.
4. **Pricing & Commercial Information Reuse:** **Unlicensed Pricing Page Content / Factual Reuse Only**.
   - *Scope:* `posthog.com/pricing` is part of the proprietary website and is **not** covered by the `/contents/` MIT license. Copying tabular pricing HTML, marketing value statements, or plan comparison copy is prohibited. However, raw numerical tier structures ($0 for 1M events, $0.00045/event) constitute uncopyrightable facts and may be published in our standardized platform format with source citation.
5. **Trademark, Logo & Brand Asset Permissions:** **Proprietary Trademarks**.
   - *Scope:* The name "PostHog", the PostHog hedgehog logo, and associated brand icons are proprietary trademarks of PostHog, Inc. No commercial republication rights exist without written authorization.

#### F. Path Distinction Analysis
A critical governance rule for PostHog research:
- **`github.com/PostHog/posthog.com/tree/master/contents/`**: MIT-licensed documentation, manuals, and tutorials. Factual content within this directory may be referenced and analyzed under MIT terms.
- **All other `posthog.com` web paths (`/`, `/pricing`, `/features`, `/blog`, etc.)**: Unlicensed proprietary marketing content. Must not be crawled, duplicated, or republished. Raw facts must be extracted manually under Dimension 1 (Allowed) and stored as structured attributes under Dimension 5 (Allowed).

#### G. Pricing Observations
- **Free Tier:** 1,000,000 product analytics events/month; 5,000 session replays/month; 1,000,000 feature flag requests/month; 250 survey responses/month.
- **Usage-Based Paid Tiers:** Pay-as-you-go volume metering.
  - Analytics: Free up to 1M events; then $0.00045 per event, scaling down to $0.00003 per event at high volume.
  - Session Replays: Free up to 5,000 replays; then $0.005 per replay, scaling down to $0.0005 per replay.
- **Source URL:** `https://posthog.com/pricing` (Accessed: 21 November 2026).

#### H. India-Market Facts & Unresolved Unknowns
- **Adoption Context:** High penetration in Indian SaaS startups across Bengaluru, Gurugram, and Mumbai as an all-in-one product telemetry alternative to Mixpanel and Amplitude.
- **Billing Entity & Currency:** Contracts with PostHog, Inc. (Delaware, USA). Billed strictly in USD via Stripe.
- **INR Billing Support:** `not_supported`. No local currency billing available.
- **GST Invoicing:** `not_supported`. PostHog does not issue Indian GST tax invoices; cross-border transactions require reverse charge mechanism (RCM) compliance by Indian buyers.
- **Data Residency:** Hosted in US (AWS US-East) or EU (AWS Frankfurt). No local Indian datacenter option.

#### I. Exact Sources Supporting Factual Claims
1. Software License: `https://github.com/PostHog/posthog/blob/master/LICENSE` (Accessed: 21 November 2026).
2. Content Repository License: `https://github.com/PostHog/posthog.com` (`/contents/` path, Accessed: 21 November 2026).
3. Cloud Terms of Service: `https://posthog.com/terms` (Accessed: 21 November 2026).
4. Pricing Structure: `https://posthog.com/pricing` (Accessed: 21 November 2026).
5. API Documentation: `https://posthog.com/docs/api` (Accessed: 21 November 2026).

#### J. Field-Level Publication Recommendation: PostHog

| Field | Source Type | Evidence Basis | Publication Recommendation | Rationale & Governance Condition |
|---|---|---|---|---|
| `product_name` | Public Fact | Official Project | `publishable_factual` | Factual product name; nominative use. |
| `category` | Analytical | Architectural Taxonomy | `publishable_factual` | Canonical Category: Product Analytics & Session Recording. |
| `description` | Original Synthesis | Research Synthesis | `publishable_factual` | Original editorial synthesis; zero marketing copy. |
| `capabilities` | Repository | `/contents/` (MIT License) | `publishable_factual` | Grounded in open documentation repository. |
| `deployment_options` | Cloud / Docs | `posthog.com/docs` | `publishable_factual` | PostHog Cloud (US/EU) and open-source hobby. |
| `software_licence` | Source Code | `github.com/PostHog/posthog` | `publishable_factual` | Open-Core (MIT + Enterprise License). |
| `pricing_plans` | Factual Pricing | `posthog.com/pricing` | `publishable_factual` | Raw numerical volume tiers only; no tabular copy. |
| `integrations` | Technical Docs | `posthog.com/docs/api` | `publishable_factual` | Verified API endpoints and destinations. |
| `india_suitability` | Factual Audit | Billing / Terms Audit | `publishable_factual` | INR: not supported, GST: not available, Data: US/EU. |
| `trademark_logo` | Brand Asset | `posthog.com` | `restricted` | Wordmark/logo proprietary; no commercial display. |
| `website_marketing_copy`| Website Text | `posthog.com` | `internal_only` | Dimension 3 Restricted; keep strictly internal. |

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
- **Original Analytical Description:** Activepieces is an open-source workflow automation platform providing a visual drag-and-drop flow builder, community-contributed integration pieces, and self-hosted execution for business process orchestration.

#### B. Core Capabilities & Primary Use Cases
- **Visual Automation Builder:** No-code flowchart interface for assembling multi-step integration sequences with branch logic and loops.
- **Modular Integration Pieces:** 100+ open-source pieces (connectors) covering CRM, communication, databases, and developer utilities.
- **Custom Code Execution:** In-line TypeScript and Node.js execution steps for custom data transformations and webhook payloads.
- **Webhook Ingestion:** Real-time incoming webhook triggers with instantaneous payload validation and routing.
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
   - *Scope:* The core automation engine, standard connectors/pieces, and self-hosted Community Edition are licensed under the permissive MIT License. Enterprise-grade components located under `packages/ee/` and `packages/server/api/src/app/ee/` are governed by a proprietary commercial license requiring a paid subscription for production use.
2. **Documentation Content Licence:** **Conditional Status (Investigation of Repository Licence Scope)**.
   - *Scope:* While the primary source code repository contains a root `LICENSE` file granting MIT permissions, documentation files located under the repository do not carry an explicit separate Creative Commons or open documentation license. Because documentation prose is distinct from software source code, documentation reuse must be marked **conditional** pending affirmative confirmation of documentation license carve-outs.
3. **Website & Marketing Content Rights:** **Proprietary Terms of Service** (`activepieces.com/terms`).
   - *Scope:* The marketing website (`activepieces.com`), product illustrations, and web design are proprietary assets governed by Activepieces Terms of Service. They are **not** MIT-licensed. Commercial scraping or republication is prohibited.
4. **Pricing & Commercial Information Reuse:** **Unlicensed Website Content / Factual Reuse Only**.
   - *Scope:* Pricing tables on `activepieces.com/pricing` are not covered by the MIT software license. Raw credit tiers ($0 for 1,000 tasks/credits, $20/month for 10,000 credits, $200/month for 50,000 credits) represent factual commercial data and can be published analytically, but marketing copy and visual tables must not be copied.
5. **Trademark, Logo & Brand Asset Permissions:** **Proprietary Trademarks**.
   - *Scope:* "Activepieces" and the Activepieces puzzle-piece brandmark are proprietary marks. No commercial display permitted without affirmative license.

#### F. Documentation Scope Investigation
- Activepieces maintains documentation within its primary GitHub repository and on `activepieces.com/docs`.
- *Finding:* The repository root `LICENSE` applies to the software codebase. Unlike repositories that explicitly include a `docs/LICENSE` specifying Creative Commons or Apache terms, the documentation prose in Activepieces inherits ambiguity regarding whether it is intended to be licensed as MIT code or copyrighted literary prose.
- *Governance Verdict:* Mark all documentation prose reuse as **`conditional`**. For catalogue publication, rely solely on raw functional facts (piece names, supported triggers, API methods) expressed in original platform language rather than excerpting documentation guides.

#### G. Pricing Observations
- **Community Edition:** $0 (Free, self-hosted MIT License).
- **Cloud Free Tier:** $0/month; includes 1,000 credits (tasks) per month.
- **Cloud Plus Tier:** $20/month; includes 10,000 credits per month (extra credits at $0.007/task).
- **Cloud Team Tier:** $200/month; includes 50,000 credits per month, unlimited projects, 25 users.
- **Source URL:** `https://www.activepieces.com/pricing` (Accessed: 21 November 2026).

#### H. India-Market Facts & Unresolved Unknowns
- **Adoption Context:** Rapidly growing interest among Indian software engineers and growth agencies seeking a self-hostable alternative to Zapier to avoid per-task dollar billing.
- **Billing Entity & Currency:** Contracts with Activepieces (Activepieces, Inc.). Cloud billing is conducted in USD via Stripe.
- **INR Billing Support:** `unknown` (Unconfirmed; standard checkout defaults to USD).
- **GST Invoicing:** `unknown` (Unconfirmed; no dedicated Indian tax entity identified).
- **Data Residency:** Cloud hosted in US datacenters; self-hosted community edition allows full data residency control within Indian cloud infrastructure.

#### I. Exact Sources Supporting Factual Claims
1. Repository Root License: `https://github.com/activepieces/activepieces/blob/main/LICENSE` (Accessed: 21 November 2026).
2. Enterprise License Notice: `https://github.com/activepieces/activepieces/blob/main/packages/ee/` (Accessed: 21 November 2026).
3. Cloud Terms of Service: `https://www.activepieces.com/terms` (Accessed: 21 November 2026).
4. Cloud Pricing Page: `https://www.activepieces.com/pricing` (Accessed: 21 November 2026).
5. Technical Documentation: `https://www.activepieces.com/docs` (Accessed: 21 November 2026).

#### J. Field-Level Publication Recommendation: Activepieces

| Field | Source Type | Evidence Basis | Publication Recommendation | Rationale & Governance Condition |
|---|---|---|---|---|
| `product_name` | Public Fact | Primary Open Source Project | `publishable_factual` | Factual product identifier; nominative use. |
| `category` | Analytical | Architectural Taxonomy | `publishable_factual` | Canonical Category: Workflow Automation. |
| `description` | Original Synthesis | Research Synthesis | `publishable_factual` | Original editorial synthesis; zero marketing copy. |
| `capabilities` | Repository | Piece Definitions | `publishable_factual` | Derived from technical capabilities and piece manifests. |
| `deployment_options` | Technical Docs | `activepieces.com/docs` | `publishable_factual` | Self-hosted Docker/K8s and Activepieces Cloud. |
| `software_licence` | Source Code | `github.com/activepieces` | `publishable_factual` | Open-Core (MIT + Enterprise License). |
| `pricing_plans` | Factual Pricing | `activepieces.com/pricing` | `publishable_factual` | Raw numerical credit amounts and prices only. |
| `integrations` | Technical Docs | Piece Directory | `publishable_factual` | Verified piece names and connector actions. |
| `india_suitability` | Analytical | Commercial Audit | `publishable_factual` | INR: unknown, GST: unknown, Data: US or self-hosted. |
| `trademark_logo` | Brand Asset | `activepieces.com` | `restricted` | Logo proprietary; no commercial display. |
| `documentation_prose` | Documentation | Repository `docs/` | `conditional` | Mark conditional pending explicit license scope. |
| `website_marketing_copy`| Website Text | `activepieces.com` | `internal_only` | Unlicensed website marketing copy; keep internal. |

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
- **Contact & Lead Management:** Comprehensive tracking of leads, contacts, accounts, and relationship networks.
- **Opportunity Pipeline Tracking:** Multi-stage sales deal tracking with conversion probabilities, deal closing dates, and currency handling.
- **Email & Calendar Integration:** Two-way IMAP/SMTP email syncing, email archiving against CRM records, and calendar scheduling.
- **Customer Portal:** Dedicated self-service web portal for external customers to view cases, submit tickets, and review documents.
- **Custom Entity & Layout Configurator:** Built-in web administration tools for creating custom fields, new entities, and dynamic layout rules without editing PHP code.

#### C. Deployment & Hosting Options
- **Self-Hosted Community Edition:** Requires Linux OS, PHP (8.1–8.3), MySQL (8.0+) or MariaDB (10.5+), and web server (Nginx/Apache). Deployable natively or via Docker.
- **EspoCRM Cloud:** Fully managed multi-tenant cloud hosting managed by EspoCRM, Inc. with automated daily backups, SSL certificates, and pre-bundled extension packs.

#### D. API, Webhook, and Integration Capabilities
- **REST API:** Complete RESTful API supporting CRUD operations across all standard and custom entities with API Key and HMAC signature authentication.
- **Webhooks:** Configurable webhook triggers executing on entity creation, update, and deletion.
- **Integrations:** Integrates natively or via extensions with Google Calendar/Contacts, Microsoft Outlook, VoIP telephone servers (Asterisk, Twilio), and Mailchimp.

#### E. The Five Rights Dimensions
1. **Software Licence:** **GNU Affero General Public License v3.0 (AGPLv3)** (`github.com/espocrm/espocrm/blob/master/LICENSE.txt`).
   - *Scope:* Strong network copyleft. Free to self-host, modify, and inspect. If modified and operated as a network service, the modified source code must be made available to network users. A separate Commercial License is sold by EspoCRM, Inc. for developers embedding EspoCRM into proprietary closed-source applications.
2. **Documentation Content Licence:** **Proprietary Copyright (All Rights Reserved)** (`docs.espocrm.com`).
   - *Scope:* EspoCRM documentation is copyrighted by EspoCRM, Inc. No open-source or Creative Commons documentation license is declared. Documentation text cannot be republished or syndicated.
3. **Website & Marketing Content Rights:** **Strict Website Terms of Service** (`espocrm.com/terms-of-use`).
   - *Scope:* EspoCRM Terms of Service explicitly state that all original content, concepts, structure, logic, layout, and functionality are the exclusive property of EspoCRM, Inc. Users and third parties are strictly prohibited from reproducing, distributing, publishing, or commercializing website material without prior written consent.
4. **Pricing & Commercial Information Reuse:** **Factual Open Source / Commercial Facts Only**.
   - *Scope:* The self-hosted AGPLv3 software is $0. Cloud hosting tiers ($15/user/month Basic, $25/user/month Enterprise, $69/user/month Ultimate) and extension pack prices (e.g., Advanced Pack at $395) are objective commercial facts and can be published as structured attributes. Website marketing copy and product positioning text must remain internal-only.
5. **Trademark, Logo & Brand Asset Permissions:** **Protected Trademarks**.
   - *Scope:* "EspoCRM" is a registered trademark of EspoCRM, Inc. AGPLv3 explicitly does not grant trademark rights. Displaying the EspoCRM logo on a commercial intelligence platform without express permission is prohibited.

#### F. Website Terms Governance
- *Strict Boundary:* Website terms explicitly prohibit reproduction or commercial exploitation of site content.
- *Operational Rule:* All website-derived marketing narratives, feature descriptions, and screenshots must be kept strictly **`internal_only`** pending explicit written permission or legal review. Only verified technical attributes and raw pricing numerals may be cleared for publication.

#### G. Pricing Observations
- **Community Edition:** $0 (Free, self-hosted under AGPLv3).
- **Cloud Basic Tier:** $15.00 per user / month (Minimum 3 users; includes 3 GB storage per user, 100k records).
- **Cloud Enterprise Tier:** $25.00 per user / month (Minimum 5 users; includes 10 GB storage per user, 10M records).
- **Cloud Ultimate Tier:** $69.00 per user / month (Minimum 10 users; includes 400 GB storage, unlimited records).
- **Source URLs:** `https://www.espocrm.com/cloud-pricing/` and `https://www.espocrm.com/pricing/` (Accessed: 21 November 2026).

#### H. India-Market Facts & Unresolved Unknowns
- **Adoption Context:** Frequently adopted by Indian IT service providers, bespoke software agencies, and consulting firms as an extensible CRM platform for custom client implementations.
- **Billing Entity & Currency:** Contracts with EspoCRM, Inc. Cloud services and extension packs billed in USD or EUR via fastspring or Stripe.
- **INR Billing Support:** `not_supported`. No native INR payment processing.
- **GST Invoicing:** `not_available`. No direct Indian GST input tax credit available.
- **Data Residency:** Cloud hosted in European/US datacenters. Self-hosting enables local Indian cloud deployment.

#### I. Exact Sources Supporting Factual Claims
1. Software License: `https://github.com/espocrm/espocrm/blob/master/LICENSE.txt` (Accessed: 21 November 2026).
2. Website Terms of Use: `https://www.espocrm.com/terms-of-use/` (Accessed: 21 November 2026).
3. Cloud Pricing Page: `https://www.espocrm.com/cloud-pricing/` (Accessed: 21 November 2026).
4. Extensions Pricing: `https://www.espocrm.com/pricing/` (Accessed: 21 November 2026).
5. Developer API Documentation: `https://docs.espocrm.com/development/api/` (Accessed: 21 November 2026).

#### J. Field-Level Publication Recommendation: EspoCRM

| Field | Source Type | Evidence Basis | Publication Recommendation | Rationale & Governance Condition |
|---|---|---|---|---|
| `product_name` | Public Fact | Primary Open Source Project | `publishable_factual` | Factual entity name; nominative use. |
| `category` | Analytical | Architectural Taxonomy | `publishable_factual` | Canonical Category: CRM and Revenue Operations. |
| `description` | Original Synthesis | Research Synthesis | `publishable_factual` | Original editorial synthesis; zero website copy. |
| `capabilities` | Technical Docs | API & User Guides | `publishable_factual` | Derived from technical capabilities; original prose. |
| `deployment_options` | Technical Docs | `espocrm.com/cloud-pricing`| `publishable_factual` | Self-hosted AGPLv3 and EspoCRM Cloud. |
| `software_licence` | Source Code | `github.com/espocrm` | `publishable_factual` | AGPLv3 factual statement. |
| `pricing_plans` | Factual Pricing | `espocrm.com/cloud-pricing`| `publishable_factual` | Raw numerical user prices ($15, $25, $69) only. |
| `integrations` | Technical Docs | `docs.espocrm.com` | `publishable_factual` | Verified integration and webhook endpoints. |
| `india_suitability` | Factual Audit | Billing Audit | `publishable_factual` | INR: not supported, GST: not available, Data: EU/US. |
| `trademark_logo` | Brand Asset | `espocrm.com` | `restricted` | Wordmark/logo proprietary; no commercial display. |
| `website_marketing_copy`| Website Text | `espocrm.com` | `internal_only` | Website terms prohibit reproduction; keep internal. |
| `documentation_prose` | Documentation | `docs.espocrm.com` | `internal_only` | Proprietary copyright; do not syndicate or republish. |

---

### 2.5 Product 5: Umami

```
┌────────────────────────────────────────────────────────────────────────┐
│ PRODUCT: Umami                                                         │
│ CANONICAL CATEGORY: Marketing Analytics (Web Analytics)                │
│ PRIMARY HOSTNAMES: umami.is, github.com/umami-software/umami           │
└────────────────────────────────────────────────────────────────────────┘
```

#### A. Category & Original Description
- **Canonical Category:** Marketing Analytics (Web Analytics).
- **Original Analytical Description:** Umami is an open-source, privacy-preserving web analytics platform providing cookie-free tracking, real-time website traffic metrics, custom event tracking, and compliance with global privacy regulations without requiring visitor cookie consent banners.

#### B. Core Capabilities & Primary Use Cases
- **Privacy-First Web Analytics:** Collects web traffic metrics without tracking personal data, collecting cookies, or creating cross-device user profiles.
- **Traffic Overview & Dashboards:** Metrics for pageviews, unique visitors, bounce rates, visit duration, referrers, and top pages.
- **Geographic & Client Segmentation:** Non-invasive identification of visitor countries, operating systems, browsers, and device types.
- **Custom Event Tracking:** Tracking of custom button clicks, form submissions, and conversion funnel milestones via JavaScript data attributes.
- **UTM Campaign Tracking:** Automatic capture and breakdown of UTM source, medium, campaign, term, and content parameters.

#### C. Deployment & Hosting Options
- **Self-Hosted Community Edition:** Requires Node.js (18+), database (PostgreSQL or MySQL), deployable on Linux servers, Docker containers, or serverless platforms (Vercel, Netlify, Railway, Fly.io).
- **Umami Cloud:** Managed cloud analytics platform hosted by Umami Software, Inc. with automated scaling, maintenance, and enterprise retention options.

#### D. API, Webhook, and Integration Capabilities
- **Tracking Client API:** Lightweight tracking script (`script.js` / `umami.js`) supporting declarative tracking attributes (`data-umami-event`) and JavaScript API (`umami.track()`).
- **REST API:** Complete RESTful management and analytics API for authenticating, adding websites, creating share tokens, and querying metrics programmatically.
- **MCP & Streaming Integrations:** Model Context Protocol (MCP) server integration and streaming metrics API available on advanced cloud tiers.

#### E. The Five Rights Dimensions
1. **Software Licence:** **MIT License** (`github.com/umami-software/umami/blob/master/LICENSE`).
   - *Scope:* Permissive open-source license. Complete freedom to self-host, modify, fork, and operate for commercial or private purposes.
2. **Documentation Content Licence:** **Proprietary Website Content** (`umami.is/docs`).
   - *Scope:* Documentation is hosted under the primary `umami.is` domain and is governed by website Terms of Service. No independent Creative Commons documentation license is established.
3. **Website & Marketing Content Rights:** **Proprietary Terms of Service** (`umami.is/terms`).
   - *Scope:* `umami.is/terms` governs the commercial website and cloud service. Expressly prohibits copying, duplicating, reproducing, selling, or commercially exploiting any portion of the website content without express written authorization.
4. **Pricing & Commercial Information Reuse:** **Factual Open Source / Cloud Facts Only**.
   - *Scope:* The self-hosted software is $0. Umami Cloud pricing tiers ($0 Hobby, $20/month Pro, $200/month Business) and event quotas (100k, 1M, 10M events) are factual data points. They can be published as standardized numerical attributes, but website copy and pricing page graphics must not be reproduced.
5. **Trademark, Logo & Brand Asset Permissions:** **Proprietary Trademarks**.
   - *Scope:* "Umami", the Umami logo, and associated brand artwork are the exclusive intellectual property of Umami Software, Inc. Open-source MIT software licensing does not confer trademark rights. Commercial logo display is prohibited without authorization.

#### F. Commercial Republication Boundaries
- *Legal Rule:* The MIT software license applies strictly to the source code repository. It does not grant permission to syndicate documentation pages or republish marketing materials from `umami.is`.
- *Operational Rule:* Keep all website and documentation prose strictly **`internal_only`** unless an explicit separate content license or written permission is granted by Umami Software, Inc. Publish only synthesized factual attributes.

#### G. Pricing Observations
- **Community Edition:** $0 (Free, self-hosted under MIT License).
- **Cloud Hobby Tier:** $0/month (Includes 1 website, 100,000 events/month, 6-month retention).
- **Cloud Pro Tier:** $20/month (Includes up to 20 websites, 1,000,000 events/month, 2-year retention; extra events at $0.00003/event).
- **Cloud Business Tier:** $200/month (Includes unlimited websites, 10,000,000 events/month, 5-year retention, session replays; extra events at $0.00002/event).
- **Source URL:** `https://umami.is/pricing` (Accessed: 21 November 2026).

#### H. India-Market Facts & Unresolved Unknowns
- **Adoption Context:** Widely used by Indian indie hackers, SaaS products, and privacy-conscious web agencies seeking an alternative to Google Analytics 4 that does not require cookie consent banners under international privacy laws.
- **Billing Entity & Currency:** Contracts with Umami Software, Inc. (Delaware, USA). Cloud subscriptions are billed in USD via Stripe.
- **INR Billing Support:** `unknown` (Unconfirmed; standard checkout in USD).
- **GST Invoicing:** `not_supported`. No Indian GST tax invoices issued.
- **Data Residency:** Cloud hosted in US/EU cloud regions; self-hosting allows full data residency within Indian datacenters.

#### I. Exact Sources Supporting Factual Claims
1. Software License: `https://github.com/umami-software/umami/blob/master/LICENSE` (Accessed: 21 November 2026).
2. Cloud Terms of Service: `https://umami.is/terms` (Accessed: 21 November 2026).
3. Cloud Pricing Page: `https://umami.is/pricing` (Accessed: 21 November 2026).
4. Developer API Documentation: `https://umami.is/docs` (Accessed: 21 November 2026).
5. Community Repository: `https://github.com/umami-software/umami` (Accessed: 21 November 2026).

#### J. Field-Level Publication Recommendation: Umami

| Field | Source Type | Evidence Basis | Publication Recommendation | Rationale & Governance Condition |
|---|---|---|---|---|
| `product_name` | Public Fact | Primary Open Source Project | `publishable_factual` | Factual product name; nominative use. |
| `category` | Analytical | Architectural Taxonomy | `publishable_factual` | Canonical Category: Marketing Analytics (Web Analytics). |
| `description` | Original Synthesis | Research Synthesis | `publishable_factual` | Original editorial synthesis; zero marketing copy. |
| `capabilities` | Repository / Docs | Tracking & API Specs | `publishable_factual` | Derived from technical capabilities; original prose. |
| `deployment_options` | Technical Docs | `umami.is/docs` | `publishable_factual` | Self-hosted Node/Postgres and Umami Cloud. |
| `software_licence` | Source Code | `github.com/umami-software` | `publishable_factual` | MIT License factual statement. |
| `pricing_plans` | Factual Pricing | `umami.is/pricing` | `publishable_factual` | Raw numerical tiers ($0, $20, $200) and event limits. |
| `integrations` | Technical Docs | `umami.is/docs` | `publishable_factual` | Verified tracking script, REST API, and MCP endpoints. |
| `india_suitability` | Factual Audit | Billing Audit | `publishable_factual` | INR: unknown, GST: not supported, Data: US/EU or local. |
| `trademark_logo` | Brand Asset | `umami.is` | `restricted` | Wordmark/logo proprietary; no commercial display. |
| `website_marketing_copy`| Website Text | `umami.is` | `internal_only` | Terms prohibit commercial reproduction; keep internal. |
| `documentation_prose` | Documentation | `umami.is/docs` | `internal_only` | Proprietary copyright; do not syndicate or copy. |

---

## 3. Cross-Product Rights Comparison Matrix

The table below contrasts the legal rights and publication constraints across all five evaluated products:

| Evaluation Dimension | Mautic | PostHog | Activepieces | EspoCRM | Umami |
|---|---|---|---|---|---|
| **Canonical Category** | Marketing Automation | Product Analytics | Workflow Automation | CRM & Revenue Ops | Marketing Analytics |
| **Software Licence** | GPLv3 (Copyleft) | Open-Core (MIT + Enterprise) | Open-Core (MIT + Enterprise) | AGPLv3 (Network Copyleft) | MIT License (Permissive) |
| **Documentation Content Licence** | Apache 2.0 (Open) | MIT (Limited to `/contents/` path) | Conditional (Root MIT vs docs scope) | Proprietary (All Rights Reserved) | Proprietary (Website Terms) |
| **Website Terms Status** | CC BY-SA 4.0 (Attribution / ShareAlike) | Restricted (Proprietary / PolyForm) | Restricted (Terms of Service) | Restricted (Terms of Use) | Restricted (Terms of Service) |
| **Commercial Pricing Reuse** | Factual reuse ($0 core + infra) | Factual reuse ($0 + usage tiers) | Factual reuse ($0 + task tiers) | Factual reuse ($0 + user tiers) | Factual reuse ($0 + event tiers) |
| **Trademark & Logo Rights** | Restricted (Trademark Policy) | Restricted (Proprietary Mark) | Restricted (Proprietary Mark) | Restricted (Proprietary Mark) | Restricted (Proprietary Mark) |
| **Documentation Syndication** | Permitted with Apache 2.0 Notice | Permitted strictly from `/contents/` | Conditional pending verification | Prohibited (Keep Internal) | Prohibited (Keep Internal) |
| **ShareAlike Contamination Risk** | Yes (if website text is copied) | No (avoid website copy) | No (avoid website copy) | No (avoid website copy) | No (avoid website copy) |
| **Overall Publication Eligibility** | `publishable_factual` (Original prose) | `publishable_factual` (Original prose) | `publishable_factual` (Original prose) | `publishable_factual` (Original prose) | `publishable_factual` (Original prose) |

---

## 4. Key Takeaways & Recommendations for Phase 3D/Governance

### 4.1 Core Takeaways

1. **Software Licenses Do Not Extend to Web Assets:**
   In all five products, the open-source software license (GPLv3, AGPLv3, MIT) grants developers the right to run and modify the software, but gives zero permission to crawl, copy, or syndicate marketing copy, product positioning text, or visual assets from vendor websites.
2. **Pricing Information is Legally Publishable as Raw Facts Only:**
   Under established copyright principles, factual plan attributes (plan names, numerical prices, billing intervals, quotas, and feature availability flags) are non-copyrightable facts. However, the creative expression—including marketing copy, value propositions, and proprietary comparison matrices—is copyright-protected. Platforms must express pricing data strictly in standardized, neutral data schemas.
3. **Beware of ShareAlike Contamination:**
   While Mautic's website is openly licensed under CC BY-SA 4.0, copying text from `mautic.org` imposes a legal requirement to release the resulting work under an identical ShareAlike license. To protect the platform's proprietary architecture and editorial freedom, the platform should **never** copy CC BY-SA text directly; it should author original factual summaries.
4. **Trademark Protection is Universal:**
   None of the open-source licenses grant trademark rights. Displaying vendor logos in public directory pages without an affirmative trademark agreement or clear nominative fair use compliance poses legal exposure. Public profile interfaces (Phase 3D) should rely on text-based headers and standard typography rather than unapproved brand assets.

### 4.2 Mandatory Operational Protocol for Future Catalogue Clearances

Before any clearance is approved in `src/config/catalogue_governance.json`:
1. Verify that the clearance references an exact field in the normalized schema (`listed_price`, `currency`, `billing_interval`, `billing_basis`, `api_available`).
2. Confirm that the claim contains solely objective technical or financial data, not subjective vendor marketing language.
3. Verify that the primary source URL cites a permitted official destination under the Source Register.
4. Ensure that no internal research fields (`evidence_excerpt`, `notes`, `candidate_id`) are cleared or exposed.
5. Maintain the fail-closed zero-clearance production baseline until formal steering committee and editorial sign-off is completed.
