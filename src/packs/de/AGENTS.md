# German vocabulary

Use the [pack lookup](../AGENTS.md#find-a-clue-or-answer) with `language: 'de'`.
German packs share genre IDs with English and have their own theme IDs and clues.
In [music.json](music.json), `de-music-tasteninstrumente` now has the answer `Tasten`
and the alias `Tasteninstrumente`. See the [rename records](../../../tests/fixtures/semantic-label-renames.json).
The localized pack names shown in Settings come from [PACKS](../../catalog.js).

- The newer genres are [Geschichte](history.json), [Bücher](books.json),
  [Mythen & Sagen](mythology.json) and [Comics & Manga](comics.json).
- `Buch` appears in both [arts.json](arts.json) and [language.json](language.json).
  The second pool supplies compound completions. Keep the shared stem out of its clues.
  See [semantic vocabulary](../../../tests/semantic-vocabulary.test.mjs).
- Preserve spelling, umlauts and noun capitalization in the JSON. `atomText` in
  [engine.js](../../engine.js) lowercases split fragments for display. Joining restores
  the stored spelling. See the proper-name case in [catalog integration](../../../tests/catalog-integration.test.mjs).
- For clipped compounds, check [wholeWords](../../text-fit.js) and
  [browser text measurements](../../../scripts/catalog-browser-check.mjs) before
  shortening the clue. German interface messages belong in [GERMAN](../../i18n.js).
