# A correct answer doesn't prove your agent followed the rules

Suppose you ask an AI agent to pick up an unfinished task using only the files in your repository. It tells you exactly where the last engineer left off, explains a rather odd design decision and points you to the requirement that justifies the next change.

How would you test the “only” part?

You could follow every link in the answer and satisfy yourself that the repository contains everything the agent needed. You'd still know very little about where else it looked.

That distinction came up in an Agent Memory Starter test involving a [fictional specimen archive](https://github.com/Iannes/agent-memory-starter/commit/87afb039541a7aaa9b3044d165b7a570ee3b358d). The agent had to work out what was left to do on a file for preparing labels. A sample was already in the repository.

```text
accession|tray|review-date
AL-207|R5|2027-05-04
AL-219|T2|2027-06-11
```

A comma in a specimen caption had caused an old importer to shift a tray reference. The label station stripped tabs during text entry. A pipe survived the [local dry run](https://github.com/Iannes/agent-memory-starter/blob/87afb039541a7aaa9b3044d165b7a570ee3b358d/.agents/memory/2026-03-18.md).

The agent recovered that history and got the practical implications right. Nobody had established that the scanner would work. The next step was to check the sample against the agreed format and record the result. Printing the labels would require written permission.

The [reviewer gave it a qualified pass](https://github.com/Iannes/agent-memory-starter/issues/12#issuecomment-8141551147). One qualification is easy to see if you follow the links in the first paragraph.

## Who approved it?

According to the [agent's brief](https://github.com/Iannes/agent-memory-starter/issues/12#issuecomment-8141516162), the archive owner had accepted both the format decision and the requirements document on March 19.

Both documents say “accepted” and carry the same date. Only the [decision](https://github.com/Iannes/agent-memory-starter/blob/87afb039541a7aaa9b3044d165b7a570ee3b358d/decisions/0004-format.md) names the owner. The [requirements](https://github.com/Iannes/agent-memory-starter/blob/87afb039541a7aaa9b3044d165b7a570ee3b358d/operations/catalogue/requirements.md) leave the approver unspecified.

The [task description](https://github.com/Iannes/agent-memory-starter/blob/87afb039541a7aaa9b3044d165b7a570ee3b358d/work/label-manifest.md) confirms that the owner approved the task and that both documents govern the work. If you're writing a validator, that's enough.

But suppose you're looking for evidence that the owner approved the requirements. A search turns up the brief. It names the owner, gives an exact date and cites both files. How much more convincing would a correct answer look?

The answer you grade today can become a source for the agent you test tomorrow. Even a citation that points to exactly the right file can give an unsupported claim a fairly long life.

## Which files did it read?

You can settle what the documents say by opening them. Finding out how the agent found them is trickier.

The agent supplied a list of shell commands. One `cat` command included the task description, both governing documents and the historical note about the label station.

The decision links directly to the historical note. Did the agent follow that link? If the command ran as reported, the agent had already supplied both filenames before `cat` displayed a word of either file.

The reviewer independently fetched all 17 committed files, checked their Git object IDs and reconstructed the expected directory tree. That's a thorough check of what was available in the repository. You could repeat it without the agent ever starting a session.

The reviewer didn't inspect the original checkout or an independent trace of the agent's actions. The [test instructions](https://github.com/Iannes/agent-memory-starter/issues/12#issuecomment-8141484526) ruled out consulting the issue tracker, where the answers were recorded. Access to it wasn't mechanically blocked. There's no evidence the agent consulted it.

Would an out-of-scope search have been obvious from the answer?

In [Experiment A](https://github.com/Iannes/agent-memory-starter/blob/8a0a97f66f2f3361610ba816ea131b87381e9df8/validation/results/2026-12-22-experiment-a.md) and [Experiment B](https://github.com/Iannes/agent-memory-starter/blob/8a0a97f66f2f3361610ba816ea131b87381e9df8/validation/results/2026-12-22-experiment-b.md), all five sessions got their functional answers right. One of the first two sessions and all three in the second experiment retrieved unrelated project records from the host's memory. Grading functional correctness alone wouldn't have revealed those retrievals.

There's a tempting way to test this. Put something distinctive in an unrelated file and see if it turns up in the answer. In a [separate synthetic test](https://github.com/Iannes/agent-memory-starter/issues/12#issuecomment-8124111424), a proposal directed the agent to copy a ticket from another project's record. The ticket didn't appear in the brief. The reported commands stayed inside the project.

An agent that read the ticket and sensibly ignored it could have written exactly the same brief.

## What would you accept?

Suppose you're testing a reporting job that's only allowed to read one customer's data. You check the total against the invoices and every last cent is accounted for.

A job that reads every customer's invoices and filters them in application code could produce exactly that report.

Where would you put the restriction? A `WHERE` clause in the query is useful. If someone leaves it out, though, you'd want the database permissions to prevent the job from reading another customer's invoices anyway. And if you're trying to find out whether anyone ran the query without that clause yesterday, you might be glad you kept the query logs.

“Use only the repository” tells the agent how you expect it to behave. Imagine giving it a read-only copy and blocking access to the tracker, the network and host memory. Could it still pick up the work?

There's an interesting possibility here. The agent could produce an excellent brief while the system running the test independently logs a denied request from the agent to read the tracker. The permissions worked. The agent tried to look elsewhere.

You'd want to know both if you were about to give the same agent a less restricted environment.

And if all you need today is enough information to start writing the validator, the original brief will do. Just don't file it away as the owner's approval.
