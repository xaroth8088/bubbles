# Project memory log

Use the [index](index.md) for current guidance. Append entries using the [wiki conventions](AGENTS.md).

## [2026-12-12] ingest | Establish project memory

Adopted the owner's request for an [agent guide](../AGENTS.md) per project directory.
Indexed the guides and traced two questions through the code and tests at `b976309`.
[Board saves](board-saves.md) records the difference between restoring progress and
changing word settings. [Clue selection](clue-selection.md) explains why a dictionary
match alone cannot predict which words or pictures appear.

## [2026-12-12] lint | Check coverage and navigation

Added the [wiki checker](../scripts/check-wiki.mjs) to catch missing guides when new
directories appear. Verified the [index](index.md) and local links. An isolated test
repository confirmed that missing parent and child guides, an unlisted topic, a broken
link and a stale heading each produced a diagnostic.

## [2026-12-13] ingest | Sync with main through 489abe8

Updated the [feature table](../AGENTS.md#find-a-feature) and [browser checks](../scripts/AGENTS.md#browser-checks)
for the changes since `b976309`. Added the [Journey rotation](special-boards.md)
and [fixture guide](../tests/fixtures/AGENTS.md). Updated [clue selection](clue-selection.md)
for same-name pools and aliases, and [runtime notes](../src/AGENTS.md) for screwdrivers
and Burst readiness. Reconciled [save behavior](board-saves.md) with the
[README](../README.md#vocabulary-and-picture-clues) by distinguishing catalog updates from
player changes to word settings.
