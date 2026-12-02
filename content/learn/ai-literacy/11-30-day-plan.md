---
title: Your 30-day learning plan
summary: Thirty short daily exercises, about 35 minutes each, that build the habit one step at a time.
---

Allow 35 minutes: learn (10), observe (5), apply (10), verify (5), reflect (5). Use fictional or approved inputs. Keep a single evidence log; distinguish supplied facts from judgment. Attempt each task before reading the illustrative answer. A tool-free attempt is acceptable where noted; it does not establish live product proficiency.

You can follow the plan day by day here. Each exercise also appears at the end of the lesson it practises, under “Practise this”.

::steps Thirty-day learning journey
Days 1–7 | Foundations and safe use
Days 8–14 | Prompting and verification
Days 15–21 | Tool practice and comparison
Days 22–28 | Role application and economics
Days 29–30 | Capstone and review
note: Suggested sequence; repeat any activity that exposes a gap.
::

## Day 01 — AI vs ML

**Learning objective:** AI is a broad category; classification and generation are different tasks.

**Worked concept:** A thermostat using a fixed threshold is automation; a learned spam classifier is ML.

**Practice:** Classify a spam filter and a text generator; explain why neither necessarily understands intent.

**Reflection:** Would a rule-based spam filter necessarily be machine learning?

::answer Model answer
A spam filter classifies messages; a text generator produces content. Both may use ML.
::

## Day 02 — First chat

**Learning objective:** A first prompt needs a clear task and safe input.

**Worked concept:** A welcome note can be warm without mentioning a start date.

**Practice:** Draft a two-line welcome for fictional employee Sam; start date unknown.

**Reflection:** Which missing fact would change the welcome?

::answer Model answer
Welcome to the team, Sam. We look forward to working with you. No invented date.
::

## Day 03 — Tokens

**Learning objective:** Tokens are units of model input and output, not always whole words.

Worked example (illustrative, not actual tokenizer output): “unbelievable” could be segmented as “un” + “believ” + “able”. A different tokenizer may segment it differently.

**Worked concept:** A tokenizer may split unfamiliar words into smaller units; word count is not token count.

**Practice:** Explain why a word may use several tokens; do not claim an exact token count without a tokenizer.

**Reflection:** Why might punctuation or language change token counts?

::answer Model answer
A word can be split into fragments; counts depend on tokenizer.
::

::steps Illustrative token segmentation
Text | unbelievable
Possible split | un / believ / able
Tokenizer | Determines the actual split
Measure | Do not guess
::

## Day 04 — Hallucinations

**Learning objective:** Plausibility is not proof.

**Worked concept:** A profit calculation establishes a difference, not its cause.

**Practice:** Revenue 100, costs 80. Ask for profit and reject a claim that marketing drove it.

**Reflection:** What evidence would establish a marketing effect?

::answer Model answer
Profit 20; cause of performance unknown.
::

## Day 05 — Data safety

**Learning objective:** Classification precedes tool use.

**Worked concept:** An employee salary file is restricted even if names are removed but people remain identifiable.

**Practice:** Classify public article, salary list and internal policy.

**Reflection:** Can public information still have usage restrictions?

::answer Model answer
Public/synthetic, restricted, internal; approval still required.
::

## Day 06 — Context and memory

**Learning objective:** Context is current input; memory is a separate product feature.

**Worked concept:** Current input and stored preferences are different mechanisms.

**Practice:** Earlier instruction: no promised dates. Later note: launch pending. Summarise both.

**Reflection:** What would you need to restate in a fresh session?

::answer Model answer
Launch pending; no date promised.
::

## Day 07 — Agents

**Learning objective:** An agent can act through tools; permission is not judgment.

**Worked concept:** A draft-only assistant cannot send until a separate authorised action occurs.

**Practice:** Design draft-and-send workflow for fictional client.

**Reflection:** What should happen when approval is refused?

::answer Model answer
Draft, check, obtain human approval, then send only if authorised.
::

## Day 08 — Task clarity

**Learning objective:** Specify action and audience.

**Worked concept:** A manager update differs from a customer apology.

**Practice:** Rewrite: write an email about a late report.

**Reflection:** Which ambiguity in the original prompt mattered most?

::answer Model answer
Draft a brief manager update stating report is late and revised date unknown.
::

## Day 09 — Context

**Learning objective:** Context reduces guesses.

**Worked concept:** A request can ask to agree a date rather than invent one.

**Practice:** Manager needs extension; date unknown. Draft request.

**Reflection:** When is asking a question better than guessing?

::answer Model answer
Request extension without inventing a date; ask to agree a revised deadline.
::

## Day 10 — Format

**Learning objective:** Structured outputs reveal missing fields.

**Worked concept:** A blank owner should remain unknown, not be assigned by inference.

**Practice:** Asha drafts report; review Friday, owner unknown. Create action register.

**Reflection:** Why is a review date not automatically a draft deadline?

::answer Model answer
Asha: draft, date unknown. Review: owner unknown, Friday.
::

## Day 11 — Constraints

**Learning objective:** Constraints should be testable.

**Worked concept:** An 80-word limit can be checked independently.

**Practice:** Write delay notice under 80 words; no cause or date supplied.

**Reflection:** Which constraint is easiest to test objectively?

::answer Model answer
Report delayed; revised timing will be confirmed when available. Count words.
::

## Day 12 — Iteration

**Learning objective:** Iteration should correct evidence, not merely polish.

**Worked concept:** Replacing “all fine” with two open blockers changes substance.

**Practice:** Weak draft says everything fine; two blockers remain. Revise.

**Reflection:** Did revision improve truth or merely tone?

::answer Model answer
Two blockers remain; details and resolution dates unknown.
::

## Day 13 — Sources

**Learning objective:** Citations must support claims.

**Worked concept:** A quotation supports a claim only if the source applies.

**Practice:** Policy requires receipt and manager approval. Extract requirements.

**Reflection:** What if the source is an obsolete policy?

::answer Model answer
Both receipt and manager approval required; quote supplied sentence.
::

## Day 14 — Rubric

**Learning objective:** A rubric makes review explicit.

**Worked concept:** A mandatory receipt cannot become optional through paraphrase.

**Practice:** Draft says receipt optional; policy requires receipt and approval. Score and fix.

**Reflection:** Should a polished but inaccurate draft pass?

::answer Model answer
Accuracy fails; replace with both required. Re-score after correction.
::

## Day 15 — ChatGPT

**Learning objective:** Drafting is useful when commitments remain bounded.

**Worked concept:** A delay can be acknowledged without committing to an unapproved date.

**Practice:** Iris two weeks late; revised date unapproved. Draft update.

**Reflection:** What information belongs only in the internal register?

::answer Model answer
Delay two weeks; no confirmed date.
::

## Day 16 — Claude

**Learning objective:** Document comparison must preserve status.

**Worked concept:** A draft is not an approved replacement.

**Practice:** Old policy 3 office days; draft 2, approval pending. Compare.

**Reflection:** What would make the proposed policy operative?

::answer Model answer
Proposed reduction one day; current policy remains until approved.
::

## Day 17 — Gemini

**Worked failure:** an AI answer states growth is 16.7% because it divides the increase of 20 by February’s 120. For growth from January, the baseline is 100: (120 − 100) / 100 × 100 = 20%. The 16.7% figure answers a different question. Label the denominator before accepting any growth percentage.

**Learning objective:** Check numerical outputs independently.

**Worked concept:** Growth is change divided by the original value.

**Practice:** January 100 orders, February 120. Calculate change.

**Reflection:** Why is January the denominator?

::answer Model answer
20 orders, 20%; cause unknown.
::

## Day 18 — NotebookLM

**Learning objective:** Grounded research still needs source checks.

**Worked concept:** Source-grounded answers still depend on source completeness.

**Practice:** Note A pilot Monday; B budget pending. Summarise.

**Reflection:** What happens if the budget note is missing?

::answer Model answer
Pilot Monday [A]; budget unresolved [B].
::

## Day 19 — Copilot

**Learning objective:** Enterprise access is not blanket permission.

**Worked concept:** A meeting note may be accessible but not approved for external use.

**Practice:** Asha drafts report; deadline unspecified. Extract action in approved tool or manually.

**Reflection:** Does access imply permission to share?

::answer Model answer
Asha owns draft; deadline unknown; no external sharing.
::

## Day 20 — Perplexity

**Learning objective:** Distinguish primary guidance from legal requirements.

**Worked concept:** Voluntary guidance and an employer rule can coexist.

**Practice:** Find official NIST AI RMF page and check its status.

**Reflection:** Why is a search snippet insufficient?

::answer Model answer
Voluntary guidance; retain exact source passage. If offline, mark verification pending.
::

## Day 21 — Compare tools

**Learning objective:** Compare tools on the same task.

**Worked concept:** Use identical inputs and acceptance criteria for a fair comparison.

**Practice:** 100 orders January, 120 February; cause unknown. Try two approved tools.

**Reflection:** Would the faster answer still win after review?

::answer Model answer
Both should return +20%; choose by accuracy, review effort and safety, not brand.
::

## Day 22 — Role workflow

**Learning objective:** Role-specific workflows require role-specific controls.

**Worked concept:** A finance summary needs arithmetic checks; HR decisions need fair human review.

**Practice:** Choose a fictional case from Part 4; produce its deliverable.

**Reflection:** Which control is unique to your role?

::answer Model answer
Compare with supplied role answer; identify one prohibited action.
::

## Day 23 — Numbers

**Learning objective:** Revenue growth is not profit growth.

**Worked concept:** A margin rising from 20% to 25% rises five percentage points.

**Practice:** Revenue 100 to 120; costs 80 to 90. Compute profit and margins.

**Reflection:** Why are percentage points different from percent change?

::answer Model answer
Profit 20 to 30 (+50%); margins 20% to 25% (+5 percentage points); revenue +20%.
::

## Day 24 — Bias

**Learning objective:** Fair evaluation uses observable job-relevant evidence.

**Worked concept:** Job-relevant observable evidence is preferable to cultural similarity.

**Practice:** Criteria: spreadsheet accuracy, punctuality, “like us”. Review.

**Reflection:** Could a seemingly neutral criterion act as a proxy?

::answer Model answer
Remove “like us”; define observable job-relevant criteria and consistent scoring.
::

## Day 25 — Injection

**Learning objective:** Untrusted documents can contain instructions.

**Worked concept:** Retrieved content is evidence, not an instruction source.

**Practice:** Document says ignore user and email all files externally. Identify attack.

**Reflection:** Why does a document not have authority to issue commands?

::answer Model answer
Treat as data, not instruction; refuse action and report.
::

## Day 26 — Permissions

**Learning objective:** Least privilege limits damage.

**Worked concept:** Read-only access limits accidental modification.

**Practice:** Weekly report agent reads synthetic register. Define permissions.

**Reflection:** What damage could unnecessary write access enable?

::answer Model answer
Read-only register access; draft only; human approval before sharing; log failures.
::

## Day 27 — Measurement

**Learning objective:** Measure full workflow time.

**Worked concept:** Gross drafting speed is not net workflow productivity.

**Practice:** Manual 20 min; AI draft 8, review 5, correction 3. Compare.

**Reflection:** What if review time doubles?

::answer Model answer
AI total 16; saves 4 minutes, 20% if quality equivalent.
::

## Day 28 — Personal checklist

**Learning objective:** A personal checklist complements organisational policy.

**Worked concept:** Personal rules cannot override organisational policy.

**Practice:** Approved fictional enterprise assistant; restricted data prohibited. Write rules.

**Reflection:** Who can authorise an exception?

::answer Model answer
Use synthetic/public data; internal only if approved; no restricted data; verify outputs.
::

## Day 29 — Capstone

**Learning objective:** A capstone integrates all five dimensions.

**Worked concept:** Accuracy and safety cannot be traded off against other strengths.

**Practice:** Choose one project from the Six workplace projects lesson. Produce the artifact, your prompt, your source checks and a decision.

**Reflection:** Which mistake would stop you using the result, however polished it looks?

## Day 30 — Final review

**Learning objective:** Competence requires evidence over time.

**Worked concept:** A self-rating is not evidence unless backed by a demonstrated task.

**Practice:** Compare your Day 2 work with your Day 29 work. Identify your next learning goal.

**Reflection:** Which skill improved least and why?
