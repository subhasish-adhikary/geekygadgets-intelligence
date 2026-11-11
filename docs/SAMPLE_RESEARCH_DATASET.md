# Sample Research Dataset & Data-Acquisition Feasibility Assessment

**Document:** `docs/SAMPLE_RESEARCH_DATASET.md`  
**Phase:** Phase 1.1: Public-Source-First Research Foundation  
**Version:** 1.2.0 (Final Remediation)  
**Date Established:** 11 November 2026  
**Status:** Draft for Review (PR Final Remediation)  
**Scope:** Contains 6 fully researched sample software profiles across the approved six categories, validated public technology adoption signals and vendor engineering references, the complete evidence sources register, the claim-level evidence ledger, and the strategic evaluation of future data acquisition for GeekyGadgets Intelligence.

---

## 1. Executive Summary & Research Methodology

This document validates the research schema established in [`docs/RESEARCH_DATA_DICTIONARY.md`](./RESEARCH_DATA_DICTIONARY.md) and enforces the source permissions evaluated in [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md).

### 1.1 Methodology & Standards
1. **Primary Source Grounding:** Every product specification, plan tier, pricing number, credit allowance, and API constraint is verified directly against current official vendor documentation, pricing tables, support documentation, or developer guides.
2. **Strict Taxonomy Adherence:** Every product is mapped exclusively to one of the six approved categories:
   - CRM and Revenue Operations
   - Prospecting and Enrichment
   - Sales Engagement and Outbound
   - Marketing Automation and ABM
   - Workflow Automation
   - Analytics and Attribution
3. **No Synthetic or Inferred Pricing:** Numeric prices reflect original listed currencies and billing intervals. Custom tiers are recorded as `Custom / quote-based` with `listed_price = null`.
4. **Discrete India Suitability:** India-market attributes use only explicit verified states (`confirmed`, `vendor-claimed`, `unknown`, `not_applicable`). Where public documentation does not confirm local INR gateway or Indian GST invoicing, status is recorded as `unknown` rather than assumed `unavailable`.
5. **Two-Tier Traceable Evidence:** Every material claim links to an `evidence_id` in the Evidence Ledger (Section 5), which in turn resolves to an explicitly registered source in the Evidence Sources Register (Section 4).
6. **Strict Zero-PII Policy:** Adoption signals record only organization-level observations; personal names, emails, and candidate details are strictly excluded.
7. **Adoption Signal Discipline:** Internal vendor engineering write-ups are separated from genuine external customer adoption signals to prevent inflating adoption statistics.

---

## 2. Six Researched Sample Product Profiles

```
┌─────────────────────────────────┬──────────────────────────────────┐
│ Standard Category               │ Profiled Software Product        │
├─────────────────────────────────┼──────────────────────────────────┤
│ 1. CRM & Revenue Operations     │ Zoho CRM (Zoho Corporation)      │
│ 2. Prospecting & Enrichment     │ Apollo.io (ZenProspect, Inc.)    │
│ 3. Sales Engagement & Outbound  │ Smartlead.ai (521 Products Pty)  │
│ 4. Marketing Automation & ABM   │ Customer.io (Peaberry Software)  │
│ 5. Workflow Automation          │ Make (Celonis SE / Make)         │
│ 6. Analytics & Attribution      │ PostHog (PostHog, Inc.)          │
└─────────────────────────────────┴──────────────────────────────────┘
```

---

### 2.1 Category 1: CRM and Revenue Operations — Zoho CRM

#### A. Vendor Record (`vendors`)
- `vendor_id`: `ven_zoho`
- `vendor_name`: Zoho Corporation Private Limited
- `official_website`: `https://www.zoho.com`
- `headquarters_country`: India (Estancia IT Park, Chengalpattu District, Tamil Nadu 603202; Global HQ: Pleasanton, CA, USA)
- `company_type`: Bootstrapped / Privately Held
- `vendor_status`: Active
- `source_reference`: `evd_zoho_identity_001`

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
*Source URL: `https://www.zoho.com/crm/zohocrm-pricing.html` | Verification Date: 2026-11-11 | Evidence: `evd_zoho_pricing_002`*

| Plan Name | Listed Price | Currency | Billing Interval | Billing Basis | Min Seats | Annual Commitment | Tax Treatment | Pricing Status | Usage Limits & Key Entitlements |
|---|---|---|---|---|---|---|---|---|---|
| **Free Edition** | 0 | INR | Monthly | Per Account | 1 (Max 3) | False | Not applicable | `Publicly listed` | Up to 3 users, basic contact/deal management, standard reports, 5,000 API credits/day/org |
| **Standard** | 800 | INR | Annual | Per User / Month | 1 | True (₹9,600/yr) | Exclusive (18% GST extra) | `Publicly listed` | 100k records, multiple pipelines, scoring rules, custom dashboards, 50,000 API credits/day/org |
| **Professional** | 1,400 | INR | Annual | Per User / Month | 1 | True (₹16,800/yr) | Exclusive (18% GST extra) | `Publicly listed` | SalesSignals, Webhooks, inventory management, process validation, 100,000 API credits/day/org |
| **Enterprise** | 2,400 | INR | Annual | Per User / Month | 1 | True (₹28,800/yr) | Exclusive (18% GST extra) | `Publicly listed` | Zia AI, Blueprints (process builder), multi-currency, custom modules, higher API allowances |
| **Ultimate** | 2,600 | INR | Annual | Per User / Month | 1 | True (₹31,200/yr) | Exclusive (18% GST extra) | `Publicly listed` | Dedicated BI capabilities (Zoho Analytics embedded), 25 custom portals, enhanced storage |

*Monthly Invoicing Option:* Standard ₹1,300/mo, Professional ₹2,100/mo, Enterprise ₹3,000/mo, Ultimate ₹3,200/mo.

#### D. Support Levels & Coverage
*Source URL: `https://www.zoho.com/crm/support-plans.html` | Verification Date: 2026-11-11 | Evidence: `evd_zoho_support_003`*
- **Classic Support (Included Default):** Free with all paid CRM subscriptions. Coverage: **8 hours/day, 5 days/week (8x5)** during local business hours via email, live chat, and phone. Does *not* include 24-hour coverage.
- **Premium Support (Paid Add-on):** Billed at **20% of recurring CRM license fee**. Coverage: **24 hours/day, 5 days/week (24x5)** via toll-free phone, chat, email, and remote assistance, with a 3-hour initial response SLA and one-on-one onboarding.
- **Enterprise Support (Paid Add-on):** Billed at **25% of annual CRM license fee** with a **mandatory minimum of 50 user licences**. Coverage: **24 hours/day, 7 days/week (24x7)** multi-channel support with a 1-hour initial response SLA and a dedicated Technical Account Manager (TAM).

#### E. Feature & Usage Limitations
- Standard plan lacks Blueprints (process automation), Webhooks, and inventory management (`evd_zoho_pricing_002`).
- API calls are limited per 24-hour rolling window based on edition and user count (`evd_zoho_api_004`).
- Base data storage is capped at 1 GB per organization plus tier-based user additions; extra storage requires paid add-ons.

#### F. Integration & API Evidence (`integrations`)
- `int_zoho_crm_google`: Native bidirectional sync with Google Workspace (Gmail, Calendar, Drive). (`evd_zoho_int_006`)
- `int_zoho_crm_m365`: Native integration with Microsoft 365 (Outlook calendar & contact sync). (`evd_zoho_int_006`)
- `int_zoho_crm_api_v6`: Public REST API v6 supporting OAuth 2.0, bulk endpoints, webhooks, and sandbox environments. (`evd_zoho_api_004`)
- `int_zoho_crm_make`: Pre-built native modules available on Make and Zapier. (`evd_zoho_int_007`)

#### G. India-Market Suitability (`india_suitability`)
- `INR_billing_status`: `confirmed` (Native INR pricing supported on Indian portal via domestic UPI, Netbanking, Rupay, and credit cards). (`evd_zoho_tax_005`)
- `GST_invoice_status`: `confirmed` (Tax invoice issued directly by Zoho Corporation Private Limited carrying customer's GSTIN). (`evd_zoho_tax_005`)
- `support_region`: `India / APAC`
- `support_hours`: `8x5 IST business hours` for default Classic Support; `24x5 IST` on Premium Support; `24x7` on Enterprise Support (min 50 users). (`evd_zoho_support_003`)
- `India_data_coverage`: `High (Direct local registers)` (Zoho operates domestic data centers in Chennai and Mumbai, Maharashtra). (`evd_zoho_security_008`)
- `local_availability`: `Direct Indian Legal Entity` (Domestic contracting entity).

#### H. Material Unknowns
- Custom volume enterprise discount schedules for deployments exceeding 1,000 seats.

---

### 2.2 Category 2: Prospecting and Enrichment — Apollo.io

#### A. Vendor Record (`vendors`)
- `vendor_id`: `ven_apollo`
- `vendor_name`: ZenProspect, Inc. dba Apollo.io
- `official_website`: `https://www.apollo.io`
- `headquarters_country`: United States (535 Mission St, San Francisco, CA 94105)
- `company_type`: Private / VC-backed (Sequoia Capital, Tribe Capital)
- `vendor_status`: Active
- `source_reference`: `evd_apollo_identity_010`

#### B. Product Record (`products`)
- `product_id`: `prod_apollo`
- `vendor_id`: `ven_apollo`
- `product_name`: Apollo.io
- `slug`: `apollo-io`
- `primary_category`: `Prospecting and Enrichment`
- `secondary_category`: `["b2b-lead-database", "contact-enrichment", "sales-dialer", "outbound-sequencing"]`
- `product_url`: `https://www.apollo.io/`
- `product_description`: B2B sales intelligence and execution platform combining a global contact and account database with automated prospecting filters, enrichment workflows, and outbound sequencing.
- `primary_use_cases`:
  1. Prospecting verified business emails and direct mobile numbers.
  2. Automated CRM data enrichment and contact hygiene.
  3. B2B account segmentation using firmographic and technographic filters.
  4. Multi-step outbound email sequencing and sales dialer execution.
- `target_customer_segments`: `["Early-stage Startup", "Growth / Scaleup", "Mid-Market", "Agency"]`
- `deployment_type`: `Cloud / SaaS`
- `API_status`: `Documented Public API` (`https://docs.apollo.io/`)
- `free_plan_status`: `Available` (Free tier with 900 platform credits/seat/year, granted monthly)
- `trial_status`: `Free Trial Available` (14-day free trial on paid tiers)

#### C. Pricing Plans (`pricing_plans`)
*Source URL: `https://www.apollo.io/pricing` | Verification Date: 2026-11-11 | Evidence: `evd_apollo_pricing_011`*

| Plan Name | Listed Price | Currency | Billing Interval | Billing Basis | Min Seats | Annual Commitment | Tax Treatment | Pricing Status | Usage Limits & Key Entitlements |
|---|---|---|---|---|---|---|---|---|---|
| **Free** | 0 | USD | Monthly | Per Seat | 1 | False | Not applicable | `Publicly listed` | 900 platform credits/seat/yr granted monthly (75 credits/mo), basic sequence limit (2 sequences) |
| **Basic** | 49 | USD | Annual | Per User / Month | 1 | True ($588/yr) | Exclusive | `Publicly listed` | Unlimited email credits (subject to Fair Use), 25 mobile credits/mo, 1,000 export credits/mo |
| **Professional** | 79 | USD | Annual | Per User / Month | 1 | True ($948/yr) | Exclusive | `Publicly listed` | Unlimited email credits, 100 mobile credits/mo, dialer, pre-built workflow templates |
| **Organization** | 119 | USD | Annual | Per User / Month | 3 | True ($1,428/user/yr) | Exclusive | `Publicly listed` | Unlimited email credits, 200 mobile credits/mo, customizable permissions, single sign-on (SSO) |

*Monthly Invoicing Option:* Basic $59/mo, Professional $99/mo, Organization $149/mo.

#### D. Credit System & Usage Limitations
*Source URL: `https://www.apollo.io/pricing` | Verification Date: 2026-11-11 | Evidence: `evd_apollo_limits_012`*
- **Platform Credits Currency:** Apollo uses credits as a unified platform currency. Credits are consumed for email addresses, mobile numbers, enrichment lookups, and AI research. Credits are pooled across the team and reset at the start of each billing cycle (unused credits do *not* roll over).
- "Unlimited" email credits on paid plans are subject to Apollo's Fair Use Policy to maintain database stability.
- Mobile direct-dial phone number credits are tightly rationed (25/mo on Basic, 100/mo on Professional); extra mobile credits require add-on packages.
- CSV export allowances are capped per month to prevent bulk scraping of Apollo's proprietary database.

#### E. Integration & API Evidence (`integrations`)
- `int_apollo_hubspot`: Native bi-directional sync with HubSpot CRM (contacts, leads, email activities). (`evd_apollo_int_013`)
- `int_apollo_salesforce`: Native bi-directional sync with Salesforce Sales Cloud. (`evd_apollo_int_013`)
- `int_apollo_api`: Official REST API (`https://docs.apollo.io/`) for contact search, person enrichment, and account data via API keys. (`evd_apollo_api_014`)

#### F. India-Market Suitability (`india_suitability`)
- `INR_billing_status`: `unknown` (Pricing is listed exclusively in USD via credit card/Stripe; public documentation does not confirm local INR gateway). (`evd_apollo_india_015`)
- `GST_invoice_status`: `unknown` (US corporate entity; public documentation does not confirm whether a GSTIN-compliant Indian tax invoice is available without entering direct procurement). (`evd_apollo_india_015`)
- `support_region`: `US / Global`
- `support_hours`: `unknown` (Specific clock hours and IST SLA coverage are not published on official public pricing pages). (`evd_apollo_india_015`)
- `India_data_coverage`: `unknown` (Global database aggregation; no public empirical audit confirms accuracy or hit rates on domestic Indian private entities or +91 direct dials). (`evd_apollo_india_015`)
- `local_availability`: `Cross-border SaaS (Foreign Entity)` (ZenProspect, Inc.).

#### G. Material Unknowns
- Verified mobile phone hit-rates specifically for Indian (+91) direct dials.
- Exact numeric export threshold enforced under Apollo's Fair Use Policy.

---

### 2.3 Category 3: Sales Engagement and Outbound — Smartlead.ai

#### A. Vendor Record (`vendors`)
- `vendor_id`: `ven_smartlead`
- `vendor_name`: 521 Products Pty Ltd trading as Smartlead / Smartlead.ai
- `official_website`: `https://www.smartlead.ai`
- `headquarters_country`: Australia
- `company_type`: Private / Proprietary Limited Company (`Pty Ltd`)
- `vendor_status`: Active
- `source_reference`: `evd_smartlead_identity_020`

#### B. Product Record (`products`)
- `product_id`: `prod_smartlead`
- `vendor_id`: `ven_smartlead`
- `product_name`: Smartlead.ai
- `slug`: `smartlead-ai`
- `primary_category`: `Sales Engagement and Outbound`
- `secondary_category`: `["cold-email", "deliverability-warmup", "mailbox-rotation", "master-inbox"]`
- `product_url`: `https://www.smartlead.ai/`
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
*Source URL: `https://www.smartlead.ai/pricing` | Verification Date: 2026-11-11 | Evidence: `evd_smartlead_pricing_021`*

| Plan Name | Listed Price | Currency | Billing Interval | Billing Basis | Min Seats | Annual Commitment | Tax Treatment | Pricing Status | Usage Limits & Key Entitlements |
|---|---|---|---|---|---|---|---|---|---|
| **Base** | 39 | USD | Monthly | Per Account | 1 | False | Exclusive | `Publicly listed` | 2,000 active contacts, 6,000 emails/mo, unlimited mailboxes, email warmup |
| **Pro** | 94 | USD | Monthly | Per Account | 1 | False | Exclusive | `Publicly listed` | 30,000 active contacts, 90,000 emails/mo, unlimited mailboxes, webhooks, global blocklist |
| **Unlimited Smart** | 174 | USD | Monthly | Per Account | 1 | False | Exclusive | `Publicly listed` | 50,000 active contacts, 150,000 emails/mo, unlimited mailboxes, free SmartProspect email verification |
| **Unlimited Prime** | 379 | USD | Monthly | Per Account | 1 | False | Exclusive | `Publicly listed` | 170,000 active contacts, 500,000 emails/mo, unlimited mailboxes, priority support |

*Annual Billing Discount:* Saves ~17% across all plans: Base $32/mo ($384/yr), Pro $78/mo ($936/yr), Unlimited Smart $144/mo ($1,728/yr), Unlimited Prime $315/mo ($3,780/yr).

#### D. Feature & Usage Limitations
*Source URL: `https://www.smartlead.ai/faq` | Verification Date: 2026-11-11 | Evidence: `evd_smartlead_limits_022`*
- Contacts (lead credits) and email sends are separate counters: a lead credit is a unique prospect stored in the account; an email credit is consumed each time an email is sent across a campaign.
- Base plan does **not** include webhooks (blocking automated event routing to CRMs without paid upgrades).
- No native phone dialer or SMS capabilities; strictly cold email focused.
- Whitelabeling for agency multi-client management is available as an add-on at $29/month per client workspace.

#### E. Integration & API Evidence (`integrations`)
- `int_smartlead_hubspot`: Native lead status push to HubSpot CRM. (`evd_smartlead_api_023`)
- `int_smartlead_api`: Full REST API on ReadMe (`https://api.smartlead.ai/reference/`) for programmatic campaign creation, lead uploading, and analytics. (`evd_smartlead_api_023`)
- `int_smartlead_webhooks`: Webhook triggers available on Pro plan and higher (email sent, opened, replied, bounced). (`evd_smartlead_limits_022`)

#### F. India-Market Suitability (`india_suitability`)
- `INR_billing_status`: `unknown` (Billed in USD via Stripe; public documentation does not confirm local INR gateway). (`evd_smartlead_india_024`)
- `GST_invoice_status`: `unknown` (Australian entity; public documentation does not state whether Indian GSTIN invoices are provided). (`evd_smartlead_india_024`)
- `support_region`: `Global / Remote`
- `support_hours`: `unknown` (Specific IST operating hours are not published; support is asynchronous ticket and community based). (`evd_smartlead_india_024`)
- `India_data_coverage`: `Not applicable` (Outbound execution software).
- `local_availability`: `Cross-border SaaS (Foreign Entity)` (521 Products Pty Ltd, Australia).

#### G. Material Unknowns
- Deliverability performance on emails sent to Indian enterprise servers running domestic anti-spam filters compared to Google Workspace / Microsoft 365 destinations.

---

### 2.4 Category 4: Marketing Automation and ABM — Customer.io

#### A. Vendor Record (`vendors`)
- `vendor_id`: `ven_customer_io`
- `vendor_name`: Peaberry Software, Inc. dba Customer.io
- `official_website`: `https://customer.io`
- `headquarters_country`: United States (9450 SW Gemini Dr #68725, Beaverton, OR 97008)
- `company_type`: Private / Bootstrapped & Profitable
- `vendor_status`: Active
- `source_reference`: `evd_customerio_identity_030`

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
*Source URL: `https://customer.io/pricing/` | Verification Date: 2026-11-11 | Evidence: `evd_customerio_pricing_031`*

| Plan Name | Listed Price | Currency | Billing Interval | Billing Basis | Min Seats | Annual Commitment | Tax Treatment | Pricing Status | Usage Limits & Key Entitlements |
|---|---|---|---|---|---|---|---|---|---|
| **Essentials** | 100 | USD | Monthly | Per Account (Tiered by profiles) | 1 | False | Exclusive | `Publicly listed` | Up to 5,000 profiles (people + objects), 1M emails/mo, 2 object types, visual workflow builder, email & community support |
| **Premium** | 1,000 | USD | Annual | Per Account (Tiered by profiles) | 1 | True ($12k/yr) | Exclusive | `Publicly listed` | Includes 12,000 profiles, custom email volume, 10 object types, Daily Routines, premium chat & email support, HIPAA compliance |
| **Enterprise** | Null | USD | Annual | Per Account | Custom | True | Exclusive | `Custom / quote-based` | Dedicated infrastructure, custom SLAs, dedicated customer success manager |

*Profile Scaling on Essentials:* Tiered up from $100/mo (5k profiles), $165/mo (10k profiles), $260/mo (20k profiles).

#### D. Feature & Usage Limitations
*Source URL: `https://customer.io/pricing/` | Verification Date: 2026-11-11 | Evidence: `evd_customerio_limits_032`*
- High entry cost ($100/mo base) represents a substantial minimum expense for early-stage bootstrapped Indian startups.
- Requires technical instrumentation: developers must install Customer.io Track API or integrate via a CDP.
- SMS and WhatsApp messaging channels require third-party integration accounts (e.g. Twilio) with separate per-message usage fees.

#### E. Support Levels
*Source URL: `https://customer.io/pricing/` | Verification Date: 2026-11-11 | Evidence: `evd_customerio_pricing_031`*
- Essentials plan includes standard **Email and community support**.
- Premium plan includes **Premium chat and email support** and 90-day onboarding support.
- *Support hours note:* Official documentation does not publish specific clock hours or time zones for ticket responses; therefore, specific support hours are recorded as `unknown`.

#### F. Integration & API Evidence (`integrations`)
- `int_customerio_track_api`: Official Track API (`https://customer.io/docs/api/track/`) for identifying people, objects, and logging events. (`evd_customerio_api_033`)
- `int_customerio_app_api`: Official App API for programmatic export of campaign metrics and message histories. (`evd_customerio_api_033`)
- `int_customerio_reverse_etl`: Documented integrations with Reverse-ETL platforms (Hightouch, Census). (`evd_customerio_pricing_031`)

#### G. India-Market Suitability (`india_suitability`)
- `INR_billing_status`: `unknown` (USD billing via credit card or annual wire; public documentation does not confirm domestic INR gateway). (`evd_customerio_india_034`)
- `GST_invoice_status`: `unknown` (US entity, cross-border invoicing; Indian GSTIN support unconfirmed in public documents). (`evd_customerio_india_034`)
- `support_region`: `US / Europe / Global`
- `support_hours`: `unknown` (Specific ticket coverage hours are not published in official documentation).
- `India_data_coverage`: `Not applicable` (First-party customer data platform).
- `local_availability`: `Cross-border SaaS (Foreign Entity)`.

#### H. Material Unknowns
- Native Indian WhatsApp Business API channel support without requiring external middleware or custom webhook configurations.

---

### 2.5 Category 5: Workflow Automation — Make (formerly Integromat)

#### A. Vendor Record (`vendors`)
- `vendor_id`: `ven_make`
- `vendor_name`: Celonis SE / Make
- `official_website`: `https://www.make.com`
- `headquarters_country`: Czech Republic / Germany (Prague / Munich)
- `company_type`: Subsidiary / Enterprise Software (Celonis SE)
- `vendor_status`: Active
- `source_reference`: `evd_make_identity_040`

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
- `API_status`: `Documented Public API` (`https://www.make.com/en/help/tools/make-api`)
- `free_plan_status`: `Available` (Free tier with 1,000 credits/month)
- `trial_status`: `Free Trial Available` (Core/Pro evaluation available)

#### C. Pricing Plans (`pricing_plans`)
*Source URL: `https://www.make.com/en/pricing` | Verification Date: 2026-11-11 | Evidence: `evd_make_pricing_041`*

| Plan Name | Listed Price | Currency | Billing Interval | Billing Basis | Min Seats | Annual Commitment | Tax Treatment | Pricing Status | Usage Limits & Key Entitlements |
|---|---|---|---|---|---|---|---|---|---|
| **Free** | 0 | USD | Monthly | Per Account | 1 | False | Not applicable | `Publicly listed` | 1,000 credits/mo, 100 MB data transfer, 2 active scenarios, 15-min minimum scheduling interval |
| **Core** | 12 | USD | Monthly | Per Account | 1 | False | Exclusive | `Publicly listed` | 10,000 credits/mo, unlimited active scenarios, 1-min minimum interval |
| **Pro** | 21 | USD | Monthly | Per Account | 1 | False | Exclusive | `Publicly listed` | 10,000 credits/mo, custom variables, scenario execution search, priority execution |
| **Teams** | 38 | USD | Monthly | Per Account | 1 | False | Exclusive | `Publicly listed` | 10,000 credits/mo, team roles, shared scenarios across team members |
| **Enterprise** | Null | USD | Annual | Per Account | Custom | True | Exclusive | `Custom / quote-based` | Custom credit volume, dedicated infrastructure, enterprise SLA |

*Annual Billing Option:* Core $9/mo ($108/yr), Pro $16/mo ($192/yr), Teams $29/mo ($348/yr). Additional credits available in 10,000-credit increments.

#### D. Feature & Usage Limitations
*Source URL: `https://www.make.com/en/pricing` | Verification Date: 2026-11-11 | Evidence: `evd_make_limits_042`*
- Make measures platform consumption in **credits** (formerly termed operations). Each module action within an executed scenario consumes credits.
- Free tier enforces a minimum 15-minute polling interval for scheduled triggers and caps data transfer at 100 MB.
- High-volume webhook scenarios require error-handling directives to prevent scenario deactivation on unhandled payload errors.

#### E. Integration & API Evidence (`integrations`)
- `int_make_apps`: Over 1,500 pre-built application connectors (Google Workspace, Slack, HubSpot, Salesforce, Zoho). (`evd_make_pricing_041`)
- `int_make_http`: Built-in generic HTTP/REST module enabling direct authenticated API requests to any third-party system. (`evd_make_pricing_041`)
- `int_make_api`: Official Make REST API (`https://www.make.com/en/help/tools/make-api`) for programmatic scenario management. (`evd_make_api_043`)

#### F. India-Market Suitability (`india_suitability`)
- `INR_billing_status`: `unknown` (Pricing listed in USD/EUR via international credit card; domestic INR gateway unconfirmed in public documents). (`evd_make_india_044`)
- `GST_invoice_status`: `unknown` (European/US entity; public documentation does not confirm domestic Indian GSTIN invoices). (`evd_make_india_044`)
- `support_region`: `Europe / US`
- `support_hours`: `unknown` (Specific IST coverage hours are not published on public pricing pages).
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
- `source_reference`: `evd_posthog_identity_050`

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
- `free_plan_status`: `Available` (Generous free monthly usage tier across all products)
- `trial_status`: `Not Applicable` (Perpetual usage-based model with free allowance)

#### C. Modular Product Pricing & Rate Structure (`pricing_plans`)
*Source URLs: `https://posthog.com/pricing`, `https://posthog.com/docs/billing/what-you-pay-for-per-event`, `https://posthog.com/docs/data/anonymous-vs-identified-events` | Verification Date: 2026-11-11 | Evidence: `evd_posthog_pricing_051`, `evd_posthog_billing_055`, `evd_posthog_anon_056`*

PostHog operates on a **product-specific usage-based pricing model** where each platform capability features its own dedicated monthly free allowance that resets on the 1st of every month.

##### 1. Monthly Free Allowances by Product Module
| Product Module | Free Tier Monthly Allowance | Usage Billing Unit | Post-Free Tier Pricing Structure | Pricing Status |
|---|---|---|---|---|
| **Product Analytics** | 1,000,000 events/mo | Per captured event | Graduated volume tiers (detailed below). Free tier applies to first 1M events. | `Publicly listed` |
| **Session Replay** | 5,000 recordings/mo | Per captured recording | Graduated volume-tiered rates per session recorded post-free tier. | `Publicly listed` |
| **Feature Flags & Experiments** | 1,000,000 requests/mo | Per evaluation request | $0.0001 per evaluation request post-free tier. | `Publicly listed` |
| **Error Tracking** | 100,000 exceptions/mo | Per captured exception | Usage-based graduated rates post-free tier. | `Publicly listed` |
| **Surveys** | 1,500 responses/mo | Per survey response | Usage-based rates post-free tier. | `Publicly listed` |
| **Data Pipelines / Sources** | 1,000,000 synced rows/mo | Per synced row | Usage-based graduated rates post-free tier. | `Publicly listed` |
| **Platform Packages** | N/A | Organization contract | Custom / quote-based: adds SAML/SSO, audit logs, custom roles, project permissions, and dedicated support. | `Custom / quote-based` |

##### 2. Product Analytics: Anonymous Events Published Rate Table
*Source: `https://posthog.com/docs/billing/what-you-pay-for-per-event` | Date Checked: 2026-11-11 | Evidence: `evd_posthog_billing_055`*

For anonymous events (events that do not carry a person profile or identified distinct user identity):

| Monthly Event Volume Band | Published Rate per Event | Cumulative Band Subtotal |
|---|---|---|
| First 1,000,000 events | **$0.0000000** / event (Free Tier) | $0.00 |
| 1,000,000 – 2,000,000 events | **$0.0000500** / event | $50.00 for this 1M block |
| 2,000,000 – 15,000,000 events | **$0.0000343** / event | $445.90 for this 13M block |
| 15,000,000 – 50,000,000 events | **$0.0000295** / event | $1,032.50 for this 35M block |
| 50,000,000 – 100,000,000 events | **$0.0000218** / event | $1,090.00 for this 50M block |
| 100,000,000 – 250,000,000 events | **$0.0000150** / event | $2,250.00 for this 150M block |
| 250,000,000+ events | **$0.0000090** / event | Volume-discounted endpoint rate |

##### 3. Identified Events & Person-Profile Charges Analysis
*Sources: `https://posthog.com/docs/data/anonymous-vs-identified-events`, `https://posthog.com/docs/billing/what-you-pay-for-per-event` | Date Checked: 2026-11-11 | Evidence: `evd_posthog_anon_056`*

- **Pricing Structure & Nature of Charge:** Identified events (events carrying an identified distinct user ID or person properties) incur a person-profile processing fee on top of the base event rate. Official documentation emphasizes that *"due to the reduced cost of processing them, anonymous events can be up to 4x cheaper than identified ones."*
- **Exact Numeric Rate Status:** `unknown`
- **Explicit Source Limitation:** While the conceptual model and 4x cost delta are explicitly documented, the exact numerical tier table for the additional person-profile charge is calculated dynamically via interactive client-side calculator components on `posthog.com/pricing` and is not statically published in official text rate tables. In strict compliance with GeekyGadgets editorial standards, numerical rates are not inferred, extrapolated, or combined into an ambiguous composite figure.
- **Cost-Optimization Control:** PostHog client SDKs provide the `person_profiles: 'identified_only'` configuration (the default in modern Web SDK releases) so that anonymous marketing website traffic does not generate person profiles, restricting person-profile charges strictly to authenticated logged-in sessions.

##### 4. Monthly Billing Units, Volume Discounts & Restrictions
- **Billing Interval & Units:** Usage is calculated monthly per event captured; free allowances reset on the 1st of every calendar month.
- **Volume Discounts:** Volume tiers are automatically graduated; marginal pricing decreases progressively from $0.0000500 down to $0.0000090 per event as volume scales.
- **Mandatory Billing Limits & Drop Rules:** PostHog allows organizations to set hard monthly billing limits per module. Once reached, ingestion triggers drop rules rather than generating unanticipated overage invoices (`evd_posthog_limits_052`).
- **Data Storage & Query Inclusions:** Event data storage and unlimited querying/reporting inside the PostHog platform are included at zero extra cost ($0 seat fees, $0 per-query fees).

#### D. Feature & Usage Limitations
*Source URL: `https://posthog.com/pricing` | Verification Date: 2026-11-11 | Evidence: `evd_posthog_limits_052`*
- Usage-based costs can surge without strict client-side event filtering; PostHog allows users to set mandatory billing limits per product so unexpected spikes trigger drop rules rather than surprise bills.
- Cloud hosting regions are limited to US Cloud (Virginia, AWS us-east-1) and EU Cloud (Frankfurt, AWS eu-central-1) per official data residency documentation (`evd_posthog_residency_057`). No domestic Indian cloud region is available.
- Self-hosted production Kubernetes deployments are officially deprecated; self-hosting is restricted to single-instance hobby setups.

#### E. Integration & API Evidence (`integrations`)
- `int_posthog_cdp`: Native destinations for data warehouses (BigQuery, Snowflake, S3) and CDPs (Segment, RudderStack). (`evd_posthog_api_053`)
- `int_posthog_api`: Public REST API (`https://posthog.com/docs/api`) for capturing events, querying trends, and managing flags. (`evd_posthog_api_053`)
- `int_posthog_sdks`: Official client SDKs for Web (JS), React, Node.js, Python, iOS, Android, Go. (`evd_posthog_api_053`)

#### F. India-Market Suitability (`india_suitability`)
- `INR_billing_status`: `unknown` (Billed in USD via Stripe credit card; public documentation does not confirm domestic INR gateway). (`evd_posthog_india_054`)
- `GST_invoice_status`: `unknown` (US corporate entity; Indian GSTIN invoice availability unconfirmed in public documents). (`evd_posthog_india_054`)
- `support_region`: `Global / Distributed`
- `support_hours`: `unknown` (Community and email ticket support; specific coverage hours not published).
- `India_data_coverage`: `Not applicable` (Analytics software).
- `local_availability`: `Cross-border SaaS (Foreign Entity)` (PostHog, Inc.).

#### G. Material Unknowns
- Wire transfer payment options and tax deduction at source (TDS) compliance under Section 195 of the Indian Income Tax Act for Indian corporate entities.

---

## 3. Technology Adoption Signals & Engineering References

In accordance with Section 10 of the remediation guidelines, external buyer/customer adoption signals are **strictly separated from internal vendor engineering references** to ensure accurate, uninflated signal counts.

```
┌─────────────────────────────────────────────────────────────┬────────┐
│ Evidence Category                                           │ Count  │
├─────────────────────────────────────────────────────────────┼────────┤
│ Genuine Public Customer Adoption Signals (External Buyers)  │ 1      │
│ Vendor Engineering Implementation References (Internal Arch)│ 1      │
│ Documented Candidate Signal Removals (Failed Verification)   │ 3      │
└─────────────────────────────────────────────────────────────┴────────┘
```

---

### 3.1 Genuine Public Customer Adoption Signals (Count: 1)

#### Signal 1: Official Customer Case Study — Livestorm deploying Customer.io
- **`signal_id`:** `sig_customerio_livestorm_001`
- **`organisation_name`:** Livestorm Inc. (B2B Video Engagement SaaS)
- **`organisation_website`:** `https://livestorm.co`
- **`signal_type`:** `Vendor-reported customer`
- **`product_name`:** Customer.io Journeys
- **`product_category`:** `Marketing Automation and ABM`
- **`source_url`:** `https://customer.io/learn/case-studies/livestorm`
- **`source_date`:** 2024-09-24 (Modified: 2026-11-10)
- **`observation_date`:** 2026-11-11
- **`confidence`:** `Medium` (Vendor-authored case study)
- **`publication_status`:** `Public with caveat`
- **`evidence_reference`:** `evd_signal_livestorm_060`
- **Evidentiary Scope:**
  - *What it establishes:* Livestorm's growth team publicly documented using Customer.io Journeys and its visual workflow builder to orchestrate automated onboarding email messaging and reduce trial user churn.
  - *What it does NOT establish:* It does **not** prove current contract tier, total monthly email volume, or whether Livestorm supplements Customer.io with other delivery platforms. *(Note: The previously claimed Twilio Segment integration was removed as it was not explicitly established in the primary case study text).*

---

### 3.2 Vendor Engineering Implementation References (Count: 1)

#### Reference 1: Technical Architecture Write-up — PostHog ClickHouse OLAP Architecture
- **`reference_id`:** `ref_posthog_tech_arch_001`
- **`organisation_name`:** PostHog, Inc.
- **`organisation_website`:** `https://posthog.com`
- **`classification`:** `Vendor engineering reference` *(Excluded from customer adoption count)*
- **`product_name`:** PostHog & ClickHouse
- **`product_category`:** `Analytics and Attribution`
- **`source_url`:** `https://posthog.com/blog/clickhouse-vs-postgres`
- **`source_date`:** 2022-10-28
- **`observation_date`:** 2026-11-11
- **`confidence`:** `High` (Direct public engineering write-up)
- **`publication_status`:** `Approved for publication`
- **`evidence_reference`:** `evd_signal_posthog_arch_061`
- **Evidentiary Scope:**
  - *What it establishes:* Direct official engineering documentation authored by PostHog engineer Mathew Pregasen detailing the technical architecture and rationale for migrating PostHog's event storage from PostgreSQL to ClickHouse to support scalable OLAP analytical queries.
  - *What it does NOT establish:* It does **not** disclose external customer adoption, enterprise contract values, or third-party client usage.

---

### 3.3 Audit of Removed Candidate Signals (Count: 3)

The following three previously reported signals have been **formally removed** from the dataset due to evidentiary gaps:

1. **Chargebee Inc. Hiring Signal (`sig_chargebee_revops_001`):**  
   - *Status:* **REMOVED.**  
   - *Reason:* Sourced from generic ATS landing page (`https://boards.greenhouse.io/chargebee`) without a persistent, individual verified job posting URL. Under GeekyGadgets standards, a generic career page does not establish a verified tool requirement.
2. **BrowserStack Hiring Signal (`sig_browserstack_growth_002`):**  
   - *Status:* **REMOVED.**  
   - *Reason:* Sourced from generic careers page (`https://www.browserstack.com/careers`) without an active, verified posting link establishing the claimed Customer.io and PostHog competencies.
3. **Purolator India Customer Story (`sig_zoho_purolator_003`):**  
   - *Status:* **REMOVED.**  
   - *Reason:* The cited vendor URL (`https://www.zoho.com/crm/customers/purolator-customer-story.html`) returned HTTP 404, and the entity relationship between Purolator India and MAHLE Aftermarket India was an unverified assumption.

---

## 4. Evidence Sources Register (`evidence_sources`)

The register below catalogs every unique source document referenced by the Evidence Ledger. Every source hostname exists in [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md) (either as a registered source hostname or approved subdomain mapping), and permission statuses are identical.

| `source_id` | `hostname` | `source_category` | `exact_source_url` | `accessed_on` | `source_permission_status` |
|---|---|---|---|---|---|
| `src_zoho_terms` | `www.zoho.com` | Official Vendor Info | `https://www.zoho.com/terms.html` | 2026-11-11 | `approved_manual_only` |
| `src_zoho_pricing` | `www.zoho.com` | Official Vendor Info | `https://www.zoho.com/crm/zohocrm-pricing.html` | 2026-11-11 | `approved_manual_only` |
| `src_zoho_support` | `www.zoho.com` | Official Vendor Info | `https://www.zoho.com/crm/support-plans.html` | 2026-11-11 | `approved_manual_only` |
| `src_zoho_security` | `www.zoho.com` | Official Vendor Info | `https://www.zoho.com/security.html` | 2026-11-11 | `approved_manual_only` |
| `src_zoho_api_docs` | `www.zoho.com` | Official Vendor Info | `https://www.zoho.com/crm/developer/docs/api/v6/` | 2026-11-11 | `approved_manual_only` |
| `src_zoho_product` | `www.zoho.com` | Official Vendor Info | `https://www.zoho.com/crm/` | 2026-11-11 | `approved_manual_only` |
| `src_apollo_terms` | `www.apollo.io` | Official Vendor Info | `https://www.apollo.io/terms` | 2026-11-11 | `approved_manual_only` |
| `src_apollo_pricing` | `www.apollo.io` | Official Vendor Info | `https://www.apollo.io/pricing` | 2026-11-11 | `approved_manual_only` |
| `src_apollo_api_docs` | `docs.apollo.io` | Official Vendor Info | `https://docs.apollo.io/` | 2026-11-11 | `approved_manual_only` |
| `src_apollo_product` | `www.apollo.io` | Official Vendor Info | `https://www.apollo.io/` | 2026-11-11 | `approved_manual_only` |
| `src_smartlead_terms` | `www.smartlead.ai` | Official Vendor Info | `https://www.smartlead.ai/new-terms-and-conditions` | 2026-11-11 | `approved_manual_only` |
| `src_smartlead_pricing` | `www.smartlead.ai` | Official Vendor Info | `https://www.smartlead.ai/pricing` | 2026-11-11 | `approved_manual_only` |
| `src_smartlead_faq` | `www.smartlead.ai` | Official Vendor Info | `https://www.smartlead.ai/faq` | 2026-11-11 | `approved_manual_only` |
| `src_smartlead_api_docs`| `api.smartlead.ai` | Official Vendor Info | `https://api.smartlead.ai/reference/` | 2026-11-11 | `approved_manual_only` |
| `src_customerio_terms` | `customer.io` | Official Vendor Info | `https://customer.io/legal/terms-of-service/` | 2026-11-11 | `approved_manual_only` |
| `src_customerio_pricing` | `customer.io` | Official Vendor Info | `https://customer.io/pricing/` | 2026-11-11 | `approved_manual_only` |
| `src_customerio_api_docs`| `customer.io` | Official Vendor Info | `https://customer.io/docs/api/` | 2026-11-11 | `approved_manual_only` |
| `src_customerio_case_study`| `customer.io` | Public Adoption Signal | `https://customer.io/learn/case-studies/livestorm` | 2026-11-11 | `approved_manual_only` |
| `src_make_terms` | `www.make.com` | Official Vendor Info | `https://www.make.com/terms-and-conditions` | 2026-11-11 | `approved_manual_only` |
| `src_make_pricing` | `www.make.com` | Official Vendor Info | `https://www.make.com/en/pricing` | 2026-11-11 | `approved_manual_only` |
| `src_make_api_docs` | `www.make.com` | Official Vendor Info | `https://www.make.com/en/help/tools/make-api` | 2026-11-11 | `approved_manual_only` |
| `src_posthog_terms` | `posthog.com` | Official Vendor Info | `https://posthog.com/terms` | 2026-11-11 | `approved_manual_only` |
| `src_posthog_pricing` | `posthog.com` | Official Vendor Info | `https://posthog.com/pricing` | 2026-11-11 | `approved_manual_only` |
| `src_posthog_billing_docs`| `posthog.com` | Official Vendor Info | `https://posthog.com/docs/billing/what-you-pay-for-per-event` | 2026-11-11 | `approved_manual_only` |
| `src_posthog_anon_events` | `posthog.com` | Official Vendor Info | `https://posthog.com/docs/data/anonymous-vs-identified-events` | 2026-11-11 | `approved_manual_only` |
| `src_posthog_residency` | `posthog.com` | Official Vendor Info | `https://posthog.com/docs/privacy/data-residency` | 2026-11-11 | `approved_manual_only` |
| `src_posthog_api_docs` | `posthog.com` | Official Vendor Info | `https://posthog.com/docs/api` | 2026-11-11 | `approved_manual_only` |
| `src_posthog_arch_blog` | `posthog.com` | Official Vendor Info | `https://posthog.com/blog/clickhouse-vs-postgres` | 2026-11-11 | `approved_manual_only` |

---

## 5. Structured Evidence Ledger (`fact_evidence`)

Every material claim in this document is backed by a specific evidence record below. All rows conform strictly to the canonical enums defined in [`docs/RESEARCH_DATA_DICTIONARY.md`](./RESEARCH_DATA_DICTIONARY.md).

| `evidence_id` | `entity_type` | `entity_id` | `field_name` | `claim_value` | `claim_type` | `source_id` | `evidence_excerpt` | `verified_at` | `confidence` | `publication_status` |
|---|---|---|---|---|---|---|---|---|---|---|
| `evd_zoho_identity_001` | Vendor | `ven_zoho` | `headquarters_country` | India (Chennai, TN) | `corporate_identity` | `src_zoho_terms` | Zoho Corporation Private Limited registered in Chennai, Tamil Nadu, India. | 2026-11-11 | High | Approved for publication |
| `evd_zoho_pricing_002` | Pricing | `prod_zoho_crm` | `listed_price` | ₹800–₹2,600/user/mo | `pricing_fact` | `src_zoho_pricing` | Standard ₹800, Pro ₹1,400, Enterprise ₹2,400, Ultimate ₹2,600 billed annually (18% GST extra). | 2026-11-11 | High | Approved for publication |
| `evd_zoho_support_003` | Product | `prod_zoho_crm` | `support_hours` | 8x5 Classic (Included); 24x5 Premium; 24x7 Enterprise (min 50 users) | `support_sla` | `src_zoho_support` | Classic support is 8x5 business hours default; Premium is 24x5 (+20%); Enterprise is 24x7 (+25%, min 50 licenses). | 2026-11-11 | High | Approved for publication |
| `evd_zoho_api_004` | Product | `prod_zoho_crm` | `API_status` | Documented Public API v6 | `technical_specification` | `src_zoho_api_docs` | REST API v6 documentation with OAuth 2.0 and daily rolling credit quotas. | 2026-11-11 | High | Approved for publication |
| `evd_zoho_tax_005` | IndiaSuitability | `prod_zoho_crm` | `GST_invoice_status` | `confirmed` | `regional_billing` | `src_zoho_pricing` | Direct domestic GST invoice with GSTIN input field; domestic payment methods accepted. | 2026-11-11 | High | Approved for publication |
| `evd_zoho_int_006` | Integration | `prod_zoho_crm` | `native_integrations` | Google Workspace, M365 | `integration_evidence` | `src_zoho_product` | Native bidirectional calendar and email synchronization verified in official docs. | 2026-11-11 | High | Approved for publication |
| `evd_zoho_int_007` | Integration | `prod_zoho_crm` | `third_party_apps` | Make, Zapier | `integration_evidence` | `src_make_pricing` | Verified official Make connector with webhook triggers and action modules. | 2026-11-11 | High | Approved for publication |
| `evd_zoho_security_008`| IndiaSuitability | `prod_zoho_crm` | `India_data_coverage` | High (Domestic Data Centers) | `technical_specification` | `src_zoho_security` | Zoho operates domestic data centers in Chennai and Mumbai, India for domestic data residency. | 2026-11-11 | High | Approved for publication |
| `evd_apollo_identity_010`| Vendor | `ven_apollo` | `headquarters_country` | United States (SF, CA) | `corporate_identity` | `src_apollo_terms` | Delaware corporate entity ZenProspect, Inc. dba Apollo.io in San Francisco, CA. | 2026-11-11 | High | Approved for publication |
| `evd_apollo_pricing_011` | Pricing | `prod_apollo` | `listed_price` | Free ($0), $49, $79, $119 | `pricing_fact` | `src_apollo_pricing` | Free (900 credits/yr granted monthly), Basic $49/mo, Pro $79/mo, Org $119/mo (min 3 seats) billed annually. | 2026-11-11 | High | Approved for publication |
| `evd_apollo_limits_012` | Product | `prod_apollo` | `usage_limits` | Platform credits currency; Fair Use | `capability_statement` | `src_apollo_pricing` | Credits are platform currency for email, mobile, AI; reset monthly; export caps apply. | 2026-11-11 | High | Approved for publication |
| `evd_apollo_int_013` | Integration | `prod_apollo` | `target_product` | HubSpot, Salesforce | `integration_evidence` | `src_apollo_product` | Documented native bidirectional CRM sync for contacts, leads, and engagement events. | 2026-11-11 | High | Approved for publication |
| `evd_apollo_api_014` | Product | `prod_apollo` | `API_status` | Documented Public API | `technical_specification` | `src_apollo_api_docs` | Official REST API for contact search, person enrichment, and account search. | 2026-11-11 | High | Approved for publication |
| `evd_apollo_india_015` | IndiaSuitability | `prod_apollo` | `INR_billing_status` | `unknown` | `regional_billing` | `src_apollo_pricing` | USD billing published; domestic INR gateway and Indian GSTIN unconfirmed in public docs. | 2026-11-11 | High | Approved for publication |
| `evd_smartlead_identity_020`| Vendor | `ven_smartlead` | `headquarters_country` | Australia | `corporate_identity` | `src_smartlead_terms` | Service owned and operated by 521 Products Pty Ltd (Smartlead), governed by laws of Australia. | 2026-11-11 | High | Approved for publication |
| `evd_smartlead_pricing_021` | Pricing | `prod_smartlead` | `listed_price` | $39, $94, $174, $379 | `pricing_fact` | `src_smartlead_pricing` | Base $39, Pro $94, Unlimited Smart $174, Unlimited Prime $379/mo (annual saves ~17%). | 2026-11-11 | High | Approved for publication |
| `evd_smartlead_limits_022` | Product | `prod_smartlead` | `usage_limits` | Lead credits vs email sends | `capability_statement` | `src_smartlead_faq` | Separate lead counters and send counters; webhooks on Pro+; unlimited mailboxes on all plans. | 2026-11-11 | High | Approved for publication |
| `evd_smartlead_api_023` | Product | `prod_smartlead` | `API_status` | Documented Public API | `technical_specification` | `src_smartlead_api_docs`| ReadMe-hosted REST API reference for campaigns, leads, and analytics. | 2026-11-11 | High | Approved for publication |
| `evd_smartlead_india_024` | IndiaSuitability | `prod_smartlead` | `GST_invoice_status` | `unknown` | `regional_billing` | `src_smartlead_pricing` | USD billing published; Indian GST invoice unconfirmed in public documentation. | 2026-11-11 | High | Approved for publication |
| `evd_customerio_identity_030`| Vendor | `ven_customer_io` | `headquarters_country` | United States (OR) | `corporate_identity` | `src_customerio_terms` | Peaberry Software, Inc. dba Customer.io registered in Beaverton, Oregon. | 2026-11-11 | High | Approved for publication |
| `evd_customerio_pricing_031` | Pricing | `prod_customer_io` | `listed_price` | Essentials $100/mo, Premium $1,000/mo | `pricing_fact` | `src_customerio_pricing` | Essentials starts at $100/mo (5k profiles); Premium starts at $1,000/mo (yearly commitment). | 2026-11-11 | High | Approved for publication |
| `evd_customerio_limits_032` | Product | `prod_customer_io` | `usage_limits` | Profiles and object types | `capability_statement` | `src_customerio_pricing` | Essentials includes 5k profiles, 1M emails/mo, 2 object types; Premium adds custom volumes. | 2026-11-11 | High | Approved for publication |
| `evd_customerio_api_033` | Product | `prod_customer_io` | `API_status` | Documented Track & App APIs | `technical_specification` | `src_customerio_api_docs`| Track API for user events; App API for exports and campaigns. | 2026-11-11 | High | Approved for publication |
| `evd_customerio_india_034` | IndiaSuitability | `prod_customer_io` | `INR_billing_status` | `unknown` | `regional_billing` | `src_customerio_pricing` | Cross-border USD billing; domestic INR gateway unconfirmed in public documentation. | 2026-11-11 | High | Approved for publication |
| `evd_make_identity_040` | Vendor | `ven_make` | `headquarters_country` | Czech Republic / Germany | `corporate_identity` | `src_make_terms` | Celonis SE / Make corporate registration in Prague and Munich. | 2026-11-11 | High | Approved for publication |
| `evd_make_pricing_041` | Pricing | `prod_make` | `listed_price` | Free ($0), $12, $21, $38 | `pricing_fact` | `src_make_pricing` | Free 1k credits, Core $12 ($9 annual), Pro $21 ($16 annual), Teams $38 ($29 annual) for 10k credits/mo. | 2026-11-11 | High | Approved for publication |
| `evd_make_limits_042` | Product | `prod_make` | `usage_limits` | Credits currency; intervals | `capability_statement` | `src_make_pricing` | Credits consumed per module; Free tier has 15-min interval; paid plans have 1-min interval. | 2026-11-11 | High | Approved for publication |
| `evd_make_api_043` | Product | `prod_make` | `API_status` | Documented Public API | `technical_specification` | `src_make_api_docs` | Make REST API for managing scenarios and executions programmatically. | 2026-11-11 | High | Approved for publication |
| `evd_make_india_044` | IndiaSuitability | `prod_make` | `INR_billing_status` | `unknown` | `regional_billing` | `src_make_pricing` | Billed in USD/EUR; domestic Indian payment methods unconfirmed in public documents. | 2026-11-11 | High | Approved for publication |
| `evd_posthog_identity_050` | Vendor | `ven_posthog` | `headquarters_country` | United States (SF, CA) | `corporate_identity` | `src_posthog_terms` | Delaware corporate entity PostHog, Inc. in San Francisco, CA. | 2026-11-11 | High | Approved for publication |
| `evd_posthog_pricing_051` | Pricing | `prod_posthog` | `listed_price` | Free allowances + usage-based | `pricing_fact` | `src_posthog_pricing` | 1M free events/mo, 5k free replays/mo, 1M free flag requests/mo; usage-based thereafter. | 2026-11-11 | High | Approved for publication |
| `evd_posthog_limits_052` | Product | `prod_posthog` | `usage_limits` | Billing limits & drop rules | `capability_statement` | `src_posthog_pricing` | Configurable billing caps per product prevent unexpected bills. | 2026-11-11 | High | Approved for publication |
| `evd_posthog_api_053` | Product | `prod_posthog` | `API_status` | Documented REST API & SDKs | `technical_specification` | `src_posthog_api_docs` | Comprehensive open REST API and client SDKs (JS, Python, React, Node, iOS, Android). | 2026-11-11 | High | Approved for publication |
| `evd_posthog_india_054` | IndiaSuitability | `prod_posthog` | `GST_invoice_status` | `unknown` | `regional_billing` | `src_posthog_pricing` | USD billing via Stripe; Indian GSTIN invoice unconfirmed without direct inquiry. | 2026-11-11 | High | Approved for publication |
| `evd_posthog_billing_055`| Pricing | `prod_posthog` | `pricing_structure` | Graduated volume tiers | `pricing_fact` | `src_posthog_billing_docs`| Event pricing covers ingestion, storage, querying; volume reductions apply as events scale. | 2026-11-11 | High | Approved for publication |
| `evd_posthog_anon_056` | Pricing | `prod_posthog` | `anonymous_event_pricing` | Up to 4x cheaper; profile rate unknown | `pricing_fact` | `src_posthog_anon_events` | Anonymous events up to 4x cheaper without person profiles; exact numeric profile rate dynamically rendered (unknown). | 2026-11-11 | High | Approved for publication |
| `evd_posthog_residency_057`| Product | `prod_posthog` | `hosting_regions` | US Cloud & EU Cloud | `technical_specification` | `src_posthog_residency` | Official hosting regions: US Cloud (Virginia, AWS us-east-1) and EU Cloud (Frankfurt, AWS eu-central-1). | 2026-11-11 | High | Approved for publication |
| `evd_signal_livestorm_060` | PublicSignal | `sig_customerio_livestorm_001` | `customer_deployment` | Livestorm deploying Customer.io | `customer_reference` | `src_customerio_case_study`| Customer case study detailing use of visual workflow builder for onboarding & churn reduction. | 2026-11-11 | Medium | Public with caveat |
| `evd_signal_posthog_arch_061`| PublicSignal | `ref_posthog_tech_arch_001` | `architecture_reference` | PostHog ClickHouse OLAP migration | `vendor_engineering_reference`| `src_posthog_arch_blog`| Official engineering article by Mathew Pregasen on architectural migration to ClickHouse. | 2026-11-11 | High | Approved for publication |

---

## 6. Evaluation of the Future Data-Acquisition Approach

Based on the research conducted across the source register, data dictionary, and sample dataset, this section evaluates the operational and commercial viability of data acquisition for GeekyGadgets Intelligence.

### 6.1 Suitable Source Categories for Manual Research
- **Category A (Official Vendor Information):** Highly suitable. Human researchers can navigate dynamic pricing calculators, locate terms of service nuances, verify support SLA tiers, and accurately capture complex plan entitlements with zero risk of crawl failure.
- **Category B (Public Adoption Signals):** Suitable for verified case studies and specific engineering articles. General career board scanning is inefficient manually without exact job requisitions.
- **Category C (Public Buyer-Pain Discussions):** Exclusively suitable for qualitative manual synthesis. Human interpretation is required to distinguish genuine workflow failure modes from user misconfiguration.

### 6.2 Hostnames Permitting Automated Extraction
- **Zero Hostnames Approved for Automated Extraction:** In accordance with the reconciled source register in [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md), **no source hostname holds an affirmative automated extraction licence**. All 20 hostnames require manual inspection, API licensing, or are contractually prohibited from scraping.
- **Remediation Boundary:** In accordance with product policy, **zero automated extraction code will be built or run during Phase 1.1**.

### 6.3 Domains Requiring Official API Access or Commercial Licences
- **`github.com`:** Requires GitHub API Personal Access Tokens / OAuth with strict adherence to 5,000 req/hr rate limits; web scraping of HTML is prohibited.
- **`www.reddit.com`:** Requires an approved Reddit Data API commercial developer agreement.
- **Applicant Tracking Systems (`boards.greenhouse.io`, `jobs.lever.co`):** Require official employer feed partnerships for automated ingestion.

### 6.4 Excluded Domains (Prohibited)
- **`www.linkedin.com`:** Strictly excluded (Section 8.2 of User Agreement; aggressive IP blocking, legal risk).
- **`www.g2.com`:** Strictly excluded (Section 8 of Terms of Use bans crawling/scraping; Cloudflare Turnstile bot management).
- **`www.capterra.com`:** Strictly excluded (Terms forbid automated data harvesting).
- **`www.trustradius.com`:** Strictly excluded (Terms prohibit scraping and scoring republication).
- **Search Engine Result Pages (SERPs):** Automated querying prohibited.

### 6.5 Consistently Collectible Fields
- Canonical product brand names, official URLs, and positioning statements.
- Publicly published subscription plan names, listed prices, and billing intervals.
- Documented feature allowances and credit units (e.g. Apollo credits, Make credits).
- Official developer documentation URLs and public API availability.

### 6.6 Fields Requiring Mandatory Manual Verification
- **Support SLA Coverage:** As demonstrated in the Zoho CRM audit, vendors frequently package 24x5 or 24x7 support as premium paid add-ons with user licence minimums (e.g. Zoho Enterprise support requires min 50 licenses) rather than default entitlements.
- **India Billing & GST Invoicing:** Establishing whether a foreign SaaS vendor provides a valid Indian GSTIN tax invoice requires direct checkout flow inspection or vendor procurement inquiry.
- **Fair Use & Throttling Clauses:** "Unlimited" email or contact allowances invariably conceal daily velocity caps documented only in acceptable use policies.

### 6.7 Volatility & Maintenance Assumptions
*(Note: The following numbers represent **internal planning hypotheses and working estimates** for GeekyGadgets operational planning, not empirical market benchmarks).*

- **Hypothesis on Pricing Volatility:** Self-serve SaaS pricing tables and packaging structures typically undergo adjustments approximately every 6–9 months (based on typical startup product packaging cycles).
- **Hypothesis on Signal Shelf-Life:** Job postings generally remain open for approximately 30–60 days before being filled or closed.
- **Internal Planning Estimate for 30 Profiles:**
  - Initial profiling: ~2.5 researcher hours per product = ~75 total hours. *(Assumption: 45 mins reviewing pricing/packaging tiers, 45 mins checking developer docs/APIs, 30 mins verifying corporate entity/billing, 30 mins drafting schema & evidence citations).*
  - Monthly maintenance: ~20 minutes per product/month = ~10 hours/month. *(Assumption: periodic review of pricing page diffs and major release notes).*
  - Scraping engineering hurdle: Building, testing, and maintaining custom DOM scrapers across 30 dynamic Next.js/React vendor sites would require ~40–60 engineering hours upfront plus ongoing breakage fixes.

### 6.8 Strategic Verdict: Viability of Scraping vs Manual Research for Initial 30 Products

> [!IMPORTANT]
> **Operational Verdict:**  
> **Automated scraping is NEITHER operationally efficient NOR commercially viable for the first 30 products.**

**Governing Policy:**
1. **100% Manual Research:** All profiling for the first 30 products will be conducted manually by human researchers using official primary sources.
2. **Automated Monitoring Deferred:** Automated change detection (e.g. hash-diffing pricing URLs) will only be evaluated after Phase 1 validation is completed and approved.
3. **No Web Scrapers Built:** No web scraper or crawler infrastructure will be developed in this remediation task or Phase 1.1.
