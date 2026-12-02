---
title: Six workplace projects
summary: Six end-to-end tasks with model answers, from a client update to a public research brief.
---

Each project gives you fictional inputs and a deliverable to produce. Try it yourself first, then compare your work with the model answer. Model answers are illustrative, not live tool outputs.

## Client status brief — ChatGPT

**Practice dataset:** Project Iris: baseline 12 Dec; revised date unapproved; testing 8 of 10 cases passed; two failed; owner Maya; review 9 Dec.

**Deliverable:** Draft an email and internal action register. Separate customer-facing facts from internal details.

::answer Model answer
Email: Testing is in progress and the schedule is under review. We will provide an update after 9 Dec. No revised delivery date is confirmed. Register: Maya — review two failed tests; 9 Dec review; delivery date unknown.
::

::answer Worked deliverable
Write the client email: “Testing remains in progress. Eight of ten cases have passed. We are reviewing the schedule and will update you after 9 December. A revised delivery date is not confirmed.” Internal register: Maya | investigate two failures | review 9 Dec | open; schedule owner unknown | confirm revised date | unknown | open.
::

**Deliberate error test:** Reject “80% project complete” and any promised delivery date.

**Acceptance test:** No invented commitment; distinguish 80% tests passed from project completion.

## Policy comparison — Claude

**Practice dataset:** Policy A: 3 office days; manager approves exceptions; effective 1 Jan. Draft B: 2 office days; manager approves exceptions; effective date blank.

**Deliverable:** Produce a change register and employee FAQ; quote evidence.

::answer Model answer
Change: 3 to 2 days (draft only). Exceptions unchanged. Effective date unknown. FAQ: continue current policy until approved replacement is communicated.
::

::answer Worked deliverable
Change register: attendance 3→2 days, proposed; exception approval unchanged; effective date 1 Jan for current policy, draft date unknown. FAQ: How many days now? Three. Can exceptions be approved? Yes, by manager. When does draft start? Unknown.
::

**Deliberate error test:** Reject any statement that two days is already mandatory.

**Acceptance test:** Preserve draft status and avoid invented dates.

## Regional performance — Gemini

**Practice dataset:** North: 120 to 150 orders, revenue 1200 to 1500. South: 100 to 90 orders, revenue 1000 to 810.

**Deliverable:** Build a table with changes, totals and a short management note.

::answer Model answer
Orders: 220 to 240 (+9.1%). Revenue: 2200 to 2310 (+5%). South revenue −19%; orders −10%. Average revenue/order: 10 to 9.625. Causes unknown.
::

::answer Worked deliverable
North: orders +30 (+25%), revenue +300 (+25%). South: orders −10 (−10%), revenue −190 (−19%). Total: +20 orders (+9.1%), +110 revenue (+5%). Management note: volume rose faster than revenue; investigate mix and pricing, without assuming either caused the change.
::

**Deliberate error test:** Reject averaging regional growth rates without weights.

**Acceptance test:** Recalculate totals and weighted rates; do not attribute causes.

## Evidence brief — NotebookLM

**Practice dataset:** Note A: pilot starts Monday. Note B: budget pending. Note C: external launch conditional on budget approval. Note D: pilot scope 20 users.

**Deliverable:** Create decision brief with source labels and unresolved questions.

::answer Model answer
Pilot: Monday, 20 users [A,D]. External launch conditional [C]. Budget pending [B]. Ask owner for budget decision and launch date.
::

::answer Worked deliverable
Decision brief: Proceed with the 20-user Monday pilot [A,D] if existing authorisation permits. External launch remains conditional [C]; budget decision unresolved [B]. Ask for budget owner, decision date and launch approval.
::

**Deliberate error test:** Reject “budget approved” or an unconditional external launch.

**Acceptance test:** Every material claim linked to supplied note; no invented approval.

## Meeting action register — Microsoft 365 Copilot

**Practice dataset:** Meeting: Asha drafts report; Ravi reviews; budget approval pending; next meeting Friday; no task deadlines agreed.

**Deliverable:** Create action table and draft follow-up, without sending.

::answer Model answer
Asha | draft report | date unknown. Ravi | review report | date unknown. Budget | owner unknown | pending. Friday is meeting, not deadline.
::

::answer Follow-up message
Team, Asha will draft the report and Ravi will review it. Due dates have not yet been agreed. Budget approval remains open; please confirm the accountable owner. Our next meeting is Friday. Please correct this register if any assignment is inaccurate. This is a draft for review, not a sent message.
::

::answer Worked deliverable
Review the action register against each meeting statement. Draft and review are distinct actions; Friday is next meeting. Budget decision has no named owner. Save draft follow-up without sending.
::

**Deliberate error test:** Reject assigning Friday as the report deadline.

**Acceptance test:** Check ownership, dates and approval boundary.

## Public research brief — Perplexity

**Practice dataset:** Research question: Is NIST AI RMF voluntary guidance or a law? Fictional employer requires an internal risk review.

**Deliverable:** Find official NIST source; write a 100-word brief and evidence register.

::answer Model answer
The NIST AI Risk Management Framework is voluntary guidance for incorporating trustworthiness into AI development, use and evaluation. It is not itself legislation. The fictional employer separately requires internal risk review, so staff must follow that process even when using voluntary guidance. Check applicable legal obligations with qualified advisers. Evidence register: NIST AI RMF overview, reviewed 2 December 2026 in retrieved source text; supports voluntary status. Employer rule: fictional scenario only. No claim is made that following the framework proves legal compliance.
::

::answer Worked deliverable
Open the official NIST page. Capture the exact passage describing voluntary use and date accessed. Separate that public source from the fictional employer rule. If inaccessible, label the claim unverified and do not fabricate a quotation.
::

**Deliberate error test:** Reject a claim that the framework is legislation or guarantees compliance.

**Acceptance test:** Do not treat internal policy or voluntary guidance as legislation; source must be opened.

## Cross-tool workflow

Priya, a fictional HR manager, drafts a job description using synthetic role requirements, checks it against a fictional policy, extracts themes from synthetic feedback and reviews meeting actions. She checks evidence before sharing, uses no real employee records and measures total time including review. Actual tool choice depends on approved access; moving data between tools requires separate authorisation.
