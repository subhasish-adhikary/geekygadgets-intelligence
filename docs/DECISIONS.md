# Decision Log

Add new entries rather than silently rewriting earlier decisions.

## D-001: Separate GitHub repository and Vercel project
**Date:** 10 November 2026  
**Status:** Accepted

Build GeekyGadgets Intelligence in this repository and a dedicated Vercel project. Keep it independent from the existing site during development.

## D-002: Initial market wedge
**Date:** 10 November 2026  
**Status:** Accepted as validation hypothesis

Focus on India-based B2B SaaS companies and growth agencies selecting and implementing GTM technology. Include global software where relevant to Indian teams.

## D-003: Product positioning
**Date:** 10 November 2026  
**Status:** Working direction

Independent India-first GTM technology intelligence: software discovery, evaluation, stack design, and workflow implementation.

## D-004: Flagship capability
**Date:** 10 November 2026  
**Status:** Proposed

GTM Stack Builder is the intended flagship. Start with deterministic, explainable rules and structured data. An LLM must not invent product facts or prices.

## D-005: Prototype data scope
**Date:** 10 November 2026  
**Status:** Proposed

Start with 30 manually curated products across six GTM categories. Evidence quality and buyer usefulness take priority over catalogue size.

## D-006: Monetisation
**Date:** 10 November 2026  
**Status:** Proposed

Test free intelligence, affiliate relationships, qualified vendor enquiries, paid research, and implementation partnerships. Separate sponsored placement from independent recommendations.

## D-007: Greenfield technical implementation
**Date:** 10 November 2026  
**Status:** Accepted

Build the full application from scratch in this repository. Select and implement a new frontend, backend/application layer, database, content model, and deployment. No code, theme, plugin, CMS, database, hosting, or API integration from the existing WordPress installation is to be reused.

## D-008: Prototype deployment and eventual domain cutover
**Date:** 10 November 2026  
**Status:** Accepted

Use the Vercel deployment URL for development and validation. Once the new application is approved, connect the main domain `geekygadgets.in` to this Vercel project and retire the current WordPress installation after successful cutover checks.

## D-009: Privacy by default
**Date:** 10 November 2026  
**Status:** Accepted

Do not collect uploaded prospect/customer lists or CRM data in the initial release. Avoid user accounts until there is a validated need and privacy/retention design.

## D-010: Repository visibility and licensing
**Date:** 10 November 2026  
**Status:** Accepted

Repository remains private. No open-source license is granted unless the owner explicitly chooses otherwise.

## D-011: WordPress is a legacy system, not a dependency
**Date:** 10 November 2026  
**Status:** Accepted; supersedes any earlier integration/audit assumptions

The current self-hosted WordPress website is not part of the new architecture. No WordPress audit, connection, migration, content reuse, REST API integration, theme/plugin reuse, or hybrid rendering is required for prototype development. The WordPress installation will be let go after the new application is live on the main domain and the retirement checks are complete. Minimal legacy URL and DNS review may be performed at final cutover solely to avoid preventable domain, email, and search-discovery disruption; it does not create an integration dependency.


## D-012: Initial application stack
**Date:** 10 November 2026  
**Status:** Approved for Task 1

Use the latest stable Next.js 16 App Router, TypeScript strict mode, Tailwind CSS 4, shadcn/ui, Zod 4, npm, Node.js 22.x, Vitest, and GitHub Actions. Pin resolved dependencies through `package-lock.json`. Do not use canary/experimental releases in the baseline.

## D-013: Defer Drizzle and use Supabase-native access first
**Date:** 10 November 2026  
**Status:** Accepted

Start with Supabase PostgreSQL, Supabase JavaScript client, `@supabase/ssr` when session-aware server access is needed, Supabase CLI SQL migrations, and generated TypeScript types. Defer Drizzle until a concrete need and RLS-safe access plan are documented. Avoid privileged direct database access for ordinary application requests.

## D-014: Public catalogue route
**Date:** 10 November 2026  
**Status:** Accepted

Use `/software/` and `/software/[slug]` for software discovery and profiles. Do not create competing `/products` and `/software` catalogue routes.

## D-015: Task 1 scope
**Date:** 10 November 2026  
**Status:** Approved

Task 1 is limited to the application scaffold, design-token foundation, shadcn initialisation, validation/test setup, GitHub Actions CI, and a minimal noindex route deployed through the existing Vercel project URL. Do not provision Supabase, implement product modules, build the admin system, or connect `geekygadgets.in` in this task.

## D-016: WP-C1 Customer.io canonical documentation hostname registration
**Date:** 7 December 2026 | **Status:** Accepted

Include `docs.customer.io` in the registered hostname inventory (`docs/SOURCE_REGISTER.md`) and treat it as a canonical documentation hostname for future factual research where appropriate. Its terms and relevant provisions remain subject to the existing rights assessment (`ULQ-03` and related open factual questions preserved unchanged). Do not infer commercial republication permission or create publication clearance. Customer.io remains `PENDING` for individual rights clearance and `src/config/catalogue_governance.json` remains `clearances: []`.

## D-017: WP-C2 Zapier canonical documentation hostname preference
**Date:** 7 December 2026 | **Status:** Accepted

Keep `docs.zapier.com` registered as the canonical documentation hostname in `docs/SOURCE_REGISTER.md`. Prefer canonical documentation citations from `docs.zapier.com` and do not rely on `platform.zapier.com` redirect citations when the canonical documentation source is available. Preserve hostname provenance and existing source records; do not infer permission for automated extraction or commercial republication.

## D-018: WP-C3 Defer external counsel selection and engagement at prototype stage
**Date:** 7 December 2026 | **Status:** Accepted

Defer external counsel selection and engagement at the prototype stage and follow a proportionate public-source research approach:
- Consult current publicly available Indian laws, government notifications, official guidance, vendor terms, and official product documentation.
- Record source URLs and verification dates, use original wording for product descriptions and comparisons, and link to original vendor sources where practical.
- Avoid reproducing vendor marketing paragraphs, proprietary images, screenshots, or logos without an appropriate basis.
- Provide a public contact channel for factual corrections, rights concerns, and removal requests once supplied, and assess credible complaints to correct or remove disputed material where appropriate.

The Product Owner supplied **logicalnerds@aol.com** on 13 December 2026 as the public contact channel for factual corrections, rights concerns, and removal requests. The address is configured as a `mailto:` link in the global site footer. This does not claim legal clearance, blanket permission, or immunity from claims, does not authorize external counsel engagement or vendor outreach, and does not authorize public release of currently restricted or pending records.

## D-019: WP-C4 Defer legal budget and engagement structure
**Date:** 7 December 2026 | **Status:** Accepted

Defer legal budget and engagement planning: no counsel shortlist, no legal budget exercise, no fee-cap analysis, and no procurement or engagement structure. Reopen only if a specific issue makes external counsel necessary.

## D-020: WP-C5 Private evidence archive retention and working prototype priority
**Date:** 7 December 2026 | **Status:** Accepted

Retain the existing private evidence archive internally (`WP-C5`). Do not share it externally, package it for counsel, or commission supplemental captures; revisit only if a concrete issue requires additional evidence.

Active execution priority shifts from extended governance clarification to building and validating an end-to-end working product prototype (`Discover. Evaluate. Build. Implement.` across `/software`, `/software/[slug]`, `/compare`, and `/stack-builder`). Public catalogue datasets (`src/data/catalogue/*.json`) must not be populated with restricted or pending internal research records; clearly labelled synthetic demonstration fixtures may power the prototype interface where verified cleared records are unavailable. Production domain (`geekygadgets.in`), DNS, WordPress, and formal production release changes remain unauthorized.

---

## D-021: Beta Release Candidate (RC) Scope Freeze
**Date:** 13 December 2026 | **Status:** Approved (Scope Freeze Only — Not Release Approval)

Product Owner approved freezing the Beta Release Candidate scope (recorded canonically in [`docs/BETA_RC_SCOPE.md`](BETA_RC_SCOPE.md)) ahead of the **28 December 2026** Public Beta target:
- **Included:** Application shell and navigation, software discovery (`/software`, `/software/[slug]`) with intentional empty public catalogue state and six synthetic demo fixtures, synthetic comparison (`/compare`), deterministic Stack Builder demonstration (`/stack-builder`), the first synthetic workflow blueprint (`/workflows`, `/workflows/lead-capture-to-crm-to-sales-followup`), research interface (`/research` with `data/research/**` isolated), public contact channel (`mailto:logicalnerds@aol.com` configured in `src/components/layout/site-footer.tsx` via PR #73), and the existing Vercel-hosted beta URL (`noindex` active).
- **Excluded:** Real vendor catalogue publication without explicit clearance, remaining four workflow blueprints, external vendor outreach (Stage 4) and external counsel engagement (Stage 3) / Stage 2 external routing, user accounts/payments/third-party tracking, newsletter/affiliate/commercial experiments, and custom-domain (`geekygadgets.in`), DNS, or WordPress retirement changes.
- **Boundary:** This decision authorizes documenting and freezing the Beta RC scope and rollback runbook ([`docs/PRODUCTION_ROLLBACK_RUNBOOK.md`](PRODUCTION_ROLLBACK_RUNBOOK.md)) only. It does **not** constitute formal Beta RC release approval, authorize custom-domain cutover on `geekygadgets.in`, modify DNS or legacy WordPress, alter production Vercel settings, or authorize removal of `noindex`. All existing governance invariants (`clearances: []`, five empty `src/data/catalogue/*.json` datasets, `data/research/**` isolation, zero PII/tracking, and `Customer.io` `PENDING` status) remain unchanged.

---

## D-022: Formal Beta Release Candidate (RC) Release Approval
**Date:** 13 December 2026 | **Status:** Approved (Restricted Beta RC on Existing Vercel-Hosted Production URL Only)

On **13 December 2026**, the Product Owner granted formal Beta RC release approval for the frozen, restricted scope documented in [`docs/BETA_RC_SCOPE.md`](BETA_RC_SCOPE.md) (`D-021`):
- **Approved Release Destination:** Existing Vercel-hosted production URL only.
- **Approved Baseline Commit:** `8d9f8c1b26991987edb77abaefc8216135b8482c` (merge commit of PR #74 `docs/beta-rc-scope-freeze-and-rollback-readiness`, `2026-12-13T15:42:00Z`).
- **Production Deployment Identifier:** `dpl_PL6ffYbx3ShcUNj5rRvYW5BG6stR`.
- **Explicit Restrictions (NOT Authorized):** This formal Beta RC release approval does **not** authorize:
  - Removing `noindex, nofollow`.
  - Custom-domain (`geekygadgets.in`) launch or DNS changes.
  - Legacy WordPress retirement.
  - Publishing uncleared vendor or commercial information (`src/config/catalogue_governance.json` retains `clearances: []`; all five `src/data/catalogue/*.json` datasets remain `[]`; `data/research/**` remains isolated; `Customer.io` & all `8/8` individual product rights decisions remain `PENDING`).
  - External counsel engagement (Stage 3), Stage 2 external routing, or vendor/rights-holder outreach (Stage 4).
  - User accounts, payments, or third-party tracking/analytics/non-essential cookies.
  - Modifying production Vercel configuration or Deployment Protection settings.

---

## D-023: Adopt Independent Factual Publishing Policy (Option B)
**Date:** 16 December 2026 | **Status:** Approved (Policy Direction Only — Governance Pipeline Alignment Pending)

On **16 December 2026**, the Product Owner approved **Option B (Independent Factual Publishing)** as the canonical publication policy direction for GeekyGadgets Intelligence:

- **Core Policy Principle:** GeekyGadgets Intelligence may publish **original factual summaries, independently written analysis, factual product comparisons, source attribution, and links to publicly accessible sources**.
- **Distinction Between Independent Factual Reporting and Republication of Restricted Material:**
  - *Independent factual reporting* (authoring original descriptions and comparative analysis in GeekyGadgets' own words, recording publicly observable factual attributes such as pricing figures, documented API status, and India billing/GST facts, and linking back to identifiable public vendor sources with verification dates) is distinct from *republishing vendor-owned or restricted material*.
  - GeekyGadgets **must not** copy, scrape, or republish vendor marketing copy, proprietary prose, images, logos, screenshots, promotional assets, or other restricted source material without specific permission or another documented legal basis.
- **Mandatory Publication Rules Under Option B:**
  1. Publish only original product descriptions and independently written analysis under the adopted policy.
  2. Base all factual claims on identifiable, reviewed primary sources (`fact_evidence` / `evidence_sources`).
  3. Provide source attribution, publicly accessible source links, and verification dates.
  4. Never copy vendor marketing text or proprietary promotional assets.
  5. Never reproduce vendor logos, images, screenshots, or other protected assets without specific appropriate permission.
  6. Label `Vendor-claimed`, unverified, and `unknown` information accurately (`no hidden uncertainty`).
  7. Never invent or fabricate pricing, integrations, India availability, GST treatment, security claims, certifications, or SLAs.
  8. Maintain an active public correction and removal request pathway (`mailto:logicalnerds@aol.com` and `/corrections`).
  9. Escalate substantiated rights or factual complaints for review and temporarily hide/withhold disputed material when appropriate.
  10. Continue to require specific permission for restricted material (including protected vendor content, proprietary directory datasets, and terms-restricted sources).
- **Legal Risk & Ongoing Terms Review:** Adopting Option B sets editorial and product direction only; **it does not eliminate legal risk or replace applicable source terms and rights review.** Specific vendor terms, jurisdictional considerations, and edge-case restrictions remain subject to ongoing review and escalation under [`D-018`](./DECISIONS.md#d-018-wp-c3-defer-external-counsel-selection-and-engagement-at-prototype-stage).
- **Prioritized Rollout Sequence:** Prioritize validating the Option B field-level publication workflow on the **first five product profiles** before authorizing publication for the remaining profiled candidates.
- **Explicit Governance Boundaries (Unchanged by `D-023`):** Approval of Option B does **not** automatically:
  - Change `docs/SOURCE_REGISTER.md` Dimension 6 classifications (`0 / 78` `Allowed`).
  - Populate `src/config/catalogue_governance.json` (`clearances` remains `[]`).
  - Authorize immediate publication of every field across the 20 profiled products.
  - Authorize use of restricted source material or commercial republication of vendor-owned content.
  - Remove `noindex, nofollow, nocache` from the Vercel-hosted beta.
  - Authorize custom-domain (`geekygadgets.in`), DNS, or WordPress changes.
- **Required Follow-up:** All five public catalogue datasets (`src/data/catalogue/*.json`) remain empty (`[]`) until the field-level governance system is updated through a separate reviewed code PR (see [`docs/INDEPENDENT_PUBLISHING_GOVERNANCE_PROPOSAL.md`](INDEPENDENT_PUBLISHING_GOVERNANCE_PROPOSAL.md)) without bypassing existing security and provenance gates.

> **Clarification (D-024, 21 Dec 2026; reconciled 26 Dec 2026):** The above "Required Follow-up" is superseded in practice by D-024, which published 19/20 Active products via `product_publications` while keeping legacy `clearances: []`. Retained as the historical D-023 position.

---

## D-024: Simplify Publication Governance for Lean 20-Product Release
**Date:** 21 December 2026 | **Status:** Approved & Implemented (PR Pending Review)

To move GeekyGadgets Intelligence from extended governance preparation to publishing useful, source-backed product intelligence (*"Build lean. Publish early. Learn quickly. Correct quickly."*), this decision supersedes the sequential 5-product pilot and blanket Dimension 6 bottleneck in `D-023` for independently written factual profiles:

- **Decouple Independent Factual Reporting from Commercial Republication:**
  - Introduces an explicit `publication_basis` (`'independent_factual_reporting'` | `'affirmative_republication_consent'`) in `src/types/governance.ts`, `src/lib/governance/source_register.mjs`, `src/lib/governance/manifest.mjs`, and `src/lib/sanitizer/build_catalogue.mjs`.
  - Under `independent_factual_reporting`, sources are eligible when **both** Manual Research (`Allowed`) and Factual Storage (`Allowed`) permit factual collection (`53/78` Section 6 hostnames). Dimension 6 Commercial Republication (`Allowed`) is no longer required for original factual summaries, though `affirmative_republication_consent` continues to enforce Dimension 6 `'Allowed'` strictly.
  - All `SOURCE_REGISTER.md` restrictions remain enforced: `Prohibited`, `Permission required`, `Conditional`, `Unknown`, and unregistered hostnames fail closed (`25/78` blocked + unregistered).
- **Lean Product-Level Publication Entries & Non-Blocking Optional Fields:**
  - Adds optional `product_publications` in `src/config/catalogue_governance.json` requiring only minimum viable profile facts: product name, vendor name, canonical category, original description, primary use cases, official product URL, and traceable permitted sources (with verification dates where recorded).
  - Optional sections (pricing plans, integrations, India suitability, trials, API metadata) never block a valid product when missing or unknown; individual child records whose linked source fails permission checks are omitted rather than failing the parent profile.
- **20-Product Research Reuse & Lifecycle Honesty:**
  - Reuses existing Batch 1, 2, 3, and 5 research directly (`20` profiled candidates).
  - **19 `Active` products** are configured for `independent_factual_reporting` publication (`src/data/catalogue/*.json`: `19` products, `19` vendors, `131` pricing plans, `76` integrations, `19` India suitability records).
  - **`June.so` (`prod_june`)** remains excluded because its verified lifecycle status is `Discontinued` / `Acquired` (August 2025).
  - Synthetic `demo-*` fixtures (`src/lib/prototype/demo-catalogue.ts`) remain completely separate.
- **Retained Safety & Quality Boundaries:**
  - Public-field allowlisting, `RESTRICTED_INTERNAL_KEYS` stripping, `data/research/**` isolation, `scan_production_artifacts.mjs` Gate 6 scanning, honest `Vendor-claimed` / `Unverified` / `unknown` labels, true `last_verified_date` display (no bulk timestamp bumping), zero-PII / zero-tracking posture, `noindex, nofollow, nocache`, and the public `/corrections` removal pathway remain unchanged.
- **Boundaries Unchanged:** Does not modify `docs/SOURCE_REGISTER.md`, remove `noindex`, change DNS / custom-domain / WordPress configuration, or deploy to production without PR approval.

---

## D-025: Retain Make Pricing Unchanged Pending Official-Source Verification
**Date:** 2 January 2027 | **Status:** Accepted (Operational Data Governance Decision)

Following the PR #109 Zapier pricing correction (`4b40da856e2e5064d7ec84e25d466ab674ce3d84`), **Make** pricing records remain **unchanged** pending adequate official-source verification:
- **Rationale:** Automated and direct verification of `https://www.make.com/en/pricing` continues to be blocked by HTTP `403` responses (Cloudflare WAF). Without adequate official-source access, restructuring Make pricing records or bumping verification dates would be unsupported.
- **Preserved State:** All `8` published Make pricing records (`Free Plan`, `5,000` / `10,000` / `20,000` credits Monthly and Annual, and `Enterprise Plan`) and Make's last verified date (`2026-12-15`) remain identical to pre-PR #109 `main` (`4a65bf2`).
- **Scope & Boundaries:** This decision does **not** alter historical Batch 2 records, waive `SOURCE_REGISTER.md` restrictions, bypass WAF/bot protections, or imply any new legal clearance. Revisit only when adequate official-source verification is completed through permitted manual review.

---

## D-026: Retain Literal Zapier Task-Volume and User-Limit Evidence as Research-Only Under Current Public Simplification
**Date:** 2 January 2027 | **Status:** Accepted (Operational Publication Scope Decision)

Under the PR #109 Zapier pricing split (`4b40da856e2e5064d7ec84e25d466ab674ce3d84`), the four paid Zapier records (`Professional (Annual)` `$19.99`, `Professional (Monthly)` `$29.99`, `Team (Annual)` `$69`, `Team (Monthly)` `$103.50`) publish simplified cadence-based `usage_limits` wording (`"entry task tier; scales with task tier"`):
- **Decision:** Literal Zapier task-volume and user-limit figures (**`750` tasks/month** on Professional, **`2,000` tasks/month** and **`25` users** on Team) remain **research-only** in `data/research/batch-5/fact_evidence.json` excerpts under the current public simplification and are **not** published verbatim in public `src/data/catalogue/pricing_plans.json` `usage_limits`.
- **Rationale:** Keeps each public cadence record focused on its own billing price, interval, and annual commitment without mixing dual-cadence prose or expanding scope inside a targeted pricing-split fix.
- **Scope & Boundaries:** Does **not** modify `D-024`, remove or alter research evidence, expose internal research records to public bundles, or imply new legal clearance. Re-exposing literal tier limits in public `usage_limits` may be reconsidered during future commercial decision-quality work if buyer testing indicates a concrete need.

---

## D-027: Stack Builder Commercial Decision Quality (Structured Cost Impact & Alternative Comparison)
**Date:** 2 January 2027 | **Status:** Implemented, awaiting review

To improve commercial clarity for founders and procurement stakeholders without adding a second recommendation engine or inferring missing pricing:
- **Human-Readable Pricing Summaries (`src/lib/stack-builder/roadmap-generator.ts`):** `summarizeNodePricing` formats annual commitment status (`annual commitment`, `no annual commitment`, `commitment unspecified`) and comparable monthly impact (`monthly impact: +X USD/mo`) cleanly while preserving recurring-only scope notes.
- **Structured Monthly & Annualized Deltas in Decision Brief (`src/lib/stack-builder/decision-brief.ts`, `src/components/stack-builder/decision-brief-view.tsx`):** Exposes `costImpact` on each recommendation and `costDelta` on each alternative (showing signed monthly and `× 12` annualized figures strictly when `comparable === true && monthly_delta !== null`, and `Not directly comparable` / `Not quantified` otherwise) in both HTML and Markdown outputs.
- **Boundaries Unchanged:** Reuses `pricing-engine.ts` and `ClientSafeAuditSuccessResponse`, never mixes incompatible billing intervals, never infers unknown prices or usage limits, and preserves all `vendor_claimed` vs `independently_verified` distinctions.
