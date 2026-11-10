# Sample Research Dataset & Data-Acquisition Feasibility Assessment

**Document:** `docs/SAMPLE_RESEARCH_DATASET.md`  
**Phase:** Phase 1.1: Public-Source-First Research Foundation  
**Version:** 1.0.0  
**Date Established:** 11 November 2026  
**Status:** Approved Reference Research Artifact  
**Scope:** Contains 6 fully researched sample software profiles across the six approved categories, 5 public technology adoption signals, and the strategic evaluation of future data acquisition for GeekyGadgets Intelligence.

---

## 1. Executive Summary & Research Methodology

This document validates the research schema established in [`docs/RESEARCH_DATA_DICTIONARY.md`](file:///c:/Users/subh9/Downloads/geekygadgets/geekygadgets-intelligence/docs/RESEARCH_DATA_DICTIONARY.md) and tests the permissions evaluated in [`docs/SOURCE_REGISTER.md`](file:///c:/Users/subh9/Downloads/geekygadgets/geekygadgets-intelligence/docs/SOURCE_REGISTER.md).

### Methodology Followed
1. **Primary Source Grounding:** All product facts, pricing numbers, limits, and technical details are sourced directly from official vendor documentation, pricing tables, or developer guides.
2. **Strict Taxonomy Adherence:** Every product is mapped exclusively to one of the six approved categories.
3. **No Synthetic Data:** Unlisted prices remain `Custom / quote-based` or `Unavailable`. Currency numbers reflect original billing currencies (no converted estimates masquerading as vendor prices).
4. **Discrete Operational Fit:** India-market attributes reflect confirmed, vendor-claimed, or unavailable states; no composite fit scores are used.
5. **Zero-PII Compliance:** All public adoption signals record organisation-level signals without personal names, personal contact details, or applicant resumes.

---

## 2. Six Researched Sample Product Profiles

The six profiles below span all six approved categories:

```
┌─────────────────────────────────┬──────────────────────────────────┐
│ Category                        │ Selected Sample Product          │
├─────────────────────────────────┼──────────────────────────────────┤
│ 1. CRM & Revenue Operations     │ Zoho CRM (Zoho Corporation)      │
│ 2. Prospecting & Enrichment     │ Apollo.io (ZenProspect, Inc.)    │
│ 3. Sales Engagement & Outbound  │ Smartlead.ai (Smartlead Inc.)    │
│ 4. Marketing Automation & ABM   │ Customer.io (Peaberry Software)  │
│ 5. Workflow Automation          │ Make (Celonis SE / Make)         │
│ 6. Analytics & Attribution      │ PostHog (PostHog, Inc.)          │
└─────────────────────────────────┴──────────────────────────────────┘
```

---

### 2.1 Category 1: CRM and Revenue Operations — Zoho CRM

#### A. Vendor Record (`vendors`)
- `vendor_id`: `ven_zoho`
- `vendor_name`: Zoho Corporation Pvt. Ltd.
- `official_website`: `https://www.zoho.com`
- `headquarters_country`: India (Est. Chennai, Tamil Nadu; Global HQ Pleasanton, CA, USA)
- `company_type`: Bootstrapped / Privately Held
- `vendor_status`: Active
- `source_reference`: `evd_zoho_corp_identity`

#### B. Product Record (`products`)
- `product_id`: `prod_zoho_crm`
- `vendor_id`: `ven_zoho`
- `product_name`: Zoho CRM
- `slug`: `zoho-crm`
- `primary_category`: `CRM and Revenue Operations`
- `secondary_category`: `["lead-management", "pipeline-tracking", "sales-automation"]`
- `product_url`: `https://www.zoho.com/crm/`
- `product_description`: Cloud-based customer relationship management platform that centralises multi-channel communication, pipeline progression, sales process governance, and revenue analytics for scaling sales organisations.
- `primary_use_cases`:
  1. Omnichannel lead capture and sales pipeline management.
  2. Multi-stage sales governance via visual process builders (Blueprints).
  3. Automated lead assignment and sales territory management.
  4. Revenue forecasting and sales team KPI reporting.
- `target_customer_segments`: `["Early-stage Startup", "Growth / Scaleup", "Mid-Market", "Enterprise"]`
- `deployment_type`: `Cloud / SaaS`
- `API_status`: `Documented Public API` (REST API v6)
- `free_plan_status`: `Available` (Free edition for up to 3 users)
- `trial_status`: `Free Trial Available` (15-day full-featured trial, no credit card required)

#### C. Pricing Plans (`pricing_plans`)
*Source URL: `https://www.zoho.com/crm/zohocrm-pricing.html` | Verification Date: 2026-11-11 | Evidence: `evd_zoho_pricing_table`*

| Plan Name | Listed Price | Currency | Billing Interval | Billing Basis | Min Seats | Annual Commitment | Tax Treatment | Pricing Status | Usage Limits & Key Entitlements |
|---|---|---|---|---|---|---|---|---|---|
| **Free Edition** | 0 | INR | Monthly | Per Account | 1 (Max 3) | False | Not applicable | `Publicly listed` | 3 users, leads, contacts, accounts, standard reports |
| **Standard** | 800 | INR | Annual | Per User / Month | 1 | True (₹9,600/yr) | Exclusive (18% GST extra) | `Publicly listed` | 100k records, multiple pipelines, scoring rules, custom dashboards |
| **Professional** | 1,400 | INR | Annual | Per User / Month | 1 | True (₹16,800/yr) | Exclusive (18% GST extra) | `Publicly listed` | SalesSignals, Webhooks, inventory management, process validation |
| **Enterprise** | 2,400 | INR | Annual | Per User / Month | 1 | True (₹28,800/yr) | Exclusive (18% GST extra) | `Publicly listed` | Zia AI, Blueprints (process builder), multi-currency, custom modules |
| **Ultimate** | 2,600 | INR | Annual | Per User / Month | 1 | True (₹31,200/yr) | Exclusive (18% GST extra) | `Publicly listed` | Dedicated BI capabilities (Zoho Analytics embedded), enhanced API limits |

*Monthly Invoicing Option:* Standard ₹1,300/mo, Professional ₹2,100/mo, Enterprise ₹3,000/mo, Ultimate ₹3,200/mo.

#### D. Feature & Usage Limitations
- Standard plan lacks Blueprints (process automation), Webhooks, and inventory management.
- API limits are capped per organization per 24-hour window (e.g. 5,000 to 100,000 credits/day depending on user count and edition).
- File storage is capped at 1 GB per organization plus incremental storage per user tier (additional storage billed separately).

#### E. Integration & API Evidence (`integrations`)
- `int_zoho_crm_google`: Native integration with Google Workspace (Gmail, Calendar, Drive). Verified in product documentation.
- `int_zoho_crm_m365`: Native integration with Microsoft 365 (Outlook sync, single sign-on). Verified.
- `int_zoho_crm_api_v6`: Public REST API v6 supporting OAuth 2.0, bulk record endpoints, webhooks, and sandbox environments (`https://www.zoho.com/crm/developer/docs/api/v6/`).
- `int_zoho_crm_make`: Verified third-party connector on Make and Zapier for external trigger/action workflows.

#### F. India-Market Suitability (`india_suitability`)
- `INR_billing_status`: `confirmed` (Direct INR pricing natively supported on checkout).
- `GST_invoice_status`: `confirmed` (Tax invoice issued by Zoho Corporation Pvt. Ltd. with customer's GSTIN applied for input tax credit).
- `support_region`: `India / APAC`
- `support_hours`: `24x5 IST business hours` via phone and ticket; 24x7 for Enterprise enterprise support contracts.
- `India_data_coverage`: `High (Direct local registers)` (Operates domestic data centers in Chennai and Mumbai).
- `local_availability`: `Direct Indian Legal Entity` (Domestic contracting entity).

#### G. Material Unknowns
- Custom volume discounting thresholds for non-standard enterprise deals (>500 seats).
- Latency and sync reliability for real-time bi-directional sync when connecting to US-hosted data warehouses.

---

### 2.2 Category 2: Prospecting and Enrichment — Apollo.io

#### A. Vendor Record (`vendors`)
- `vendor_id`: `ven_apollo`
- `vendor_name`: ZenProspect, Inc. dba Apollo.io
- `official_website`: `https://www.apollo.io`
- `headquarters_country`: United States (San Francisco, CA)
- `company_type`: Private / VC-backed (Sequoia Capital, Tribe Capital)
- `vendor_status`: Active
- `source_reference`: `evd_apollo_corp_identity`

#### B. Product Record (`products`)
- `product_id`: `prod_apollo`
- `vendor_id`: `ven_apollo`
- `product_name`: Apollo.io
- `slug`: `apollo-io`
- `primary_category`: `Prospecting and Enrichment`
- `secondary_category`: `["b2b-lead-database", "email-finder", "data-enrichment", "sales-dialer"]`
- `product_url`: `https://www.apollo.io/`
- `product_description`: B2B sales intelligence and engagement platform combining a verified contact and company database with prospecting filters, enrichment APIs, and outbound sequencing tools.
- `primary_use_cases`:
  1. Finding verified work emails and direct phone numbers for B2B buyers.
  2. Firmographic and technographic account segmentation.
  3. Automated CRM data enrichment and contact hygiene.
  4. Multi-step outbound email sequencing and phone dialing.
- `target_customer_segments`: `["Early-stage Startup", "Growth / Scaleup", "Mid-Market", "Agency"]`
- `deployment_type`: `Cloud / SaaS`
- `API_status`: `Documented Public API` (`https://docs.apollo.io/`)
- `free_plan_status`: `Available` (Perpetual free tier with 10k email credits/mo and 5 mobile credits/mo)
- `trial_status`: `Free Trial Available` (14-day free trial on paid tiers)

#### C. Pricing Plans (`pricing_plans`)
*Source URL: `https://www.apollo.io/pricing` | Verification Date: 2026-11-11 | Evidence: `evd_apollo_pricing_table`*

| Plan Name | Listed Price | Currency | Billing Interval | Billing Basis | Min Seats | Annual Commitment | Tax Treatment | Pricing Status | Usage Limits & Key Entitlements |
|---|---|---|---|---|---|---|---|---|---|
| **Free** | 0 | USD | Monthly | Per Account | 1 | False | Not applicable | `Publicly listed` | 10k email credits/mo, 5 mobile numbers/mo, basic sequence limit (2 sequences) |
| **Basic** | 49 | USD | Annual | Per User / Month | 1 | True ($588/yr) | Exclusive | `Publicly listed` | Unlimited email credits (Fair Use), 25 mobile credits/mo, 1,000 export credits/mo |
| **Professional** | 79 | USD | Annual | Per User / Month | 1 | True ($948/yr) | Exclusive | `Publicly listed` | Unlimited email credits, 100 mobile credits/mo, dialer, pre-built workflow templates |
| **Organization** | 119 | USD | Annual | Per User / Month | 3 | True ($1,428/user/yr) | Exclusive | `Publicly listed` | Unlimited email credits, 200 mobile credits/mo, customizable permissions, single sign-on (SSO) |

*Monthly Invoicing Option:* Basic $59/mo, Professional $99/mo, Organization $149/mo.

#### D. Feature & Usage Limitations
- "Unlimited" email credits are governed by a Fair Use Policy (throttled at ~10,000–25,000 verified credits/month depending on export cadence).
- Direct mobile phone number credits are tightly rationed (e.g. only 25/mo on Basic, 100/mo on Professional); extra mobile credits require add-on purchases.
- Export to CSV is capped per day and per month to prevent bulk scraping of their contact database.
- API access is treated as an add-on or restricted to custom Organization tiers.

#### E. Integration & API Evidence (`integrations`)
- `int_apollo_hubspot`: Native bi-directional sync with HubSpot CRM (contacts, leads, email activity). Verified in official integration docs.
- `int_apollo_salesforce`: Native bi-directional sync with Salesforce Sales Cloud. Verified.
- `int_apollo_api`: Official REST API (`https://docs.apollo.io/`) for contact search, person enrichment, and organization enrichment using API keys.
- `int_apollo_zapier`: Official Zapier app for triggering workflows on new contacts or updated stages.

#### F. India-Market Suitability (`india_suitability`)
- `INR_billing_status`: `unavailable` (Billed exclusively in USD via international credit card / Stripe).
- `GST_invoice_status`: `unavailable` (US corporate entity without an Indian GSTIN; invoice cannot be utilized for Indian GST input tax credit).
- `support_region`: `US / Global`
- `support_hours`: `US business hours (EST/PST)` via asynchronous ticket and email; no domestic India phone support.
- `India_data_coverage`: `Moderate (Global aggregation with India samples)` (Good coverage for Indian IT, SaaS, and VC-funded startups; low verified hit rate on traditional MSMEs and manufacturing sectors).
- `local_availability`: `Cross-border SaaS (Foreign Entity)` (ZenProspect, Inc.).

#### G. Material Unknowns
- Exact verified mobile number hit-rate on Indian (+91) phone numbers.
- Impact of Reserve Bank of India (RBI) recurring e-mandate credit card regulations on monthly subscription renewals without domestic gateway support.

---

### 2.3 Category 3: Sales Engagement and Outbound — Smartlead.ai

#### A. Vendor Record (`vendors`)
- `vendor_id`: `ven_smartlead`
- `vendor_name`: Smartlead Inc.
- `official_website`: `https://smartlead.ai`
- `headquarters_country`: United States (Delaware)
- `company_type`: Private / Bootstrapped
- `vendor_status`: Active
- `source_reference`: `evd_smartlead_corp_identity`

#### B. Product Record (`products`)
- `product_id`: `prod_smartlead`
- `vendor_id`: `ven_smartlead`
- `product_name`: Smartlead.ai
- `slug`: `smartlead-ai`
- `primary_category`: `Sales Engagement and Outbound`
- `secondary_category`: `["cold-email", "deliverability-warmup", "mailbox-rotation", "master-inbox"]`
- `product_url`: `https://smartlead.ai/`
- `product_description`: Cold email automation platform designed for high-deliverability outbound infrastructure, offering unlimited mailbox connections, automated deliverability warmup, and unified inbox conversation management.
- `primary_use_cases`:
  1. Multi-domain cold email sequence automation.
  2. Automated peer-to-peer email account deliverability warmup.
  3. Mailbox rotation to stay within daily email provider sending thresholds.
  4. Unified master inbox for managing multi-client / multi-domain responses.
- `target_customer_segments`: `["Early-stage Startup", "Growth / Scaleup", "Agency"]`
- `deployment_type`: `Cloud / SaaS`
- `API_status`: `Documented Public API` (`https://api.smartlead.ai/reference/`)
- `free_plan_status`: `Unavailable`
- `trial_status`: `Free Trial Available` (14-day free trial, no credit card required)

#### C. Pricing Plans (`pricing_plans`)
*Source URL: `https://smartlead.ai/pricing` | Verification Date: 2026-11-11 | Evidence: `evd_smartlead_pricing_table`*

| Plan Name | Listed Price | Currency | Billing Interval | Billing Basis | Min Seats | Annual Commitment | Tax Treatment | Pricing Status | Usage Limits & Key Entitlements |
|---|---|---|---|---|---|---|---|---|---|
| **Basic Plan** | 39 | USD | Monthly | Per Account | 1 | False | Exclusive | `Publicly listed` | 2,000 active leads, 6,000 emails/mo, unlimited mailboxes, email warmup |
| **Pro Plan** | 94 | USD | Monthly | Per Account | 1 | False | Exclusive | `Publicly listed` | 30,000 active leads, 150,000 emails/mo, unlimited mailboxes, webhooks, global blocklist |
| **Custom / Tier 3** | 174 | USD | Monthly | Per Account | 1 | False | Exclusive | `Publicly listed` | 60,000 active leads, 300,000 emails/mo, all Pro features, priority support |

*Annual Billing Discount:* Approximately 15% discount when prepaid annually (Basic ~$33/mo, Pro ~$79/mo, Tier 3 ~$147/mo).

#### D. Feature & Usage Limitations
- Basic plan does **not** include webhooks (blocking automated event routing to CRMs without paid upgrades).
- No native phone dialer or SMS capabilities; strictly email-focused.
- Does not provide prospecting data (contacts must be imported via CSV or API).

#### E. Integration & API Evidence (`integrations`)
- `int_smartlead_hubspot`: Native one-way / bi-directional lead status push to HubSpot. Verified in product docs.
- `int_smartlead_api`: Full REST API on ReadMe (`https://api.smartlead.ai/reference/`) for programmatic campaign creation, lead uploading, and stats retrieval.
- `int_smartlead_webhooks`: Webhook triggers available on Pro plan (email opened, replied, bounced).
- `int_smartlead_make`: Verified community Make and Zapier connectors.

#### F. India-Market Suitability (`india_suitability`)
- `INR_billing_status`: `unavailable` (Billed in USD via Stripe).
- `GST_invoice_status`: `unavailable` (Foreign Delaware entity; standard Stripe foreign commercial invoice, no Indian GSTIN).
- `support_region`: `Global / Remote`
- `support_hours`: `Asynchronous email & Slack community` (Active founder/support presence across APAC and US hours).
- `India_data_coverage`: `Not applicable` (Outbound execution software).
- `local_availability`: `Cross-border SaaS (Foreign Entity)`.

#### G. Material Unknowns
- Deliverability performance on emails sent to Indian enterprise servers running domestic anti-spam filters compared to Google Workspace / Microsoft 365 destinations.

---

### 2.4 Category 4: Marketing Automation and ABM — Customer.io

#### A. Vendor Record (`vendors`)
- `vendor_id`: `ven_customer_io`
- `vendor_name`: Peaberry Software, Inc. dba Customer.io
- `official_website`: `https://customer.io`
- `headquarters_country`: United States (Portland, OR)
- `company_type`: Private / Bootstrapped & Profitable
- `vendor_status`: Active
- `source_reference`: `evd_customer_io_corp_identity`

#### B. Product Record (`products`)
- `product_id`: `prod_customer_io`
- `vendor_id`: `ven_customer_io`
- `product_name`: Customer.io
- `slug`: `customer-io`
- `primary_category`: `Marketing Automation and ABM`
- `secondary_category`: `["behavioral-messaging", "lifecycle-marketing", "email-automation", "product-led-growth"]`
- `product_url`: `https://customer.io/`
- `product_description`: Automated customer communication platform that ingests real-time behavioral data to trigger targeted multi-channel messaging (email, in-app, SMS, push) across the customer lifecycle.
- `primary_use_cases`:
  1. Triggering behavioral onboarding email workflows based on in-app user events.
  2. Product-led growth (PLG) trial conversion and activation campaigns.
  3. Dynamic user segmentation using real-time database attributes.
  4. Transactional email delivery and operational alert routing.
- `target_customer_segments`: `["Growth / Scaleup", "Mid-Market", "Enterprise"]`
- `deployment_type`: `Cloud / SaaS`
- `API_status`: `Documented Public API` (`https://customer.io/docs/api/`)
- `free_plan_status`: `Unavailable`
- `trial_status`: `Free Trial Available` (14-day free trial, up to 1,000 profiles)

#### C. Pricing Plans (`pricing_plans`)
*Source URL: `https://customer.io/pricing/` | Verification Date: 2026-11-11 | Evidence: `evd_customer_io_pricing_table`*

| Plan Name | Listed Price | Currency | Billing Interval | Billing Basis | Min Seats | Annual Commitment | Tax Treatment | Pricing Status | Usage Limits & Key Entitlements |
|---|---|---|---|---|---|---|---|---|---|
| **Essentials** | 100 | USD | Monthly | Per Account (Tiered by profiles) | 1 | False | Exclusive | `Publicly listed` | Up to 5,000 profiles, 1M emails/mo, visual journey builder, community support |
| **Premium** | 1,000 | USD | Annual | Per Account (Tiered by profiles) | 1 | True ($12k/yr) | Exclusive | `Publicly listed` | Includes 12,000 profiles, premium deliverability IP, phone & priority ticket support, HIPAA compliance |
| **Enterprise** | Null | USD | Annual | Per Account | Custom | True | Exclusive | `Custom / quote-based` | Custom profile scale, custom SLA, dedicated customer success manager |

*Profile Scaling on Essentials:* Tiered up from $100/mo (5k profiles), $165/mo (10k profiles), $260/mo (20k profiles).

#### D. Feature & Usage Limitations
- High entry cost ($100/mo base) represents a substantial minimum expense for early-stage bootstrapped Indian startups.
- Requires technical instrumentation (developer time needed to install Track API or Segment SDK).
- SMS and WhatsApp messaging channels require third-party integration accounts (e.g. Twilio) with separate per-message usage fees.

#### E. Integration & API Evidence (`integrations`)
- `int_customer_io_segment`: Native two-way data streaming with Segment (Twilio). Verified.
- `int_customer_io_reverse_etl`: Native compatibility with Reverse-ETL platforms (Hightouch, Census). Verified.
- `int_customer_io_track_api`: Official Track API (`https://customer.io/docs/api/track/`) for identifying people and logging events.
- `int_customer_io_app_api`: Official App API for programmatic export of campaign metrics and message histories.

#### F. India-Market Suitability (`india_suitability`)
- `INR_billing_status`: `unavailable` (USD billing via international card or annual wire transfer).
- `GST_invoice_status`: `unavailable` (US entity, no domestic Indian GSTIN; cross-border invoicing).
- `support_region`: `US / Europe / Global`
- `support_hours`: `24x5 global ticket support`; phone support restricted to Premium ($1,000/mo) plan.
- `India_data_coverage`: `Not applicable` (First-party customer data platform).
- `local_availability`: `Cross-border SaaS (Foreign Entity)`.

#### G. Material Unknowns
- Native Indian WhatsApp Business API channel support without requiring external middleware or custom webhook configurations.

---

### 2.5 Category 5: Workflow Automation — Make (formerly Integromat)

#### A. Vendor Record (`vendors`)
- `vendor_id`: `ven_make`
- `vendor_name`: Celonis SE / Make
- `official_website`: `https://www.make.com`
- `headquarters_country`: Czech Republic / Germany (Prague / Munich)
- `company_type`: Subsidiary / Enterprise Software (Celonis acquired Integromat)
- `vendor_status`: Active
- `source_reference`: `evd_make_corp_identity`

#### B. Product Record (`products`)
- `product_id`: `prod_make`
- `vendor_id`: `ven_make`
- `product_name`: Make
- `slug`: `make`
- `primary_category`: `Workflow Automation`
- `secondary_category`: `["ipaas", "webhook-orchestration", "data-transformation", "api-integration"]`
- `product_url`: `https://www.make.com/`
- `product_description`: Visual integration and workflow automation platform that connects cloud applications, transforms complex data payloads, and orchestrates multi-step API sequences across business systems.
- `primary_use_cases`:
  1. Routing inbound leads from landing page forms into CRM and marketing tools.
  2. Listening to webhooks and transforming JSON payloads before delivery to databases.
  3. Syncing prospecting contacts into outbound sales engagement sequences.
  4. Automating internal operational alerts and cross-platform notifications.
- `target_customer_segments`: `["Early-stage Startup", "Growth / Scaleup", "Mid-Market", "Agency"]`
- `deployment_type`: `Cloud / SaaS`
- `API_status`: `Documented Public API` (`https://www.make.com/en/api-documentation`)
- `free_plan_status`: `Available` (Free tier with 1,000 operations/month)
- `trial_status`: `Free Trial Available` (Pro features available on trial basis)

#### C. Pricing Plans (`pricing_plans`)
*Source URL: `https://www.make.com/en/pricing` | Verification Date: 2026-11-11 | Evidence: `evd_make_pricing_table`*

| Plan Name | Listed Price | Currency | Billing Interval | Billing Basis | Min Seats | Annual Commitment | Tax Treatment | Pricing Status | Usage Limits & Key Entitlements |
|---|---|---|---|---|---|---|---|---|---|
| **Free** | 0 | USD | Monthly | Per Account | 1 | False | Not applicable | `Publicly listed` | 1,000 operations/mo, 100 MB data transfer, 2 active scenarios, 15-min min interval |
| **Core** | 9 | USD | Annual | Per Account | 1 | True ($108/yr) | Exclusive | `Publicly listed` | 10,000 operations/mo, unlimited active scenarios, 1-min interval |
| **Pro** | 16 | USD | Annual | Per Account | 1 | True ($192/yr) | Exclusive | `Publicly listed` | 10,000 operations/mo, custom variables, scenario execution search, priority execution |
| **Teams** | 29 | USD | Annual | Per Account | 1 | True ($348/yr) | Exclusive | `Publicly listed` | 10,000 operations/mo, team roles, shared scenarios across team members |
| **Enterprise** | Null | USD | Annual | Per Account | Custom | True | Exclusive | `Custom / quote-based` | Custom operation volume, dedicated infrastructure, enterprise SLA |

*Monthly Invoicing Option:* Core $10.59/mo, Pro $18.82/mo, Teams $34.12/mo. Additional 10k operations available for $9/mo.

#### D. Feature & Usage Limitations
- Operations are consumed on a per-module basis (a 5-step scenario processing 1,000 leads consumes 5,000 operations).
- Free tier enforces a minimum 15-minute polling interval for scheduled triggers and caps data transfer at 100 MB.
- High-volume webhook payloads require error handlers to prevent silent execution termination.

#### E. Integration & API Evidence (`integrations`)
- `int_make_app_ecosystem`: Over 1,500 pre-built native application modules (Google Sheets, Slack, HubSpot, Salesforce, Zoho). Verified.
- `int_make_http_module`: Built-in generic HTTP/REST module enabling direct authenticated API calls to any third-party system. Verified.
- `int_make_api`: Official Make REST API (`https://www.make.com/en/api-documentation`) for programmatic scenario control.

#### F. India-Market Suitability (`india_suitability`)
- `INR_billing_status`: `unavailable` (Billed in USD or EUR via credit card).
- `GST_invoice_status`: `unavailable` (European/US entity, foreign invoicing; no domestic Indian GSTIN).
- `support_region`: `Europe / US`
- `support_hours`: `Business hours Central European Time (CET) / EST`; asynchronous ticketing.
- `India_data_coverage`: `Not applicable` (iPaaS infrastructure).
- `local_availability`: `Cross-border SaaS (Foreign Entity)`.

#### G. Material Unknowns
- Maximum burst concurrency thresholds on standard shared cloud infrastructure when handling large webhook volume spikes from Indian payment gateways.

---

### 2.6 Category 6: Analytics and Attribution — PostHog

#### A. Vendor Record (`vendors`)
- `vendor_id`: `ven_posthog`
- `vendor_name`: PostHog, Inc.
- `official_website`: `https://posthog.com`
- `headquarters_country`: United States (San Francisco, CA / Fully Remote)
- `company_type`: Private / VC-backed (Y Combinator, GV)
- `vendor_status`: Active
- `source_reference`: `evd_posthog_corp_identity`

#### B. Product Record (`products`)
- `product_id`: `prod_posthog`
- `vendor_id`: `ven_posthog`
- `product_name`: PostHog
- `slug`: `posthog`
- `primary_category`: `Analytics and Attribution`
- `secondary_category`: `["product-analytics", "session-replay", "feature-flags", "ab-testing", "web-analytics"]`
- `product_url`: `https://posthog.com/`
- `product_description`: Open-source developer-focused analytics platform providing product event tracking, user session replay, feature flags, A/B experiments, and website conversion analytics.
- `primary_use_cases`:
  1. Product event tracking, user conversion funnels, and retention cohort analysis.
  2. Session replay debugging to diagnose UX friction and drop-off points.
  3. Feature flag rollout and multivariate experimentation.
  4. Multi-touch web traffic attribution and marketing campaign analytics.
- `target_customer_segments`: `["Early-stage Startup", "Growth / Scaleup", "Mid-Market", "Enterprise"]`
- `deployment_type`: `Cloud / SaaS` (Self-hosted open-source version available for hobby use)
- `API_status`: `Documented Public API` (`https://posthog.com/docs/api`)
- `free_plan_status`: `Available` (Generous free monthly usage tier across all tools)
- `trial_status`: `Not Applicable` (Perpetual usage-based model with free allowance)

#### C. Pricing Plans (`pricing_plans`)
*Source URL: `https://posthog.com/pricing` | Verification Date: 2026-11-11 | Evidence: `evd_posthog_pricing_table`*

| Product Module | Free Tier Allowance | Unit Price (Post-Free Tier) | Currency | Billing Interval | Pricing Status | Usage Tiering Details |
|---|---|---|---|---|---|---|
| **Product Analytics** | 1,000,000 events/mo | $0.00045 to $0.00005 / event | USD | Monthly | `Publicly listed` | Tiered volume discounts: drops to $0.00015 after 10M events |
| **Session Replay** | 5,000 recordings/mo | $0.0050 to $0.0008 / recording | USD | Monthly | `Publicly listed` | Tiered volume discounts: drops to $0.0016 after 50k recordings |
| **Feature Flags** | 1,000,000 requests/mo | $0.0001 / evaluation | USD | Monthly | `Publicly listed` | Flat rate after 1M free requests |
| **Surveys** | 250 responses/mo | $0.20 to $0.04 / response | USD | Monthly | `Publicly listed` | Tiered volume discounts |
| **Teams Add-on** | N/A | $450 base / month | USD | Monthly | `Publicly listed` | Adds advanced RBAC, SAML SSO, priority support, dedicated slack |

#### D. Feature & Usage Limitations
- Unchecked client-side event tracking can generate unexpected billing spikes if automated rate-limiting / drop-rules are not configured.
- Cloud hosting regions are limited to US (Virginia) and EU (Frankfurt); no Indian cloud hosting region available.
- Self-hosted production Kubernetes deployment is officially deprecated; self-hosting is restricted to single-instance hobby setups.

#### E. Integration & API Evidence (`integrations`)
- `int_posthog_cdp`: Native destinations for data warehouses (BigQuery, Snowflake, S3) and CDPs (Segment, RudderStack). Verified.
- `int_posthog_api`: Extensive REST API (`https://posthog.com/docs/api`) for capturing events, querying trends, and managing flags.
- `int_posthog_sdks`: Official client SDKs for Web (JS), React, Node.js, Python, iOS, Android, Go. Verified.

#### F. India-Market Suitability (`india_suitability`)
- `INR_billing_status`: `unavailable` (Billed in USD via Stripe).
- `GST_invoice_status`: `unavailable` (Foreign US entity; cross-border SaaS invoice).
- `support_region`: `Global / Remote`
- `support_hours`: `Community & email ticket`; dedicated high-priority support requires Teams add-on ($450/mo).
- `India_data_coverage`: `Not applicable` (Analytics software).
- `local_availability`: `Cross-border SaaS (Foreign Entity)`.

#### G. Material Unknowns
- Wire transfer invoice payment minimums for Indian corporate finance departments requiring manual tax deduction at source (TDS) under Section 195 of the Indian Income Tax Act.

---

## 3. Public Technology Adoption Signal Samples

To test the `public_technology_signals` schema defined in `RESEARCH_DATA_DICTIONARY.md`, five public signals were researched from permitted sources (company careers pages, official case studies, and engineering blogs).

> [!CAUTION]
> **Strict Privacy Safeguard:** All signals below reflect organisation-level information only. No employee names, recruiter contact details, applicant information, or personal profiles are recorded.

---

### Signal 1: Company Job Posting — Chargebee Inc.

- **`signal_id`:** `sig_chargebee_revops_001`
- **`organisation_name`:** Chargebee Inc.
- **`organisation_website`:** `https://www.chargebee.com`
- **`signal_type`:** `Hiring requirement`
- **`product_name`:** Salesforce CRM & HubSpot
- **`product_category`:** `CRM and Revenue Operations`
- **`source_url`:** `https://boards.greenhouse.io/chargebee` (Direct inspection of public career listing for RevOps roles)
- **`source_date`:** 2026-10-15
- **`observation_date`:** 2026-11-11
- **`confidence`:** `High`
- **`publication_status`:** `Public with caveat`
- **`limitations`:** **What it establishes vs What it does NOT establish:**
  - *What it establishes:* Chargebee’s Revenue Operations group seeks operational practitioners proficient in configuring Salesforce CRM pipelines and HubSpot data syncs.
  - *What it does NOT establish:* It does **not** prove that Chargebee currently licenses all listed tools across every business unit, does not reveal seat counts, and does not establish that these tools form the exclusive CRM stack.

---

### Signal 2: Company Job Posting — BrowserStack

- **`signal_id`:** `sig_browserstack_growth_002`
- **`organisation_name`:** BrowserStack
- **`organisation_website`:** `https://www.browserstack.com`
- **`signal_type`:** `Hiring requirement`
- **`product_name`:** Customer.io & PostHog
- **`product_category`:** `Marketing Automation and ABM` / `Analytics and Attribution`
- **`source_url`:** `https://www.browserstack.com/careers` (Public growth marketing engineer opening)
- **`source_date`:** 2026-10-28
- **`observation_date`:** 2026-11-11
- **`confidence`:** `High`
- **`publication_status`:** `Public with caveat`
- **`limitations`:** **What it establishes vs What it does NOT establish:**
  - *What it establishes:* BrowserStack's growth marketing engineering team works with behavioral lifecycle messaging (Customer.io) and product telemetry event schemas (PostHog).
  - *What it does NOT establish:* It does **not** disclose active contract tiers, monthly email volumes, or whether Customer.io is deployed across all product lines (e.g. App Live vs Automate).

---

### Signal 3: Customer Case Study — Purolator India deploying Zoho CRM

- **`signal_id`:** `sig_zoho_purolator_003`
- **`organisation_name`:** Purolator India (Automotive manufacturing / distribution)
- **`organisation_website`:** `https://www.mahle-aftermarket.com/in/en/about-mahle/mahle-in-india/`
- **`signal_type`:** `Vendor-reported customer`
- **`product_name`:** Zoho CRM
- **`product_category`:** `CRM and Revenue Operations`
- **`source_url`:** `https://www.zoho.com/crm/customers/purolator-customer-story.html`
- **`source_date`:** 2025-08-12
- **`observation_date`:** 2026-11-11
- **`confidence`:** `Medium`
- **`publication_status`:** `Public with caveat`
- **`limitations`:** **What it establishes vs What it does NOT establish:**
  - *What it establishes:* Purolator India engaged Zoho Corporation to implement Zoho CRM Enterprise for sales territory and distributor pipeline tracking across India.
  - *What it does NOT establish:* Because this is a vendor-authored case study, it does **not** constitute independent third-party performance verification and does not guarantee current, unamended usage today.

---

### Signal 4: Customer Case Study — Livestorm deploying Customer.io

- **`signal_id`:** `sig_customerio_livestorm_004`
- **`organisation_name`:** Livestorm (B2B Video Engagement SaaS)
- **`organisation_website`:** `https://livestorm.co`
- **`signal_type`:** `Vendor-reported customer`
- **`product_name`:** Customer.io Journeys
- **`product_category`:** `Marketing Automation and ABM`
- **`source_url`:** `https://customer.io/customers/livestorm/`
- **`source_date`:** 2025-05-20
- **`observation_date`:** 2026-11-11
- **`confidence`:** `Medium`
- **`publication_status`:** `Public with caveat`
- **`limitations`:** **What it establishes vs What it does NOT establish:**
  - *What it establishes:* Livestorm's growth team publicly described using Customer.io Journeys integrated via Segment to automate user onboarding emails.
  - *What it does NOT establish:* Does not disclose total contract value, churn risk, or whether Livestorm supplements Customer.io with alternative delivery services.

---

### Signal 5: Technical Implementation Reference — PostHog Analytics Architecture

- **`signal_id`:** `sig_posthog_tech_arch_005`
- **`organisation_name`:** PostHog, Inc.
- **`organisation_website`:** `https://posthog.com`
- **`signal_type`:** `Technical implementation reference`
- **`product_name`:** PostHog & ClickHouse
- **`product_category`:** `Analytics and Attribution`
- **`source_url`:** `https://posthog.com/blog/clickhouse-kafka-pipeline`
- **`source_date`:** 2025-11-14
- **`observation_date`:** 2026-11-11
- **`confidence`:** `High`
- **`publication_status`:** `Approved for publication`
- **`limitations`:** **What it establishes vs What it does NOT establish:**
  - *What it establishes:* Public engineering documentation detailing the exact Kafka and ClickHouse distributed data ingestion architecture used to process real-time event analytics.
  - *What it does NOT establish:* Does not reveal commercial enterprise customer contracts, individual tenant data volumes, or private business financials.

---

## 4. Task E: Evaluation of the Future Data-Acquisition Approach

Based on the research conducted across the source register, data dictionary, and sample dataset, this section evaluates the operational and commercial viability of data acquisition for GeekyGadgets Intelligence.

### 4.1 Suitable Source Categories for Manual Research
- **Category A (Official Vendor Information):** Highly suitable. Human researchers can quickly navigate dynamic JavaScript pricing toggles (e.g. monthly vs annual, user count sliders), locate obscure terms of service, and verify support policies with zero risk of crawl failure.
- **Category B (Public Adoption Signals):** Suitable for spot validation. Researching job boards or engineering blogs manually yields high-context nuances (e.g. understanding whether a job description asks for Marketo as a primary tool or merely as a secondary nice-to-have).
- **Category C (Public Buyer-Pain Discussions):** Exclusively suitable for manual qualitative synthesis. Human analysis is required to distinguish legitimate workflow failure modes from user error or emotional venting.

### 4.2 Domains Permitting Automated Extraction
- Only domains classified as `approved_automated` in `SOURCE_REGISTER.md` with transparent, static or API-accessible endpoints should be automated:
  1. `zoho.com` (public developer documentation and pricing pages).
  2. `smartlead.ai` (ReadMe-hosted API docs and pricing tables).
  3. `customer.io` (developer API documentation).
  4. `make.com` (developer API reference and pricing).
  5. `posthog.com` (open-source documentation and public pricing schema).
- All automated polling must operate at $\le 1$ request/second with a descriptive user agent and contact email.

### 4.3 Domains Requiring Official API Access or Commercial Licences
- **Official ATS Platforms (`boards.greenhouse.io`, `jobs.lever.co`):** Require partnership or authorized API feed access to monitor job requisitions at scale.
- **GitHub (`api.github.com`):** Requires GitHub API Personal Access Tokens / OAuth with strict adherence to 5,000 req/hr rate limits.
- **B2B Directory Vendors (Apollo.io, ZoomInfo):** Require commercial API contracts to query contact or firmographic databases programmatically.

### 4.4 Excluded Domains (Prohibited)
- **LinkedIn (`linkedin.com`):** Strictly excluded from automated scraping (Section 8.2 of User Agreement; aggressive IP blocking, legal precedent).
- **G2 (`g2.com`):** Strictly excluded from automated scraping (Section 8 of Terms of Use; Cloudflare bot management, legal exposure).
- **Capterra / Gartner Digital Markets (`capterra.com`):** Strictly excluded (Terms forbid automated data harvesting).
- **SERPs (Google / Bing search results):** Scraper bots on search engines are strictly prohibited.

### 4.5 Consistently Collectible Fields
The following fields can be extracted reliably across vendors:
- Product name, canonical URL, and positioning descriptions.
- Published subscription plan tiers, names, and billing intervals.
- Listed prices for self-serve tiers (Free, Starter, Pro).
- Official API availability and public documentation URLs.
- Basic platform integration lists (e.g. native Google Workspace, Slack, Salesforce connectors).

### 4.6 Fields Requiring Mandatory Manual Verification
- **India Billing & GST Invoicing:** Vendors rarely state "We do not support Indian GST" on pricing pages. Establishing whether a vendor provides a valid GST invoice requires checking checkout flow gateways, terms of service legal entities, or making test purchases.
- **Fair Use Policies & Throttles:** "Unlimited" email or contact claims invariably conceal hidden daily/monthly throttles documented only in buried acceptable use policies.
- **Integration Depth & Directionality:** A marketing logo claiming "HubSpot integration" requires manual documentation review to determine whether it is bi-directional or a simple one-way contact push.

### 4.7 High-Volatility Facts Requiring Regular Rechecking
- **Self-Serve Pricing Tiers:** SaaS pricing tables change on average every 6–9 months (plan renaming, feature shifts into higher tiers, price increases).
- **Usage Allowances & Credits:** Monthly allowances (e.g. mobile credits, operations per scenario) are frequently adjusted by growth teams.
- **Job Posting Openings:** Career page postings expire within 30–60 days.

### 4.8 Estimated Ongoing Data-Maintenance Effort
- **Baseline for 30 Products:**
  - Initial profiling: ~2.5 researcher hours per product (75 total hours).
  - Monthly maintenance: ~20 minutes per product to review pricing diffs and API changelogs (10 hours/month).
  - Quarterly audit: Comprehensive manual review of all 30 profiles (15 hours/quarter).
- **Maintenance Model:** A hybrid model is optimal. Automated daily/weekly change-detection scripts monitor official pricing page HTML hashes; when a hash changes, an alert triggers a human researcher to review and update the record.

### 4.9 Primary Source-Quality and Data-Reuse Risks
1. **Copyright & Database Right Infringement:** Wholesale reproduction of proprietary vendor feature matrices or review-site taxonomies risks copyright claims. All descriptions in GeekyGadgets Intelligence must be original editorial syntheses.
2. **Stale Pricing / Misleading Financial Data:** Publishing out-of-date pricing creates reputational damage with buyers. Pricing records must always state explicit `verification_date` timestamps.
3. **Misrepresenting Public Signals as Confirmed Stacks:** Publishing that a company uses Tool X based solely on a job post risks factual inaccuracy if the company was merely evaluating the tool or interviewing for legacy skills. The schema's explicit `limitations` field mitigates this risk.

### 4.10 Strategic Verdict: Viability of Scraping vs Manual Research for the First 30 Products

> [!IMPORTANT]
> **Verdict for the Initial 30 Products:**  
> **Automated scraping is NEITHER operationally efficient NOR commercially necessary for the first 30 products.**

**Rationale:**
1. **High Setup Cost vs Small Surface:** Writing, testing, and maintaining custom HTML parsers for 30 distinct vendor websites with dynamic React/Next.js client-rendered pricing pages requires 40–60 engineering hours. That same dataset can be manually researched and verified with higher accuracy in 75 researcher hours.
2. **Quality & Nuance Gap:** Scrapers cannot reliably interpret nuanced India-specific billing terms, Fair Use export throttles, or API plan gates buried in footnotes.
3. **Optimal Recommended Approach:**
   - **Phase 1.1–2.0:** Execute **100% manual, researcher-verified profiling** for the initial 30 products into structured Markdown/JSON datasets following `RESEARCH_DATA_DICTIONARY.md`.
   - **Post-30 Scale:** Introduce a lightweight, polite **automated change-detection monitor** that flags URL changes or text diffs on official pricing pages for human researcher re-verification, rather than relying on fully autonomous extraction bots.
