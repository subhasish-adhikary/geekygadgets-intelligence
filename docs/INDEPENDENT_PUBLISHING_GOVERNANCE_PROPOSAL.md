# Implementation Proposal: Aligning Field-Level Publication Governance with Option B (Independent Factual Publishing)

- **Document:** `docs/INDEPENDENT_PUBLISHING_GOVERNANCE_PROPOSAL.md`
- **Status:** Proposal Only (Not Enacted in Runtime Code — Requires Separate Code PR Review & Approval)
- **Governing Policy Decision:** [`docs/DECISIONS.md`](./DECISIONS.md) (`D-023` — Independent Factual Publishing Policy, Option B, approved `16 December 2026`)
- **Affected Governance Modules (Current Code Baseline at `73a28de`):**
  - `src/lib/governance/source_register.mjs` (`resolveSourcePermission`)
  - `src/lib/governance/manifest.mjs` (`CatalogueGovernanceManifestSchema`, `GovernanceClearanceSchema`, `FIELD_MAPPING`, `validateGovernanceManifest`)
  - `src/lib/normalization/research_normalizer.mjs` (`loadAllResearchData`)
  - `src/lib/sanitizer/build_catalogue.mjs` / `scripts/build_catalogue_dataset.mjs`
  - `src/config/catalogue_governance.json` (`clearances: []`)
  - `src/lib/__tests__/gate1-allowlist.test.ts` through `src/lib/__tests__/gate8-import-boundary.test.ts`

> [!IMPORTANT]
> **No Gate Bypass & No Current Catalogue Population:** This proposal outlines the technical updates needed in a **future, separate implementation PR** to align the automated Phase 3B pipeline with Option B (`D-023`). Nothing in this document modifies runtime code, alters `docs/SOURCE_REGISTER.md` Dimension 6 classifications, populates `src/config/catalogue_governance.json` (`clearances: []`), or publishes any real vendor record into `src/data/catalogue/*.json`. Existing validation gates remain strictly enforced until updated and re-verified through code review and test gates.

---

## 1. Current State & Why Alignment Is Needed

Under the current Phase 3B implementation (`src/lib/governance/manifest.mjs` + `src/lib/governance/source_register.mjs`):

1. **`resolveSourcePermission()` hard-requires Dimension 6 `'Allowed'`:** Every `fact_evidence` row backing a non-synthetic field clearance in `catalogue_governance.json` must resolve to a Source Register Section 6 hostname whose `dimension6` (`Commercial Republication`) equals `'Allowed'` (`0 / 78` Section 6 rows today).
2. **Conflation of independent factual reporting with content republication:** Because `manifest.mjs` applies `permission.allowed` uniformly to all non-synthetic fields, independently authored factual summaries, pricing figures, and verified URLs are currently blocked by the same check intended to stop unauthorized copying of vendor marketing prose, logos, screenshots, or restricted databases.
3. **Provenance & freshness gaps in normalizer output:** As documented in [`docs/PHASE_1_PRODUCT_DATA_READINESS.md`](./PHASE_1_PRODUCT_DATA_READINESS.md) §2.3, `research_normalizer.mjs` strips `reviewer_status`, `evidence_type`, and `verified_at` when building in-memory normalized objects, and `validateGovernanceManifest()` does not yet enforce freshness windows, exclude `Unable to verify` / `Partially supported` from unqualified factual claims, or verify public display of source attribution links and uncertainty labels (`Vendor-claimed`, `Unknown`).

---

## 2. Proposed Alignment Architecture (For Separate Implementation PR)

### 2.1 Explicit Authorization Basis in `GovernanceClearanceSchema`
Extend `GovernanceClearanceSchema` (`src/lib/governance/manifest.mjs`) with an explicit `authorization_basis` (or `publication_basis`) enum rather than weakening `resolveSourcePermission()`:

- `'independent_factual_reporting'`: Permitted only for independently written factual summaries, structured factual attributes (pricing numbers, billing intervals, documented API availability, integration classifications, India entity/GST/INR status), and public source links/attribution.
- `'affirmative_republication_consent'`: Required whenever publishing protected, verbatim, or proprietary vendor material (verbatim excerpts beyond factual facts, logos, screenshots, images, promotional assets, or sources subject to explicit republication consent). **Strict Dimension 6 `'Allowed'` continues to apply unconditionally here.**

### 2.2 Preserve Hard Source & Restricted-Material Blocks
Even under `'independent_factual_reporting'`, `validateGovernanceManifest()` and `resolveSourcePermission()` **must continue to fail closed** whenever:
- The cited hostname is unregistered in `docs/SOURCE_REGISTER.md` or fails hostname-to-URL exact match.
- Any Section 6 dimension is marked `Prohibited`, `Permission required` for factual storage/copying, or the candidate/vendor is under an Administrative Hold or Legal Gate (`Brevo`, Batch 4 holds, held Batch 3 CRMs/prospectors, `WP-C1` restricted `Customer.io` proprietary materials).
- An evidence record has `evidence_type === 'Verbatim'` and exceeds purely factual parameters without explicit `'affirmative_republication_consent'` + `Dimension 6 = Allowed`.

### 2.3 Mandatory Option B Provenance, Freshness & Transparency Gates
Propagate and enforce the following in `research_normalizer.mjs`, `validateGovernanceManifest()`, `build_catalogue.mjs`, and `src/types/catalogue.ts`:
1. **Original Wording Verification:** Enforce `evidence_type === 'Source-grounded paraphrase'` (or structured non-marketing factual attribute) for descriptive prose; forbid `RESTRICTED_INTERNAL_KEYS` (`evidence_excerpt`, internal notes, `candidate_id`) from leaking into public JSON or client chunks (preserving Gate 1 & Gate 5).
2. **Source Attribution & Verification Dates:** Serialize public-safe source attribution URLs (`exact_source_url`, non-internal) and `verified_at` timestamps onto public product/pricing/integration/India records so UI templates can cite identifiable primary sources and verification dates on every factual record.
3. **Uncertainty & Status Labels:** Enforce that `Vendor-claimed` integrations, `Unverified` integrations, `Unable to verify` claims, and `Unknown` fields retain explicit status badges/labels in both data contracts and UI components (`never` collapse `Unknown` to `false` or confirmed).
4. **Verification Quality & Freshness:** Reject `Unsupported` claims and require fresh verification dates (e.g., within `21` days of clearance/refresh) or an explicit staleness banner before authorizing clearance in `catalogue_governance.json`.
5. **Takedown & Escalation Hook:** Support immediate field- or product-level withholding in `catalogue_governance.json` (`publication_decision: 'restricted'` or removal) without redeploying application logic, enabling fast response to substantiated complaints received through `/corrections` or `mailto:logicalnerds@aol.com`.

### 2.4 Data & Identity Alignment for Wave 1 (First 5 Priority Products)
Before populating any entry in `src/config/catalogue_governance.json`:
1. Implement the `manifest.mjs` / `research_normalizer.mjs` / `build_catalogue.mjs` updates in a reviewed code PR with expanded `gate1`–`gate8` tests (specifically updating Gate 4 tests so they distinguish restricted/verbatim commercial republication rejection from valid independent factual reporting clearances — **never silently deleting or weakening Gate 4**).
2. Select and reconcile the **first five priority product profiles** (building on [`docs/PHASE_1_PRODUCT_DATA_READINESS.md`](./PHASE_1_PRODUCT_DATA_READINESS.md) §6 ranking — e.g., `Plausible Analytics`, `n8n`, `Zapier`, `PostHog`, `HubSpot CRM` — with current `2026-12-15` refreshes for P2 products and targeted refreshes/provenance/identity `fact_evidence` alignment for Wave 1).
3. Validate the end-to-end build (`validateGovernanceManifest()`, `build_catalogue_dataset.mjs`, `scan_production_artifacts.mjs`, `noindex` / prototype separation / UI attribution rendering) on the 5-product Wave 1 pilot before considering the remaining 15 profiled products.

---

## 3. Explicit Non-Effects of This Proposal
- Does **not** modify any `.mjs`, `.ts`, `.tsx`, or `.json` file today.
- Keeps `src/config/catalogue_governance.json` at `clearances: []` and all five `src/data/catalogue/*.json` files empty (`[]`).
- Keeps `docs/SOURCE_REGISTER.md` Section 6 untouched (`78` rows, `Dim 6: Restricted`).
- Preserves `noindex, nofollow, nocache` and defers custom-domain (`geekygadgets.in`), DNS, and WordPress changes.
