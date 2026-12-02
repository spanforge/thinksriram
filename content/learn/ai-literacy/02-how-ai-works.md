---
title: How AI works, in plain language
summary: What AI, machine learning and generative AI are, and why a fluent answer can still be wrong.
---

## AI, ML and generative AI

AI is the broad field of systems performing tasks associated with intelligence. Machine learning learns patterns from data; generative AI produces new content. A language model generates tokens (words, word fragments or other units) conditioned on available context. It can use tools or retrieved sources, but plausible language is not evidence of truth.

::steps AI, ML and generative AI
AI | Broad field of intelligent systems
Machine learning | Learns patterns from examples
Generative models | Produce new content
note: A common nested relationship; AI also includes non-learning systems.
::

## How we arrived here

Earlier AI included rules, statistical learning and recommendation systems. The transformer architecture introduced in 2017 accelerated many language-model developments. Public conversational assistants expanded access in 2022; subsequent systems added reasoning, tool use, multimodal inputs and agentic workflows. Not all AI uses transformers.

::steps Language generation
Input | Prompt and available context
Model | Computes token probabilities
Generation | Selects tokens sequentially
Review | Check the resulting claims
note: Simplified language-model pipeline.
::

## Models, products and reasoning

A model produces outputs; a product adds interface, permissions, memory and tools. Reasoning-oriented models may spend more computation on difficult tasks. Their displayed explanations are not proof of correct reasoning. Use a faster mode for simple drafting and compare accuracy, latency and cost for complex work.

## Training, adaptation and inference

Training adjusts numerical parameters using examples and an objective. Pre-training typically builds broad capabilities; post-training may use demonstrations, preferences or other feedback to shape behaviour. Inference uses the resulting parameters to process a request. A chat does not necessarily change those parameters. Product memory and retrieval are separate mechanisms.

**Worked example:** a support model learns patterns from sample tickets during training. At work it receives a new ticket and an approved policy at inference time. If the policy changes, retrieval can supply the new text without retraining.

**Try:** explain which stage changes model parameters, and which supplies a new policy. Answer: training changes parameters; retrieval supplies context at inference.

::steps Training versus inference
Training data
Parameter adjustment
Learned model
Inference | New input → output
::

## Why fluent answers can be wrong

A language model can generate a likely continuation without checking a database of facts. Missing context, ambiguous instructions, stale information and imperfect retrieval can all contribute to errors. Confidence in wording is not calibrated evidence.

**Example:** a report says sales increased from 100 to 120 units. A model adds that a campaign caused growth. The arithmetic is supported; the causal explanation is not. Ask for a source for each causal claim, then remove unsupported assertions.

**Try:** distinguish a supported calculation from a causal claim. Answer: growth is 20%; cause unknown.

::steps Confidence is not evidence
Fluent assertion
Check source
Supported?
Accept or revise
::

## Retrieval, context and memory

Retrieval-augmented generation (RAG) retrieves relevant material to inform generation, sometimes repeatedly during a task. A file upload may instead supply text directly. Retrieval can miss evidence. The context window is the maximum input/output capacity supported by a model, not a guarantee that every available file is supplied. Memory is a separate product capability.

::steps Two ways to supply evidence
Direct context | Provide relevant text to the model
Retrieval | Search a collection for relevant passages
Generation | Use supplied evidence to answer
Verification | Open and check the original source
note: Retrieval and direct context may coexist; neither guarantees truth.
::

## Embeddings and retrieval

An embedding is a numerical representation used to compare items by properties such as semantic similarity. A search for “travel reimbursement” may find “expense claims” even without identical wording. Similarity does not establish correctness or authority.

**Example:** a search retrieves a 2024 travel policy allowing 60 days but misses a 2026 amendment requiring 30 days. The answer may cite a real but superseded source. Check dates, authority and completeness; retrieve the amendment explicitly. RAG supplies retrieved information to generation, potentially over multiple steps.

::steps Retrieval failure
Question
Retrieve relevant passages
Missing passage?
Flag gap before answering
::

## Practise this

Try these after reading. Attempt each exercise before you read the model answer, and use only fictional or public information.

### Day 1 — AI vs ML

**Learning objective:** AI is a broad category; classification and generation are different tasks.

**Worked concept:** A thermostat using a fixed threshold is automation; a learned spam classifier is ML.

**Practice:** Classify a spam filter and a text generator; explain why neither necessarily understands intent.

**Reflection:** Would a rule-based spam filter necessarily be machine learning?

::answer Model answer
A spam filter classifies messages; a text generator produces content. Both may use ML.
::

### Day 3 — Tokens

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

### Day 4 — Hallucinations

**Learning objective:** Plausibility is not proof.

**Worked concept:** A profit calculation establishes a difference, not its cause.

**Practice:** Revenue 100, costs 80. Ask for profit and reject a claim that marketing drove it.

**Reflection:** What evidence would establish a marketing effect?

::answer Model answer
Profit 20; cause of performance unknown.
::

### Day 6 — Context and memory

**Learning objective:** Context is current input; memory is a separate product feature.

**Worked concept:** Current input and stored preferences are different mechanisms.

**Practice:** Earlier instruction: no promised dates. Later note: launch pending. Summarise both.

**Reflection:** What would you need to restate in a fresh session?

::answer Model answer
Launch pending; no date promised.
::

### Prompts to try

- Explain [concept/term] in plain language, as if to someone with no technical background. Use one analogy and explain its limits.
- Give me three real-world analogies to help me remember what [concept] means. Explain where each analogy breaks down.
- Give me a simple mental model to understand [complex topic]. Label simplifications and exceptions.

More in [100 ready-to-use prompts](/learn/ai/literacy/100-prompts).
