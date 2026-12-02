---
title: What today’s AI tools can do
summary: Agents, connected tools, deep research, finished documents and automated workflows, explained simply.
---

## Agents, computer use and interoperability

An assistant can answer or draft; an agent can execute multiple steps using tools, with autonomy ranging from predefined workflows to adaptive planning. Computer use operates interfaces. MCP standardises connections to tools and resources; security depends on implementation, authentication and permissions. Start read-only and require approval before consequential actions.

::steps Delegated work and controls
Goal | Define scope and success criteria
Tools | Read only authorised resources
Review | Check intermediate results
Approval | Human approves consequential action
note: Agent autonomy varies; approval is a designed control.
::

::steps Connected applications
Assistant | Requests a permitted operation
Connector / MCP | Exposes tools and resources
Service | Enforces identity and access
Audit | Record and review actions
note: A protocol is not an authorisation mechanism by itself.
::

## Multimodality and synthetic media

Models may process text, images, audio and video, or generate media. Use them to explain a chart or create an illustrative diagram, but check units, transcription, labels, copyright and consent. Synthetic speech and images can impersonate people; verify important requests through an independent channel.

## Small models, open weights and local AI

Some models can run on local devices or private infrastructure; others require hosted services. Open weights are not necessarily open source or commercially unrestricted. Smaller models may be sufficient for routine tasks. Local operation does not automatically make an application secure.

## Developments to understand in late 2026

Evaluate connected tools, multimodal inputs, research capabilities and delegated workflows on approved tasks. Availability, reliability and cost vary by product and configuration. This edition does not make claims about specific November 2026 releases or benchmarks.

## Deep research: evidence, not just answers

A research assistant may search, retrieve and synthesise multiple sources. Give it a question, date range, inclusion criteria and source hierarchy. Ask for a claim-to-source register and unresolved disagreements. Open the original sources; check publication dates and whether the cited passage actually supports the claim. A long report is not proof of comprehensive research.

::steps Deep research workflow
Question | Define scope and date range
Evidence | Locate primary sources
Synthesis | Compare claims and disagreements
Audit | Check each material citation
note: Research quality depends on coverage and evidence.
::

## From chat to finished artifacts

Some assistants create editable documents, slides, spreadsheets and code. Specify the audience, required format and acceptance criteria. Open the exported file in its native application. Check formulas, slide overflow, document headings, accessibility and links. A plausible preview does not prove the file works.

## Repeatable workflows

A one-off request ends with a response. A workflow starts with a trigger, reads authorised inputs, performs bounded steps and records results. Example: every Monday read a synthetic project register, identify overdue items, draft a summary and queue it for approval. Do not grant sending rights until the owner approves the content. Test missing records, duplicate triggers and failed connections; provide a stop procedure.

::steps Repeatable workflow
Trigger | Scheduled or event-based start
Process | Read, transform and validate
Approval | Review before external effects
Record | Log results and stop on failure
note: Design for duplicate triggers and failed connections.
::

## India and workforce implications

Adoption and job consequences vary by organisation and role. Automation may change tasks, eliminate roles or create new ones. Check applicable data protection requirements with your privacy or legal team; this handbook is not legal guidance. Begin with low-risk work and measure quality, rework and time, not just output volume.

## Practise this

Try these after reading. Attempt each exercise before you read the model answer, and use only fictional or public information.

### Day 7 — Agents

**Learning objective:** An agent can act through tools; permission is not judgment.

**Worked concept:** A draft-only assistant cannot send until a separate authorised action occurs.

**Practice:** Design draft-and-send workflow for fictional client.

**Reflection:** What should happen when approval is refused?

::answer Model answer
Draft, check, obtain human approval, then send only if authorised.
::

### Day 18 — NotebookLM

**Learning objective:** Grounded research still needs source checks.

**Worked concept:** Source-grounded answers still depend on source completeness.

**Practice:** Note A pilot Monday; B budget pending. Summarise.

**Reflection:** What happens if the budget note is missing?

::answer Model answer
Pilot Monday [A]; budget unresolved [B].
::

### Day 20 — Perplexity

**Learning objective:** Distinguish primary guidance from legal requirements.

**Worked concept:** Voluntary guidance and an employer rule can coexist.

**Practice:** Find official NIST AI RMF page and check its status.

**Reflection:** Why is a search snippet insufficient?

::answer Model answer
Voluntary guidance; retain exact source passage. If offline, mark verification pending.
::

### Try it in a real tool

Each walkthrough gives you practice material, the mistake to watch for and a sample answer.

- [NotebookLM — Source-grounded research](/learn/ai/literacy/try-six-ai-tools#section-notebooklm-source-grounded-research) — guided lab
- [Perplexity — Research a public fact](/learn/ai/literacy/try-six-ai-tools#section-perplexity-research-a-public-fact) — guided lab
- [Evidence brief — NotebookLM](/learn/ai/literacy/workplace-projects#section-evidence-brief-notebooklm) — workplace project
- [Public research brief — Perplexity](/learn/ai/literacy/workplace-projects#section-public-research-brief-perplexity) — workplace project

### Prompts to try

- Give me a one-page briefing on [topic]: background, current state, open questions. Use dated primary sources and flag conflicting evidence.
- Summarise this article and flag anything that seems like opinion rather than fact: [paste article]. Separate reported facts, interpretation and opinion.
- Extract every specific number, date, and figure mentioned in this document, as a list: [paste document]. Include units and page or section locations.

More in [100 ready-to-use prompts](/learn/ai/literacy/100-prompts).
