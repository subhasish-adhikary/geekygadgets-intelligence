# Phase 5B WP2A: Human/Legal Rights Decision Packet

- **Gate Document:** `docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md`
- **Packet Date:** 29 November 2026
- **Public Beta Target:** 28 December 2026 *(unchanged; release-candidate freeze target: 24 December 2026)*
- **Verified Repository Baseline:** `origin/main` at `196a4c489bc2b79cdd6dc62c392870fa7a68f58c` (`Merge pull request #40 from subhasish-adhikary/research/phase-5b-beta-product-shortlist`)
- **Workstream Branch & Worktree:** `docs/phase-5b-wp2a-rights-decision-packet` in `geekygadgets-intelligence-phase-5b-wp2a`
- **Gating Effect:** **`Phase 5B WP2` data remediation is `Blocked / Gated`** until explicit, evidence-backed decisions under this gate are completed.
- **Authorization Boundary:** **Documentation and decision-framing packet only.** This document is **not legal advice**, makes **zero legal conclusions**, grants **zero source or publication clearances**, and introduces **zero changes** to `docs/SOURCE_REGISTER.md`, `src/config/catalogue_governance.json` (`clearances: []`), `src/data/catalogue/*.json` (`0` published records), `data/research/`, `docs/ROADMAP.md`, or application code.

---

## 1. Purpose and Boundaries

This decision packet formalizes the human and legal decision gate required before any **Phase 5B WP2** evidence remediation, schema backfill, Source Register update, or governance manifest clearance (`src/config/catalogue_governance.json`) may proceed for GeekyGadgets Intelligence.

### 1.1 Separation of Source Governance Dimensions

In accordance with [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md) (v1.4.5, Sections 1.1–1.4, 6, 6.1, and 7) and the Four-Layer Preflight Governance framework documented in [`docs/PHASE_3B_PUBLICATION_ELIGIBILITY_PREFLIGHT.md`](./PHASE_3B_PUBLICATION_ELIGIBILITY_PREFLIGHT.md) and [`docs/RESEARCH_PUBLICATION_RIGHTS_PILOT.md`](./RESEARCH_PUBLICATION_RIGHTS_PILOT.md), three operational layers are strictly decoupled:

| Operational Layer | Governing Dimensions in `SOURCE_REGISTER.md` | What It Controls | Current Shortlist Posture | Does It Authorize Commercial Publication? |
| --- | --- | --- | --- | --- |
| **Research Feasibility** | **Dimension 1** (Manual Research: *Human Viewing* vs *Manual Recording*), **Dimension 2** (Public API Access), **Dimension 3** (Automated Monitoring), **Dimension 4** (Automated Extraction) | Whether human researchers may inspect pages (`Dim 1`) or whether programmatic API/monitoring/extraction is permitted (`Dim 2`–`4`). | `16/16` shortlist hostnames are `approved_manual_only` (`Dim 1: Allowed`, `Dim 3: Restricted`, `Dim 4: Prohibited` or `Permission required`). | **No.** |
| **Factual Storage** | **Dimension 5** (*Factual Storage*) | Whether factual points (plan tiers, prices, corporate entities, technical capabilities) may be stored internally in `data/research/` (`Internal only`). | `16/16` shortlist hostnames have `Dim 5: Allowed` for internal factual research storage. | **No.** |
| **Commercial Republication** | **Dimension 6** (*Commercial Republication*) | Whether derived product metadata, prices, comparisons, or editorial summaries may be republished commercially on GeekyGadgets Intelligence (`/software`, `/software/[slug]`, `/compare`, `/stack-builder`). | **`0 / 16` shortlist hostnames clear `Dim 6`** (`16/16` carry **`Restricted`**). | **Gate condition only when explicitly updated to `Allowed` with documented authorization and evidence.** |

### 1.2 Mandatory Boundary Rules

1. **Not Legal Advice:** This packet is an operational governance artifact for decision routing and auditability. It is **not legal advice** and states **zero legal conclusions**.
2. **Public Accessibility $\neq$ Republication Rights:** Publicly readable URLs (`HTTP 200 OK`), unauthenticated pricing tables, or permissive `robots.txt` directives do not confer a contractual or copyright licence to commercially republish content.
3. **Manual Research Approval $\neq$ Republication Rights:** A hostname classification of `approved_manual_only` (or `Dim 1 = Allowed` / `Dim 5 = Allowed`) permits human browser research and internal storage only; it never authorizes commercial republication.
4. **Open-Source Software Licences $\neq$ Vendor Fact/Brand Republication:** Open-source or fair-code licences (`MIT`, `AGPLv3`, `Sustainable Use License`) govern source code execution and modification; they do not authorize republication of proprietary marketing text, hosted cloud pricing tables, documentation prose, or trademarks/logos.
5. **Account-Holder API Access $\neq$ Public Research or Republication Permission:** Registered customer/developer API access documented in `SOURCE_REGISTER.md` Section 6.1 governs authenticated account operations only (`Supports Public Research = No` on every listed shortlist API) and never authorizes public directory compilation or website extraction.
6. **Technical Manifest Readiness $\neq$ Legal Permission:** Schema compliance in `validateGovernanceManifest()` (`src/lib/governance/manifest.mjs`), factual provenance, and high verification confidence do not establish legal permission to publish.
7. **Hostname- and Activity-Level Evaluation Required:** Every decision must be evaluated at the **exact hostname** and **specific operational activity** level. Permissions are never inherited from a parent domain to a subdomain (or vice versa), across related hostnames, from an API entry to marketing pages, or across vendors.

---

## 2. Candidate Decision Register (`8` Shortlisted Products / `16` Hostnames)

### 2.1 Candidate Register Summary

All **8 shortlisted products** from [`docs/PHASE_5B_BETA_PRODUCT_SHORTLIST.md`](./PHASE_5B_BETA_PRODUCT_SHORTLIST.md) begin and remain in controlled status **`PENDING`**. The operational execution plan for collecting and reviewing evidence across these eight products is documented in [`docs/PHASE_5B_INDIVIDUAL_RIGHTS_DECISION_WORKSTREAM.md`](./PHASE_5B_INDIVIDUAL_RIGHTS_DECISION_WORKSTREAM.md).

| # | Product | Repository Vendor Legal Entity | Exact Hostnames (`SOURCE_REGISTER.md` Sec. 6 Row) | Shortlist Feasibility Verdict | Decision Authorities Required | Initial Decision Status | Decision Date | Evidence Reference |
| :-: | --- | --- | --- | --- | --- | :---: | --- | --- |
| 1 | **Zoho CRM** | `Zoho Corporation Pvt. Ltd.` *(Batches)* / `Zoho Corporation Private Limited` *(§2.1)* / `Zoho Corporation` *(Sec. 6)* | `www.zoho.com` (Row 1), `help.zoho.com` (Row 38) | `FEASIBLE_ONLY_WITH_LEGAL_REVIEW` | Qualified Legal Counsel; Zoho Corporation (if permission path required); Product Owner (scope) | `PENDING` | | |
| 2 | **HubSpot CRM** | `HubSpot, Inc.` *(India contracting entity: `HubSpot India Private Limited` via `legal.hubspot.com/jst-india`)* | `www.hubspot.com` (Row 9), `developers.hubspot.com` (Row 42), `legal.hubspot.com` (Row 78) | `FEASIBLE_ONLY_WITH_LEGAL_REVIEW` | Qualified Legal Counsel; HubSpot, Inc. (if permission path required); Product Owner (scope) | `PENDING` | | |
| 3 | **Smartlead.ai** | `521 Products Pty Ltd` *(trading as Smartlead / Smartlead.ai)* | `www.smartlead.ai` (Row 4), `api.smartlead.ai` (Row 5 & §1.4 mapping), `helpcenter.smartlead.ai` (Row 40) | `FEASIBLE_ONLY_WITH_LEGAL_REVIEW` | Qualified Legal Counsel; 521 Products Pty Ltd (if permission path required); Product Owner (scope) | `PENDING` | | |
| 4 | **Customer.io** | `Peaberry Software, Inc. dba Customer.io` | `customer.io` (Row 6) | `FEASIBLE_ONLY_IF_PERMISSION_GRANTED` | Peaberry Software, Inc. (explicit written consent) AND/OR Qualified Legal Counsel; Product Owner (scope) | `PENDING` | | |
| 5 | **n8n** | `n8n GmbH` | `n8n.io` (Row 69), `docs.n8n.io` (Row 70) | `FEASIBLE_ONLY_WITH_LEGAL_REVIEW` | Qualified Legal Counsel (incl. EU Database Directive); n8n GmbH (if permission path required); Product Owner (scope) | `PENDING` | | |
| 6 | **Zapier** | `Zapier Inc.` *(`vendors.json`)* / `Zapier, Inc.` *(`SOURCE_REGISTER.md`)* | `zapier.com` (Row 66), `platform.zapier.com` (Row 67), `docs.zapier.com` (Row 68; unlinked in `fact_evidence`) | `FEASIBLE_ONLY_WITH_LEGAL_REVIEW` | Qualified Legal Counsel; Zapier, Inc. (if permission path required); Product Owner (scope) | `PENDING` | | |
| 7 | **PostHog** | `PostHog, Inc.` | `posthog.com` (Row 8) | `FEASIBLE_ONLY_WITH_LEGAL_REVIEW` | Qualified Legal Counsel; PostHog, Inc. (if permission path required); Product Owner (scope) | `PENDING` | | |
| 8 | **Plausible Analytics** | `Plausible Insights OÜ` | `plausible.io` (Row 75) | `FEASIBLE_ONLY_WITH_LEGAL_REVIEW` | Qualified Legal Counsel (incl. EU Database Directive); Plausible Insights OÜ (if permission path required); Product Owner (scope) | `PENDING` | | |

---

### 2.2 Detailed Product Decision Records

#### Record 1: Zoho CRM (`zoho-crm`)
- **Vendor Legal Entity:** `Zoho Corporation Pvt. Ltd.` (`data/research/batch-2/vendors.json`), recorded as `Zoho Corporation Private Limited` in `docs/SOURCE_REGISTER.md` §2.1 and `Zoho Corporation Pvt. Ltd. / Zoho Corporation` in §2.23.
- **Exact Source Hostnames & Permission Matrix (`docs/SOURCE_REGISTER.md` Section 6):**

| Hostname | Sec 6 Row | Dim 1: Manual Research | Dim 2: Public API | Dim 3: Auto Monitoring | Dim 4: Auto Extraction | Dim 5: Factual Storage | Dim 6: Commercial Republication | Final Decision |
| --- | :-: | --- | --- | --- | --- | --- | --- | --- |
| `www.zoho.com` | Row 1 | `Allowed` | `Permission required` | `Restricted` | `Prohibited` | `Allowed` | `Restricted` *(§2.1 note: "Original editorial synthesis; no trademark/logo infringement")* | `approved_manual_only` |
| `help.zoho.com` | Row 38 | `Allowed` | `Not applicable` | `Restricted` | `Prohibited` | `Allowed` | `Restricted` | `approved_manual_only` |

- **API Governance Register Posture (`SOURCE_REGISTER.md` §6.1):**
  - `www.zoho.com`: **Zoho CRM REST API v6** (`Account-Holder API`; registered Developer OAuth 2.0; *Supports Public Research?* **No** — CRM integration & custom data sync for account holders only; competitive scraping/market intelligence prohibited under Zoho API Terms & §4 Terms `https://www.zoho.com/terms.html`).
  - `help.zoho.com`: None on this hostname (§2.23; no Section 6.1 entry). Governed separately by Zoho Terms of Service (`https://www.zoho.com/terms.html` Section 4).
- **Existing Shortlist Feasibility Classification:** `FEASIBLE_ONLY_WITH_LEGAL_REVIEW`
- **Decision Required:** Determine separately for `www.zoho.com` and `help.zoho.com` whether commercial republication of manually verified factual Zoho CRM metadata (product/vendor name, canonical URLs, INR/USD plan names/prices/billing rules, India legal entity/residency facts, and original non-verbatim functional summaries without trademark/logo display) is permitted under applicable Indian/international contract and IP law despite Zoho Terms §4, or whether explicit written permission from Zoho Corporation is required prior to `Dim 6` clearance.
- **Evidence Required to Close Decision:** Signed legal review memorandum covering `https://www.zoho.com/terms.html` (and Zoho API/KB terms) for both hostnames independently, **or** explicit written permission from Zoho Corporation specifying permitted hostnames (`www.zoho.com`, `help.zoho.com`), fields, and attribution rules, plus Product Owner scope sign-off.
- **Decision Authority:** Qualified Legal Counsel (clean-room / browsewrap contractual scope) and/or Authorized Signatory at Zoho Corporation; Product Owner for catalogue field scope.
- **Decision Status:** `PENDING`
- **Decision Date:** *(Blank)*
- **Evidence Reference:** *(Blank)*

---

#### Record 2: HubSpot CRM (`hubspot-crm`)
- **Vendor Legal Entity:** `HubSpot, Inc.` (`data/research/batch-3/vendors.json` and `docs/SOURCE_REGISTER.md` §2.7, §2.27, §2.63; `legal.hubspot.com/jst-india` documents `HubSpot India Private Limited` as the regional contracting entity).
- **Exact Source Hostnames & Permission Matrix (`docs/SOURCE_REGISTER.md` Section 6):**

| Hostname | Sec 6 Row | Dim 1: Manual Research | Dim 2: Public API | Dim 3: Auto Monitoring | Dim 4: Auto Extraction | Dim 5: Factual Storage | Dim 6: Commercial Republication | Final Decision |
| --- | :-: | --- | --- | --- | --- | --- | --- | --- |
| `www.hubspot.com` | Row 9 | `Allowed` | `Permission required` | `Restricted` | `Prohibited` | `Allowed` | `Restricted` | `approved_manual_only` |
| `developers.hubspot.com` | Row 42 | `Allowed` | `Permission required` | `Restricted` | `Prohibited` | `Allowed` | `Restricted` *(§2.27 note: "Original editorial synthesis")* | `approved_manual_only` |
| `legal.hubspot.com` | Row 78 | `Allowed` | `Not applicable` | `Restricted` | `Prohibited` | `Allowed` | `Restricted` | `approved_manual_only` |

- **API Governance Register Posture (`SOURCE_REGISTER.md` §6.1):**
  - `www.hubspot.com` & `developers.hubspot.com`: **HubSpot Developer APIs** (`Account-Holder API`; Private App Access Token / OAuth 2.0; *Supports Public Research?* **No** — authenticated portal CRM integrations only; competitive directory harvesting barred under HubSpot Developer Terms `https://legal.hubspot.com/developer-terms` and Terms of Service `https://legal.hubspot.com/terms-of-service`).
  - `legal.hubspot.com`: None on this hostname (§2.63 static legal terms portal; no Section 6.1 entry).
- **Existing Shortlist Feasibility Classification:** `FEASIBLE_ONLY_WITH_LEGAL_REVIEW`
- **Decision Required:** Determine independently for `www.hubspot.com`, `developers.hubspot.com`, and `legal.hubspot.com` whether commercial republication of clean-room factual HubSpot CRM data (public pricing/bundles, documented API existence, HubSpot India contracting/tax facts from `jst-india`, and original factual descriptions without trademark logos or copied docs prose) is legally permissible despite HubSpot Website Terms / Customer Terms §4.2, or whether affirmative permission from HubSpot, Inc. is required for any of the three hostnames.
- **Evidence Required to Close Decision:** Signed legal review addressing `https://legal.hubspot.com/terms-of-service` (§4.2) and `https://legal.hubspot.com/developer-terms` across each of the three distinct hostnames, **or** written permission from HubSpot, Inc. specifying exact approved hostnames, fields, and constraints, plus Product Owner scope sign-off.
- **Decision Authority:** Qualified Legal Counsel and/or Authorized Signatory at HubSpot, Inc.; Product Owner for scope sign-off.
- **Decision Status:** `PENDING`
- **Decision Date:** *(Blank)*
- **Evidence Reference:** *(Blank)*

---

#### Record 3: Smartlead.ai (`smartlead`)
- **Vendor Legal Entity:** `521 Products Pty Ltd` (`data/research/batch-2/vendors.json` and `docs/SOURCE_REGISTER.md` §2.3, §2.25; trading as Smartlead / Smartlead.ai, Australia).
- **Exact Source Hostnames & Permission Matrix (`docs/SOURCE_REGISTER.md` Section 6):**

| Hostname | Sec 6 Row | Dim 1: Manual Research | Dim 2: Public API | Dim 3: Auto Monitoring | Dim 4: Auto Extraction | Dim 5: Factual Storage | Dim 6: Commercial Republication | Final Decision |
| --- | :-: | --- | --- | --- | --- | --- | --- | --- |
| `www.smartlead.ai` | Row 4 | `Allowed` | `Permission required` | `Restricted` | `Prohibited` | `Allowed` | `Restricted` *(§2.3 note: "Original analysis")* | `approved_manual_only` |
| `api.smartlead.ai` *(§1.4 subdomain mapping -> `www.smartlead.ai`)* | Row 5 | `Allowed` | `Permission required` | `Restricted` | `Prohibited` | `Allowed` | `Restricted` | `approved_manual_only` |
| `helpcenter.smartlead.ai` | Row 40 | `Allowed` | `Not applicable` | `Restricted` | `Prohibited` | `Allowed` | `Restricted` | `approved_manual_only` |

- **Subdomain & Register Accuracy Note:** `api.smartlead.ai` has no standalone §2 profile heading in `SOURCE_REGISTER.md` (its ReadMe reference `https://api.smartlead.ai/reference/` is documented inside §2.3 `www.smartlead.ai`); it is explicitly registered both in Section 6 Row 5 (`Restricted` on Dim 6) and Section 1.4 (`api.smartlead.ai` → `www.smartlead.ai`). Subdomain and parent permissions must still be approved explicitly per hostname.
- **API Governance Register Posture (`SOURCE_REGISTER.md` §6.1):**
  - `www.smartlead.ai` (documenting `Smartlead REST API (api.smartlead.ai)`): `Account-Holder API` (active account User API Key; *Supports Public Research?* **No** — campaign/lead/mailbox operations only under 521 Products Pty Ltd Terms & Conditions `https://www.smartlead.ai/new-terms-and-conditions`). Note `www.smartlead.ai/robots.txt` contains `Content-Signal: ai-train=yes, search=yes`, which is not a contractual commercial republication licence.
  - `api.smartlead.ai`: Covered by row noting `www.smartlead.ai` (`Smartlead REST API`); no standalone §6.1 line.
  - `helpcenter.smartlead.ai`: None on this hostname (§2.25; governed by `https://www.smartlead.ai/new-terms-and-conditions`).
- **Existing Shortlist Feasibility Classification:** `FEASIBLE_ONLY_WITH_LEGAL_REVIEW`
- **Decision Required:** Determine independently for `www.smartlead.ai`, `api.smartlead.ai`, and `helpcenter.smartlead.ai` whether clean-room factual cataloguing of public pricing tiers, quotas, API presence, integration facts, and cross-border India operational metadata is permissible under Smartlead Terms & Conditions, or whether affirmative written vendor consent from `521 Products Pty Ltd` is required.
- **Evidence Required to Close Decision:** Signed legal review of `https://www.smartlead.ai/new-terms-and-conditions` and each hostname's scope (confirming `robots.txt` signals do not govern contract terms), **or** written permission from 521 Products Pty Ltd per hostname, plus Product Owner scope sign-off.
- **Decision Authority:** Qualified Legal Counsel and/or Authorized Signatory at 521 Products Pty Ltd; Product Owner for scope sign-off.
- **Decision Status:** `PENDING`
- **Decision Date:** *(Blank)*
- **Evidence Reference:** *(Blank)*

---

#### Record 4: Customer.io (`customer-io`)
- **Vendor Legal Entity:** `Peaberry Software, Inc. dba Customer.io` (`data/research/batch-2/vendors.json` and `docs/SOURCE_REGISTER.md` §2.4).
- **Exact Source Hostnames & Permission Matrix (`docs/SOURCE_REGISTER.md` Section 6):**

| Hostname | Sec 6 Row | Dim 1: Manual Research | Dim 2: Public API | Dim 3: Auto Monitoring | Dim 4: Auto Extraction | Dim 5: Factual Storage | Dim 6: Commercial Republication | Final Decision |
| --- | :-: | --- | --- | --- | --- | --- | --- | --- |
| `customer.io` | Row 6 | `Allowed` | `Permission required` | `Restricted` | `Prohibited` | `Allowed` | `Restricted` *(§2.4 omits any "Original editorial synthesis" caveat; states terms "prohibit unauthorized automated access, reproduction, or scraping of site assets")* | `approved_manual_only` |

- **API Governance Register Posture (`SOURCE_REGISTER.md` §6.1):**
  - `customer.io`: **Track API & App API** (`Account-Holder API`; Site ID + API Key / Bearer Token; *Supports Public Research?* **No** — authenticated workspace event tracking and campaign management only under `https://customer.io/legal/terms-of-service/`).
- **Existing Shortlist Feasibility Classification:** `FEASIBLE_ONLY_IF_PERMISSION_GRANTED` *(conservative verdict due to broad prohibition on unauthorized reproduction of site assets)*.
- **Decision Required:** Decide whether to request explicit written commercial-catalogue republication permission from `Peaberry Software, Inc. dba Customer.io` for factual fields from `customer.io`, **or** obtain formal legal counsel opinion establishing whether narrow bare-fact compilation avoids the `customer.io/legal/terms-of-service/` "reproduction of site assets" covenant, **or** mark Customer.io `DEFERRED` / `PERMISSION_REQUIRED` for initial Public Beta (which leaves `Marketing Automation and ABM` at `0` shortlisted Beta products unless another approved path is established post-gate).
- **Evidence Required to Close Decision:** Explicit written consent from an authorized officer/representative of Peaberry Software, Inc. covering `customer.io`, exact permitted fields, attribution, and constraints (or signed legal opinion specifically analyzing the `reproduction of site assets` clause if legal counsel overrides conservative `PERMISSION_REQUIRED`), plus Product Owner scope sign-off.
- **Decision Authority:** Authorized Representative of Peaberry Software, Inc. (primary); Qualified Legal Counsel (if clean-room exception asserted); Product Owner (scope and category-coverage fallback decision).
- **Decision Status:** `PENDING`
- **Decision Date:** *(Blank)*
- **Evidence Reference:** *(Blank)*

---

#### Record 5: n8n (`n8n`)
- **Vendor Legal Entity:** `n8n GmbH` (`data/research/batch-5/vendors.json` and `docs/SOURCE_REGISTER.md` §2.54, §2.55, Row 69, Row 70; Berlin, Germany).
- **Exact Source Hostnames & Permission Matrix (`docs/SOURCE_REGISTER.md` Section 6):**

| Hostname | Sec 6 Row | Dim 1: Manual Research | Dim 2: Public API | Dim 3: Auto Monitoring | Dim 4: Auto Extraction | Dim 5: Factual Storage | Dim 6: Commercial Republication | Final Decision |
| --- | :-: | --- | --- | --- | --- | --- | --- | --- |
| `n8n.io` | Row 69 | `Allowed` | `Permission required` | `Restricted` | `Prohibited` | `Allowed` | `Restricted` | `approved_manual_only` |
| `docs.n8n.io` | Row 70 | `Allowed` | `Permission required` | `Restricted` | `Prohibited` | `Allowed` | `Restricted` | `approved_manual_only` |

- **API Governance Register Posture (`SOURCE_REGISTER.md` §6.1):**
  - `n8n.io`: None on this hostname (§2.54; see `docs.n8n.io` for API). Website governed by `https://n8n.io/terms/`; n8n Fair-Code Sustainable Use License governs source code only.
  - `docs.n8n.io`: **n8n Public REST API** (`Account-Holder API`; Instance API Key `X-N8N-API-KEY`; *Supports Public Research?* **No** — instance administration only under n8n Terms & Sustainable Use License).
- **Existing Shortlist Feasibility Classification:** `FEASIBLE_ONLY_WITH_LEGAL_REVIEW`
- **Decision Required:** Determine independently for `n8n.io` and `docs.n8n.io` whether publishing manually verified `EUR` self-hosted/cloud pricing tiers, technical node capabilities, and cross-border German entity metadata complies with `https://n8n.io/terms/` and EU Directive 96/9/EC (*sui generis* database rights), confirming zero reliance on n8n's Sustainable Use source-code licence for marketing/docs content, or whether written consent from `n8n GmbH` is required.
- **Evidence Required to Close Decision:** Signed legal review covering `https://n8n.io/terms/` and EU Database Directive 96/9/EC applicability across `n8n.io` and `docs.n8n.io`, **or** written permission from `n8n GmbH` specifying exact hostnames/fields/scope, plus Product Owner scope sign-off.
- **Decision Authority:** Qualified Legal Counsel (browsewrap Terms & EU Database Directive scope) and/or Authorized Signatory at n8n GmbH; Product Owner for scope sign-off.
- **Decision Status:** `PENDING`
- **Decision Date:** *(Blank)*
- **Evidence Reference:** *(Blank)*

---

#### Record 6: Zapier (`zapier`)
- **Vendor Legal Entity:** `Zapier Inc.` (`data/research/batch-5/vendors.json`), recorded as `Zapier, Inc.` in `docs/SOURCE_REGISTER.md` §2.51, §2.52, §2.53 and Rows 66–68.
- **Exact Source Hostnames & Permission Matrix (`docs/SOURCE_REGISTER.md` Section 6):**

| Hostname | Sec 6 Row | Dim 1: Manual Research | Dim 2: Public API | Dim 3: Auto Monitoring | Dim 4: Auto Extraction | Dim 5: Factual Storage | Dim 6: Commercial Republication | Final Decision |
| --- | :-: | --- | --- | --- | --- | --- | --- | --- |
| `zapier.com` | Row 66 | `Allowed` | `Permission required` | `Restricted` | `Prohibited` | `Allowed` | `Restricted` | `approved_manual_only` |
| `platform.zapier.com` *(HTTP 301 canonical redirector -> `docs.zapier.com/platform/`)* | Row 67 | `Allowed` | **`Unresolved discrepancy:`** `Permission required` *(Row 67)* vs `Not applicable` *(§2.52)* | `Restricted` | `Prohibited` | `Allowed` | `Restricted` | `approved_manual_only` |
| `docs.zapier.com` *(present in `evidence_sources.json`, currently unlinked by `fact_evidence`)* | Row 68 | `Allowed` | `Permission required` | `Restricted` | `Prohibited` | `Allowed` | `Restricted` | `approved_manual_only` |

- **Critical Hostname & Ambiguity Notes:**
  1. `platform.zapier.com` issues HTTP 301 redirects to `https://docs.zapier.com/platform/` (§2.52). Permission on `zapier.com`, `platform.zapier.com`, or `docs.zapier.com` must **never** be inferred across hostnames.
  2. Internal Source Register ambiguity flagged explicitly without invention: **Section 2.52** lists `Public API Access: Not applicable` for `platform.zapier.com`, whereas **Section 6 Row 67** lists `Public API: Permission required`. Neither grants public research or commercial republication.
  3. `docs.zapier.com` (Row 68) is retained explicitly because it is registered in `evidence_sources.json` (`src_batch5_zapier_docs`) and is the canonical destination of `platform.zapier.com`.
- **API Governance Register Posture (`SOURCE_REGISTER.md` §6.1):**
  - `zapier.com` & `platform.zapier.com`: None on these hostnames (§2.51, §2.52; see `docs.zapier.com`). Governed by `https://zapier.com/legal/terms-of-service` (§5 bans automated copying/monitoring).
  - `docs.zapier.com`: **Zapier Platform CLI & Partner API** (`Account-Holder API`; Deploy Key / User Session Token; *Supports Public Research?* **No** — developer integration operations only under `https://zapier.com/legal/platform-developer-terms`).
- **Existing Shortlist Feasibility Classification:** `FEASIBLE_ONLY_WITH_LEGAL_REVIEW`
- **Decision Required:** Determine independently for `zapier.com` and `docs.zapier.com` (and confirm whether `platform.zapier.com` citations are retained or retired in favour of `docs.zapier.com`) whether clean-room factual plan prices (`Free`, `Professional`, `Team`, optional `Enterprise`), billing basis, and documented integration metadata are permissible despite Zapier Terms §5 and Platform Developer Terms, or whether written consent from Zapier, Inc. is required.
- **Evidence Required to Close Decision:** Signed legal review of `https://zapier.com/legal/terms-of-service` (§5) and `https://zapier.com/legal/platform-developer-terms` for each hostname, **or** written permission from Zapier, Inc. specifying approved hostnames/fields/scope (plus formal resolution of `Dim 2` ambiguity on Row 67 vs §2.52 if `platform.zapier.com` remains cited), plus Product Owner scope sign-off.
- **Decision Authority:** Qualified Legal Counsel and/or Authorized Signatory at Zapier, Inc.; Product Owner for scope sign-off.
- **Decision Status:** `PENDING`
- **Decision Date:** *(Blank)*
- **Evidence Reference:** *(Blank)*

---

#### Record 7: PostHog (`posthog`)
- **Vendor Legal Entity:** `PostHog, Inc.` (`data/research/batch-5/vendors.json` and `docs/SOURCE_REGISTER.md` §2.6, Row 8; San Francisco, CA, USA).
- **Exact Source Hostnames & Permission Matrix (`docs/SOURCE_REGISTER.md` Section 6):**

| Hostname | Sec 6 Row | Dim 1: Manual Research | Dim 2: Public API | Dim 3: Auto Monitoring | Dim 4: Auto Extraction | Dim 5: Factual Storage | Dim 6: Commercial Republication | Final Decision |
| --- | :-: | --- | --- | --- | --- | --- | --- | --- |
| `posthog.com` | Row 8 | `Allowed` | `Restricted` | `Restricted` | `Permission required` | `Allowed` | `Restricted` *(§2.6 note: "Attributed factual analysis only; no wholesale reproduction")* | `approved_manual_only` |

- **API Governance Register Posture (`SOURCE_REGISTER.md` §6.1):**
  - `posthog.com`: **PostHog REST API** (`Account-Holder API`; Project API Key / Personal API Key; *Supports Public Research?* **No** — authenticated project event ingestion and cohort analytics only under PostHog Cloud Terms of Service `https://posthog.com/terms`; does not authorize marketing/pricing scraping). Note also `posthog.com/robots.txt` (`Allow: /`) and MIT code licensing do not grant commercial republication rights.
- **Existing Shortlist Feasibility Classification:** `FEASIBLE_ONLY_WITH_LEGAL_REVIEW`
- **Decision Required:** Determine whether publishing manually verified usage/flat pricing metrics, API metadata, US/EU residency disclosures, and independently authored analytical descriptions sourced from `posthog.com` is permissible under `https://posthog.com/terms` and US law (`Feist` bare-facts vs contractual restrictions analyzed in `RESEARCH_PUBLICATION_RIGHTS_PILOT.md` §1.4), or whether written permission from `PostHog, Inc.` is required.
- **Evidence Required to Close Decision:** Signed legal review covering `https://posthog.com/terms` for `posthog.com` (confirming clear boundary between MIT source code and hosted pricing/marketing/trademark rights), **or** written permission from PostHog, Inc. specifying approved fields and attribution rules, plus Product Owner scope sign-off.
- **Decision Authority:** Qualified Legal Counsel and/or Authorized Signatory at PostHog, Inc.; Product Owner for scope sign-off.
- **Decision Status:** `PENDING`
- **Decision Date:** *(Blank)*
- **Evidence Reference:** *(Blank)*

---

#### Record 8: Plausible Analytics (`plausible-analytics`)
- **Vendor Legal Entity:** `Plausible Insights OÜ` (`data/research/batch-5/vendors.json` and `docs/SOURCE_REGISTER.md` §2.60, Row 75; Tallinn, Estonia, EU).
- **Exact Source Hostnames & Permission Matrix (`docs/SOURCE_REGISTER.md` Section 6):**

| Hostname | Sec 6 Row | Dim 1: Manual Research | Dim 2: Public API | Dim 3: Auto Monitoring | Dim 4: Auto Extraction | Dim 5: Factual Storage | Dim 6: Commercial Republication | Final Decision |
| --- | :-: | --- | --- | --- | --- | --- | --- | --- |
| `plausible.io` | Row 75 | `Allowed` | `Permission required` | `Restricted` | `Prohibited` | `Allowed` | `Restricted` | `approved_manual_only` |

- **API Governance Register Posture (`SOURCE_REGISTER.md` §6.1):**
  - `plausible.io`: **Plausible Stats API** (`Account-Holder API`; Site Owner Bearer API Token; *Supports Public Research?* **No** — authenticated site owner dashboard stats only under `https://plausible.io/terms`). Note AGPL/OSS code licence does not grant rights to hosted SaaS pricing tables or Plausible trademarks.
- **Existing Shortlist Feasibility Classification:** `FEASIBLE_ONLY_WITH_LEGAL_REVIEW`
- **Decision Required:** Determine whether publishing manually verified monthly pageview pricing tiers (`Starter`, `Growth`, `Business`, optional `Enterprise`), EU-only processing metadata, Stats API availability facts, and original factual descriptions from `plausible.io` is permissible under `https://plausible.io/terms` and EU Database Directive 96/9/EC (Estonia jurisdiction), or whether written consent from `Plausible Insights OÜ` is required.
- **Evidence Required to Close Decision:** Signed legal review covering `https://plausible.io/terms` and EU Database Directive 96/9/EC for `plausible.io`, **or** written permission from `Plausible Insights OÜ` specifying approved fields, attribution, and constraints, plus Product Owner scope sign-off.
- **Decision Authority:** Qualified Legal Counsel (Estonian/EU Terms & Database Directive scope) and/or Authorized Signatory at Plausible Insights OÜ; Product Owner for scope sign-off.
- **Decision Status:** `PENDING`
- **Decision Date:** *(Blank)*
- **Evidence Reference:** *(Blank)*

---

## 3. Prospecting & Enrichment Category Decision

### 3.1 Current Candidate Shortlist Assessment

Per [`docs/PHASE_5B_BETA_PRODUCT_SHORTLIST.md`](./PHASE_5B_BETA_PRODUCT_SHORTLIST.md) (Sections 1, 4, and 8), **Prospecting and Enrichment** currently holds **zero (`0`) shortlisted candidates** for the initial 28 December 2026 Public Beta across the three internally profiled category candidates:

- **ZoomInfo (`zoominfo`):** `NOT_FEASIBLE_WITHIN_BETA` *(all `3/3` pricing plans are `Custom / quote-based` with `0` public prices and `null` currency; enterprise US sales motion misaligned with Beta core; active Cloudflare protection; `India_data_coverage` `Partially supported`).*
- **Clay (`clay`):** `INSUFFICIENT_EVIDENCE` *(`6/8` pricing plans carry `Requires verification` and fail `validateFieldSpecificNullClaim()` with `null_claim_invalid`; `30` unaudited Batch-1 claims; `5` integrations missing trigger models and API documentation URLs).*
- **Apollo.io (`apollo`):** `FEASIBLE_ONLY_IF_PERMISSION_GRANTED` *(core product relies on a protected B2B contact-database under strict anti-harvesting Terms; `11/24` claims `Medium` confidence; `5/25` Markdown audit items `Partial`/`Removed`; unbackfilled Batch-2 JSON provenance).*

Remaining category candidates (`Lusha`, `Hunter.io`) remain on Administrative Factual-Storage Hold (`S6`). **No excluded product is reintroduced here, and no new candidate is proposed.**

### 3.2 Product Owner Category-Level Scope Decision Record (`PENDING` — Keep Under Consideration)

- **Decision Required:** Explicit final Product Owner scope resolution on whether **Prospecting and Enrichment** will ultimately be excluded from or admitted to the initial 28 December 2026 Public Beta (noting that while `0` candidates are currently shortlisted, any published-catalogue empty-state behavior on `/software`, `/compare`, and Stack Builder `preset-prospecting-enrichment` reflects the current `clearances: []` gate rather than a confirmed category exclusion).
- **Prior WP1 Recommendation (Not Adopted):** Phase 5B WP1 recommended retaining zero (`0`) candidates in `Prospecting and Enrichment` for the initial Public Beta rather than admitting `Clay` (`INSUFFICIENT_EVIDENCE`), `ZoomInfo` (`NOT_FEASIBLE_WITHIN_BETA`), or `Apollo.io` (`FEASIBLE_ONLY_IF_PERMISSION_GRANTED`). The Product Owner has **not** approved this exclusion recommendation.
- **Decision Authority:** Product Owner.
- **Decision Status:** `PENDING` *(controlled status under Section 5.1 preserved unchanged; no new controlled status introduced)*.
- **Product Owner Direction (Scope Note — Recorded 2026-11-29):** **`KEEP UNDER CONSIDERATION`** — The category is **not approved for exclusion**, **not approved for inclusion**, and **not deferred**.
- **Confirmed Category Scope Outcome:** **No final inclusion or exclusion decision.** *(Category-level Beta scope remains open and unconfirmed.)*
- **Decision Date:** *(Blank — formal decision date is recorded under Section 5.2 only upon transition away from `PENDING`.)*
- **Decision Rationale:** The Product Owner has chosen to retain the category for further consideration while individual candidate feasibility and rights questions remain unresolved.
- **Strict Authorization Boundary & Four-Way Distinction:**
  1. **Keeping a category under consideration** (`PENDING` with Product Owner note `KEEP UNDER CONSIDERATION`) preserves the option to revisit category scope later and changes zero statuses or records.
  2. **Approving a category for the initial Public Beta** would require both explicit Product Owner inclusion confirmation and cleared individual candidate feasibility/data readiness — neither is granted here.
  3. **Excluding a category from the initial Public Beta** (`REJECTED` / `DEFERRED` category closure) has **not** been approved by the Product Owner.
  4. **Legal or commercial republication clearance for an individual product** (`Dim 6 = Allowed` + Section 4 evidence + Section 5 `APPROVED_WITH_SCOPE`) is governed strictly per hostname and vendor under Section 2 and Section 4 and is completely separate from category-level Product Owner direction.
  - **Explicit Non-Authorization Notice:** Recording `KEEP UNDER CONSIDERATION` under `PENDING` does **not** authorize publication, candidate reintroduction (`ZoomInfo`, `Clay`, `Apollo.io`, `Lusha`, `Hunter.io`), legal clearance, vendor outreach, Source Register changes, or `Phase 5B WP2` data remediation.

### 3.3 Conditions for Resolving Category Scope or Reconsidering Candidates

Any future transition away from `PENDING` for **Prospecting and Enrichment** requires explicit Product Owner closure under Section 5, and any future admission of a category candidate additionally requires formal Section 4 legal/rights closure plus satisfaction of all candidate-specific technical and governance conditions:

1. **ZoomInfo:** Publication of verifiable self-serve numeric pricing (eliminating `3/3` quote-only `null`-currency barriers), fresh verified India coverage evidence, full `validateGovernanceManifest()` compatibility, and explicit Section 2 legal/vendor `Dim 6 = Allowed` closure.
2. **Clay:** Verified resolution of all `6/8` `Requires verification` (`null_claim_invalid`) pricing tiers, complete Batch-1 independent audit & JSON provenance backfill (`30` claims), verified integration trigger models and canonical API documentation URLs, and explicit `Dim 6 = Allowed` closure.
3. **Apollo.io:** Affirmative written commercial republication consent from `ZenProspect, Inc. dba Apollo.io` addressing contact-database anti-harvesting Terms (`Dim 6 = Allowed`), full Batch-2 JSON provenance backfill, resolution or exclusion of `Medium` / `Partial` / `Removed` claims, and fresh primary-source verification.
4. **Held Candidates (`Lusha`, `Hunter.io`) or Unprofiled Alternatives:** Formal lifting of Administrative Factual-Storage Holds with documented `Dim 5` and `Dim 6` authorization, full manual profiling and independent audit verification, and separate Product Owner and governance clearances.

### 3.4 Separation from Legal Determinations and Vendor Permissions

Recording or confirming category-level exclusion (or holding zero candidates in `Prospecting and Enrichment`) is strictly a **Product Owner Beta scope decision**. It does **not** constitute legal advice, a legal determination, a copyright/contract ruling, or any source-permission or commercial republication approval or prohibition for `ZoomInfo`, `Clay`, `Apollo.io`, `Lusha`, `Hunter.io`, or any associated hostnames in [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md). All Source Register classifications, `clearances: []`, and empty public catalogue datasets remain unchanged.

---

## 4. Evidence and Approval Standard

No decision in Section 2 may move out of `PENDING` to `APPROVED_WITH_SCOPE` (nor may any `docs/SOURCE_REGISTER.md` Section 6 classification change) without verifiable, archived written evidence meeting **at least one** of the following acceptable evidence categories:

1. **Written Advice from Qualified Legal Counsel:** A signed or formally documented written legal opinion/memorandum from qualified legal counsel addressing exact cited hostnames, governing contractual Terms of Use, copyright/bare-facts boundaries, EU Database Directive applicability where relevant (`n8n.io`, `plausible.io`), and nominative trademark limits, and explicitly establishing permissible factual scope.
2. **Explicit Written Permission from Vendor or Rights Holder:** Signed email, letter, publisher agreement, or formal portal/licensing grant from an authorized representative of the vendor/rights holder clearly identifying the grantee (GeekyGadgets Intelligence), permitted hostnames, permitted fields, attribution obligations, and term/revocation rules.
3. **Documented Terms Analysis Reviewed and Approved by Authorized Decision-Maker:** Structured primary-source Terms analysis confirming an affirmative, unambiguous public grant (such as an explicit permissive content licence whose conditions are fully satisfied) — **appropriate only where no contractual prohibition or unresolved legal ambiguity requires qualified legal counsel or vendor consent**. *Note: Public accessibility, permissive `robots.txt`, OSS code licences, and `approved_manual_only` labels never qualify on their own.*

### Mandatory Evidence Metadata Schema

Every non-`PENDING` closing evidence artifact must record **all 13 required metadata fields**:

| Metadata Field | Requirement |
| --- | --- |
| **1. Exact Source URL** | Canonical URL of the reviewed Terms of Use, Legal Notice, Developer Agreement, or vendor consent correspondence |
| **2. Relevant Terms or Policy Version** | Document title, section/clause citations, and version/revision number |
| **3. Effective Date** | Published effective or last-updated date of the Terms/grant, where available |
| **4. Access or Capture Date** | Exact ISO date (`YYYY-MM-DD`) the Terms were inspected or consent received |
| **5. Relevant Hostname** | Exact single hostname (`new URL(url).hostname`) covered by the evidence — never a wildcard across unreviewed domains |
| **6. Permitted Activities** | Explicit enumeration (e.g., manual inspection, internal factual storage, clean-room factual commercial republication) |
| **7. Permitted Fields** | Exact public field allowlist (e.g., vendor name, canonical URL, self-serve tier name/price/currency/interval, documented API boolean; explicit prose limits) |
| **8. Source Methods** | Permitted acquisition/refresh method (e.g., 100% manual human browser verification only; zero automated scraping/polling) |
| **9. Storage Scope** | Authorized retention and confidentiality rules (e.g., `fact_evidence` and raw excerpts strictly `Internal only`) |
| **10. Republication Scope** | Public routes and formats permitted (`/software`, `/software/[slug]`, `/compare`, Stack Builder catalogue outputs; whether brand logos remain barred) |
| **11. Limitations and Exclusions** | Express bars (e.g., no verbatim vendor copy, no screenshots, no logos/trademarks, no competitive SLA benchmarking text) |
| **12. Reviewer Identity and Authority** | Named reviewer / counsel / vendor signatory and formal authority role |
| **13. Evidence Reference** | Unique immutable audit reference ID / archive pointer |

*(This WP2A packet contains zero legal conclusions and marks zero products approved.)*

---

## 5. Controlled Decision Outcomes

### 5.1 Controlled Status Vocabulary

Only the following **five controlled statuses** are permitted in this register:

- **`PENDING`** — Default initial state; no rights closure or scope decision recorded. Blocks WP2 remediation and publication clearance.
- **`APPROVED_WITH_SCOPE`** — Commercial republication (or confirmed clean-room factual cataloguing) approved strictly within an explicitly enumerated hostname, field, method, attribution, and time-bound scope backed by required legal advice and/or written vendor permission.
- **`PERMISSION_REQUIRED`** — Legal counsel or Terms review establishes that commercial republication cannot proceed without affirmative written vendor/rights-holder consent, and such consent has not yet been obtained.
- **`REJECTED`** — Legal review or vendor response prohibits the proposed commercial republication scope, or legal/IP risk is unacceptable. Item must remain internal-only (`S6`) and excluded from Public Beta.
- **`DEFERRED`** — Product or category postponed beyond the 28 December 2026 Public Beta window (e.g., due to permission lead time or scope prioritization) without altering underlying source classifications.

### 5.2 Governance Rules for Recording Decisions

1. **Mandatory Fields for Every Non-`PENDING` Outcome:** Any transition away from `PENDING` must record:
   - **Decision rationale**
   - **Decision-maker** (identity and role)
   - **Decision date** (`YYYY-MM-DD`)
   - **Supporting evidence reference** (matching Section 4 metadata requirements)
2. **Additional Mandatory Scope Contract for `APPROVED_WITH_SCOPE`:** No record may be marked `APPROVED_WITH_SCOPE` unless **all nine** scope bindings are documented explicitly:
   - Exact approved hostnames (each covered individually; zero cross-hostname assumptions)
   - Permitted activities
   - Approved fields (mapped explicitly to `FIELD_MAPPING` public fields)
   - Permitted source methods (e.g., `100% manual browser inspection`)
   - Storage scope (`Internal only` retention rules)
   - Commercial republication scope (permitted routes, factual format vs original synthesis)
   - Attribution requirements (and nominative plain-text vs barred trademark/logo rules)
   - Exclusions (explicit banned copy, features, integrations, or comparison claims)
   - Expiry or review conditions (re-verification cadence and trigger events such as Terms updates)
3. **Prohibition on Blanket or Inherited Approvals:**
   - **No blanket vendor-level approvals** (approving `www.hubspot.com` does not approve `developers.hubspot.com` or `legal.hubspot.com`).
   - **No inherited permissions** across subdomains, redirects (`platform.zapier.com` → `docs.zapier.com`), API entries (§6.1 → §6 website pages), or products.
4. **Role Separation:**
   - **Qualified Legal Counsel** provides binding legal advice on Terms enforceability, bare-fact republication, database rights, and fair-use boundaries.
   - **Vendor / Rights Holder** grants affirmative contractual permission or trademark licences where required.
   - **Product Owner** exercises business and catalogue scope judgment *within* established legal/contractual boundaries (e.g., prioritizing categories, accepting exclusions, selecting `DEFERRED`). **Product Owner scope approval alone can never substitute for required legal advice or required vendor permission.**

---

## 6. Release Gate and Restrictions

The following fail-closed controls remain strictly binding until closed decisions under this gate are formally recorded and approved in repository governance:

1. **WP2 Execution Blocked:** **Phase 5B WP2 data remediation** (including `research_normalizer.mjs` / `manifest.mjs` hardening, Batch-2 JSON provenance backfill, `Zoho CRM` INR pricing updates, identity/quote-null evidence authoring, and December primary-source freshness sweeps) is **`Blocked / Gated`** and must **not** begin until the required Section 2 and Section 3 decisions under this gate are completed.
2. **No Catalogue Population or Public Publication:** Zero public software catalogue records may be generated or published.
3. **Manifest Remains Empty:** `src/config/catalogue_governance.json` must remain `{"version":"1.0.0","clearances":[]}`.
4. **All Five Public Catalogue Datasets Remain Empty:** `products.json`, `vendors.json`, `pricing_plans.json`, `integrations.json`, and `india_suitability.json` under `src/data/catalogue/` must remain `[]` (`catalogue_metadata.json` totals strictly `0`).
5. **No Unapproved Source Register Edits:** `docs/SOURCE_REGISTER.md` Section 6 or Section 6.1 classifications (`Dimension 6 = Restricted`, `approved_manual_only`, `permission_required`, etc.) must **not** be altered without documented authorization and Section 4 evidence.
6. **Strict Reading of `approved_manual_only`:** `approved_manual_only` must never be interpreted as commercial republication approval.
7. **Zero Out-of-Scope Modifications:** This WP2A decision-packet milestone introduces **zero changes** to:
   - Research corpus files (`data/research/`)
   - Application source code (`src/`) or test suites
   - Governance engine logic (`src/lib/governance/*`, `src/lib/normalization/*`, `src/lib/sanitizer/*`)
   - Validation/build scripts (`scripts/`)
   - Roadmap dates or beta schedule (`docs/ROADMAP.md`)
   - Shortlist conclusions (`docs/PHASE_5B_BETA_PRODUCT_SHORTLIST.md`)
   - Vercel configuration, DNS, custom-domain cutover (`geekygadgets.in`), or legacy WordPress assets.
