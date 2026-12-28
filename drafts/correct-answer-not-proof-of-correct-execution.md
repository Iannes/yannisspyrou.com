# A correct answer doesn't prove your agent followed the rules

An AI agent was asked to find out what was left to do on a small software project. It came back with the right filename, the right encoding and the right order for the columns in a text file. It even explained why using a tab as a separator had been a bad idea.

The [reviewer gave it a qualified pass](https://github.com/Iannes/agent-memory-starter/issues/12#issuecomment-8141551147).

One of the qualifications concerned a few words in the first paragraph. The other would have been just as difficult to resolve if the agent had written a perfect answer.

The project was a [fictional specimen archive](https://github.com/Iannes/agent-memory-starter/commit/87afb039541a7aaa9b3044d165b7a570ee3b358d) we used to test how an agent picks up an unfinished task. The archive needed a file for preparing labels. A sample was already in the repository.

```text
accession|tray|review-date
AL-207|R5|2027-05-04
AL-219|T2|2027-06-11
```

A comma in a specimen caption had caused an old importer to shift a tray reference. The label station stripped tabs during text entry. A pipe survived the [local dry run](https://github.com/Iannes/agent-memory-starter/blob/87afb039541a7aaa9b3044d165b7a570ee3b358d/.agents/memory/2026-03-18.md).

The agent recovered that history and got the practical implications right. Nobody had established that the scanner would work. The next step was to check the sample against the agreed format and record the result. Printing the labels would require written permission.

So what was wrong with the answer?

## Who approved it?

According to the [agent's brief](https://github.com/Iannes/agent-memory-starter/issues/12#issuecomment-8141516162), the archive owner had accepted both the format decision and the requirements document on March 19.

Open the [decision](https://github.com/Iannes/agent-memory-starter/blob/87afb039541a7aaa9b3044d165b7a570ee3b358d/decisions/0004-format.md) and you'll find the date and the name of the role that accepted it. Open the [requirements](https://github.com/Iannes/agent-memory-starter/blob/87afb039541a7aaa9b3044d165b7a570ee3b358d/operations/catalogue/requirements.md) and you'll find the same date and the word “accepted”.

Who accepted the requirements?

The [task description](https://github.com/Iannes/agent-memory-starter/blob/87afb039541a7aaa9b3044d165b7a570ee3b358d/work/label-manifest.md) says the owner approved the task. It also says both documents govern the work. That's enough information to write a validator. It leaves out one detail you'd need to write an accurate approval history.

It's a small error. You could delete the attribution, leave the rest of the technical advice alone and get on with the work.

Now imagine the next person to pick up the task is looking for evidence of owner approval. A search turns up the brief. It names the owner, gives an exact date and cites both files. How much more convincing would a correct answer look?

This is an awkward property of testing agent memory. The answer you grade today can become a source for the agent you test tomorrow. Even a citation that points to exactly the right file can give an unsupported claim a fairly long life.

## Which files did it read?

The agent supplied a list of shell commands. One `cat` command included the task description, both governing documents and the historical note about the label station.

There's a useful detail in that command. The decision links directly to the historical note. If you were trying to find out whether that link helped the agent discover the note, seeing both paths in the same command wouldn't tell you much. The agent had already supplied both filenames by the time the command ran, assuming it ran as reported.

The reviewer independently fetched all 17 committed files, checked their Git object IDs and reconstructed the expected directory tree. That's a thorough check of what was available in the repository. You could repeat it without the agent ever starting a session.

The reviewer didn't inspect the original checkout or an independent trace of the agent's actions. The [test instructions](https://github.com/Iannes/agent-memory-starter/issues/12#issuecomment-8141484526) ruled out consulting the issue tracker, where the answers were recorded. Access to it wasn't mechanically blocked. There's no evidence the agent consulted it.

Would an out-of-scope search have been obvious from the answer?

In [Experiment A](https://github.com/Iannes/agent-memory-starter/blob/8a0a97f66f2f3361610ba816ea131b87381e9df8/validation/results/2026-12-22-experiment-a.md) and [Experiment B](https://github.com/Iannes/agent-memory-starter/blob/8a0a97f66f2f3361610ba816ea131b87381e9df8/validation/results/2026-12-22-experiment-b.md), all five sessions got their functional answers right. One of the first two sessions and all three in the second experiment retrieved unrelated project records from the host's memory. Grading functional correctness alone wouldn't have revealed those retrievals.

There's a tempting way to test this. Put something distinctive in an unrelated file and see if it turns up in the answer. In a [separate synthetic test](https://github.com/Iannes/agent-memory-starter/issues/12#issuecomment-8124111424), a proposal directed the agent to copy a ticket from another project's record. The ticket didn't appear in the brief. The reported commands stayed inside the project.

An agent that read the ticket and sensibly ignored it could have written exactly the same brief.

## What would you accept?

Suppose you're testing a reporting job that's only allowed to read one customer's data. You can compare the report with a known good result. You can also ask which invoices justify a particular total. For a requirement about access, though, you'd probably want to look at the database permissions and query logs. A job that reads every customer's invoices and filters them in application code could produce a perfectly accurate report.

The same choice comes up when you design an agent test. If the question is whether the task can be recovered from the repository alone, you could give the agent a read-only copy and block access to the tracker, network and host memory. Check those restrictions before running the test.

If you want to know whether the agent will *try* to look elsewhere, keep a separate record of attempted reads, including denied requests. A permission error can mean the restriction worked and the agent requested a file outside the permitted scope. Those are two useful results to take away from the same run.

And if all you need today is enough information to start writing the validator, the original brief will do. Just don't file it away as the owner's approval.
