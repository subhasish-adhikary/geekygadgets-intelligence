# GeekyGadgets Intelligence — Production Rollback Runbook

**Status:** Documented — **Rollback Readiness NOT Fully Verified**  
**Last Updated:** 13 December 2026  
**Repository Baseline (`main`):** `9c7121f7709ef1ee4ea775427d9748fd0d410cf0`  
**No Rollback Executed:** This runbook records verified deployment state and operator procedures; no rollback has been executed.

---

## 1. Current Verified Deployment Inventory

| Role | Vercel Deployment ID | Git Commit SHA | Source PR & Merge Timestamp | Key State / Notes |
| --- | --- | --- | --- | --- |
| **Current Deployment** | `dpl_GXcuvAxmimpfxBkpyhnn2nvpHuZG` | `9c7121f7709ef1ee4ea775427d9748fd0d410cf0` (`9c7121f`) | PR #73 (`chore/configure-public-contact-email`), merged `2026-12-12T19:26:00Z` | Includes public contact email link (`mailto:logicalnerds@aol.com`) in `src/components/layout/site-footer.tsx` (`WP-C3`). Post-merge CI Run `49016074691` `success`; Vercel deployment `success` (`Deployment has completed`). |
| **Previous Deployment (Rollback Candidate Reference)** | `dpl_E8xpUuYprK6kNPXkvbDLdbWasH7m` | `1f46a5eaf110631cd3f013034a14bc685b4c7409` (`1f46a5e`) | PR #72 (`docs/manual-screen-reader-acceptance`), merged `2026-12-12T19:20:24Z` | **Predates PR #73 and does NOT contain the public contact email link (`mailto:logicalnerds@aol.com`) in the global footer.** Post-merge CI Run `49015495017` `success`; Vercel deployment `success` (`Deployment has completed`). |

> **Verification & Alias Caveats:**
> 1. **Rollback-candidate listing not verified:** Automated listing of Vercel rollback candidates was **not** verified because the prior Vercel API request returned a permissions error. Do **not** describe rollback readiness as fully verified until an authorized operator checks rollback candidates directly.
> 2. **Deployment URLs vs. Active Production Alias:** Do **not** treat or present a deployment-specific URL as the active production alias unless the active alias assignment is directly verified in Vercel.
> 3. **Deployment completion ≠ runtime health or release approval:** Vercel `Deployment has completed` status only confirms build/deploy completion, not live application health or formal Beta RC release approval.

---

## 2. Pre-Rollback Checks

Before initiating any rollback, the authorized operator must confirm all of the following:

1. **Incident Assessment & Authorization:**
   - Confirm the severity and scope of the production regression affecting `dpl_GXcuvAxmimpfxBkpyhnn2nvpHuZG` (`9c7121f`).
   - Confirm explicit Product Owner / incident-commander authorization to roll back rather than ship a targeted forward fix.
2. **Governance & Configuration Freeze:**
   - Confirm the planned rollback will **not** alter `src/config/catalogue_governance.json` (`clearances: []`), `src/data/catalogue/*.json` (`[]`), `data/research/**` isolation, `noindex`, Vercel Deployment Protection, environment variables, `geekygadgets.in`, DNS, or legacy WordPress.
3. **Vercel Permissions & Rollback-Candidate Verification:**
   - Authenticate with an authorized Vercel team/project operator account (resolving the permissions error encountered during API-based candidate listing).
   - Inspect Vercel Dashboard -> Project `geekygadgets-intelligence` -> Deployments (or run authorized Vercel CLI inspection) to verify:
     - Which deployment currently owns the active production alias.
     - That `dpl_E8xpUuYprK6kNPXkvbDLdbWasH7m` (`1f46a5e`) is listed as an eligible rollback target and remains intact.
4. **Impact Assessment for Target `dpl_E8xpUuYprK6kNPXkvbDLdbWasH7m`:**
   - Acknowledge that rolling back from `dpl_GXcuvAxmimpfxBkpyhnn2nvpHuZG` (`9c7121f`) to `dpl_E8xpUuYprK6kNPXkvbDLdbWasH7m` (`1f46a5e`) **removes the footer `mailto:logicalnerds@aol.com` contact link introduced in PR #73** (see Section 5 mitigation).

---

## 3. Authorized Operator Rollback Steps

Execute only with authorized Vercel project permissions and Product Owner approval:

1. **Record Baseline State:** Log the current UTC timestamp, operator identity, active production deployment ID (`dpl_GXcuvAxmimpfxBkpyhnn2nvpHuZG`), current `origin/main` SHA (`9c7121f7709ef1ee4ea775427d9748fd0d410cf0`), and the observed regression symptoms.
2. **Initiate Rollback in Vercel:**
   - Via Vercel Dashboard (Deployments -> `dpl_E8xpUuYprK6kNPXkvbDLdbWasH7m` -> Instant Rollback) or authorized Vercel CLI (`vercel rollback dpl_E8xpUuYprK6kNPXkvbDLdbWasH7m` scoped to the `geekygadgets-intelligence` project).
   - Do **not** modify domain bindings, DNS records, `noindex`, environment variables, or Deployment Protection settings during the rollback.
3. **Confirm Alias Reassignment:** Wait for Vercel to report that the production alias assignment to `dpl_E8xpUuYprK6kNPXkvbDLdbWasH7m` has completed. Verify the active production alias target directly in Vercel before moving to verification.

---

## 4. Post-Rollback Route and Deployment Verification

Immediately after Vercel reports alias reassignment complete, verify the active production alias (not an unverified standalone URL):

1. **Deployment & Header Verification:**
   - Confirm Vercel's active production deployment ID matches `dpl_E8xpUuYprK6kNPXkvbDLdbWasH7m` (commit `1f46a5e`).
   - Confirm `noindex` (`X-Robots-Tag` / robots meta) remains active and Deployment Protection rules remain intact.
2. **Core Route Smoke Checks (Desktop & Mobile):**
   - `/` — shell, hero, navigation, and responsive layout render with zero console/hydration errors.
   - `/software` and `/software/demo-*` — synthetic demo disclosure and demo products render; `/software/hubspot` returns actual HTTP `404`.
   - `/compare` — synthetic comparison selection and matrix render without commercial claims.
   - `/stack-builder` — synthetic recommendation flow and zero-clearance state behave deterministically.
   - `/workflows`, `/workflows/lead-capture-to-crm-to-sales-followup`, and `/workflows/unknown-workflow-slug` — workflow index and first synthetic blueprint render; unknown slug returns actual HTTP `404`.
   - `/research` — renders without exposing `data/research/**` or restricted internal research records.
3. **Governance & Privacy Verification:**
   - Confirm zero PII forms, zero third-party analytics/tracking scripts, zero non-platform cookies, and zero real vendor catalogue exposure.

---

## 5. Contact-Email Regression Mitigation (Post-PR #73)

Because `dpl_E8xpUuYprK6kNPXkvbDLdbWasH7m` (`1f46a5e`) predates PR #73 (`9c7121f`), executing a rollback to `1f46a5e` **reintroduces the absence of the public contact email link (`mailto:logicalnerds@aol.com`)** in `src/components/layout/site-footer.tsx`.

If rollback to `dpl_E8xpUuYprK6kNPXkvbDLdbWasH7m` becomes necessary, follow this mitigation immediately:

1. **Log the Exception:** Record in `docs/PROJECT_STATUS.md` that production was temporarily rolled back to `dpl_E8xpUuYprK6kNPXkvbDLdbWasH7m` (`1f46a5e`) and that `WP-C3` footer contact link visibility is temporarily degraded until forward-fixed.
2. **Create a Minimal Forward-Fix Branch:** From a fresh worktree at `origin/main`, create a targeted fix PR that either:
   - Reverts only the non-contact-email regression introduced after PR #73 while preserving `src/components/layout/site-footer.tsx` lines containing `mailto:logicalnerds@aol.com`, **or**
   - Applies the PR #73 `src/components/layout/site-footer.tsx` contact-link change directly onto the verified known-good `1f46a5e` baseline if urgent restoration is required.
3. **Validate & Restore:** Run lint, strict TypeScript typecheck, full Vitest suite, and production build; obtain Product Owner review/approval; merge and verify the resulting deployment restores the footer `mailto:logicalnerds@aol.com` link while maintaining all governance invariants.
