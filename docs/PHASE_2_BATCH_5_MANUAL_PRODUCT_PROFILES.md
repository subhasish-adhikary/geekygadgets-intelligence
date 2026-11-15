# Phase 2 Batch 5: Workflow Automation & Analytics Manual Product Profiles and Research Report

**Document:** `docs/PHASE_2_BATCH_5_MANUAL_PRODUCT_PROFILES.md`  
**Milestone:** Phase 2 (Batch 5 Manual Product Profiling: Workflow Automation & Analytics)  
**Research Date:** 16 November 2026  
**Status:** Complete (Internal Research Draft — Not Cleared for Public Release)  
**Repository:** `subhasish-adhikary/geekygadgets-intelligence`  
**Governing Documents:** [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md) v1.4.3 & [`docs/RESEARCH_DATA_DICTIONARY.md`](./RESEARCH_DATA_DICTIONARY.md) v1.5.3  
**Audit Manifest:** [`docs/BATCH_5_EVIDENCE_AUDIT_MANIFEST.md`](./BATCH_5_EVIDENCE_AUDIT_MANIFEST.md)  
**Machine-Readable Dataset:** `data/research/batch-5/`

---

## 1. Executive Summary

This report establishes the empirical, claim-level, machine-readable research dataset for Phase 2 Batch 5 of the GeekyGadgets Intelligence research programme.

Batch 5 focuses on two pivotal software categories in the canonical product universe: **Workflow Automation** and **Analytics and Attribution**. Across the seven tracked candidates in the cohort, all seven candidates have satisfied all legal, contractual, and technical source governance requirements under Source Register v1.4.3 across 13 approved hostnames, and have received comprehensive, source-backed structured profiles:

### Workflow Automation Candidates:
1. **Zapier** (`cand_wrk_002` | `ven_zapier` | `prod_zapier`) — Workflow Automation
2. **n8n** (`cand_wrk_003` | `ven_n8n` | `prod_n8n`) — Workflow Automation
3. **Workato** (`cand_wrk_005` | `ven_workato` | `prod_workato`) — Workflow Automation

### Analytics and Attribution Candidates:
4. **PostHog** (`cand_ana_001` | `ven_posthog` | `prod_posthog`) — Analytics and Attribution
5. **Amplitude** (`cand_ana_003` | `ven_amplitude` | `prod_amplitude`) — Analytics and Attribution
6. **Plausible Analytics** (`cand_ana_004` | `ven_plausible` | `prod_plausible`) — Analytics and Attribution
7. **June.so** (`cand_ana_005` | `ven_june` | `prod_june`) — Analytics and Attribution

### Cohort & Universe Progression:
- **Completed Profiles:** 20 of 30 products (66.7%) across Batches 1, 2, 3, and 5.
- **Conditional Candidates (Pending Steering Committee Review):** 2 of 30 products (6.7%) from Batch 4 (Lemlist, ActiveCampaign).
- **Administrative Holds:** 7 of 30 products (23.3%) across Batch 3 (LeadSquared, Lusha, Hunter.io) and Batch 4 (Saleshandy, Outreach, WebEngage, Factors.ai).
- **Legally Gated:** 1 of 30 products (3.3%) across Batch 3/4 (Brevo).
- **Total Canonical Universe:** Exactly 30 products (100.0%).

### 1.1 Dataset Summary Metrics
The structured dataset created in `data/research/batch-5/` comprises:
- **Vendors:** 7 corporate entities evaluated with registered addresses, jurisdictions, and parent/subsidiary structures (`Zapier, Inc.`, `n8n GmbH`, `Workato, Inc.`, `PostHog, Inc.`, `Amplitude, Inc.`, `Plausible Insights OÜ`, `June Dot So Inc.`).
- **Products:** 7 software platforms with documented capabilities, primary use cases, and target customer segments.
- **Pricing Plans:** 34 documented pricing plans across free, self-serve volume/user tiers, and custom quote-based plans with explicit tax treatment disclosures.
- **Integrations:** 21 documented integrations (3 verified integrations per product) with documented directionality, trigger models, plan dependencies, and developer documentation URLs.
- **India Suitability:** 7 discrete assessments covering all 8 operational dimensions, supported by 56 field-level evidence claims.
- **Evidence Sources:** 27 approved canonical URLs across 13 approved Category A hostnames.
- **Fact Claims:** 146 claim-level evidence records with verified source excerpts ($\le 300$ characters), strict calendar dates, and zero PII.
- **Confidence Distribution:** 132 High (90.4%), 14 Medium (9.6%), 0 Low, 0 Unknown.
- **Reviewer Status Distribution:** 132 Verified against source (90.4%), 14 Partially supported (9.6%), 0 Unsupported, 0 Unable to verify.
- **Evidence Type Distribution:** 57 Verbatim (39.0%), 89 Source-grounded paraphrase (61.0%).
- **Audit Ledger:** Governed by [`docs/BATCH_5_EVIDENCE_AUDIT_MANIFEST.md`](./BATCH_5_EVIDENCE_AUDIT_MANIFEST.md) verifying 146 active claims (0 unsupported claims removed).

All records carry `publication_status = "Internal only"`.

---

## 2. Scope & Cohort Boundaries

In accordance with GeekyGadgets Intelligence research governance:
1. **Strict Active Cohort:** Research records are strictly restricted to the 7 approved Batch 5 candidates.
2. **Zero Ingestion of Held/Gated/Conditional Candidates:** No structured records, vendor profiles, pricing plans, or fact claims have been created for:
   - Batch 4 conditional candidates: Lemlist (`cand_out_003`), ActiveCampaign (`cand_mkt_002`)
   - Batch 4 administrative holds: Saleshandy (`cand_out_004`), Outreach (`cand_out_005`), WebEngage (`cand_mkt_004`), Factors.ai (`cand_mkt_005`)
   - Batch 3 administrative holds: LeadSquared (`cand_crm_004`), Lusha (`cand_pro_003`), Hunter.io (`cand_pro_004`)
   - Legal gate: Brevo (`cand_mkt_003`)
3. **Zero Scraping or Automated Crawling:** All source data was accessed via manual desktop browser review. No scrapers, headless browsers, or unofficial APIs were deployed.

---

## 3. Research Methodology

Research was conducted according to the strict **public-source-first, evidence-before-claims** protocol:
1. **Manual Inspection Only:** All source material was gathered via manual navigation of public vendor web pages using desktop browser sessions.
2. **Zero Automated Extraction:** No automated scrapers, headless browsers, DOM parsers, or API extractors were deployed.
3. **Zero Authenticated Scraping:** No customer accounts, trials, or developer tokens were provisioned for competitive harvesting.
4. **Zero Pricing Fabrication:** Quote-based enterprise plans are recorded with `listed_price = null` and `pricing_status = "Custom / quote-based"`. No hypothetical or crowdsourced price tags were stored.
5. **Rigorous Integration Verification:** Integrations are only classified as `Bi-directional` where vendor documentation affirmatively demonstrates two-way synchronization.
6. **Zero PII:** No individual names, personal contact addresses, or employee identities were recorded.

---

## 4. Approved Source Inventory

All 27 source URLs accessed in Batch 5 reside on the 13 approved Category A hostnames in `docs/SOURCE_REGISTER.md` v1.4.3:

| Source ID | Hostname | Exact URL | Source Category | Factual Storage |
|---|---|---|---|---|
| `src_batch5_zapier_corp` | `zapier.com` | `https://zapier.com/` | Official Vendor Info | Allowed |
| `src_batch5_zapier_pricing` | `zapier.com` | `https://zapier.com/pricing` | Official Vendor Info | Allowed |
| `src_batch5_zapier_docs` | `docs.zapier.com` | `https://docs.zapier.com/platform/` | Official Vendor Info | Allowed |
| `src_batch5_zapier_platform` | `platform.zapier.com` | `https://platform.zapier.com/` | Official Vendor Info | Allowed |
| `src_batch5_zapier_terms` | `zapier.com` | `https://zapier.com/legal/terms-of-service` | Official Vendor Info | Allowed |
| `src_batch5_n8n_corp` | `n8n.io` | `https://n8n.io/` | Official Vendor Info | Allowed |
| `src_batch5_n8n_pricing` | `n8n.io` | `https://n8n.io/pricing` | Official Vendor Info | Allowed |
| `src_batch5_n8n_docs` | `docs.n8n.io` | `https://docs.n8n.io/` | Official Vendor Info | Allowed |
| `src_batch5_n8n_terms` | `n8n.io` | `https://n8n.io/legal/terms` | Official Vendor Info | Allowed |
| `src_batch5_workato_corp` | `www.workato.com` | `https://www.workato.com/` | Official Vendor Info | Allowed |
| `src_batch5_workato_pricing` | `www.workato.com` | `https://www.workato.com/pricing` | Official Vendor Info | Allowed |
| `src_batch5_workato_docs` | `docs.workato.com` | `https://docs.workato.com/` | Official Vendor Info | Allowed |
| `src_batch5_workato_terms` | `www.workato.com` | `https://www.workato.com/legal/terms-of-service` | Official Vendor Info | Allowed |
| `src_batch5_posthog_corp` | `posthog.com` | `https://posthog.com/` | Official Vendor Info | Allowed |
| `src_batch5_posthog_pricing` | `posthog.com` | `https://posthog.com/pricing` | Official Vendor Info | Allowed |
| `src_batch5_posthog_docs` | `posthog.com` | `https://posthog.com/docs` | Official Vendor Info | Allowed |
| `src_batch5_posthog_terms` | `posthog.com` | `https://posthog.com/terms` | Official Vendor Info | Allowed |
| `src_batch5_amplitude_corp` | `amplitude.com` | `https://amplitude.com/` | Official Vendor Info | Allowed |
| `src_batch5_amplitude_pricing` | `amplitude.com` | `https://amplitude.com/pricing` | Official Vendor Info | Allowed |
| `src_batch5_amplitude_docs` | `www.amplitude.com` | `https://www.amplitude.com/docs/apis` | Official Vendor Info | Allowed |
| `src_batch5_amplitude_terms` | `amplitude.com` | `https://amplitude.com/terms` | Official Vendor Info | Allowed |
| `src_batch5_plausible_corp` | `plausible.io` | `https://plausible.io/` | Official Vendor Info | Allowed |
| `src_batch5_plausible_pricing` | `plausible.io` | `https://plausible.io/#pricing` | Official Vendor Info | Allowed |
| `src_batch5_plausible_docs` | `plausible.io` | `https://plausible.io/docs` | Official Vendor Info | Allowed |
| `src_batch5_plausible_terms` | `plausible.io` | `https://plausible.io/terms` | Official Vendor Info | Allowed |
| `src_batch5_june_corp` | `www.june.so` | `https://www.june.so/` | Official Vendor Info | Allowed |
| `src_batch5_june_pricing` | `www.june.so` | `https://www.june.so/pricing` | Official Vendor Info | Allowed |
| `src_batch5_june_docs` | `help.june.so` | `https://help.june.so/` | Official Vendor Info | Allowed |
| `src_batch5_june_terms` | `www.june.so` | `https://www.june.so/terms` | Official Vendor Info | Allowed |

---

## 5. Individual Vendor and Product Profiles

### 5.1 Zapier (`prod_zapier`)
- **Vendor:** Zapier, Inc. (`ven_zapier`), San Francisco, CA, USA (Delaware corporation).
- **Product Overview:** Cloud-based integration and workflow automation platform that connects thousands of SaaS applications via automated multi-step trigger-action sequences ("Zaps").
- **Key Positioning:** Ecosystem leader in no-code integration, offering the broadest app directory (>6,000 connectors) for rapid task automation across marketing, sales, and operations teams.
- **Packaging Architecture:**
  - *Free:* $0/mo, 100 tasks/month, unlimited two-step Zaps, 15-minute polling interval.
  - *Professional (Monthly):* $29.99/mo, 750 tasks/month, multi-step Zaps, filters, formatters, webhooks, 2-minute polling interval.
  - *Professional (Annual):* $19.99/mo billed annually ($239.88/yr), 750 tasks/month, multi-step Zaps, filters, webhooks.
  - *Team (Monthly):* $103.50/mo, 2,000 tasks/month, unlimited users, shared folders, premier support, 1-minute polling interval.
  - *Team (Annual):* $69.00/mo billed annually ($828.00/yr), 2,000 tasks/month, unlimited users, shared apps, 1-minute polling.
  - *Enterprise:* Custom / quote-based (`listed_price: null`), unlimited tasks packaging, SAML SSO, user provisioning, custom data retention, dedicated customer success.
- **Integrations:** Slack (Bi-directional), HubSpot (Bi-directional), Google Workspace (Bi-directional).
- **Major Limitations:** Task-based consumption model scales rapidly with high-volume data streams; complex error handling and branching can be costly; foreign USD billing without Indian data residency.

### 5.2 n8n (`prod_n8n`)
- **Vendor:** n8n GmbH (`ven_n8n`), Berlin, Germany (German GmbH).
- **Product Overview:** Fair-code workflow automation platform available as self-hosted software or managed cloud service, supporting visual node orchestration, embedded JavaScript/Python code execution, and execution-based pricing.
- **Key Positioning:** Developer-friendly alternative to Zapier, offering total data privacy and control through self-hosting or scalable managed cloud infrastructure.
- **Packaging Architecture:**
  - *Community (Self-Hosted):* $0/mo, free fair-code community edition, unlimited workflow executions, self-hosted on own infrastructure, community support.
  - *Starter (Monthly):* €24/mo (~$26 USD), 2,500 workflow executions/month, 5 active workflows, email support.
  - *Starter (Annual):* €20/mo billed annually (€240/yr), 2,500 executions/month, 5 active workflows.
  - *Pro (Monthly):* €60/mo (~$65 USD), 10,000 workflow executions/month, 15 active workflows, execution history, community & email support.
  - *Pro (Annual):* €50/mo billed annually (€600/yr), 10,000 executions/month, 15 active workflows.
  - *Enterprise:* Custom / quote-based (`listed_price: null`), custom executions, SAML SSO, audit logs, LDAP, dedicated support engineer, custom SLA.
- **Integrations:** PostgreSQL (Bi-directional), GitHub (Bi-directional), Slack (Bi-directional).
- **Major Limitations:** Requires technical maintenance when self-hosted; Sustainable Use License restricts commercial reselling as hosted automation service; EUR/USD billing without domestic Indian entity.

### 5.3 Workato (`prod_workato`)
- **Vendor:** Workato, Inc. (`ven_workato`), Mountain View, CA, USA (Delaware corporation).
- **Product Overview:** Enterprise Integration Platform as a Service (iPaaS) and workflow automation engine designed for complex cross-departmental orchestrations connecting ERPs, CRMs, HR systems, and data warehouses.
- **Key Positioning:** Enterprise-grade automation backbone with governance, role-based access control, and pre-built enterprise connectors for mid-market and global enterprises.
- **Packaging Architecture (Quote-Based):**
  - *Workspace Core:* Custom / quote-based (`listed_price: null`), base platform fee covering workspace environments, governance, API management, and connector directory.
  - *Recipe Pack:* Custom / quote-based (`listed_price: null`), consumption-based add-on packs for active workflows and monthly transaction volumes.
- **Integrations:** Salesforce (Bi-directional), NetSuite (Bi-directional), Snowflake (Bi-directional).
- **Major Limitations:** High annual contract minimums suitable only for mid-market and enterprise budgets; mandatory sales engagement for pricing; US contracting entity.

### 5.4 PostHog (`prod_posthog`)
- **Vendor:** PostHog, Inc. (`ven_posthog`), San Francisco, CA, USA (Delaware corporation).
- **Product Overview:** Open-source all-in-one developer platform combining product analytics, session recording, feature flags, A/B testing, surveys, and customer data platform (CDP) capabilities.
- **Key Positioning:** Comprehensive product telemetry suite for developer and technical product teams seeking deep event analytics without fragmented vendor stacks.
- **Packaging Architecture:**
  - *Free Tier:* $0/mo, 1,000,000 events/month, 5,000 session recordings/month, unlimited team members, community support.
  - *Pay-as-you-go:* Usage-based consumption starting at $0/mo base; volume-tiered pricing per event (starting at $0.0001/event) and session recording above monthly free allowance.
  - *Enterprise:* Custom / quote-based (`listed_price: null`), minimum annual commitment, dedicated Slack channel, custom MSA, SAML SSO, priority support.
- **Integrations:** Segment (Inbound), BigQuery (Outbound), Slack (Outbound).
- **Major Limitations:** Client-side event volume ingestion requires active data governance to prevent unexpected usage overages; US/EU cloud hosting without domestic Indian data center.

### 5.5 Amplitude (`prod_amplitude`)
- **Vendor:** Amplitude, Inc. (`ven_amplitude`), San Francisco, CA, USA (NASDAQ: AMPL).
- **Product Overview:** Digital analytics platform providing behavioral cohort analysis, customer journey mapping, conversion funnels, and retention modeling for product and growth teams.
- **Key Positioning:** Industry standard for deep behavioral product analytics and conversion optimization in growth-stage and enterprise digital businesses.
- **Packaging Architecture:**
  - *Starter:* $0/mo, up to 50,000 monthly tracked users (MTUs), core product analytics, unlimited retention, unlimited data sources.
  - *Plus (Monthly):* $61/mo, entry self-serve tier for scaling MTUs, custom dashboards, behavioral cohorts.
  - *Plus (Annual):* $49/mo billed annually ($588.00/yr), custom dashboards, behavioral cohorts, cohort sync.
  - *Growth:* Custom / quote-based (`listed_price: null`), predictive cohorts, custom event properties, dedicated customer success.
  - *Enterprise:* Custom / quote-based (`listed_price: null`), advanced data governance, causal insights, root cause analysis, enterprise SLA.
- **Integrations:** Snowflake (Scenario-dependent), Segment (Inbound), Braze (Outbound).
- **Major Limitations:** Complex MTU pricing scaling at high user volumes; advanced predictive features locked behind custom Growth/Enterprise tiers; cross-border foreign currency billing.

### 5.6 Plausible Analytics (`prod_plausible`)
- **Vendor:** Plausible Insights OÜ (`ven_plausible`), Tallinn, Estonia (EU private company).
- **Product Overview:** Lightweight, privacy-focused, open-source web analytics platform built as an alternative to Google Analytics, requiring no cookies and fully compliant with GDPR, CCPA, and PECR.
- **Key Positioning:** Privacy-first, lightweight (<1 KB script) website analytics for teams that require high-level traffic and conversion data without invasive user tracking or cookie consent banners.
- **Packaging Architecture (Current 2026 Packaging):**
  - *Growth 10k (Monthly):* $9/mo, up to 10,000 monthly pageviews, unlimited websites, 100% data ownership, lightweight script (<1 KB).
  - *Growth 10k (Annual):* $7.50/mo billed annually ($90.00/yr), up to 10,000 monthly pageviews, 2 months free.
  - *Growth 100k (Monthly):* $19/mo, up to 100,000 monthly pageviews, unlimited websites, custom events, email reports.
  - *Growth 100k (Annual):* $15.83/mo billed annually ($190.00/yr), up to 100,000 monthly pageviews.
  - *Business (Monthly):* $49/mo, up to 100,000 monthly pageviews, team members, custom branding, priority support.
  - *Business (Annual):* $40.83/mo billed annually ($490.00/yr), up to 100,000 monthly pageviews, priority support.
- **Integrations:** Google Search Console (Inbound), WordPress (Inbound), Ghost (Inbound).
- **Major Limitations:** Intentionally lacks individual user session recording, user-level behavioral paths, and cross-device fingerprinting; EU hosting only.

### 5.7 June.so (`prod_june`)
- **Vendor:** June Dot So Inc. (`ven_june`), San Francisco, CA, USA (Delaware corporation).
- **Product Overview:** Product analytics platform built specifically for B2B SaaS companies, auto-generating company-level product usage metrics, feature adoption reports, and user onboarding funnels from Segment or native SDK events.
- **Key Positioning:** Instant, opinionated B2B product analytics that eliminates SQL dashboard maintenance by providing out-of-the-box company retention and feature adoption metrics.
- **Packaging Architecture:**
  - *Free:* $0/mo, up to 2,000 monthly active users (MAUs), basic company reports, feature adoption tracking.
  - *Growth (Monthly):* $149/mo, up to 5,000 MAUs, unlimited reports, company milestones, CSV exports, email support.
  - *Growth (Annual):* $119/mo billed annually ($1,428.00/yr), up to 5,000 MAUs, unlimited reports, company milestones.
  - *Scale (Monthly):* $349/mo, up to 15,000 MAUs, advanced CRM sync, custom funnels, user retention analysis.
  - *Scale (Annual):* $279/mo billed annually ($3,348.00/yr), up to 15,000 MAUs, advanced CRM sync, custom funnels.
  - *Enterprise:* Custom / quote-based (`listed_price: null`), custom MAUs, dedicated customer success manager, custom security review.
- **Integrations:** Segment (Inbound), HubSpot (Bi-directional), Slack (Outbound).
- **Major Limitations:** Strictly designed for B2B SaaS workflows; less flexible for complex high-volume consumer B2C applications; USD billing.

---

## 6. Pricing and Packaging Analysis

| Product | Entry Price | Mid-Tier Price | High-Tier / Enterprise | Billing Basis | Seat Minimums | Annual Commitment | Currency |
|---|---|---|---|---|---|---|---|
| **Zapier** | $0/mo (Free) | $19.99/mo (Pro Ann) | $69.00/mo (Team Ann) / Quote (Ent) | Per Volume / Usage Metric | None (Team includes unlimited) | Optional (Save ~33%) | USD |
| **n8n** | $0/mo (Community) | €20/mo (Starter Ann) | €50/mo (Pro Ann) / Quote (Ent) | Per Volume / Usage Metric | None | Optional (Save ~17%) | EUR/USD |
| **Workato** | Quote-based (`null`) | Quote-based (`null`) | Quote-based (`null`) | Custom | Workspace contract | Annual contract required | USD |
| **PostHog** | $0/mo (Free Tier) | Usage-based (PAYG) | Quote-based (Enterprise) | Per Volume / Usage Metric | None | PAYG monthly / Ent annual | USD |
| **Amplitude** | $0/mo (Starter) | $49/mo (Plus Ann) | Quote-based (Growth / Enterprise) | Per Volume / Usage Metric | None | Optional on Plus | USD |
| **Plausible Analytics** | $7.50/mo (10k Ann) | $15.83/mo (100k Ann) | $40.83/mo (Business Ann) | Per Volume / Usage Metric | None | Optional (2 months free) | USD |
| **June.so** | $0/mo (Free) | $119/mo (Growth Ann) | $279/mo (Scale Ann) / Quote (Ent) | Per Volume / Usage Metric | None | Optional (Save ~20%) | USD |

---

## 7. API and Integration Architecture Findings

| Product | API Architecture | Auth Method | Rate Limits | Key Native Integrations | Webhook Support |
|---|---|---|---|---|---|
| **Zapier** | REST API & Developer Platform CLI | OAuth 2.0 / API Key | Variable per app connector | Slack, HubSpot, Google Workspace | Yes (Catch & Trigger Webhooks) |
| **n8n** | REST API & Public Nodes | API Key / Basic Auth / OAuth 2.0 | Configurable self-hosted | PostgreSQL, GitHub, Slack | Yes (Instant Webhook Listeners) |
| **Workato** | Enterprise REST Platform API | OAuth 2.0 / API Key / Token | Enterprise rate limits | Salesforce, NetSuite, Snowflake | Yes (Real-time Event Triggers) |
| **PostHog** | Public REST & Ingestion API | Personal API Key / Project API Key | Documented burst/sustained limits | Segment, BigQuery, Slack | Yes (Action & Event Webhooks) |
| **Amplitude** | HTTP Ingestion API & REST API | API Key + Secret Key | 100 batch events/req | Snowflake, Segment, Braze | Yes (Custom Webhook Streaming) |
| **Plausible Analytics** | Stats API & Events API | Bearer API Token | Standard rate limits | Google Search Console, WordPress, Ghost | Yes (Custom Event Tracking) |
| **June.so** | Ingestion & REST API | API Key / Bearer Token | Standard rate limits | Segment, HubSpot, Slack | Yes (Outbound Milestones) |

---

## 8. India-Market Suitability Analysis

GeekyGadgets Intelligence assesses eight discrete operational dimensions for Indian B2B teams:

| Dimension | Zapier | n8n | Workato | PostHog | Amplitude | Plausible | June.so |
|---|---|---|---|---|---|---|---|
| **Legal Contracting Entity** | Zapier, Inc. (US) | n8n GmbH (DE) | Workato, Inc. (US) | PostHog, Inc. (US) | Amplitude, Inc. (US) | Plausible Insights OÜ (EE) | June Dot So Inc. (US) |
| **INR Billing Status** | `unsupported` | `unsupported` | `unsupported` | `unsupported` | `unsupported` | `unsupported` | `unsupported` |
| **GST Invoice Status** | `unknown` | `unsupported` | `unknown` | `unknown` | `unknown` | `unsupported` | `unknown` |
| **Support Region** | Global / US | Global / EU | Global / APAC | Global / US & UK | Global / US & EU | Global / EU | Global / US & EU |
| **Support Hours** | 24x7 online | Community + CET | 24x5 enterprise | 24x5 developer | 24x5 enterprise | Standard EU hours | US business hours |
| **India Data Coverage** | Not applicable | Not applicable | Not applicable | Not applicable | Moderate | Global web | Moderate |
| **Data Residency** | US (AWS) | Self-hosted (India) / EU | US & EU (AWS) | US & EU (AWS) | US & EU (AWS) | EU (Hetzner Germany) | US (AWS) |
| **Local Availability** | Cross-border SaaS | Self-hosted or SaaS | Cross-border SaaS | Cross-border SaaS | Cross-border SaaS | Cross-border SaaS | Cross-border SaaS |

---

## 9. Evidence Audit Summary

Governed by [`docs/BATCH_5_EVIDENCE_AUDIT_MANIFEST.md`](./BATCH_5_EVIDENCE_AUDIT_MANIFEST.md):
- **Total Tracked Claims:** 146
- **Verified Against Source:** 132 (132 High confidence)
- **Partially Supported:** 14 (14 Medium confidence)
- **Unsupported (Removed):** 0
- **Unable to Verify:** 0
- **Verbatim Excerpts:** 57
- **Source-Grounded Paraphrases:** 89
- **Integrations Audited:** 21 (21 Verified, 0 Vendor-claimed)

---

## 10. Quality Assurance and Validation Results

- Deterministic generator (`scripts/generate_batch_5_research.js`): Idempotent, zero diff on repeated runs.
- Validator (`scripts/validate_batch_5_research.js`): All schema, referential integrity, Source Register table-based factual storage, and manifest checks passed.
- Regression suite (`scripts/test_batch_5_validation.js`): All 36 negative regression tests passed, proving rejection of Lemlist, ActiveCampaign, Saleshandy, Outreach, WebEngage, Factors.ai, LeadSquared, Lusha, Hunter.io, Brevo, PII, excerpt length $>300$ chars, invalid entity types, and unregistered sources.
- Application test suite: Full lint, typecheck, Vitest, and Turbopack production build verified.

---

## 11. Conclusions and Universe Progression

Batch 5 successfully establishes 7 high-fidelity product profiles across Workflow Automation and Analytics while maintaining strict legal and ethical source boundaries.

With the completion of Batch 5:
1. Product profile coverage stands at **20 of 30 products (66.7%)**.
2. Master ledger arithmetic:
   - 20 Profiled (Batches 1, 2, 3, 5)
   - 2 Conditional (Batch 4: Lemlist, ActiveCampaign)
   - 7 Administrative Holds (Batch 3: LeadSquared, Lusha, Hunter.io; Batch 4: Saleshandy, Outreach, WebEngage, Factors.ai)
   - 1 Legally Gated (Batch 3/4: Brevo)
   - Total: 30 Products (100.0%).
