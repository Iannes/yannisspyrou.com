---
title: "When engineering capacity scales faster than engineering judgment"
description: "What a working chart and an autonomous code review reveal about deciding which engineering work is ready to delegate."
tags:
  - ai
  - software engineering
  - agentic systems
  - architecture
draft: true
---

The idea behind [an elastic software engineering workforce](https://yannisspyrou.com/blog/elastic-software-engineering-workforce/) is that I can bring in agents as I need them. I can have one investigate a problem, others implement a change and someone else review it. I can also scale the team back down.

It's easier to see how to scale the capacity to implement a decision than how to scale the judgment that goes into making it.

In [What happens when you stop managing your AI agents?](https://yannisspyrou.com/blog/what-happens-when-you-stop-managing-your-ai-agents/) I described the first autonomous pass on an application that analyses historical data. An orchestrator planned the work, delegated it, revised the backlog, arranged independent review and merged changes that had passed validation.

Some of the most useful work came out of review. A reviewer spotted that a calculation needed more history than was available, and the orchestrator added work to supply it. In another case a reviewer found a counterexample to an implementation that was passing its tests.

## How we ended up designing a renderer

I'd wanted to use an established charting library. The [original architecture](https://github.com/Iannes/yannisspyrou.com/blob/main/research-journal/daily-notes/2026-12-28.md#proportionality-of-engineering-controls) called for us to draw the charts ourselves using native SVG.

There was a reasonable explanation for that decision. None of the libraries under consideration had cleared all the checks we'd put in place around dependency provenance, license notices and offline use. Limiting the renderer to the features we needed made it possible to proceed within those constraints.

There was an engineering cost on the other side of that decision, too. Every feature we chose to implement in SVG became something we'd have to maintain. We'd been quite specific about what it would take to accept somebody else's implementation of a chart. The consequence of those checks was that we were about to take on one of our own.

I asked for conventional supply chain checks appropriate to a presentation dependency. The revised architecture used Lightweight Charts. The analytical engine remained deterministic and the guarantees around historical analysis stayed in place.

When I looked at the result locally, the chart on my screen had a fairly regular pattern to it. I couldn't tell which instrument I was looking at, and there was nowhere to select a symbol.

As it happens, I wasn't looking at any instrument at all. We'd deliberately left the actual analysis out of the smoke test.

The distinction mattered because the whole reason for building the interface was to help me make sense of that analysis. The review reported checks in two browsers and a successful offline rebuild. Looking at it locally, I could see how little that told me about what it would be like to use the application.

Changing the library had settled how to draw the chart. I still wanted to get to the point where I could select an instrument and see the analysis for it. I asked for that usable slice of the application to take priority over further work on individual pieces of infrastructure. Even the way I ran the application during development needed attention. I wanted to use the usual Vite commands. We already had a custom Python launcher for production, and it was becoming part of the development workflow.

## What was ready to delegate?

The missing history is a particularly useful comparison. Once the reviewer identified it, there was a dependency the orchestrator could put in the backlog. The calculation needed that data to be correct.

The renderer also depended on something. It depended on whether the extra assurance we wanted from a third-party library was worth the responsibility of maintaining our own renderer. As far as the architecture was concerned, that decision had already been made.

A reviewer working independently of the implementer can still take the same architectural decision for granted. And in the case of the smoke test, the reviewer and I could agree completely about what worked. Deciding how much further to go before putting real analysis in front of a user was a separate judgment.

That's where I think the ability to allocate more engineers gets interesting. Work can be technically independent enough to proceed in parallel and still depend on a single decision about whether any of it is worth doing. The more of it we start, the more we may commit to an assumption we haven't examined.

Sometimes there's enough work for someone to investigate a decision and very little that's ready to implement until it's settled.

I'd like to keep the rest of that [capacity on standby](https://github.com/Iannes/yannisspyrou.com/blob/main/research-journal/daily-notes/2026-12-30.md#demand-driven-workforce-allocation). That can mean releasing workers as they finish or get blocked and bringing them back when there's useful work for them. There's no need to keep idle sessions running.

The orchestrator exercised some of that restraint [during the first pass](https://yannisspyrou.com/blog/what-happens-when-you-stop-managing-your-ai-agents/#engineering-capacity-as-a-resource). It could have started another task. With the cost of independent review still uncertain, it chose to stop where the work could safely resume.

I made the call on the chart. The orchestrator made the call to stop. Both decisions affected how much implementation work it made sense to take on.

As implementation gets cheaper to allocate, I suspect more of the value of an engineer's time will lie in judging which work is worthwhile, which dependencies are settled, and how much we can actually review and integrate. Keeping every available agent busy could get in the way of doing that work well.
