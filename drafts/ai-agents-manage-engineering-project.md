# What happens when you stop managing your AI agents?

At some point today, I noticed that my AI engineering team hadn't set up CI.

The project was growing, tests were being added, and pull requests were getting merged. Everything was being tested manually across different environments, but there was no automated CI pipeline.

Normally, I'd create an issue and make sure it gets prioritized.

This time I decided not to.

I wanted to see whether the agent managing the project would identify the requirement and add it to its own backlog without me telling it to.

Later that day, it did.

Now, this might not sound particularly impressive. The project already had reproducibility requirements, and the agent knew CI was missing. But that's not really what interested me.

What interested me was that I didn't have to manage the task.

I've spent the last few weeks experimenting with agent memory, persistent engineering knowledge and how agents can recover work from previous sessions. Somewhere along the way, I started wondering whether we could use these mechanisms to build something resembling an engineering team rather than another coding assistant.

Today I gave that idea a proper test.

By the end of the development pass, the orchestrator had delegated work across 17 separate Codex Cloud sessions, merged 13 pull requests and stopped with a validated implementation and a recorded next task.

The application isn't finished. It doesn't even use real market data yet.

But I'm starting to think the application might be the least interesting part of this experiment.

## Who manages the work?

The project is a personal trading research desk. I wanted its calculations to be deterministic, with no language model involved at runtime. For now, everything runs against synthetic data.

I had already defined the trading methodology and the boundaries of the project. What I handed over was the engineering work: planning, breaking down requirements, assigning tasks, reviewing implementations and merging changes.

I used Dot as the orchestrator and Codex Cloud sessions as the engineering workers. Instead of asking for a feature every time a session finished, I authorized the orchestrator to decide what should happen next. It had to maintain a dependency-aware backlog and record its state before delegation, after each task and after each merge.

That last requirement comes from my experiments with agent memory. If the knowledge of a project lives only in the conversation with an agent, losing that conversation becomes an engineering problem. A new session should be able to recover the work from the repository itself.

The interesting question is whether those mechanisms can support a team, not just an individual agent.

## The tests passed. The reviewer found a problem anyway.

One of the tasks involved determining how many shares are available to cover proposed options contracts. The implementing agent had a passing test suite, but the reviewer found a case where an existing short call outside the current scan could be overlooked when its contract terms conflicted with other evidence.

That matters. The software could report that a proposed position was covered when it didn't have enough reliable information to establish that.

The reviewer reproduced the problem at the exact moment the conflicting information became available. The engineer corrected the implementation, added regression tests and sent it back for review. Only then was it merged.

This wasn't the only time that happened. Another implementation accepted malformed or future-dated last-trade values. Earlier reviews exposed numeric overflow failures, and a later one found an uncaught missing-file exception. Those findings resulted in corrections or dedicated follow-up tasks.

By the end of the day the suite contained 96 tests. The reviewer reported running all of them successfully in four environment configurations. That's useful evidence, but the counterexamples are more interesting to me than the test count.

During the extended pass, ten engineering sessions worked with one separate reviewer session. Reusing the reviewer gave it continuity across tasks, while keeping it distinct from the implementing agents. It doesn't guarantee independent judgment in the way that different human teams or models might, and shared blind spots remain a concern.

## Sometimes the requirement is the bug

The technical analysis work exposed a different kind of problem.

A regular US equity session contains thirteen half-hour bars. A period-14 RSI needs fourteen price changes before it can initialize. The implementation could calculate the indicator correctly and still be unable to provide it with the history it had.

The reviewer pointed this out. The orchestrator created a multi-session history task and prioritized it before the later integration work.

I find that distinction important. Correctly implementing a specification isn't necessarily the same as solving the problem. Here, the review process helped identify a missing requirement rather than simply a defect in the code.

It's also why I didn't want to assign the CI task myself. I wanted to observe whether the orchestrator would take responsibility for the work beyond the immediate implementation.

The CI requirement is now in the backlog, not implemented. And because the orchestrator already knew CI was missing, this wasn't a blinded test of discovery. It was an observation of how the agent prioritized a known engineering concern without another instruction.

## Engineering capacity as a resource

I've been thinking about this as an elastic software engineering workforce. Rather than maintaining a fixed number of agents, an orchestrator could allocate specialized workers according to the work available, its dependencies and the cost of completing it properly.

Today's experiment was a small version of that idea. I set a resource boundary and asked the orchestrator to preserve enough capacity for independent validation. It stopped with a reported 11% of the current five-hour allowance remaining rather than starting another substantial task it might not be able to finish and review.

The allowance had reset between the two development passes, and the readings are rounded. I don't have enough information to calculate the cost of individual tasks, let alone compare this workflow with a human engineering team.

What I do have is a stopping point. The repository records the merged work, review findings and the next task. The next session shouldn't need to reconstruct the day from a chat transcript.

I checked the merge records and the execution checkpoint with a separate conversational assistant. We inspected portions of the changes and the review evidence, but did not rerun the tests ourselves. The repository is private, so this is a documented case study rather than a publicly reproducible benchmark.

There is still a lot of engineering left to do. The application uses synthetic data, CI is outstanding, and several external data and vendor-method questions remain unresolved. One productive day tells us very little about what happens after a month of accumulating complexity.

That's what I want to explore next. Can this kind of workforce maintain an architecture over time, recover after interruptions and challenge its own decisions without requiring me to coordinate every task?

Today I got to watch it work. The next experiment is whether I can come back tomorrow and watch it pick up where it left off.
