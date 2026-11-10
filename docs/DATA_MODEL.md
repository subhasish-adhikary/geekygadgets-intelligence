# Data Model

**Status:** Logical model for MVP. Physical schema and migrations follow framework/database selection.

## Principles

- Product facts are separate from editorial descriptions.
- Pricing plans are separate from products.
- Integrations are structured relationships.
- Evidence is stored at claim/fact level where practical.
- Unknown, unavailable, not applicable, and unverified are distinct.
- Historical pricing is retained rather than silently overwritten.
- Vendor-submitted data is distinguishable from independently verified data.

## Core entities

### vendors
`id, name, website_url, headquarters_country, company_type, vendor_description, support_regions, status, created_at, updated_at`

### products
`id, vendor_id, name, slug, product_url, category_id, short_description, primary_use_case, target_segments, deployment_options, api_status, free_plan_status, india_market_fit_status, editorial_status, created_at, updated_at`

### categories
`id, name, slug, parent_category_id, description, display_order, active`

### capabilities
`id, name, slug, description`

### product_capabilities
`product_id, capability_id, support_status, plan_dependency, evidence_id, notes`

### pricing_plans
`id, product_id, plan_name, billing_currency, listed_price, billing_period, billing_basis, minimum_seats, usage_allowance, annual_commitment, trial_status, free_tier_status, tax_treatment, effective_from, effective_to, verification_status, created_at, updated_at`

Store exact numeric prices with explicit currency and billing basis. A converted INR estimate must never masquerade as a vendor-listed INR price.

### integrations
`id, name, vendor_name, integration_type, documentation_url`

### product_integrations
`source_product_id, target_integration_id, integration_type, directionality, plan_dependency, verification_status, evidence_id, notes`

### use_cases
`id, name, slug, description, buyer_problem`

### product_use_cases
`product_id, use_case_id, suitability, rationale, evidence_id`

### evidence_sources
`id, source_type, source_name, source_url, accessed_at, publication_date, archived_reference, methodology, notes`

### fact_evidence
`id, entity_type, entity_id, field_name, evidence_source_id, verification_status, verified_at, verified_by, confidence, notes`

### product_reviews
`id, product_id, review_title, methodology, tested_plan, tested_at, strengths, limitations, verdict, author, editorial_status`

### workflows
`id, name, slug, problem, expected_outcome, complexity, estimated_setup_time, status, last_reviewed_at`

### workflow_steps
`id, workflow_id, sequence, step_name, description, product_id, input_requirements, output_description, failure_modes`

### stack_blueprints
`id, name, slug, target_segment, company_stage, gtm_motion, budget_currency, budget_min, budget_max, rationale, status`

### stack_blueprint_items
`id, stack_blueprint_id, product_id, role_in_stack, required_capability, plan_id, sequence, rationale, estimated_monthly_cost, cost_assumptions`

### recommendation_runs
`id, input_snapshot, data_version, engine_version, created_at, anonymous_session_id` (optional and privacy-reviewed)

### recommendation_items
`id, recommendation_run_id, product_id, plan_id, suitability_score, selected, explanation, estimated_monthly_cost, constraint_results`

## Data status conventions

Do not overload booleans to represent uncertainty.

For example, GST invoice availability should support:
- confirmed_available
- confirmed_unavailable
- vendor_claimed
- unknown
- not_applicable

Integration status should distinguish native integrations from API access and third-party connectors.

## Pricing representation

Retain original amount, currency, billing interval, billing basis, minimum commitment/seats, usage limits, plan tier, tax treatment if verified, source URL, check date, and verification state.

Currency conversion is a separate derived display value with exchange-rate source and timestamp. It never replaces the original vendor price.

## Data quality workflow

1. Draft record created.
2. Official product and documentation sources captured.
3. Pricing and plan limits verified where public.
4. Important integration claims checked.
5. Record reviewed.
6. Product page published.
7. Material changes trigger re-verification.
8. Previous pricing retained with an end date.

## MVP simplification

Physical schema may use fewer tables initially, but it must preserve the distinctions between vendor/product, product/plan, fact/source, integration type, vendor-submitted/independently verified, and current/historical pricing.
