# The elastic software engineering workforce

A few days ago, while discussing a project I've been working on around agent memory, I asked a question.

What if you had a deadline you couldn't meet with your existing engineering capacity, but you could spawn a thousand agents?

Would the project actually get done faster?

It's tempting to think of this as a question about how quickly AI can write code. But a thousand agents writing code is probably the easy part of the problem.

Getting them to build the same application is a different story.

## What happens before the code gets written?

When I think about the engineering teams I've worked in, a lot of the important work happened before anyone started implementing a feature.

We had to understand the problem, discuss possible approaches, agree on interfaces and decide how a change would fit into the existing application. Some decisions could be made by individual engineers. Others affected several teams and needed to be discussed together.

Those conversations weren't incidental to software development. They were part of the work.

If we suddenly had a thousand agents available, I wouldn't want all of them to start implementing features. I'd want to know which decisions had already been made, which parts of the system could evolve independently and which changes needed to be coordinated.

Imagine two agents implementing different parts of a feature. One assumes an API returns a nullable field. The other assumes it always contains a value. Both implementations can be perfectly reasonable in isolation, and both can pass their own tests.

Now imagine that happening across hundreds of tasks.

An agreed contract, with a test that enforces it, would resolve much of that ambiguity before either agent starts writing code.

Architecture becomes particularly important here because it determines which work can actually happen in parallel. A well-defined boundary gives agents room to make local decisions without constantly consulting each other. A poorly defined one turns every implementation into another coordination problem.

## Why I call it elastic

With cloud infrastructure, we can provision more computing capacity when we need it and release it when we don't. We still have to design applications that can take advantage of that capacity. Adding servers doesn't automatically make a sequential operation faster.

I've been wondering whether we could think about engineering capacity in a similar way.

A project might need several implementation agents for a period of time, then more reviewers, then only one agent investigating a difficult architectural problem. The number of workers would depend on the work rather than being a fixed property of the team.

That's what I mean by an elastic software engineering workforce.

The analogy has its limits. An engineering agent isn't a stateless compute instance. Its output depends on the information it receives, the decisions it makes and the behavior of other agents. Provisioning another worker also creates work for whoever has to coordinate and validate its output.

The interesting metric isn't how many agents we can run. It's how much useful, integrated work we can complete with the capacity we allocate.

## Who coordinates a thousand agents?

I don't think a single orchestrator should try to manage a thousand individual workers directly.

A more plausible arrangement would resemble the hierarchical structure of a large engineering organization. A project-level orchestrator maintains the overall objectives, architectural constraints and dependencies. Smaller groups take responsibility for particular subsystems, and individual agents work within those boundaries.

Not every decision needs to travel up the hierarchy. A team should be able to resolve local implementation questions. Changes to a shared interface, on the other hand, need to reach the teams that depend on it.

The same applies to memory. Giving every agent access to the entire history of a large project doesn't necessarily help it understand its task. Project-wide architectural decisions, subsystem knowledge and task-specific working state could be maintained at different scopes.

I've been exploring the foundations of this in [Agent Memory Starter](https://github.com/Iannes/agent-memory-starter). Our small recovery experiments suggest that agents can recover useful project context from repository records without needing the conversation that produced them. They also exposed problems with stale summaries and irrelevant memory retrieval.

That doesn't establish that hierarchical memory works at scale. But it gives us a reason to investigate whether a worker can join a team, recover the knowledge relevant to its responsibility and leave without taking that knowledge with it.

The hierarchy itself could become a bottleneck, of course. If every local decision requires approval from a central agent, we've simply recreated a slow organization with faster workers.

## A small experiment in engineering capacity

On Christmas Day I gave an AI orchestrator responsibility for developing an offline trading research application. It could plan work, delegate implementation, create issues, arrange independent reviews and merge validated changes within boundaries I had defined.

By the end of the day it had reported 17 distinct delegated Codex Cloud sessions and 13 merged pull requests. The final reviewer reported 96 passing tests across four environment configurations.

I've written about that experiment in [What happens when you stop managing your AI agents?](/blog/what-happens-when-you-stop-managing-your-ai-agents).

What matters for this discussion is that the orchestrator wasn't simply distributing a list of features. It identified missing requirements, scheduled corrective work and stopped at a recoverable boundary when its resource allowance was nearly exhausted.

One of the reviewers found that a technical indicator couldn't initialize with the amount of historical data available. That led to a new task which had to be completed before integration could proceed.

Another review exposed a defect in the calculation of available portfolio coverage. The implementation needed correction and another review before it could be merged.

Neither problem would have been solved by adding more implementation agents to unrelated tasks.

The experiment was small, the application is unfinished and the evidence comes from inspected repository records rather than tests I independently reran. The 17 sessions are a count across the day, not 17 concurrent workers. We haven't measured a scaling curve or demonstrated that this approach is faster than a human team.

But it gives us something concrete to work with: engineering capacity was being allocated according to emerging requirements, dependencies and validation needs, rather than a fixed sequence of coding prompts.

## When more workers make things slower

Consider a project with ten independent implementation tasks and one shared architectural decision that hasn't been made yet.

We could start all ten tasks immediately. If the decision later invalidates half their assumptions, we've paid for work that needs to be repeated.

Or we could spend some time resolving the shared decision first and then distribute the tasks.

There are situations where exploring several alternatives in parallel makes sense. But that's different from implementing ten production changes against an unsettled contract. The orchestrator needs to understand which kind of work it is allocating.

Review capacity matters too. If ten agents can produce changes faster than one reviewer can understand them, the queue grows. Adding more implementation agents doesn't address the bottleneck.

I'd like to see how much of that review can be made deterministic. Contract tests, static analysis, dependency rules and reproducible builds can check many properties without asking a language model to reason about them repeatedly. Other questions, such as whether an implementation solves the right problem, still need judgment.

This is where I think conventional software engineering becomes more important, not less. The better we can express a constraint as an executable check, the less coordination we need to perform through conversation.

## How would we know if it works?

I don't want to judge this idea by the number of sessions launched or lines of code generated.

I'd like to run the same bounded engineering problem with different allocations of workers, while keeping the acceptance criteria and architectural constraints comparable. Measure the time until integrated, validated delivery, including review and rework. Track defects, conflicting changes, resource consumption and how much human intervention was required.

Then try a problem with more dependencies and see whether the same organization still works.

Perhaps a small group of agents will outperform a larger one. Perhaps the best arrangement will change depending on whether we're exploring an architecture, implementing independent components or resolving integration defects.

That's the part I'm interested in finding out.

For now, a thousand agents is a thought experiment. The [elastic workforce research direction](https://github.com/Iannes/agent-memory-starter#future-research-elastic-software-engineering-workforce) is deliberately separate from the current memory starter's acceptance criteria.

We already know how to ask an AI to write code. What I want to understand is how to design an engineering environment that can make use of additional intelligence without accumulating an equivalent amount of coordination work.

If engineering capacity becomes easier to provision, knowing when to provision it might become one of the more interesting engineering problems.
