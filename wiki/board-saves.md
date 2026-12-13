# Why did the board change?

Resuming a compatible session restores the stored board. Starting a new Journey attempt
can shuffle the same answers. Applying a different language or pack selection discards
the in-progress sessions across modes and keeps completed levels and totals.

## Identify the path

In [app.js](../src/app.js), `persist` writes `bubble-grove-v1` to localStorage. Inspect
`sessions[activeMode]` in a test save. Compare `puzzle.groups`, `puzzle.seed`,
`puzzle.shuffleSeed`, `bubbles`, `reserve` and `solved` before drawing conclusions from positions.

| Action | What to check |
| --- | --- |
| Reload or return to a mode | `start` clones the previous session if it passes `compatible` and `validateState` and a fresh start was not forced. Daily also checks `localDate`. |
| Restart Journey | `createPuzzle` uses the current generation rules. The app passes a fresh `shuffleSeed` to `makeState`. [Browser regressions](../scripts/browser-check.mjs) compare restart, replay and reload. |
| Apply word settings | `wordScope` normalizes language and packs. The `apply-word-settings` handler returns early for an unchanged selection. A changed selection clears `saved.sessions` and starts a fresh puzzle. |
| Restore a backup | `importSave` checks `isSave` and asks before replacing progress. Inspect `validateState` and `upgradeDealing` in [engine.js](../src/engine.js) for validation and migration. |

## Separate settings changes from migrations

The [catalog browser check](../scripts/catalog-browser-check.mjs) verifies that applying
different word settings removes incompatible sessions and that a reload preserves the new
one. A catalog update by itself leaves the player's selection and stored clues intact.
See [catalog integration](../tests/catalog-integration.test.mjs) for saves without pack metadata.

- **Seeds and level types.** New puzzles use v11 seeds. Save schema 1 still accepts older
  sessions without `pictureMajority` or `fullLevel`. Read the stored fields before
  consulting the [current schedule](special-boards.md). [Journey tests](../tests/journey-special-levels.test.mjs)
  cover pre-rotation sessions on levels 23 and 31.
- **Renamed answers.** `validateState` checks a stored `sourceThemeId` against the selected
  catalog and its current or previous labels. Historical clues can differ from today's pool.
  For a group without a source ID, check [legacy pool resolution](clue-selection.md#identify-the-pool)
  before assigning a replacement decoy. See [duplicate answer tests](../tests/duplicate-answer-pools.test.mjs).
- **In-progress mechanics.** Preserve old fragment identities even if their labels now
  collide. `upgradeCountdowns` moves premature timers back to reserve, retains positive
  progress and resets expired reserve timers to nine. See [split migrations](../tests/split-fragments.test.mjs)
  and [countdown cases](../tests/special-rules.test.mjs).

For a changed answer pool, follow [clue selection](clue-selection.md).
For a bubble that has yet to appear, inspect [arrival timing](../src/AGENTS.md#diagnose-a-missing-bubble).
