# Phase 5B WP2A Stage 0 & Stage 1 Completion Report

- **Report Date:** `2026-11-30`
- **Primary Evidence Packet:** [`docs/PHASE_5B_STAGE_1_EVIDENCE_PACKET.md`](./PHASE_5B_STAGE_1_EVIDENCE_PACKET.md)
- **Workstream Plan Executed:** [`docs/PHASE_5B_INDIVIDUAL_RIGHTS_DECISION_WORKSTREAM.md`](./PHASE_5B_INDIVIDUAL_RIGHTS_DECISION_WORKSTREAM.md) (Stages 0 and 1 only)
- **Verified `origin/main` Baseline:** `9c560ac995b30b3bae69495ca60a8311f6e95555` (`Merge pull request #44 from subhasish-adhikary/docs/post-pr43-status-reconciliation`)

---

## 1. Stage 0 & Stage 1 Execution Summary

Executed **Stage 0 (Governance Freeze Verification)** and **Stage 1 (Internal Factual, Non-Interpretive Evidence Packet Assembly)** across the **eight shortlisted products** and **16 registered hostnames**, strictly respecting all prohibition and stop boundaries:

- Zero legal conclusions, enforceability judgments, or IP/jurisdictional determinations were made.
- Zero external counsel engagements or vendor/rights-holder outreach occurred.
- Zero governance clearances or catalogue records were added (`clearances: []`; all `5` public catalogue datasets remain empty).
- Zero edits were made to `docs/SOURCE_REGISTER.md`, `docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md`, `docs/PHASE_5B_BETA_PRODUCT_SHORTLIST.md`, `docs/ROADMAP.md`, `data/research/`, `src/`, or `scripts/`.

---

## 2. Explicit Classification of Evidence & Work Status (`2026-11-30`)

### A. Evidence Captured (Verified in Repository Primary Records)
- **Product, Vendor, & Hostname Inventory (`8` / `16`):** Complete mapping of all `8` products (`Zoho CRM`, `HubSpot CRM`, `Smartlead.ai`, `Customer.io`, `n8n`, `Zapier`, `PostHog`, `Plausible Analytics`), entity IDs (`prod_*`, `ven_*`), and all `16` registered `SOURCE_REGISTER.md` Section 6 rows (`1, 4, 5, 6, 8, 9, 38, 40, 42, 66, 67, 68, 69, 70, 75, 78`), including §1.4 subdomain mapping (`api.smartlead.ai` → `www.smartlead.ai`) and §6.1 API Governance (`Supports Public Research = No` on all listed shortlist APIs).
- **Canonical Document URLs & Provenance (`src_*` / `evd_*`):** Consolidated all recorded Terms, Legal Entity, API Documentation, KB, pricing, and `robots.txt` URLs across Batches 2, 3, and 5 (`accessed_on` `2026-11-11`–`2026-11-22`) plus `RESEARCH_PUBLICATION_RIGHTS_PILOT.md` v1.2.0 (`posthog.com` MIT / `ee/` / `/contents/` distinction).
- **Previously Recorded Quotes, Sections & Dates:** Preserved Zoho `Section 4` & `Section 26` references, HubSpot `Section 4.2` & `jst-india` `2025-07-14` transition boundary + Preamble quote (`evd_batch3_hubspot_vendor_corp`), Smartlead §2.3 automated-tools quote + `robots.txt` `Content-Signal` (`ai-train=yes, search=yes`), Customer.io `"reproduction, or scraping of site assets"` summary (§2.4), Zapier `Section 5` & `HTTP 301` redirect (`platform.zapier.com` → `docs.zapier.com/platform/`), PostHog `Allow: /` & MIT licence refs, and Plausible Estonian registration (`14856094`).
- **Allowlist Baseline:** Extracted exact `FIELD_MAPPING` schema (`46` definitions across `product`, `vendor`, `pricing_plan`, `integration`, `india_suitability`) from `src/lib/governance/manifest.mjs` (`0` approved for publication).

### B. Evidence Unavailable (`[UNAVAILABLE]` — Zero Fabrication Applied)
- **Live Browser Primary Capture (`2026-11-30`):** Live Chrome DevTools inspection via the `browser` subagent could not run (`DevToolsActivePort` missing / `ENOENT`, and `chrome_devtools` toolset lacked navigation/snapshot primitives), while automated CLI/script fetching (`curl`, HTTP pollers) is prohibited under `SOURCE_REGISTER.md` `Dim 3 = Restricted` and `Dim 4 = Prohibited` / `Permission required`.
- **Missing Version / Effective Dates & Full Verbatim Clauses (`MEA-01`, `MEA-02`):** Exact live effective/last-updated dates, document version strings, HTML page titles where omitted in repo JSON, and full verbatim anti-scraping/IP clauses across the `16` hostnames remain **`[UNAVAILABLE]`** pending standard human browser capture.
- **Unrecorded Companion Legal URLs (`MEA-03`–`MEA-06`):** Standalone URLs for **Zoho API Terms of Use**, **HubSpot Website Terms of Use**, **n8n Sustainable Use License**, and **Plausible AGPL OSS Repository** are not recorded in existing repository sources.

### C. Evidence Requiring Clarification (`AMB-01`–`AMB-07`)
- **Zapier Hostname/API Conflict (`AMB-01`):** `SOURCE_REGISTER.md` §2.52 (`Not applicable`) vs Row 67 (`Permission required`) on `platform.zapier.com`; unlinked `src_batch5_zapier_docs` vs `src_batch5_zapier_platform` citation in `evd_batch5_zapier_prod_api`.
- **Smartlead.ai Subdomain & `robots.txt` Posture (`AMB-02`):** Absence of standalone §2 / §6.1 entries for `api.smartlead.ai` and non-contractual `Content-Signal` directives on `www.smartlead.ai/robots.txt`.
- **Entity Naming Variance (`AMB-03`, `AMB-05`):** Legal entity naming consistency (`Zoho` 3 variants; `Zapier` punctuation) and `HubSpot` dual pre/post-`2025-07-14` contracting attribution.
- **Editorial-Note Asymmetry, OSS Licences & Customer.io Scope (`AMB-04`, `AMB-06`, `AMB-07`):** Unexplained presence/absence of editorial-synthesis notes in SR §2, OSS/Terms boundaries on `PostHog`/`n8n`/`Plausible`, and Customer.io standalone Website Terms/AUP check.
- **Post-Gate Batch-2 JSON Provenance Gap (`MEA-07`):** `74` audited claims in `docs/BATCH_2_EVIDENCE_AUDIT_MANIFEST.md` remain un-backfilled in Batch-2 JSON (post-gate WP2 technical work, not legal evidence).

### D. Work Not Started (Strict Stop Boundary Enforced)
- **Live Manual Human Browser Addendum for Stage 1 Unavailable Fields** (collecting the `4` missing legal URLs + exact live Effective Dates & verbatim clauses for `MEA-01`–`MEA-06` via standard human browser inspection).
- **Stage 2:** Explicit Product Owner authorizations (separate approvals required for Qualified Legal Counsel routing vs outbound vendor/rights-holder outreach).
- **Stage 3:** Qualified Legal Counsel review (`ULQ-01`–`ULQ-11`).
- **Stage 4:** Outbound vendor/rights-holder permission requests (`Customer.io` or any Stage 3 fallback).
- **Stage 5:** Dual governance closure recording & evidence-backed `SOURCE_REGISTER.md` `Dimension 6` updates.
- **Stage 6 & Phase 5B WP2:** Technical data remediation, Batch-2 JSON backfill, `Zoho CRM` INR updates, `manifest.mjs` hardening, and December freshness sweeps (`Blocked / Gated`).
- **Phase 5C:** Public catalogue clearances (`clearances: []`) and dataset generation.

---

## 3. Recommended Bounded Next Step

Before requesting Stage 2 Product Owner authorization to engage Qualified Legal Counsel or contact vendors, complete a human standard-browser Stage 1 addendum capturing only the unavailable live Effective/Last-Updated dates, full verbatim Terms clauses, and the `4` missing companion legal URLs (`MEA-01`–`MEA-06`), **or** submit the current Stage 1 packet + `ULQ-01`–`ULQ-11` for Product Owner review under Stage 2 to determine whether Stage 2 authorization should include pre-review manual capture.
