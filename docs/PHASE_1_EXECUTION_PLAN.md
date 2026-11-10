# Phase 1: Customer Discovery and Concierge Execution Plan

**Phase:** 1 . Customer discovery and concierge test  
**Planning window:** 11–24 November 2026  
**Status:** Ready to execute  
**Purpose:** Validate the buyer problem before investing in database infrastructure, catalogue scale, or product functionality.

This plan operationalises `docs/VALIDATION_PLAN.md`. The interview and pilot targets below are internal validation targets, not market benchmarks.

## 1. Phase 1 outcome

At the end of this phase, the team should be able to answer:

1. Who experiences the software-selection and GTM-stack implementation problem most acutely?
2. What recent event triggers the problem?
3. What does the current decision process look like?
4. What information is difficult to obtain or trust?
5. What is the consequence of a poor or delayed decision?
6. What workarounds are already being used?
7. Does an evidence-backed stack recommendation solve a real job better than the current alternative?
8. Will a buyer commit time, access to non-sensitive context, implementation effort, or budget to test the solution?

Do not treat compliments, survey clicks, newsletter signups, or hypothetical statements such as "I would use this" as proof of demand.

## 2. Initial interview segments

Use the sample mix already defined in `docs/VALIDATION_PLAN.md`.

| Segment | Sample target | Recruitment priority | What to understand |
|---|---:|---|---|
| B2B SaaS founders / growth leaders | 8–10 | Highest | Buying decisions, budget ownership, stack gaps, urgency, commercial value |
| Demand generation / Marketing Ops practitioners | 4–5 | High | Research workflow, plan/pricing checks, integrations, implementation friction |
| Agency founders / implementation leads | 3–5 | Secondary | Repeatability across clients, standardisation, service opportunities, willingness to pay |

### Primary qualification

Prioritise participants who meet most of these criteria:

- Work at an India-based B2B SaaS company, initially around 10–200 employees, or at a growth / demand-generation agency.
- Hold a role involved in selecting, evaluating, operating, or approving GTM software.
- Have personally participated in a software evaluation, purchase, renewal, migration, or integration decision recently. Prefer a concrete example from the previous 12 months.
- Can describe the actual decision process and its consequences.

Do not recruit only friends, former colleagues, or people likely to agree with the product concept. Record the participant's role and company type, but do not collect unnecessary personal or confidential company data.

## 3. Recruitment workflow

### Build a prospect list

Start with a working list of 30–40 potential participants to allow for non-responses and ineligible contacts. This is an execution recommendation, not a validation success metric.

Track:
- Organisation and public website.
- Segment: SaaS founder/growth leader, practitioner, or agency.
- Role/title.
- Public professional profile URL.
- Reason the person appears relevant.
- Outreach date and channel.
- Response and follow-up status.
- Interview status.
- Recent buying-decision qualification.

Use public professional information and direct introductions. Do not scrape personal contact data or upload prospect lists into the product.

### Outreach approach

Position the request as research into how teams choose and connect GTM software. Do not lead with the product, pitch a directory, or claim the platform already exists as a functioning intelligence service.

Suggested time commitment: 20–25 minutes.

Ask for a short conversation about a real recent software decision. Make it clear that the purpose is research, not a sales call. Obtain permission before recording or attributing any quotation.

### Follow-up

Use at most one polite follow-up after the initial message. Do not pressure people to participate. Thank non-responders and move on.

## 4. Interview guide

**Principle:** Ask about past behaviour and concrete examples before describing the proposed solution. Do not ask leading questions or seek approval for the product concept.

### Opening

- Thank the participant and explain that the conversation is about how B2B teams evaluate and implement GTM software.
- State that participation is voluntary and that no confidential customer, prospect, or financial information is required.
- Ask permission before taking attributed notes or recording.

### A. Recent decision

1. Think about the last GTM or revenue-operations software product your team evaluated or purchased. What triggered the search?
2. What job were you trying to get done?
3. Who was involved in researching, evaluating, approving, and implementing it?
4. Which alternatives did you consider, including the option of doing nothing?
5. What sources did you use to research the options?
6. What made the final choice credible enough to approve?

### B. Information and cost

7. Which product or plan details were hardest to establish?
8. How did you compare plans, seat limits, usage allowances, annual commitments, add-ons, and total cost?
9. How did you handle USD versus INR billing, FX exposure, tax treatment, or GST invoicing where relevant?
10. Which facts did you have to confirm directly with a vendor?
11. What information would have changed the decision if you had known it earlier?

Do not require disclosure of exact spending. An approximate range may be offered voluntarily, but it is not necessary for participation.

### C. Integration and implementation

12. What happened after the purchase?
13. Which integrations or data flows required more effort than expected?
14. Did you encounter duplicate functionality, underused licences, missing capabilities, or unexpected add-on costs?
15. How did you validate whether the tools worked together?
16. Who was responsible for implementation and ongoing maintenance?

### D. Current workaround and consequence

17. How do you handle this type of decision today?
18. What spreadsheets, consultants, communities, vendors, review sites, or internal experts do you rely on?
19. What is still unsatisfactory about that process?
20. What was the practical consequence of the last difficult decision? Examples may include wasted time, delayed launch, rework, avoidable spend, or operational risk.
21. How often does a similar decision occur?

### E. Commitment and next step

22. Have you paid for independent software research, stack planning, consulting, or implementation support before?
23. What did you pay for, and what outcome did you expect?
24. Would you be willing to review a manually prepared recommendation based on a real, current decision? What information could you reasonably share?
25. Who else would need to evaluate or approve such a recommendation?

Do not finish by asking whether the participant likes the idea. Ask for a concrete next action only when their problem and current need justify it.

## 5. What to capture after each interview

Complete the record immediately after the conversation.

| Field | What to record |
|---|---|
| Participant segment | Founder/growth leader, practitioner, or agency |
| Role and company context | Relevant professional context only |
| Recent decision | Product category, trigger, approximate date |
| Job to be done | What the team needed to accomplish |
| Decision process | People, steps, sources, and approval path |
| Difficult information | Pricing, plan limits, integrations, data coverage, support, tax, or other facts |
| Consequence | Concrete cost, delay, risk, rework, or other outcome |
| Current workaround | Tools, spreadsheets, peers, consultants, vendors, or internal expertise |
| Existing spend | Only voluntary approximate context, if relevant |
| Existing alternatives | What already solves some or all of the problem |
| Urgency and frequency | Why it matters now and how often it recurs |
| Commercial evidence | Prior paid help, budget owner, procurement path, actual commitment |
| Follow-up permission | Whether a report, second interview, or pilot is welcome |
| Evidence quality | Direct example, opinion, assumption, or unverified statement |

Separate direct observations from interpretation. Keep exact quotations unattributed unless permission is given. Do not record sensitive personal data, CRM exports, prospect lists, customer names, or confidential vendor terms.

## 6. Synthesis after every five interviews

After every five conversations:

1. Group the problems by job and trigger, not by the product modules we want to build.
2. Identify repeated decision friction and the roles experiencing it.
3. Separate frequent inconvenience from high-consequence problems.
4. Record what existing alternatives already do well.
5. Identify problems that are different across founders, practitioners, and agencies.
6. Update the riskiest assumptions in `docs/VALIDATION_PLAN.md`.
7. Decide whether the interview mix needs adjustment.

Do not change the product direction after one persuasive interview. Look for repeated evidence and counterexamples.

## 7. Concierge recommendation pilot

Only offer a concierge report when the participant has described a real software-selection or stack-design problem and wants help with it.

### Intake

Collect only the minimum context required:

- Business model and company stage.
- Approximate team size.
- Target geography.
- GTM motion.
- Budget range and currency, if the participant is comfortable sharing.
- Current tools they intend to retain.
- Required capabilities.
- Mandatory integrations or constraints.
- The decision they need to make and the date by which they need it.

Do not request CRM exports, contact lists, prospect data, credentials, or confidential customer information.

### Report structure

Prepare each report manually. It should include:

1. Decision context and stated requirements.
2. Hard constraints and assumptions.
3. Recommended architecture or shortlist.
4. Why each selected product fits the use case.
5. Relevant plan and pricing facts with original currency, billing basis, source URL, and date checked.
6. Unknown, unverified, and vendor-confirmation items.
7. Alternatives and trade-offs.
8. Integration map and dependencies.
9. Implementation sequence.
10. Risks, gaps, and questions to resolve before purchase.

Offer lean, balanced, and advanced alternatives only where available evidence supports them. Do not invent prices, integrations, compatibility, or savings.

### Pilot feedback

After delivery, ask:

- Which part was useful in making the decision?
- Which recommendation would you challenge, and why?
- What information is missing for an actual purchase?
- Did the report change the shortlist or next action?
- Was any recommendation implemented or taken to procurement?
- Would the participant use this approach again?
- Would they pay for a similar assessment? What would need to be included for that to be worth paying for?

Track behaviour after the report, not only the immediate reaction.

## 8. Phase 1 targets and exit criteria

The targets remain those in `docs/VALIDATION_PLAN.md` and `docs/ROADMAP.md`.

- 15–20 completed interviews.
- Repeated software-selection and implementation problems documented with concrete examples.
- Current stacks and purchasing decisions recorded at an appropriate, non-confidential level.
- Five design partners recruited.
- Manual stack recommendation template created.
- First concierge recommendations delivered. The broader 90-day target is five concierge reports.

### Phase 1 exit decision

**Proceed to Phase 2** when the interview evidence shows a repeated and meaningful buyer problem, the target audience is sufficiently clear, and design partners are willing to test real recommendations.

**Narrow the segment or job** when strong evidence is concentrated in one role, one category, or one kind of implementation problem.

**Pause or reconsider** when problems are infrequent or low-consequence, current alternatives are satisfactory, or participants will not take a concrete next step after repeated testing.

These are qualitative decision gates. The numerical targets are internal planning targets, not proof by themselves.

## 9. Suggested operating cadence

| Period | Work |
|---|---|
| Days 1–2 | Build 30–40 person prospect list, prepare outreach, schedule first calls |
| Days 3–7 | Complete first 5–7 interviews and synthesise evidence |
| Days 8–12 | Complete next 5–7 interviews, recruit potential design partners |
| Days 13–14 | Complete remaining interviews, deliver initial concierge reports, write a synthesis |
| By 24 November | Decide whether to proceed, narrow, or pause before Phase 2 |

Adapt the cadence to participant availability. Do not reduce interview quality to hit a date.

## 10. Phase 1 decision memo

At the end of the phase, write a short decision memo containing:

- Number and segment mix of completed interviews.
- Three to five strongest repeated problems, each linked to concrete examples.
- Strongest counterexamples and reasons people are satisfied with current alternatives.
- Most promising buyer role and company segment.
- The most valuable job to be solved first.
- Concierge pilots offered, accepted, completed, and acted upon.
- Evidence of willingness to pay or reasons it is absent.
- Data quality and maintenance concerns raised by buyers.
- Decision: proceed, narrow, or pause.
- What Phase 2 should build, explicitly tied to evidence.

Do not mark Phase 1 complete in the roadmap until this synthesis and decision are recorded.
