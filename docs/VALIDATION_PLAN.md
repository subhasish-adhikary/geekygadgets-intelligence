# Customer and Commercial Validation Plan

## Core hypothesis

Indian B2B SaaS teams and growth agencies have difficulty selecting and connecting GTM software because product information, pricing, integration details, and implementation guidance are fragmented.

They will use an independent platform combining sourced product intelligence with budget-aware stack recommendations and implementation workflows.

This is a hypothesis to test, not an established market fact.

## Riskiest assumptions

1. The problem is frequent and important enough for a dedicated product.
2. Buyers lack a satisfactory solution from consultants, peers, vendors, or broad comparison sites.
3. India-specific pricing and operating context materially improve decisions.
4. Users value a complete stack recommendation more than a generic tool list.
5. Data can be maintained accurately at manageable cost.
6. Vendors will eventually pay for qualified buyer demand without compromising editorial independence.
7. Users return as their company stage, team, budget, or GTM requirements change.

## Interview sample

Target 15–20 participants:
- 8–10 B2B SaaS founders or growth leaders.
- 4–5 demand-generation / marketing operations practitioners.
- 3–5 agency founders or implementation leads.

Include people who recently made software purchases and people dissatisfied with their current stack. Do not recruit only friends or people predisposed to agree.

## Interview guide

Ask about recent behaviour, not hypothetical enthusiasm:

1. Walk me through the last software purchase your team made.
2. Who researched alternatives?
3. What sources did you use?
4. How did you compare plans and total costs?
5. What information was difficult to verify?
6. What integration or implementation problem appeared after purchase?
7. Which products overlap or are underused?
8. How do you estimate monthly GTM technology spend?
9. What would cause you to switch from the current process?
10. Have you paid for independent software research, implementation advice, or stack planning?

Capture the problem, recent example, consequence, existing workaround, urgency, and willingness to test. Obtain permission before recording or attributing quotes.

## Concierge MVP

Deliver recommendations manually before building a complex engine.

Inputs:
- Business type and stage.
- Team size.
- GTM motion.
- Target geography.
- Budget and currency.
- Existing products.
- Required capabilities.
- Mandatory integrations.

Deliver:
- Lean, balanced, and advanced architectures where evidence supports each.
- Product and plan choices.
- Cost assumptions.
- Alternatives.
- Integration map.
- Implementation sequence.
- Unknowns and risks.

Ask whether the report was useful and what they would change. Track implementation, not merely praise.

## 90-day validation targets

Internal targets, not external benchmarks:

| Metric | Target |
|---|---:|
| Interviews | 15–20 |
| Concierge reports | 5 |
| Design partners | 5 |
| Curated products | 30 |
| Workflow blueprints | 5 |
| Comparison guides | 6–8 |
| Stack-builder sessions | 50 |
| Relevant newsletter subscribers | 100 |
| Qualified commercial enquiries | 5 |
| Paid pilots or equivalent commitments | At least 2 |

## Instrumentation

Track:
- catalogue_search
- category_filter_used
- product_profile_viewed
- comparison_started
- comparison_completed
- stack_builder_started
- stack_builder_completed
- recommendation_alternative_viewed
- stack_report_downloaded
- workflow_viewed
- vendor_enquiry_started
- vendor_enquiry_submitted
- newsletter_signup

Do not send personally identifiable or sensitive business information to analytics tools. Document event definitions and consent requirements.

## Decision rules

### Continue
Repeated problem across interviews, design partners completing real tasks, users acting on recommendations, evidence of return usage, and at least two paid pilots or similarly strong purchase commitments.

### Narrow
Only one category or audience shows strong need, users want research but not a builder, users value implementation assistance more than discovery, or vendor revenue is weak but buyer-paid assessments show demand.

### Stop, sell, or park
Problem is infrequent or low-consequence, users are satisfied with incumbent alternatives, no meaningful usage follows repeated testing, no willingness to pay or credible partnership path exists, or data maintenance cost exceeds plausible value.

## Anti-patterns

- Pageviews are not the sole validation metric.
- Free vendor submissions are not commercial demand.
- Positive interview comments are not purchase intent.
- Do not build a large database before validating buyer needs.
- Do not automate data collection before defining quality standards.
- Do not declare SEO success or failure on a 90-day window.


---

## Execution adjustment: public-source-first

**Decision date:** 11 November 2026  
**Status:** Current Phase 1 operating approach

The original interview-led validation plan remains a source of interview questions and eventual qualitative validation. However, interviews and private company-stack disclosures are no longer prerequisites for starting Phase 1.

Begin with public-source research and evidence acquisition. Build a small internal dataset from vendor-controlled product/pricing/documentation pages and permitted public company signals. Use it to identify product coverage, price transparency, integration evidence, hiring signals, and recurring workflow problems.

See [Phase 1 Public Data Research Plan](PHASE_1_PUBLIC_DATA_RESEARCH_PLAN.md) for the source policy, data separation, extraction fields, evidence/confidence rules, and research sprint.

### Revised order

1. Build a source register and check access/reuse permissions.
2. Manually test the evidence schema on a small sample across the six categories.
3. Assemble the first controlled research dataset from permitted public sources.
4. Produce an India B2B SaaS GTM Stack and Software Evidence Map.
5. Use that artifact to seek specific corrections and feedback from relevant practitioners.
6. Offer concierge recommendation reports to people with an active decision need.
7. Reassess the product wedge and Phase 2 data scope based on the evidence.

### Validation boundary

Public sources can support documented product facts and observable market signals. They do not establish private stack ownership, actual software expenditure, user satisfaction, purchase intent, or willingness to pay unless those facts are explicitly disclosed by a credible source or confirmed with permission.

The 15–20 interview target is retained as a longer-horizon qualitative target, not a dependency that blocks initial research. A smaller number of focused feedback conversations should follow the first useful research artifact.

Do not scrape LinkedIn, G2, search engine results, login-only pages, or other sources whose current terms prohibit the planned automated extraction. Do not bypass access controls or collect unnecessary personal data.
