# English vocabulary

Use the [pack lookup](../AGENTS.md#find-a-clue-or-answer) with `language: 'en'`.
In [music.json](music.json), `theme-286` names the Bass pool. The same spelling is
a clue in [nature.json](nature.json) and [sports.json](sports.json). Check
[which themes can coexist](../../../wiki/clue-selection.md) before removing an apparent duplicate.

- Look up a pool by its stable ID across files. The original English IDs are numbered
  independently of genre order. [Catalog tests](../../../tests/catalog.test.mjs) check
  the original 995 separately from [History](history.json), [Books](books.json),
  [Myth & folklore](mythology.json) and [Comics & manga](comics.json).
- For `Teeth`, [language.json](language.json) has `theme-266` (Comb, Saw, Gear)
  and [science.json](science.json) has `theme-404` (Molar, Incisor, Canine).
  The [rename record](../../../tests/fixtures/answer-label-renames.json) links the old
  answer `With teeth` to the first pool. Keep the two meanings distinct.
- [Vocabulary tests](../../../tests/vocabulary.test.mjs) use the Bicycles pool in
  [travel.json](travel.json) to illustrate concise clues that omit a giveaway word.
  Preserve recognizable titles such as the single clue `Hello, Goodbye` in the music pack.
