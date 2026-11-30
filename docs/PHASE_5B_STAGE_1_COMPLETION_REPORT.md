# Phase 5B WP2A Stage 0 & Stage 1 Completion Report

- **Report Date:** `2026-11-30`
- **Primary Evidence Packet:** [`docs/PHASE_5B_STAGE_1_EVIDENCE_PACKET.md`](./PHASE_5B_STAGE_1_EVIDENCE_PACKET.md)
- **Workstream Plan Executed:** [`docs/PHASE_5B_INDIVIDUAL_RIGHTS_DECISION_WORKSTREAM.md`](./PHASE_5B_INDIVIDUAL_RIGHTS_DECISION_WORKSTREAM.md) (Stages 0 and 1 only)
- **Verified `origin/main` Baseline (Addendum Branch):** `cebaa7818e984b620f995de2c9ed9919f9737b5c` (`Merge pull request #46 from subhasish-adhikary/docs/post-pr45-status-reconciliation`, CI Run `46478478198` `success`; building on PR #45 `99c32c022f79f644a96cde602ad3ec3e6d890a4c` and Stage 0 baseline `9c560ac995b30b3bae69495ca60a8311f6e95555`)

---

## 1. Stage 0 & Stage 1 Execution Status (`2026-11-30`)

Executed **Stage 0 (Governance Freeze Verification)** and **Repository-Based Stage 1 Evidence Packet Assembly** across the **eight shortlisted products** and **16 registered hostnames**, strictly respecting all prohibition and stop boundaries. **Live manual browser verification within Stage 1 has not been completed.**

| Workstream Step | Status (`2026-11-30`) | Scope & Basis |
| --- | --- | --- |
| **Stage 0 freeze** | **Completed against recorded repository baseline** | Programmatically verified against `origin/main` (`9c560ac995b30b3bae69495ca60a8311f6e95555`): `8/8` product decisions `PENDING`, Prospecting & Enrichment `PENDING` (`KEEP UNDER CONSIDERATION`), `clearances: []`, `0` catalogue records, `WP2` `Blocked / Gated`. |
| **Repository-based Stage 1 evidence packet assembly** | **Completed** | Consolidated prior manual repository records (`2026-11-11`–`2026-11-22`), coverage matrix, `MEA-01`–`MEA-07`, `AMB-01`–`AMB-07`, provenance ledger, and neutral `ULQ-01`–`ULQ-11` into [`docs/PHASE_5B_STAGE_1_EVIDENCE_PACKET.md`](./PHASE_5B_STAGE_1_EVIDENCE_PACKET.md). |
| **Live manual browser evidence addendum** | **Not completed / Incomplete** | Executed preflight gate on `docs/phase-5b-stage1-browser-addendum` (`2026-11-30`, `https://www.zoho.com/terms.html` via `browser` subagent): **`0` `CAPTURED`**, **`0` `PARTIAL`**, **`MEA-01`–`MEA-06` all `UNAVAILABLE`**. Chrome DevTools MCP failed (`DevToolsActivePort` `ENOENT`, lacking `new_page`/`navigate_page`/`take_snapshot`/`take_screenshot`/`evaluate_script`), and `Dim 3/4` bars automated HTTP retrieval. Detailed MEA coverage table added in Packet Section 3.1. |
| **Stages 2–6** | **Not started / Blocked** | No Product Owner Stage 2 external routing authorization; zero legal counsel review, zero vendor outreach, zero `SOURCE_REGISTER.md` Dim 6 updates, and `Phase 5B WP2` remains `Blocked / Gated`. |

Boundary guarantees preserved across all steps:
- Zero legal conclusions, enforceability judgments, or IP/jurisdictional determinations were made.
- Zero external counsel engagements or vendor/rights-holder outreach occurred.
- Zero governance clearances or catalogue records were added (`clearances: []`; all `5` public catalogue datasets remain empty).
- Zero edits were made to `docs/SOURCE_REGISTER.md`, `docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md`, `docs/PHASE_5B_BETA_PRODUCT_SHORTLIST.md`, `docs/ROADMAP.md`, `data/research/`, `src/`, or `scripts/`.

---

## 2. Explicit Classification of Evidence & Work Status (`2026-11-30`)

### A. Existing Repository Records Consolidated (Previously Captured `2026-11-11`–`2026-11-22`; Not Recaptured `2026-11-30`)
- **Product, Vendor, & Hostname Inventory (`8` / `16`):** Complete mapping of all `8` products (`Zoho CRM`, `HubSpot CRM`, `Smartlead.ai`, `Customer.io`, `n8n`, `Zapier`, `PostHog`, `Plausible Analytics`), entity IDs (`prod_*`, `ven_*`), and all `16` registered `SOURCE_REGISTER.md` Section 6 rows (`1, 4, 5, 6, 8, 9, 38, 40, 42, 66, 67, 68, 69, 70, 75, 78`), including §1.4 subdomain mapping (`api.smartlead.ai` → `www.smartlead.ai`) and §6.1 API Governance (`Supports Public Research = No` on all listed shortlist APIs).
- **Canonical Document URLs & Provenance (`src_*` / `evd_*`):** Consolidated all recorded Terms, Legal Entity, API Documentation, KB, pricing, and `robots.txt` URLs across Batches 2, 3, and 5 (`accessed_on` `2026-11-11`–`2026-11-22`) plus `RESEARCH_PUBLICATION_RIGHTS_PILOT.md` v1.2.0 (`posthog.com` MIT / `ee/` / `/contents/` distinction).
- **Previously Recorded Quotes vs Repository Summaries:** Preserved previously captured primary-source quotes/directives (`HubSpot` Preamble verbatim excerpt `evd_batch3_hubspot_vendor_corp`, `Zapier` Preamble verbatim excerpt `evd_batch5_zapier_vendor_corp`, `Smartlead` §2.3 automated-tools quote + `robots.txt` `Content-Signal`, `PostHog` `Allow: /`, `Zoho` `/unsubscribe*` disallow) separately from repository-derived summaries (`Zoho` §4 & §26 paraphrase, `HubSpot` §4.2 & `jst-india` `2025-07-14` summary, `Customer.io` SR §2.4 site-assets summary, `n8n` Berlin entity paraphrase, `Plausible` Estonian registration paraphrase).
- **Technical Schema Allowlist Baseline (`FIELD_MAPPING`):** Extracted exact `FIELD_MAPPING` keys (`46` definitions across `product`, `vendor`, `pricing_plan`, `integration`, `india_suitability`) from `src/lib/governance/manifest.mjs` (**technical schema allowlist only**; confers zero contractual, copyright, database-right, or trademark permissions; `0` fields cleared for publication).

### B. Evidence Unavailable (`[UNAVAILABLE]` — Zero Fabrication Applied)
- **Live Manual Browser Addendum (`2026-11-30` — Not Completed / Incomplete; `0` Captured, `0` Partial):** Attempted live Chrome DevTools inspection via the `browser` subagent (`https://www.zoho.com/terms.html` connectivity gate) could not connect (`DevToolsActivePort` missing / `ENOENT` at `C:\Users\subh9\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`), and the exposed `chrome_devtools` MCP toolset lacked `new_page`/`navigate_page`/`take_snapshot`/`take_screenshot`/`evaluate_script`, while automated CLI/script fetching (`curl`, `wget`, `Invoke-WebRequest`, Python/Node HTTP clients) is strictly prohibited under `SOURCE_REGISTER.md` `Dim 3 = Restricted` and `Dim 4 = Prohibited` / `Permission required`.
- **Missing Version / Effective Dates & Full Verbatim Clauses (`MEA-01` = `UNAVAILABLE`, `MEA-02` = `UNAVAILABLE`):** Exact live effective/last-updated dates, document version strings, HTML page titles where omitted in repo JSON, and full verbatim anti-scraping/IP clauses across the `16` hostnames remain **`[UNAVAILABLE]`** pending standard human browser capture.
- **Unrecorded Companion Legal URLs (`MEA-03`–`MEA-06` = `UNAVAILABLE`):** Standalone URLs for **Zoho API Terms of Use**, **HubSpot Website Terms of Use**, **n8n Sustainable Use License**, and **Plausible AGPL OSS Repository** are not recorded in existing repository sources and could not be retrieved due to the browser blocker.

### C. Evidence Requiring Clarification (`AMB-01`–`AMB-07` & `MEA-07` — All `UNRESOLVED`)
- **Zapier Hostname/API Conflict (`AMB-01` = `UNRESOLVED`):** `SOURCE_REGISTER.md` §2.52 (`Not applicable`) vs Row 67 (`Permission required`) on `platform.zapier.com`; unlinked `src_batch5_zapier_docs` vs `src_batch5_zapier_platform` citation in `evd_batch5_zapier_prod_api`.
- **Smartlead.ai Subdomain & `robots.txt` Posture (`AMB-02` = `UNRESOLVED`):** Absence of standalone §2 / §6.1 entries for `api.smartlead.ai` and non-contractual `Content-Signal` directives on `www.smartlead.ai/robots.txt`.
- **Entity Naming Variance (`AMB-03` = `UNRESOLVED`, `AMB-05` = `UNRESOLVED`):** Legal entity naming consistency (`Zoho` 3 variants; `Zapier` punctuation) and `HubSpot` dual pre/post-`2025-07-14` contracting attribution.
- **Editorial-Note Asymmetry, OSS Licences & Customer.io Scope (`AMB-04`, `AMB-06`, `AMB-07` = `UNRESOLVED`):** Unexplained presence/absence of editorial-synthesis notes in SR §2, OSS/Terms boundaries on `PostHog`/`n8n`/`Plausible`, and Customer.io standalone Website Terms/AUP check.
- **Post-Gate Batch-2 JSON Provenance Gap (`MEA-07` = `UNRESOLVED`):** `74` audited claims in `docs/BATCH_2_EVIDENCE_AUDIT_MANIFEST.md` remain un-backfilled in Batch-2 JSON (post-gate WP2 technical work, not legal evidence).

### D. Remaining Stage 1 Addendum & Stages 2–6 Not Started (Strict Stop Boundary Enforced)
- **Live Manual Browser Evidence Addendum (`Not completed`):** Collecting the `4` missing legal URLs + exact live Effective Dates & verbatim clauses for `MEA-01`–`MEA-06` via standard human browser inspection remains outstanding within Stage 1.
- **Stage 2 (`Not started`):** Explicit Product Owner authorizations (separate authorizations required for Qualified Legal Counsel routing vs outbound vendor/rights-holder outreach).
- **Stage 3 (`Not started / Blocked`):** Qualified Legal Counsel review (`ULQ-01`–`ULQ-11`).
- **Stage 4 (`Not started / Blocked`):** Outbound vendor/rights-holder permission requests (`Customer.io` or any Stage 3 fallback).
- **Stage 5 (`Not started / Blocked`):** Dual governance closure recording & evidence-backed `SOURCE_REGISTER.md` `Dimension 6` updates.
- **Stage 6 & Phase 5B WP2 (`Not started / Blocked`):** Technical data remediation, Batch-2 JSON backfill, `Zoho CRM` INR updates, `manifest.mjs` hardening, and December freshness sweeps (`Blocked / Gated`).
- **Phase 5C (`Not started / Blocked`):** Public catalogue clearances (`clearances: []`) and dataset generation.

---

## 3. Recommended Bounded Next Step

1. **Complete the outstanding Stage 1 Live Manual Browser Evidence Addendum** using a standard human browser to capture only the unavailable live Effective/Last-Updated dates, full verbatim anti-scraping/IP clauses, and the `4` missing companion legal URLs (`MEA-01`–`MEA-06`), bringing Stage 1 primary-source capture to full completion before legal routing; **or**
2. Submit the current repository-based Stage 1 packet + `ULQ-01`–`ULQ-11` for Product Owner decision under **Stage 2** on whether to complete the manual browser addendum prior to issuing separate explicit Stage 2 written authorization for Qualified Legal Counsel (`Category 1`) or vendor (`Category 2`) outreach. Zero external outreach is authorized unless and until Stage 2 Product Owner authorization is explicitly recorded.
