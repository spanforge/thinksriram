---
title: Using AI wisely
summary: How to choose the right tool, check numbers and sources, and know when not to use AI at all.
---

## Choosing the right model and tool

Start with the task, data permissions, required accuracy and acceptable cost and delay. A simple spreadsheet formula can be preferable to a language model for arithmetic. A small model can suffice for formatting; a more capable model may help with complex synthesis but still needs checks. Additional reasoning computation can raise latency and cost without guaranteeing accuracy.

Test three representative tasks on each permitted tool. Measure errors, review minutes and cost per accepted result. Reject unsafe tools even if their outputs are fast. Do not choose on brand or model size alone.

::steps Choosing a tool
Task requirements
Quality and safety gate
Compare cost and speed
Select smallest adequate option
::

## Documents and spreadsheets

For a document, identify the authoritative version, ask for a structured comparison and confirm each quotation. For a spreadsheet, identify units, missing values and denominators before computing. Never substitute an AI-generated total for a checked formula.

**Example:** sales 120 and 90, returns 3 and 9. Total net sales in units = 198, assuming returns are deducted from those sales. Return rate = 12/210 = 5.71%, not the unweighted average of regional rates. Check assumptions before publishing.

::steps Spreadsheet verification
Raw rows
Check types and units
Calculate independently
Reconcile totals
::

## AI search versus conventional search

Conventional search presents links ranked by relevance; AI search may synthesize passages into an answer. Both can omit sources. A citation can point to a real page yet fail to support a claim. Open the primary source, locate the passage, check its date and scope, and record unresolved disagreements.

**Exercise:** compare a vendor press release about a feature with official help documentation. The press release may describe an announcement rather than actual access; record availability as unknown until confirmed.

::steps Search and synthesis
Search | Locate sources
Read original evidence
AI | Synthesise
Verify each claim
::

## Reliable workflows and evaluation

A fixed automation follows predefined rules. An AI-assisted workflow uses a model for selected steps; an adaptive agent may select tools or next steps within limits. Begin with a read-only prototype, add a bounded output schema and require approval before consequential actions.

Use a test set with normal, missing, contradictory and malicious inputs. For an action register, reject invented dates, owners or instructions embedded in notes. Record pass rate, failure type, latency and human review time. A high average cannot compensate for a serious disclosure or unauthorised action.

::steps Evaluation loop
Representative cases
Expected outcomes
Score actual outputs
Correct and retest
::

## When not to use AI

Avoid AI when forbidden data would be exposed, when an approved deterministic method is simpler, when verification is impossible for a consequential decision, or when the task requires accountable professional judgment beyond your competence.

**Example:** use a calculator for a payroll total; never paste actual salary records into an unapproved assistant. Seek qualified review for legal, medical and employment decisions. A refusal to use AI can be a successful learning outcome.

::steps When to abstain
High consequence?
Missing authority or evidence?
Escalate or defer
Proceed only when cleared
::

## Independent thinking and personal learning

Before asking AI, write your own question, initial hypothesis and uncertainty. After receiving an answer, identify one assumption and attempt to disprove it. Explain the final decision without reading the generated text. This preserves practice in reasoning rather than merely consuming polished explanations.

Set a weekly learning goal tied to an actual task. Record a baseline, try an approved workflow, review errors and compare quality and time. Revisit one skill without AI each week to test retention. The goal is increased human competence, not dependence.

::steps Independent thinking
Own hypothesis
AI counterargument
Evidence check
Own decision
::

## Practise this

Try these after reading. Attempt each exercise before you read the model answer, and use only fictional or public information.

### Day 16 — Claude

**Learning objective:** Document comparison must preserve status.

**Worked concept:** A draft is not an approved replacement.

**Practice:** Old policy 3 office days; draft 2, approval pending. Compare.

**Reflection:** What would make the proposed policy operative?

::answer Model answer
Proposed reduction one day; current policy remains until approved.
::

### Day 17 — Gemini

**Worked failure:** an AI answer states growth is 16.7% because it divides the increase of 20 by February’s 120. For growth from January, the baseline is 100: (120 − 100) / 100 × 100 = 20%. The 16.7% figure answers a different question. Label the denominator before accepting any growth percentage.

**Learning objective:** Check numerical outputs independently.

**Worked concept:** Growth is change divided by the original value.

**Practice:** January 100 orders, February 120. Calculate change.

**Reflection:** Why is January the denominator?

::answer Model answer
20 orders, 20%; cause unknown.
::

### Day 21 — Compare tools

**Learning objective:** Compare tools on the same task.

**Worked concept:** Use identical inputs and acceptance criteria for a fair comparison.

**Practice:** 100 orders January, 120 February; cause unknown. Try two approved tools.

**Reflection:** Would the faster answer still win after review?

::answer Model answer
Both should return +20%; choose by accuracy, review effort and safety, not brand.
::

### Day 23 — Numbers

**Learning objective:** Revenue growth is not profit growth.

**Worked concept:** A margin rising from 20% to 25% rises five percentage points.

**Practice:** Revenue 100 to 120; costs 80 to 90. Compute profit and margins.

**Reflection:** Why are percentage points different from percent change?

::answer Model answer
Profit 20 to 30 (+50%); margins 20% to 25% (+5 percentage points); revenue +20%.
::

### Try it in a real tool

Each walkthrough gives you practice material, the mistake to watch for and a sample answer.

- [Claude — Compare policy text](/learn/ai/literacy/try-six-ai-tools#section-claude-compare-policy-text) — guided lab
- [Gemini — Explain spreadsheet changes](/learn/ai/literacy/try-six-ai-tools#section-gemini-explain-spreadsheet-changes) — guided lab
- [Policy comparison — Claude](/learn/ai/literacy/workplace-projects#section-policy-comparison-claude) — workplace project
- [Regional performance — Gemini](/learn/ai/literacy/workplace-projects#section-regional-performance-gemini) — workplace project

### Prompts to try

- Check this document for inconsistent numbers or dates and list anything that doesn't match: [paste document]. Quote both conflicting values and their locations.
- Summarise the key changes between this month's numbers and last month's: [paste data]. Show absolute and percentage changes with denominators.
- Give me a simple pros-and-cons table for choosing between [Option A] and [Option B]. Compare using explicit criteria and mark unknowns.
- Help me think through this decision: what do I know, what don't I know, what's reversible. Separate known facts, uncertainties and reversible steps.

More in [100 ready-to-use prompts](/learn/ai/literacy/100-prompts).
