# Phase 5B WP2A Stage 0 & Stage 1 Completion Report

- **Report Date:** `2026-11-30` (Updated `2026-12-02` with Live Manual Browser Evidence Addendum Completion)
- **Primary Evidence Packet:** [`docs/PHASE_5B_STAGE_1_EVIDENCE_PACKET.md`](./PHASE_5B_STAGE_1_EVIDENCE_PACKET.md)
- **Workstream Plan Executed:** [`docs/PHASE_5B_INDIVIDUAL_RIGHTS_DECISION_WORKSTREAM.md`](./PHASE_5B_INDIVIDUAL_RIGHTS_DECISION_WORKSTREAM.md) (Stages 0 and 1 only)
- **Verified `origin/main` Baseline (Live Evidence Addendum Branch):** `468f05a44d9ae52aff2f7a45e8f1a6eb234cb420` (`Merge pull request #47 from subhasish-adhikary/docs/phase-5b-stage1-browser-addendum`, building on PR #46 `cebaa7818e984b620f995de2c9ed9919f9737b5c`, PR #45 `99c32c022f79f644a96cde602ad3ec3e6d890a4c`, and Stage 0 baseline `9c560ac995b30b3bae69495ca60a8311f6e95555`)

---

## 1. Stage 0 & Stage 1 Execution Status (`2026-11-30` -> `2026-12-02`)

Executed **Stage 0 (Governance Freeze Verification)**, **Repository-Based Stage 1 Evidence Packet Assembly (`2026-11-30`)**, and the **Live Manual Browser Evidence Addendum (`2026-12-02`)** across all **eight shortlisted products**, **16 registered hostnames**, and **4 companion legal documents**, strictly respecting all prohibition and stop boundaries.

| Workstream Step | Status (`2026-12-02`) | Scope & Basis |
| --- | --- | --- |
| **Stage 0 freeze** | **Completed against recorded repository baseline (`9c560ac` / `468f05a`)** | Programmatically verified invariants remain intact: `8/8` product decisions `PENDING`, Prospecting & Enrichment `PENDING` (`KEEP UNDER CONSIDERATION`), `clearances: []`, `0` catalogue records, `WP2` `Blocked / Gated`. |
| **Repository-based Stage 1 evidence packet assembly (`2026-11-30`)** | **Completed** | Consolidated prior manual repository records (`2026-11-11`–`2026-11-22`), coverage matrix, `MEA-01`–`MEA-07`, `AMB-01`–`AMB-07`, provenance ledger, and neutral `ULQ-01`–`ULQ-11` into [`docs/PHASE_5B_STAGE_1_EVIDENCE_PACKET.md`](./PHASE_5B_STAGE_1_EVIDENCE_PACKET.md). |
| **Live manual browser evidence addendum (`2026-11-30` attempt)** | **Historical failed preflight preserved** | Executed preflight gate on `docs/phase-5b-stage1-browser-addendum` (`2026-11-30`, PR #47 `468f05a`, `https://www.zoho.com/terms.html`): `0` `CAPTURED`, `0` `PARTIAL`, `MEA-01`–`MEA-06` `UNAVAILABLE` (`DevToolsActivePort` `ENOENT`, missing nav/read tools). Preserved in Packet Section 3.1. |
| **Live manual browser evidence addendum (`2026-12-02`)** | **Completed (`16/16` hostnames & `4/4` companion docs)** | Executed manually page-by-page using dedicated isolated Chrome profile `%LOCALAPPDATA%\Google\Chrome\Stage1PublicResearch` (`127.0.0.1:9222`) via `chrome_devtools_stage1` (`navigate_page`, `click`, `hover`, `take_snapshot`, `take_screenshot`). Captured all `16/16` hostnames (`EVD-LIVE-H01`–`H16`) and `4/4` companion documents (`EVD-LIVE-C01`–`C04`), archived `36` external PNG screenshots, and logged `6` primary-source discrepancies (Packet Section 3.2). Reconciled `MEA-01`–`MEA-06` as **`CAPTURED`** (with `NOT_STATED` on vendor pages lacking dates and legacy `zapier.com/legal/platform-developer-terms` HTTP `404` -> replacement `/developer-platform/tos` captured); **`MEA-07` & `AMB-01`–`AMB-07` remain `UNRESOLVED`**. |
| **Stages 2–6** | **Not started / Blocked** | No Product Owner Stage 2 external routing authorization; zero legal counsel review, zero vendor outreach, zero `SOURCE_REGISTER.md` Dim 6 updates, and `Phase 5B WP2` remains `Blocked / Gated`. |

Boundary guarantees preserved across all steps:
- Zero legal conclusions, enforceability judgments, or IP/jurisdictional determinations were made.
- Zero external counsel engagements or vendor/rights-holder outreach occurred.
- Zero governance clearances or catalogue records were added (`clearances: []`; all `5` public catalogue datasets remain empty).
- Zero edits were made to `docs/SOURCE_REGISTER.md`, `docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md`, `docs/PHASE_5B_BETA_PRODUCT_SHORTLIST.md`, `docs/ROADMAP.md`, `data/research/`, `src/`, or `scripts/`.
- Existing user Chrome profiles (`User Data`) were never accessed, signed into, or modified; zero `evaluate_script` or automated HTTP clients were used during live browser capture.

---

## 2. Explicit Classification of Evidence & Work Status (`2026-12-02`)

### A. Existing Repository Records & `2026-12-02` Live Manual Browser Captures
- **Product, Vendor, & Hostname Inventory (`8` / `16`):** Complete mapping of all `8` products (`Zoho CRM`, `HubSpot CRM`, `Smartlead.ai`, `Customer.io`, `n8n`, `Zapier`, `PostHog`, `Plausible Analytics`), entity IDs (`prod_*`, `ven_*`), and all `16` registered `SOURCE_REGISTER.md` Section 6 rows (`1, 4, 5, 6, 8, 9, 38, 40, 42, 66, 67, 68, 69, 70, 75, 78`), including §1.4 subdomain mapping (`api.smartlead.ai` → `www.smartlead.ai`) and §6.1 API Governance (`Supports Public Research = No` on all listed shortlist APIs).
- **Live Manual Browser Capture (`2026-12-02`, `23:34–23:55 IST`, Packet §3.2):**
  - **`16/16` Registered Hostnames (`EVD-LIVE-H01`–`EVD-LIVE-H16`):** Verified exact canonical/redirected URLs, HTML titles, entity disclosures, effective/last-updated dates (`NOT_STATED` explicitly recorded on KB/API/pricing pages omitting dates), minimum verbatim contractual restriction excerpts, and `36` external PNG screenshots (`C:\Users\subh9\.gemini\antigravity\brain\62eaa098-68c5-4476-b7be-1695269c2e5f\stage1-evidence\`).
  - **`4/4` Companion Documents (`EVD-LIVE-C01`–`EVD-LIVE-C04`; `MEA-03`–`MEA-06`):** Located and captured live **Zoho API Terms** (`zoho.com/crm/terms.html` & `zoho.com/developer/terms.html`), **HubSpot Website Terms of Use** (`legal.hubspot.com/website-terms-of-use`), **n8n Sustainable Use License v1.0** (`docs.n8n.io/n8n-community-license` & `github.com/n8n-io/n8n/blob/master/LICENSE.md`), and **Plausible AGPLv3 Repository/License** (`github.com/plausible/analytics` & `LICENSE.md`).
  - **`6` Factual Primary-Source Discrepancies Logged (§3.2C):** Documented without modifying `SOURCE_REGISTER.md` or inferring legal effect: (1) `www.zoho.com/terms.html` geo-redirect to `en-in/terms.html` (`?zredirect=f` for Global) and unnumbered `<h3>` headings; (2) `legal.hubspot.com/terms-of-service` §4.2 is `Notice of Non-Renewal` (copying bans in §6.1 / §2.8–§2.9) and `/developer-terms` -> `/hs-developer-terms`; (3) `www.smartlead.ai` Clause `3.4(e)` (`19 May 2026`) wording delta and `api.smartlead.ai/reference/` -> `/api-reference/campaigns/get-all`; (4) `customer.io/docs/api/` cross-hostname redirect to unregistered `docs.customer.io` and absence of standalone Website Terms in `/legal/`; (5) `n8n.io/terms/` -> `/legal/`, `self-serve-terms/` Berlin `n8n GmbH` entity vs Clause `9.1` England & Wales governing law, `docs.n8n.io/api/` -> `/connect/n8n-api`; (6) `zapier.com/legal/terms-of-service` §5 is Privacy/Security (restrictions in `4(b)`, AUP, Website Terms `1(c)`, Developer Platform Terms `2.c`), legacy `zapier.com/legal/platform-developer-terms` returns **HTTP 404** (replaced by `zapier.com/developer-platform/tos` `June 3, 2025`), and `platform.zapier.com/` + `docs.zapier.com/platform/` redirect to `docs.zapier.com/integrations`.
- **Technical Schema Allowlist Baseline (`FIELD_MAPPING`):** Extracted exact `FIELD_MAPPING` keys (`46` definitions across `product`, `vendor`, `pricing_plan`, `integration`, `india_suitability`) from `src/lib/governance/manifest.mjs` (**technical schema allowlist only**; confers zero contractual, copyright, database-right, or trademark permissions; `0` fields cleared for publication).

### B. Remaining Unavailable / Omitted Primary Fields (`NOT_STATED` & Legacy `404`)
- **Vendor-Omitted Dates (`NOT_STATED`):** Knowledge-base, API-reference, and pricing pages (`help.zoho.com`, `www.zoho.com/crm/developer/docs/api/v6/`, `www.zoho.com/developer/terms.html`, `www.hubspot.com/pricing/crm`, `developers.hubspot.com/docs`, `api.smartlead.ai/api-reference/campaigns/get-all`, `helpcenter.smartlead.ai`, `docs.customer.io`, `docs.n8n.io/connect/n8n-api`, `docs.n8n.io/n8n-community-license`, `docs.zapier.com/integrations`, `posthog.com/docs/api`, `plausible.io/docs/stats-api`) do not display an effective or last-updated date on-page and are recorded factually as `NOT_STATED`.
- **Retired Zapier URL (`HTTP 404` -> Replaced):** `https://zapier.com/legal/platform-developer-terms` returns HTTP `404` (`UNAVAILABLE` at legacy URL); its live replacement linked on `zapier.com/legal` (`https://zapier.com/developer-platform/tos`, `Last Updated: June 3, 2025`) was captured.
- **Historical `2026-11-30` Addendum Attempt Preserved:** The prior `2026-11-30` preflight failure (`MEA-01`–`MEA-06`=`UNAVAILABLE` on `cebaa78`) remains preserved in Packet Section 3.1 as part of the audit trail.

### C. Evidence Requiring Clarification (`AMB-01`–`AMB-07` & `MEA-07` — All `UNRESOLVED`)
- **Zapier Hostname/API Conflict (`AMB-01` = `UNRESOLVED`):** `SOURCE_REGISTER.md` §2.52 (`Not applicable`) vs Row 67 (`Permission required`) on `platform.zapier.com`; live redirects now target `docs.zapier.com/integrations`, legacy `/legal/platform-developer-terms` returns `404`, and `src_batch5_zapier_docs` remains unlinked in `fact_evidence`.
- **Smartlead.ai Subdomain & `robots.txt` Posture (`AMB-02` = `UNRESOLVED`):** Absence of standalone §2 / §6.1 entries for `api.smartlead.ai` (redirects to `/api-reference/campaigns/get-all`), updated Clause `3.4(e)`, and non-contractual `Content-Signal` directives on `www.smartlead.ai/robots.txt`.
- **Entity Naming Variance (`AMB-03` = `UNRESOLVED`, `AMB-05` = `UNRESOLVED`):** Legal entity naming variance (`Zoho` `Private Limited` / `Pvt. Ltd.` / `Zoho Corporation`; `Zapier, Inc.` vs `Zapier Inc.`) and `HubSpot` dual pre/post-`2025-07-14` contracting attribution (`HubSpot, Inc.` vs `HubSpot India Private Limited` `CIN: U62099KA2024FTC187995`).
- **Editorial-Note Asymmetry, OSS Licences & Customer.io Scope (`AMB-04`, `AMB-06`, `AMB-07` = `UNRESOLVED`):** Presence/absence of editorial-synthesis notes in SR §2, OSS/fair-code vs SaaS Terms boundaries (`PostHog`, `n8n` Berlin registration vs England & Wales law, `Plausible` `AGPLv3`), and `Customer.io` ToS `§2`/`§8` + AUP applicability alongside cross-hostname `docs.customer.io` redirect.
- **Post-Gate Batch-2 JSON Provenance Gap (`MEA-07` = `UNRESOLVED`):** `74` audited claims in `docs/BATCH_2_EVIDENCE_AUDIT_MANIFEST.md` remain un-backfilled in Batch-2 JSON (post-gate WP2 technical work, not legal evidence).

### D. Stages 2–6 Not Started (Strict Stop Boundary Enforced)
- **Stage 1 Completion Status:** Repository consolidation (`2026-11-30`) and live manual browser evidence addendum (`2026-12-02`) are both complete for Stage 1 factual capture (`16/16` hostnames, `4/4` companion docs; `AMB-01`–`AMB-07` & `MEA-07` remain explicitly `UNRESOLVED`).
- **Stage 2 (`Not started`):** Explicit Product Owner authorizations (separate authorizations required for Qualified Legal Counsel routing vs outbound vendor/rights-holder outreach).
- **Stage 3 (`Not started / Blocked`):** Qualified Legal Counsel review (`ULQ-01`–`ULQ-11`, informed by §3.2 primary-source excerpts and §3.2C discrepancy log).
- **Stage 4 (`Not started / Blocked`):** Outbound vendor/rights-holder permission requests (`Customer.io` or any Stage 3 fallback).
- **Stage 5 (`Not started / Blocked`):** Dual governance closure recording & evidence-backed `SOURCE_REGISTER.md` `Dimension 6` updates.
- **Stage 6 & Phase 5B WP2 (`Not started / Blocked`):** Technical data remediation, Batch-2 JSON backfill, `Zoho CRM` INR updates, `manifest.mjs` hardening, and December freshness sweeps (`Blocked / Gated`).
- **Phase 5C (`Not started / Blocked`):** Public catalogue clearances (`clearances: []`) and dataset generation.

---

## 3. Recommended Bounded Next Step

1. Submit the completed **Stage 1 Evidence Packet** ([`docs/PHASE_5B_STAGE_1_EVIDENCE_PACKET.md`](./PHASE_5B_STAGE_1_EVIDENCE_PACKET.md), incorporating Section 3.2 live manual browser captures and reconciled `MEA-01`–`MEA-06` / `AMB-01`–`AMB-07` registers alongside `ULQ-01`–`ULQ-11`) for **Product Owner decision under Stage 2** on whether to issue explicit written **Stage 2 Category 1 authorization** for Qualified Legal Counsel review (and/or separate Category 2 vendor outreach scoping). Zero external counsel engagement, vendor contact, legal clearance, or Stage 2–6 execution is authorized unless and until explicitly recorded by the Product Owner.
