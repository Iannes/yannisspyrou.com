---
title: "What if all your AI agents agree on the wrong product?"
description: "How a single assumption about a user's workflow can survive implementation, integration and review, and why it matters when AI agents plan their own work."
tags:
  - ai
  - software engineering
  - agentic systems
draft: true
---

One of the things that stood out to me about [letting AI agents manage an engineering project](/blog/what-happens-when-you-stop-managing-your-ai-agents/) was that a reviewer identified a missing requirement.

We wanted to calculate a technical indicator. With the amount of historical data available to the application, the calculation couldn't even get started. The agent managing the project added a task to make more history available.

Looking back at the same project, a personal trading research desk, I think we were drifting away from what I wanted to end up with. The workflow I eventually settled on was much narrower. I wanted to receive notifications.

How was the reviewer supposed to work that out?

Given the calculation and the data, an engineer could demonstrate that we needed more history. There was very little about either of them that would tell an engineer how I wanted to spend my morning.

I suspect I hadn't defined the end product precisely enough. It's also possible that what I wanted changed as the work progressed. The capabilities of the tools available to us and the amount of engineering effort we were putting into controls may have influenced where we ended up. In hindsight it's particularly easy to describe a simpler product once you've had the benefit of exploring a more complicated one.

## Who's looking at the screen?

Take a hypothetical example from a different domain. Imagine you're building something to help a developer keep track of failed builds across several repositories.

An agent puts together a plan. Collect the build results, expose the latest status of each repository through an API and display the failures on a single page. Give the developer a link to the logs for each failure.

There's a perfectly reasonable end-to-end test for this. Fail a build, open the page and follow the link to the correct logs.

Now suppose the developer is quite happy with the page their existing CI provider gives them. The problem is that they push a change, go back to their editor and find out over lunch that the build failed ten minutes after they started work.

Try running the test again. This time leave the page closed.

That's a fairly important detail to agree on before anyone starts designing the API. If the developer wants a message in their existing chat application when their build fails, we might be able to configure an integration the CI provider already offers.

We could have caught this during review. A reviewer might well ask why we're building another page. But look at what we've given the reviewer to work with. The ticket says the developer should be able to see all the failed builds in one place. The code does that. Even the end-to-end test starts by assuming the developer will go looking for them.

Where did we get that requirement from?

## How much work can we start before we find out?

When I wrote about an [elastic software engineering workforce](/blog/elastic-software-engineering-workforce/), I was interested in how much work we could distribute once we'd agreed on the interfaces between components.

In this example we could agree on every interface. We could even have the collection, API and frontend work reviewed by separate agents. Their agreement would tell us very little about whether the developer ever intended to open that page. All three assignments came from the same plan.

There's nothing particularly new about discovering this in a software project. What's interesting to me is what happens to the interval between proposing a solution and showing somebody what it does.

If an agent can turn a suggestion into a backlog and allocate workers as soon as the tasks are ready, quite a lot of engineering can fit into that interval. And the better we get at making those tasks independent, the more of them we can start before we get an answer to a question they all depend on.

We could use some of that capacity to shorten the interval. In the build example, how soon could we show the developer what happens after they push a broken change and go back to their editor? A demonstration using a single repository might be enough to find out that they only want a message when a build they started fails. That would change which events we need to process and who should receive them.

That's the kind of detail I'd like the engineer implementing the integration and the engineer reviewing it to be able to trace back to the person who asked for it.

In [Agent Memory Starter](https://github.com/Iannes/agent-memory-starter), we're proposing that the owner of a new project [confirm a written description of the product](https://github.com/Iannes/agent-memory-starter/blob/7b469c1deb4d466ab1feb4648c1bf559642acb9f/docs/requirements-discovery.md) before an agent plans or delegates implementation. Part of that description is what someone should be able to do and how we'll know it works. In this example I'd also want to record that we can leave the existing build page alone.

The proposal uses Matt Pocock's [Grill With Docs](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/grill-with-docs/SKILL.md) to work through decisions with the owner and document what the terms mean as we go. A [follow-up proposal](https://github.com/Iannes/agent-memory-starter/blob/37ef38afe1098042c10c1c18528cb5ae01ca38bb/docs/post-discovery.md) covers turning that agreement into a specification, working through outstanding decisions and breaking the work into tickets.

At the time of writing, both changes are still under review. We haven't run a comparison to find out whether doing this would save us any work. Asking someone to explain their entire development workflow every time they want to fix a broken link to the logs would be a fairly effective way of wasting their time. The proposal lets routine, well-defined changes on established projects proceed without another interview.

There's a cost in the other direction too. I might happily approve a written description of a dashboard and only realize how little use I have for it after a day of forgetting to open it.

That's why I'd like to measure the time it takes to get to a workflow the owner has actually tried and accepted, including the time spent answering questions and the work we end up throwing away.

If we can have as many engineering agents as we need, how soon can we find out we don't need to build the dashboard?
