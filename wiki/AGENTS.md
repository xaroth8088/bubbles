# Wiki conventions

This project adapts [Andrej Karpathy's LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f).
The [root guide](../AGENTS.md#use-and-maintain-project-memory) defines the workflow.
The [index](index.md) answers where to look. The [log](log.md) records what changed and why.

## What belongs where

- **Evidence.** Use code, tests, configuration, project documentation and confirmed user
  decisions as sources. During a memory update, leave source material intact. When the task
  changes the software, update affected notes to match the verified result.
- **Directory memory.** Keep each `AGENTS.md` focused on that directory's responsibilities,
  entry points, important constraints, common mistakes and checks. Link to shared guidance
  instead of repeating parent instructions.
- **Shared findings.** For a recurring question that crosses directories, write a short
  `wiki/<topic>.md` page. Lead with the answer, explain the reasoning, link directly to
  the supporting files and name a way to verify it. Link related pages in both directions.
  For an example see [board saves](board-saves.md).

## Keep the wiki useful

Prefer editing an existing page. Fold durable answers back into it even when they came
from a question. Skip routine lookups. When sources disagree, state the observed behavior,
the conflicting evidence and any open decision. Resolve the note when stronger evidence arrives.

List every guide and topic once in the [index](index.md) with a one-line description.
Use relative Markdown links and stable symbols in place of line numbers. Append entries to
the [log](log.md) under `## [YYYY-MM-DD] ingest | Subject`, using `query` for a saved
answer or `lint` for a review. Include affected pages and the reason for the change.
Keep earlier entries as history. Repair links when paths move.

Run `node scripts/check-wiki.mjs` from the root. The [checker](../scripts/check-wiki.mjs)
uses Git's tracked and non-ignored files to find directories, including new untracked work.
It checks guide coverage, index entries and local links. Review stale claims, conflicting
advice and missing connections by reading the linked sources. Run the relevant
[focused checks](../AGENTS.md#run-focused-checks) for behavior changes.
