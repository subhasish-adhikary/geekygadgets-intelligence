# WP-3: Phase 1 Restricted Beta Release Preparation & Live Vercel QA

- **Document:** `docs/WP3_BETA_RELEASE_READINESS.md`
- **Verification Date:** 13 December 2026 (`2026-12-13T17:40:39Z`)
- **Authorization Context:** Restricted Beta RC scope freeze (`D-021`, [`docs/BETA_RC_SCOPE.md`](BETA_RC_SCOPE.md)) & formal restricted Beta RC release approval (`D-022`, [`docs/DECISIONS.md`](DECISIONS.md)) for the **existing Vercel-hosted URL only**
- **No Rollback Executed / No Config Altered:** Verified existing live production deployment without modifying `noindex, nofollow`, Vercel Deployment Protection, DNS, `geekygadgets.in`, legacy WordPress, `catalogue_governance.json`, or `src/data/catalogue/*.json`.

---

## 1. Deployment & Commit Identifiers

| Identifier | Verified Value | Status / Notes |
|---|---|---|
| **Repository** | `subhasish-adhikary/geekygadgets-intelligence` | Default branch `main`; `0` open PRs at preflight |
| **Verified `main` HEAD SHA** | `df8ad4dd5ab4b870ad3d6df18248b96cd51988d0` (`df8ad4d`) | Merge PR #77 (`feat/wp2-phase1-website-redesign`, merged `2026-12-13T17:28:24Z`) |
| **Post-Merge GitHub `CI` Run** | `49140635442` (`completed` / `success`) | `Lint, Typecheck, Test, and Build` (incl. Turbopack + `scan_production_artifacts.mjs`) |
| **Vercel Project / Team** | `geekygadgets-intelligence` (`prj_EZoOxMh9VD4KIALX3pei7eQOgfWV`) / `team_AwPLdXgtFge1bRbQ6LmcaxGR` | `ssoProtection: enabled` (`all_except_custom_domains`); `passwordProtection: disabled`; `trustedIps: disabled` |
| **Current Production Deployment ID** | `dpl_GvTWPEFURAYYcPVrViTbzeuwi9Fs` | State `READY`, Target `production`, Region `iad1`, `source: git`, `aliasError: null`, `isRollbackCandidate: false` |
| **Deployment-Specific URL** | `https://geekygadgets-intelligence-1bl7gz20k-logicalnerds-9435s-projects.vercel.app` | Backed by `df8ad4dd5ab4b870ad3d6df18248b96cd51988d0` |
| **Verified Production Aliases (`alias`)** | `https://geekygadgets-intelligence.vercel.app`, `https://geekygadgets-intelligence-logicalnerds-9435s-projects.vercel.app`, `https://geekygadgets-intelligence-git-main-logicalnerds-9435s-projects.vercel.app` | Live QA executed directly against `https://geekygadgets-intelligence.vercel.app` via temporary official `_vercel_share` session |
| **Previous Production Reference** | `dpl_GF4xjE7LsDCH57FJobczq4ymiojz` (`3c6825181901d7472fa58db625e097f0bbfbe4b2`, PR #76) | State `READY`, `isRollbackCandidate: false` (retains PR #73 footer contact link and WP-1 docs) |
| **Authorized Release Scope Baseline** | `D-021` & `D-022` ([`docs/BETA_RC_SCOPE.md`](BETA_RC_SCOPE.md)) | Original `D-022` approval anchored `dpl_PL6ffYbx3ShcUNj5rRvYW5BG6stR` (`8d9f8c1`); superseded in deployment sequence by merged PR #75 (`09b10c2`), PR #76 (`3c68251`), and PR #77 (`df8ad4d`) |

---

## 2. Explicit Confirmation of `noindex, nofollow` & Catalogue Governance State

1. **`noindex, nofollow` Enforcement:**
   - Verified in source ([`src/app/layout.tsx`](../src/app/layout.tsx)) and observed in live HTML across every HTTP `200` route on `https://geekygadgets-intelligence.vercel.app`: `<meta name="robots" content="noindex, nofollow, nocache">` plus HTTP `404` responses carrying `<meta name="robots" content="noindex">`.
   - [`src/app/robots.ts`](../src/app/robots.ts) serves `User-Agent: * / Allow: /` so crawlers can read the meta `noindex, nofollow` directives cleanly while Vercel SSO Deployment Protection gates unauthenticated external access on `.vercel.app`.
2. **Publication Governance & Zero-Clearance Baseline:**
   - [`src/config/catalogue_governance.json`](../src/config/catalogue_governance.json) contains `{"version":"1.0.0","clearances":[]}` (**`0` product clearances**).
   - Executing `node scripts/build_catalogue_dataset.mjs` against `df8ad4d` confirms **`0` products, `0` vendors, `0` pricing plans, `0` integrations, and `0` India suitability records** enter `src/data/catalogue/*.json`.
   - All five arrays in [`src/data/catalogue/`](../src/data/catalogue) (`products.json`, `vendors.json`, `pricing_plans.json`, `integrations.json`, `india_suitability.json`) remain empty `[]`.
   - `data/research/**` remains isolated and unreachable from client bundles and public prototype fixtures (Gate 6 + Gate 8 passing).
3. **Explicitly Unchanged Operational Boundaries:**
   - Custom domain (`geekygadgets.in`), DNS records, and legacy WordPress: **Untouched & Deferred**.
   - Accounts, logins, payment flows, newsletters, affiliates, and third-party analytics/tracking cookies: **Absent / None**.
   - Vercel Deployment Protection (`ssoProtection: enabled`), environment variables, and production settings: **Unmodified**.
   - Stage 2 external routing, Stage 3 external counsel, and Stage 4 vendor outreach: **Unauthorized / Deferred (`D-018`–`D-020`)**.

---

## 3. Data Rendering & Governance Pipeline Report

### 3.1 Real Publication Pipeline Behavior (`build_catalogue_dataset.mjs` + `src/lib/data/catalogue.ts`)
- Because `clearances` is `[]` (and WP-1 confirmed `0 / 20` researched products clear Source Register Dimension 6 or provenance/freshness gates), the production catalogue datasets remain empty `[]`.
- Live runtime verification of the zero-clearance path on `/stack-builder` (`Switch to Zero-Clearance Baseline`) confirmed:
  - Explicit banner disclosure: *"Published catalogue currently holds 0 approved products (Layer 4 zero-clearance baseline)"*.
  - Submitting `Run Stack Audit` in `catalog_mode: "published"` executes cleanly without synthesizing or leaking any unapproved vendor records (`Zero cleared catalogue candidates` rendered honestly).
- Attempting to navigate to real vendor or unpublished slugs (`/software/hubspot`, `/software/freshsales`) returns actual **HTTP `404`** (`dynamicParams = false` + `notFound()`).

### 3.2 Synthetic Prototype Demonstration Fixtures (`src/lib/prototype/demo-catalogue.ts`)
All 6 isolated synthetic demo profiles rendered live on `https://geekygadgets-intelligence.vercel.app/software/<slug>` with explicit `"Synthetic Demonstration Profile"` + `"SYNTHETIC FIXTURES · 0 LIVE VENDORS"` disclosures:

| Slug | Product Title (`<h1>`) | Live HTTP | Pricing Tiers Rendered | Integration Docs (`rel="noopener noreferrer"`) | Missing Fields Disclosed | Contact Mailto Actions |
|---|---|---:|---|---|---:|---:|
| `demo-pulse-crm` | `PulseCRM Cloud` | `200` | `Starter Free`, `Growth`, `Scale` | `3` doc links (`demo.geekygadgets.example`) | `0` | `7` (`logicalnerds@aol.com`) |
| `demo-signal-enrich` | `SignalGraph Enrich` | `200` | `Pro Data`, `Enterprise Data` | `2` doc links (`demo.geekygadgets.example`) | `2` | `7` (`logicalnerds@aol.com`) |
| `demo-outreach-flow` | `OutreachFlow Sequences` | `200` | `SDR Standard`, `Enterprise` | `2` doc links (`demo.geekygadgets.example`) | `3` | `7` (`logicalnerds@aol.com`) |
| `demo-campaign-grid` | `CampaignGrid Automation` | `200` | `Enterprise Suite` | `0` (honest empty state displayed) | `3` | `7` (`logicalnerds@aol.com`) |
| `demo-route-bridge` | `RouteBridge Workflows` | `200` | `Sandbox Free`, `Ops Team` | `2` doc links (`demo.geekygadgets.example`) | `0` | `7` (`logicalnerds@aol.com`) |
| `demo-funnel-lens` | `FunnelLens Attribution` | `200` | `Core Free`, `Revenue Analytics` | `2` doc links (`demo.geekygadgets.example`) | `2` | `7` (`logicalnerds@aol.com`) |

- **Pricing Displays & Currency Integrity:** Verified on `/software` directory, `/software/[slug]`, and `/compare` — pricing retains exact native currencies/units (`$29 / seat / month`, `$149 / account / month`, `$65 / user / month`, `Contact sales / Custom quote`, `$49 / flat / month`, `$99 / flat / month`) with zero fabricated INR conversion.
- **Directory Filtering Verification:** `/software` initial view displays `"Showing 6 of 6 synthetic demonstration products"`; toggling `INR Billing Supported` filters strictly on confirmed INR records to `"Showing 3 of 6 synthetic demonstration products"` (`PulseCRM Cloud`, `OutreachFlow Sequences`, `RouteBridge Workflows`) without inferring unknown records.
- **Comparison Persistence Verification:** Selecting `OutreachFlow Sequences` on `/compare` updates the URL query string (`?products=demo-pulse-crm%2Cdemo-signal-enrich%2Cdemo-outreach-flow`), persists cleanly across `page.reload()`, and toggles `"Differences & gaps only"` (`aria-pressed="true"`).

---

## 4. Live Vercel Route Smoke-Test & Accessibility Report

- **Target Origin:** `https://geekygadgets-intelligence.vercel.app` (`dpl_GvTWPEFURAYYcPVrViTbzeuwi9Fs`, commit `df8ad4d`)
- **Environment:** Playwright Chromium `153.0.8010.12` + `@axe-core/playwright` (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`), accessed via temporary official `_vercel_share` session (Deployment Protection remained active and unchanged)
- **Result Summary:** **`40 / 40` route-viewport checks PASSED (`0` failures)** across Desktop `1440×900`, Mobile `390×844`, and Mobile `375×812`.

| Route | Desktop `1440×900` | Mobile `390×844` | Mobile `375×812` | Overflow (`scrollWidth > innerWidth`) | `robots` Meta / Output | `@axe-core/playwright` (`Desktop` & `390px`) |
|---|---:|---:|---:|---|---|---|
| `/` | `200` | `200` | `200` | `0` | `noindex, nofollow, nocache` | `0` violations / `0` `incomplete` |
| `/software` | `200` | `200` | `200` | `0` | `noindex, nofollow, nocache` | `0` violations / `0` `incomplete` |
| `/software/demo-pulse-crm` | `200` | `200` | `200` | `0` | `noindex, nofollow, nocache` | `0` violations / `0` `incomplete` |
| `/compare` | `200` | `200` | `200` | `0` | `noindex, nofollow, nocache` | `0` violations / `0` `incomplete` |
| `/stack-builder` | `200` | `200` | `200` | `0` | `noindex, nofollow, nocache` | `0` violations / `0` `incomplete` |
| `/workflows` | `200` | `200` | `200` | `0` | `noindex, nofollow, nocache` | `0` violations / `0` `incomplete` |
| `/workflows/lead-capture-to-crm-to-sales-followup` | `200` | `200` | `200` | `0` | `noindex, nofollow, nocache` | `0` violations / `0` `incomplete` |
| `/research` | `200` | `200` | `200` | `0` | `noindex, nofollow, nocache` | `0` violations / `0` `incomplete` |
| `/corrections` | `200` | `200` | `200` | `0` | `noindex, nofollow, nocache` | `0` violations / `0` `incomplete` |
| `/robots.txt` | `200` | — | — | — | `User-Agent: *` / `Allow: /` | — |
| `/software/hubspot` (unpublished vendor) | `404` | `404` | `404` | `0` | `noindex` | — |
| `/software/freshsales` (unpublished researched vendor) | `404` | `404` | `404` | `0` | `noindex` | — |
| `/workflows/unknown-workflow-slug` | `404` | `404` | `404` | `0` | `noindex` | — |
| `/nonexistent-wp3-route` | `404` | `404` | `404` | `0` | `noindex` | — |

### Interactive, Form, Keyboard, Pathway & Privacy Checks on Live Vercel
- **Runtime Telemetry:** `0` uncaught `pageerror`, `0` unexpected console errors across all `200` routes, `0` external host requests outside `geekygadgets-intelligence.vercel.app`, and `document.cookie === ""` across all checked pages (`0` application/tracking cookies).
- **Vendor Claim / Correction / Removal & Form Handling (`/corrections` & footer):** Confirmed `0` `<form>` elements and `0` `<input>` / `<textarea>` / `<select>` PII inputs on `/corrections`; confirmed `7` `mailto:logicalnerds@aol.com` pathways (3 structured request buttons + governance desk link + footer links) on `/corrections` and every product dossier.
- **Stack Builder Form Handling (`/stack-builder`):** Empty submission triggered `28` accessible `[role="alert"], [aria-invalid="true"]` indicators without crashing; Sample Scenario executed server-side `POST /api/stack-builder/audit` and rendered `#audit-results-heading` (`"Audit Results & Optimization Roadmap"`); toggling `Switch to Zero-Clearance Baseline` rendered `"0 approved products"` and re-executed cleanly.
- **Keyboard Accessibility:** On `/`, initial `Tab` focused `"Skip to main content"` (`#main-content`); on `390×844` mobile, opening `"Open main menu"` rendered `<dialog aria-modal="true" aria-label="Mobile Navigation">` and pressing `Escape` closed the dialog and returned focus to `"Open main menu"`.

---

## 5. Phase 1 Restricted Beta Release Checklist (`D-021` / `D-022`)

| Gate Category | Checklist Item | Status | Evidence |
|---|---|---|---|
| **Code & Build** | ESLint (`npm run lint`), TypeScript (`tsc --noEmit`), full Vitest (`50/50` files, `615/615` tests incl. Gates 1–8), `235/235` standalone validators, & production build | **PASS (Turbopack CI; local `--webpack` compiled)** | GitHub CI `49140635442` (`success`, full Turbopack `npm run build` + `scan_production_artifacts.mjs`) on `df8ad4d`; locally on Windows worktree (`--webpack`), `lint`/`typecheck`/`test`/`235` validator tests/`next build --webpack` passed, while `scan_production_artifacts.mjs` flagged `.next\server\app\api\stack-builder\audit\route.js` under `--webpack` layout (re-verified via GitHub Turbopack CI on PR head) |
| **Data & Governance** | `catalogue_governance.json` (`clearances: []`), 5 empty catalogue JSONs (`[]`), `build_catalogue_dataset.mjs` outputs `0` | **PASS** | Direct file + script execution on `df8ad4d` |
| **Live Route Smoke QA** | All 9 primary app routes, 6 demo slugs, `/robots.txt`, and 4 distinct HTTP `404` paths on `geekygadgets-intelligence.vercel.app` | **PASS** | `40/40` Playwright live checks (`0` failures) |
| **Interactive Flows** | `/software` filters, `/compare` reload URL state + differences filter, `/stack-builder` validation + sample + zero-clearance, `/workflows/[slug]` | **PASS** | Live Playwright checks on `dpl_GvTWPEFURAYYcPVrViTbzeuwi9Fs` |
| **Privacy & Pathways** | Zero PII forms/inputs on `/corrections`, `0` tracking/cookies, `0` external requests, `logicalnerds@aol.com` mailto pathways live | **PASS** | Live Playwright telemetry + DOM checks |
| **Accessibility** | Automated `@axe-core/playwright` WCAG 2.0/2.1 A/AA (`0` violations / `0` `incomplete`), `1440`/`390`/`375` responsive (`0` overflow), keyboard Skip Link & Mobile Drawer `Escape` | **PASS (Automated)** | Live `@axe-core/playwright` + Playwright checks; see Section 6 note on manual Narrator re-run |
| **`noindex` & Protection** | `<meta name="robots" content="noindex, nofollow, nocache">` active; Vercel SSO Protection enabled; zero custom-domain/DNS/WordPress changes | **PASS** | `get_project` + live DOM meta inspection |
| **Rollback Verification** | Vercel `list_deployments(rollbackCandidate: true)` checked (`count: 0`; `isRollbackCandidate: false` across deployments); forward-fix/revert documented | **KNOWN LIMITATION** | Reconciled in [`docs/PRODUCTION_ROLLBACK_RUNBOOK.md`](PRODUCTION_ROLLBACK_RUNBOOK.md) |

---

## 6. Known Limitations

1. **Zero Real Vendor Records Published (`clearances: []`):** As established in [`docs/PHASE_1_PRODUCT_DATA_READINESS.md`](PHASE_1_PRODUCT_DATA_READINESS.md), `0 / 20` researched products pass Source Register Dimension 6 (`42 / 42` batch hostnames `Restricted`), freshness (`27–31` days old), or `manifest.mjs` mandatory identity provenance. All live catalogue, comparison, and default workflow views remain intentionally bounded to synthetic demonstration fixtures until governance/provenance backfill occurs.
2. **Vercel Rollback-Candidate Listing Unavailable (`count: 0`):** Inspecting `geekygadgets-intelligence` via Vercel API `list_deployments(rollbackCandidate: true)` returned `0` deployments (`isRollbackCandidate: false` on `dpl_GvTWPEFURAYYcPVrViTbzeuwi9Fs` and prior production deploys). Automated instant rollback via Vercel's rollback-candidate API is unavailable; recovery relies on a minimal revert/forward-fix PR merged to `main`.
3. **Manual Screen-Reader Sign-Off Scope vs. WP-2 Redesign:** Product Owner manual Windows Narrator + Google Chrome acceptance (`docs/SCREEN_READER_ACCEPTANCE.md`) was completed on 12 December 2026 against PR #71/`b123166` prior to the WP-2 UI redesign (`PR #77` / `df8ad4d`). Post-PR #77 routes (`/` split layout and new `/corrections` route) passed automated `@axe-core/playwright` (`0` violations / `0` `incomplete`), keyboard Skip Link, and Escape drawer checks on live Vercel, while fresh manual Narrator confirmation on `/` and `/corrections` remains an optional pre-launch spot-check.
4. **Deployment Protection Active on `.vercel.app`:** Vercel SSO Protection (`all_except_custom_domains`) remains enabled on `https://geekygadgets-intelligence.vercel.app`, so external beta reviewers need either an authorized Vercel team session or an official temporary `_vercel_share` URL (without relaxing protection settings).
5. **Local Windows `--webpack` vs. Turbopack Artifact Scanner Layout:** Locally inside an NTFS-junctioned Windows worktree, Next.js runs cleanly with `--webpack` (`19/19` routes compiled), whereas running `node scripts/scan_production_artifacts.mjs` on that `--webpack` bundle flags `evidence_references` inside `.next\server\app\api\stack-builder\audit\route.js` because Gate 6 expects Turbopack's `server/chunks` emission layout. Full standard Turbopack `npm run build` (including `scan_production_artifacts.mjs`) executes cleanly on Linux in GitHub Actions `CI` (`49140635442` on `df8ad4d`).
