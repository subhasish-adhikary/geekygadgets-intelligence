# Capability Taxonomy Traceability

**Status:** PR 1B-pre. Descriptive `primary_use_cases` are not promoted to verified evidence. ID-based matching is not yet implemented.

## Evidence and coverage semantics

- Catalogue `primary_use_cases` are descriptive marketing/use-case text. They are NOT capability claims and are never promoted into verified coverage.
- Verified coverage requires explicit, source-backed capability evidence. The audit engine builds its trusted evidence map empty (Layer 4) and does not treat caller-supplied `verifiedEvidenceBySlug` as trusted.
- `unknown` means no verified evidence is available (missing/insufficient record, or no explicit absence). It is not a negative claim and is distinct from `not_covered`.
- `unverified` means only an unverified user-reported claim exists; it cannot establish coverage.
- `not_covered` is produced only when a valid evidence record explicitly establishes absence.
- `partially_covered` requires partial verified evidence; `covered` requires sufficient verified evidence.
- The five coverage statuses are `covered`, `partially_covered`, `not_covered`, `unverified`, and `unknown`.
- The new `capability-evidence.ts` model (`ProductCapabilityEvidence`, per-claim verification status, canonical `capability_id`) is defined but not yet wired into the coverage engine. Current coverage still consumes the legacy free-form `VerifiedProductEvidence` shape. Canonical ID-based matching and safe honoring of caller-supplied evidence are subsequent work; no unsafe adapter, cast, or public bypass is introduced.

| Canonical ID | Display label | Source/evidence | Status | Notes |
|---|---|---|---|---|
| crm.pipeline | CRM pipeline | GtmCategory `CRM and Revenue Operations`; presets use capability strings | partially supported | Category-level evidence only; no product-level verified claim yet |
| crm.contact_management | CRM contact management | Category + preset capability strings | partially supported | No product-level verified claim yet |
| crm.deal_management | CRM deal management | Category + preset capability strings | partially supported | No product-level verified claim yet |
| sales.email_sequencing | Sales email sequencing | Category `Sales Engagement and Outbound` + presets | partially supported | No product-level verified claim yet |
| sales.outbound | Sales outbound | Category + presets | partially supported | No product-level verified claim yet |
| prospecting.contact_enrichment | Prospecting contact enrichment | Category `Prospecting and Enrichment` + presets | partially supported | No product-level verified claim yet |
| prospecting.firmographic | Prospecting firmographic | Category + presets | partially supported | No product-level verified claim yet |
| marketing.email_automation | Marketing email automation | Category `Marketing Automation and ABM` + presets | partially supported | No product-level verified claim yet |
| marketing.abm | Marketing ABM | Category + presets | partially supported | No product-level verified claim yet |
| automation.workflow_execution | Workflow automation execution | Category `Workflow Automation` + presets | partially supported | No product-level verified claim yet |
| automation.webhook | Automation webhook | Category + presets | partially supported | Generic webhook mention is not proof of a specific automation capability |
| analytics.funnel_analysis | Analytics funnel analysis | Category `Analytics and Attribution` + presets | partially supported | No product-level verified claim yet |
| analytics.attribution | Analytics attribution | Category + presets | partially supported | No product-level verified claim yet |
| analytics.product | Product analytics | Category + presets | partially supported | Generic analytics mention is not proof of product analytics |
| integration.api_access | API access | Preset/integration specs mention API | partially supported | Generic API mention is not proof of a specific integration capability |
| integration.webhook | Webhook integration | Preset/integration specs mention webhooks | partially supported | Generic webhook mention is not proof |
| integration.ipaas | iPaaS integration | Preset/integration specs | partially supported | Generic integration mention is not proof |

All 17 IDs are category/preset-level scaffolding. None is yet backed by product-level verified capability claims. Product-level support remains unknown until PR 1B mapping. No aliases created.
