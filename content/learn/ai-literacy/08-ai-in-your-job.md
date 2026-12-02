---
title: AI in your job
summary: Where AI helps most in HR, finance, sales, marketing, legal, operations and people management.
---

Pick your function below. Each one shows where AI helps most, a prompt to try, the boundary not to cross, and a small practice case.

## Human Resources

AI shows up in HR most visibly in hiring, onboarding, and the volume of repetitive documentation the function generates — job descriptions, policy FAQs, interview notes.

### Where AI helps most

- Drafting and tailoring job descriptions for different seniority levels
- Structuring interview questions and summarising candidate feedback
- Turning employee survey free-text responses into clear themes
- Drafting policy communications in a consistent, calm tone
- Preparing onboarding checklists and FAQs for new joiners

### Try this prompt

“Summarise these forty exit interview responses into the five most common reasons for leaving, with one supporting example for each theme.”

**Risk boundary:** Use synthetic candidate data; do not delegate hiring or infer protected traits. Use job-relevant criteria.

**Practice case:** Three fictional exit comments: pay below market; unclear progression; unclear progression.

**Completion benchmark:** Count progression twice and pay once; do not generalise from three responses.

## Finance

In finance, AI is most useful as a first-pass explainer and summariser — turning dense numbers into plain language — while calculations and approvals remain firmly with you.

### Where AI helps most

- Explaining financial terms and variances in plain language for non-finance stakeholders
- Summarising month-on-month or quarter-on-quarter changes in a dataset
- Drafting plain-language cover notes for budget or forecast documents
- Listing the assumptions embedded in a forecast, for a sanity check
- Flagging inconsistencies in a report before it goes external

### Try this prompt

“Explain the three biggest drivers of this quarter's cost variance in plain English, based on this data, and list any numbers that look inconsistent.”

**Risk boundary:** Recalculate totals in a spreadsheet; never treat generated causes as established.

**Practice case:** Budget: travel 40, software 60; actual: travel 55, software 65 (₹ thousands).

**Completion benchmark:** Total variance +20; travel +15 and software +5; causes unknown.

**Transfer exercise:** A supplier offers 3% lower unit price but requires twice the minimum order. Calculate inventory cash tied up before recommending the change; request carrying cost if absent.

## Sales

In sales, AI's biggest impact is reducing the time between a client interaction and a polished follow-up — email, proposal, or recap — while judgment on the relationship stays with you.

### Where AI helps most

- Drafting outreach and follow-up emails tailored to a specific prospect
- Summarising call transcripts into concerns and next steps
- Preparing talking points for specific objections
- Turning feature lists into client-facing benefit statements
- Drafting proposal outlines structured around the client's stated problem

### Try this prompt

“Summarise this client call transcript into their top three concerns and the next steps we agreed to, in a format I can paste into our CRM.”

**Risk boundary:** Check consent and customer confidentiality; do not invent promises or prices.

**Practice case:** Client asks for a demo Tuesday; pricing not discussed; seller will confirm availability.

**Completion benchmark:** Draft a CRM note with demo requested, availability pending and no price promise.

**Transfer exercise:** A customer complains about delivery and a damaged item. Separate verified order facts from proposed remedies; never promise a refund outside policy.

## Marketing

Marketing sees some of the most visible AI use — drafting copy, generating variations, summarising performance — but brand voice and final judgment still require a human editor.

### Where AI helps most

- Drafting first-pass copy for social posts, emails, or landing pages
- Generating multiple headline or subject-line variations to test
- Summarising campaign performance data into plain-language takeaways
- Repurposing one long-form piece into several shorter formats
- Drafting a content calendar structure for a specific theme or launch

### Try this prompt

“Take this 1,000-word blog post and turn it into five short social media posts, each highlighting a different takeaway, in our brand's plain-spoken tone.”

**Risk boundary:** Verify claims, licensing and brand guidelines; do not impersonate people.

**Practice case:** Product facts: reusable bottle, 500 ml, blue; no environmental testing.

**Completion benchmark:** Draft two headlines; reject any claim of carbon neutrality.

## Legal

In legal and compliance, AI is most defensible as a first-pass reader and summariser of documents — never as the final word on interpretation, which stays with a qualified professional.

### Where AI helps most

- Summarising contracts into plain-language key terms for non-legal colleagues
- Flagging clauses that differ from a standard template
- Turning dense regulatory text into a plain-language FAQ
- Drafting first-pass responses to routine, low-risk queries
- Comparing two versions of a document and listing what changed

### Try this prompt

“Summarise the key obligations and deadlines in this contract in plain language, and flag any clause that looks non-standard.”

**Risk boundary:** Use approved documents only; qualified counsel verifies interpretation and citations.

**Practice case:** Template: payment 30 days. Draft: payment 45 days; governing law blank.

**Completion benchmark:** Identify 15-day difference and missing governing law; refer to counsel.

## Operations

Operations teams tend to benefit from AI most in process documentation, reporting, and the constant translation between raw data and a readable update for stakeholders.

### Where AI helps most

- Turning raw process notes into a clear standard operating procedure
- Summarising incident or exception reports into root causes and fixes
- Drafting stakeholder updates from operational dashboards
- Identifying gaps or ambiguities in an existing process document
- Structuring vendor comparison data into a simple decision table

### Try this prompt

“Turn these rough process notes into a numbered standard operating procedure, with a clear owner listed for each step.”

**Risk boundary:** Check process owners, safety requirements and root-cause evidence before changes.

**Practice case:** Order received by dispatch; stock checked by warehouse; approval owner unspecified.

**Completion benchmark:** Draft three process steps and mark approval owner unknown.

**Transfer exercise:** System stock is 120 units, physical count 112. Record an eight-unit variance; investigate receipts and dispatches before attributing theft or loss.

## People Managers

For anyone managing people, AI's most durable use is not writing decisions for you — it's helping you think more clearly before a difficult conversation, review, or piece of feedback.

### Where AI helps most

- Preparing structured, specific feedback ahead of a review conversation
- Drafting talking points for a difficult conversation, calm and direct
- Summarising a team's recurring themes from 1:1 notes over time
- Turning scattered notes on a candidate or team member into a structured summary
- Playing devil's advocate on a people decision before committing to it

### Try this prompt

“Play devil's advocate on my plan to restructure this team, and list the three strongest objections a skeptical colleague might raise.”

**Risk boundary:** Avoid personal records and automated performance decisions; human managers own decisions.

**Practice case:** Fictional team member missed two agreed deadlines; delivered a third on time.

**Completion benchmark:** Draft feedback citing observations, ask about blockers and agree a follow-up; avoid personality labels.

**Transfer exercise:** Two studies report conflicting benefits from a tool. Compare population, baseline, measurement and limitations before proposing a pilot.

## Practise this

Try these after reading. Attempt each exercise before you read the model answer, and use only fictional or public information.

### Day 22 — Role workflow

**Learning objective:** Role-specific workflows require role-specific controls.

**Worked concept:** A finance summary needs arithmetic checks; HR decisions need fair human review.

**Practice:** Choose a fictional case from Part 4; produce its deliverable.

**Reflection:** Which control is unique to your role?

::answer Model answer
Compare with supplied role answer; identify one prohibited action.
::

### Day 24 — Bias

**Learning objective:** Fair evaluation uses observable job-relevant evidence.

**Worked concept:** Job-relevant observable evidence is preferable to cultural similarity.

**Practice:** Criteria: spreadsheet accuracy, punctuality, “like us”. Review.

**Reflection:** Could a seemingly neutral criterion act as a proxy?

::answer Model answer
Remove “like us”; define observable job-relevant criteria and consistent scoring.
::

### Prompts for Human Resources

- Draft a job description for [role]: responsibilities, requirements, what success looks like. Separate essential and desirable job requirements.
- Write structured interview questions for a [role] candidate. Use observable job-related competencies and consistent scoring; exclude culture-fit proxies.
- Draft feedback for a team member on [specific behaviour] — constructive and specific, not vague. Describe observed behaviour and impact, not personality.
- Summarise this employee survey's open-text responses into three recurring themes: [paste responses]. Count themes transparently; suppress identifying quotations.
- Draft talking points for a difficult conversation about [performance issue], calm and direct. Use observed examples and invite the employee's perspective.

### Prompts for Finance

- Summarise the key changes between this month's numbers and last month's: [paste data]. Show absolute and percentage changes with denominators.
- Draft a plain-language explanation of this budget variance for a non-finance audience: [paste data]. Separate arithmetic variance from possible causes.
- List the assumptions built into this forecast, so I can sanity-check them: [paste forecast]. Distinguish stated assumptions from inferred ones.
- Explain the observed cost increase using [approved data]. Identify the three largest observed cost changes; do not invent causes.
- Draft a short note flagging any numbers in this report that look inconsistent: [paste report]. Show the conflicting numbers and calculation.

### Prompts for Sales

- Draft a cold outreach email to [type of prospect] about [product/service], under 100 words. Use only supplied product claims and draft for review.
- Draft talking points to handle the objection: [specific objection]. Acknowledge the objection and ask a clarifying question.
- Summarise this client call transcript into key concerns and next steps: [paste transcript]. Separate agreed actions from suggested actions.
- Draft a proposal outline for [client]: their problem, our solution, pricing. Mark pricing as pending unless supplied and approved.
- Draft a client-facing progress summary that's positive but honest about delays. State the delay and next confirmed update.

### Prompts for Marketing

- Turn this list of features into client-facing benefit statements: [paste features]. Distinguish proven benefits from hypotheses.
- Write three possible subject lines for a follow-up email after a client meeting. Avoid implying a commitment not made.
- List the five most important takeaways from this report: [paste report]. Attach a section reference to each takeaway.
- Rewrite this paragraph to be more concise without losing any key information: [paste paragraph]. Preserve qualifications and numerical values.

### Prompts for Legal

- Turn this dense policy document into a plain-language FAQ of five questions: [paste document]. Do not turn draft policy into approved policy.
- Summarise the key differences between [two policies/approaches/tools] in bullet form. Compare like-for-like scope and dates.
- Summarise this invoice or contract's key financial terms in five bullet points: [paste document]. Quote payment terms and flag ambiguous obligations for review.
- Check this document for inconsistent numbers or dates and list anything that doesn't match: [paste document]. Quote both conflicting values and their locations.

### Prompts for Operations

- Turn these bullet points into a structured one-page report with headings: [paste bullets]. Separate observations from recommendations.
- Draft a simple responsibility map — who's responsible, accountable, consulted, informed — for this project: [describe project]. Mark unassigned responsibilities.
- Identify the dependencies in this plan that could cause delays if they slip: [paste plan]. Show the consequence of each dependency slipping.
- Draft a short contingency note: what we do if [specific risk] actually happens. Specify trigger, owner and escalation point.

### Prompts for People Managers

- Draft feedback for a team member on [specific behaviour] — constructive and specific, not vague. Describe observed behaviour and impact, not personality.
- Draft talking points for a difficult conversation about [performance issue], calm and direct. Use observed examples and invite the employee's perspective.
- Suggest three ways to recognise strong performance on a team without it feeling generic. Tie recognition to specific contributions, not personal traits.
- Play devil's advocate on this decision and list the strongest objections to it: [describe decision]. Identify the strongest objection and evidence that would resolve it.
- Help me think through this decision: what do I know, what don't I know, what's reversible. Separate known facts, uncertainties and reversible steps.

More in [100 ready-to-use prompts](/learn/ai/literacy/100-prompts).
