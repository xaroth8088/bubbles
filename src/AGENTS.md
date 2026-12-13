# Runtime and board state

Use the [feature table](../AGENTS.md#find-a-feature) for entry points. Search JavaScript with
`rg -n -g '*.js' 'arrivalDependency' src` to skip the [word packs](packs/AGENTS.md).

## Identify the board

Start with `createPuzzle` in [engine.js](engine.js) for the [special board schedule](../wiki/special-boards.md).
Check `state.puzzle.fullLevel` and `pictureMajority` after `makeState`. A single entry in
`specials` can also describe an ordinary obstacle. A group's `id` is local to this puzzle.
Use `sourceThemeId` to find its [catalog pool](../wiki/clue-selection.md).

## Trace a move

1. [app.js](app.js) handles pointer events on `board`. A drag ends at `pointerup`. Taps and
   keyboard activation use `onBubbleTap`. Both can reach `combine`, which wraps the engine
   call in `animateAction`.
2. [engine.js](engine.js) mutates state in `merge`. Match `groupId` to `state.puzzle.groups`
   and inspect `atoms` for merged clues or split halves. On completion, `clearGroup` can
   return a child theme to its parent and calls `refill` to deal from `state.reserve`.
   Full split and linked levels also apply their pairing rule to the returning word.
3. `animateAction` records undo state before the move and renders the result while visual
   copies finish animating. Check `animationEpoch` and `resetAnimations` if a late callback
   appears to undo a newer action. [Overlapping input checks](../scripts/input-key-check.mjs)
   exercise this behavior.

## Diagnose a failed join or a waiting countdown

- `merge` checks blockers, group membership, decoys and fragment identity before
  `useDrivers`. A mismatch spends a move but leaves the screwdriver intact. Contact
  with a blocked ring spends no move. See [screwdriver checks](../scripts/screw-check.mjs).
- For Burst, `countdownReady` requires four complete, unblocked clues, counting both halves
  of a split word and the atoms inside partial joins. `refill` plans the missing members
  together. A final unlock can call `releaseCountdowns` between clears.
- `countdownOnField` waits for the other members to arrive. `combine` passes `visibleIds`
  to `merge`, which captures ready timers before changing the board. The move that makes
  a timer playable costs it nothing. Compare [engine cases](../tests/special-rules.test.mjs)
  with [browser fixtures](../scripts/special-rules-check.mjs).

## Diagnose a missing bubble

- Check `state.reserve.flat()` and `state.bubbles` first. A dealt bubble can still have a
  pending `releaseAt` in the `positions` map. `placeBubbles` schedules releases and `animate`
  excludes waiting bodies from [physics](physics.js). On `#board`, `data-arriving` counts
  every position for which `onField` is false, including queued, entering and pending
  returning bubbles. `data-busy` tracks action animations separately.
- Check `render` for DOM classes and accessible labels, [art.js](art.js) for SVGs and
  [text-fit.js](text-fit.js) for word wrapping. [experience.js](experience.js) draws
  scenery and particles. Inspect [polish.css](../polish.css) after [styles.css](../styles.css).
- Map player names to IDs in [SPECIALS](data.js). Dots is `cryptic`, Tangled is `sealed`,
  Pinned is `pinlock` and Theme bubble is `nested`. Reproduce one via the [test helpers](../tests/AGENTS.md).

For a discrepancy across reloads, see [board saves](../wiki/board-saves.md).
For a clue absent from the puzzle itself, see [clue selection](../wiki/clue-selection.md).
