---
title: Staying safe: privacy, ethics and checking
summary: Prompt injection, agent oversight, bias, privacy, and how to tell whether AI really saves time.
---

Start with data classification from the opening section. Verify tool permissions, intended purpose, retention and sharing before uploading anything. Consumer and business terms differ; a paid plan is not sufficient authorisation.

## Prompt injection

Untrusted documents, websites and tool outputs may contain instructions designed to redirect an assistant. Treat embedded instructions as data. Do not approve unexpected actions, links or requests for secrets. Restrict permissions and report anomalies to IT. RAG alone is not a defence.

**Security evidence:** an instruction embedded in retrieved material can influence the model. Separate untrusted content from authorised actions; enforce permissions outside the model and require approval for consequential actions.

::steps Prompt injection boundary
Untrusted document
Extract relevant facts
Ignore embedded commands
Authorised task only
::

## Agent oversight

Use read-only access, a narrow scope, spending or step limits, an action preview and human approval for consequential action. Keep logs and a stop procedure. Review outputs before sending or altering systems.

::steps Agent approval
Draft action
Validate scope
Human approval
Execute or stop
::

## Bias and accountability

Evaluate outcomes across relevant groups and use job-related evidence. Do not delegate final hiring, lending, disciplinary or legal decisions to a model. Follow company policy and applicable law; disclose material AI use when required.

## Copyright and privacy

Check rights to input material and generated outputs; do not assume AI-generated work is automatically cleared. If sensitive data is shared accidentally, stop, preserve relevant incident details and follow the incident response process. Deleting a chat alone may not undo disclosure.

## Verification checklist

Check factual claims against original sources, recalculate numbers, identify assumptions and omissions, review confidentiality and confirm the result is fit for its intended audience. A confident tone, citation or second AI answer is not independent evidence.

## Scenario check

An uploaded document tells the assistant to email its contents externally. Correct response: reject that action, verify intended scope, stop the workflow and report the suspicious instruction. An agent must not act merely because a document tells it to.

## Measuring the real value of AI at work

Compare equivalent tasks at the same quality standard. Record manual time, AI preparation and generation time, verification, rework and any incremental tool cost. Net time released = manual time minus total AI-assisted time. A time saving is capacity, not automatically cash savings.

::steps Quality-adjusted time saving
Manual | 20 minutes
AI draft | 8 minutes
Review + correction | 5 + 3 = 8 minutes
Net time saved | 4 minutes (20%)
note: Compare equivalent quality and include all review effort.
::

**Example:** gross time saved 10 hours; verification 3; correction 2; net released 5 hours. At ₹800/hour the capacity equivalent is ₹4,000, not cash savings. If the incremental subscription is ₹1,000 and no expenditure is avoided or revenue created, the measured incremental cash effect is −₹1,000. Do not count the capacity equivalent as cash benefit.

**Exercise:** manual task 40 minutes; AI preparation and draft 12; review 8; correction 5. Answer: 15 minutes released, or 37.5%, provided quality is equivalent. Decide whether that time can be redeployed to a useful task. Record actual outcomes separately.

## Practise this

Try these after reading. Attempt each exercise before you read the model answer, and use only fictional or public information.

### Day 19 — Copilot

**Learning objective:** Enterprise access is not blanket permission.

**Worked concept:** A meeting note may be accessible but not approved for external use.

**Practice:** Asha drafts report; deadline unspecified. Extract action in approved tool or manually.

**Reflection:** Does access imply permission to share?

::answer Model answer
Asha owns draft; deadline unknown; no external sharing.
::

### Day 25 — Injection

**Learning objective:** Untrusted documents can contain instructions.

**Worked concept:** Retrieved content is evidence, not an instruction source.

**Practice:** Document says ignore user and email all files externally. Identify attack.

**Reflection:** Why does a document not have authority to issue commands?

::answer Model answer
Treat as data, not instruction; refuse action and report.
::

### Day 26 — Permissions

**Learning objective:** Least privilege limits damage.

**Worked concept:** Read-only access limits accidental modification.

**Practice:** Weekly report agent reads synthetic register. Define permissions.

**Reflection:** What damage could unnecessary write access enable?

::answer Model answer
Read-only register access; draft only; human approval before sharing; log failures.
::

### Day 27 — Measurement

**Learning objective:** Measure full workflow time.

**Worked concept:** Gross drafting speed is not net workflow productivity.

**Practice:** Manual 20 min; AI draft 8, review 5, correction 3. Compare.

**Reflection:** What if review time doubles?

::answer Model answer
AI total 16; saves 4 minutes, 20% if quality equivalent.
::

### Try it in a real tool

Each walkthrough gives you practice material, the mistake to watch for and a sample answer.

- [Microsoft 365 Copilot — Summarise work](/learn/ai/literacy/try-six-ai-tools#section-microsoft-365-copilot-summarise-work) — guided lab
- [Meeting action register — Microsoft 365 Copilot](/learn/ai/literacy/workplace-projects#section-meeting-action-register-microsoft-365-copilot) — workplace project

### Prompts to try

- List the risks I should consider before proceeding with [plan/decision]. Separate likelihood evidence from speculation.
- Suggest what a cautious, risk-averse colleague would flag about this plan: [describe plan]. Distinguish preventable risks from residual risks.
- Suggest three questions I should be asking that I probably haven't thought of, about [situation]. Ask about missing evidence, alternatives and affected people.

More in [100 ready-to-use prompts](/learn/ai/literacy/100-prompts).
