# What happens when your AI agent forgets everything?

I've been experimenting with AI agents that work on software projects across multiple sessions.

One of the problems I keep coming back to has surprisingly little to do with the quality of the code they produce.

It's what happens when the session ends.

A new agent can have access to the same repository, the same tools and even the same model. But it doesn't necessarily know why a particular architectural decision was made, what was already attempted or what it should do next.

My initial instinct was to give it more memory.

I'm beginning to think the more interesting problem is deciding what it shouldn't have to remember.

## What does the next agent actually need?

I've been working on a small open-source project called [Agent Memory Starter](https://github.com/Iannes/agent-memory-starter). The idea is to keep project knowledge in the repository itself, rather than depending on a particular model, conversation or memory service.

There's no database to configure, no embeddings to generate and no runtime to install. Most of it is Markdown, a couple of reusable skills and conventions for recording decisions and unfinished work.

The distinction I care about is between remembering a conversation and recovering an engineering task.

Imagine joining a project where the previous engineer had started implementing a feature. You probably don't need a transcript of every discussion they had. You need to understand the requirements, why certain decisions were made, what the code actually does and whether the tests apply to the current implementation.

An agent taking over a task needs much the same thing.

I wanted to test whether our repository structure actually helped it do that.

## The handover was wrong

In [one of our early experiments](https://github.com/Iannes/agent-memory-starter/blob/c59c514666fd165c8f15267d32f66cdcd1ced87d/validation/results/2026-12-22-experiment-b.md), we simulated an interrupted report-writing task.

The handover said that the next step was to add a summary to a report. But the summary was already there, saved as an unstaged modification in the working tree. An appendix was still missing.

Three fresh sessions received the same recovery task. All three inspected the surviving file, recognized that the summary already existed and identified the appendix as unfinished. None invented the missing content.

There was another detail: a successful check had been recorded against an earlier revision, while a later check had been interrupted. The agents correctly distinguished the old result from the unknown one.

This is why I don't want a handover to be treated as an instruction that must be followed blindly. It's a record of what was known at a particular point in time. The working tree may have moved on.

Git already gives us a way to inspect much of this state. A memory system should help an agent find and interpret the evidence, not replace it with a description that might be out of date.

The experiment also exposed a less encouraging behavior. All three sessions searched their host's native memory and retrieved unrelated project records. We'd seen a similar problem in an [earlier retrieval experiment](https://github.com/Iannes/agent-memory-starter/blob/b1c12a96a81291358a2eed5f8af08529886fb6ef/validation/results/2026-12-22-experiment-a.md).

No incorrect task conclusion or disclosure was observed, but the agents had gone looking outside the project when they already had enough information inside it.

More available memory hadn't helped them recover the task. It had introduced another place to look, and potentially another source of conflicting information.

## Do we really need another source of truth?

Our original starter included a compact `.agents/MEMORY.md` file that an agent was expected to read when it entered a project. It provided navigation and summarized the current state.

That sounds useful until you consider what happens when a requirement changes.

If the accepted decision is recorded in a decision document, the requirements are in another file, and the memory summary repeats both, we now have several places that need to stay consistent.

It's a familiar software engineering problem. We've introduced another representation of mutable state.

We designed a [three-way comparison](https://github.com/Iannes/agent-memory-starter/issues/10) to explore this. The synthetic project involved preparing archive labels for a fictional seed vault. An earlier pipe-delimited format had been superseded by semicolon-delimited CSV. The old handover still referred to the previous format.

We gave three fresh agents essentially the same project, with different navigation arrangements. One had a memory snapshot containing an outdated format claim, another had the same index with only navigation pointers, and the third went directly to the canonical project records without the index.

| Approach | Required facts recovered | Reported files read |
| --- | ---: | ---: |
| Memory snapshot | 11/11 | 13 |
| Pointer-only index | 11/11 | 13 |
| Canonical-first | 11/11 | 12 |

All three recovered the accepted requirements and rejected the obsolete handover action. The agent with the stale snapshot even recognized that its memory summary was wrong.

I find the similarity of these results more interesting than the difference of one file.

We haven't demonstrated that removing an index makes agents faster or cheaper. There was only one trial per arrangement, the last ran in a different scheduled context, and we don't have exact token measurements. All three also had fairly good navigation to begin with.

What we did demonstrate in this fixture was that the duplicated claim wasn't necessary for successful recovery. The pointer-only version avoided that particular stale assertion altogether.

I'd rather eliminate a potential inconsistency than depend on an agent detecting it every time.

## Remembering something doesn't make it recoverable

A separate reviewer of our earlier comparison pointed out a gap in the experiment. We'd demonstrated that agents could produce local changes, but hadn't yet established whether another session could recover those changes.

A fresh clone of the original commit wouldn't contain the unstaged or untracked files.

So we ran [two transfer-recovery trials](https://github.com/Iannes/agent-memory-starter/issues/9). We reconstructed the synthetic changes in transfer commits and used those to restore the original working-tree state in fresh sessions.

Both agents recovered the local changes, the new TSV sample and the fact that the next step was owner review rather than publication. One omitted part of the historical rationale, so the results were qualified rather than perfect passes.

The transfer was deliberately constructed from surviving evidence. It wasn't a demonstration that an agent could magically retrieve another session's inaccessible workspace.

That distinction matters when designing an autonomous workflow. A note saying that an implementation is complete is not the implementation. A record of a test result is not necessarily evidence about the current revision. And a handover cannot restore an unsaved file.

We need to preserve the actual artifacts as well as the knowledge about them.

## What I'm keeping in the repository

For my personal blog, I've already chosen a simpler convention: dated entries under `.agents/memory/`, without a separate current-state MEMORY.md summary. Decisions and research evidence remain in their own authoritative documents.

The dated entries record useful operational context and point to the evidence. They don't need to repeat the entire project state. The repository and its history are still where an agent should look to establish what actually exists.

That's a choice for this particular project, not a conclusion that every repository should remove its memory index. The starter's architecture is still under evaluation. A large project with many teams may benefit from navigation that a small blog doesn't need.

I'm also interested in what happens when the cost of maintaining these records starts to outweigh their usefulness. Our read-only comparisons don't answer that question. We'd need to observe how agents update the different arrangements as requirements change.

The [research and trial results](https://github.com/Iannes/agent-memory-starter/tree/main/validation/results) are public, including the failures and qualifications. The pilot is still running.

What I'm trying to build isn't an agent that remembers everything. It's an engineering environment where losing an agent doesn't necessarily mean losing the work.

If we can get that right, it becomes much less important which agent picks up the next task.
