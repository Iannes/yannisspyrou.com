---
title: "When engineering capacity scales faster than engineering judgment"
description: "Independent tasks can depend on the same unresolved decision. That matters when engineering teams can put more agents to work on demand."
tags:
  - ai
  - software engineering
  - agentic systems
  - architecture
draft: true
---

Adding agents lets us act on an engineering decision faster. It gives us no guarantee that we’ve made a better decision. In fact, a poor decision can become more consequential as we give more agents work that depends on it.

With an elastic engineering workforce, we can expand and contract capacity on demand. We can distribute an investigation across agents, split up the implementation and assign others to review it. The familiar problem of organizing an engineering team still applies. We need to know which pieces of work are independent enough to proceed in parallel.

It’s easy to spot a dependency when one engineer needs code another has yet to write. A shared decision can be harder to see. Two agents can each complete their assignment without waiting for the other, while both depend on the same assumption about what the product should do.

That’s why clear requirements matter from the start. Looking back at our own autonomous engineering work, insufficient clarity about the intended product was one of the problems we identified. People and the language models they work with need a common vocabulary for the domain. They also need to understand the reasoning behind architectural decisions, including where those decisions apply. A rule can be perfectly clear and still be too broad.

In one project, strict checks on the origin and licensing of dependencies and their use offline made drawing a chart directly in SVG a reasonable choice. I judged those controls excessive for the presentation layer and asked for an established charting library. The requirement that the same inputs produce the same analytical results stayed in place.

A technical review can establish that an implementation satisfies a requirement. Establishing that the requirement serves the product takes a different kind of judgment. More reviewers checking the implementation against the same requirement may never challenge it.

Requirements will change as we learn. We don’t have to settle every open question at the outset. We do need to resolve the ones that could change the work we’re about to assign. An investigation may be ready to start well before the implementation is. Its most useful outcome may be a decision to build nothing.

The number of agents we put to work should reflect both the demand for the work and how much of it can actually proceed. When there’s no useful work ready, we can release the agents and retain the ability to call on them again.

As execution gets easier to scale, engineering judgment may account for a greater share of the value an engineering team provides. An elastic workforce needs clear objectives, a shared understanding of the problem and sound judgment to turn available capacity into useful work.
