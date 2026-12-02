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
