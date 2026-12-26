# Product Improvement Implementation Plan

**Date:** 2026-12-26
**Base:** `origin/main` @ `21a1d2290e3afa0ed9a3e7c23c0a3324d2401661` (PR #89 merged)
**Source assessment:** `docs/PRODUCT_IMPROVEMENT_ASSESSMENT.md`
**Source review:** `docs/PRODUCT_IMPROVEMENT_ASSESSMENT_REVIEW.md` (verdict: APPROVED WITH CONDITIONS; conditions remediated in PR #89)
**Status:** Planning only. No implementation authorised.

---

## 1. Executive summary

This plan converts the approved Product Improvement Assessment into a sequenced, evidence-based backlog. It preserves all governance invariants (deterministic Stack Builder, no invented facts/prices, ActiveCampaign gated, `clearances: []`, no synthetic demo products in live catalogue, no June.so publication, no expansion beyond 19 active products without approval, no tracking/PII, no noindex weakening, no production changes, buyer validation deferred). It does not authorise implementation; each batch requires Product Owner approval.

First batch recommended: **Batch 0 — governance integrity & reproducibility** (OP-1, OP-2, OP-3, OP-10). Rationale: lowest effort, highest confidence, protects the guarantee that served catalogue equals approved manifest output.

---

## 2. Assessment reconciliation

The assessment (`PRODUCT_IMPROVEMENT_ASSESSMENT.md`) was independently reviewed (verdict APPROVED WITH CONDITIONS) and remediated (PR #89) for five documentation-level findings (M1 deliverability phrasing, M2 workflow gap as OP-11, M3 buyer-validation risk as OP-12, L1 roadmap/decision stale language, L2 India INR/GST columns). All 12 opportunities (OP-1..OP-12) are carried forward unchanged in meaning.

No opportunity was dropped, merged, or re-scoped. Priorities retained from the assessment unless evidence below justifies adjustment (none adjusted).

---

## 3. Prioritization methodology

- Priority bands: P0 (must-do before beta), P1 (high value, low–medium effort), P2 (valuable, effort/dependency-gated), P3 (deferred/research).
- Effort: XS, S, M, L, XL (relative, not hours).
- Evidence standard: only permitted sources (HN Row 17, vendor docs/legal, structured catalogue, code). Desk research is not treated as representative buyer demand. Unknowns stay Unknown.
- No false precision: effort/priority are judgments, not formulas.

---

## 4. Opportunity-by-opportunity disposition

| OP | Title | Category | Disposition | Priority | Effort |
|---|---|---|---|---|---|
| OP-1 | Reconcile PROJECT_STATUS / ROADMAP / DECISIONS with baseline | Trust/governance | Actionable (docs) | P0 | S |
| OP-2 | Build reproducibility/drift guard | Trust/governance | Actionable (engineering) | P0 | S–M |
| OP-3 | Explicit demo/empty catalogue state in UI | UX/transparency | Actionable (UX) | P0 | S |
| OP-4 | `requires_verification` UX strengthening | Stack Builder UX | Actionable (UX) | P1 | S–M |
| OP-5 | VoC desk research for 17 profiled products | Data quality | Deferred (research) | P2 | L |
| OP-6 | India evidence reconciliation/closure | Data quality/governance | Deferred (research) | P2 | L |
| OP-7 | ActiveCampaign factual-storage gate decision | Governance decision | Blocked on PO/Steering Committee | P1 (decision) | S |
| OP-8 | CRM vs Marketing Hub scope separation | Content/engine correctness | Actionable (content/engine) | P1 | S |
| OP-9 | Downgrade/cancellation & deliverability research | Data quality | Deferred (research) | P3 | M |
| OP-10 | Contract/regression tests | Technical reliability | Actionable (tests) | P0 | S–M |
| OP-11 | Workflow blueprint acceptance-criteria gap | Workflow validation | Blocked on PO scope decision | P1 (decision) | M |
| OP-12 | Buyer-validation risk (unmet targets) | Buyer/commercial validation | Deferred (risk transparency) | P2 | — |

No opportunity dropped or re-scoped. OP-5/OP-6/OP-9 remain research-dependent and behind governance integrity. OP-7/OP-11 require PO decisions, not engineering alone.

---

## 5. Prioritized backlog (actionable only)

### P0
- **OP-1** Reconcile status docs with actual baseline (19 published, PR #82/#83/#88 merged, manifest v2.0.0 + 19 product_publications). Evidence: `PROJECT_STATUS.md:69,150,156,162,174`; git history. Affected: maintainers/PO. Change: documentation corrections. Acceptance: no contradictory baseline statements; OP-1 scope already extended (PR #89) to ROADMAP.md:73 and DECISIONS.md:188.
- **OP-2** Build reproducibility/drift guard: regenerate catalogue to temp dir from manifest+corpus, diff against committed JSONs, fail CI on mismatch; verify empty manifest → empty dataset and lean publication → expected counts. Evidence: `scripts/build_catalogue_dataset.mjs:13`; `build_catalogue.mjs:120,138,385,610`. Acceptance: CI check fails on drift; empty/lean cases pass.
- **OP-3** Explicit demo/empty state in UI (`/software`, `/compare`, `/stack-builder`); no silent mixing. Acceptance: demo badge / "no published products" state visible; tests assert.
- **OP-10** Extend contract/regression tests (build determinism/empty/lean; pricing no-FX/no-fabrication; hard-constraint fail-closed; scoring completeness threshold; API override rejection). Acceptance: tests pass and cover new cases.

### P1
- **OP-4** Strengthen `requires_verification` UX (surface why unverified). Acceptance: reasons displayed; no change to fail-closed logic; tests.
- **OP-8** Enforce CRM vs Marketing Hub scope separation in copy/data. Acceptance: no CRM pricing transferred to Marketing Hub; Unknown preserved.
- **OP-7** ActiveCampaign gate decision (PO/Steering Committee). Acceptance: documented decision; no publication until approved.
- **OP-11** Workflow blueprint acceptance gap (PO decision to deliver or narrow). Acceptance: explicit decision recorded; no new blueprints without validation.

### P2/P3
- **OP-5, OP-6, OP-9, OP-12** deferred (research/validation risk). OP-12 is risk transparency only; buyer validation remains deferred.

---

## 6. Implementation batches

### Batch 0 — Governance integrity & reproducibility (P0)
- **Scope:** OP-1, OP-2, OP-3, OP-10. **Excluded:** OP-4+, research, workflow, validation.
- **Files/subsystems:** `scripts/build_catalogue_dataset.mjs`, `src/lib/sanitizer/build_catalogue.mjs`, `src/lib/data/catalogue.ts`, `src/app/software/page.tsx`, `src/app/compare/page.tsx`, `src/app/stack-builder/page.tsx`, test suite.
- **Prerequisites:** PO approval; CI access.
- **Acceptance:** drift guard in CI; demo state explicit; tests pass.
- **Risks:** build nondeterminism; test flakiness.
- **Rollback:** revert commit; no data changes.

### Batch 1 — Engine/UX correctness & scope hygiene (P1)
- **Scope:** OP-4, OP-8. **Excluded:** OP-7 (decision), research.
- **Files:** `src/lib/stack-builder/*`, copy/data files.
- **Acceptance:** reasons surfaced; scope separation enforced; tests.

### Batch 2 — Gated decisions (P1, decision-only)
- **Scope:** OP-7, OP-11. No code until decision.
- **Acceptance:** documented PO decisions.

### Batch 3 — Research-dependent evidence (P2/P3)
- **Scope:** OP-5, OP-6, OP-9. Deferred until governance integrity proven and permitted sources available.

---

## 7. Dependencies and decision gates

- OP-2 depends on deterministic build (existing).
- OP-4 depends on OP-2/OP-3 for coherent state model.
- OP-7/OP-11 depend on PO/Steering Committee decisions.
- OP-5/OP-6/OP-9 depend on permitted sources and methodology (OP-5/OP-6).
- Buyer validation (OP-12) is risk transparency only; not a prerequisite for technical improvements.

---

## 8. Acceptance criteria and test strategy

- All changes covered by automated tests where applicable (unit/contract/regression).
- Manual UI verification for demo/empty states and `requires_verification` reasons.
- Governance invariants verified by existing tests + new drift guard.
- No invented facts/prices; Unknown preserved.

---

## 9. Risks and governance safeguards

Preserved invariants (non-negotiable):
- Deterministic, explainable Stack Builder; hard constraints before scoring.
- No LLM-generated vendor facts or LLM override.
- No invented pricing/integrations/security/support/tax/India/commercial claims.
- Verified/Vendor-claimed/Unverified/Unknown distinctions.
- ActiveCampaign Pending approval.
- `clearances: []` unless approved.
- No synthetic demo products in live catalogue; no June.so publication.
- No expansion beyond 19 active products without approval.
- No third-party tracking/cookies/PII.
- No weakening of noindex/HTTP noindex.
- No production config/deployment changes.
- Buyer validation remains deferred.
- No new workflow blueprints before validation of existing blueprint.
- No domain migration/brand strategy work.

---

## 10. Recommended first batch

**Batch 0** (OP-1, OP-2, OP-3, OP-10) first. Why: lowest effort, highest confidence, protects governance guarantee that served catalogue equals approved manifest output; unblocks trust before research spend.

---

## 11. Deferred work and explicit exclusions

Deferred: OP-5, OP-6, OP-9, OP-12 (research/validation risk). Excluded entirely: domain migration, brand strategy, new products beyond 19, production config/deployment, LLM override, synthetic demo in live catalogue, June.so publication, ActiveCampaign publication without approval, new workflow blueprints without validation, buyer interviews as mandatory milestone.

---

## 12. Release gate (minimum)

- All P0 items complete and tested.
- No governance invariant violated.
- CI green (lint, typecheck, test, build).
- Demo/empty state explicit.
- Drift guard passing.
- ActiveCampaign remains gated.
- Buyer validation not claimed complete.
- PO sign-off on OP-7/OP-11 scope decisions.
- No production deployment without separate approval.
---

*End of implementation plan. Planning only; no implementation authorised.*
