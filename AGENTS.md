# Bubble Grove

Bubble Grove is a touch-first, offline word game built with Vite and plain JavaScript modules.
Follow an element ID from [the shell](index.html) into [app.js](src/app.js) for browser events.
[engine.js](src/engine.js) runs the game rules directly in Node. The README describes
[gameplay](README.md#the-game) and [special bubbles](README.md#special-bubbles).

## Use and maintain project memory

Start with the [wiki index](wiki/index.md) and the relevant directory guides. Commands run
from the repository root. The [wiki conventions](wiki/AGENTS.md) apply across the project.

1. **Query.** Follow the feature table and linked notes to the relevant code and tests. Verify
   behavior in this checkout and cite the evidence when answering. Read the [log](wiki/log.md)
   when the history of a decision matters.
2. **Ingest.** When a change or investigation teaches something reusable, update the nearest
   `AGENTS.md` with the finding, why it matters and a relative link to its source. Put knowledge
   spanning several directories in `wiki/` and link it from the affected guides. Correct obsolete
   claims in place. Flag unresolved conflicts with evidence for each side.
3. **Maintain.** Give every new project directory an `AGENTS.md`, including intermediate and
   hidden directories. Exclude Git internals, installed packages, generated output and ignored
   checkouts. Update the index and incoming links when pages move or change purpose. Append
   one dated entry per substantive wiki update to the log.
4. **Lint.** Run `node scripts/check-wiki.mjs` after wiki edits. Verify affected examples and
   claims against their sources too. Keep routine task chatter, credentials and player data out.

## Find a feature

Search by symbol or HTML ID. Several handlers and CSS rules occupy a single long line.
For example, `rg -n -o 'function (combine|animateAction|merge|clearGroup)\b' src -g '*.js'`
finds the merge path without searching the vocabulary.

Module names below are relative to `src/`. Substitute the names in the last two columns into
`tests/<name>.test.mjs` and `scripts/<name>-check.mjs`.

| Feature | Where to look | Node | Playwright |
| --- | --- | --- | --- |
| Journey, Daily, Free play (`endless`), practice (`lab`) | `app.js` → `start`, `showSpecials`, `onWin`, `nextPuzzle`. `engine.js` → `createPuzzle` | `engine`, `catalog-engine` | `browser` |
| [Journey rotation](wiki/special-boards.md) and picture majorities | `engine.js` → `journeySpecials`, `PICTURE_MAJORITY_INTERVAL`, `pictureMajority`, `fullLevel` | `journey-special-levels`, `picture-majority` | `journey-special-levels`, `picture-majority` |
| Split words and linked decoys | `engine.js` → `isSplittableWord`, `planFullSplits`, `decoyPool`, `planLinkedDecoys`, `linkedPartner` | `split-fragments`, `special-rules`, `journey-special-levels` | `special-rules`, `journey-special-levels` |
| Drag, tap, keyboard, merge and pop | `app.js` → `pointerup`, `onBubbleTap`, `combine`, `animateAction`. `engine.js` → `merge`, `clearGroup` | `engine` | `interaction`, `input-key` |
| Reserve, refills and visible arrivals | `engine.js` → `makeState`, `refill`, `arrivalDependency`. `app.js` → `placeBubbles`, `animate` | `engine` | `arrival` |
| Screwdrivers and Burst countdowns | `engine.js` → `merge`, `useDrivers`, `countdownReady`, `releaseCountdowns`. `app.js` → `onField`, `countdownOnField` | `special-rules`, `engine` | `screw`, `special-rules` |
| Special bubbles and tutorials | `data.js` → `SPECIALS` for IDs and levels. `engine.js` → `makeState`, `isBlocked`, `merge`, `tapSpecial`. `art.js` → `specialArt` | `specials`, `engine`, `pictures` | `specials`, `input-key` |
| Helpers, undo and shuffle | `engine.js` → `getHint`, `magnet`, `moreRoom`. `app.js` → `remember`, `undo-button`, `shuffle-button` | `engine` | `browser` |
| Resume, export and import | `app.js` → `loadSave`, `isSave`, `persist`, `exportSave`, `importSave`. `engine.js` → `validateState`, `upgradeDealing` | `engine`, `catalog-integration` | `browser` |
| Word packs, settings and library | `app.js` → `showSettings`, `showLibrary`. `catalog.js` → `getCatalog`. See the [pack guide](src/packs/AGENTS.md) | `catalog`, `catalog-integration` | `catalog-browser` |
| Clue selection and returning themes | `engine.js` → `selectDeckThemes`, `clearGroup`. `nesting.js` → `assembleThemeChain`, `normalizeLabel` | `deck-membership`, `deck-label-collisions`, `nesting`, `theme-frequency` | `specials`, `catalog-browser` |
| Renamed or same-name answers | `catalog.js` → `groupThemeCandidates`, `resolveGroupTheme`. Match `sourceThemeId` to the pool ID | `duplicate-answer-pools`, `theme-labels`, `semantic-vocabulary` | `catalog-browser` |
| Repeated clues and answer giveaways | [Review fixtures](tests/fixtures/AGENTS.md) alongside the [pack JSON](src/packs/AGENTS.md) | `answer-clues`, `group-repetition`, `vocabulary` | — |
| UI translations and bubble labels | `i18n.js` → `GERMAN`, `localizeUI`. `engine.js` → `bubbleText`, `atomText`, `specialLabel`. `app.js` calls `fitBubbleTerm` from `text-fit.js` | `i18n`, `text-fit` | `catalog-browser` |
| Collisions, hit testing and sliders | `physics.js` → `stepPhysics`, `membraneContains`, `normalizePhysics`. `app.js` → `animate`, `syncPhysicsControls` | `physics` | `soft-body`, `physics-controls` |
| Layout, reef, effects and motion | `index.html` loads `styles.css` before `polish.css`. See `art.js` for SVGs, `experience.js` → `createExperience` for canvas effects and `app.js` → `reducedMotion` | — | `polish`, `interaction` |
| Install and offline updates | `app.js` → `setupOffline`, root `manifest.webmanifest`, `sw.js` and the `controllerchange` listener in `index.html` | `offline` | `browser` |

For a particular board, [trace a move](src/AGENTS.md), [check the saved session](wiki/board-saves.md)
or [follow a clue from its pack](wiki/clue-selection.md).

## Run focused checks

- Use Node 22.12+ (CI uses 24) and `npm ci` for a fresh checkout. `npm start` runs Vite (`vite.config.js`). `npm run preview` serves `dist/` via `scripts/server.mjs`. Both default to port 4173.
- Run a file with `node --test tests/physics.test.mjs`, narrow a suite with `node --test --test-name-pattern=split tests/engine.test.mjs`, or use `npm test` for all Node tests.
- For offline changes, run `npm run build` before `npm run check` or `npm run preview`. Keep runtime assets local. See [build and browser checks](scripts/AGENTS.md) for generated files, Playwright and reusing a build.
