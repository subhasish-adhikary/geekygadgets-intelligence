# GeekyGadgets Intelligence — Production Rollback Runbook

**Status:** Documented — **Automated Vercel Rollback Candidates = `0` (Forward-Fix / Revert PR Primary)**
**Last Updated:** 13 December 2026  
**Repository Baseline (`main`):** `df8ad4dd5ab4b870ad3d6df18248b96cd51988d0` (`df8ad4d`)
**No Rollback Executed:** This runbook records verified deployment state and operator procedures; no rollback has been executed.

---

## 1. Current Verified Deployment Inventory

| Role | Vercel Deployment ID | Git Commit SHA | Source PR & Merge Timestamp | Key State / Notes |
| --- | --- | --- | --- | --- |
| **Current Production Deployment** | `dpl_GvTWPEFURAYYcPVrViTbzeuwi9Fs` | `df8ad4dd5ab4b870ad3d6df18248b96cd51988d0` (`df8ad4d`) | PR #77 (`feat/wp2-phase1-website-redesign`), merged `2026-12-13T17:28:24Z` | Includes WP-2 India-first UI redesign, `/corrections` pathway, preserved `mailto:logicalnerds@aol.com` contact links, `noindex, nofollow, nocache`, and `clearances: []`. Post-merge CI Run `49140635442` `completed`/`success`; Vercel `READY` on `https://geekygadgets-intelligence.vercel.app` (`isRollbackCandidate: false`). |
| **Previous Production Deployment** | `dpl_GF4xjE7LsDCH57FJobczq4ymiojz` | `3c6825181901d7472fa58db625e097f0bbfbe4b2` (`3c68251`) | PR #76 (`docs/wp1-phase1-product-data-audit`), merged `2026-12-13T17:03:23Z` | Retains WP-1 docs, `D-021`/`D-022` approvals, and PR #73 footer `mailto:logicalnerds@aol.com` contact link. Post-merge CI Run `49137962217` `completed`/`success`; Vercel `READY` (`isRollbackCandidate: false`). |
| **Earlier Formal RC Baseline (`D-022`)** | `dpl_PL6ffYbx3ShcUNj5rRvYW5BG6stR` | `8d9f8c1b26991987edb77abaefc8216135b8482c` (`8d9f8c1`) | PR #74, merged `2026-12-13T15:42:00Z` | Original `D-021` / `D-022` baseline (`isRollbackCandidate: false`). |
| **Historical Pre-Contact-Link Deployment** | `dpl_E8xpUuYprK6kNPXkvbDLdbWasH7m` | `1f46a5eaf110631cd3f013034a14bc685b4c7409` (`1f46a5e`) | PR #72, merged `2026-12-12T19:20:24Z` | **Predates PR #73 (`9c7121f`) and does NOT contain the public contact email link (`mailto:logicalnerds@aol.com`) in the global footer.** |

> **Verification & Alias Caveats (Verified 13 December 2026):**
> 1. **Vercel rollback-candidate listing returns `0` deployments:** Querying Vercel project `prj_EZoOxMh9VD4KIALX3pei7eQOgfWV` (`geekygadgets-intelligence`) via `list_deployments(rollbackCandidate: true)` returned `count: 0` (`isRollbackCandidate: false` on every recent production deployment). Automated Vercel Instant Rollback cannot be assumed available; **reverting or forward-fixing via Git PR merged into `main`** is the verified recovery mechanism.
> 2. **Verified Active Production Aliases:** `get_deployment` on `dpl_GvTWPEFURAYYcPVrViTbzeuwi9Fs` confirms active `alias` targets `geekygadgets-intelligence.vercel.app`, `geekygadgets-intelligence-logicalnerds-9435s-projects.vercel.app`, and `geekygadgets-intelligence-git-main-logicalnerds-9435s-projects.vercel.app` (`aliasError: null`).
> 3. **Deployment completion ≠ runtime health or release approval:** Always execute live route smoke checks ([`docs/WP3_BETA_RELEASE_READINESS.md`](WP3_BETA_RELEASE_READINESS.md)) after any recovery deployment.

---

## 2. Pre-Rollback Checks

Before initiating any rollback or emergency revert, the authorized operator must confirm all of the following:

1. **Incident Assessment & Authorization:**
   - Confirm the severity and scope of the production regression affecting `dpl_GvTWPEFURAYYcPVrViTbzeuwi9Fs` (`df8ad4d`).
   - Confirm explicit Product Owner / incident-commander authorization to revert vs. ship a targeted forward fix.
2. **Governance & Configuration Freeze:**
   - Confirm the recovery action will **not** alter `src/config/catalogue_governance.json` (`clearances: []`), `src/data/catalogue/*.json` (`[]`), `data/research/**` isolation, `noindex, nofollow`, Vercel Deployment Protection, environment variables, `geekygadgets.in`, DNS, or legacy WordPress.
3. **Target Selection (`3c68251` vs. Git Revert):**
   - Prefer reverting only the regressing commit/PR on a dedicated branch from `origin/main` (preserving PR #73 footer `mailto:logicalnerds@aol.com`, `D-021`/`D-022` docs, and WP-1 audit records) because `isRollbackCandidate` is `false` on Vercel deployments.

---

## 3. Authorized Recovery Steps (Git Revert / Forward-Fix Primary)

Execute only with Product Owner authorization:

1. **Record Baseline State:** Log the current UTC timestamp, operator identity, active production deployment ID (`dpl_GvTWPEFURAYYcPVrViTbzeuwi9Fs`), current `origin/main` SHA (`df8ad4dd5ab4b870ad3d6df18248b96cd51988d0`), and the observed regression symptoms.
2. **If Vercel Instant Rollback Is Available in Dashboard:** Confirm target deployment eligibility directly in Vercel Dashboard (do **not** modify domain bindings, DNS records, `noindex`, environment variables, or Deployment Protection settings). If restoring an older deployment predating PR #73 (`1f46a5e`), follow Section 5 immediately.
3. **Standard Verified Recovery Path (Minimal Revert / Forward-Fix PR):**
   - From a fresh isolated Git worktree at `origin/main`, create a targeted revert/forward-fix branch (`git revert -m 1 <merge-sha>` or focused patch), run full CI checks (`lint`, `typecheck`, `vitest run`, `npm run build` + `scan_production_artifacts.mjs`), open a PR, obtain Product Owner approval, and merge to `main`.
4. **Confirm Alias Reassignment:** Wait for Vercel production deployment triggered by `main` to report `READY` with `aliasError: null` on `geekygadgets-intelligence.vercel.app`.

---

## 4. Post-Recovery Route and Deployment Verification

Immediately after Vercel reports deployment `READY` on `geekygadgets-intelligence.vercel.app`, verify via temporary official `_vercel_share` session:

1. **Deployment & Header Verification:**
   - Confirm Vercel's active production deployment SHA matches the intended recovery commit.
   - Confirm `<meta name="robots" content="noindex, nofollow, nocache">` remains active and SSO Deployment Protection remains intact.
2. **Core Route Smoke Checks (Desktop & Mobile):**
   - `/` — shell, hero, navigation, and responsive layout render with zero console/hydration errors.
   - `/software` and `/software/demo-*` — synthetic demo disclosure and demo products render; `/software/hubspot` and `/software/freshsales` return actual HTTP `404`.
   - `/compare` — synthetic comparison selection, reload persistence, and matrix render without commercial claims.
   - `/stack-builder` — synthetic recommendation flow and zero-clearance state behave deterministically.
   - `/workflows`, `/workflows/lead-capture-to-crm-to-sales-followup`, and `/workflows/unknown-workflow-slug` — workflow index and first synthetic blueprint render; unknown slug returns actual HTTP `404`.
   - `/corrections` (post-PR #77) & `/research` — render cleanly with zero `<form>`/`<input>` PII elements, active `mailto:logicalnerds@aol.com` pathways, and zero `data/research/**` exposure.
3. **Governance & Privacy Verification:**
   - Confirm zero PII forms, zero third-party analytics/tracking scripts, zero non-platform cookies (`document.cookie === ""`), and `clearances: []`.

---

## 5. Contact-Email Regression Mitigation (Post-PR #73)

If any emergency recovery ever targets an older artifact predating PR #73 (`9c7121f`, such as `1f46a5e` / `dpl_E8xpUuYprK6kNPXkvbDLdbWasH7m`), it **reintroduces the absence of the public contact email link (`mailto:logicalnerds@aol.com`)** in `src/components/layout/site-footer.tsx`:

1. **Log the Exception:** Record in `docs/PROJECT_STATUS.md` that production was temporarily rolled back prior to PR #73 and that `WP-C3` footer contact link visibility is degraded until forward-fixed.
2. **Create a Minimal Forward-Fix PR:** Immediately restore `mailto:logicalnerds@aol.com` in `src/components/layout/site-footer.tsx`, validate full CI checks (`lint`, `typecheck`, `vitest`, `build`), obtain Product Owner approval, and verify restoration on the live alias.
