# English and German word packs

Paths and commands below start at the repository root. Each `src/packs/<language>/<pack-id>.json`
contains the theme pools and picture mappings for one selectable genre. See the
[dictionary schema](../../README.md#the-dictionary) for field definitions. Interface
translations live in [i18n.js](../i18n.js). The `THEMES` and `PICTURES` exports in [data.js](../data.js)
represent the default English catalog.

Each language has 16 genres. The newer pack IDs are `history`, `books`, `mythology`
and `comics`. Saved selections can omit these. Check the actual `puzzle.packIds`
before assuming the player has every pack enabled.

See [English](en/AGENTS.md) and [German](de/AGENTS.md) for local examples. Follow
[clue selection](../../wiki/clue-selection.md) when a valid clue disappears, or
[board saves](../../wiki/board-saves.md) when the puzzle changes after switching packs.

## Find a clue or answer

- Search one language first with `rg -n -i -F '"Bass"' src/packs/en -g '*.json'`. A match can be a theme `name`, an alias in `legacyNames`, a clue in `words` or a key in `pictures`.
- To find a pool by ID, current name, previous name or exact clue, change `q` and `language` below. Add `packIds: ['music']` to narrow the search. The UI applies the player's selection in `apply-word-settings` in [app.js](../app.js).

```sh
node --input-type=module -e "import {getCatalog} from './src/catalog.js'
const q='Teeth', {themes}=getCatalog({language:'en'})
for (const t of themes) {
  if ([t.id,t.name,...(t.legacyNames||[]),...t.words].includes(q)) console.log(t.packId,t.id,t.name)
}"
```

## Follow a change

- **Pool identity.** Keep theme IDs stable and unique within each language. Separate pools can share an answer. Use `group.sourceThemeId` or `resolveGroupTheme(group, getCatalog(puzzle).themes)` for a stored group. Treat an unresolved match as ambiguous or missing.
- **Clue wording.** Each pool needs difficulty 1, 2 or 3 and at least four distinct clues. Avoid equivalent terms, inflections of the same concept and clues that reveal the answer. Check the [review fixtures](../../tests/fixtures/AGENTS.md). Sharing a word across pools is intentional.
- **Renames.** Keep earlier labels in `legacyNames` for old saves. Search the language for parent clues and picture keys that need the new spelling. [Nesting](../nesting.js) builds new routes from current names. Check [nested routes](../../tests/nesting.test.mjs) and [label collisions](../../tests/deck-label-collisions.test.mjs).
- **Pictures.** Use the exact playable spelling as the key in each pack that supplies the clue. Check the raw JSON and [picture tests](../../tests/pictures.test.mjs).
- **New genre.** Add matching `en` and `de` files. In [catalog.js](../catalog.js), import both files, add the localized `PACKS` entry and extend both `source` arrays. Each pack must support play on its own, including practice. Check [catalog counts](../../tests/catalog.test.mjs) and [offline coverage](../../scripts/check.mjs).

Run `node --test tests/catalog.test.mjs tests/vocabulary.test.mjs` for structure and wording.
Use `node --test tests/catalog-integration.test.mjs` to exercise each pack in actual games.
For offline inclusion and browser checks, see the [root guide](../../AGENTS.md#run-focused-checks).
