# WP-1: Phase 1 Product Data Audit and Catalogue Preparation (20 Profiled Products)

- **Document:** `docs/PHASE_1_PRODUCT_DATA_READINESS.md`
- **Audit Date:** 13 December 2026
- **Verified Repository Baseline (`origin/main`):** `09b10c2ce2878f17e41fa32436c57cd4f12e9471` (Merge PR #75: `docs: record formal Beta RC release approval`)
- **Governance Manifest (`src/config/catalogue_governance.json`):** `{"version":"1.0.0","clearances":[]}` (**`0` clearances**)
- **Public Catalogue State (`src/data/catalogue/*.json`):** Empty (`0` products, `0` vendors, `0` pricing plans, `0` integrations, `0` India suitability records)

> [!IMPORTANT]
> **Profile Preparation ≠ Publication Authorization:** This WP-1 report audits the internal research corpus (`data/research/`), prepares neutral original factual profile descriptions, and maps exact pipeline readiness and blockers for the **20 locked profiled products**. It does **not** authorize commercial republication, alter `src/config/catalogue_governance.json` (`clearances: []`), populate `src/data/catalogue/*.json`, modify `docs/SOURCE_REGISTER.md` Dimension 6 states, or authorize vendor outreach or external legal counsel engagement (`D-018`–`D-020`). Formal Beta RC release approval (`D-022`) covers only the frozen synthetic demonstration prototype on the existing Vercel-hosted production URL with `noindex, nofollow` active.

---

## 1. Locked Product Scope & Corpus Boundaries

This audit evaluates **strictly the 20 internally profiled products** in the 30-product GTM universe:

- **CRM and Revenue Operations (`4`):** `Freshsales` (`freshsales`), `Zoho CRM` (`zoho-crm`), `HubSpot CRM` (`hubspot-crm`), `Pipedrive` (`pipedrive`)
- **Prospecting and Enrichment (`3`):** `Clay` (`clay`), `Apollo.io` (`apollo`), `ZoomInfo` (`zoominfo`)
- **Sales Engagement and Outbound (`2`):** `Instantly` (`instantly`), `Smartlead.ai` (`smartlead`)
- **Marketing Automation and ABM (`1`):** `Customer.io` (`customer-io`)
- **Workflow Automation (`5`):** `Pabbly Connect` (`pabbly-connect`), `Make` (`make`), `n8n` (`n8n`), `Workato` (`workato`), `Zapier` (`zapier`)
- **Analytics and Attribution (`5`):** `Mixpanel` (`mixpanel`), `Amplitude` (`amplitude`), `June.so` (`june`), `Plausible Analytics` (`plausible-analytics`), `PostHog` (`posthog`)

**Explicit Scope Exclusions Preserved:**
1. The **10 unprofiled universe candidates** (`Lemlist`, `ActiveCampaign`, `LeadSquared`, `Lusha`, `Hunter.io`, `Saleshandy`, `Outreach`, `WebEngage`, `Factors.ai`, `Brevo`) hold **`0` JSON records**, remain held/gated per `docs/PHASE_2_BATCH_4_SOURCE_ELIGIBILITY_REVIEW.md`, and are excluded from this batch.
2. The **4 non-universe rights-pilot subjects** (`Mautic`, `Activepieces`, `EspoCRM`, `Umami`) evaluated in `docs/RESEARCH_PUBLICATION_RIGHTS_PILOT.md` remain pilot-only (`0` JSON records) and do not enter the approved universe.
3. The **2 internal signal pilots** (`public-signals-pilot`: 8 signals; `buyer-pain-pilot`: 30 signals) remain permanently internal.

---

## 2. Publication Decision Taxonomy & Automated Pipeline Rules

### 2.1 Allowed Publication Decision Values (`src/lib/governance/manifest.mjs`)
All product-level and field-group publication decisions in this report strictly use `PublicationDecisionEnum`:

| Decision Value | Governance & Pipeline Meaning in This Audit |
|---|---|
| `approved_for_publication` | Cleared in `catalogue_governance.json`, backed by verified `fact_evidence`, passes `validateGovernanceManifest()`, and all cited hostnames carry `Source Register Dimension 6 = Allowed`. (**`0 / 20` products today.**) |
| `permission_required` | Cited hostname Terms of Use or Source Register findings explicitly restrict commercial/competitive benchmarking, site-asset copying, directory extraction, or automated access without affirmative written vendor consent (and no safe clean-room factual note exists in `SOURCE_REGISTER.md`). |
| `restricted` | Cited hostnames allow internal factual storage (`Dim 5 = Allowed`) under `approved_manual_only`, while `Dim 6 (Commercial Republication)` remains `Restricted` in `docs/SOURCE_REGISTER.md` pending legal review (`Stage 2`/`3` deferred under `D-018`–`D-020`) or affirmative vendor consent. |
| `internal_only` | Internal research record is not eligible for public catalogue consideration even under clean-room synthesis due to missing independent verification/provenance, severe active factual uncertainty (`Requires verification` / `Unable to verify`), or strictly internal metadata keys (`RESTRICTED_INTERNAL_KEYS` in `build_catalogue.mjs`). |
| `unknown` | Factual attribute or verification status is undisclosed or unresolved in cited official vendor documentation (`Unknown`, `Unable to verify`, or unverified `null` values). |

### 2.2 Source Register Dimension 5 vs. Dimension 6 (`docs/SOURCE_REGISTER.md`)
- Across all **133** product-batch `evidence_sources.json` records (**42 distinct cited hostnames** across Batches 1, 2, 3, and 5, plus registered canonical documentation hostnames `docs.customer.io` in §1.4/§2.4.1/§6.2 and `docs.zapier.com` Row 68):
  - **Dimension 1 (Manual Research):** `Allowed` on **42 / 42** hostnames (plus `docs.customer.io`).
  - **Dimension 5 (Internal Factual Storage):** `Allowed` on **42 / 42** Section 6 hostnames (`approved_manual_only`), authorizing private repository storage in `data/research/**` only.
  - **Dimension 6 (Commercial Republication):** **`Restricted` on 42 / 42 Section 6 hostnames (100%)** (`0 / 78` Section 6 rows are `Allowed`). `docs.customer.io` also grants zero commercial republication clearance (`PENDING`, `ULQ-03` unresolved per `D-016`).
- Therefore, **internal storage permission (`Dim 5`) and verification confidence (`High`) never grant commercial publication permission (`Dim 6`).**

### 2.3 Existing Publication Pipeline Requirements (`manifest.mjs`, `build_catalogue.mjs`, `research_normalizer.mjs`)
Running `validateGovernanceManifest()` against the live 20-product corpus (`2,414` total field slots across `46` `FIELD_MAPPING` definitions) reveals exact deterministic pass/fail mechanics:
1. **Mandatory Record Filters (`build_catalogue.mjs`):**
   - `product`: requires **`name`**, **`slug`**, **`category`**, **`description`** (`0/20` clear today; `20/20` fail `name` & `category` on `no_direct_fact_evidence`).
   - `vendor`: requires **`name`**, **`slug`** (and parent product published).
   - `pricing_plan`: requires **`plan_name`** (optional numeric/null `listed_price`, `currency`, etc.).
   - `integration`: requires **`target_name`** (plus explicit `verification_metadata_authorized: true` for `verification_status`).
   - `india_suitability`: requires **`legal_contracting_entity`**.
2. **Evidence & Exact-Match Validation (`manifest.mjs`):**
   - Synthetic identifiers (`product.slug`, `product.vendor_slug`, `vendor.slug`) bypass `fact_evidence` lookup (`synthetic_ok`, `60/60` pass when mocked `Dim 6 = Allowed`).
   - Non-synthetic fields require at least one `fact_evidence` row whose `entity_id`, `entity_type`, `field_name`, and normalized `claim_value` **strictly match** the target JSON value (`normalizeArrayElements`, `matchesNumericValue`, lowercase string trim, `derivationRule`, or `validateFieldSpecificNullClaim()` for `null` fields).
   - `RESTRICTED_INTERNAL_KEYS` (`candidate_id`, `evidence_excerpt`, `notes`, `source_section`, `pricing_source`, `evidence_reference`, `evidence_references`, internal IDs, `reviewer_status`, `publication_status`, `confidence`, `associated_legal_entities`, `company_type`, `vendor_status`) are never serialized to `src/data/catalogue/*.json`.
3. **Code Enforcement Gaps Detected:**
   - `research_normalizer.mjs` omits `reviewer_status`, `evidence_type`, `confidence`, and `verified_at`/`verified_on` when building normalized memory objects, and `validateGovernanceManifest()` does not yet reject missing `reviewer_status`, `Partially supported`, `Unable to verify`, or stale dates (`2026-11-12`..`16` snapshots are **27–31 days old** as of `2026-12-13` and will be **42–46 days old** on `2026-12-28`, exceeding the 21-day RC SLA in `PHASE_5A` §11.1).
4. **Aggregate Technical Field-Slot Compatibility (Under Mocked `Dim 6 = Allowed`):**
   - **Product (`280` slots = `20 × 14`):** **`58 / 280` (`20.7%`)** pass mocked checks (`40` synthetic `slug`/`vendor_slug` + `12` `description` [Batch 1 + Batch 5] + `5` `primary_use_cases` [Batch 1] + `1` `free_plan_available` [`Instantly`]); **`222`** fail (`163` `no_direct_fact_evidence`, `59` prose/enum mismatches).
   - **Vendor (`80` slots = `20 × 4`):** **`20 / 80` (`25.0%`)** pass mocked checks (`20` synthetic `slug` only); **`60`** fail (`41` `no_direct_fact_evidence` incl. `20/20` `website_url`, `19` prose/country mismatches).
   - **Pricing Plans (`1,230` slots = `123 plans × 10`):** **`103 / 1,230` (`8.4%`)** pass mocked checks (`103/123` `listed_price` only); **`1,127`** fail (`1,107` `no_direct_fact_evidence` incl. `9/10` auxiliary fields across all `123` plans + `14` quote-tier `listed_price`; `14` prose `pricing_status` mismatches; `6` Clay `null_claim_invalid`).
   - **Integrations (`624` slots = `78 ints × 8`):** **`0 / 624` (`0.0%`)** pass mocked checks (`546` `no_direct_fact_evidence`, `78` prose `integration_type` / `data_flow_direction` mismatches).
   - **India Suitability (`200` slots = `20 × 10`):** **`40 / 200` (`20.0%`)** pass mocked checks (`34` derived `inr_billing_supported`/`gst_invoice_supported` `null === null` on `17` cross-border products + `6` `data_residency_options` exact matches in Batch 5); **`160`** fail (`157` prose-vs-enum/concise `string_mismatch` + `3` `derivation_mismatch` on `Freshsales`, `Pabbly Connect`, `Zoho CRM` where `derivationRule` requires `'confirmed'` rather than prose sentences).
   - **Grand Total:** **`221 / 2,414` (`9.2%`)** field slots pass technical checks under mocked `Dim 6 = Allowed`; **`0 / 2,414` (`0.0%`)** pass real production governance (`Dim 6 = Restricted`).

---

## 3. Master 20-Product Audit Matrix

*(Mocked Tech Pass shows `[passing slots / total entity-group slots]` per product assuming `Dim 6 = Allowed`; Real Publication Pass is `0` for every product.)*

| # | Product (`slug`) | Category | Batch (`Verified`) | Evidence Claims (`Review / Conf`) | Pricing (`Plans / Currencies`) | Ints (`Total / Issues`) | Mocked-`Dim 6` Tech Pass (`Slots`) | Source Hostnames (`Sec 6 Rows`, all `Dim 5: Allowed`, `Dim 6: Restricted`) | Product Decision | Editorial & Primary Blockers |
|---:|---|---|---|---|---|---:|---:|---|---|---|
| 1 | **Plausible Analytics** (`plausible-analytics`) | Analytics & Attribution | Batch 5 (`2026-11-15..16`) | 20 (`16 Ver / 3 Unab / 1 Part`; `16H/1M/3U`) | 4 (`3 USD, 1 Custom`) | 3 (`0` issues) | **11 / 92** (`12.0%`) | `plausible.io` (75) | `restricted` | Editorial copy clean; **Dim 6**, 4 India unverified/partial claims, `no_direct_fact_evidence` (identity/API/plans/ints), `28d` age |
| 2 | **n8n** (`n8n`) | Workflow Automation | Batch 5 (`2026-11-15..16`) | 21 (`17 Ver / 3 Unab / 1 Part`; `17H/1M/3U`) | 5 (`5 EUR`, incl. 1 Custom) | 3 (`2` Unknown trigger) | **13 / 102** (`12.7%`) | `n8n.io` (69), `docs.n8n.io` (70) | `restricted` | Editorial copy clean; **Dim 6**, 4 India unverified/partial claims, `2` Unknown triggers, EU `EUR`-only pricing, `no_direct_fact_evidence`, `28d` age |
| 3 | **Zapier** (`zapier`) | Workflow Automation | Batch 5 (`2026-11-15..16`) | 20 (`16 Ver / 3 Unab / 1 Part`; `16H/1M/3U`) | 4 (`3 USD, 1 Custom`) | 3 (`0` issues) | **12 / 92** (`13.0%`) | `zapier.com` (66), `platform.zapier.com` (67), unlinked `docs.zapier.com` (68) | `restricted` | Editorial copy clean; **Dim 6**, 4 India claims, `trial_status: Unknown`, unlinked `docs.zapier.com` vs redirect `platform.zapier.com`, `28d` age |
| 4 | **PostHog** (`posthog`) | Analytics & Attribution | Batch 5 (`2026-11-15..16`) | 21 (`17 Ver / 3 Unab / 1 Part`; `17H/1M/3U`) | 5 (`4 USD, 1 Custom`) | 3 (`0` issues) | **13 / 102** (`12.7%`) | `posthog.com` (8) | `restricted` | Editorial copy clean; **Dim 6** (`Dim 4: Perm. req.`), 4 India claims, `4` page-level citations, card `"Pricing varies"`, `28d` age |
| 5 | **HubSpot CRM** (`hubspot-crm`) | CRM & RevOps | Batch 3 (`2026-11-15`) | 24 (`23 Ver / 1 Part`; `23H/1M`) | 6 (`6 USD`) | 5 (`1` Claimed/NoURL) | **11 / 128** (`8.6%`) | `www.hubspot.com` (9), `developers.hubspot.com` (42), `legal.hubspot.com` (78) | `restricted` | Desc mismatch vs older claim; **Dim 6**, `1` Partial Zapier claim, missing Website Terms URL, card `"Pricing varies"`, `28d` age |
| 6 | **Pipedrive** (`pipedrive`) | CRM & RevOps | Batch 3 (`2026-11-15`) | 26 (`25 Ver / 1 Part`; `25H/1M`) | 8 (`8 USD`) | 5 (`1` Claimed/NoURL) | **13 / 144** (`9.0%`) | `www.pipedrive.com` (45), `developers.pipedrive.com` (46) | `restricted` | Desc mismatch vs older claim; **Dim 6**, `1` Partial Zapier claim, `no_direct_fact_evidence`, card `"Pricing varies"`, `28d` age |
| 7 | **Zoho CRM** (`zoho-crm`) | CRM & RevOps | Batch 2 (`2026-11-14`) | 28 (`28 MISSING_JSON`; MD: `26V/2P`; `25H/3M`) | 9 (`9 USD`, **`0 INR`**) | 5 (`1` Claimed/NoURL) | **12 / 158** (`7.6%`) | `www.zoho.com` (1), `help.zoho.com` (38) | `restricted` | Desc `'Zoho CRM: '` prefix; **Dim 6**, **JSON provenance missing**, **USD vs confirmed INR mismatch**, entity naming drift, API Terms URL missing |
| 8 | **Smartlead.ai** (`smartlead`) | Sales Engagement | Batch 2 (`2026-11-14`) | 23 (`23 MISSING_JSON`; MD: `19V/4P`; `13H/10M`) | 6 (`6 USD`) | 4 (`2` Claimed/NoURL) | **11 / 120** (`9.2%`) | `www.smartlead.ai` (4), `api.smartlead.ai` (5), `helpcenter.smartlead.ai` (40) | `restricted` | Desc `'Smartlead.ai: '` prefix; **Dim 6**, **JSON provenance missing**, `10` Medium claims, `2` Claimed connectors, card `"Pricing varies"` |
| 9 | **Customer.io** (`customer-io`) | Marketing Auto & ABM | Batch 2 (`2026-11-14`) | 23 (`23 MISSING_JSON`; MD: `20V/3P`; `14H/9M`) | 5 (`4 USD, 1 null`) | 5 (`1` Claimed/NoURL) | **10 / 118** (`8.5%`) | `customer.io` (6) + reg. `docs.customer.io` (§1.4/§2.4.1/§6.2) | `permission_required` | Desc `'Customer.io: '` prefix; **`ULQ-03` & strict site-asset Terms**, **JSON provenance missing**, `1 null` currency, `9M` claims |
| 10 | **Amplitude** (`amplitude`) | Analytics & Attribution | Batch 5 (`2026-11-15..16`) | 20 (`16 Ver / 3 Unab / 1 Part`; `16H/1M/3U`) | 4 (`2 USD, 2 Custom`) | 3 (`0` issues) | **9 / 92** (`9.8%`) | `amplitude.com` (73), `www.amplitude.com` (74) | `restricted` | Editorial copy clean; **Dim 6**, `2/4` custom quote plans (`Growth`/`Enterprise`), 4 India claims, `no_direct_fact_evidence` |
| 11 | **Freshsales** (`freshsales`) | CRM & RevOps | Batch 1 (`2026-11-12`) | 29 (`29 MISSING_JSON`; `0` MD audit; `28H/1M`) | 7 (`7 USD`, **`0 INR`**) | 4 (`4 null` trig, `4` noURL) | **12 / 140** (`8.6%`) | `www.freshworks.com` (23), `developer.freshsales.io` (24) | `permission_required` | Copy clean; **Terms §5 benchmarking bar**, **zero review audit**, **USD vs confirmed INR mismatch**, `4/4` null triggers & no doc URLs |
| 12 | **Pabbly Connect** (`pabbly-connect`) | Workflow Automation | Batch 1 (`2026-11-12`) | 28 (`28 MISSING_JSON`; `0` MD audit; `27H/1M`) | 7 (`7 USD`, **`0 INR`**) | 3 (`3 null` trig, `3` noURL) | **12 / 132** (`9.1%`) | `www.pabbly.com` (33), `docs.pabbly.com` (34) | `permission_required` | Copy clean; **Dim 6 / Terms**, **zero review audit**, **USD vs confirmed INR mismatch**, `No API`, `3/3` null triggers & no doc URLs |
| 13 | **Mixpanel** (`mixpanel`) | Analytics & Attribution | Batch 1 (`2026-11-12`) | 29 (`29 MISSING_JSON`; `0` MD audit; `27H/2M`) | 8 (`7 USD, 1 Custom`) | 4 (`4 null` trig, `4` noURL) | **15 / 150** (`10.0%`) | `mixpanel.com` (35), `docs.mixpanel.com` (37) | `permission_required` | Copy clean; **Terms extraction bar**, **zero review audit**, `4/4` null triggers & no doc URLs, `no_direct_fact_evidence` |
| 14 | **Instantly** (`instantly`) | Sales Engagement | Batch 1 (`2026-11-12`) | 34 (`34 MISSING_JSON`; `0` MD audit; `30H/4M`) | 14 (`12 USD, 2 Custom`) | 3 (`3 null` trig, `3` noURL) | **22 / 202** (`10.9%`) | `instantly.ai` (29), `developer.instantly.ai` (30) | `permission_required` | Copy clean; **Terms §4 subscriber benchmarking bar**, **zero review audit (`34` claims)**, `3/3` null triggers & no doc URLs |
| 15 | **Make** (`make`) | Workflow Automation | Batch 2 (`2026-11-14`) | 27 (`27 MISSING_JSON`; MD: `25V/2P`; `19H/8M`) | 8 (`7 USD, 1 null`) | 5 (`0` issues) | **13 / 158** (`8.2%`) | `www.make.com` (7), `apps.make.com` (41) | `permission_required` | Desc `'Make: '` prefix; **Cloudflare HTTP 403 WAF + extraction ban**, **JSON provenance missing**, `1 null` currency, `8M` claims |
| 16 | **Apollo.io** (`apollo`) | Prospecting & Enrichment | Batch 2 (`2026-11-14`) | 24 (`24 MISSING_JSON`; MD: `20V/4P`; `13H/11M`) | 7 (`7 USD`) | 4 (`1` Claimed/NoURL) | **12 / 140** (`8.6%`) | `www.apollo.io` (2), `knowledge.apollo.io` (39), unlinked `docs.apollo.io` (3) | `permission_required` | Desc `'Apollo.io: '` prefix; **contact-directory anti-harvesting Terms**, **JSON provenance missing**, `11M` claims, unlinked `docs.apollo.io` |
| 17 | **Workato** (`workato`) | Workflow Automation | Batch 5 (`2026-11-15..16`) | 20 (`16 Ver / 3 Unab / 1 Part`; `16H/1M/3U`) | 4 (**`0` public / `4 null`**) | 3 (`3 Unknown` trig) | **7 / 92** (`7.6%`) | `www.workato.com` (71), `docs.workato.com` (72) | `restricted` | Copy clean; **Dim 6**, **`0` public prices (`4/4 null`)**, `3/3` Unknown triggers, 4 India claims, `no_direct_fact_evidence` |
| 18 | **ZoomInfo** (`zoominfo`) | Prospecting & Enrichment | Batch 3 (`2026-11-15`) | 21 (`20 Ver / 1 Part`; `20H/1M`) | 3 (**`0` public / `3 null`**) | 5 (`0` issues) | **5 / 108** (`4.6%`) | `www.zoominfo.com` (49), `api-docs.zoominfo.com` (50) | `restricted` | Desc mismatch vs older claim; **Dim 6** (`Dim 3: Prohibited`), **`0` public prices (`3/3 null`)**, `Partial` India coverage |
| 19 | **June.so** (`june`) | Analytics & Attribution | Batch 5 (`2026-11-15..16`) | 17 (`10 Ver / 4 Unab / 3 Part`; `10H/3M/4U`) | 1 (**`0` public / `1 null`**) | 3 (`0` issues) | **6 / 62** (`9.7%`) | `help.june.so` (77), unlinked `www.june.so` (76) | `internal_only` | Copy clean; **highest uncertainty (`7/17` Unab/Part)**, corporate identity ambiguity, **`0` public prices**, `Unknown` trial & residency |
| 20 | **Clay** (`clay`) | Prospecting & Enrichment | Batch 1 (`2026-11-12`) | 30 (`30 MISSING_JSON`; `0` MD audit; `19H/11M`) | 8 (`1 USD, 6 ReqVer, 1 Cust`) | 5 (`5 null` trig, `5` noURL) | **9 / 150** (`6.0%`) | `www.clay.com` (25), `university.clay.com` (27), `developers.clay.com` (28) | `internal_only` | Copy clean; **`6/8` pricing fail `null_claim_invalid` (`Requires verification`)**, **zero review audit**, `5/5` null triggers & no doc URLs |

---

## 4. Counts by Readiness State, Field Group & Blocker

### 4.1 Counts by Product-Level Publication Decision (`20` Products)
- `approved_for_publication`: **`0`**
- `restricted`: **`11`** (`Plausible Analytics`, `n8n`, `Zapier`, `PostHog`, `HubSpot CRM`, `Pipedrive`, `Zoho CRM`, `Smartlead.ai`, `Amplitude`, `Workato`, `ZoomInfo`)
- `permission_required`: **`7`** (`Customer.io`, `Freshsales`, `Pabbly Connect`, `Mixpanel`, `Instantly`, `Make`, `Apollo.io`)
- `internal_only`: **`2`** (`Clay`, `June.so` — active factual/pricing verification defects prevent external factual readiness even prior to legal review)
- `unknown`: **`0`** *(every cited product hostname has an assessed Section 6 record; `unknown` appears exclusively at field level where vendor documentation omits India billing/GST/support/residency/trial/trigger facts)*

### 4.2 Counts by Worst-Blocker Precedence (`S1`–`S6`, per `PHASE_5B_BETA_PRODUCT_SHORTLIST.md` §2.2)
*(Assigning each of the `20` products strictly to its single worst active technical/evidence blocker: $S6 \succ S5 \succ S4 \succ S3 \succ S2 \succ S1$, before applying `Dim 6`)*
- **`S1` (Ready for Clearance):** **`0`**
- **`S2` (Rights-Blocked Only — All Facts, Provenance, Freshness & Schema Ready):** **`0`** *(all `20` products exceed the 21-day freshness SLA at `27–31` days old on `13 Dec 2026`, fail `manifest.mjs` identity checks, or lack JSON provenance)*
- **`S3` (Schema / Normalization Blocked Only):** **`0`** *(both Batch 3 CRMs — `HubSpot CRM` and `Pipedrive` — would otherwise sit in `S3`, but each carries `1` `Partially supported` `Zapier` integration claim placing them in `S5` under strict worst-blocker precedence)*
- **`S4` (Missing JSON Review Provenance — Batches 1 & 2 excluding `Clay`):** **`9`** (`Freshsales`, `Instantly`, `Pabbly Connect`, `Mixpanel` [Batch 1 unaudited]; `Zoho CRM`, `Apollo.io`, `Smartlead.ai`, `Customer.io`, `Make` [Batch 2 audited in `BATCH_2` Markdown only, missing JSON provenance])
- **`S5` (Unverified / `Requires verification` / `Unable to verify` / `Partially supported` / Quote-Only Opaque Pricing):** **`11`** (`Clay` [6 `Requires verification` + unaudited Batch 1], `June.so` [4 `Unable to verify` + 3 `Partially supported` + `0` public prices], `Workato` [4 quote-only `null` + 3 `Unable` + 3 `Unknown` triggers], `ZoomInfo` [3 quote-only `null` + 1 `Partially supported`], `Amplitude` [2 quote-only + 4 India `Unable`/`Partial`], `Plausible Analytics` [4 India `Unable`/`Partial`], `n8n` [4 India `Unable`/`Partial` + 2 `Unknown` triggers], `Zapier` [4 India `Unable`/`Partial` + `Unknown` trial], `PostHog` [4 India `Unable`/`Partial`], `HubSpot CRM` [1 `Partially supported` Zapier], `Pipedrive` [1 `Partially supported` Zapier])
- **`S6` (Admin / Conditional Holds or Pilot-Only):** **`0`** *(all `10` Batch-4 holds and `4` pilot-only products are strictly excluded from this locked `20`-product batch)*
- *Cross-reference note:* Under strict staleness SLA (`> 21 days`), **`20 / 20`** products also exceed freshness limits by `13 Dec 2026` (`27–31` days old since `12–16 Nov`). Total: **`0 + 0 + 0 + 9 + 11 + 0 = 20`** products.

### 4.3 Counts by Exact Blocker Category (`20` Products / `485` Product Claims / `2,414` Field Slots)

| Blocker Category | Affected Products (`of 20`) | Affected Records / Slots | Exact Cause & Reference |
|---|---:|---|---|
| **Commercial Republication (`Dim 6 = Restricted`)** | **20 (100%)** | `42 / 42` cited hostnames (`+ docs.customer.io`) | `docs/SOURCE_REGISTER.md` Section 6 rows (`0` `Allowed`); `validateGovernanceManifest()` rejects non-`Allowed` sources. |
| **Zero Governance Clearances** | **20 (100%)** | `2,414 / 2,414` field slots | `src/config/catalogue_governance.json` holds `"clearances": []`. |
| **`no_direct_fact_evidence` (Mandatory Identity & Metadata)** | **20 (100%)** | `1,857 / 2,414` field slots (`76.9%`) | `0/20` products have direct `fact_evidence` rows for `product.{name, category, product_url}`, `vendor.website_url`, `9/10` pricing fields, `6/8` integration fields. |
| **Schema / Normalization Mismatch (`manifest.mjs`)** | **20 (100%)** | `336 / 2,414` field slots (`13.9%`) | Prose `claim_value` fails exact string, array, or boolean `derivationRule` comparison (`8` Batch 2/3 descriptions, `15` `use_cases`, `20` `segments`/`api_status`/`IndiaSuitability` non-derived fields, `78` integrations, `6` Clay `null_claim_invalid`). |
| **Missing JSON Review Provenance (`reviewer_status` / `evidence_type`)** | **10 (50%)** | `275 / 485` claims (`56.7%`) | Batch 1 (`150` claims, unaudited) + Batch 2 (`125` claims, audited in Markdown `BATCH_2_EVIDENCE_AUDIT_MANIFEST.md` only, missing in JSON) + missing `evidence_sources.json` verification keys in Batches 1–2. |
| **Unverified / Uncertain Claims (`Unable to verify`, `Partially supported`, `Requires verification`)** | **20 (100% incl. `unknown` India)** | `37` Batch 3/5 JSON + `15` Batch 2 MD Partial + `6` Clay `ReqVer` + `Batch 1` unreviewed | Batch 5 (`22 Unable`, `9 Partial`), Batch 3 (`3 Partial`), Batch 2 MD (`15 Partial`), Batch 1 (`6 Clay ReqVer`; `150` unaudited). |
| **Opaque Quote-Only / Null Currency Pricing** | **5 (25%)** | `10 / 123` pricing plans | `Workato` (`4/4`), `ZoomInfo` (`3/3`), `June.so` (`1/1`), `Customer.io` (`1/5`), `Make` (`1/8`). |
| **USD vs Confirmed INR Billing Discrepancy** | **3 (15%)** | `23` plans (`Freshsales` 7, `Pabbly` 7, `Zoho` 9) | `india_suitability.json` confirms INR billing, yet `pricing_plans.json` stores `USD` (`0 INR` in corpus). |
| **Integration Trigger & API Doc URL Gaps** | **11 (55%)** | `24` trigger gaps, `26` missing URLs, `7` `Vendor-claimed` | Batch 1 (`19` `null` trigger + `19` no URL), Batch 2 (`5` `Vendor-claimed`/no URL), Batch 3 (`2` `Vendor-claimed`/no URL), Batch 5 (`5` `"Unknown"` triggers on `n8n` [2] & `Workato` [3]). |
| **Temporal Freshness Drift (`> 21` Days)** | **20 (100%)** | `485 / 485` claims | Captured `2026-11-12`–`16` (`27–31` days old on `13 Dec 2026`; `42–46` days old on `28 Dec 2026`). |

---

## 5. Product-by-Product Audit, Field Readiness & Original Profile Content (`1`–`20`)

> **Note on Original Profile Content:** All 20 descriptions in `data/research/batch-{1,2,3,5}/products.json` were reviewed against `EDITORIAL_STANDARDS.md` and `SOURCE_REGISTER.md`. Existing marketing slogans, testimonials, logos, and screenshots are excluded (`0` promotional assets). Each profile below provides a **prepared, standardized, original factual description** suitable strictly for internal catalogue staging (NOT authorized for publication).

---

### 1. Freshsales (`freshsales` | `prod_freshsales` | `ven_freshworks` | Batch 1)
- **Category & URL:** `CRM and Revenue Operations` | `https://www.freshworks.com/crm/sales/` | Vendor: `Freshworks Inc.` (`US`; Indian operating subsidiary `Freshworks Technologies India Pvt. Ltd.`)
- **Prepared Original Description (Internal Staging Only):** Cloud B2B CRM platform providing contact and account management, visual sales pipelines, activity timelines, workflow rules, and plan-gated lead scoring, with a published REST API and domestic Indian entity, INR billing, and GST invoicing support.
- **Evidence & Sources (`2026-11-12`, `accessed_on: 2026-11-12`, `29` claims: `28 High / 1 Medium`, **`29/29 MISSING_JSON` review provenance**):**
  - `www.freshworks.com` (Sec 6 Row 23: `https://www.freshworks.com/`, `/crm/sales/`, `/crm/pricing/`, `/terms/`) — `approved_manual_only`, `Dim 5: Allowed`, `Dim 6: Restricted`.
  - `developer.freshsales.io` (Row 24: `https://developer.freshsales.io/api/`) — `approved_manual_only`, `Dim 5: Allowed`, `Dim 6: Restricted`.
- **Field-Group Readiness & Decisions:**
  - *Product Metadata (`14` slots, `4` mocked pass: `description`, `primary_use_cases`, `slug`, `vendor_slug`):* **`permission_required`** (`10` fail `no_direct_fact_evidence`/`tech_fail` on identity, segments, deployment, API, trial, free plan).
  - *Vendor (`4` slots, `1` mocked pass: `slug`):* **`permission_required`** (`name` prose mismatch; `website_url`/`hq_country` missing direct evidence).
  - *Pricing Plans (`7` plans / `70` slots, `7` mocked pass on `listed_price`):* **`permission_required`** + **`internal_only`** (**contradiction:** all 7 stored as `USD` while India suitability confirms INR billing; `63` plan-attribute slots fail `no_direct_fact_evidence`).
  - *Integrations (`4` ints / `32` slots, `0` mocked pass):* **`internal_only`** (`4/4` `trigger_model: null` and `0` `api_documentation_url` links).
  - *India Suitability (`10` slots, `0` mocked pass):* **`restricted`** + **`unknown`** (`data_residency_options: "Unknown"`, `Medium` confidence; domestic `INR`/`GST` `confirmed` fails `derivation_mismatch` due to prose `claim_value`).
  - *Internal Research Metadata:* **`internal_only`** (`0` Markdown/JSON review fields; `2026-11-12` snapshot stale at 31 days).
- **Exact Blockers & Missing/Contradictory Facts:** `www.freshworks.com` §5 explicitly restricts competitive benchmarking (`permission_required`); unaudited Batch 1 provenance; `USD` vs `INR` pricing contradiction (`0 INR` stored vs `DATA_ARCHITECTURE_AUDIT.md` claim); `4/4` null integration triggers & missing doc URLs; `data_residency_options` unknown.

---

### 2. Clay (`clay` | `prod_clay` | `ven_clay` | Batch 1)
- **Category & URL:** `Prospecting and Enrichment` | `https://www.clay.com` | Vendor: `Clay Software, Inc.` (`US` / Delaware)
- **Prepared Original Description (Internal Staging Only):** Spreadsheet-style data enrichment and outbound workflow platform that queries multiple third-party B2B data providers sequentially, runs web research tasks, and syncs enriched lead tables to connected CRMs on credit-based USD plans.
- **Evidence & Sources (`2026-11-12`, `accessed_on: 2026-11-12`, `30` claims: `19 High / 11 Medium`, **`30/30 MISSING_JSON` review provenance**):**
  - `www.clay.com` (Row 25: `/`, `/pricing`, `/faq/how-much-does-it-cost`, `/terms`, plus unlinked `src_batch1_clay_faq_features` `/faq/what-features-are-included-in-the-new-plans-how-do-i-pick-the-right-plan`), `university.clay.com` (Row 27), `developers.clay.com` (Row 28) — all `approved_manual_only`, `Dim 5: Allowed`, `Dim 6: Restricted`.
- **Field-Group Readiness & Decisions:**
  - *Product Metadata (`4/14` mocked pass: `description`, `primary_use_cases`, `slug`, `vendor_slug`):* **`internal_only`** (Batch 1 unaudited + mandatory identity `no_direct_fact_evidence`).
  - *Vendor (`1/4` mocked pass: `slug`):* **`internal_only`**.
  - *Pricing Plans (`8` plans / `80` slots: `1` Free `$0` public, **`6` `Requires verification`**, `1` Custom; `2/80` mocked pass):* **`internal_only`** / **`unknown`** (**6 tiers fail `validateFieldSpecificNullClaim()` with `null_claim_invalid`** because `fact_evidence` cites dollar figures `$149`–`$800` in prose while storing `listed_price: null`).
  - *Integrations (`5` ints / `40` slots, `0` mocked pass):* **`internal_only`** (`5/5` `trigger_model: null` and `0` `api_documentation_url` links).
  - *India Suitability (`2/10` mocked pass: derived `inr`/`gst` `null`):* **`unknown`** (`inr_billing_status`, `gst_invoice_status` = `unknown`; `5` Medium-confidence claims).
  - *Internal Research Metadata:* **`internal_only`**.
- **Exact Blockers & Missing/Contradictory Facts:** `6/8` pricing plans `Requires verification` & contradictory (`pricing` page vs FAQ credit/tier totals); `30` unaudited Batch 1 claims; `11/30` `Medium` confidence; `5/5` null triggers/missing integration URLs; `src_batch1_clay_faq_features` unlinked; `Dim 6: Restricted`.

---

### 3. Instantly (`instantly` | `prod_instantly` | `ven_instantly` | Batch 1)
- **Category & URL:** `Sales Engagement and Outbound` | `https://instantly.ai` | Vendor: `Instantly Technologies Inc.` (`US` / Delaware)
- **Prepared Original Description (Internal Staging Only):** Outbound cold-email sequencing and deliverability platform supporting multi-mailbox sender rotation, automated warmup, campaign analytics, and optional add-on B2B lead credits via self-serve USD subscriptions and an authenticated REST API v2.
- **Evidence & Sources (`2026-11-12`, `accessed_on: 2026-11-12`, `34` claims: `30 High / 4 Medium`, **`34/34 MISSING_JSON` review provenance**):**
  - `instantly.ai` (Row 29: `/`, `/pricing`, `/terms`), `developer.instantly.ai` (Row 30: `/api-v2`) — all `approved_manual_only`, `Dim 5: Allowed`, `Dim 6: Restricted`.
- **Field-Group Readiness & Decisions:**
  - *Product (`5/14` mocked pass: `description`, `primary_use_cases`, `free_plan_available`, `slug`, `vendor_slug`):* **`permission_required`**.
  - *Vendor (`1/4` mocked pass: `slug`):* **`permission_required`**.
  - *Pricing Plans (`14` plans / `140` slots: `12` public USD, `2` custom; `14/140` mocked pass on `listed_price`):* **`permission_required`**.
  - *Integrations (`3` ints / `24` slots, `0` mocked pass):* **`internal_only`** (`3/3` `trigger_model: null` & `0` `api_documentation_url` links).
  - *India Suitability (`2/10` mocked pass: derived `inr`/`gst` `null`):* **`unknown`** (`4` Medium-confidence cross-border billing/support claims).
  - *Internal Research Metadata:* **`internal_only`**.
- **Exact Blockers & Missing/Contradictory Facts:** `instantly.ai` Terms §4 restrict subscriber benchmarking (`permission_required`); heaviest Batch-1 provenance rework (`34` completely unaudited claims); `14` complex add-on/bundle plans; `3/3` null integration triggers & missing doc URLs; `Dim 6: Restricted`.

---

### 4. Customer.io (`customer-io` | `prod_customerio` | `ven_customerio` | Batch 2)
- **Category & URL:** `Marketing Automation and ABM` | `https://customer.io/` | Vendor: `Peaberry Software, Inc. dba Customer.io` (`United States`)
- **Prepared Original Description (Internal Staging Only):** Event-driven lifecycle messaging and customer engagement platform supporting segmented email, push, SMS, and in-app campaigns, visual journey automation, webhook actions, and data-warehouse sync with US and EU data residency options.
- **Evidence & Sources (`2026-11-14`, `accessed_on: 2026-11-14`, `23` claims: `14 High / 9 Medium`, **`23/23 MISSING_JSON` review provenance**; Markdown `BATCH_2` ledger: `20 Verified against source`, `3 Partially supported`):**
  - `customer.io` (Row 6: `/`, `/pricing/`, `/legal/terms-of-service/`, `/docs/integrations/sources/segment/`, `/docs/integrations/destinations/mixpanel/`, `/docs/journeys/webhooks/`, `/docs/integrations/data-warehouses/snowflake/`, plus unlinked `src_batch2_customerio_api` `/docs/api/` and `src_batch2_customerio_case_study` `/learn/case-studies/livestorm`) — `approved_manual_only`, `Dim 5: Allowed`, `Dim 6: Restricted`.
  - Canonical docs hostname **`docs.customer.io`** registered in `SOURCE_REGISTER.md` §1.4 / §2.4.1 / §6.2 per Product Owner decision `D-016` (`WP-C1`, `2026-12-07`); `ULQ-03` remains unresolved, individual rights decision remains `PENDING`, zero commercial republication clearance.
- **Field-Group Readiness & Decisions:**
  - *Product (`2/14` mocked pass: `slug`, `vendor_slug`):* **`permission_required`** (`description` fails solely on `'Customer.io: '` prefix).
  - *Vendor (`1/4` mocked pass: `slug`):* **`permission_required`**.
  - *Pricing Plans (`5` plans / `50` slots: `4 USD` Essentials/Premium Monthly+Annual + `1 Enterprise` `currency: null`; `5/50` mocked pass on `listed_price`):* **`permission_required`** (Enterprise `currency: null` lacks null-confirming `fact_evidence`; Monthly+Annual triggers `"Pricing varies"` in card summary).
  - *Integrations (`5` ints / `40` slots, `0` mocked pass):* **`permission_required`** (`Zapier` is `Vendor-claimed` / `Partially supported` without `api_documentation_url`; `4` have `customer.io/docs/` URLs).
  - *India Suitability (`2/10` mocked pass: derived `inr`/`gst` `null`):* **`unknown`** (`inr_billing_status`, `gst_invoice_status` = `unknown`; `local_availability` `Partially supported` in Batch-2 MD; `7` Medium claims).
  - *Internal Research Metadata:* **`internal_only`** (`BATCH_2` Markdown provenance not ported to JSON).
- **Exact Blockers & Missing/Contradictory Facts:** `customer.io` asset-reproduction Terms clause (`D-016` / `ULQ-03` unresolved, `Customer.io` individual rights `PENDING`); missing JSON provenance (`23` rows); `1` `currency: null` Enterprise tier; `target_customer_segments` & `Zapier` & `ind_primary` `Partially supported` in `BATCH_2` MD; `2` unlinked source rows (`docs/api/`, `case-studies/livestorm`); `'Customer.io: '` description prefix mismatch.

---

### 5. Pabbly Connect (`pabbly-connect` | `prod_pabbly_connect` | `ven_magnet_brains` | Batch 1)
- **Category & URL:** `Workflow Automation` | `https://www.pabbly.com/connect/` | Vendor: `Magnet Brains Software Technology Pvt. Ltd.` (`IN`)
- **Prepared Original Description (Internal Staging Only):** Cloud workflow automation platform operated by an Indian software entity, enabling multi-step app triggers, webhooks, filters, and routers without charging task fees on internal steps, with domestic INR billing and GST invoicing support.
- **Evidence & Sources (`2026-11-12`, `accessed_on: 2026-11-12`, `28` claims: `27 High / 1 Medium`, **`28/28 MISSING_JSON` review provenance**):**
  - `www.pabbly.com` (Row 33: `/`, `/connect/`, `/connect/pricing/`, `/terms-conditions/`), `docs.pabbly.com` (Row 34) — `approved_manual_only`, `Dim 5: Allowed`, `Dim 6: Restricted`.
- **Field-Group Readiness & Decisions:**
  - *Product (`4/14` mocked pass: `description`, `primary_use_cases`, `slug`, `vendor_slug`):* **`permission_required`** (`API_status: No API / Undocumented` -> `api_available: false`).
  - *Vendor (`1/4` mocked pass: `slug`):* **`permission_required`**.
  - *Pricing Plans (`7` plans / `70` slots: `7 USD`, **`0 INR`**; `7/70` mocked pass):* **`permission_required`** + **`internal_only`** (**USD vs confirmed INR billing mismatch**).
  - *Integrations (`3` ints / `24` slots, `0` mocked pass):* **`internal_only`** (`3/3` `trigger_model: null` & `0` `api_documentation_url`).
  - *India Suitability (`0/10` mocked pass):* **`restricted`** + **`unknown`** (`data_residency_options: "Unknown"`, `Medium`; `confirmed` INR/GST prose strings fail `derivation_mismatch`).
  - *Internal Research Metadata:* **`internal_only`**.
- **Exact Blockers & Missing/Contradictory Facts:** `www.pabbly.com` Terms + `Dim 6: Restricted`; zero Markdown/JSON review provenance (`28` unaudited Batch-1 claims); **currency contradiction** (`USD` stored vs domestic `INR` confirmed); `data_residency_options: Unknown`; `3/3` null integration triggers & missing doc URLs; no public API.

---

### 6. Zoho CRM (`zoho-crm` | `prod_zoho_crm` | `ven_zoho` | Batch 2)
- **Category & URL:** `CRM and Revenue Operations` | `https://www.zoho.com/crm/` | Vendor: `Zoho Corporation Pvt. Ltd.` (`India`; note corporate naming variance below)
- **Prepared Original Description (Internal Staging Only):** Cloud CRM software supporting lead and deal pipeline management, workflow automation, omnichannel customer communication, and REST API v6 integrations, operated by Zoho Corporation Private Limited with domestic INR billing, GST invoicing, and Chennai and Mumbai data centers.
- **Evidence & Sources (`2026-11-14`, `accessed_on: 2026-11-14`, `28` claims: `25 High / 3 Medium`, **`28/28 MISSING_JSON` review provenance**; Markdown `BATCH_2` ledger: `26 Verified against source`, `2 Partially supported`):**
  - `www.zoho.com` (Row 1: `/`, `/crm/`, `/crm/zohocrm-pricing.html`, `/crm/office-365-integration.html`, `/in/books/help/integrations/crm-integration.html`, `/terms.html`, `/crm/support-plans.html`, `/security.html`, `/legal/zoho-contracting-entities.html`, plus unlinked `src_batch2_zoho_api` `/crm/developer/docs/api/v6/`), `help.zoho.com` (Row 38: `google-apps-sync-crm-integration`, `slack-crm-integration`) — all `approved_manual_only`, `Dim 5: Allowed`, `Dim 6: Restricted`.
- **Field-Group Readiness & Decisions:**
  - *Product (`2/14` mocked pass: `slug`, `vendor_slug`):* **`restricted`** (`description` fails due to `'Zoho CRM: '` prefix in `fact_evidence`).
  - *Vendor (`1/4` mocked pass: `slug`):* **`restricted`**.
  - *Pricing Plans (`9` plans / `90` slots: `9 USD`, **`0 INR`**; `9/90` mocked pass on `listed_price`):* **`internal_only`** (**contradiction:** `pricing_plans.json` stores `USD` while `india_suitability.json` confirms `INR` billing; Monthly+Annual triggers `"Pricing varies"` on `/software`).
  - *Integrations (`5` ints / `40` slots, `0` mocked pass):* **`restricted`** (`Zapier` is `Vendor-claimed` / `Partially supported` without `api_documentation_url`; `4` verified native/API docs).
  - *India Suitability (`0/10` mocked pass):* **`restricted`** (only product confirming all four domestic pillars — entity, INR, GST, Chennai+Mumbai DCs — yet prose sentences fail strict `manifest.mjs` string/`confirmed` derivation).
  - *Internal Research Metadata:* **`internal_only`** (`BATCH_2` Markdown provenance not synced to JSON).
- **Exact Blockers & Missing/Contradictory Facts:** `Dim 6: Restricted` on `www.zoho.com` & `help.zoho.com`; missing JSON `reviewer_status` & `evidence_type` (`28` claims); **`USD` vs `INR` pricing table mismatch**; vendor naming inconsistency (`Zoho Corporation Pvt. Ltd.` in JSON vs `Zoho Corporation Private Limited` in §26 vs `Zoho Corporation` in Sec 6); standalone `Zoho API Terms of Use` URL missing (noted in `PHASE_5B_STAGE_1_EVIDENCE_PACKET.md`); unlinked `src_batch2_zoho_api`; `Zapier` & `segments` `Partially supported`.

---

### 7. Apollo.io (`apollo` | `prod_apollo` | `ven_apollo` | Batch 2)
- **Category & URL:** `Prospecting and Enrichment` | `https://www.apollo.io/` | Vendor: `ZenProspect, Inc. dba Apollo.io` (`United States`)
- **Prepared Original Description (Internal Staging Only):** B2B sales intelligence and outreach platform combining a searchable business contact database, data enrichment, email sequences, and bidirectional CRM integrations under tiered USD seat-and-credit subscriptions.
- **Evidence & Sources (`2026-11-14`, `accessed_on: 2026-11-14`, `24` claims: `13 High / 11 Medium`, **`24/24 MISSING_JSON` review provenance**; Markdown `BATCH_2`: `20 Verified`, `4 Partially supported`, `1 Unsupported` removed `int_apollo_linkedin`):**
  - `www.apollo.io` (Row 2: `/`, `/terms`, `/pricing`), `knowledge.apollo.io` (Row 39: Salesforce, HubSpot, Gmail guides), unlinked `docs.apollo.io` (Row 3, mapped to Row 2 in `APPROVED_SUBDOMAIN_MAPPINGS`) — all `approved_manual_only`, `Dim 5: Allowed`, `Dim 6: Restricted`.
- **Field-Group Readiness & Decisions:**
  - *Product (`2/14` mocked pass: `slug`, `vendor_slug`):* **`permission_required`**.
  - *Vendor (`1/4` mocked pass: `slug`):* **`permission_required`**.
  - *Pricing Plans (`7` plans / `70` slots: `7 USD`; `7/70` mocked pass):* **`permission_required`**.
  - *Integrations (`4` ints / `32` slots, `0` mocked pass):* **`permission_required`** (`Zapier` `Vendor-claimed` / `Partially supported`, no URL).
  - *India Suitability (`2/10` mocked pass: derived `inr`/`gst` `null`):* **`unknown`** (`inr_billing_status`, `gst_invoice_status` = `unknown`; `India_data_coverage: Moderate` is `Partially supported` in `BATCH_2` MD; `8` India claims `Medium` confidence).
  - *Internal Research Metadata:* **`internal_only`**.
- **Exact Blockers & Missing/Contradictory Facts:** Strict B2B contact-directory anti-harvesting Terms (`permission_required`); `11/24` (`45.8%`) claims `Medium` confidence; `BATCH_2` JSON provenance missing; `'Apollo.io: '` desc prefix mismatch; unlinked `docs.apollo.io` source row; `India_data_coverage` lacks domestic MCA/GST registry verification (`Partially supported`).

---

### 8. Smartlead.ai (`smartlead` | `prod_smartlead` | `ven_smartlead` | Batch 2)
- **Category & URL:** `Sales Engagement and Outbound` | `https://www.smartlead.ai/` | Vendor: `521 Products Pty Ltd` (`Australia`)
- **Prepared Original Description (Internal Staging Only):** Automated cold-email outreach platform offering multi-inbox warmup, sender account rotation, unified reply management, and documented webhook/REST API v1 endpoints on flat-rate monthly and annual USD tiers.
- **Evidence & Sources (`2026-11-14`, `accessed_on: 2026-11-14`, `23` claims: `13 High / 10 Medium`, **`23/23 MISSING_JSON` review provenance**; Markdown `BATCH_2`: `19 Verified`, `4 Partially supported`, `1 Unsupported` removed `int_smartlead_clay`):**
  - `www.smartlead.ai` (Row 4: `/`, `/new-terms-and-conditions`, `/pricing`, `/faq`), `api.smartlead.ai` (Row 5 / mapped to Row 4: `/reference/webhook-settings`, unlinked `/reference/`), `helpcenter.smartlead.ai` (Row 40: HubSpot setup guide) — all `approved_manual_only`, `Dim 5: Allowed`, `Dim 6: Restricted`.
- **Field-Group Readiness & Decisions:**
  - *Product (`2/14` mocked pass: `slug`, `vendor_slug`):* **`restricted`** (`description` fails on `'Smartlead.ai: '` prefix).
  - *Vendor (`1/4` mocked pass: `slug`):* **`restricted`**.
  - *Pricing Plans (`6` plans / `60` slots: `6 USD`; `6/60` mocked pass):* **`restricted`** (Monthly+Annual triggers `"Pricing varies"` on card).
  - *Integrations (`4` ints / `32` slots, `0` mocked pass):* **`internal_only`** / **`permission_required`** (`Zapier` & `Make` are `Vendor-claimed` / `Partially supported` without `api_documentation_url`).
  - *India Suitability (`2/10` mocked pass: derived `inr`/`gst` `null`):* **`unknown`** (`inr_billing_status`, `gst_invoice_status` = `unknown`; `6` India claims `Medium` confidence).
  - *Internal Research Metadata:* **`internal_only`**.
- **Exact Blockers & Missing/Contradictory Facts:** `Dim 6: Restricted` on all 3 hostnames; JSON provenance missing (`23` rows); `10/23` `Medium` confidence (`4` `Partially supported` in MD); `2/4` integrations `Vendor-claimed` without docs URLs; unlinked `src_batch2_smartlead_api`; `'Smartlead.ai: '` description prefix mismatch.

---

### 9. Make (`make` | `prod_make` | `ven_make` | Batch 2)
- **Category & URL:** `Workflow Automation` | `https://www.make.com/en` | Vendor: `Celonis SE` (`Germany`)
- **Prepared Original Description (Internal Staging Only):** Visual workflow and iPaaS automation platform owned by Celonis SE that connects SaaS APIs, webhooks, and data routers across multi-step scenarios priced by monthly operations volume in USD and a custom Enterprise tier.
- **Evidence & Sources (`2026-11-14`, `accessed_on: 2026-11-14`, `27` claims: `19 High / 8 Medium`, **`27/27 MISSING_JSON` review provenance**; Markdown `BATCH_2`: `25 Verified`, `2 Partially supported`):**
  - `www.make.com` (Row 7: `/en`, `/terms-and-conditions`, `/en/pricing`, unlinked `src_batch2_make_api` `/en/help/tools/make-api`; `Dim 3: Prohibited` due to active Cloudflare HTTP 403 WAF), `apps.make.com` (Row 41: Google Sheets, Slack, Airtable, HubSpot CRM, Webhooks) — `approved_manual_only`, `Dim 5: Allowed`, `Dim 6: Restricted`.
- **Field-Group Readiness & Decisions:**
  - *Product (`2/14` mocked pass: `slug`, `vendor_slug`):* **`permission_required`** (`'Make: '` desc prefix mismatch).
  - *Vendor (`1/4` mocked pass: `slug`):* **`permission_required`**.
  - *Pricing Plans (`8` plans / `80` slots: `7 USD`, `1` Custom `currency: null`; `8/80` mocked pass):* **`permission_required`** (Enterprise `currency: null` lacks null-confirming `fact_evidence`).
  - *Integrations (`5` ints / `40` slots, `0` mocked pass):* **`permission_required`** (all `5` have `apps.make.com` doc URLs and triggers, but fail prose-vs-enum `manifest.mjs` checks).
  - *India Suitability (`2/10` mocked pass: derived `inr`/`gst` `null`):* **`unknown`** (`inr_billing_status`, `gst_invoice_status` = `unknown`; `6` India `Medium` claims; note MD states `USD/EUR billing` on pricing while JSON stores `USD`/`null` only).
  - *Internal Research Metadata:* **`internal_only`**.
- **Exact Blockers & Missing/Contradictory Facts:** Active Cloudflare HTTP 403 bot block (`Dim 3: Prohibited`) & anti-extraction Terms (`permission_required`); JSON provenance missing (`27` rows); Enterprise `currency: null`; unlinked `src_batch2_make_api`; `'Make: '` desc prefix mismatch.

---

### 10. Mixpanel (`mixpanel` | `prod_mixpanel` | `ven_mixpanel` | Batch 1)
- **Category & URL:** `Analytics and Attribution` | `https://mixpanel.com` | Vendor: `Mixpanel, Inc.` (`US` / Delaware)
- **Prepared Original Description (Internal Staging Only):** Event-based product analytics platform for tracking web and mobile user journeys, retention cohorts, conversion funnels, and A/B experiments via documented ingestion and query APIs on Free, Growth, and Enterprise USD plans.
- **Evidence & Sources (`2026-11-12`, `accessed_on: 2026-11-12`, `29` claims: `27 High / 2 Medium`, **`29/29 MISSING_JSON` review provenance**):**
  - `mixpanel.com` (Row 35: `/`, `/pricing/`, `/legal/terms-of-use/`), `docs.mixpanel.com` (Row 37) — `approved_manual_only`, `Dim 5: Allowed`, `Dim 6: Restricted`.
- **Field-Group Readiness & Decisions:**
  - *Product (`4/14` mocked pass: `description`, `primary_use_cases`, `slug`, `vendor_slug`):* **`permission_required`**.
  - *Vendor (`1/4` mocked pass: `slug`):* **`permission_required`**.
  - *Pricing Plans (`8` plans / `80` slots: `7 USD`, `1 Custom`; `8/80` mocked pass on `listed_price`):* **`permission_required`**.
  - *Integrations (`4` ints / `32` slots, `0` mocked pass):* **`internal_only`** (`4/4` `trigger_model: null` & `0` `api_documentation_url`).
  - *India Suitability (`2/10` mocked pass: derived `inr`/`gst` `null`):* **`unknown`** (`inr_billing_status`, `gst_invoice_status` = `unknown`, `Medium`).
  - *Internal Research Metadata:* **`internal_only`**.
- **Exact Blockers & Missing/Contradictory Facts:** `mixpanel.com` Terms restrict external commercial dataset extraction (`permission_required`); completely unaudited Batch-1 JSON (`29` claims); `4/4` null integration triggers & missing doc URLs; `2026-11-12` capture stale.

---

### 11. HubSpot CRM (`hubspot-crm` | `prod_hubspot_crm` | `ven_hubspot` | Batch 3)
- **Category & URL:** `CRM and Revenue Operations` | `https://www.hubspot.com/products/crm` | Vendor: `HubSpot, Inc.` (`USA`; India contracts on/after `2025-07-14` via `HubSpot India Private Limited`)
- **Prepared Original Description (Internal Staging Only):** CRM platform uniting deal pipeline tracking, contact management, email logging, and reporting across Sales, Marketing, and Service Hubs, with a free tier, tiered USD plans, documented OAuth/Private App APIs, and `HubSpot India Private Limited` contracting for eligible Indian contracts from 14 July 2025.
- **Evidence & Sources (`2026-11-15`, `accessed_on: 2026-11-15`, `24` claims: `23 Verified against source` [`23 High`], `1 Partially supported` [`1 Medium`]; `7 Verbatim / 17 Source-grounded paraphrase`; `0 MISSING_JSON`):**
  - `www.hubspot.com` (Row 9: `/`, `/pricing/crm`), `developers.hubspot.com` (Row 42: `/docs/`), `legal.hubspot.com` (Row 78: `/terms-of-service`, `/jst-india`) — all `approved_manual_only`, `Dim 5: Allowed`, `Dim 6: Restricted`.
- **Field-Group Readiness & Decisions:**
  - *Product (`2/14` mocked pass: `slug`, `vendor_slug`):* **`restricted`** (`description` fails due to older shorter wording in `evd_batch3_hubspot_*`).
  - *Vendor (`1/4` mocked pass: `slug`):* **`restricted`** (zero direct `fact_evidence` for `name`, `website_url`, `hq_country`).
  - *Pricing Plans (`6` plans / `60` slots: `6 USD`; `6/60` mocked pass):* **`restricted`** (`Monthly`/`Annual` + `Per User`/`Flat Rate`/`Per Volume` mix yields `"Pricing varies"` on card).
  - *Integrations (`5` ints / `40` slots, `0` mocked pass):* **`restricted`** (`Zapier` `Vendor-claimed` / `Partially supported` without `api_documentation_url`; `4` verified native/API docs).
  - *India Suitability (`2/10` mocked pass: derived `inr`/`gst` `null`):* **`unknown`** / **`restricted`** (`inr_billing_status`, `gst_invoice_status` = `unknown` while `jst-india` notes GST charged extra under India terms; `local_availability` is `Direct Indian Legal Entity`).
  - *Internal Research Metadata:* **`internal_only`** (complete JSON provenance).
- **Exact Blockers & Missing/Contradictory Facts:** `Dim 6: Restricted` on all 3 hostnames; standalone `Website Terms of Use` URL missing from `evidence_sources.json` (flagged in `PHASE_5B_STAGE_1_EVIDENCE_PACKET.md`); older `description` claim mismatch; `1` `Partially supported` Zapier connector; `INR`/`GST` JSON fields set `unknown` despite `jst-india` note that GST is charged extra (`needs crisp India tax clarification`); `no_direct_fact_evidence` across identity/enum/pricing/integration slots; `28d` age.

---

### 12. Pipedrive (`pipedrive` | `prod_pipedrive` | `ven_pipedrive` | Batch 3)
- **Category & URL:** `CRM and Revenue Operations` | `https://www.pipedrive.com/` | Vendor: `Pipedrive Inc.` (`USA` / Estonia subsidiary `Pipedrive OÜ`)
- **Prepared Original Description (Internal Staging Only):** Sales pipeline CRM centered on activity-based deal progression, visual kanban stages, email tracking, workflow automation, and REST API v1 integrations on tiered per-seat USD plans with a 14-day free trial and no perpetual free plan.
- **Evidence & Sources (`2026-11-15`, `accessed_on: 2026-11-15`, `26` claims: `25 Verified against source` [`25 High`], `1 Partially supported` [`1 Medium`]; `10 Verbatim / 16 Source-grounded paraphrase`; `0 MISSING_JSON`):**
  - `www.pipedrive.com` (Row 45: `/`, `/en/pricing`, `/en/terms-of-service`), `developers.pipedrive.com` (Row 46: `/docs/api/v1`) — `approved_manual_only`, `Dim 5: Allowed`, `Dim 6: Restricted`.
- **Field-Group Readiness & Decisions:**
  - *Product (`2/14` mocked pass: `slug`, `vendor_slug`):* **`restricted`** (`description` claim wording differs from `products.json`).
  - *Vendor (`1/4` mocked pass: `slug`):* **`restricted`**.
  - *Pricing Plans (`8` plans / `80` slots: `8 USD`; `8/80` mocked pass):* **`restricted`** (Monthly+Annual triggers `"Pricing varies"` on card).
  - *Integrations (`5` ints / `40` slots, `0` mocked pass):* **`restricted`** (`Zapier` `Vendor-claimed` / `Partially supported`, no URL; `4` verified).
  - *India Suitability (`2/10` mocked pass: derived `inr`/`gst` `null`):* **`unknown`** (`inr_billing_status`, `gst_invoice_status` = `unknown`; US/Estonia entities, US/EU data centers).
  - *Internal Research Metadata:* **`internal_only`**.
- **Exact Blockers & Missing/Contradictory Facts:** `Dim 6: Restricted` on both hostnames; `1` `Partially supported` Zapier connector; `description` & `no_direct_fact_evidence` gaps; lacks Indian legal entity, INR billing, or Indian residency; `28d` age.

---

### 13. ZoomInfo (`zoominfo` | `prod_zoominfo` | `ven_zoominfo` | Batch 3)
- **Category & URL:** `Prospecting and Enrichment` | `https://www.zoominfo.com/` | Vendor: `ZoomInfo Technologies LLC` (`USA`)
- **Prepared Original Description (Internal Staging Only):** Enterprise B2B contact, firmographic, and buyer-intent database platform delivering direct-dial lookup, CRM enrichment, and authenticated enterprise API access under custom quote-only annual contracts with no free plan or self-serve trial.
- **Evidence & Sources (`2026-11-15`, `accessed_on: 2026-11-15`, `21` claims: `20 Verified against source` [`20 High`], `1 Partially supported` [`1 Medium`]; `1 Verbatim / 20 Source-grounded paraphrase`; `0 MISSING_JSON`):**
  - `www.zoominfo.com` (Row 49: `/`, `/pricing`, `/about-zoominfo/terms-of-service`; `Dim 3: Prohibited` due to anti-bot controls), `api-docs.zoominfo.com` (Row 50: `/`) — `approved_manual_only`, `Dim 5: Allowed`, `Dim 6: Restricted`.
- **Field-Group Readiness & Decisions:**
  - *Product (`2/14` mocked pass: `slug`, `vendor_slug`):* **`restricted`**.
  - *Vendor (`1/4` mocked pass: `slug`):* **`restricted`**.
  - *Pricing Plans (`3` plans / `30` slots: **`3` `Custom / quote-based`, `3 currency: null`**; `0/30` mocked pass):* **`unknown`** (`0` public numeric prices; fails `listed_price` & `currency` evidence).
  - *Integrations (`5` ints / `40` slots, `0` mocked pass):* **`restricted`** (all 5 verified with `api-docs.zoominfo.com` URLs).
  - *India Suitability (`2/10` mocked pass: derived `inr`/`gst` `null`):* **`unknown`** (`India_data_coverage` `Partially supported`; `inr`/`gst` `unknown`).
  - *Internal Research Metadata:* **`internal_only`**.
- **Exact Blockers & Missing/Contradictory Facts:** **`0` transparent public prices (`3/3` quote-only `null` currency)**, violating Stack Builder numeric-cost determinism for self-serve buyers; `Dim 6: Restricted` & `Dim 3: Prohibited` (Cloudflare); `description` wording mismatch; `India_data_coverage` `Partially supported`; `28d` age.

---

### 14. Amplitude (`amplitude` | `prod_amplitude` | `ven_amplitude` | Batch 5)
- **Category & URL:** `Analytics and Attribution` | `https://amplitude.com/` | Vendor: `Amplitude, Inc.` (`USA` / Delaware)
- **Prepared Original Description (Internal Staging Only):** Behavioral product analytics platform tracking event funnels, retention cohorts, journey maps, and experimentation across web and mobile apps, with a free Starter plan, self-serve Plus USD pricing, and quote-based Growth and Enterprise tiers.
- **Evidence & Sources (`2026-11-15..16`, `accessed_on: 2026-11-15..16`, `20` claims: `16 Verified` [`16 High`], `3 Unable to verify` [`3 Unknown`], `1 Partially supported` [`1 Medium`]; `4 Verbatim / 16 Source-grounded paraphrase`; `0 MISSING_JSON`):**
  - `amplitude.com` (Row 73: `/`, `/pricing`, `/terms`), `www.amplitude.com` (Row 74: `/docs/apis`, destination-catalog guides) — `approved_manual_only`, `Dim 5: Allowed`, `Dim 6: Restricted`.
- **Field-Group Readiness & Decisions:**
  - *Product (`3/14` mocked pass: `description`, `slug`, `vendor_slug`):* **`restricted`**.
  - *Vendor (`1/4` mocked pass: `slug`):* **`restricted`**.
  - *Pricing Plans (`4` plans / `40` slots: `2 USD` Starter+Plus, **`2` `Custom / quote-based`** Growth+Enterprise; `2/40` mocked pass):* **`restricted`** (Growth & Enterprise quote tiers lack `listed_price` `null`-confirming claims).
  - *Integrations (`3` ints / `24` slots, `0` mocked pass):* **`restricted`** (all 3 verified with `www.amplitude.com/docs/` URLs).
  - *India Suitability (`3/10` mocked pass: derived `inr`/`gst` `null`, `data_residency_options`):* **`unknown`** (`GST_invoice_status`, `support_hours`, `support_region` = `Unable to verify`; `INR_billing_status` = `Partially supported`).
  - *Internal Research Metadata:* **`internal_only`**.
- **Exact Blockers & Missing/Contradictory Facts:** `Dim 6: Restricted`; `2/4` scale plans quote-based without numeric caps; `4` cross-border India billing/GST/support claims `Unable to verify` / `Partially supported`; `no_direct_fact_evidence` across identity/enum/pricing/integration slots; `27–28d` age.

---

### 15. June.so (`june` | `prod_june` | `ven_june` | Batch 5)
- **Category & URL:** `Analytics and Attribution` | `https://www.june.so/` | Vendor: `June Inc.` (`USA`; unresolved relation to `June Technology Inc.`)
- **Prepared Original Description (Internal Staging Only):** SaaS-focused product analytics tool built around company-level activation, feature adoption, retention, and CRM sync for HubSpot, Attio, and Salesforce; public documentation lists custom pricing without published USD tiers and leaves trial availability and data residency undisclosed.
- **Evidence & Sources (`2026-11-15..16`, `accessed_on: 2026-11-15..16`, `17` claims: `10 Verified` [`10 High`], **`4 Unable to verify` [`4 Unknown`]**, **`3 Partially supported` [`3 Medium`]**; `1 Verbatim / 16 Source-grounded paraphrase`; `0 MISSING_JSON`):**
  - `help.june.so` (Row 77: 6 Help Center articles covering pricing, integrations, API, Terms), unlinked `www.june.so` (`src_batch5_june_corp`, Row 76) — `approved_manual_only`, `Dim 5: Allowed`, `Dim 6: Restricted`.
- **Field-Group Readiness & Decisions:**
  - *Product (`3/14` mocked pass: `description`, `slug`, `vendor_slug`):* **`internal_only`** (`trial_status: "Unknown"`).
  - *Vendor (`1/4` mocked pass: `slug`):* **`internal_only`** (**`associated_legal_entities` is `Partially supported`**: `June Inc.` in Terms updated `Jan 2023` vs `June Technology Inc.` unresolved).
  - *Pricing Plans (`1` plan / `10` slots: **`1` `Custom / quote-based`, `currency: null`**; `0/10` mocked pass):* **`unknown`** (`0` public numeric prices).
  - *Integrations (`3` ints / `24` slots, `0` mocked pass):* **`restricted`** (3 Help Center docs verified).
  - *India Suitability (`3/10` mocked pass: derived `inr`/`gst` `null`, `data_residency_options`):* **`unknown`** (**`legal_contracting_entity` `Partially supported`** + `data_residency_options`, `GST`, `support_hours`, `support_region` `Unable to verify` + `INR` `Partially supported`).
  - *Internal Research Metadata:* **`internal_only`**.
- **Exact Blockers & Missing/Contradictory Facts:** **Highest uncertainty ratio in Batch 5 (`7 / 17` = `41.2%` non-Verified claims)**; unresolved vendor legal entity (`June Inc.` vs `June Technology Inc.`, `2023` Terms); **`0` public pricing tiers (`currency: null`)**; `Unknown` trial status and data residency; unlinked `src_batch5_june_corp`; `Dim 6: Restricted`.

---

### 16. n8n (`n8n` | `prod_n8n` | `ven_n8n` | Batch 5)
- **Category & URL:** `Workflow Automation` | `https://n8n.io/` | Vendor: `n8n GmbH` (`Germany`)
- **Prepared Original Description (Internal Staging Only):** Fair-code workflow automation and API orchestration platform offered as self-hosted Community software and managed cloud plans priced per workflow execution in EUR, with code-node extensibility and documented public APIs.
- **Evidence & Sources (`2026-11-15..16`, `accessed_on: 2026-11-15..16`, `21` claims: `17 Verified` [`17 High`], `3 Unable to verify` [`3 Unknown`], `1 Partially supported` [`1 Medium`]; `2 Verbatim / 19 Source-grounded paraphrase`; `0 MISSING_JSON`):**
  - `n8n.io` (Row 69: `/`, `/pricing/`, `/terms/`), `docs.n8n.io` (Row 70: `/api/`, GitHub, Postgres, Slack nodes) — `approved_manual_only`, `Dim 5: Allowed`, `Dim 6: Restricted`.
- **Field-Group Readiness & Decisions:**
  - *Product (`3/14` mocked pass: `description`, `slug`, `vendor_slug`):* **`restricted`** (`deployment_type: "Hybrid"`).
  - *Vendor (`1/4` mocked pass: `slug`):* **`restricted`**.
  - *Pricing Plans (`5` plans / `50` slots: `4 EUR` [Community `$0`/€0 + 3 numeric Cloud tiers] + `1` Enterprise Custom; `4/50` mocked pass):* **`restricted`** (note: Enterprise custom quote in `EUR` lacks `listed_price` null-claim; `formatStartingPrice()` renders exact numeric `EUR` starting price cleanly if paid plans share Monthly/Per Volume!).
  - *Integrations (`3` ints / `24` slots, `0` mocked pass):* **`restricted`** / **`unknown`** (`Postgres` and `Slack` record `trigger_model: "Unknown"`; `GitHub` = `"Event"`).
  - *India Suitability (`3/10` mocked pass: derived `inr`/`gst` `null`, `data_residency_options`):* **`unknown`** (`3` `Unable to verify` + `1` `Partially supported` on India GST/INR/support).
  - *Internal Research Metadata:* **`internal_only`**.
- **Exact Blockers & Missing/Contradictory Facts:** `Dim 6: Restricted` (and Sustainable Use License covers software code only, not website terms); `4` India unknown/partial claims; `2/3` integration trigger models `Unknown`; Cloud hosting region not disclosed on pricing page; `3` page-level citations; `no_direct_fact_evidence`; `27–28d` age.

---

### 17. Plausible Analytics (`plausible-analytics` | `prod_plausible` | `ven_plausible` | Batch 5)
- **Category & URL:** `Analytics and Attribution` | `https://plausible.io/` | Vendor: `Plausible Insights OÜ` (`Estonia`)
- **Prepared Original Description (Internal Staging Only):** Cookieless, GDPR-oriented web analytics platform operated on European infrastructure by Plausible Insights OÜ, providing traffic dashboards, Google Search Console and Tag Manager integrations, a Stats API, and pageview-tiered monthly USD subscriptions with a free trial.
- **Evidence & Sources (`2026-11-15..16`, `accessed_on: 2026-11-15..16`, `20` claims: `16 Verified` [`16 High`], `3 Unable to verify` [`3 Unknown`], `1 Partially supported` [`1 Medium`]; `3 Verbatim / 17 Source-grounded paraphrase`; `0 MISSING_JSON`):**
  - `plausible.io` (Row 75: `/#pricing`, `/docs/*`, `/terms`) — single hostname, `approved_manual_only`, `Dim 5: Allowed`, `Dim 6: Restricted`.
- **Field-Group Readiness & Decisions:**
  - *Product (`3/14` mocked pass: `description`, `slug`, `vendor_slug`):* **`restricted`**.
  - *Vendor (`1/4` mocked pass: `slug`):* **`restricted`**.
  - *Pricing Plans (`4` plans / `40` slots: `3` uniform Monthly/USD `Per Volume` tiers + `1` Enterprise Custom; `3/40` mocked pass):* **`restricted`** (**cleanest pricing structure in corpus** — displays numeric USD starting price on `/software` without `"Pricing varies"`).
  - *Integrations (`3` ints / `24` slots, `0` mocked pass):* **`restricted`** (all 3 verified with `plausible.io/docs/` URLs).
  - *India Suitability (`2/10` mocked pass: derived `inr`/`gst` `null`):* **`unknown`** (`data_residency_options` had minor wording diff failing `string_mismatch`; `4` India GST/INR/support claims `Unable`/`Partial`).
  - *Internal Research Metadata:* **`internal_only`**.
- **Exact Blockers & Missing/Contradictory Facts:** `Dim 6: Restricted` (EU/Estonia Terms & 96/9/EC database directive note); `4` India unknown/partial claims; `data_residency_options` minor wording mismatch; Enterprise custom `listed_price` `null`-claim missing; `no_direct_fact_evidence`; `27–28d` age.

---

### 18. PostHog (`posthog` | `prod_posthog` | `ven_posthog` | Batch 5)
- **Category & URL:** `Analytics and Attribution` | `https://posthog.com/` | Vendor: `PostHog, Inc.` (`USA` / Delaware)
- **Prepared Original Description (Internal Staging Only):** Open-core product analytics and experimentation platform combining event tracking, session replay, feature flags, A/B testing, surveys, and warehouse connectors on a free monthly allowance plus usage-based USD billing across US and EU cloud regions.
- **Evidence & Sources (`2026-11-15..16`, `accessed_on: 2026-11-15..16`, `21` claims: `17 Verified` [`17 High`], `3 Unable to verify` [`3 Unknown`], `1 Partially supported` [`1 Medium`]; `3 Verbatim / 18 Source-grounded paraphrase`; `0 MISSING_JSON`):**
  - `posthog.com` (Row 8: `/`, `/pricing`, `/product-analytics/pricing`, `/enterprise`, `/terms`, `/docs/api`, `/docs/alerts`, `/docs/libraries/segment`, `/docs/data-pipelines/sources/bigquery`) — single hostname, `approved_manual_only`, `Dim 5: Allowed`, `Dim 6: Restricted` (`Dim 4: Permission required`).
- **Field-Group Readiness & Decisions:**
  - *Product (`3/14` mocked pass: `description`, `slug`, `vendor_slug`):* **`restricted`** (`trial_status: "No Trial"`, `free_plan_available: true`).
  - *Vendor (`1/4` mocked pass: `slug`):* **`restricted`**.
  - *Pricing Plans (`5` plans / `50` slots: `4 USD` + `1` Enterprise Custom; `4/50` mocked pass):* **`restricted`** (mixed `Flat Rate` + `Per Volume` triggers `"Pricing varies"` on card if all tiers published).
  - *Integrations (`3` ints / `24` slots, `0` mocked pass):* **`restricted`** (all 3 verified with `posthog.com/docs/` URLs).
  - *India Suitability (`3/10` mocked pass: derived `inr`/`gst` `null`, `data_residency_options`):* **`unknown`** (`4` India GST/INR/support claims `Unable to verify` / `Partially supported`).
  - *Internal Research Metadata:* **`internal_only`**.
- **Exact Blockers & Missing/Contradictory Facts:** `Dim 6: Restricted` (MIT source licence does not grant commercial website/pricing republication per `RESEARCH_PUBLICATION_RIGHTS_PILOT.md`); `4` page-level fallback citations; `4` India unknown/partial claims; Enterprise `listed_price` `null`-claim missing; `no_direct_fact_evidence`; `27–28d` age.

---

### 19. Workato (`workato` | `prod_workato` | `ven_workato` | Batch 5)
- **Category & URL:** `Workflow Automation` | `https://www.workato.com/` | Vendor: `Workato, Inc.` (`USA` / Delaware)
- **Prepared Original Description (Internal Staging Only):** Enterprise iPaaS and recipe-orchestration platform supporting governed multi-system workflows, connector SDKs, and API management with US, EU, Singapore, and Australia cloud regions under custom quote-only annual enterprise contracts.
- **Evidence & Sources (`2026-11-15..16`, `accessed_on: 2026-11-15..16`, `20` claims: `16 Verified` [`16 High`], `3 Unable to verify` [`3 Unknown`], `1 Partially supported` [`1 Medium`]; `3 Verbatim / 17 Source-grounded paraphrase`; `0 MISSING_JSON`):**
  - `www.workato.com` (Row 71: `/`, `/pricing`, `/terms_of_service`), `docs.workato.com` (Row 72: `/`, NetSuite, Salesforce, Snowflake connectors) — `approved_manual_only`, `Dim 5: Allowed`, `Dim 6: Restricted`.
- **Field-Group Readiness & Decisions:**
  - *Product (`3/14` mocked pass: `description`, `slug`, `vendor_slug`):* **`restricted`**.
  - *Vendor (`1/4` mocked pass: `slug`):* **`restricted`**.
  - *Pricing Plans (`4` plans / `40` slots: **`4` `Custom / quote-based`, `4 currency: null`**; `0/40` mocked pass):* **`unknown`** (`0` public prices).
  - *Integrations (`3` ints / `24` slots, `0` mocked pass):* **`unknown`** (**`3/3` carry `trigger_model: "Unknown"`**).
  - *India Suitability (`3/10` mocked pass: derived `inr`/`gst` `null`, `data_residency_options`):* **`unknown`** (`4` India GST/INR/support claims `Unable to verify` / `Partially supported`).
  - *Internal Research Metadata:* **`internal_only`**.
- **Exact Blockers & Missing/Contradictory Facts:** `Dim 6: Restricted`; **`0` public pricing tiers (`4/4` quote-only `null` currency)**; **`3/3` integration `trigger_model: "Unknown"`**; `4` India unknown/partial claims; enterprise-only pricing mismatches SMB Beta buyer base; `27–28d` age.

---

### 20. Zapier (`zapier` | `prod_zapier` | `ven_zapier` | Batch 5)
- **Category & URL:** `Workflow Automation` | `https://zapier.com/` | Vendor: `Zapier Inc.` (`USA` / Delaware)
- **Prepared Original Description (Internal Staging Only):** No-code workflow automation and SaaS integration platform connecting external cloud applications through multi-step Zaps, webhooks, filters, and data tables on Free, Monthly USD task-based tiers, and custom Enterprise contracts.
- **Evidence & Sources (`2026-11-15..16`, `accessed_on: 2026-11-15..16`, `20` claims: `16 Verified` [`16 High`], `3 Unable to verify` [`3 Unknown`], `1 Partially supported` [`1 Medium`]; `4 Verbatim / 16 Source-grounded paraphrase`; `0 MISSING_JSON`):**
  - `zapier.com` (Row 66: `/`, `/pricing`, `/legal/terms-of-service`, Google Sheets/HubSpot/Slack integration pages), `platform.zapier.com` (Row 67: `/`, 301 redirector to `docs.zapier.com`), and unlinked `docs.zapier.com` (`src_batch5_zapier_docs`, Row 68: `https://docs.zapier.com/platform/` — designated canonical over `platform.zapier.com` per Product Owner decision **`D-017`**, `WP-C2`, `2026-12-07`) — all `approved_manual_only`, `Dim 5: Allowed`, `Dim 6: Restricted`.
- **Field-Group Readiness & Decisions:**
  - *Product (`3/14` mocked pass: `description`, `slug`, `vendor_slug`):* **`restricted`** (`trial_status: "Unknown"`).
  - *Vendor (`1/4` mocked pass: `slug`):* **`restricted`**.
  - *Pricing Plans (`4` plans / `40` slots: `3 USD` + `1` Enterprise Custom; `3/40` mocked pass):* **`restricted`** (clean Free + uniform Monthly/USD `Per Volume` paid plans -> exact numeric starting price renders cleanly on `/software`).
  - *Integrations (`3` ints / `24` slots, `0` mocked pass):* **`restricted`** (all 3 verified with `zapier.com` URLs).
  - *India Suitability (`3/10` mocked pass: derived `inr`/`gst` `null`, `data_residency_options`):* **`unknown`** (`4` India GST/INR/support claims `Unable to verify` / `Partially supported`).
  - *Internal Research Metadata:* **`internal_only`**.
- **Exact Blockers & Missing/Contradictory Facts:** `Dim 6: Restricted` (`zapier.com` §5 bans automated copying/monitoring); `platform.zapier.com` redirect citation should migrate to canonical `docs.zapier.com` (`D-017` / unlinked `src_batch5_zapier_docs`); `trial_status: "Unknown"`; `4` India unknown/partial claims; Enterprise `listed_price` `null`-claim missing; `27–28d` age.

---

## 6. Ranked Recommendation for the First Real Publication Batch (Evidence-Only)

> [!NOTE]
> Even the top-ranked candidate below scores **`0 / 20` ready today** without completing three non-negotiable prerequisites: (1) **Dimension 6 clearance** in `docs/SOURCE_REGISTER.md` (either counsel-approved clean-room factual cataloguing or explicit written vendor permission), (2) **December freshness re-verification** (`<= 21 days`), and (3) **`manifest.mjs` / `fact_evidence` technical alignment** + JSON provenance backfill for any Batch-2/Batch-1 picks. Ranking is ordered strictly by evidence completeness, verification hygiene, pricing/currency clarity, and lowest governance friction.

### Tier 1 — Priority First Seed Batch (`8` Candidates Once Prerequisites Clear)

| Rank | Product (`Category`) | Why Ranked Here (Evidence Basis) | Key Gap Remaining (Besides `Dim 6`) |
|---:|---|---|---|
| **1** | **Plausible Analytics** (`Analytics & Attribution`) | Cleanest data shape in corpus: single hostname (`plausible.io`), Batch 5 JSON `100%` provenance-complete, `3` uniform Monthly/USD tiers (clean `/software` numeric starting price), `3/3` verified integrations with doc URLs, only `1` page-level fallback citation. | Identity/API/integration direct claims + `4` India unknown handling + `data_residency_options` wording parity + Dec refresh. |
| **2** | **n8n** (`Workflow Automation`) | Batch 5 JSON provenance-complete (`17/21 High`), strong self-hosted/cloud value for Indian dev teams, `3/3` integration doc URLs, clean `EUR` tier transparency (`Free` + numeric Cloud). | `2/3` `trigger_model: "Unknown"`, `4` India unknown/partial claims, Cloud region undisclosed, `no_direct_fact_evidence`, Dec refresh. |
| **3** | **Zapier** (`Workflow Automation`) | Batch 5 JSON provenance-complete (`16/20 High`), clean `/software` numeric starting price (`Free` + `Pro`/`Team` Monthly/USD), `3/3` verified integrations. Pairs with `n8n` on `/compare`. | Migrate `platform.zapier.com` -> canonical `docs.zapier.com` (`D-017`), `trial_status: Unknown`, `4` India claims, Dec refresh. |
| **4** | **PostHog** (`Analytics & Attribution`) | Batch 5 JSON provenance-complete (`17/21 High`), single hostname (`posthog.com`), `3/3` verified docs integrations, explicit US/EU residency and `No Trial`. Pairs with `Plausible` on `/compare`. | Replace `4` page-level citations, clarify card `"Pricing varies"` basis mix, `4` India claims, separate MIT code vs site terms (`Dim 4: Perm. req.`). |
| **5** | **HubSpot CRM** (`CRM & Revenue Operations`) | Strongest CRM provenance (`23/24 Verified` in JSON, `0` missing metadata), `HubSpot India Private Limited` JST entity documented (`2025-07-14`), `1` partial integration only. | Update older `description` claim, resolve/omit `Zapier` partial claim, confirm missing `Website Terms` URL, clarify GST billing (`jst-india` vs `unknown`), Dec refresh. |
| **6** | **Pipedrive** (`CRM & Revenue Operations`) | Strong Batch 3 technical hygiene (`25/26 Verified` in JSON, `8` transparent USD tiers, `4/5` verified API/native connectors). Pairs with `HubSpot CRM` on `/compare`. | Update `description` claim, resolve/omit `Zapier` partial claim, `no_direct_fact_evidence`, no Indian entity/INR/GST, Dec refresh. |
| **7** | **Zoho CRM** (`CRM & Revenue Operations`) | Highest India operational suitability (`Direct Indian Legal Entity`, INR/GST confirmed, Chennai+Mumbai DCs, Free tier); ranked #7 strictly on evidence hygiene because it needs Batch-2 MD->JSON provenance backfill (`28` claims) + `USD`->`INR` `pricing_plans.json` alignment. | Backfill `28` Batch-2 JSON provenance rows, reconcile `9` pricing plans from `USD` to verified `INR`, retrieve `API Terms` URL, fix entity naming & `'Zoho CRM: '` prefix. |
| **8** | **Smartlead.ai** (`Sales Engagement`) | Clean `6` flat-rate USD tiers (no opaque enterprise quotes), `api.smartlead.ai` subdomain mapped (`Row 5`), outperforms `Instantly` (`34` unaudited claims, `14` plans, §4 restriction). | Backfill `23` Batch-2 JSON provenance rows (`10 Medium`), drop/verify `2` `Vendor-claimed` iPaaS connectors, fix `'Smartlead.ai: '` prefix, Dec refresh. |

*(Tier 1 yields **2 CRM**, **2 Analytics**, **2 Workflow**, **1 Sales Engagement**, **0 Prospecting**, **0 Marketing Automation** — enabling live `/compare` pairs in CRM, Workflow, and Analytics without lowering any evidence gate.)*

### Tier 2 — Defer Pending Affirmative Vendor Permission and/or Batch-1/2 Rework (`8` Candidates)
- **9. Customer.io** *(Marketing Automation)*: Strong technical structure (`4` docs integrations, US/EU residency), but **`ULQ-03` unresolved**, `customer.io` Terms bar asset reproduction (`permission_required`), `1` `currency: null` tier, Batch-2 JSON backfill needed. Defer unless affirmative consent is later pursued.
- **10. Amplitude** *(Analytics)*: Batch 5 JSON complete, but `Growth` & `Enterprise` scale tiers are custom quote (`2/4`) and `PostHog` + `Plausible` cover Analytics cleanly.
- **11. Freshsales** *(CRM)*: Strong India entity/INR/GST fit, but **unaudited Batch 1** (`29` claims), `USD`-vs-`INR` contradiction, `4/4` null triggers/missing URLs, and `www.freshworks.com` §5 competitive-benchmarking restriction (`permission_required`).
- **12. Pabbly Connect** *(Workflow)*: Domestic India entity/INR/GST fit, but **unaudited Batch 1** (`28` claims), `USD`-vs-`INR` contradiction, `No API / Undocumented`, `3/3` null triggers/missing URLs.
- **13. Mixpanel** *(Analytics)*: Batch 1 unaudited (`29` claims), `4/4` null triggers/missing URLs, extraction restrictions (`permission_required`); superseded by `PostHog` & `Plausible`.
- **14. Instantly** *(Sales Engagement)*: Heaviest Batch-1 unaudited rework (`34` claims, `14` pricing plans), `3/3` null triggers/missing URLs, `instantly.ai` §4 benchmarking restriction (`permission_required`).
- **15. Make** *(Workflow)*: Cloudflare HTTP 403 WAF (`Dim 3: Prohibited`), anti-extraction Terms (`permission_required`), Batch-2 JSON backfill (`27` claims), `1` `currency: null` tier.
- **16. Apollo.io** *(Prospecting)*: Protected B2B contact directory with strict anti-harvesting Terms (`permission_required`), `11/24` Medium claims (`45.8%`), Batch-2 JSON backfill, unlinked `docs.apollo.io`, partial India coverage.

### Tier 3 — Exclude from Initial Public Catalogue (`4` High-Opacity / Verification-Failed Candidates)
- **17. Workato** *(Workflow)*: `4/4` custom quote-only plans (`0` public prices, `currency: null`) + `3/3` integrations carry `trigger_model: "Unknown"`.
- **18. ZoomInfo** *(Prospecting)*: `3/3` custom quote-only plans (`0` public prices, `currency: null`), Cloudflare block (`Dim 3: Prohibited`), partial India coverage.
- **19. June.so** *(Analytics)*: `7/17` claims `Unable to verify`/`Partially supported` (unresolved corporate entity `June Inc.` vs `June Technology Inc.`), `0` public prices, `Unknown` residency and trial status.
- **20. Clay** *(Prospecting)*: **`6/8` pricing plans `Requires verification`** failing `validateGovernanceManifest()` with `null_claim_invalid`, unaudited Batch 1 (`30` claims), `5/5` null integration triggers & missing doc URLs.

---

## 7. Separation of Profile Preparation from Publication Authorization

| Lifecycle Layer | Current Status (`2026-12-13`) | Authority / Artifact | Permits Real Public Catalogue? |
|---|---|---|---|
| **1. Internal Corpus & Profile Preparation (WP-1)** | **Complete for Audit (`20` profiles)** | `data/research/batch-{1,2,3,5}/`, `docs/PHASE_1_PRODUCT_DATA_READINESS.md` | **NO.** `Dim 5 = Allowed` covers private repository storage only. |
| **2. Synthetic Beta Prototype Release (`D-021`, `D-022`)** | **Approved on Existing Vercel URL Only** | `docs/BETA_RC_SCOPE.md`, `src/lib/prototype/demo-catalogue.ts`, `dpl_PL6ffYbx3ShcUNj5rRvYW5BG6stR` (`noindex, nofollow`) | **NO.** Uses six separated `demo-*` synthetic fixtures only; `/software/hubspot` & unpublished slugs return HTTP `404`. |
| **3. Source Commercial Republication Clearance (`Dim 6`)** | **Deferred / Unauthorized** | `docs/SOURCE_REGISTER.md` Section 6 (`0/78` `Allowed`), `D-018`–`D-020` | **Required Prerequisite.** Must flip cited hostnames from `Restricted` to documented `Allowed` (counsel clean-room ruling or vendor consent). |
| **4. Pipeline Provenance, Freshness & Manifest Gate** | **Blocked (`0 / 20` Passing)** | `src/config/catalogue_governance.json` (`clearances: []`), `src/lib/governance/manifest.mjs`, `scripts/build_catalogue_dataset.mjs` | **Required Prerequisite.** Must pass fresh (`<= 21d`) review provenance, `validateGovernanceManifest()`, Gate 1–8 tests, `scan_production_artifacts.mjs`, and explicit `clearances` PR approval. |
