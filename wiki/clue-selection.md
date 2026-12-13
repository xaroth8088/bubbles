# Why is a clue missing?

Being in the dictionary makes a clue a candidate. The selected packs, other answers on
the same board, and special mechanics all affect what reaches the screen. Start with a
[fresh puzzle or its saved groups](board-saves.md) so the two cases stay distinct.

## Identify the pool

Look up a new group's `sourceThemeId` in `getCatalog(puzzle).themes`. The local group
ID connects bubbles to the puzzle. Different pools can display the same answer,
such as [Teeth](../src/packs/en/AGENTS.md) or [Buch](../src/packs/de/AGENTS.md).

For a legacy group without a source ID, [groupThemeCandidates](../src/catalog.js)
matches the stored name against current names and `legacyNames`. It narrows those
candidates if all stored clues fit a pool. If none match completely, it keeps all
label candidates. `resolveGroupTheme` returns a theme only when one candidate remains.
The engine's `decoyPool` excludes the words from every plausible pool, as covered by
[duplicate answer tests](../tests/duplicate-answer-pools.test.mjs).

## Trace the clue

1. **Check the selected dictionary.** Run the [pack lookup](../src/packs/AGENTS.md#find-a-clue-or-answer)
   with the puzzle's language and pack IDs. [getCatalog](../src/catalog.js) includes all packs
   when IDs are omitted. An empty or wholly unrecognized selection falls back to `base`.
   The Settings UI separately prevents an empty selection.
2. **Check the other selected themes.** In [engine.js](../src/engine.js), `selectDeckThemes`
   compares candidate clues with the full pools already chosen. It also rejects a theme if
   its pool would give a dealt clue a second membership. For example, [Bass](../src/packs/en/AGENTS.md)
   can belong to several catalog pools. [Deck membership tests](../tests/deck-membership.test.mjs)
   check that each chosen clue fits only one answer on its board. [Label checks](../tests/deck-label-collisions.test.mjs)
   reserve answer names in both selection orders. `normalizeLabel` uses Unicode NFC,
   trimmed and collapsed whitespace, and lowercase text.
3. **Check for a returning theme.** [assembleThemeChain](../src/nesting.js) finds a child
   name in a parent's word list. `makeState` withholds that word. `clearGroup` creates it
   when the child clears. This explicit link is the one allowed reuse of an answer
   as a clue. A rename can remove a route even if both pools still exist.
   See [nesting tests](../tests/nesting.test.mjs).
4. **Check the picture separately.** The catalog filters picture keys against the selected
   playable spellings. In `makeState`, a mapped clue can already be split, blocked or
   carrying another mechanic. Inspect its `atoms` and `kind` in dealt and reserve bubbles.
   [Picture tests](../tests/pictures.test.mjs) cover obstructed clues and save restoration.
   For picture majorities, all-split or all-linked levels, check the [featured board rules](special-boards.md).
5. **Check a split.** `isSplittableWord` requires a contiguous word of at least two
   graphemes made of letters and combining marks. Phrases and hyphenated terms stay whole.
   On ordinary decks, a midpoint cut that reuses another word's fragment is skipped.
   With fewer than four safe pairs, the engine leaves the words whole.

If the clue is dealt and eligible, follow [rendering and arrival timing](../src/AGENTS.md).
