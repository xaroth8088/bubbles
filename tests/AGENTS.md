# Node regression tests

Use the [feature table](../AGENTS.md#find-a-feature) to pair a Node suite with a
[browser check](../scripts/AGENTS.md). Search test names before reading entire files,
for example `rg -ni -g '*.test.mjs' '^test\(.*split' tests`. Run a matching subset with
`node --test --test-name-pattern=split tests/engine.test.mjs`.

## Choose a fixture

- **One mechanic.** [engine.test.mjs](engine.test.mjs) defines local helpers `demo`,
  `popGroup` and `solve`. The minimal setup is `makeState(createPuzzle({mode:'lab', special:'split'}))`.
  For screwdriver consumption, split refills and Burst readiness, see [special-rules.test.mjs](special-rules.test.mjs).
- **A scheduled board.** Omit `special` and use Journey levels 15, 23 or 31 with the
  default catalog. [Journey tests](journey-special-levels.test.mjs) cover split and linked
  returns. [Picture tests](picture-majority.test.mjs) count the opening and the full deck.
  [Theme frequency](theme-frequency.test.mjs) tracks actual parent links. See the
  [schedule](../wiki/special-boards.md) for exceptions.
- **Vocabulary audits.** The [fixture guide](fixtures/AGENTS.md) maps JSON records to their
  tests. Check [duplicate answers](duplicate-answer-pools.test.mjs) for legacy identity,
  [label collisions](deck-label-collisions.test.mjs) for answer reuse and
  [split fragments](split-fragments.test.mjs) for ambiguous halves across the reserve.
- **A particular association.** Follow `checkNamedReturn` in the engine suite for a
  constrained dictionary with unique labels. When labels repeat, select by theme ID.
  A random deck may stop including a specific pool after vocabulary expands.
  See [clue selection](../wiki/clue-selection.md).
- **A full game.** [catalog-integration.test.mjs](catalog-integration.test.mjs) uses
  real merges. [catalog-engine.test.mjs](catalog-engine.test.mjs) uses `magnet` for
  quick solvability checks. For [save migrations](../wiki/board-saves.md), compare
  groups, moves and solved progress as well as checking `validateState`.
- **Browser boundaries.** [offline.test.mjs](offline.test.mjs) executes the worker
  template in a VM. [text-fit.test.mjs](text-fit.test.mjs) exercises sizing logic.
  Use the browser scripts for the generated cache and actual rendered text.
