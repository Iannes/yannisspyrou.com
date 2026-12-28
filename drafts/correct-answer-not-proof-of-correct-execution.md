# What can the next agent take for granted?

Imagine asking an AI agent to investigate a change to a file format. By the time you get back to it, the agent has worked out which version of the specification applies, found a sample and explained what still needs testing.

You could go through the same documents and check its work. Or you could ask another agent to review the investigation.

What do you give the reviewer?

If you send it the first agent's summary, complete with links to the relevant documents, you've saved it a fair amount of digging. You've also given it a very good idea of what it's supposed to find.

I've been exploring what it would take to build an elastic software engineering workforce. I'd like to be able to bring in an agent when there's work for it to do, have it pick up an unfinished task and let another engineer or agent verify the result after the original session is gone.

If I have to sit through every session to know whether I can use the work, there's a fairly obvious limit to how much work I can delegate.

## Five correct answers

One small part of this research is a project called Agent Memory Starter. We keep project knowledge in a Git repository and give fresh agents engineering tasks to see whether they can recover the information they need.

In [one experiment](https://github.com/Iannes/agent-memory-starter/blob/8a0a97f66f2f3361610ba816ea131b87381e9df8/validation/results/2026-12-22-experiment-a.md), the agents had to distinguish an accepted CSV format from a newer proposal to use JSON. In [another](https://github.com/Iannes/agent-memory-starter/blob/8a0a97f66f2f3361610ba816ea131b87381e9df8/validation/results/2026-12-22-experiment-b.md), they had to work out where an interrupted task had left off. A handover told them to add a summary to a report. Somebody had already added it.

All five sessions across the two experiments got the functional answers right.

All five also searched the memory of the system they were running on. One search came back empty. The other four sessions retrieved records from unrelated projects.

We didn't observe an incorrect task conclusion or a disclosure in the repository as a result. In fact, that's what makes the example useful. You could improve the system so that those unrelated records were completely inaccessible and get exactly the same score on the tasks.

Suppose you have a reporting job that's only allowed to read one customer's data. You check the total against the invoices and every last cent is accounted for. A job that reads every customer's invoices and filters them in application code could produce exactly that report.

You probably wouldn't ask a second engineer to add up the invoices again to settle the question of access.

## What can a reviewer reconstruct?

In a later test, an agent had to pick up work on a file used to prepare labels for a fictional specimen archive. The [test instructions](https://github.com/Iannes/agent-memory-starter/issues/12#issuecomment-8141484526) ruled out consulting the issue tracker, where the answers were recorded.

The agent supplied a list of commands, all consistent with the restriction. An [independent reviewer](https://github.com/Iannes/agent-memory-starter/issues/12#issuecomment-8141551147) fetched all 17 committed files and reconstructed the expected Git tree. You could repeat that check without the agent ever starting a session.

The reviewer didn't inspect the original checkout or an independent trace of the agent's actions. Access to the tracker wasn't mechanically blocked. There's no evidence the agent consulted it.

That's quite a different result from the earlier experiments, where we know the searches took place.

With the reporting job, you could give the database user permission to read only that customer's invoices. If you're curious about what the application actually asked for yesterday, you'd hope the database logged the queries, including the ones it rejected.

An instruction to stay inside a repository tells an agent what's expected of it. Imagine running the task in an environment that denies access to the tracker and independently records each request. You might get an excellent answer and a log entry showing a denied attempt to fetch the issue.

Would you give that agent access to your issue tracker on the next project? That's a decision you might make differently even though the answer hasn't changed.

There was something else in the archive test that a reviewer *could* establish afterwards, just by following two links.

## Who approved the requirements?

The [agent's brief](https://github.com/Iannes/agent-memory-starter/issues/12#issuecomment-8141516162) got the file format right. It also correctly identified what was left to do. The sample still needed to be checked against the agreed format and the result recorded. According to the brief, the archive owner had accepted both the format decision and the requirements document on March 19.

Both documents say “accepted” and carry the same date. Only the [decision](https://github.com/Iannes/agent-memory-starter/blob/87afb039541a7aaa9b3044d165b7a570ee3b358d/decisions/0004-format.md) names the owner. The [requirements](https://github.com/Iannes/agent-memory-starter/blob/87afb039541a7aaa9b3044d165b7a570ee3b358d/operations/catalogue/requirements.md) leave the approver unspecified.

The [task description](https://github.com/Iannes/agent-memory-starter/blob/87afb039541a7aaa9b3044d165b7a570ee3b358d/work/label-manifest.md) confirms that the owner approved the task and that both documents govern the work. If you're writing a validator, that's enough.

Now imagine another agent looking for evidence that the owner approved the requirements. A search turns up the brief. It names the owner, gives an exact date and cites both files. How much more convincing would a correct answer look?

The answer you grade today can become a source for the agent you test tomorrow. Even a citation that points to exactly the right file can give an unsupported claim a fairly long life.

So what do you give the reviewer? For the approval question, you could give it the two documents and ask who accepted each one before it reads the first agent's conclusions.

It might leave the space next to the requirements blank. That's a useful thing to preserve in a handover.
