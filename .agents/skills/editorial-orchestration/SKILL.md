---
name: editorial-orchestration
description: Coordinate an authorized editorial cycle using persistent research evidence, readiness-based writing and independent review.
---

# Editorial orchestration

Use only for an owner-requested or separately authorized scheduled editorial cycle. This skill defines procedure, not authorization to create schedules, delegate or publish. For the approved Dot pilot, read the [editorial pilot authorization](../../../docs/editorial/editorial-pilot.md) for the applicable bounded delegation exception.

## Recover and assess

Read AGENTS.md, relevant dated memory, research-journal/README.md, ARTICLE-IDEAS.md, relevant dated journal notes, drafts and published articles. Inspect current Git state and open editorial PRs before changing anything. Follow research-capture, research-documentation, technical-writing, evidence-verification, editorial-review, SEO and memory skills as applicable. Treat repository evidence as canonical; do not assume access to separate chats.

Identify genuinely new insights, changed evidence, unresolved questions and existing drafts that would benefit from revision. An article is ready for drafting when it has a distinct engineering question or perspective, sufficient attributable evidence, a meaningful contribution beyond existing articles and a safe public scope. Hypotheses may be explored if clearly distinguished from findings. If evidence or the owner's perspective is missing, record the gap or ask; do not invent it. No article quota.

## Plan and allocate

Prefer improving an existing draft over creating a duplicate. Select the highest-value ready candidate, or stop with no manuscript changes. Maintain the article tracker as the editorial backlog. Record a recoverable checkpoint before consequential work: revision, candidate, evidence pointers, intended changes, approval state and next action.

When explicitly authorized to delegate, verify the execution context supports delegation and inspect available resource capacity. Use a writer and a separate reviewer for a substantive manuscript; the coordinator owns integration and evidence reconciliation. Give each agent scoped evidence, applicable skills, output path and boundaries. Do not send private conversations or private repository contents. Do not let agents publish or modify experimental repositories. Avoid concurrent edits to the same draft. If delegation is unavailable, report it; never describe self-review as independent review.

## Review and persist

Require review of factual accuracy, evidence links, distinction between observation and hypothesis, originality, author voice, privacy, overlap with published work and relevant SEO guidance. Resolve material findings before marking a draft ready for owner review. Preserve unresolved findings and review provenance. Review the actual final revision; changes affecting findings require re-review. Never manufacture a reviewer result.

Save unpublished manuscripts only in drafts/. Update ARTICLE-IDEAS.md and dated memory with evidence pointers, draft revision, review status, resource usage if available and exact next action. Use authorized GitHub writes; verify success. Do not overwrite owner edits or merge conflicting work without resolution. Keep published content unchanged until explicit approval of the exact manuscript.

## Resource and stopping policy

Use a small adaptive budget, bounded by the owner's explicit authorization. Approved pilot scope is at most one substantive manuscript per cycle, one writer and one independent reviewer, with necessary corrections only within the authorized budget. Delegation is permitted only under the linked pilot authorization or another explicit owner authorization. Check capacity before and after each delegated session; preserve resources for normal usage and separate engineering pilots. If capacity cannot be assessed reliably, avoid starting additional delegated work. Stop at a recoverable boundary rather than weakening review. Do not purchase resources or change other workflows.

## Cycle report

Report new insights, readiness decisions, drafts changed or deliberately left unchanged, evidence and review results, actual delegation and resource limitations, blockers and next action. A no-change cycle is valid. Do not claim publication, deployment or independent review unless verified. Scheduling and publication require separate owner authorization.

## Editorial selection and stopping judgment

Before allocating a writer or reviewer, make a concise, reasoned selection decision under the writing style's publication-value guidance. Consider reader benefit, distinct contribution, evidence readiness, overlap and whether the material is better used in another article. Prefer an existing draft only if its premise still merits development. Respect owner-deferred candidates: do not reopen without explicit owner authorization. For other candidates, deferral, combination, abandonment or a no-manuscript cycle are valid outcomes; preserve evidence and record the disposition and rationale in the tracker. Writers and reviewers may challenge the premise at any stage; the coordinator should reassess rather than automatically request another revision. Do not treat completed artifacts as a quota or use a numerical scoring rubric. Existing delegation and publication limits remain unchanged.

## Owner-approved outline gate

Before commissioning or substantively revising a manuscript, prepare a concise outline (roughly five minutes to review) and obtain explicit owner approval of that outline. State the central argument, reason to write, actual supporting observations and evidence, intended narrative progression, reader takeaway or open question, and scope boundaries. The outline is a planning artifact, not a mandatory manuscript structure. A prioritized topic, prior reviewer approval, silence or scheduled-cycle authorization is not outline approval. If approval is absent, present the outline, persist its text or durable pointer and approval state in the tracker or an unpublished planning record, and stop before writer allocation. Do not use hypothetical scenarios as substitutes for real engineering observations; if evidence cannot be used publicly, identify the gap and defer or seek owner guidance. The writer must follow the approved argument and scope; material changes require renewed owner approval before continuing. Independent review must assess alignment with the approved outline and documented author perspective in addition to existing checks. Final manuscript approval remains separate. PR #4's rejected manuscript is not authorization to rewrite it. No change to schedule, delegation limits or publication authorization.

## Evidence-complete writing brief and bounded roles

The owner clarified on 2026-12-31 that the outline is a writing brief, not a research assignment. Dot retrieves and selects existing canonical journal material and owner perspectives; it must not initiate open-ended exploration to manufacture an article. Before requesting outline approval, provide the actual substance for each narrative unit: the point to make, concrete documented observations, relevant reasoning, evidence links or short public-safe extracts, and qualifications. State the central argument, reader takeaway and explicit exclusions (including unnecessary project promotion, invented examples and unrelated themes). An outline made of questions or instructions to explore is not ready. An unresolved research question may be the article's subject, but its uncertainty and existing reasoning must be supplied, not delegated for invention. If material is insufficient, identify the specific gap and defer or ask the owner; do not burn resources on repeated exploratory sessions. Once approved, the writer's task is prose composition and polishing: natural transitions, clarity and structure within the supplied substance. No new research agenda, examples, opinions or conclusions; flag missing evidence or conflicts to the coordinator. The reviewer checks traceability, accuracy and fidelity to the approved brief, not whether a different article might be more interesting. Bounded source verification remains appropriate; it does not authorize scope expansion. No change to existing delegation or schedule limits.

## Argument-first brevity and review

Apply the latest argument-led writing guidance in docs/editorial/writing-style.md. The evidence-complete brief is an internal artifact, not a requirement to reproduce all evidence or links in the manuscript. Outline the transferable argument and intended reader takeaway first, select only examples that clarify it, and specify what to omit. Reviewers must check that the title's promise is delivered directly, examples remain subordinate to the argument, prose is concise, and each link serves the reader. Passing factual review or matching the brief does not excuse verbosity or gratuitous self-linking. Prefer removing material to adding further explanation when the argument is already clear. Do not treat this policy as authorization to commission another revision without applicable owner direction.
