# P2 Remaining Product Data Refresh Report

**Document:** `docs/P2_REMAINING_PRODUCT_DATA_REFRESH.md`  
**Branch:** `chore/p2-remaining-product-data-refresh`  
**Verified Base Commit (`main`):** `82acc3f1f75a53adf17dfa3a902c2d618f59c8cc` (Merged PR #80: P1 Corpus Hygiene & Provenance Sprint)  
**Refresh Execution Date:** `2026-12-15`  
**Freshness Cutoff (`<= 21` days as of `2026-12-15`):** `>= 2026-11-24`  
**Status:** Complete + Post-Merge Hygiene Remediated (`PR #81` merged `73a28de` on `2026-12-16`; hygiene follow-up on `chore/p2-research-hygiene-remediation`; Public Catalogue Clearances Remain Empty)

---

## 1. Executive Summary & Governance Boundaries

This workstream executed a controlled primary-source freshness and evidence-quality refresh for the five remaining priority products excluded from the P1 freshness sweep:

1. **ZoomInfo** (`prod_zoominfo`, Batch 3)
2. **Apollo.io** (`prod_apollo`, Batch 2)
3. **Amplitude** (`prod_amplitude`, Batch 5)
4. **Instantly** (`prod_instantly`, Batch 1)
5. **Make** (`prod_make`, Batch 2)

Every refreshed source and factual claim for these five products was verified live on **`2026-12-15`** via read-only interactive browser inspection against currently registered `docs/SOURCE_REGISTER.md` hostnames (`HTTP 200`, unless documented as `404`/`301` or WAF-restricted below). **No unverified November 2026 records were bulk-bumped** (`Customer.io` remains anchored at `2026-11-14`; untouched November claims across Batch 1/2/3/5 and `2026-12-14` P1 claims preserve their original timestamps).

**Strictly Preserved Governance Invariants:**
- `src/config/catalogue_governance.json` retains `"clearances": []` (`0 / 20` cleared products).
- All five public catalogue datasets in `src/data/catalogue/` (`products.json`, `vendors.json`, `pricing_plans.json`, `integrations.json`, `india_suitability.json`) remain empty JSON arrays (`[]`).
- All `data/research/**` assets remain strictly isolated from client bundles, UI routes, and public prototype fixtures.
- `docs/SOURCE_REGISTER.md` retains all 78 baseline Section 6 rows unchanged (`Dim 6: Restricted` across all 16 shortlisted entries); unregistered hostnames are submitted below in a **separate Source-Register Change Proposal** rather than silently added.
- `Customer.io` remains `PENDING` for individual rights clearance and `ULQ-03` remains unanswered.
- Stage 2 external routing, Stage 3 external counsel engagement, and Stage 4 vendor/rights-holder outreach remain unauthorized and deferred.
- `noindex, nofollow, nocache`, zero PII capture, zero third-party tracking/cookies, and the restricted Beta RC scope (`D-021`/`D-022`) remain unchanged.

---

## 2. Quantified Before vs. After Metrics

### 2.1 Corpus-Wide Metrics (`data/research/batch-{1,2,3,5}/` and Normalized 32-File Corpus)

| Metric | Before (`82acc3f`) | After (P2 Refresh) | Delta / Notes |
|---|---|---|---|
| **Batch Vendors / Products / India Records** | `20` / `20` / `20` | `20` / `20` / `20` | No change (`19` Active, `1` Discontinued `June.so`) |
| **Batch Evidence Sources Total** | `141` | `150` | `+9` verified primary sources |
| **Batch Evidence Sources `<= 21` Days (`>= 2026-11-24`)** | `60 / 141` (`42.6%`) | `100 / 150` (`66.7%`) | `+40` sources accessed `2026-12-15` (all 5 P2 products) |
| **Batch Fact Evidence Claims Total** | `500` | `500` | `0` net (`prc_apollo_org_monthly` removed in PR #81; `evd_batch3_zoominfo_prod_trial` added in post-merge hygiene remediation) |
| **Fresh Claims (`>= 2026-11-24`)** | `179 / 500` (`35.8%`) | `305 / 500` (`61.0%`) | `+126` claims verified `2026-12-15` (`179` P1 unchanged) |
| **Stale Claims (`< 2026-11-24`, November 2026)** | `321 / 500` (`64.2%`) | `195 / 500` (`39.0%`) | `-126` stale claims; `Customer.io` (`2026-11-14`) preserved |
| **Verified Claims (`Verified against source`)** | `442 / 500` (`88.4%`) | `419 / 500` (`83.8%`) | `-23` (overstated claims calibrated downward honestly; `+1` `evd_batch3_zoominfo_prod_trial`) |
| **Partially Supported Claims (`Partially supported`)** | `28 / 500` (`5.6%`) | `33 / 500` (`6.6%`) | `+5` (ambiguous/indirect disclosures qualified; Amplitude INR moved to `Unable to verify`) |
| **Unresolved Claims (`Unable to verify` / `Unknown` conf.)** | `30 / 500` (`6.0%`) | `48 / 500` (`9.6%`) | `+18` (undisclosed INR/GST/Support/Residency/CRM APIs, incl. Amplitude INR) |
| **Verbatim vs. Source-Grounded Paraphrase** | `44` Verb / `456` Para | `45` Verb / `455` Para | `+1` Verbatim, `-1` Paraphrase (`Make` residency reclassified to `Source-grounded paraphrase`) |
| **Provenance Coverage (`reviewer_status`, `evidence_type`, `source_id`, `verified_at`)** | `500 / 500` (`100.0%`) | `500 / 500` (`100.0%`) | `100.0%` preserved across Batches 1, 2, 3, and 5 |
| **Batch Pricing Plans** | `133` | `132` | `-1` (`prc_apollo_org_monthly` removed; Make replaced 1-to-1) |
| **Integrations (`Verified` / `Vendor-claimed` / `Unverified`)** | `79` (`76` / `3` / `0`) | `79` (`71` / `5` / `3`) | `-5` Verified, `+2` Vendor-claimed, `+3` Unverified |
| **Integrations with `null` `API_documentation_url`** | `3` | `8` | `+5` (`ZoomInfo` 5 + `Instantly->HubSpot` calibrated; `Apollo->Zapier` resolved) |
| **Integrations with `Unknown` `trigger_model`** | `0` | `6` | `+6` (`ZoomInfo` 3 `Unverified` + `ZoomInfo->Salesforce`/`HubSpot` & `Instantly->HubSpot` `Vendor-claimed` calibrated `Unknown`) |
| **Full Normalized Corpus (`loadAllResearchData`, 32 files incl. pilots)** | `988` records (`178` srcs, `538` facts) | `996` records (`187` srcs, `538` facts) | `+8` net records (`+9` net sources, `-1` plan, `0` net facts) |

> **Batch File Totals After P2 Refresh & Post-Merge Hygiene Remediation:**
> - `data/research/batch-1/`: `5` vendors, `5` products, `43` plans, `20` integrations, `5` India records, `29` sources (`+3`), `150` claims.
> - `data/research/batch-2/`: `5` vendors, `5` products, `45` plans (`-1`), `23` integrations, `5` India records, `51` sources (`+4`), `135` claims (`-1`).
> - `data/research/batch-3/`: `3` vendors, `3` products, `17` plans, `15` integrations, `3` India records, `16` sources (`+1`), `72` claims (`+1` `evd_batch3_zoominfo_prod_trial`).
> - `data/research/batch-5/`: `7` vendors, `7` products, `27` plans, `21` integrations, `7` India records, `54` sources (`+1`), `143` claims.
> - Pilots untouched (`public-signals-pilot`: `8` signals; `buyer-pain-pilot`: `30` signals; both preserving Nov 2026 sources/claims).

### 2.2 Per-Product Before vs. After Breakdown (All 5 P2 Products)

| Product | Plans (`B -> A`) | Ints (`B -> A`) | Sources (`B -> A`) | Total Claims (`B -> A`) | Fresh (`2026-12-15`) | Verified (`B -> A`) | Partial (`B -> A`) | Unable (`B -> A`) |
|---|---|---|---|---|---|---|---|---|
| **ZoomInfo** (`prod_zoominfo`) | `3 -> 3` | `5 -> 5` (`2` VC, `3` Unv) | `4 -> 5` | `21 -> 22` | `22 / 22` (`0` stale) | `20 -> 11` | `1 -> 3` | `0 -> 8` |
| **Apollo.io** (`prod_apollo`) | `7 -> 6` | `4 -> 4` (`4` Ver) | `7 -> 10` | `24 -> 23` | `23 / 23` (`0` stale) | `20 -> 15` | `4 -> 4` | `0 -> 4` |
| **Amplitude** (`prod_amplitude`) | `4 -> 4` | `3 -> 3` (`3` Ver) | `7 -> 8` | `20 -> 20` | `20 / 20` (`0` stale) | `16 -> 16` | `1 -> 0` | `3 -> 4` |
| **Instantly** (`prod_instantly`) | `14 -> 14` | `3 -> 3` (`2` Ver, `1` VC) | `4 -> 7` | `34 -> 34` | `34 / 34` (`0` stale) | `30 -> 27` | `2 -> 3` | `2 -> 4` |
| **Make** (`prod_make`) | `8 -> 8` | `5 -> 5` (`5` Ver) | `9 -> 10` | `27 -> 27` | `27 / 27` (`0` stale) | `25 -> 19` | `2 -> 5` | `0 -> 3` |
| **P2 5-Product Subtotal** | `36 -> 35` | `20 -> 20` | `31 -> 40` | `126 -> 126` | `126 / 126` (`100%`) | `111 -> 88` | `10 -> 15` | `5 -> 23` |

---

## 3. Workstream A: Product-by-Product Refresh & Material Unverified Claims

### 3.1 ZoomInfo (`prod_zoominfo`, Batch 3)
- **Verified Updates (`2026-12-15`):**
  - Replaced legacy `SalesOS` / `MarketingOS` / `TalentOS` placeholders on `https://www.zoominfo.com/pricing` with the current unified **GTM One** packaging: **GTM One Starter** (`$3,000/yr` starting Annual), **GTM One Pro** (`$10,000/yr` starting Annual), and **GTM One Enterprise** (`Talk to sales` quote-based Annual), all listing unlimited users (`onboarding`: Digital vs. Priority), plus dedicated `evd_batch3_zoominfo_prod_trial` (`www.zoominfo.com/pricing` displays `"Start free trial"` CTA linking to `/free-trial`; duration, credit limits, and eligibility undisclosed on `/pricing`).
  - Remediated broken `404` URL `https://www.zoominfo.com/about-zoominfo/terms-of-service` to active **License Terms and Conditions** (`https://www.zoominfo.com/legal/ltc`, §4.3 tax responsibility, §13.4 USD default billing, §13.11 **State of Washington** governing law for US/RoW including India and **ZoomInfo UK Ltd.** for UK/EEA/Switzerland) plus Website Terms (`https://www.zoominfo.com/legal/terms-of-use`).
  - Documented the deprecation notice on `https://api-docs.zoominfo.com/` (banner pointing to newer unregistered API destinations `docs.zoominfo.com` / `docs.gtm.ai`).
- **Material Unverified / Calibrated Claims:**
  - **Salesforce (`int_batch3_zoominfo_salesforce`) & HubSpot CRM (`int_batch3_zoominfo_hubspot`):** Calibrated to `Vendor-claimed` (`API_documentation_url: null`, `data_flow_direction: "Unknown"`, `trigger_model: "Unknown"`, `Partially supported`) because `/pricing` mentions CRM enrichment while native connector documentation resides outside legacy `api-docs.zoominfo.com`.
  - **Marketo (`int_batch3_zoominfo_marketo`), Microsoft Dynamics 365 (`int_batch3_zoominfo_ms_dynamics`), Slack (`int_batch3_zoominfo_slack`):** Calibrated to `Unverified` (`trigger_model: "Unknown"`, `data_flow_direction: "Unknown"`, `API_documentation_url: null`, `Unable to verify`) because `/pricing` and legacy `api-docs.zoominfo.com` did not verify native connector documentation.
  - **India Operations (`INR_billing_status`, `GST_invoice_status`, `support_region`, `support_hours`, `data_residency_options`):** All `5` fields recorded as `unknown` / `Not publicly documented` (`Unable to verify`); `/pricing` is USD-only and `/legal/ltc` assigns local taxes to Licensee with zero INR, India GSTIN, India support-desk, or hosting-region disclosure.
  - **India Data Coverage (`Moderate`):** Calibrated to `Partially supported` because no country-level contact/company count is verified on `/pricing`.

### 3.2 Apollo.io (`prod_apollo`, Batch 2)
- **Verified Updates (`2026-12-15`):**
  - Updated vendor legal identity on `https://www.apollo.io/terms` (`Last Updated: August 10, 2026`) to **`ZenLeads Inc. d/b/a Apollo.io`** (`440 N Barranca Ave #4750, Covina, CA 91723`, California governing law, San Francisco County / JAMS arbitration).
  - Rebuilt pricing to match `https://www.apollo.io/pricing` unified **credits** model (unused credits expire at cycle end; `Email = 1`, `Phone = 8`, `Enrich = 1-8`, `AI research = 1/run`, `US Dialer = 1/30s`): **Free Plan** (`$0`, `75 credits/mo` or `900/yr`), **Basic Monthly** (`$65/seat/mo`, `2,500 credits/mo`, 14-day trial with `75` credits), **Basic Annual** (`$49/seat/mo`, `$588/yr`, `30,000 credits/yr`), **Professional Monthly** (`$99/seat/mo`, `4,000 credits/mo`), **Professional Annual** (`$79/seat/mo`, `$948/yr`, `48,000 credits/yr`), and **Organization (Annual Only)** (`Custom Pricing`, removed superseded `prc_apollo_org_monthly`; `/pricing` displays no seat minimum). Also documented `Inbound` and `Advanced Dialer` team add-ons and conflicting `/pricing` vs Integrations FAQ statements regarding API plan availability.
  - Promoted `int_apollo_zapier` (`Apollo -> Zapier`) from `Vendor-claimed` to **`Verified`** (`Event`, `Bi-directional`, `https://zapier.com/apps/apollo/integrations` showing `ApolloCLIAPI@1.2.1`, plus `knowledge.apollo.io` article `4415362778509`).
- **Material Unverified / Calibrated Claims:**
  - **INR Billing (`INR_billing_status: "unknown"`, `Partially supported`):** `/pricing` shows USD excluding taxes; Help Center article `4677130104333` notes Stripe checkout local currency selection with `2-4%` conversion spread, without verifying domestic INR entity invoicing.
  - **GST Invoice (`unknown`), Support Region (`Global`), Support Hours, Data Residency:** All `4` recorded as `Unable to verify` (`unknown` / `Not publicly documented` on `/pricing` and `/terms`).
  - **Target Customer Segments & India Data Coverage (`Moderate`):** Calibrated `Partially supported` due to qualitative positioning without public headcount or India-count tables.

### 3.3 Amplitude (`prod_amplitude`, Batch 5)
- **Verified Updates (`2026-12-15`):**
  - Updated vendor address & governing law per `https://amplitude.com/terms` (`July 21, 2026` Terms of Service): **`Amplitude, Inc.`**, **`201 3rd Street, Suite 200, San Francisco, CA 94103, USA`**, governed by **California law** (removed unverified Delaware corporate/NASDAQ claims not present on reviewed official pages).
  - Updated `https://amplitude.com/pricing` (`Starter` `50K MTU` free, no trial on self-serve plans -> `trial_status: "No Trial"`; `Plus` Event Volume calculator from `2M EV` `$0/mo` up to `70M EV` `$4,692/mo` annual / `$5,865/mo` monthly before Custom tier; `Growth` custom annual with Startup 1-year free offer; `Enterprise` custom quote) and `https://www.amplitude.com/docs/apis` (`HTTP V2 API`, `Export API` `gzip`-compressed JSON, `Behavioral Cohorts`, `Dashboard REST API`).
  - Verified **US (`api2.amplitude.com`) and EU (`api.eu.amplitude.com`) data centers** on `https://www.amplitude.com/docs/data/privacy-and-consent-implementation/additional-considerations` (`src_batch5_amplitude_residency`, explicitly no India data center offered; replaces prior unverified AWS US-West / Frankfurt assumptions).
- **Material Unverified / Calibrated Claims:**
  - **`INR_billing_status` (`unknown`, `Unable to verify` / `Unknown` confidence):** Public `/pricing` displays USD listed prices (`$0–$4,692/$5,865`) and does not establish whether Indian customers can pay in INR.
  - **`GST_invoice_status` (`unknown`), `support_region` (`Unknown`), `support_hours` (`Unknown`):** Remain `Unable to verify`; India GSTIN invoicing and IST/India support hours are not disclosed on reviewed `/pricing` or `/terms` pages.

### 3.4 Instantly (`prod_instantly`, Batch 1)
- **Verified Updates (`2026-12-15`):**
  - Updated contracting entity from deprecated `Instantly Technologies Inc.` to **`Foo Monk, LLC (dba Instantly)`**, **`30 North Gould Street, Suite R, Sheridan, WY 82801`**, Delaware/Wyoming per `https://instantly.ai/terms` (and noted `trust.instantly.ai` footer link as unregistered).
  - Updated Outreach & SuperSearch/Leads pricing against `https://instantly.ai/pricing` and `https://instantly.ai/pricing.md`: **Hypergrowth** revised from `$97 / $77.60` (`100k` emails) to **`$107/mo` monthly / `$85.58/mo` annual (`125,000` emails)**; **Supersonic Credits** annual revised `$77.60 -> $87.30` and **Hyper Credits** annual revised `$157.60 -> $177.30` (`10%` annual discount vs `20%` on Outreach). Noted `/pricing` vs `/pricing.md` ambiguity on whether `API Access` unlocks at `Growth` or `Hypergrowth`.
  - Remediated broken `404` URL `https://developer.instantly.ai/api-v2` to **`https://developer.instantly.ai/`** (`API v2` bearer auth, `403/500` email-account/campaign scopes) and added `rate-limit` + `guides/webhook-events` (`src_batch1_instantly_ratelimit`, `src_batch1_instantly_webhooks`).
- **Material Unverified / Calibrated Claims:**
  - **HubSpot CRM (`int_instantly_hubspot`):** Calibrated to `Vendor-claimed` (`API_documentation_url: null`, `directionality: "Unknown"`, `trigger_model: "Unknown"`, `Partially supported`) because `/pricing` lists HubSpot integration while detailed documentation sits on unregistered `help.instantly.ai`.
  - **India Operations (`INR_billing_status`, `GST_invoice_status`, `India_data_coverage`, `data_residency_options`):** All `4` recorded as `unknown` / `Unknown` / `Not disclosed on registered pages (trust.instantly.ai unregistered)` (`Unable to verify`); `support_region` (`Global`) and `support_hours` (`Not publicly documented`) are `Partially supported`.

### 3.5 Make (`prod_make`, Batch 2)
- **Verified Updates (`2026-12-15`):**
  - Updated vendor legal entities per `https://www.make.com/privacy-notice`: replaced legacy `Integromat s.r.o.` with **`Celonis SE`** (Germany) and **`Celonis, Inc.`** (One World Trade Center, NY, USA).
  - Replaced legacy `Core` / `Pro` / `Teams` packaging on `https://www.make.com/en/pricing` with the **`Make Plan` credit-slider architecture** plus **`Free`** (`1,000 credits/mo`, `2` active scenarios, `15-min` min interval) and **`Enterprise`** (`>8M` credits/yr quote-based, `24/7` support, Custom functions): sampled **`5k`** (`$10.59` mo / `$9` ann), **`10k`** (`$18.82` mo / `$16` ann), and **`20k`** (`$34.12` mo / `$29` ann), noting one AI token ~= `1` credit and scenario interval `1` min on Make Plan.
  - Added verified AWS data residency on `/pricing`: **`AWS (EU/North America) per make.com/pricing; no APAC hosting listed`** (`evd_batch2_make_ind_residency` classified as `Source-grounded paraphrase` preserving the quoted `"AWS (EU/North America)"` disclosure distinct from the omitted APAC hosting observation).
  - Updated `int_make_google_sheets` `trigger_model` from `Polling` to **`Mixed`** (`Instant` Acid `watchChanges` triggers + scheduled polling), and replaced broken `404` `https://apps.make.com/webhooks` with verified **`https://apps.make.com/gateway`**.
- **Material Unverified / Calibrated Claims:**
  - **INR Billing (`INR_billing_status: "unknown"`) & GST Invoice (`GST_invoice_status: "unknown"`), Support Region (`Global`):** Marked `Unable to verify` (pricing toggles USD/EUR via interactive control; INR and India GST are undisclosed, and regional support desks outside `24/7` Enterprise are undisclosed).
  - **US MSA Address (`Celonis, Inc.`, NY), Target Segments, Local Availability, Legal Contracting Entity, Support Hours:** Marked `Partially supported` because clicking `Terms & Conditions` PDF redirects to unregistered `cdn.make.com` (not directly parsed here; NY address verified through registered `/privacy-notice`).

---

## 4. Workstream B: Make Documentation Access Investigation & Hostname Findings

| Investigated URL / Behavior | Observed Behavior (`2026-12-15`) | Root Cause & Governance Handling |
|---|---|---|
| `https://apps.make.com/*` & `https://www.make.com/*` in automated/headless HTTP probes vs. interactive Chrome | Automated CLI/headless fetchers encounter **HTTP `403` Cloudflare WAF / bot-management challenges**; interactive read-only Chrome returned **`HTTP 200`** cleanly on `www.make.com/en`, `/pricing`, `/terms-and-conditions`, `/privacy-notice`, and 5 app pages. | Cloudflare WAF protects Make domains against non-interactive/automated clients. We did **not** attempt any Cloudflare bypass, header spoofing, or `robots.txt` override. Unaccessible surfaces remain withheld/unverified. |
| `https://apps.make.com/webhooks` | **`HTTP 404` Not Found** (stale link across prior Batch 2 records). | Make's Webhooks Gateway connector is published at `https://apps.make.com/gateway` (and general docs live at unregistered `https://help.make.com/webhooks`). Remediated `int_make_webhooks` to `https://apps.make.com/gateway`. |
| `https://apps.make.com/smartlead` | **`HTTP 404` Not Found** in interactive Chrome (`200` on registered Make app pages). | No Make-hosted Smartlead connector directory page exists at `/smartlead`. Retained `int_smartlead_make` as **`Vendor-claimed`** with **`API_documentation_url: null`** (verified `2026-12-15` note in P1/P2 audit). |
| `https://www.make.com/en/help/tools/make-api` | **`HTTP 301`** -> `https://help.make.com/` (linking to `https://developers.make.com/api-documentation`). | Make migrated API and Help Center docs onto `help.make.com` and `developers.make.com`, which are not yet registered in `docs/SOURCE_REGISTER.md` Section 6. Preserved registered pointer URL while proposing both hostnames below. |
| `https://www.make.com/terms-and-conditions` MSA link | Redirects PDF asset onto **`cdn.make.com`** (March 2026 MSA). | Unregistered CDN hostname excluded from `evidence_sources.json`; NY `Celonis, Inc.` entity sourced from registered `www.make.com/privacy-notice` and marked `Partially supported`. |

---

## 5. Separate Source-Register Change Proposal (For Product Owner Approval — Not Enacted)

> **Important Governance Notice:** `docs/SOURCE_REGISTER.md` **was NOT modified** in this PR (`78` baseline Section 6 rows remain intact; `Dim 6: Restricted`). This section is a **formal change proposal** for Product Owner review to bring official observed subdomains under explicit inventory tracking without inferring commercial republication permission.

| Proposed Hostname | Product / Vendor | Observed Role & Example URLs | Proposed Dim 5 / Dim 6 | Rationale for Registration |
|---|---|---|---|---|
| `hubspot.in` | HubSpot India Pvt. Ltd. | India regional site hosting localized INR tiers, local card/e-mandate billing guidance (`https://www.hubspot.in/pricing`) | `Allowed (Manual)` / **`Restricted`** | Identified during P1 India billing audit (`PR #80`) & P2 follow-up; prevents omitting India INR evidence from `evidence_sources.json`. |
| `hook.pabbly.com` | Pabbly (Magnet Brains) | Companion Pabbly Hook REST API (`/api/v1`, HTTP Basic Auth webhook management) | `Allowed (Manual)` / **`Restricted`** | Identified during P1 API vs. HTTP module reconciliation (`PR #80`); separates Pabbly Hook API docs from Pabbly Connect UI modules. |
| `help.make.com` | Celonis SE / Make | Canonical Make Help Center (`301` target of `/en/help/tools/make-api`; hosts `/webhooks` docs) | `Allowed (Manual)` / **`Restricted`** | Resolves Make `301` help redirect and webhook guide verification (`404` on `/webhooks`). |
| `developers.make.com` | Celonis SE / Make | Active Make REST API & Apps SDK documentation (`https://developers.make.com/api-documentation`) | `Allowed (Manual)` / **`Restricted`** | Required to verify Make API v2 rate limits, auth scopes, and trigger schemas currently behind legacy `301` pointer. |
| `cdn.make.com` | Celonis SE / Make | Official Make static asset / PDF host carrying the March 2026 Master Subscription Agreement | `Allowed (Manual)` / **`Restricted`** | Required to verify full contracting entity clauses directly from the PDF MSA linked from `/terms-and-conditions`. |
| `help.instantly.ai` | Foo Monk, LLC (Instantly) | Official Instantly Help Center (CRM HubSpot native integration & API v2 guides) | `Allowed (Manual)` / **`Restricted`** | Required before `int_instantly_hubspot` can be verified beyond `Vendor-claimed` or workflow feature gates reconciled. |
| `trust.instantly.ai` | Foo Monk, LLC (Instantly) | Official Instantly security & compliance trust portal (footer link from `instantly.ai`) | `Allowed (Manual)` / **`Restricted`** | Needed to verify data residency and security certifications instead of leaving `data_residency_options` undisclosed. |
| `docs.zoominfo.com` | ZoomInfo Technologies LLC | New ZoomInfo developer documentation portal referenced by deprecation banner on `api-docs.zoominfo.com` | `Allowed (Manual)` / **`Restricted`** | Absent from Section 6 (`api-docs.zoominfo.com` is Row 50); needed to verify native Salesforce, HubSpot, Marketo, Dynamics, and Slack connector specs. |
| `docs.gtm.ai` / `gtm.ai` | ZoomInfo Technologies LLC | Active GTM Intelligence API portal (`api-docs.zoominfo.com` / ZoomInfo API replacement link target) | `Allowed (Manual)` / **`Restricted`** | Needed alongside `docs.zoominfo.com` to verify current API endpoint & integration specs cleanly. |
| `talentautopilot.ai` | ZoomInfo Technologies LLC | Related ZoomInfo footer product domain observed on `www.zoominfo.com` | `Audit Only` / **`Restricted`** | Optional legal/entity cross-check completeness for corporate brand mapping. |

---

## 6. Files Changed in This Refresh (`53` Total Across Branch Commits)

- **Research JSON Datasets (`25` files in `data/research/batch-{1,2,3,5}/`):**
  - `data/research/batch-1/`: `vendors.json`, `products.json`, `pricing_plans.json`, `integrations.json`, `india_suitability.json`, `evidence_sources.json`, `fact_evidence.json` (`Instantly`).
  - `data/research/batch-2/`: `vendors.json`, `pricing_plans.json`, `integrations.json`, `india_suitability.json`, `evidence_sources.json`, `fact_evidence.json` (`Apollo.io`, `Make`).
  - `data/research/batch-3/`: `vendors.json`, `products.json`, `pricing_plans.json`, `integrations.json`, `india_suitability.json`, `evidence_sources.json`, `fact_evidence.json` (`ZoomInfo`).
  - `data/research/batch-5/`: `vendors.json`, `pricing_plans.json`, `integrations.json`, `india_suitability.json`, `evidence_sources.json`, `fact_evidence.json` (`Amplitude`).
- **Documentation & Audit Manifests (`9` files):**
  - `docs/P2_REMAINING_PRODUCT_DATA_REFRESH.md` (this report + Source-Register Change Proposal)
  - `docs/PROJECT_STATUS.md` and `docs/ROADMAP.md`
  - `docs/BATCH_2_EVIDENCE_AUDIT_MANIFEST.md`
  - `docs/BATCH_3_EVIDENCE_AUDIT_MANIFEST.md`
  - `docs/BATCH_5_EVIDENCE_AUDIT_MANIFEST.md`
  - `docs/PHASE_1_2_3_BATCH_2_MANUAL_PRODUCT_PROFILES.md`
  - `docs/PHASE_2_BATCH_3_MANUAL_PRODUCT_PROFILES.md`
  - `docs/PHASE_2_BATCH_5_MANUAL_PRODUCT_PROFILES.md`
- **Generator, Manifest, Validator & Regression Scripts (`12` files):**
  - `scripts/generate_batch_1_research.js`, `scripts/generate_batch_2_research.js`, `scripts/generate_batch_3_research.js`, `scripts/generate_batch_5_research.js`
  - `scripts/generate_batch_3_manifest.js`, `scripts/generate_batch_5_manifest.js`
  - `scripts/validate_batch_1_research.js`, `scripts/validate_batch_2_research.js`, `scripts/validate_batch_3_research.js`
  - `scripts/test_research_validation.js`, `scripts/test_batch_2_validation.js`, `scripts/test_batch_3_validation.js`
- **Vitest Suites & CI Timeout Reliability Repair (`7` files: `5` corpus test files + `2` Vitest stability files):**
  - `src/lib/__tests__/p2-data-refresh.test.ts` (new P2 verification suite)
  - `src/lib/__tests__/normalization.test.ts`, `src/lib/__tests__/research-validation.test.ts`, `src/lib/__tests__/batch-2-validation.test.ts`, and `src/lib/__tests__/p1-corpus-hygiene.test.ts` (updated corpus metrics/assertions)
  - `vitest.config.mts` (cap `maxWorkers` at `min(4, hostParallelism)` to prevent 2-vCPU CI oversubscription) and `src/components/stack-builder/__tests__/stack-builder-workspace.test.tsx` (scope Test 6 advanced-panel queries with `within()` and add `15000ms` full-integration timeout matching Test 2 after CI run `#318` timed out at `5122ms`).
