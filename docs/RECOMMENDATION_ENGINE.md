# GTM Stack Builder: Recommendation Engine

**Status:** MVP specification.

## Objective

Generate practical, budget-aware GTM stack recommendations from structured product and pricing data. Results must be explainable, reproducible, and subject to hard constraints.

## Inputs

### Business context
- Business model and industry.
- Company stage and employee range.
- GTM team size.
- Primary target geography.
- Average deal-size band (optional).

### GTM motion
- Founder-led.
- Inbound-led.
- Outbound-led.
- Product-led.
- Account-based.
- Partner-led.
- Hybrid.

### Requirements
- Required capabilities by category.
- Existing tools.
- Required integrations.
- API or automation needs.
- Data coverage requirements.
- Collaboration and security needs.

### Budget
- Monthly budget and currency.
- Whether budget includes taxes.
- Preference for monthly versus annual commitment.
- Flexibility and maximum acceptable spend.

## Hard constraints

Hard constraints are pass/fail, not weighted preferences.

Examples:
- Must support a required capability.
- Must fit maximum budget.
- Must integrate with a mandatory existing system through an acceptable method.
- Must support required geography/data coverage when verified.
- Must meet required deployment or security condition.

If a mandatory fact is unknown, mark the candidate as requiring verification. Do not claim confirmed eligibility.

## Initial suitability weights

| Dimension | Weight |
|---|---:|
| Functional fit | 30% |
| Integration compatibility | 25% |
| Budget fit | 20% |
| Company-stage fit | 15% |
| India-market suitability | 10% |
| **Total** | **100%** |

These are hypotheses and must be tuned through buyer interviews and observed outcomes.

## Explainability

Every selected product states:
- Requirements it satisfies.
- Integration mechanism.
- Assumed plan.
- Price source and date.
- Exclusions and limits.
- Remaining uncertainty.
- Why alternatives were not selected.

## Cost calculation

- Identify plan required for use case.
- Calculate seats.
- Apply usage assumptions.
- Include only evidenced taxes or fees.
- Preserve original currency.
- Show FX conversion separately.
- Separate one-time setup from recurring software fees.
- If pricing is custom or unknown, do not fabricate a numeric figure.

## Stack assembly

Initial roles:
- CRM / system of record.
- Prospecting and account research.
- Data enrichment.
- Sales engagement.
- Marketing automation.
- Workflow integration.
- Analytics and reporting.

The engine should:
1. Derive required roles from GTM motion and context.
2. Identify roles already covered by existing tools.
3. Avoid duplication unless justified.
4. Filter candidates against hard constraints.
5. Rank eligible candidates.
6. Assemble compatible combinations.
7. Calculate cost and capability coverage.
8. Generate alternatives and phased implementation.
9. Identify missing and unverified requirements.

## Scenarios

Generate Lean, Balanced, and Advanced scenarios only when evidence supports each. Do not force three options where data is insufficient.

## Determinism and versioning

- Same inputs and data/engine version produce the same result.
- Store engine and catalogue versions.
- Keep weights configurable.
- Unit-test edge cases and calculations.
- Log missing-data decisions.
- LLM output cannot override deterministic selection or pricing.

## Required tests

- Budget below every eligible plan.
- Unknown price for mandatory category.
- Existing CRM already covers a role.
- Mandatory integration unavailable.
- Required feature only exists on higher plan.
- USD price with no configured exchange rate.
- Annual-only billing where monthly commitment is required.
- Duplicate products with overlapping capabilities.
- No eligible products.
- Product data past verification threshold.
