# GeekyGadgets Intelligence — Beta Release Candidate (RC) Scope Freeze

**Status:** Scope Freeze Approved (13 December 2026) — **NOT** Formal Release Approval  
**Decision Record:** `D-021` ([`docs/DECISIONS.md`](DECISIONS.md))  
**Repository Baseline (`main`):** `9c7121f7709ef1ee4ea775427d9748fd0d410cf0` (PR #73 merged)  
**Public Beta Target:** 28 December 2026 (`docs/ROADMAP.md`)

> **Important Distinction:** Product Owner approval on 13 December 2026 authorizes documentation and freeze of the Beta Release Candidate scope below. It does **not** authorize formal Beta RC release, production-domain launch on `geekygadgets.in`, DNS changes, WordPress retirement, production Vercel configuration changes, or removal of `noindex`.

---

## 1. Included Beta RC Scope

The Beta Release Candidate is strictly bounded to the following implemented prototype capabilities and operational surface:

1. **Application Shell and Navigation:**
   - Public routes (`/`, `/about`), global header navigation, mobile drawer navigation, global footer navigation, skip-to-main-content link, and responsive desktop/mobile layouts.
2. **Software Discovery (`/software`, `/software/[slug]`):**
   - Intentional empty public catalogue state (`src/config/catalogue_governance.json` retains `clearances: []`; all five `src/data/catalogue/*.json` datasets remain `[]`).
   - Clearly labelled synthetic demonstration fixtures (six demo products) for prototype evaluation.
   - Real, unpublished, or unknown slugs (e.g., `/software/hubspot`) return HTTP `404`.
3. **Comparison Experience (`/compare`):**
   - Side-by-side comparison of 2–4 products powered strictly by synthetic demonstration fixtures, with URL query-state persistence.
4. **Deterministic Stack Builder Demonstration (`/stack-builder`):**
   - Deterministic, rule-based GTM stack recommendations using synthetic demonstration fixtures and explicit zero-clearance behaviour when public catalogue clearances are empty.
5. **Workflow Intelligence — First Synthetic Blueprint (`/workflows`, `/workflows/lead-capture-to-crm-to-sales-followup`):**
   - Workflow index and one end-to-end synthetic B2B SaaS blueprint (*Lead capture to CRM to sales follow-up*) covering trigger, stages, data contracts, failure/recovery paths, testing checklist, and zero-PII security boundaries.
   - Unknown workflow slugs return HTTP `404`.
6. **Research Interface (`/research`):**
   - Public research summary view preserving strict isolation from internal `data/research/**` files and unpublished vendor research records.
7. **Public Contact Channel (`WP-C3`):**
   - Footer `mailto:logicalnerds@aol.com` contact link in `src/components/layout/site-footer.tsx` (added in PR #73) for factual corrections, rights concerns, and removal requests.
8. **Hosting Surface:**
   - Existing Vercel-hosted beta deployment URL with `noindex` active and existing Vercel Deployment Protection / hosting configuration unchanged. (Vercel-hosted beta availability is distinct from custom-domain production launch.)

---

## 2. Explicitly Excluded Scope

The following items are **excluded** from the Beta RC and must not be introduced without separate explicit Product Owner approval and, where applicable, legal/rights clearance:

1. **Real Vendor Catalogue Publication:** No population of `src/data/catalogue/*.json` and no vendor/product publication without explicit clearance recorded in `src/config/catalogue_governance.json`.
2. **Remaining Four Workflow Blueprints:** Only the first synthetic workflow blueprint is included; the remaining four roadmap workflows remain excluded from Beta RC.
3. **External Vendor Outreach and Counsel Engagement:** Stage 2 external routing, Stage 3 external counsel engagement, and Stage 4 vendor/rights-holder outreach remain unauthorized and deferred (`D-018`–`D-020`).
4. **User Accounts, Payments, and Third-Party Tracking:** No authentication, user accounts, payment processing, analytics trackers, or non-essential cookies.
5. **Newsletter, Affiliate, and Commercial Experiments:** No newsletter capture forms, affiliate links, sponsored placements, or monetization experiments.
6. **Custom Domain, DNS, and WordPress Retirement:** No changes to `geekygadgets.in`, DNS records, `noindex` directives, or the legacy WordPress installation.

---

## 3. Beta RC Acceptance Criteria

Before formal Beta RC release approval is requested ahead of 28 December 2026, the baseline must satisfy:

1. **Code & Build Quality Gates:** `git diff --check`, ESLint (`npm run lint`), strict TypeScript typecheck (`npm run typecheck`), full Vitest suite (`npm test`), research/governance validators, and production Next.js build pass cleanly.
2. **Browser & Responsive QA:** Verified desktop (`1440×900`) and mobile (`390×844`, `375×812`) behaviour across `/`, `/research`, `/software`, `/software/[slug]`, `/compare`, `/stack-builder`, `/workflows`, and `/workflows/lead-capture-to-crm-to-sales-followup`, including actual HTTP `404` on `/software/hubspot` and `/workflows/unknown-workflow-slug`, zero console/hydration errors, zero horizontal overflow, and unmistakable synthetic-data disclosures.
3. **Accessibility Sign-Off (Tested Prototype Scope):**
   - Automated `@axe-core/playwright`, colour contrast, and keyboard navigation checks (`0` violations, `0` `incomplete` findings across tested routes/states, merged in PR #71).
   - Manual screen-reader acceptance via Windows Narrator + Google Chrome recorded in [`docs/SCREEN_READER_ACCEPTANCE.md`](SCREEN_READER_ACCEPTANCE.md) (`PASS` via Product Owner confirmation on 12 December 2026).
4. **Public Contact Channel Operational:** Footer `mailto:logicalnerds@aol.com` link present and verified (`PR #73`).
5. **Rollback Runbook Documented & Release Readiness Checked:** [`docs/PRODUCTION_ROLLBACK_RUNBOOK.md`](PRODUCTION_ROLLBACK_RUNBOOK.md) maintained; any unresolved rollback permissions or verification gaps explicitly flagged prior to release sign-off.
6. **Governance & Zero-PII Verification:** All governance invariants in Section 4 confirmed intact.

---

## 4. Mandatory Governance Invariants

All of the following constraints remain strictly enforced throughout Beta RC preparation and operation:

- `src/config/catalogue_governance.json` retains `"clearances": []`.
- All five public catalogue datasets remain empty arrays (`[]`):
  - `src/data/catalogue/products.json`
  - `src/data/catalogue/vendors.json`
  - `src/data/catalogue/pricing_plans.json`
  - `src/data/catalogue/integrations.json`
  - `src/data/catalogue/india_suitability.json`
- `data/research/**` must never be imported into client bundles or exposed through public prototype fixtures.
- No fabricated pricing, integrations, SLAs, or commercial vendor claims.
- Zero PII collection and zero third-party tracking/cookies.
- Stage 2 external routing, Stage 3 external counsel engagement, and Stage 4 vendor/rights-holder outreach remain **unauthorized and deferred**.
- `Customer.io` commercial republication clearance (`ULQ-03` and related open factual questions) remains **`PENDING`**; `Prospecting & Enrichment` remains `KEEP UNDER CONSIDERATION` / `PENDING`.
- `noindex` remains active across the application.
- No modifications to `geekygadgets.in`, DNS, legacy WordPress, or production Vercel deployment/protection settings.

---

## 5. Separate Release-Approval Gate

- **Scope Freeze (`D-021`, 13 December 2026) ≠ Release Approval:** Freezing the Beta RC scope establishes what belongs inside the candidate; it does **not** grant permission to declare the Public Beta released or to switch production traffic.
- **Formal Beta RC Release Gate:** Requires an explicit Product Owner release-approval decision after confirming RC validation, resolving or accepting any documented operational dependencies (including Vercel rollback-candidate verification permissions documented in [`docs/PRODUCTION_ROLLBACK_RUNBOOK.md`](PRODUCTION_ROLLBACK_RUNBOOK.md)), and confirming the 28 December 2026 release window.
- **Custom-Domain Launch Gate:** Any transition from the Vercel-hosted beta URL to `geekygadgets.in`, DNS updates, removal of `noindex`, or legacy WordPress retirement requires a separate, explicit Product Owner authorization and launch checklist.
