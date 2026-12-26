# Product Improvement Assessment and Prioritisation

**Status:** Draft for Product Owner review (no implementation performed in this task)
**Assessment date:** 2026-12-26
**Baseline:** `origin/main` @ `9d0949e2f4ef53bcec736ea3cc99b4c12e00054d` (Merge PR #88, consolidated VoC report)
**Assessment scope:** Read-only inspection of documentation, Stack Builder engine, catalogue/governance data, routes, and test posture. No application code, catalogue data, governance manifest, or production configuration was changed.
**Deliverables of this task:** This assessment document only. It is written to an isolated worktree for Product Owner review.

---

## 0. Method, evidence base, and classification legend

This assessment was produced by inspecting the repository at `origin/main` `9d0949e` in an isolated worktree (`product-assessment`). Sources inspected include `docs/PROJECT_STATUS.md`, `docs/RECOMMENDATION_ENGINE.md`, `docs/VOICE_OF_CUSTOMER_CONSOLIDATED.md`, `docs/DECISIONS.md`, `docs/INDEPENDENT_PUBLISHING_GOVERNANCE_PROPOSAL.md`, the Stack Builder engine modules, the public catalogue module and JSON datasets, the governance manifest, the build/sanitizer pipeline, the routes, and the Vitest suite.

Evidence classification follows the VoC report's taxonomy:
- **Verified** — independently confirmed from a permitted registered source.
- **Vendor-claimed** — stated by the vendor on a permitted source, not independently verified.
- **User-reported** — paraphrased from permitted practitioner discussion.
- **Unverified** — claimed by a third-party/unregistered source; not confirmable.
- **Unknown** — no evidence from permitted sources.
- **Pending approval** — evidence withheld behind an unresolved permission gate.

The assessment distinguishes **product characteristics** (catalogue/structured facts) from **buyer pain** (VoC findings). Absence of evidence is recorded as Unknown/Pending approval, not as evidence of unsuitability. No pricing, FX rate, entity, or tax/legal fact is invented.

---

## 1. Executive summary

- The product is a coherent, governance-heavy Next.js 16 B2B GTM intelligence application with six canonical categories, a deterministic Stack Builder, a comparison engine, product profiles, workflow blueprints, research, and a corrections channel. The Stack Builder is deliberately conservative: hard constraints are evaluated before scoring, unknown mandatory facts produce `requires_verification`, and pricing/FX are never fabricated.
- The **published catalogue is populated**: `src/data/catalogue/*.json` contains **19 products, 19 vendors, 131 pricing plans, 76 integrations, and 19 India-suitability records** (`catalogue_metadata.json`, generated `2026-12-21T17:29:26.227Z`). All 19 use `publication_basis: independent_factual_reporting`. `src/config/catalogue_governance.json` is v2.0.0 with `clearances: []` (legacy field-level) and 19 `product_publications` marked `approved_for_publication` under `independent_factual_reporting`, all authorized by `D-024-LEAN-20-PRODUCT-PUBLISHING`. The build/sanitizer pipeline (`src/lib/sanitizer/build_catalogue.mjs:385`) has a dedicated lean product-level publication path, so the dataset is reproducible from the manifest.
- The **documentation is not reconciled with that state**. `docs/PROJECT_STATUS.md` simultaneously says 19 products are published (line 69) and that the five public datasets remain empty (`0` records) until Wave 1 (lines 162, 174), and still lists PR #82 as "awaiting review" although it was merged as `22ff0eb`. This is the single clearest actionable finding.
- **VoC evidence is thin by design.** Only Batch 4 (HubSpot Marketing Hub, Customer.io, ActiveCampaign) has dedicated practitioner research. 17 of 20 profiled products have structured profiles but no practitioner-sentiment research. ActiveCampaign is `Pending approval` (factual storage Conditional, no Steering Committee approval). No product is declared a winner; downgrade/cancellation difficulty is Unsupported/Unknown for every product. Deliverability has no cross-product comparison evidence; the only evidence is one isolated User-reported discussion for ActiveCampaign (HN, Row 17, Factual Storage Allowed).
- **India evidence is partial and must be reconciled.** The structured catalogue records INR billing as `confirmed` for 3 products (Freshsales, Pabbly Connect, Zoho CRM) and GST invoice status as `confirmed` for 4, while the consolidated VoC report states that no product has confirmed INR billing, GST invoices, or India-specific support SLA from permitted sources. The two use different evidence standards; this needs an explicit reconciliation before any India-facing public claim.
- **Stack Builder behavior is correct but coverage-limited.** With 19 published products, the app uses published mode rather than the 6 synthetic `demo-*` fixtures (fallback only when the published set is empty). 18 of 131 plans are `Custom / quote-based` with no listed price, so they correctly resolve to `requires_verification` for budget. HubSpot Marketing Hub and ActiveCampaign are not published, so they cannot be recommended; that is consistent with governance but is a coverage gap for users.
- **Highest-value near-term actions** are low-effort, high-confidence: reconcile `PROJECT_STATUS.md`, add a build-reproducibility/drift guard for the published catalogue, make the demo-fallback/empty-catalogue state explicit in the UI, and add contract/regression tests for the build and pricing/FX invariants. The largest-impact item is evidence-gap closure (VoC for 17 products and India evidence across the catalogue), which is research-dependent and should follow, not replace, the governance-integrity work.

**Decision requested:** Product Owner review and approval of the opportunity register/prioritisation. This assessment does **not** implement any opportunity.

---

## 2. Current implementation assessment

### 2.1 Technical baseline

- Next.js 16.4.6, React 19.3.0, TypeScript strict (`noUncheckedIndexedAccess`), Tailwind CSS 4, shadcn/ui primitives, Zod 4, Vitest 5 (`package.json`). Build: `node scripts/build_catalogue_dataset.mjs && next build && node scripts/scan_production_artifacts.mjs`. Lint: `eslint`; typecheck: `tsc --noEmit`; test: `vitest run`.
- The build regenerates the public catalogue from the research corpus + governance manifest before the Next build, then scans production artifacts. This is the intended reproducibility path.
- The inspected suite contains 38 test/spec files. Tests mock the catalogue module for engine unit tests and exercise the real route/orchestrator for API contract tests. No inspected test asserts the older "published datasets are empty" invariant.

### 2.2 Module assessment

| Module / route | Current behavior | Evidence | Strengths | Gaps / risks |
|---|---|---|---|---|
| Software catalogue index `/software` | Returns 19 published products; falls back to 6 synthetic `demo-*` products only when published set is empty | `src/app/software/page.tsx:44-45`; `src/lib/data/catalogue.ts:30-32`; `src/lib/prototype/demo-catalogue.ts` (6 products) | Real published catalogue is primary; demo is isolated and clearly synthetic | Silent fallback: users see synthetic data without an explicit "demo/synthetic" state on the index |
| Product profile `/software/[slug]` | Static params from published (or demo) products; shows overview, pricing matrix, integrations, India suitability, verification/removal; demo badge when synthetic | `src/app/software/[slug]/page.tsx:28-31, 74-115` | Clear provenance/verification sections; demo vs factual badges | Profile depth depends entirely on catalogue fields; 18 quote-based plans have no price; India fields are status-based |
| Compare `/compare` | Compares up to 4 products from published or demo data | `src/app/compare/page.tsx:47-48, 88-110` | Explicit missing-data caveats; demo isolation | Comparisons inherit sparse/quote pricing; no Marketing Hub/ActiveCampaign because not published |
| Stack Builder `/stack-builder` + `POST /api/stack-builder/audit` | Stateless deterministic audit: catalog load -> hard constraints -> suitability scoring -> action resolution -> roadmap -> explanations -> client-safe projection | `src/app/stack-builder/page.tsx:27-28`; `src/lib/stack-builder/orchestrator.ts:276-470`; `src/app/api/stack-builder/audit/route.ts:91-182` | Fail-closed, deterministic, no caller overrides, safe error mapping, explicit pricing states | Coverage limited to published 19; quote-based/unknown pricing yields `requires_verification`; India evidence sparse; silent demo fallback |
| Workflow Intelligence `/workflows`, `/workflows/[slug]` | Bounded blueprint(s) + placeholder/404 handling | `docs/PROJECT_STATUS.md` (PR #67 merge) | Bounded scope; working blueprint | Not independently re-audited in this task; assessment focus is Stack Builder/catalogue |
| Research `/research`, `/corrections` | Research hub; corrections/removal channel via `mailto:` | `docs/PROJECT_STATUS.md` (PR #73) | Governance/corrections pathway exist | Not independently re-audited in this task |
| Navigation, SEO, noindex, zero-PII/tracking | `noindex, nofollow, nocache`; zero PII/accounts/payments/tracking per governance invariants | `docs/PROJECT_STATUS.md`; `src/config/catalogue_governance.json` | Strong invariants maintained | Not independently re-audited in this task |

### 2.3 Catalogue data and governance reality (verified)

- Dataset counts (verified by reading the JSONs): **19 products, 19 vendors, 131 pricing plans, 76 integrations, 19 India-suitability records**; `catalogue_metadata.json` totals match.
- All 19 products carry `publication_basis: independent_factual_reporting`. Category mix: CRM 4, Prospecting 3, Sales Engagement 2, Workflow 5, Analytics 4, Marketing Automation 1 (Customer.io).
- Published product slugs include `freshsales`, `clay`, `instantly`, `pabbly-connect`, `mixpanel`, `zoho-crm`, `apollo`, `smartlead`, `customer-io`, `make`, `hubspot-crm`, `pipedrive`, `zoominfo`, `amplitude`, `n8n`, `plausible-analytics`, `posthog`, `workato`, `zapier`. `june` (June.so, Discontinued/Acquired) is excluded by the active-only filter. `activecampaign` and `hubspot-marketing-hub` are **not** published (ActiveCampaign is Pending approval; Marketing Hub pricing is Unknown/absent from permitted sources).
- Governance manifest: `version 2.0.0`; `clearances: []`; `product_publications` length 19, all `approved_for_publication` / `independent_factual_reporting`, authorization reference `D-024-LEAN-20-PRODUCT-PUBLISHING`. The 19 include `prod_customerio` and `prod_hubspot_crm`; they exclude `prod_june` and `prod_activecampaign`.
- Build pipeline: `scripts/build_catalogue_dataset.mjs:13` calls `buildCatalogueDataset()`. `src/lib/sanitizer/build_catalogue.mjs` indexes field-level clearances (`approvedClearances`, line 120), filters active products by mandatory field approvals (step 5, line 138), and separately processes lean product-level publications (step 9b, line 385), including optional pricing/integrations/India sections only when linked evidence passes the requested basis. Restricted internal keys are stripped (line 610). The 19-product dataset is therefore reproducible from the manifest + corpus.
- Runtime read path: `src/lib/data/catalogue.ts` imports the generated JSONs directly and returns them (`getPublishedProducts`, lines 30-32). It does not re-run manifest validation at request time; it relies on the build output. This is acceptable when the build runs, but it means a directly edited/stale JSON would be served without read-time governance re-validation.

### 2.4 Pricing, India, and integration data profile

- Pricing: 113 `Publicly listed`, 18 `Custom / quote-based`; 18 plans have no `listed_price`. Billing intervals: Monthly, Annual, Usage-based, Not applicable. Billing bases: Per User/Per Seat, Per Volume/Usage Metric, Custom, Flat Rate, Per Account. This is consistent with the engine's explicit quote/unavailable/unverified states.
- India: 19 records. `legal_contracting_entity`, `inr_billing_status`, `gst_invoice_status`, `support_region`, `support_hours`, `india_data_coverage`, `data_residency_options`, and `local_availability` are populated for all 19. `inr_billing_supported` is `true` for 3 and `null` for 16; `gst_invoice_supported` is `true` for 4 and `null` for 15. INR status is `confirmed` for 3 (Freshsales, Pabbly Connect, Zoho CRM) and `unknown` for 16; GST status is `confirmed` for 4 and `unknown` for 15. The fourth GST-confirmed product is not INR-confirmed.
- Integrations: 76 records; types include Native integration, Webhook support, API access, Third-party connector, Unverified compatibility; verification statuses include Verified, Vendor-claimed, Unverified.

### 2.5 Documentation/status consistency findings (actionable)

1. `docs/PROJECT_STATUS.md:69` states 19 products are published in `src/data/catalogue/*.json`, while `:162` and `:174` state the five datasets remain empty (`0` records) until Wave 1. These cannot both be true at the baseline commit.
2. `docs/PROJECT_STATUS.md:150` describes PR #82 as "Implemented, awaiting review", but PR #82 was merged as `22ff0eb` (verified in git history; ancestor of the baseline). The status is stale.
3. `docs/PROJECT_STATUS.md` frames D-024 as "Implemented, awaiting review" on a branch, while the lean manifest (v2.0.0), `product_publications`, and the step-9b build path are present on `main` at the baseline. The governance narrative and the code/data state have diverged.
4. The "Wave 1 — first five prioritized profiles" plan is not reflected in the manifest, which lists 19 product-level approvals. This is a scope/communication ambiguity the PO should resolve.

### 2.6 Test/CI/quality posture

- Strong deterministic engine tests and API contract tests exist (caller-override rejection, validation error mapping, no sensitive path leakage, pricing/FX invariants, hard-constraint fail-closed behavior).
- The suite is compatible with the populated 19-product catalogue (engine tests mock the catalogue; route tests exercise real orchestration). The absence of a "published datasets must be empty" assertion is appropriate for the current lean-published state, but there is no inspected test that regenerates the dataset and asserts it equals the committed JSONs. That gap is Opportunity 2.

---

## 3. VoC-to-product mapping

### 3.1 Research universe and coverage

- 30-product universe: 20 profiled, 2 conditionally cleared (Lemlist, ActiveCampaign), 7 administrative factual-storage holds (LeadSquared, Lusha, Hunter.io, Saleshandy, Outreach, WebEngage, Factors.ai), 1 legally gated (Brevo). `docs/VOICE_OF_CUSTOMER_CONSOLIDATED.md:16, 34`.
- Dedicated VoC desk research exists only for Batch 4: HubSpot Marketing Hub, Customer.io, ActiveCampaign. 17 of 20 profiled products have structured profiles only (pricing, integrations, India suitability) and no practitioner-sentiment research. ActiveCampaign is `Pending approval`, not Vendor-claimed. `docs/VOICE_OF_CUSTOMER_CONSOLIDATED.md:4, 20, 34, 373`.
- `June.so` is Discontinued/Acquired and is not published. ActiveCampaign and HubSpot Marketing Hub are not in the 19-product published catalogue.
- Evidence quality is deliberately lean: only Hacker News (Row 17) and permitted vendor/docs/legal sources were used; prohibited review sites and unregistered hostnames were excluded; CRM pricing was not transferred to Marketing Hub. `docs/VOICE_OF_CUSTOMER_CONSOLIDATED.md:69-71, 375-377`.

### 3.2 Mapping table (key products)

| Product | Batch / status | VoC desk research? | Published in catalogue? | India record status | INR billing status | GST invoice status | Evidence classification | Stack Builder implication |
|---|---|---|---|---|---|---|
| Freshsales | Batch 1, profiled | No | Yes (`freshsales`) | INR/GST confirmed | Confirmed | Confirmed | Structured Vendor-claimed | Usable; pricing/India from structured data |
| Clay | Batch 1, profiled | No | Yes (`clay`) | India record present | Unknown | Unknown | Structured Vendor-claimed | Usable |
| Instantly | Batch 1, profiled | No | Yes (`instantly`) | India record present | Unknown | Unknown | Structured Vendor-claimed | Usable |
| Pabbly Connect | Batch 1, profiled | No | Yes (`pabbly-connect`) | INR/GST confirmed | Confirmed | Confirmed | Structured Vendor-claimed | Usable |
| Mixpanel | Batch 1, profiled | No | Yes (`mixpanel`) | India record present | Unknown | Unknown | Structured Vendor-claimed | Usable |
| Zoho CRM | Batch 2, profiled | No | Yes (`zoho-crm`) | INR/GST confirmed | Confirmed | Confirmed | Structured Vendor-claimed | Usable |
| Apollo.io | Batch 2, profiled | No | Yes (`apollo`) | India record present | Unknown | Unknown | Structured Vendor-claimed | Usable |
| Smartlead.ai | Batch 2, profiled | No | Yes (`smartlead`) | India record present | Unknown | Unknown | Structured Vendor-claimed | Usable |
| Customer.io | Batch 2/4, profiled + VoC | Yes (HN + vendor docs) | Yes (`customer-io`) | India status unknown (record present) | Unknown | Unknown | Vendor-claimed mechanics + User-reported complexity/integration/onboarding | Strongest evidence set; pricing/segment mechanics Vendor-claimed; India Unknown |
| Make | Batch 2/5, profiled | No | Yes (`make`) | India record present | Unknown | Unknown | Structured Vendor-claimed | Usable |
| HubSpot CRM | Batch 3, profiled | No | Yes (`hubspot-crm`) | India record present | Unknown | Unknown | Structured Vendor-claimed | Usable (CRM scope only) |
| Pipedrive | Batch 3, profiled | No | Yes (`pipedrive`) | India record present | Unknown | Unknown | Structured Vendor-claimed | Usable |
| ZoomInfo | Batch 3, profiled | No | Yes (`zoominfo`) | India record present | Unknown | Unknown | Structured Vendor-claimed (quote-based possible) | Usable; quote-based pricing -> requires verification |
| Zapier / n8n / Workato / PostHog / Amplitude / Plausible | Batch 5, profiled | No | Yes (`zapier`, `n8n`, `workato`, `posthog`, `amplitude`, `plausible-analytics`) | India records present | Unknown | Unknown | Structured Vendor-claimed | Usable |
| June.so | Profiled but Discontinued/Acquired | No | No (excluded) | n/a | n/a | n/a | Historical only | Not eligible |
| HubSpot Marketing Hub | Batch 4 conditional | Yes (HN) | No | Unknown | Unknown | Unknown | HN User-reported; Marketing Hub pricing Unknown | Cannot recommend (not published) |
| ActiveCampaign | Batch 4 conditional | Yes (HN) | No | Unknown / Pending approval | Unknown | Unknown | Pending approval (factual storage Conditional) | Cannot recommend (not published) |
| Lemlist | Batch 4 conditional | No | No | n/a | n/a | n/a | Conditional/not profiled | Not eligible |
| LeadSquared, Lusha, Hunter.io, Saleshandy, Outreach, WebEngage, Factors.ai | Holds | No | No | n/a | n/a | n/a | Administrative holds | Not eligible |
| Brevo | Legally gated | No | No | n/a | n/a | n/a | Terms restrictions | Not eligible |

### 3.3 What the VoC evidence does and does not support

- **Supported:** Customer.io pricing/segment mechanics and billing model (Vendor-claimed, eligible); HubSpot platform API rate limits and general support tiers/India TDS/entity/governing law (Vendor-claimed); workflow complexity, onboarding burden, and some integration friction as User-reported (HN) for Batch 4 products.
- **Not supported / Unknown:** downgrade/cancellation difficulty, agency suitability, reporting gaps, and support-quality pain for any product; cross-product deliverability comparisons (no comparison evidence exists). ActiveCampaign alone has one isolated User-reported deliverability discussion (HN, Row 17); this is not generalisable to other products. Tier-gating buyer pain is hypothesis-only except Customer.io mechanics (Vendor-claimed, pain not established).
- **No winner:** several dimensions are Unknown/Pending approval; the report deliberately does not pick a winner. `docs/VOICE_OF_CUSTOMER_CONSOLIDATED.md:20-26, 98, 120, 142`.
- **Limitations:** HN skews technical/early-stage; 17 products lack sentiment; ActiveCampaign is gated; absence of evidence is not absence of the problem; no Product Owner first-hand observations were claimed. `docs/VOICE_OF_CUSTOMER_CONSOLIDATED.md:305-317`.

### 3.4 Catalogue-vs-VoC reconciliation notes

- **India confirmation counts:** the catalogue records 3 INR-confirmed and 4 GST-confirmed products, whereas the VoC report states no product has confirmed INR/GST/SLA from permitted sources. These are different evidence standards (structured vendor-claimed data vs VoC permitted-source verification). Before public India claims, reconcile which products are defensible and under which label.
- **Quote-based plans:** 18/131 plans are `Custom / quote-based` with no listed price. They are correctly excluded from numeric comparison and should surface as `requires_verification`, not zero or invented prices.
- **Scope separation:** HubSpot CRM pricing must not be transferred to HubSpot Marketing Hub; Marketing Hub pricing/segmentation/campaign tier-gating remain Unknown. `docs/VOICE_OF_CUSTOMER_CONSOLIDATED.md:375-377`.

---

## 4. Opportunity register (10 items)

| ID | Opportunity | Evidence basis | Type | Effort | Impact | Confidence | Dependencies |
|---|---|---|---|---|---|---|---|
| OP-1 | Reconcile `docs/PROJECT_STATUS.md` with actual baseline: 19 published products, manifest v2.0.0 + 19 product_publications, PR #82 merged (`22ff0eb`), PR #83 (`c01ff1c`), PR #88 (`9d0949e`); resolve "first five" vs 19 scope. Also reconcile stale D-023 "datasets remain empty until Wave 1" language in `docs/ROADMAP.md:73` and the "Required Follow-up" in `docs/DECISIONS.md:188` with the D-024 publication reality (19 published) | `docs/PROJECT_STATUS.md:69,150,156,162,174`; `docs/ROADMAP.md:73`; `docs/DECISIONS.md:188`; manifest; git history | Documentation/governance | S | High (prevents wrong next actions) | High | None |
| OP-2 | Add build-reproducibility/drift guard: regenerate catalogue to a temp dir from manifest+corpus and diff against committed JSONs; fail CI on mismatch; verify empty manifest yields empty dataset and lean publication yields expected counts | `scripts/build_catalogue_dataset.mjs:13`; `src/lib/sanitizer/build_catalogue.mjs:120,138,385,610`; `src/lib/data/catalogue.ts:19-32` | Engineering/governance | S–M | High (prevents stale/edited JSON drift) | High | CI access; deterministic build |
| OP-3 | Make demo/empty-catalogue state explicit: show "demo/synthetic" or "no published products" state in UI; avoid silently mixing demo and published | `src/app/software/page.tsx:44-45`; `src/app/compare/page.tsx:47-48`; `src/app/stack-builder/page.tsx:27-28`; `src/app/software/[slug]/page.tsx:74-82` | UX/transparency | S | Medium–High (trust) | High | None |
| OP-4 | Strengthen Stack Builder "requires verification" UX for quote-based/plan-ambiguous/India-gap cases; surface why a candidate is unverified (missing price, plan ambiguity, FX missing, commitment unknown, integration unverified) without changing fail-closed logic | `src/lib/stack-builder/hard-constraints.ts:137-178,244-259`; `src/lib/stack-builder/suitability-scoring.ts:247-253`; `src/lib/stack-builder/pricing-engine.ts:21-27,719-892`; `src/lib/stack-builder/explanation-generator.ts:944+` | Engine/UX | S–M | Medium–High (usability of correct behavior) | High | OP-2/OP-3 optional |
| OP-5 | Evidence-gap closure: VoC desk research for the 17 profiled products without practitioner sentiment, using permitted sources and the Batch 4 methodology/audit | `docs/VOICE_OF_CUSTOMER_CONSOLIDATED.md:4,34,300-301,313` | Research/content | L (High effort) | High (reduces Unknown/hypothesis) | Medium (research dependent) | Permitted-source availability; review/audit |
| OP-6 | Evidence-gap closure: India-specific evidence across the catalogue; reconcile catalogue confirmations (3 INR/4 GST) with VoC standards; resolve/keep gated ActiveCampaign; do not publish until permitted | `docs/VOICE_OF_CUSTOMER_CONSOLIDATED.md:228-269,371-381`; `src/data/catalogue/india_suitability.json`; manifest | Research/governance | L (High effort) | High (India is a core positioning claim) | Medium (approval/source dependent) | OP-1; governance decisions; possible approvals |
| OP-7 | Resolve/document the ActiveCampaign factual-storage gate: obtain Steering Committee approval or formally retain it as a persistent gate; do not publish vendor facts until approved | `docs/VOICE_OF_CUSTOMER_CONSOLIDATED.md:20,371-373,387`; manifest (ActiveCampaign absent) | Governance decision | S | Medium (unblocks one conditional product) | High | PO/Steering Committee decision |
| OP-8 | Enforce CRM-vs-Marketing-Hub scope separation in catalogue/comparison/Stack Builder copy and data; keep Marketing Hub pricing/tier-gating Unknown unless Marketing Hub-specific permitted evidence exists | `docs/VOICE_OF_CUSTOMER_CONSOLIDATED.md:375-377,389`; `docs/RECOMMENDATION_ENGINE.md:41-52` | Content/engine correctness | S | Medium (prevents scope errors) | High | None |
| OP-9 | Research downgrade/cancellation difficulty and deliverability from permitted sources; encode only if evidenced, otherwise keep Unknown and exclude from risk factors | `docs/VOICE_OF_CUSTOMER_CONSOLIDATED.md:98,142,288-299,317` | Research/content | M | Medium (fills two Unknown dimensions) | Low–Medium (source dependent) | Permitted-source availability |
| OP-10 | Add contract/regression tests: build determinism/empty/lean cases; pricing no-FX/no-fabrication invariants; hard-constraint fail-closed; scoring completeness threshold; API override rejection (some exist; extend for build/catalogue drift) | `src/lib/stack-builder/pricing-engine.ts`; `hard-constraints.ts`; `suitability-scoring.ts`; `src/app/api/stack-builder/audit/route.ts`; test suite (38 files) | Engineering/test | S–M | High (protects invariants) | High | OP-2 |
| OP-11 | Workflow blueprint acceptance-criteria gap: `docs/PRODUCT_REQUIREMENTS.md:104` requires five workflow blueprints while `docs/ROADMAP.md:97` records one synthetic blueprint delivered and four deferred. Verify/deliver the remaining blueprints or obtain a Product Owner decision to narrow the acceptance criterion; validate before further workflow expansion | `docs/PRODUCT_REQUIREMENTS.md:104`; `docs/ROADMAP.md:97`; `src/app/workflows/` | Product/acceptance | M | Medium (closes a stated acceptance gap) | Medium | PO decision on scope; validation |
| OP-12 | Buyer-validation risk: `docs/VALIDATION_PLAN.md:72-87` targets 15–20 interviews, 5 concierge reports, 5 design partners, 50 stack-builder sessions and 2 paid pilots; none are evidenced as complete. Desk research is not a substitute for primary buyer validation. Record as an unaddressed risk to the 28 Dec 2026 beta target without reinstating interviews as a mandatory current milestone (buyer validation remains deferred by Product Owner decision) | `docs/VALIDATION_PLAN.md:72-87`; `docs/ROADMAP.md` (Accelerated Public Beta Plan) | Validation/risk | — | Medium (risk transparency) | High | PO decision; time-boxed beta |

---

## 5. Prioritisation

Scoring: Impact (1–5), Confidence (1–5), Effort (S/M/L), plus dependency/undoability. Priority is a judgment, not a formula output.

| Rank | Opportunity | Wave | Rationale |
|---|---|---|---|
| 1 | OP-1 Documentation reconciliation | 0 (now) | Low effort, removes a direct source of wrong decisions; high confidence. |
| 2 | OP-2 Build reproducibility/drift guard | 0 (now) | Low–medium effort, high confidence; protects the governance guarantee that the served catalogue equals the approved manifest output. |
| 3 | OP-3 Explicit demo/empty state | 0–1 | Low effort, high confidence; improves trust and prevents misinterpretation of synthetic data. |
| 4 | OP-10 Extended contract/regression tests | 0–1 | Low–medium effort, high confidence; locks in invariants before further changes. |
| 5 | OP-4 `requires_verification` UX | 1 | Low–medium effort; improves usability of existing correct behavior; depends on OP-2/OP-3 for a coherent state model. |
| 6 | OP-8 CRM/Marketing Hub scope separation | 1 | Low effort, high confidence; prevents a known class of factual error. |
| 7 | OP-7 ActiveCampaign gate decision | Gated | Low technical effort, but requires a PO/Steering Committee decision; do not publish until resolved. |
| 8 | OP-6 India evidence reconciliation/closure | 2 (research) | High impact, high effort, source/approval dependent; should follow governance integrity. |
| 9 | OP-5 VoC desk research for 17 products | 2 (research) | High impact, high effort; largest evidence gap but research-dependent. |
| 10 | OP-9 Downgrade/deliverability research | 3 (research) | Medium impact, source-dependent; deprioritise until OP-5/OP-6 methodology is proven. |

**Sequencing principle:** fix governance integrity and transparency first (OP-1/2/3/10), then engine/UX correctness and scope hygiene (OP-4/8), then gated decisions (OP-7), then research-dependent evidence expansion (OP-6/5/9). This avoids spending research effort on a catalogue/status model that may still change.

**Validation risk note (M3):** Buyer interviews, concierge validation and design-partner validation have not been completed; desk research (Batch 4 HN/vendor/docs) is not a substitute for primary buyer validation. This is recorded as an unaddressed risk to the 28 Dec 2026 beta target. Buyer validation remains deferred by Product Owner decision and is not reinstated as a mandatory current milestone; the beta is not claimed to be buyer-validated. See OP-12.

**Not recommended now:** broad new capabilities, additional products, or LLM-driven "improvements" that bypass determinism; these are deferred/rejected below.

---

## 6. Stack Builder assessment

### 6.1 Architecture and data flow

`POST /api/stack-builder/audit` -> `StackBuilderOrchestrationRequestSchema` (strict) -> `runStackAuditWorkflow` (`src/lib/stack-builder/orchestrator.ts:276`) -> deterministic audit (`runDeterministicAudit`, engine `0.2.0-deterministic-phase4.2`) -> action resolution (`resolveStackActions`) -> optimization roadmap (`generateOptimizationRoadmap`) -> per-action explanations (`buildActionExplanation`, generator `0.4.0-phase4.4-explanation`) -> client-safe projection. The orchestrator is stateless and stores engine/catalogue/scoring/roadmap versions in `execution_metadata`. It rejects caller-supplied candidate/evidence/pricing/integration override keys (`FORBIDDEN_CALLER_OVERRIDE_KEYS`, orchestrator.ts:50-57) and normalizes quantity-context keys case-insensitively.

### 6.2 Hard constraints (fail-closed, before scoring)

`evaluateCandidateHardConstraints` (`hard-constraints.ts:112`) evaluates budget ceiling, commitment tolerance, and mandatory integrations before suitability scoring. Strict boundaries:
- Currency must match explicitly; mismatch/missing -> `requires_verification` (no FX invention) (lines 142-147).
- Missing interval/basis, non-monthly intervals, usage-based pricing, unconfirmed seat/account totals, quote/custom/unlisted status, and multiple/ambiguous plans -> `requires_verification` (lines 137-178).
- Seat pricing requires confirmed licensed seats (team size is not assumed); account pricing requires confirmation the amount is the total recurring charge; flat compares only when a comparable recurring total exists (lines 179-221).
- Commitment: true annual + monthly-required -> fail; false -> pass; unknown -> `requires_verification` (lines 242-259).
- Mandatory integrations use mechanism/plan/directionality/trigger evaluation; hard incompatibility -> fail, unverified/missing -> `requires_verification` (lines 270-323).
- Overall: any fail -> `fail`; else any unverified -> `requires_verification`; else `pass` (lines 328-338).

This is faithful to `docs/RECOMMENDATION_ENGINE.md:41-52`.

### 6.3 Suitability scoring

Weights are Functional 30, Integration 25, Budget 20, Stage 15, India 10 (sum 100), version `v1.0.0-phase4.2` (`suitability-scoring.ts:9`). Dimensions with insufficient evidence contribute to neither numerator nor denominator; weights are renormalized over verified dimensions (lines 220-236). Status: hard failure -> `ineligible`; no usable dimensions or completeness < 0.40 -> `requires_verification`; else `evaluated` (lines 247-253). Ranking: evaluated > requires_verification > ineligible, then weighted total, scored-dimension count, slug (lines 293-324). This implements the spec's "unknown mandatory fact -> requires verification" and "do not claim confirmed eligibility" (`docs/RECOMMENDATION_ENGINE.md:52`).

### 6.4 Pricing engine

`evaluatePricingRecord` (`pricing-engine.ts:421`) preserves original currency/interval/basis and returns explicit states: `quantified_comparable`, `free`, `quote_required`, `unavailable`, `unverified` (lines 21-27). It never invents a price or FX rate: FX conversion requires an explicit, validated, sourced rate with timestamp (lines 285-356); non-recurring fees are excluded from recurring totals (lines 391-415); annual-to-monthly amortization is off unless explicitly allowed and only for true annual totals (lines 796-813); tax is not inferred (lines 591-595, 860-869). Aggregation produces a comparable total only when all items are quantified and currency/interval comparable, otherwise `is_complete: false` with reasons (lines 851-891). Cost impact deltas and summaries refuse misleading numbers across unpriced/incomparable items (lines 899-1027).

### 6.5 Explanations and rejected alternatives

`buildActionExplanation` (`explanation-generator.ts:944`) is schema-validated and includes problem addressed, audit summary, supporting evidence, rationale, pricing/integration implications, known limitations, and rejected alternatives with reason codes (`hard_constraint_failure`, `plan_dependency_unmet`, `pricing_uncomparable_or_over_budget`, `insufficient_evidence`, `lower_suitability_score`, `missing_capability_coverage`). Rejections are collected deterministically (lines 579-933), including cumulative-budget suppression when the baseline is incomparable. This satisfies the explainability requirements in `docs/RECOMMENDATION_ENGINE.md:67-87`.

### 6.6 API/route and error handling

The route uses the Node runtime, enforces a strict schema, maps validation errors to HTTP 400 with sanitized paths/messages, maps invariant/internal errors to generic HTTP 500 without leaking paths/schema details, sets `Cache-Control: no-store`, and projects to a client-safe schema (`src/app/api/stack-builder/audit/route.ts:14,91-182`). This is a strength: it prevents caller override and information leakage.

### 6.7 Catalogue integration and coverage

With 19 published products, the Stack Builder uses published mode (`src/app/stack-builder/page.tsx:27-28`); the 6 synthetic `demo-*` products are used only when the published set is empty. Coverage limits:
- No HubSpot Marketing Hub or ActiveCampaign (not published), so Marketing Hub-specific/queued recommendations are absent.
- 18 quote-based plans with no listed price resolve to `requires_verification` for budget; this is correct but reduces actionable recommendations for those products.
- India evidence is sparse for many products; the 10% India weight plus the 0.40 completeness threshold often yields `requires_verification` rather than a firm India-adjusted score. This is fail-closed by design, but it means India differentiation is weak until evidence improves (OP-6).
- `src/lib/data/catalogue.ts` trusts build output at read time; a stale/edited JSON would be served without re-validation (OP-2).

### 6.8 Strengths, gaps, and risks

**Strengths:** deterministic and reproducible; hard constraints before scoring; explicit unknown/quote/unavailable/unverified states; no price/FX fabrication; caller override rejection; safe error mapping; explanations with rejected alternatives and limitations; demo isolation.
**Gaps:** silent demo fallback; no explicit published-vs-demo state to users; sparse India evidence; 18 quote-based plans; no Marketing Hub/ActiveCampaign coverage; read-time trust in build output; some UX clarity for `requires_verification` reasons.
**Risks:** if the build/regeneration path is skipped or the committed JSON drifts, the served catalogue may not match the approved manifest (mitigate with OP-2). If research/evidence is added without re-running the build/audit, scores could change (mitigate with versioned build + OP-10).

---

## 7. India-specific considerations

### 7.1 What the structured catalogue records

19 India-suitability records exist. All have a `legal_contracting_entity`, `inr_billing_status`, `gst_invoice_status`, `support_region`, `support_hours`, `india_data_coverage`, `data_residency_options`, and `local_availability`. INR status is `confirmed` for 3 (Freshsales, Pabbly Connect, Zoho CRM) and `unknown` for 16; GST status is `confirmed` for 4 and `unknown` for 15. `inr_billing_supported` is `true` for 3/`null` for 16; `gst_invoice_supported` is `true` for 4/`null` for 15. Support regions include India/APAC, global, and "not publicly documented" variants.

### 7.2 What the VoC report concludes (and the reconciliation need)

The consolidated VoC report finds: only HubSpot has partial India evidence from `legal.hubspot.com` (TDS 10% under 194J, Form 16A, contractual-terms entity HubSpot India Private Limited, Indian-law governing, EST general support hours — no India-specific SLA); Customer.io and ActiveCampaign are Unknown/Pending approval; no product has confirmed INR billing, GST invoice delivery, or India-specific support SLA from a registered hostname with Factual Storage = Allowed; and a USD-billing vendor without public GST invoices is not automatically unsuitable. `docs/VOICE_OF_CUSTOMER_CONSOLIDATED.md:228-269, 371-381`.

**Reconciliation need:** the catalogue's 3 INR-confirmed / 4 GST-confirmed records use a structured "confirmed" status that may reflect vendor-claimed eligible-source data, while the VoC report applies a stricter permitted-source/independent verification standard. Before any public India claim, the PO/PO-research owner should decide the authoritative evidence standard and reconcile the two. This is a documentation/governance finding, not a determination that either is wrong.

### 7.3 Stack Builder India handling

India is 10% of the suitability score. Insufficient/sparse evidence does not contribute to the weighted total; if overall completeness < 0.40 the candidate is `requires_verification` (suitability-scoring.ts:247-253). The engine does not mark a product "weak" solely for USD billing or missing GST invoices; unknown India dimensions should surface as verification needs. Hard constraints treat unknown mandatory geography/data-coverage facts as `requires_verification` per the spec (`docs/RECOMMENDATION_ENGINE.md:41-52`). No tax or legal advice is provided.

### 7.4 India considerations for product improvement

- Reconcile evidence standards and counts (OP-1/OP-6); decide which products are defensible as INR/GST-confirmed and under which label.
- Close India evidence gaps: INR billing, GST invoices/e-invoicing (IRN/QR), Indian support hours/SLA, data residency, contracting counterparty, invoice issuer, forex/INR experience, TDS treatment. Most are Unknown in the VoC report; the catalogue has region/coverage fields but not all are confirmed.
- Keep ActiveCampaign gated until approval; do not infer India suitability from its absence.
- Consider explicit "India readiness" data quality metrics (confirmed vs unknown vs pending) rather than binary suitability.
- Preserve the rule: USD billing without public GST invoices is a business consideration, not a vendor-confirmed unsuitability fact; absence of evidence is not unsuitability.

### 7.5 Explicit non-claims

No tax, legal, accounting, or forex advice is provided. No product is declared unsuitable for India. No INR/GST figure is fabricated. No claim is made that a product supports India data residency unless the structured data/evidence supports it.

---

## 8. Deferred / rejected opportunities

**Deferred (not now):**
- Downgrade/cancellation difficulty research and any risk factor until permitted evidence exists (`docs/VOICE_OF_CUSTOMER_CONSOLIDATED.md:288, 298`).
- Deliverability comparisons until permitted evidence exists (`:299, 317`).
- VoC desk research for the 17 products and India evidence expansion are deferred behind OP-1/OP-2/OP-3 governance-integrity work (they are high-value but research-dependent).
- Held/gated products (LeadSquared, Lusha, Hunter.io, Saleshandy, Outreach, WebEngage, Factors.ai, Brevo) remain ineligible pending permissions/legal review.
- Custom domain (`geekygadgets.in`), DNS, WordPress retirement, and production configuration changes remain unauthorized/deferred per governance invariants.
- Stage 2 external routing, Stage 3 counsel engagement, and Stage 4 vendor outreach remain deferred (D-018–D-020).

**Rejected (do not do):**
- Any LLM/algorithmic output that overrides deterministic selection, scoring, or pricing (violates `docs/RECOMMENDATION_ENGINE.md:115-122`).
- Fabricating prices, FX rates, entity names, tax treatment, or India suitability (violates zero-pricing-fabrication and evidence-before-claims).
- Using prohibited review sites (G2, Capterra, TrustRadius, Trustpilot, Software Advice, BBB) or unregistered hostnames.
- Serving synthetic `demo-*` data as if it were published catalogue data, or mixing demo/published without an explicit state.
- Treating USD billing or missing GST invoices as proof of India unsuitability.
- Modifying the consolidated VoC report, governance manifest, or catalogue data as part of this assessment task (out of scope; would require a separate reviewed change).

---

## 9. Implementation sequence (proposed; not executed)

This sequence is a proposal for PO approval. No code/catalogue/governance/production change is made by this assessment.

**Wave 0 — Governance integrity and transparency (low risk, high confidence)**
1. OP-1: Reconcile `docs/PROJECT_STATUS.md` (and any affected roadmap/status docs) with the baseline: 19 published, manifest v2.0.0 + 19 product_publications, PR #82/#83/#88 merged, resolve first-five vs 19.
2. OP-2: Add a CI check that regenerates the catalogue from manifest+corpus and diffs committed JSONs; assert empty manifest -> empty dataset and lean publication -> expected counts; fail on drift. Keep all gates.
3. OP-3: Make published vs demo/empty state explicit in `/software`, `/compare`, `/stack-builder`, and `/software/[slug]`.
4. OP-10: Add contract/regression tests for build determinism/empty/lean, pricing no-FX/no-fabrication, hard-constraint fail-closed, scoring completeness, and API override rejection (extend existing coverage).
- Gate: CI green; no behavior change to published recommendations; review by PO/QA.

**Wave 1 — Engine/UX correctness and scope hygiene**
5. OP-4: Improve `requires_verification` UX with specific reasons (missing price, plan ambiguity, FX missing, commitment unknown, integration unverified, India gap), without changing fail-closed logic.
6. OP-8: Enforce CRM-vs-Marketing-Hub scope separation in data/copy/UI; keep Marketing Hub Unknown unless permitted evidence exists.
- Gate: deterministic outputs unchanged for existing fixtures; tests pass; no new claims.

**Wave 2 — Gated decision**
7. OP-7: PO/Steering Committee decision on ActiveCampaign factual storage: approve (then verify separately) or retain as a persistent gate. Do not publish vendor facts until resolved.
- Gate: documented decision; if approved, separate verification/retention; if not, persistent-gate note.

**Wave 3 — Research-dependent evidence expansion**
8. OP-6: India evidence reconciliation/closure (source/approval dependent), then OP-5 VoC desk research for 17 products using the Batch 4 methodology/audit.
9. OP-9: Downgrade/deliverability research only after the OP-5 methodology is proven; encode only if evidenced.
- Gate: evidence audit per item; classification labels; no publication beyond permitted scope; update status docs.

**Cross-cutting:** every change keeps `clearances`/publication approvals intact, preserves zero PII/tracking/noindex, and requires a separate reviewed PR with CI/Vercel verification. Production changes require PO approval.

---

## 10. Open Product Owner questions

1. Is the intended published scope all 19 products (current manifest), or only the "first five prioritized profiles" from the Wave 1 plan? Reconcile `docs/PROJECT_STATUS.md:161` vs the manifest's 19.
2. Should `docs/PROJECT_STATUS.md` be updated to reflect the baseline (19 published, manifest v2.0.0, PR #82/#83/#88 merged, D-024 implemented on main)? Who owns that reconciliation?
3. Do you want this assessment to proceed to detailed implementation proposals per opportunity, or remain assessment-only for this cycle?
4. ActiveCampaign factual storage: approve, keep gated, or formally document as a persistent gate? If approved, who performs the separate verification/retention?
5. Should Stack Builder use the published 19-product catalogue by default when present (current behavior), or require an explicit mode selection? Should synthetic demo data ever be user-facing, or internal/test only?
6. What is the authoritative India evidence standard — structured vendor-claimed "confirmed" or the stricter VoC permitted-source standard? How should the 3 INR/4 GST confirmations be labeled publicly?
7. For the next cycle, do you prioritise governance-integrity/engine hardening (OP-1/2/3/10, then OP-4/8) or research evidence expansion (OP-6/5/9)?
8. Are there permitted sources or constraints for India-specific and downgrade/deliverability research that we should use, and is any vendor outreach permitted now (Stage 4 remains deferred)?
9. Are there any products/segments you want prioritised for the next published-wave or research batch beyond the existing prioritization?
10. Any constraint on timing before the 28 December 2026 beta/roadmap milestone that should influence this sequence?

---

## Appendix A: Evidence index (key items)

- `docs/PROJECT_STATUS.md`: `:69` (19 published), `:150` (PR #82 awaiting review — stale), `:156` (PR #81/#83 post-merge), `:162` (datasets empty — contradicts :69), `:174` (datasets empty — contradicts :69).
- `docs/VOICE_OF_CUSTOMER_CONSOLIDATED.md`: `:16` (30-product coverage), `:20-26` (no winner; ActiveCampaign pending), `:98,120,142` (Unknown/unsupported syntheses), `:228-269` (India), `:277-284` (Stack Builder implications), `:300-301` (backlog), `:305-317` (limitations), `:371-381` (ActiveCampaign gate/India entity accuracy).
- `docs/RECOMMENDATION_ENGINE.md`: `:41-52` (hard constraints/unknown), `:54-65` (weights), `:67-87` (explainability/cost), `:115-135` (determinism/tests).
- `src/lib/stack-builder/hard-constraints.ts`: `:112` (entry), `:137-178` (budget/ambiguity/currency/interval/basis/usage/seat/account), `:242-259` (commitment), `:270-323` (integrations), `:328-338` (overall).
- `src/lib/stack-builder/suitability-scoring.ts`: `:9` (version), `:163-282` (scoring/renormalization/status), `:293-324` (ranking).
- `src/lib/stack-builder/orchestrator.ts`: `:46` (version), `:50-57` (forbidden overrides), `:276-470` (workflow/errors).
- `src/lib/stack-builder/pricing-engine.ts`: `:21-27` (states), `:285-356` (FX), `:421-627` (record evaluation), `:719-892` (aggregation), `:899-1027` (delta/summary).
- `src/lib/stack-builder/explanation-generator.ts`: `:49` (version), `:579-933` (rejected alternatives), `:944+` (build explanation).
- `src/lib/stack-builder/catalog-provider.ts`: `:18` (modes), `:40-64` (resolution).
- `src/lib/data/catalogue.ts`: `:19-32` (imports/getPublishedProducts).
- `src/lib/sanitizer/build_catalogue.mjs`: `:120` (clearances index), `:138` (step 5), `:385-610` (lean product_publications path), `:610` (restricted keys).
- `scripts/build_catalogue_dataset.mjs`: `:13` (build call).
- `src/app/stack-builder/page.tsx`: `:27-28` (published/demo selection).
- `src/app/software/page.tsx`: `:44-45`; `src/app/compare/page.tsx`: `:47-48`; `src/app/software/[slug]/page.tsx`: `:28-31,74-115`.
- `src/app/api/stack-builder/audit/route.ts`: `:14` (runtime), `:91-182` (POST/validation/projection/errors).
- `src/config/catalogue_governance.json`: v2.0.0, `clearances: []`, 19 `product_publications`.
- `src/data/catalogue/*.json`: 19/19/131/76/19; metadata `generated_at 2026-12-21T17:29:26.227Z`.
- `package.json`: scripts/versions (Next 16.4.6, React 19.3.0, Vitest 5, Zod 4, axe-core/playwright).

## Appendix B: Verification performed

- Confirmed worktree at detached `9d0949e` (origin/main) with clean status.
- Confirmed dataset counts and governance manifest contents; confirmed build pipeline lean path and field-level path; confirmed active-only filtering (June.so excluded) and demo isolation (6 synthetic products).
- Confirmed PR #82 merge commit `22ff0eb` exists in history (stale PROJECT_STATUS claim).
- Inspected engine modules, routes, API contract, and test files; did not modify code, data, governance, or production.

*End of assessment. Awaiting Product Owner review and decision.*
