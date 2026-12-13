# Which special board should appear?

Check the saved puzzle first. `pictureMajority` identifies an emoji-led deck and
`fullLevel` identifies an all-split or all-linked Journey deck. An ordinary board can list
the same mechanic in `specials`. Resuming an [older session](board-saves.md) preserves
its original deal even if the current schedule assigns that level a different mechanic.

## Schedule

[createPuzzle](../src/engine.js) uses `INTRO_LEVELS` from [data.js](../src/data.js),
`PICTURE_MAJORITY_INTERVAL` and `journeySpecials`. After the 14 introductions,
Journey tries a featured board every eight levels. The three types repeat every 24.

| First levels | Field on `state.puzzle` | How the engine qualifies a deck |
| --- | --- | --- |
| 15, 39, 63 | `pictureMajority === true` | Distinct emoji cover strictly more than half of the opening bubbles and more than half of the initial deck including reserve. |
| 23, 47, 71 | `fullLevel === 'split'` | `planFullSplits` finds a safe cut for every clue, including future returns. `splitCount` equals four times the group count. |
| 31, 55, 79 | `fullLevel === 'linked'` | `planLinkedDecoys` assigns each real clue its own distinct decoy from outside the selected pools. `refill` deals partners together. |

The generator keeps an ordinary deck as a fallback when the selected packs cannot
support the featured board. Free play uses the round and Daily uses the day number
for a picture attempt every eight boards. Practice, introductions and an explicit
`special` bypass rotation.

Returning themes follow a separate schedule. `withTheme` requests one on four of
every five regular boards. A full split board can omit a scheduled return if no chain
has safe cuts for every clue and returning name. Inspect actual `parentId` links as in the
[frequency tests](../tests/theme-frequency.test.mjs). On full levels, `clearGroup`
gives a returning word its own pair of fragments or its own linked decoy.

## Reproduce a fresh deal

Run from the repository root. Passing `special: 'split'` would bypass the level 23 rules.

```sh
node --input-type=module -e "import {createPuzzle,makeState} from './src/engine.js'
for (const level of [15,23,31,39]) {
  const {puzzle:p}=makeState(createPuzzle({level}))
  console.log(level,p.pictureMajority?'picture':p.fullLevel??'ordinary',p.splitCount)
}"
```

For ordinary splits, `makeState` aims for four to eight pairs using midpoint cuts. The [fragment tests](../tests/split-fragments.test.mjs)
check normalized labels across both halves and the reserve. Equal halves can belong to
the same word. Full levels can use alternative cuts and contain up to eight groups.
See [clue selection](clue-selection.md) for eligibility and [arrival timing](../src/AGENTS.md#diagnose-a-missing-bubble)
for a dealt pair that has yet to appear.

Run `node --test tests/journey-special-levels.test.mjs tests/picture-majority.test.mjs tests/theme-frequency.test.mjs`
for generation and [the browser checks](../scripts/AGENTS.md#browser-checks) for replay and input.
