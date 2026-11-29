# Phase 5B WP2A Follow-up: Individual Rights-Decision Workstream Plan (`8` Shortlisted Products / `16` Hostnames)

- **Workstream Document:** `docs/PHASE_5B_INDIVIDUAL_RIGHTS_DECISION_WORKSTREAM.md`
- **Plan Date:** 29 November 2026
- **Verified Repository Baseline:** `origin/main` at `42fa6bce546a3789ad64a707f43004b111696ade` (`Merge pull request #42 from subhasish-adhikary/docs/phase-5b-wp2a-prospecting-decision`)
- **Primary Decision Gate:** [`docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md`](./PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md)
- **Shortlist & Feasibility Reference:** [`docs/PHASE_5B_BETA_PRODUCT_SHORTLIST.md`](./PHASE_5B_BETA_PRODUCT_SHORTLIST.md)
- **Source Governance Reference:** [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md) (v1.4.5, read-only baseline)
- **Workstream Status:** **`Planned / Pre-Decision Preparation`** — **Zero counsel engagements, zero vendor outreach, zero rights closures, and zero edits to `SOURCE_REGISTER.md`, `catalogue_governance.json`, `src/data/catalogue/*.json`, or `data/research/` have occurred.**
- **Gating Effect:** **`Phase 5B WP2` data remediation remains `Blocked / Gated`.**

---

## 1. Purpose, Scope, and Strict Governance Boundaries

This workstream plan organizes the evidence-collection and decision-routing sequence needed to resolve the **`PENDING`** human and legal rights decisions for the **eight (`8`) existing shortlisted products** (`16` registered hostnames) defined in [`docs/PHASE_5B_BETA_PRODUCT_SHORTLIST.md`](./PHASE_5B_BETA_PRODUCT_SHORTLIST.md) and [`docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md`](./PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md) Section 2.

### 1.1 Explicit Boundaries

1. **Shortlisted Cohort Only:** Covers strictly the **8 existing shortlisted products** (`Zoho CRM`, `HubSpot CRM`, `Smartlead.ai`, `Customer.io`, `n8n`, `Zapier`, `PostHog`, `Plausible Analytics`). Does **not** reintroduce non-shortlisted products, lift Section 6 holds, or alter the `Prospecting & Enrichment` **`PENDING`** (`KEEP UNDER CONSIDERATION`) status recorded in Gate Section 3.2.
2. **All Eight Product Decisions Remain `PENDING`:** Preparing this workstream changes zero statuses in Section 2 of [`docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md`](./PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md). Every product and hostname starts and remains `PENDING`.
3. **No Outreach or Legal Engagement Implied:** Listing counsel questions or vendor-permission paths does **not** imply that Qualified Legal Counsel or any vendor/rights holder has been contacted, consulted, or asked for permission. Outreach or legal engagement requires explicit authorization from the Project Owner / Product Owner.
4. **No Inferred Rights or Clearances:** `Dim 1 = Allowed` (`approved_manual_only`), `Dim 5 = Allowed` (internal factual storage), `HTTP 200 OK` public pages, permissive `robots.txt` directives (`Smartlead.ai`, `PostHog`), open-source or fair-code software licences (`PostHog` MIT, `n8n` Sustainable Use License, `Plausible` AGPL), and account-holder developer APIs (§6.1 `Supports Public Research = No`) **never** grant commercial republication permission (`Dim 6`).
5. **No Blanket or Inherited Approvals:** Under Gate Section 5.2 rule 3, every decision must be evaluated and closed at the **exact individual hostname** and **specific operational activity** level. Approving a root domain never approves a subdomain, docs host, legal portal, or redirect target, and vice versa.
6. **WP2 Remains Blocked / Gated:** Neither research verification refreshes, Batch-2 JSON provenance backfill, `Zoho CRM` INR reconciliation, `manifest.mjs` / `research_normalizer.mjs` remediation, `SOURCE_REGISTER.md` `Dim 6` edits, nor `src/config/catalogue_governance.json` (`clearances: []`) updates may start under this plan.

---

## 2. Authority Separation and Evidence Standards

### 2.1 Strict Role Separation (Gate Section 5.2 Rule 4)

| Authority Role | What They Decide | What They Cannot Substitute For |
| --- | --- | --- |
| **Qualified Legal Counsel** | Provides signed/formally documented legal advice on Terms of Use enforceability, browsewrap vs contract constraints, bare-fact republication vs protected expression, EU Database Directive 96/9/EC (`n8n.io`, `plausible.io`), and nominative trademark boundaries across exact hostnames. | Cannot grant vendor contractual permission where counsel determines permission is required, and does not override Product Owner Beta prioritization/scope (`DEFERRED` or category inclusion/exclusion). |
| **Vendor / Rights Holder** | Grants explicit written contractual permission (or trademark/content licence) for named hostnames, fields, attribution, and constraints where vendor consent is required. | Does not decide GeekyGadgets Intelligence product scope, editorial independence, or schema/evidence sufficiency. |
| **Product Owner** | Exercises business and Beta scope judgment *within* established legal/contractual boundaries (e.g., confirming whether to authorize vendor outreach or counsel review, approving catalogue field scope, accepting `DEFERRED` or `REJECTED` scope impacts, resolving `KEEP UNDER CONSIDERATION` category posture). | **Product Owner scope approval alone can never substitute for required legal advice (`Category 1`) or required written vendor permission (`Category 2`).** |

### 2.2 Acceptable Closing Evidence Categories (Gate Section 4)

To move any hostname/product out of `PENDING` to `APPROVED_WITH_SCOPE` (or support a `SOURCE_REGISTER.md` Section 6 update), archived written evidence must satisfy **at least one** of:

1. **Category 1 — Written Advice from Qualified Legal Counsel:** Formal signed/documented legal memorandum addressing the exact cited hostname(s), governing Terms of Use, bare-facts vs copyright/contract boundaries, EU Database Directive 96/9/EC where applicable, and nominative plain-text brand/product limits.
2. **Category 2 — Explicit Written Permission from Vendor or Rights Holder:** Signed email, letter, publisher agreement, or licensing grant from an authorized representative of the vendor legal entity identifying GeekyGadgets Intelligence as grantee, exact permitted hostnames, permitted fields, attribution obligations, and term/revocation rules.
3. **Category 3 — Documented Terms Analysis Reviewed and Approved by Authorized Decision-Maker:** Primary-source Terms analysis confirming an affirmative, unambiguous public grant — **permitted ONLY where no contractual prohibition or unresolved legal ambiguity requires Qualified Legal Counsel (`Category 1`) or Vendor Consent (`Category 2`).** *(Note: All `16` shortlist hostnames currently carry `Dim 6 = Restricted` and restrictive/anti-copying or API Terms; therefore Category 3 alone cannot close hostnames with unresolved contractual prohibitions or legal ambiguity.)*

### 2.3 Mandatory Artifact Bindings for Any Non-`PENDING` Closure

- **All Non-`PENDING` Outcomes (`APPROVED_WITH_SCOPE`, `PERMISSION_REQUIRED`, `REJECTED`, `DEFERRED`):** Must record decision rationale, decision-maker (identity and role), decision date (`YYYY-MM-DD`), and supporting evidence reference satisfying all **13 Mandatory Evidence Metadata Fields** in Gate Section 4 (`Exact Source URL`, `Relevant Terms or Policy Version`, `Effective Date`, `Access or Capture Date`, `Relevant Hostname`, `Permitted Activities`, `Permitted Fields`, `Source Methods`, `Storage Scope`, `Republication Scope`, `Limitations and Exclusions`, `Reviewer Identity and Authority`, `Evidence Reference`).
- **Additional `APPROVED_WITH_SCOPE` Contract (Gate Section 5.2 Rule 2):** Must explicitly bind all **9 scope parameters**: (1) exact approved hostnames individually, (2) permitted activities, (3) approved public fields mapped to `FIELD_MAPPING`, (4) permitted source methods (e.g., 100% manual browser inspection), (5) internal storage scope, (6) commercial republication routes/format, (7) attribution & nominative plain-text vs barred logo rules, (8) explicit exclusions, and (9) expiry/re-verification triggers.

---

## 3. Product-by-Product Hostname Requirements, Missing Evidence, and Ambiguities (`8` Shortlisted Products)

All `8` products and all `16` registered hostnames remain **`PENDING`** (`0` `Dim 6 = Allowed`; `§6.1 Supports Public Research = No` on every listed API).

| # | Product (`slug`) & Verdict | Legal Entity in Repo | Exact Hostnames (`SOURCE_REGISTER.md` Sec. 6 Row) | Required Authorities & Primary Evidence Path (Gate Sec. 2) | Missing Evidence & Documented Governance Ambiguities (from Repo Source Materials) |
| :-: | --- | --- | --- | --- | --- |
| 1 | **Zoho CRM** (`zoho-crm`)<br>`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`<br>*Status: `PENDING`* | `Zoho Corporation Pvt. Ltd.` *(Batches)* / `Zoho Corporation Private Limited` *(§2.1)* / `Zoho Corporation` *(Sec. 6)* | `www.zoho.com` (Row 1)<br>`help.zoho.com` (Row 38) | **Primary:** `Category 1` Qualified Legal Counsel covering both hostnames independently (Zoho Terms §4 & Zoho API Terms) **OR** `Category 2` written permission from Zoho Corporation.<br>**Scope:** Product Owner. | **Missing Rights Evidence:** `0` signed legal memo or vendor permission covering `www.zoho.com` or `help.zoho.com`; both hostnames `Dim 6 = Restricted`; Zoho CRM REST API v6 (`www.zoho.com`, §6.1) is `Account-Holder API` (`Supports Public Research = No`).<br>**Documented Governance Ambiguities:** (a) Legal entity naming variance across `vendors.json` vs `SOURCE_REGISTER.md` §2.1 vs Sec. 6; (b) `www.zoho.com` §2.1 carries editorial synthesis / no-trademark-infringement note whereas `help.zoho.com` (Row 38) has no §6.1 API entry and no synthesis note; (c) post-gate technical blockers noted in WP1 (`pricing_plans.json` holds `USD` vs `india_suitability.json` `INR`, `28` Batch-2 claims missing JSON provenance). |
| 2 | **HubSpot CRM** (`hubspot-crm`)<br>`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`<br>*Status: `PENDING`* | `HubSpot, Inc.` *(India contracting entity: `HubSpot India Private Limited` via `legal.hubspot.com/jst-india`)* | `www.hubspot.com` (Row 9)<br>`developers.hubspot.com` (Row 42)<br>`legal.hubspot.com` (Row 78) | **Primary:** `Category 1` Qualified Legal Counsel across all **3 distinct hostnames** (`terms-of-service` §4.2 & `developer-terms`) **OR** `Category 2` written permission from HubSpot, Inc.<br>**Scope:** Product Owner. | **Missing Rights Evidence:** `0` signed legal memo or vendor consent across any of the 3 hostnames; all `3` `Dim 6 = Restricted`; HubSpot Developer APIs (`www.hubspot.com`, `developers.hubspot.com`, §6.1) do not support public research (`No`).<br>**Documented Governance Ambiguities:** (a) Independent evaluation required across 3 hostnames (`developers.hubspot.com` §2.27 notes *"Original editorial synthesis"*, while `www.hubspot.com` Row 9 and `legal.hubspot.com` Row 78 do not; `legal.hubspot.com` has no §6.1 API entry); (b) dual contracting structure (`HubSpot, Inc.` vs `HubSpot India Private Limited` effective on/after 14 Jul 2025) requires accurate entity attribution scope. |
| 3 | **Smartlead.ai** (`smartlead`)<br>`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`<br>*Status: `PENDING`* | `521 Products Pty Ltd` *(Australia)* | `www.smartlead.ai` (Row 4)<br>`api.smartlead.ai` (Row 5 + §1.4 map)<br>`helpcenter.smartlead.ai` (Row 40) | **Primary:** `Category 1` Qualified Legal Counsel across all **3 distinct hostnames** (`www.smartlead.ai/new-terms-and-conditions`) **OR** `Category 2` written permission from `521 Products Pty Ltd`.<br>**Scope:** Product Owner. | **Missing Rights Evidence:** `0` signed legal memo or vendor permission for any of the 3 hostnames; all `3` `Dim 6 = Restricted`; Smartlead REST API (`§6.1` listed under `www.smartlead.ai`) is `Account-Holder API` (`No`).<br>**Documented Governance Ambiguities:** (a) `api.smartlead.ai` has no standalone §2 profile heading in `SOURCE_REGISTER.md` (documented inside §2.3 `www.smartlead.ai`, mapped in §1.4, and registered in §6 Row 5, with no standalone §6.1 line); (b) `www.smartlead.ai/robots.txt` contains `Content-Signal: ai-train=yes, search=yes`, which does not alter or waive binding contractual Terms; (c) §2.3 carries *"Original analysis"* note while `helpcenter.smartlead.ai` (Row 40) does not; (d) `23` Batch-2 claims lack JSON provenance (post-gate WP2 technical work). |
| 4 | **Customer.io** (`customer-io`)<br>`FEASIBLE_ONLY_IF_PERMISSION_GRANTED`<br>*Status: `PENDING`* | `Peaberry Software, Inc. dba Customer.io` | `customer.io` (Row 6) | **Primary:** `Category 2` explicit written commercial-catalogue permission from `Peaberry Software, Inc.` **(or** `Category 1` explicit legal counsel opinion overriding conservative `PERMISSION_REQUIRED` reading of "reproduction of site assets"**)**.<br>**Scope:** Product Owner (incl. category coverage decision if consent is withheld/deferred). | **Missing Rights Evidence:** `0` written consent from Peaberry Software, Inc. and `0` legal review of `customer.io/legal/terms-of-service/`; `Dim 6 = Restricted`; `Track API & App API` (§6.1) is `Account-Holder API` (`No`).<br>**Documented Governance Ambiguities:** (a) `SOURCE_REGISTER.md` §2.4 explicitly states website terms *"prohibit unauthorized automated access, reproduction, or scraping of site assets"* and omits any *"Original editorial synthesis"* note (hence conservative `FEASIBLE_ONLY_IF_PERMISSION_GRANTED` verdict — Category 3 Terms analysis alone is insufficient); (b) `Customer.io` is currently the **only** shortlisted Marketing Automation candidate (`0` if unapproved/deferred); (c) `23` Batch-2 JSON provenance rows & `Enterprise` `currency: null` noted as post-gate WP2 technical gaps. |
| 5 | **n8n** (`n8n`)<br>`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`<br>*Status: `PENDING`* | `n8n GmbH` *(Berlin, Germany)* | `n8n.io` (Row 69)<br>`docs.n8n.io` (Row 70) | **Primary:** `Category 1` Qualified Legal Counsel covering `https://n8n.io/terms/` and **EU Database Directive 96/9/EC** across both hostnames independently **OR** `Category 2` written permission from `n8n GmbH`.<br>**Scope:** Product Owner. | **Missing Rights Evidence:** `0` signed legal memo covering German/EU Terms + Directive 96/9/EC or written consent from `n8n GmbH`; both hostnames `Dim 6 = Restricted`; `n8n Public REST API` (`docs.n8n.io` §6.1) is `Account-Holder API` (`No`).<br>**Documented Governance Ambiguities:** (a) Fair-Code `Sustainable Use License` governs source code execution only — not `n8n.io` SaaS/cloud `EUR` pricing tables or `docs.n8n.io` documentation; (b) `n8n.io` (no API) vs `docs.n8n.io` (API) must be cleared independently; (c) EU *sui generis* database extraction scope under Directive 96/9/EC unresolved. |
| 6 | **Zapier** (`zapier`)<br>`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`<br>*Status: `PENDING`* | `Zapier Inc.` *(`vendors.json`)* / `Zapier, Inc.` *(`SOURCE_REGISTER.md`)* | `zapier.com` (Row 66)<br>`platform.zapier.com` (Row 67)<br>`docs.zapier.com` (Row 68) | **Primary:** `Category 1` Qualified Legal Counsel covering `zapier.com/legal/terms-of-service` (§5) and `platform-developer-terms` for each active hostname **OR** `Category 2` written consent from `Zapier, Inc.`<br>**Scope:** Product Owner (incl. whether `platform.zapier.com` citations are retired in favor of `docs.zapier.com`). | **Missing Rights Evidence:** `0` signed legal memo or vendor consent across the 3 hostnames; all `3` `Dim 6 = Restricted`; `Zapier Platform CLI & Partner API` (`docs.zapier.com` §6.1) is `Account-Holder API` (`No`).<br>**Documented Governance Ambiguities (Critical):** (a) **Internal `SOURCE_REGISTER.md` discrepancy:** Section 2.52 records `Public API Access: Not applicable` for `platform.zapier.com`, whereas Section 6 Row 67 records `Dim 2 Public API: Permission required`; (b) `platform.zapier.com` issues an HTTP 301 canonical redirect to `docs.zapier.com/platform/`, and permissions cannot be inherited across redirect targets; (c) `docs.zapier.com` (Row 68, `src_batch5_zapier_docs`) sits in `evidence_sources.json` unlinked by any `fact_evidence` row; (d) Zapier Terms §5 bans automated copying/monitoring while `Platform Developer Terms` govern `docs.zapier.com`. |
| 7 | **PostHog** (`posthog`)<br>`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`<br>*Status: `PENDING`* | `PostHog, Inc.` *(San Francisco, CA, USA)* | `posthog.com` (Row 8) | **Primary:** `Category 1` Qualified Legal Counsel analyzing `https://posthog.com/terms` and US bare-facts / `Feist` boundaries vs contractual Terms **OR** `Category 2` written consent from `PostHog, Inc.`<br>**Scope:** Product Owner. | **Missing Rights Evidence:** `0` signed legal memo or vendor consent for `posthog.com`; `Dim 6 = Restricted`; `PostHog REST API` (§6.1) is `Account-Holder API` (`No`).<br>**Documented Governance Ambiguities:** (a) `posthog.com` Row 8 records `Dim 2 = Restricted` and `Dim 4 = Permission required` (unlike `Prohibited` elsewhere), `posthog.com/robots.txt` has `Allow: /`, and core code uses the `MIT` licence — none of which confer commercial website/pricing/trademark republication rights under `posthog.com/terms`; (b) tension between §2.6 note (*"Attributed factual analysis only; no wholesale reproduction"*), contractual `Cloud Terms`, and US bare-facts analysis (`RESEARCH_PUBLICATION_RIGHTS_PILOT.md` §1.4) requires counsel determination. |
| 8 | **Plausible Analytics** (`plausible-analytics`)<br>`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`<br>*Status: `PENDING`* | `Plausible Insights OÜ` *(Tallinn, Estonia, EU)* | `plausible.io` (Row 75) | **Primary:** `Category 1` Qualified Legal Counsel covering `https://plausible.io/terms` and **EU Database Directive 96/9/EC** (Estonian/EU jurisdiction) **OR** `Category 2` written consent from `Plausible Insights OÜ`.<br>**Scope:** Product Owner. | **Missing Rights Evidence:** `0` signed legal memo or written permission from `Plausible Insights OÜ`; `Dim 6 = Restricted`; `Plausible Stats API` (§6.1) is `Account-Holder API` (`No`).<br>**Documented Governance Ambiguities:** (a) AGPL/OSS source code licence covers software source only and does not permit republishing hosted SaaS pageview pricing tables or Plausible trademarks; (b) Estonian/EU contractual enforceability under `plausible.io/terms` and EU Database Directive 96/9/EC *sui generis* scope require formal legal assessment. |

---

## 4. Proposed Evidence-Collection and Review Sequence

*(Sequential, gated execution model. Zero counsel review or vendor outreach has started under this plan.)*

### Stage 0 — Pre-Evidence Governance Freeze *(Current State)*
- **Objective:** Maintain fail-closed posture while governance baseline and open Product Owner scope decisions (`Prospecting & Enrichment = PENDING / KEEP UNDER CONSIDERATION`) remain active.
- **Activities:** Keep all `8` products `PENDING`, `clearances: []`, `src/data/catalogue/*.json` empty, `SOURCE_REGISTER.md` unchanged, and `Phase 5B WP2` blocked.

### Stage 1 — Internal Primary Terms & Ambiguity Packet Assembly *(Read-Only Desk Preparation)*
- **Objective:** Assemble exact, immutable primary-source reference inputs for each of the `16` hostnames so any subsequent counsel or vendor review inspects identical source baselines.
- **Activities:**
  1. Record exact canonical Terms/Developer/API URLs, published version/effective dates, and inspection timestamps for all `16` hostnames via read-only manual inspection (no automated scraping).
  2. Prepare a clean resolution proposal (held as an internal governance note — **not applied to `SOURCE_REGISTER.md` yet**) for the documented Source Register / citation ambiguities:
     - `Zapier`: `platform.zapier.com` Row 67 (`Permission required`) vs §2.52 (`Not applicable`), plus retiring `platform.zapier.com` citations in favor of `docs.zapier.com` (Row 68) during future WP2.
     - `Smartlead.ai`: confirming §1.4 (`api.smartlead.ai` → `www.smartlead.ai`), Row 5, §2.3, and §6.1 linkage.
     - Vendor entity string standardization (`Zoho`, `Zapier`) strictly within existing verified documents.
  3. Define exact proposed public field allowlist per hostname mapped to `FIELD_MAPPING` (clean-room numeric prices, currencies, billing intervals/basis, binary API/trial/free-plan availability, canonical URLs, India legal entity/INR/GST statuses, plain-text nominative names — zero logos, zero verbatim vendor prose).
- **Exit Criteria:** Complete internal evidence-routing dossier; zero external contacts made.

### Stage 2 — Explicit Product Owner Authorization for External Routing
- **Objective:** Obtain explicit Product Owner sign-off before any legal counsel engagement or outbound vendor permission request occurs.
- **Decisions Required from Product Owner:**
  1. Authorize routing the Stage 1 dossier (`16` hostnames, Gate Questions `Q1`–`Q3`) to Qualified Legal Counsel (`Category 1`).
  2. Decide whether to authorize outbound written permission outreach (`Category 2`) for **`Customer.io`** (`Peaberry Software, Inc.`), defer `Customer.io` (`DEFERRED` under Section 5.1) for initial Beta, or include its `"reproduction of site assets"` clause in counsel review first.
  3. Confirm prioritization order (recommended: **Analytics pair** [`PostHog`, `Plausible Analytics`] and **Workflow pair** [`n8n`, `Zapier`] + **CRM pair** [`Zoho CRM`, `HubSpot CRM`] + **Outbound** [`Smartlead.ai`] + **Marketing Automation** [`Customer.io`], enabling paired `/compare` coverage and Stack Builder presets once cleared).
- **Exit Criteria:** Written Product Owner authorization on who may be engaged and in what order.

### Stage 3 — Qualified Legal Counsel Review (`Category 1` Evidence Path)
- **Objective:** Obtain signed/documented legal advice for the `7` `FEASIBLE_ONLY_WITH_LEGAL_REVIEW` products (`15` hostnames) — and `Customer.io` (`1` hostname) if authorized in Stage 2 — organized around the shared legal questions already identified in [`docs/PHASE_5B_BETA_PRODUCT_SHORTLIST.md`](./PHASE_5B_BETA_PRODUCT_SHORTLIST.md) §6.2:
  1. **Clean-Room Bare Facts vs Browsewrap Terms (`Q1`):** Evaluate `www.zoho.com` / `help.zoho.com`, `www.hubspot.com` / `developers.hubspot.com` / `legal.hubspot.com`, `www.smartlead.ai` / `api.smartlead.ai` / `helpcenter.smartlead.ai`, `zapier.com` / `docs.zapier.com`, `posthog.com`, and optionally `customer.io`.
  2. **EU Database Directive 96/9/EC & European Terms (`Q2`):** Evaluate `n8n.io` / `docs.n8n.io` (Germany) and `plausible.io` (Estonia).
  3. **Nominative Plain-Text Fair Use & Attribution (`Q3`):** Confirm permissible vendor/product plain-text naming rules and exclusion of logos/trademarks across jurisdictions.
- **Required Output Format:** Per-hostname legal determinations containing all **13 Mandatory Evidence Metadata Fields** (Gate Section 4) and explicit identification of which hostnames clear clean-room factual cataloguing (`Category 1`) versus which require affirmative vendor consent (`PERMISSION_REQUIRED`).

### Stage 4 — Vendor / Rights-Holder Permission Outreach (`Category 2` Evidence Path, Where Required)
- **Objective:** Triggered **only** where Product Owner authorization exists and either Stage 3 or conservative Gate posture requires affirmative consent (`Customer.io`, plus any Stage 3 `PERMISSION_REQUIRED` fallout).
- **Activities:** Send scoped written requests naming GeekyGadgets Intelligence, exact hostnames, exact factual public fields, manual update cadence, attribution format, and non-verbatim / non-logo rules; archive signed replies/licences with all 13 metadata fields.

### Stage 5 — Dual Closure Recording & Scope Contracting (Gate Sections 4 & 5)
- **Objective:** Close each hostname/product record cleanly in [`docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md`](./PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md) Section 2.
- **Activities:**
  1. Assign one of the controlled statuses (`APPROVED_WITH_SCOPE`, `PERMISSION_REQUIRED`, `REJECTED`, or `DEFERRED`).
  2. Record **both**: (a) qualifying Section 4 legal/vendor evidence reference (with all 13 metadata fields and all 9 `APPROVED_WITH_SCOPE` bindings if approved), **and** (b) explicit Product Owner scope acceptance (`Decision Date`, rationale, reviewer/authority).
  3. If `APPROVED_WITH_SCOPE` is closed for an entire product's active cited hostnames, authorize a bounded governance update PR to record the Section 2 closure and corresponding evidence-backed `docs/SOURCE_REGISTER.md` `Dimension 6` update.

### Stage 6 — WP2 Unblock Gate Check
- **Objective:** Verify at least the cleared subset meets release-gate integrity before starting **Phase 5B WP2** technical remediation (engine hardening, Batch-2 JSON backfill, `Zoho CRM` INR reconciliation, December primary-source freshness sweep, and `/compare` / `Stack Builder` readiness alignment).
- **Rule:** Only products and exact hostnames with closed `APPROVED_WITH_SCOPE` decisions enter `Phase 5B WP2`; any product remaining `PENDING`, `PERMISSION_REQUIRED`, `DEFERRED`, or `REJECTED` stays strictly excluded (`S6` / internal-only).

---

## 5. Explicit Fail-Closed Stop Conditions

Execution **must stop immediately** (remaining `PENDING`, or transitioning strictly to `PERMISSION_REQUIRED`, `DEFERRED`, or `REJECTED` rather than `APPROVED_WITH_SCOPE` or `Phase 5B WP2`) if any of the following conditions occurs:

| Stop ID | Trigger Condition | Mandatory Fail-Closed Action |
| :---: | --- | --- |
| **SC-1** | **Absent Supporting Evidence:** No `Category 1` legal memorandum or `Category 2` vendor grant exists for an exact hostname carrying contractual/anti-copying restrictions (`16/16` shortlist hostnames today). | Keep status **`PENDING`** (or mark `PERMISSION_REQUIRED` / `DEFERRED`). **Do NOT apply Category 3 self-analysis to override restrictive Terms or legal ambiguity.** |
| **SC-2** | **Incomplete Section 4 / Section 5 Metadata:** Proposed closure omits any of the **13 Mandatory Evidence Metadata Fields** (Gate §4) or any of the **9 `APPROVED_WITH_SCOPE` Scope Bindings** (Gate §5.2). | **Reject transition** to `APPROVED_WITH_SCOPE`; return artifact as incomplete under `PENDING`. |
| **SC-3** | **Unresolved Documented Governance Ambiguity:** Hostname/API posture conflict remains unresolved where that hostname is still cited (specifically `Zapier` Row 67 vs §2.52 on `platform.zapier.com`, unlinked `docs.zapier.com`, or `Smartlead.ai` `api.smartlead.ai` mapping vs §6.1), OR vendor Terms language creates unresolved `Dim 6` conflict (e.g., `Customer.io` "reproduction of site assets", EU Directive 96/9/EC on `n8n` / `plausible.io`). | **Stop clearance** for the ambiguous hostname/product; escalate to Qualified Legal Counsel (`Category 1`) or Vendor Consent (`Category 2`), or retire the legacy redirect citation in favor of a separately cleared canonical hostname. |
| **SC-4** | **Implied / Blanket / Cross-Hostname Permission Attempted:** Evidence relies on parent-domain inheritance (`zapier.com` → `docs.zapier.com`, `www.hubspot.com` → `developers.hubspot.com`/`legal.hubspot.com`, `n8n.io` → `docs.n8n.io`, `www.zoho.com` → `help.zoho.com`), OSS code licences (`MIT`, `AGPL`, `Sustainable Use`), `robots.txt` (`Smartlead.ai`, `PostHog`), `approved_manual_only`, or §6.1 Account-Holder API credentials. | **Fail closed immediately.** Treat unreviewed hostnames as `Restricted` / `PENDING`; prohibit blanket vendor approvals. |
| **SC-5** | **Missing Product Owner Outreach/Scope Sign-Off:** External counsel or vendor outreach is proposed without explicit Product Owner authorization, OR legal/vendor evidence arrives without Product Owner Beta scope acceptance. | **Do not initiate external contact** and **do not advance to WP2**; hold at Stage 2 / Stage 5 until dual closure is documented. |
| **SC-6** | **Vendor Refusal or Adverse Counsel Opinion:** Vendor declines permission or legal counsel advises that proposed commercial republication breaches Terms or IP/database rights without consent. | Transition affected hostname/product strictly to **`PERMISSION_REQUIRED`**, **`DEFERRED`**, or **`REJECTED`**; keep excluded from `clearances` and WP2 remediation. |

---

## 6. Current Release-Gate Confirmation

- **All `8` Shortlisted Products:** `PENDING` (`0` approved, `0` cleared).
- **Prospecting & Enrichment Category:** `PENDING` (Product Owner note: `KEEP UNDER CONSIDERATION`; no final inclusion, exclusion, or deferral decision).
- **`src/config/catalogue_governance.json`:** `{"version":"1.0.0","clearances":[]}`.
- **`src/data/catalogue/*.json`:** All `5` dataset arrays (`products.json`, `vendors.json`, `pricing_plans.json`, `integrations.json`, `india_suitability.json`) remain `[]` (`0` published records).
- **`Phase 5B WP2`:** Strictly **`Blocked / Gated`**.
