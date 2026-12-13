# Vocabulary regression fixtures

These JSON files record reviewed changes and exceptions. The game reads the
[word packs](../../src/packs/AGENTS.md). Trace a review by language and stable pool
ID, for example `rg -n -F 'theme-266' tests/fixtures src/packs/en -g '*.json'`.

| Fixture | Evidence it records | Consumer |
| --- | --- | --- |
| [answer-clue-exceptions.json](answer-clue-exceptions.json) | Exact clues allowed to contain an answer, with a reason for each set | [Answer audit](../answer-clues.test.mjs) |
| [answer-clue-revisions.json](answer-clue-revisions.json) | Giveaway clues and their replacements | [Answer audit](../answer-clues.test.mjs) |
| [answer-label-renames.json](answer-label-renames.json) | Old and current answers for shortened labels | [Answer audit](../answer-clues.test.mjs) |
| [semantic-label-renames.json](semantic-label-renames.json) | Label changes by pack, language and pool, including returning themes | [Semantic vocabulary](../semantic-vocabulary.test.mjs) |
| [distinct-group-clues.json](distinct-group-clues.json) | Replacements for redundant clues within a pool | [Group repetition](../group-repetition.test.mjs) |
| [equivalent-clues.json](equivalent-clues.json) | Pairs treated as the same concept, grouped by language | [Group repetition](../group-repetition.test.mjs) |

Match the existing record shape. For a rename, check `legacyNames`, parent clues and
picture keys. For an exception, check that the exact clue still exists and triggers the
audit. Preserve the reason for the exception. [Theme label tests](../theme-labels.test.mjs)
also contain an inline list of earlier renames.

Run `node --test tests/answer-clues.test.mjs tests/group-repetition.test.mjs tests/semantic-vocabulary.test.mjs tests/theme-labels.test.mjs`
from the root. For playability and old saves, see the [test guide](../AGENTS.md).
