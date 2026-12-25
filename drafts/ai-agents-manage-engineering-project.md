# What happens when AI agents manage an engineering project?

Working manuscript — not approved for publication.

On Christmas Day 2026, I ran an experiment with a question that has been on my mind for some time: what happens if I stop directing individual coding tasks and instead give an AI orchestrator responsibility for an engineering project?

The result was thirteen merged pull requests in one day. But the number of pull requests is not the reason I find the experiment interesting.

## From coding assistant to engineering workforce

I've been exploring repository-native agent memory: how an agent can recover decisions, unfinished work and evidence without relying on the conversation that originally produced them. I wanted to see how those ideas would behave in a real project rather than only in isolated recovery tests.

The application was a personal trading research desk. The initial scope was deliberately offline and deterministic. No live accounts, trades or runtime language models were involved. The goal was to build a foundation for technical analysis and options research using synthetic data, while leaving unavailable market data and vendor-specific methods explicitly unresolved.

I gave an orchestrator permission to plan, delegate, review and merge validated work. I retained control over the trading methodology and external integrations. The orchestrator was also required to maintain a dependency-aware backlog and persist recoverable state throughout execution.

This is what I mean by an elastic software engineering workforce: specialized agents coordinated around a common project, with capacity adjusted to the work and available resources.

## What happened during the day

The first pass established the architecture, data contracts and an offline replay engine. The extended pass added session aggregation, exact split adjustments, technical indicators, multi-session history, volume profiles, options evidence, standard expiration breakevens, manual portfolio coverage and structured command-line diagnostics.

Across both passes, the orchestrator reported 17 distinct delegated Cloud sessions, 20 continuation turns, 13 merged pull requests and no failed session admissions. The final suite contained 96 tests, run successfully by the reviewer in four environment configurations.

I checked the merge records and the repository's execution checkpoint with a separate conversational assistant. The review records identify tested revisions, commands and findings. I did not personally rerun the tests. The project is private, so these figures describe an inspected case study, not a publicly reproducible benchmark.

## The reviewer was more interesting than the test count

One implementation passed its author's tests but accepted malformed or future-dated last-trade values. A separate reviewer reproduced the problem, and the engineer corrected it before the orchestrator merged the change.

A later defect was more consequential. Conflicting terms for an existing short option outside the current scan could cause the coverage calculation to overstate available shares. The reviewer demonstrated the failure at the precise information cutoff. The corrected implementation withheld the result rather than presenting unsupported capacity.

There were also numeric boundary failures and a missing-file traceback. These led to dedicated hardening tasks rather than being forgotten after the initial review.

Passing tests were not treated as sufficient evidence for acceptance. The reviewer had a separate responsibility: challenge the implementation, find counterexamples and verify corrections. The extended pass reused one reviewer session across ten engineering sessions. That provides separation from the authors, although it is not the same as independent teams or independent models.

## Requirements emerged during execution

The technical indicator implementation exposed a product gap: one regular session of half-hour bars is insufficient to initialize a period-14 RSI. The reviewer identified the limitation, and the orchestrator created and prioritized a multi-session history task.

I also noticed the absence of CI and the need for a reproducible environment during our audit. Rather than immediately assigning those tasks, I chose to observe what the orchestrator would do. It later recorded both as an engineering requirement.

That is not a controlled demonstration of independent discovery. The project already contained reproducibility constraints and the first report acknowledged missing CI. What it does show is that the orchestrator incorporated the concern into its own backlog without a new instruction from me.

## Knowing when to stop

The experiment was bounded by available computational resources. The orchestrator stopped at a clean, validated boundary, with a recorded next task and no active development sessions reported. The five-hour allowance had reset between passes, and the final rounded reading was 11% remaining.

These readings are not exact task costs. I cannot infer productivity per euro or compare this workflow fairly with a human engineering team from them.

The important operational detail is that stopping did not require abandoning the project state. The repository contained the next action, completed work and verification evidence.

## What this experiment does not establish

One day is not enough to establish sustained autonomy, production readiness or economic superiority. The application is still offline and synthetic. CI remains unfinished, real-data access is unresolved, and independently calculated indicators are not claimed to reproduce proprietary vendor methods.

There is also a risk that agents share blind spots. Distinct review sessions help, but they do not eliminate that risk. Future experiments need to examine recovery across interruptions, increasing complexity, rework and the actual cost of validation.

## Where I want to take this

I am interested in the engineering process more than the volume of generated code. Can a group of agents maintain a coherent architecture, discover missing requirements, challenge each other's work and resume after interruption without requiring a human to coordinate every task?

This first day provides a concrete example worth investigating further. It is not the final answer.

---

Editorial notes (remove before publication): Source is research-journal/daily-notes/2026-12-25.md, including the end-of-day audit. Private source identifiers are not public citations. First-person framing is proposed for owner review; verify voice against existing articles before approval. No distinct editorial reviewer has reviewed this manuscript yet.
