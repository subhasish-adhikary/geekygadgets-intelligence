# Research Data Dictionary & Schema Specification

**Document:** `docs/RESEARCH_DATA_DICTIONARY.md`  
**Phase:** Consolidated Research Schema (Phase 1.2.3 Batch 2 & Phase 1.3.2 Buyer-Pain Pilot)  
**Version:** 1.5.4 (Claim-Level Source Section Anchoring & Batch 5 Research Schema)  
**Date Established:** 13 November 2026  
**Last Updated:** 14 November 2026  
**Status:** Consolidated Canonical Research Data Dictionary (PR #12 additions accepted into main; PR #11 buyer-pain additions remain under review)  
**Scope:** Defines the minimum practical research data schema, entity structures, field definitions, allowed values, validation constraints, and evidence attribution standards for GeekyGadgets Intelligence.

---

## 1. Objectives & Architectural Principles

The GeekyGadgets Intelligence research data model is engineered to capture **factual, verifiable market and product intelligence** without collapsing distinct evidence tiers into unverified assumptions.

### 1.1 Core Principles
1. **Separation of Facts, Evidence, and Editorial Claims:** Vendor-stated claims, public signals, independently tested attributes, and editorial assessments reside in separate entities or explicit evidence tiers.
2. **Explicit Uncertainty Handling:** The schema strictly rejects boolean representations of uncertainty. Fields where data is absent or ambiguous must use discrete states (`confirmed`, `vendor-claimed`, `unknown`, `unavailable`, `not_applicable`).
3. **No Synthetic or Inferred Pricing:** Numeric prices must be captured in their original listed currency and billing basis. Converted estimates (e.g. converting a USD SaaS price into INR via current spot FX) must never masquerade as vendor-listed INR prices.
4. **No Composite "India-Fit" Score:** India-market suitability comprises discrete, independently verified operational vectors (INR billing, GST-compliant invoicing, IST support hours, local entity presence, local data coverage). It is never flattened into a single arbitrary score.
5. **Strict Zero-PII Policy:** Public adoption signals must record organisation-level signals only. Capturing employee names, individual email addresses, direct phone numbers, or candidate profiles is strictly forbidden.

---

## 2. Standardised Software Taxonomy

GeekyGadgets Intelligence enforces a strict **six-category taxonomy**. All products, signals, workflows, and comparisons must map to one primary category from this exact list. No competing top-level categories or arbitrary taxonomy splits are permitted.

| # | Standard Category Name | Slug | Scope & Core GTM Function |
|---|---|---|---|
| 1 | **CRM and Revenue Operations** | `crm-revenue-operations` | Core customer records, pipeline management, sales forecasting, RevOps automation, contract lifecycle, and revenue analytics. |
| 2 | **Prospecting and Enrichment** | `prospecting-enrichment` | B2B contact and account intelligence, firmographics, technographics, lead verification, email finding, and data hygiene. |
| 3 | **Sales Engagement and Outbound** | `sales-engagement-outbound` | Cold outreach infrastructure, multi-channel sequences (email, phone, LinkedIn tasks), deliverability warmup, dialers, and mailbox rotation. |
| 4 | **Marketing Automation and ABM** | `marketing-automation-abm` | Inbound lead nurturing, multi-channel customer journeys, behavioral triggers, email newsletters, landing page builders, account-based ads, and intent tracking. |
| 5 | **Workflow Automation** | `workflow-automation` | Low-code/no-code integration platforms (iPaaS), webhook orchestrators, data routing, event listeners, and API middleware connecting disparate GTM tools. |
| 6 | **Analytics and Attribution** | `analytics-attribution` | Product analytics, website event tracking, multi-touch revenue attribution, cohort retention, feature flags, session replay, and GTM dashboards. |

> [!IMPORTANT]
> **Taxonomy Governance:**  
> - Do **not** split "Prospecting and Enrichment" into separate top-level categories.  
> - Do **not** omit "Workflow Automation".  
> - Secondary tags (e.g. `Deliverability`, `Reverse-ETL`, `Lead-Scoring`, `Dialer`) may be used as capability descriptors, but they never replace the primary category.

---

## 3. Entity Specifications

The minimum research data schema spans seven entities:

```
  ┌──────────────┐          ┌──────────────┐
  │    Vendor    │◄──1:N────│   Product    │
  └──────────────┘          └──────┬───────┘
                                   │
         ┌─────────────────────────┼─────────────────────────┐
         │ 1:N                     │ 1:N                     │ 1:1
         ▼                         ▼                         ▼
  ┌──────────────┐          ┌──────────────┐          ┌───────────────────┐
  │   Pricing    │          │ Integration  │          │ India Suitability │
  └──────────────┘          └──────────────┘          └───────────────────┘
         ▲                         ▲                         ▲
         │                         │                         │
         └─────────────────┬───────┴─────────────────────────┘
                           │ 1:N (Evidence links)
                    ┌──────┴──────┐
                    │  Evidence   │◄──N:1─── Source Register Record
                    └─────────────┘
                           ▲
                           │ 1:N (Signal evidence)
                    ┌──────┴──────┐
                    │ Tech Signal │
                    └─────────────┘
```

---

### 3.1 Entity 1: Vendor (`vendors`)

Captures the legal and commercial entity that owns, develops, and contracts the software product.

| Field Name | Type | Required | Allowed Values / Format | Description & Validation Rules |
|---|---|---|---|---|
| `vendor_id` | String | Yes | `ven_[a-z0-9_]+` (e.g. `ven_zoho`) | Unique, human-readable vendor identifier. |
| `vendor_name` | String | Yes | Free text (e.g. "Zoho Corporation Pvt. Ltd.") | Full registered or public trade name of the corporate entity. |
| `official_website` | URL | Yes | `https://...` | Root corporate web domain. |
| `headquarters_country` | String | Yes | ISO 3166-1 alpha-2 or country name (e.g. `IN`, `US`, `CZ`) | Country of corporate registration and primary headquarters. |
| `company_type` | Enum | Yes | `Public`, `Private / VC-backed`, `Bootstrapped`, `Subsidiary`, `Non-profit` | Commercial ownership structure. |
| `vendor_status` | Enum | Yes | `Active`, `Acquired`, `Merged`, `Defunct` | Current operational status of the entity. |
| `associated_legal_entities` | Array<Object> | No | List of entity objects | Multi-entity corporate structures documented in public terms (e.g. parent, contracting, operating entities). Each object contains: `entity_name` (String), `jurisdiction` (String, e.g. "US", "IN"), `registered_address` (String \| null), `entity_role` (Enum: `Contracting entity`, `Operating entity`, `Parent company`, `Subsidiary`, `Undisclosed / Joint`), and `evidence_reference` (String, foreign key to `fact_evidence.evidence_id`). |
| `source_reference` | String | Yes | Foreign key to `evidence_id` | Documented source verifying corporate identity and legal jurisdiction. |

> [!NOTE]
> **Regional Contracting Entities & Geography Precision:**  
> Where a vendor publishes a regional contracting entities directory (e.g. Zoho Corporation at `https://www.zoho.com/legal/zoho-contracting-entities.html`), entries must accurately document specific jurisdictions without unsupported blanket aggregations:
> - `Zoho Corporation Private Limited`: India & Russian Federation.
> - `Zoho Corporation`: United States, Puerto Rico and US Minor Outlying Islands (governed by California law; do not use unsupported labels like "US & North America").
> - `Zoho Canada Corporation`: Canada & Caribbean.

---

### 3.2 Entity 2: Product (`products`)

Represents the specific software application, platform, or standalone cloud tool evaluated.

| Field Name | Type | Required | Allowed Values / Format | Description & Validation Rules |
|---|---|---|---|---|
| `product_id` | String | Yes | `prod_[a-z0-9_]+` (e.g. `prod_zoho_crm`) | Unique product identifier. |
| `vendor_id` | String | Yes | Foreign key to `vendors.vendor_id` | Identifier of the vendor providing this product. |
| `product_name` | String | Yes | Free text (e.g. "Zoho CRM") | Public commercial brand name of the software product. |
| `slug` | String | Yes | URL-safe lowercase kebab-case (`zoho-crm`) | Unique URL slug for application routing. |
| `primary_category` | Enum | Yes | One of the 6 standard categories | Must exactly match one of the 6 approved category names. |
| `secondary_category` | Array<String> | No | Valid capability slugs | Secondary tags describing specialized functions (e.g. `["lead-routing", "pipeline-analytics"]`). |
| `product_url` | URL | Yes | `https://...` | Canonical product landing page URL. |
| `product_description` | String | Yes | 150–400 characters | Concise, original synthesis of the product's core value proposition. No wholesale copying of marketing text. |
| `primary_use_cases` | Array<String> | Yes | Min 1, max 5 use cases | Concrete jobs-to-be-done supported by official product documentation. |
| `target_customer_segments` | Array<Enum> | Yes | `Early-stage Startup`, `Growth / Scaleup`, `Mid-Market`, `Enterprise`, `Agency` | Primary customer profile intended by product design and packaging. |
| `deployment_type` | Enum | Yes | `Cloud / SaaS`, `Self-hosted`, `Hybrid`, `Desktop App` | Infrastructure and hosting model. |
| `API_status` | Enum | Yes | `Documented Public API`, `Private / Partner API only`, `No API / Undocumented` | Availability of programmatic developer endpoints. |
| `free_plan_status` | Enum | Yes | `Available`, `Unavailable`, `Not Applicable` | Whether a perpetual free tier exists (separate from time-limited trials). |
| `trial_status` | Enum | Yes | `Free Trial Available`, `Credit Card Required Trial`, `No Trial`, `Unknown` | Availability and terms of self-serve evaluation trials. |
| `product_status` | Enum | Yes | `Active`, `Discontinued`, `Archived` | Operational product lifecycle status. Non-`Active` products (e.g. `Discontinued`) preserve historical research provenance but cannot be cleared or promoted as active public catalogue candidates. |

---

### 3.3 Entity 3: Pricing (`pricing_plans`)

Records structured, plan-level commercial packaging. Pricing facts must reflect primary vendor listings.

| Field Name | Type | Required | Allowed Values / Format | Description & Validation Rules |
|---|---|---|---|---|
| `pricing_id` | String | Yes | `prc_[a-z0-9_]+` (e.g. `prc_zoho_crm_standard`) | Unique pricing plan identifier. |
| `product_id` | String | Yes | Foreign key to `products.product_id` | Associated product. |
| `plan_name` | String | Yes | Free text (e.g. "Standard", "Growth", "Enterprise") | Commercial tier name as published by the vendor. |
| `listed_price` | Numeric | No | Decimal amount, or `null` if unlisted/custom | Numeric price figure. **Must be null if price is quote-based or unknown.** Never enter estimates. |
| `currency` | Enum | Yes | ISO 4217 code (`INR`, `USD`, `EUR`, `GBP`, `null`) | Currency in which the price is explicitly listed on official pricing pages. |
| `billing_interval` | Enum | Yes | `Monthly`, `Annual`, `Quarterly`, `Usage-based`, `One-time`, `Not applicable` | Invoicing frequency. If an annual discount exists, record both as separate plan records. |
| `billing_basis` | Enum | Yes | `Per User / Per Seat`, `Per Account`, `Per Volume / Usage Metric`, `Flat Rate`, `Custom` | Dimension of charging (e.g. per active user, per 1,000 email credits, per 10k operations). |
| `minimum_seats` | Integer \| null | No | Positive integer $\ge 1$, or `null` if undisclosed / not documented | Mandatory seat minimums required to purchase the plan. Must be `null` unless the vendor explicitly documents a mandatory purchase minimum quantity of seats. Unlimited-seat plans, credit/volume-based plans, and unstated per-seat plans must have `minimum_seats = null`. Do not assume a default of 1. |
| `usage_limits` | String | No | Free text (e.g. "100,000 operations/month", "5,000 active contacts") | Documented quantitative operational allowances included in base tier. |
| `annual_commitment` | Boolean | Yes | `true`, `false`, `null` | Whether an upfront annual contract commitment is mandatory. |
| `tax_treatment` | Enum | Yes | `Tax Exclusive`, `Tax Inclusive`, `GST Documented / Added at Checkout`, `Unknown` | How tax/VAT/GST is calculated relative to the listed figure. Must be set to `Unknown` unless the official pricing or terms page explicitly states whether taxes are included or excluded. Never assume `Tax Exclusive` without evidence. |
| `pricing_status` | Enum | Yes | `Publicly listed`, `Custom / quote-based`, `Unavailable`, `Unknown`, `Not applicable` | **Strict status requirement.** Controls how the frontend displays pricing. |
| `pricing_source` | URL | Yes | `https://...` | Direct URL of the official pricing table or terms page. |
| `verification_date` | Date | Yes | `YYYY-MM-DD` | Calendar date when the listed price was directly observed and verified. |

> [!CAUTION]
> **Pricing Integrity Rules:**
> 1. Never fabricate or estimate numeric pricing for quote-based tiers.
> 2. Never convert USD to INR using foreign exchange rates and present it as an INR price. Converted numbers must be labelled as derived estimates.
> 3. If a plan requires contacting sales, set `listed_price = null` and `pricing_status = 'Custom / quote-based'`.

---

### 3.4 Entity 4: Integration & API Evidence (`integrations`)

Maps factual interoperability between tools, explicitly categorising the technical connection mechanism.

| Field Name | Type | Required | Allowed Values / Format | Description & Validation Rules |
|---|---|---|---|---|
| `integration_id` | String | Yes | `int_[a-z0-9_]+` | Unique integration record identifier. |
| `product_id` | String | Yes | Foreign key to `products.product_id` | Source product offering or initiating the connection. |
| `target_product_or_service` | String | Yes | Free text (e.g. "HubSpot CRM", "Google Sheets", "Slack") | Target software platform, database, or API service. |
| `integration_type` | Enum | Yes | `Native integration`, `API access`, `Webhook support`, `Third-party connector`, `Unverified compatibility` | **Strict mechanism classification.** See definition below. |
| `directionality` | Enum | Yes | `Inbound`, `Outbound`, `Bi-directional`, `Scenario-dependent`, `Unknown` | Data flow synchronization direction (retained as canonical alias to `data_flow_direction`). |
| `data_flow_direction` | Enum | Yes | `Inbound`, `Outbound`, `Bi-directional`, `Scenario-dependent`, `Unknown` | Formal data flow synchronization direction between connected platforms. |
| `trigger_model` | Enum | Yes | `Event`, `Polling`, `Scheduled`, `Manual`, `Mixed`, `Unknown` | Execution trigger model governing how data exchange is initiated. |
| `plan_dependency` | String | Yes | Free text (e.g. "All plans", "Requires Professional tier or higher") | Minimum subscription plan required to access the integration. |
| `API_documentation_url` | URL | No | `https://...` | Official technical documentation or setup guide URL. |
| `verification_status` | Enum | Yes | `Verified`, `Vendor-claimed`, `Community-reported`, `Unverified` | Degree of validation. `Verified` indicates that official vendor technical documentation, schemas, or integration guides explicitly describe the integration; it does **not** imply hands-on runtime testing. `Vendor-claimed` indicates stated in marketing copy without technical setup guides. |
| `evidence_reference` | String | Yes | Foreign key to `evidence_id` | Underlying documentation or test record confirming interoperability. |

> [!IMPORTANT]
> **Integration Mechanisms Defined:**
> - `Native integration`: Built, maintained, and documented directly by the vendor within their core product UI.
> - `API access`: Public REST/GraphQL/gRPC endpoints exist allowing custom programmatic data sync.
> - `Webhook support`: Capability to send or receive real-time HTTP POST event notifications.
> - `Third-party connector`: Connection facilitated via iPaaS platforms (Make, Zapier) or independent community plugins.
> - `Unverified compatibility`: Vendor mentions interoperability without providing technical documentation, schemas, or guides.
> 
> *Rule:* Two products possessing public APIs does **not** constitute an integration.
>
> **Trigger Models & Make App Modules Defined:**
> - `Event`: Real-time push / instant webhook or streaming notification triggered by an event without scheduled polling delays (e.g. Make Custom Webhooks instant trigger, Smartlead reply webhook, Segment real-time event stream).
> - `Polling`: Periodic scheduled query / checking of an external endpoint for state changes (e.g. Make Google Sheets "Watch Rows" module running on an ACID polling schedule).
> - `Scheduled`: Batch synchronization occurring at fixed schedule or time intervals (e.g. Customer.io Snowflake Data Warehouse scheduled batch export).
> - `Manual`: Manually triggered execution by explicit user action in UI or script.
> - `Mixed`: Combines multiple mechanisms (e.g. instant event webhooks + periodic background polling/sync, or Make modules supporting both instant webhook triggers and scheduled polling triggers alongside action modules, such as Slack, Airtable, or HubSpot).
> - `Unknown`: Mechanism not documented or indeterminate.
>
> *Make App Module Logic:* Make scenarios connect external systems through modular nodes. An integration record reflects `Mixed` when both instant triggers (event webhooks) and scheduled polling triggers or action modules are supported; `Polling` when watching changes via periodic interval queries (e.g. Google Sheets); and `Event` for instant Custom Webhooks.

---

### 3.5 Entity 5: India-Market Suitability (`india_suitability`)

Evaluates the practical operational friction Indian B2B companies encounter when procuring and deploying the software across eight discrete operational dimensions.

| Field Name | Type | Required | Allowed Values / Format | Description & Validation Rules |
|---|---|---|---|---|
| `product_id` | String | Yes | Foreign key to `products.product_id` | Associated product. (1:1 relationship). |
| `legal_contracting_entity` | String | Yes | Free text (e.g. "Freshworks Technologies India Pvt. Ltd. (Domestic) / Freshworks Inc. (Cross-border)", "Unknown") | Documented corporate entity entering into commercial agreements with Indian customers. Must never be inferred from general corporate presence or local offices. |
| `INR_billing_status` | Enum | Yes | `confirmed`, `vendor-claimed`, `unknown`, `not_applicable` | Whether the vendor accepts direct payment in Indian Rupees (INR) via domestic gateways/cards. |
| `GST_invoice_status` | Enum | Yes | `confirmed`, `vendor-claimed`, `unknown`, `not_applicable` | Whether the vendor provides a valid GST-compliant tax invoice carrying the customer's GSTIN for input tax credit. Must never be inferred from having an Indian office. |
| `support_region` | String | Yes | Free text (e.g. "India / APAC", "US-East & Europe", "Global") | Documented regional coverage of technical support teams. |
| `support_hours` | String | Yes | Free text (e.g. "24x5 IST business hours", "US business hours (EST)", "24x7 email ticket") | Documented operational hours and SLA coverage in Indian Standard Time (IST). Must never be inferred from geographic headquarters. |
| `India_data_coverage` | Enum | Yes | `High (Direct local registers)`, `Moderate (Global aggregation with India samples)`, `Low / Negligible`, `Not applicable`, `Unknown` | Depth and accuracy of India-specific records (applicable primarily to Prospecting & Enrichment). Must be set to `Unknown` when coverage is not disclosed or cannot be verified. |
| `data_residency_options` | String | Yes | Free text (e.g. "None / US data centers only", "AWS APAC (Mumbai)", "Unknown") | Documented in-country data residency options. Must never be inferred from APAC infrastructure or global cloud availability. |
| `local_availability` | Enum | Yes | `Direct Indian Legal Entity`, `Cross-border SaaS (Foreign Entity)`, `Domestic Reseller / Partner only`, `Unknown` | Legal entity structure through which contracting occurs. |
| `evidence_reference` | String | Yes | Foreign key to `evidence_id` | Primary evidence verifying corporate billing or tax claims. |
| `evidence_references` | Array<String> | Yes | Array of exactly 8 foreign keys to `evidence_id` | Comprehensive array of claim-level evidence IDs supporting each of the eight individual fields (`legal_contracting_entity`, `INR_billing_status`, `GST_invoice_status`, `support_region`, `support_hours`, `India_data_coverage`, `data_residency_options`, `local_availability`). |

> [!WARNING]
> **No Synthetic Scores:**  
> Do not compute a weighted average or single "India-Fit Score" (e.g. "8.4/10"). Indian buyers require discrete operational clarity: an enterprise may find USD billing acceptable if a GST invoice is available, while an early-stage startup may be blocked entirely if international credit cards fail RBI 2FA recurring mandates.

---

### 3.6 Entity 6: Public Technology Signals (`public_technology_signals`)

Stores publicly observable, verifiable indicators of software evaluation, deployment, or operational usage by companies.

| Field Name | Type | Required | Allowed Values / Format | Description & Validation Rules |
|---|---|---|---|---|
| `signal_id` | String | Yes | `sig_[a-z0-9_]+` | Unique signal record identifier. |
| `organisation_name` | String | Yes | Free text (e.g. "BrowserStack", "Chargebee") | Name of the observed commercial entity. |
| `organisation_website` | URL | Yes | `https://...` | Public corporate website of the observed entity. |
| `signal_type` | Enum | Yes | `Hiring requirement`, `Public customer deployment`, `Vendor-reported customer`, `Technical implementation reference`, `Procurement record`, `Other publicly disclosed evidence` | **Strict signal classification.** Governs evidentiary weight. |
| `product_name` | String | Yes | Free text (e.g. "PostHog", "Customer.io") | Name of the software product identified in the signal. |
| `product_category` | Enum | Yes | One of the 6 standard categories | Standardized category of the identified tool. |
| `source_url` | URL | Yes | `https://...` | Exact public URL where the signal was observed. |
| `source_date` | Date | No | `YYYY-MM-DD` | Date when the original job posting, article, or release was published. |
| `observation_date` | Date | Yes | `YYYY-MM-DD` | Date when the GeekyGadgets researcher recorded the signal. |
| `confidence` | Enum | Yes | `High`, `Medium`, `Low`, `Unknown` | Degree of confidence in the authenticity and clarity of the signal. |
| `limitations` | String | Yes | Free text | **Mandatory disclaimer** stating what the signal does and does not establish. |
| `publication_status` | Enum | Yes | `Approved for publication`, `Public with caveat`, `Requires verification`, `Internal only`, `Excluded` | Review status governing whether the signal is visible on public pages (canonical publication-status enum). |

> [!CAUTION]
> **Signal Interpretation Safeguards:**
> - A `Hiring requirement` proves that a team values familiarity with a tool; it does **not** prove the tool is currently licensed or deployed across the company.
> - A `Vendor-reported customer` proves marketing affiliation; it does **not** prove broad, active, or satisfied ongoing usage.
> - **Zero PII Requirement:** Never record the hiring manager's name, recruiter email, applicant contact info, or author personal profile.

---

### 3.7 Entity 7: Evidence & Source Records (`fact_evidence` & `evidence_sources`)

Maintains rigorous claim-level provenance, linking synthesized facts directly to primary documentation.

#### Entity 7A: Evidence Sources (`evidence_sources`)
Represents the actual public document, web page, or data sheet accessed.

| Field Name | Type | Required | Allowed Values / Format | Description |
|---|---|---|---|---|
| `source_id` | String | Yes | `src_[a-z0-9_]+` | Unique source record identifier. |
| `hostname` | String | Yes | e.g. `www.zoho.com`, `docs.apollo.io`, `posthog.com` | Exact extracted hostname of the source URL. Must match a registered source hostname or approved subdomain mapping in [Source Register](./SOURCE_REGISTER.md). |
| `source_category` | Enum | Yes | `Official Vendor Info`, `Public Adoption Signal`, `Public Buyer Pain`, `Category Research` | Domain category per Source Register. |
| `exact_source_url` | URL | Yes | `https://...` | Full, exact canonical web address accessed. |
| `accessed_on` | Date | Yes | `YYYY-MM-DD` | Calendar date of retrieval. Manual research captures the observation date; sub-second timestamps are omitted to prevent fabricating arbitrary clock times. |
| `source_permission_status` | Enum | Yes | `approved_automated`, `approved_manual_only`, `permission_required`, `prohibited`, `unknown` | Status determined in Source Register. |
| `access_method` | Enum | Yes | `manual_browser_review`, `official_public_api`, `licensed_data_feed`, `other_approved_method` | Exact retrieval mechanism employed. Reddit, HubSpot Community, and manual GitHub/HN reviews must state `manual_browser_review`. |
| `metadata_verification_method` | Enum | Yes | `authoritative_api_lookup`, `manual_browser_review`, `unverified_static_inspection`, `none_null` | Mechanism used to verify publication dates and canonical metadata. GitHub REST API and Hacker News Firebase API queries are recorded as `authoritative_api_lookup`. Reddit and HubSpot Community sources where automated scraping is prohibited and static HTML lacks machine-readable timestamps are recorded as `unverified_static_inspection` with `source_date = null`. |
| `research_use_permission` | Enum | Yes | `allowed_manual_research`, `terms_governed`, `permission_restricted` | Governance status under Source Register and host terms. |
| `reuse_restriction` | Enum | Yes | `internal_research_only_no_republication`, `commercial_derivative_restricted` | Mandatory restriction on downstream distribution. All pilot sources are internal only. |
| `source_verification_status` | Enum | Yes | `verified_canonical_url`, `unverified` | Technical validation status of the exact source URL. |

#### Entity 7B: Fact-Level Evidence (`fact_evidence`)
Represents an individual verifiable claim extracted from an evidence source.

| Field Name | Type | Required | Allowed Values / Format | Description |
|---|---|---|---|---|
| `evidence_id` | String | Yes | `evd_[a-z0-9_]+` | Unique claim-level evidence identifier. |
| `entity_type` | Enum | Yes | `Vendor`, `Product`, `Pricing`, `Integration`, `IndiaSuitability`, `PublicSignal`, `PublicBuyerPain` | Target entity containing the supported field. |
| `entity_id` | String | Yes | Identifier of target entity | Foreign key to the specific record. |
| `field_name` | String | Yes | e.g. `listed_price`, `INR_billing_status`, `API_status`, `problem_summary` | Specific attribute being verified. |
| `claim_value` | String | Yes | Free text | Exact value or assertion made in the source. |
| `claim_type` | Enum | Yes | `corporate_identity`, `pricing_fact`, `capability_statement`, `technical_specification`, `support_sla`, `integration_evidence`, `regional_billing`, `customer_reference`, `vendor_engineering_reference`, `public_adoption_signal`, `public_buyer_pain` | Functional nature of the claim (canonical enum). See Section 4.3 for adoption signals and Section 4.5 for buyer-pain claims. |
| `source_id` | String | Yes | Foreign key to `evidence_sources.source_id` | Source document supporting this claim. |
| `source_section` | String | Yes | Free text (e.g. `Pricing FAQ > Enterprise plan`, `GitHub Trigger > Trigger events`) | Explicit heading, subheader, or structural anchor on the cited page establishing granular claim-level provenance. Where a page has no discrete subsection (e.g. an official homepage hero/overview), an honest, explicit page-level fallback is permitted if and only if it follows the format `Page-level citation: "<Page Title>" (<explanation>; no discrete subsection displayed).` Generic placeholders (e.g. 'overview', 'general', 'documentation') or page-level citations without the verified page title are strictly rejected. |
| `evidence_excerpt` | String | Yes | Max 300 characters | Brief verbatim excerpt or concise source-grounded paraphrase showing context. |
| `reviewer_status` | Enum | Yes | `Verified against source`, `Partially supported`, `Unsupported`, `Unable to verify` | Evaluates factual accuracy and degree of claim support against cited source documentation per Section 4.4 (orthogonal to evidence_type). |
| `evidence_type` | Enum | Yes | `Verbatim`, `Source-grounded paraphrase` | Evaluates excerpt textual fidelity and structure per Section 4.4 (orthogonal to reviewer_status). |
| `verified_at` | Date | Yes | `YYYY-MM-DD` | Date of human verification. |
| `confidence` | Enum | Yes | `High`, `Medium`, `Low`, `Unknown` | Confidence grade per Section 4. |
| `publication_status` | Enum | Yes | `Approved for publication`, `Public with caveat`, `Requires verification`, `Internal only`, `Excluded` | Editorial gate status (canonical enum). |

---

### 3.8 Entity 8: Public Buyer-Pain Signals (`public_buyer_pain_signals`)

Stores publicly observable, verifiable indicators of recurring operational problems, workflow bottlenecks, and technical limitations reported by B2B software buyers, administrators, and engineering practitioners.

| Field Name | Type | Required | Allowed Values / Format | Description & Validation Rules |
|---|---|---|---|---|
| `pain_signal_id` | String | Yes | `bps_[a-z0-9_]+` | Unique buyer-pain signal record identifier. |
| `evidence_classification` | Enum | Yes | `Buyer-reported operational problem`, `Technical defect or limitation`, `Architectural or practitioner discussion`, `Regulatory or policy context` | Controlled classification distinguishing buyer-reported friction from verified technical bugs, architectural discussions, and regulatory mandates. |
| `problem_category` | Enum | Yes | `CRM and Revenue Operations`, `Prospecting and Enrichment`, `Sales Engagement and Outbound`, `Marketing Automation and ABM`, `Workflow Automation`, `Analytics and Attribution`, `Cross-Category / Unclassified` | Canonical problem classification matching GTM functional domains. |
| `problem_summary` | String | Yes | Free text (max 255 chars) | Concise summary of the specific operational problem or technical failure. |
| `affected_workflow` | String | Yes | Free text (e.g. "Contact Deduplication", "Lead Routing", "Webhook Delivery") | Specific business or technical workflow impacted. |
| `affected_product_name` | String | No | Free text or null (e.g. "HubSpot (edition unspecified)", "Salesforce", "Apollo.io") | Named software product, if explicitly identified in the observation. Null if generic or cross-tool. |
| `affected_product_category` | Enum | No | One of the 6 standard categories, or null | Standardized category of the affected product, if applicable. |
| `source_type` | Enum | Yes | `Vendor Community Forum`, `Open Source Issue Tracker`, `Technology Community Discussion`, `Community Discussion Forum` | Format and governance tier of the observing platform. |
| `geographic_scope` | Enum | Yes | `India-specific`, `Other named region`, `Global or unspecified`, `Unknown` | Explicit geographic scope established by the source. Never inferred from usernames or writing style. |
| `explicit_reported_impact` | String | No | Free text or null | Explicit operational impact stated in the source (e.g. "Spam placement", "Data loss", "409 crash"). |
| `source_url` | URL | Yes | `https://...` | Exact canonical URL of the thread, issue, or discussion post. |
| `source_date` | Date | No | `YYYY-MM-DD` | Date of original publication, if documented. |
| `observation_date` | Date | Yes | `YYYY-MM-DD` | Date when the researcher recorded and validated the signal. |
| `confidence` | Enum | Yes | `High`, `Medium`, `Low`, `Unknown` | Degree of confidence based on evidence specificity and reproducibility. |
| `limitations` | String | Yes | Free text (min 20 chars) | **Mandatory disclaimer** explaining what the observation does and does not establish. |
| `publication_status` | Enum | Yes | `Approved for publication`, `Public with caveat`, `Requires verification`, `Internal only`, `Excluded` | Editorial gate status (canonical publication-status enum). All pilot records are strictly `Internal only`. |

> [!CAUTION]
> **Buyer-Pain Interpretation Safeguards:**
> - A public complaint, bug report, or discussion thread does **not** prove widespread market prevalence or establish overall customer dissatisfaction.
> - An individual observation must **never** be used to infer an entire company's software expenditure, internal tool stack, or purchasing intent.
> - **Zero PII Requirement:** Never record usernames, author profiles, email addresses, phone numbers, or employee identities. All observations must use concise, original paraphrases.

---

## 4. Evidence Classification & Confidence Scoring Matrix

Every fact entered into the research database must be evaluated against the following standards:

### 4.1 Evidence Classification Hierarchy

| Classification | Definition | Acceptable Sources | Evidentiary Weight |
|---|---|---|---|
| **Officially documented** | Explicitly stated in vendor-authored documentation, developer guides, terms of service, or pricing tables. | Official vendor pricing pages, API documentation, technical changelogs, published legal agreements. | **Highest.** Primary factual standard. |
| **Vendor-claimed** | Stated in vendor marketing copy, customer logos, or sales decks without technical documentation or independent corroboration. | Product homepages, promotional banners, unverified feature feature matrices. | **Moderate.** Publishable only with "Vendor-claimed" badge. |
| **Publicly observed** | Observed in an accessible public third-party context (job posting, engineering blog, conference deck). | Company careers pages, engineering blogs, GitHub public repos, official press releases. | **Good for signals;** does not prove internal stack status. |
| **Independently tested** | Directly tested, measured, or reproduced by the GeekyGadgets research team via an active account or sandbox. | Hands-on API tests, recorded UI walkthroughs, latency benchmarks, live checkout tests. | **Highest.** Gold standard for integration and workflow verification. |
| **Inferred** | Logically deduced from secondary signals (e.g. inferring API support because a Zapier app exists). | Third-party directories, indirect partner pages. | **Low.** Internal research only; not publishable without verification. |
| **Unknown** | No reliable evidence or conflicting public claims exist. | Any source with broken links, outdated caches, or uncorroborated rumors. | **Zero.** Must be marked `Unknown` in product UI. |

### 4.2 Confidence Tiers

- **High Confidence:** Fact is directly backed by current official documentation, active developer documentation, or reproducible empirical testing within the last 90 days.
- **Medium Confidence:** Fact is backed by official vendor marketing pages or credible public case studies, but lacks technical documentation or direct verification.
- **Low Confidence:** Fact relies on third-party mentions, legacy blog posts (>12 months old), or ambiguous job listing keywords. Kept internal.
- **Unknown Confidence:** Conflicting or absent public records.

### 4.3 Adoption-Specific Claim Type (`public_adoption_signal`)

The `public_adoption_signal` claim type represents evidence of an observable public signal regarding a named product or software competency (e.g. from an official career portal vacancy, engineering retrospective, or community architecture write-up), rather than proof of active deployment. It documents an observable public signal regarding candidate competency expectations, operational tooling, or architectural integration rather than proof of active, uniform company-wide deployment or enterprise contract status.

### 4.4 Evidence Type vs. Manual Reviewer Status Decoupling

Reviewer status and evidence type represent orthogonal, independent evaluation dimensions:

1. **Manual Reviewer Status (`reviewer_status`):** Evaluates factual accuracy and degree of claim support against the cited source documentation:
   - `Verified against source`: Claim is completely and unambiguously supported by the cited source documentation.
   - `Partially supported`: Claim is directionally supported or synthesized from multiple parameters, but lacks explicit documentation for a specific nuance.
   - `Unsupported`: Claim is contradicted, unproven, or misattributes platform capabilities (must be removed from the active machine-readable research dataset).
   - `Unable to verify`: Source is unavailable, paywalled, or indeterminate.

2. **Evidence Type (`evidence_type`):** Evaluates excerpt formatting and textual fidelity:
   - `Verbatim`: Excerpt accurately and word-for-word reproduces source text from the cited documentation.
   - `Source-grounded paraphrase`: Excerpt accurately summarizes, combines, or rephrases source content without fabricating facts or altering meaning.

> [!IMPORTANT]
> **Decoupling Rule:** Reviewer status and evidence type are independent dimensions. A claim may be fully `Verified against source` with a concise `Source-grounded paraphrase`. Conversely, a `Verbatim` quote may only partially support a synthesized claim. Validators and audit ledgers must never conflate `Verified against source` with `Verbatim`.

### 4.5 Buyer-Pain-Specific Claim Type (`public_buyer_pain`)

The `public_buyer_pain` claim type documents an observable public report of operational friction, technical failure, connector breakdown, or workflow limitation (e.g. from an approved vendor support forum, open-source issue tracker, or practitioner discussion). It provides evidence that an operational problem occurs in real-world environments, but does **not** establish vendor market share, product churn rates, or company-wide dissatisfaction.

### 4.6 Buyer-Pain Evidence Classifications & Confidence Model

To ensure strict evidentiary calibration and avoid misrepresenting open-source software defect reports or general architectural discussions as direct commercial buyer complaints, every buyer-pain observation must carry an explicit `evidence_classification`:

1. **`Buyer-reported operational problem`:** Direct, first-hand account authored by a software buyer, user, or operations specialist detailing a business operational failure, workflow disruption, or unexpected billing outcome.
2. **`Technical defect or limitation`:** Specific, reproducible software defect, closed support report, architectural platform boundary, or API quota threshold documented on a developer forum, client SDK repository, or open-source issue tracker.
3. **`Architectural or practitioner discussion`:** Conceptual engineering discussion or practitioner analysis evaluating systemic integration challenges, protocol limitations, or cross-tool architectural trade-offs.
4. **`Regulatory or policy context`:** Public discussion regarding statutory mandates, central bank regulations, or external platform policy enforcement (e.g. RBI e-mandate rules, mailbox provider spam thresholds).

#### Buyer-Pain Confidence Calibration Rules:
- **`High`:** Specific, well-supported operational problem or documented protocol constraint with reproducible technical details or authoritative confirmation, free from material ambiguity.
- **`Medium`:** Credible practitioner report or community observation where the underlying problem is real, but the reported impact is self-reported, configuration-dependent, or unverified by independent benchmarks.
- **`Low`:** Anecdotal complaint, ambiguous discussion, or historical regulatory uncertainty where evidence is insufficient to establish ongoing operational failure.
- **`Unknown`:** Unverified or uninterpretable source record.

---

## 5. Schema Integrity & Validation Rules

When executing research and populating sample or production datasets, researchers and automated parsers must enforce the following validation constraints:

1. **Taxonomy Enforcement:** If `primary_category` does not match one of the 6 exact strings, the record fails validation immediately.
2. **Pricing Integrity:**
   - If `pricing_status` is `Custom / quote-based` or `Unavailable`, `listed_price` must be `null`.
   - If `listed_price` is populated, `currency` and `billing_interval` must not be null.
   - `currency = 'INR'` is allowed **only** if official vendor documentation explicitly lists prices in Indian Rupees or provides an INR currency toggle on their official checkout/pricing page.
3. **No Phantom Integrations:** A record in `integrations` with `integration_type = 'Native integration'` must cite an official vendor documentation page or in-app integration manual. Mere API availability does not permit this tag.
4. **Zero-PII Compliance:** Any public signal record containing personal names (e.g. "Job posted by John Doe, Head of Growth"), direct personal contact emails (`john@company.com`), or candidate resumes will be rejected and purged.
5. **Temporal Freshness:** All evidence records must include a `verified_at` timestamp. Facts older than 180 days must be queued for automated or manual re-verification.

---

## 6. Document Revision History

| Version | Date | Phase / Milestone | Changes & Governance Notes |
|---|---|---|---|
| `1.0.0` | 10 Nov 2026 | Phase 1.1 Foundation | Initial research schema specification covering six core entities and evidence model. |
| `1.4.0` | 13 Nov 2026 | PR #5 / Batch 1 Scope | Expanded eight-dimension India-market suitability attributes and nested legal entity evidence structures. |
| `1.4.1` | 14 Nov 2026 | PR #10 / Phase 1.3.1 Pilot | Additive research-schema extension adding `public_adoption_signal` to `claim_type` enum (Entity 7B) with dedicated Section 4.3 specification; distinguishes observable public hiring/competency signals from verified internal stack deployment. Accepted via PR #10. |
| `1.5.0` | 14 Nov 2026 | PR #11 / Phase 1.3.2 Buyer-Pain Pilot | Additive research-schema extension adding `PublicBuyerPain` to `entity_type` enum and `public_buyer_pain` to `claim_type` enum (Entity 7B) with dedicated Section 4.4 specification and Entity 8 schema (`public_buyer_pain_signals`). Documents operational friction without inferring vendor market share or company purchasing intent. Awaiting review via PR #11. |
| `1.5.1` | 14 Nov 2026 | PR #11 Remediation | Research integrity and provenance remediation: extended Entity 7A with `access_method`, `research_use_permission`, `reuse_restriction`, and `source_verification_status`; extended Entity 8 with controlled `evidence_classification` enum; added Section 4.5 confidence calibration rules distinguishing buyer complaints from technical defects and regulatory context. |
| `1.5.2` | 14 Nov 2026 | PR #11 Final Integrity Patch | Reconciled source provenance: added `metadata_verification_method` to Entity 7A to distinguish content collection (`manual_browser_review`) from date/metadata verification (`authoritative_api_lookup` vs `unverified_static_inspection`); updated header to Phase 1.3.2 / PR #11; aligned recurrence taxonomy, date audit, and claim-level excerpts. |
| `1.5.3` | 14 Nov 2026 | PR #11 / Main Synchronization | Consolidated canonical research data dictionary following PR #12 merge into main: integrated formal integration data flow direction (`data_flow_direction`) and execution trigger models (`trigger_model`), reviewer status vs evidence type orthogonal decoupling (Section 4.4), regional contracting entity precision for Zoho jurisdictions, with additive public buyer-pain schema extensions (Entity 7A/7B, Entity 8, Sections 4.5 and 4.6). PR #12 merged into main; PR #11 remains under review. |
| `1.5.4` | 16 Nov 2026 | PR #17 / Batch 5 Evidence Integrity | Formalised claim-level source section anchoring (`source_section`) in Entity 7B; codified `reviewer_status` (`Verified against source`, `Partially supported`, `Unsupported`, `Unable to verify`) and `evidence_type` (`Verbatim`, `Source-grounded paraphrase`) decoupling in Entity 7B table; updated Batch 5 validation rules and cross-reconciled 27 pricing plans and 21 integrations. |
| `1.5.5` | 14 Dec 2026 | P1 Corpus Hygiene & Provenance Sprint | Added `product_status` (`Active`, `Discontinued`, `Archived`) lifecycle enum to Entity 2; standardized multi-currency/GST billing representation and dual-meter pricing limits; enforced `reviewer_status` and `evidence_type` backfills across Batches 1 and 2 and integration documentation/trigger completeness across Batches 1–5. |

