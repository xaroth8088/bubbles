# Bubble Grove

A touch-first word association game inspired by the core loop of Bubble Word Jam. Drag related bubbles together; four words make a thematic group. No ads, purchases, accounts, trackers, energy meters, or paid helpers.

Built with HTML, CSS, and JavaScript, with Vite bundling Rapier 2D soft-body physics, Anime.js, canvas-confetti, a local Nunito variable font, and original underwater artwork. Everything, including the physics WebAssembly, is hosted with the game and precached for offline play; the running game makes no requests to external CDNs. It is designed around the Galaxy S23's 360 × 780 CSS-pixel portrait viewport, with a compact layout for the space available under browser controls.

OpenAI Sites hosting is configured for [Bubble Grove](https://bubble-grove.xaroth.chatgpt.site). Open the hosted game in Chrome on your phone to install it. `.openai/hosting.json` retains this Site's identity for future updates.

## Vocabulary and picture clues

Clues can carry different meanings across decks, but belong to only one selected theme within a deck. Prefer concise meaningful clues: a Bicycles pool uses **Mountain**, **Road**, **Electric**, and **Folding**, rather than repeating “bike.” Keep compounds or recognizable titles when removing a word would make the clue unfair. Within each pool, avoid singular/plural pairs (Book/Books), spelling variants, and synonymous labels for the same concept. Prefer distinct associations rather than multiple forms of one answer. The catalog-wide repetition regression checks regular and irregular English/German plurals, and records the reviewed replacement clues. Distinct compounds, roles, and proper names remain valid. Themes still need at least four distinct clues; pop-culture pools stay focused. Shared words across catalog themes are intentional; deck generation resolves that overlap for each chosen set of themes.

Do not give away a theme by repeating its answer inside a clue: **Sun** uses Dawn and Corona instead of Sunrise and Sundial; **Corn** uses Tassel, Grits, and Masa instead of Popcorn, Cornmeal, and Cornbread. The bilingual answer audit checks all pools, normalized compounds and reviewed inflections, with individual documented exceptions for natural names such as Strawberry, established swimming strokes, accidental overlaps such as Ant/Antenna, and explicit prefix/suffix wordplay. Prefer a distinct fair association over an unnatural fragment or an obscure replacement. See `tests/answer-clues.test.mjs` and its fixtures.

Every entry in `PICTURES` must appear verbatim in at least one playable theme. An emoji supplies a word, so another sense of that word may be relevant (a bat picture can represent the sports tool). Picture selection is seeded and samples eligible clues rather than favoring the first mapped word. Do not replace split/locked or other special mechanics merely to force an image. A small stacked-special board can retain text if every mapped clue is obstructed.

New puzzles use v11 seeds and record the language and selected packs. Theme IDs stay stable when packs are reordered. Updating the dictionary preserves the clues in an existing save. Applying a different language or pack selection starts fresh puzzles in all modes and keeps completed levels and totals.

## Play locally

Install Node.js 22.12 or newer (Node.js 24 is recommended), then run:

```sh
npm ci
npm start
```

Open **http://localhost:4173** for Vite development. To try the actual offline PWA, run `npm run build` followed by `npm run preview`. Browser checks use that production bundle. Serve the project over HTTP rather than double-clicking `index.html`.

## Install on your Galaxy S23

1. Put the static game on an HTTPS host. GitHub Pages instructions are below. Any static HTTPS host works, including a host that serves it from a subdirectory.
2. Open that HTTPS address in **Chrome on your phone**.
3. Open game Settings and choose **Install Bubble Grove**, or use Chrome's **⋮ → Add to Home screen → Install**.
4. Open the **⋯** header menu and wait for **Ready for a little offline time**. Code, words, styles, artwork, fonts, libraries, and icons have then been cached.
5. Launch Bubble Grove from your home screen. Puzzles, practice, the full dictionary, settings, and saved progress work offline.

HTTPS is required for phone installation and offline caching. A computer's `localhost` preview is also eligible, but a plain HTTP address on your home network is not. See [MDN's installability requirements](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable) and [Chrome's Android installation instructions](https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid&hl=en).

### GitHub Pages

A manually triggered workflow is included; nothing is published automatically.

1. Push this project to your GitHub repository.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. In **Actions**, run **Publish Bubble Grove to GitHub Pages**.
4. The workflow checks the game, creates `dist/`, and publishes it. Open the address shown by the deployment on your phone.

For another host, run `npm run build` and upload the contents of `dist/`. Routes, imports, the manifest, and the service worker use relative addresses, so `/bubbles/` hosting works. Keep the project together; there is no backend.

## The game

- **Journey** opens every level from the start. The first 14 introduce the game and its special bubbles. Restarting a level reshuffles the opening deal, reserve and positions. Resuming restores the current board. Regular decks have 40–70 bubbles in total. Split halves count as half a word each, so the number of visible bubbles varies. See [featured levels](#featured-levels) for the exceptions.
- **Daily** uses the local date, language and selected packs. Difficulty preferences have no effect. A new day starts a fresh puzzle. Completed Daily wins are recorded by date and word selection.
- **Free play:** generated boards with Gentle, Balanced, and Curious word pools. Every new round gets a new seed.
- **Bubble playground:** playable demonstrations of all 13 special mechanics, accessible from **? → Meet the special bubbles**. Practice preserves the Journey board.
- **Relaxed by default:** no move limit or clock. Optional Challenge mode adds a move budget to new puzzles. The burst bubble counts moves rather than time.
- **Falling bubbles** arrive one at a time. Waiting bubbles enter the physics simulation on release. Hold a bubble under your finger and drop it onto a partner. Clearing a group normally makes room for four word slots. Full linked boards bring in pairs, including a decoy for each incoming clue. An intermediate join can release a waiting Burst after the last blocker clears. Other reserve words wait for a refill.
- **Physical membranes:** every bubble has 16 perimeter particles with elastic edges, bending constraints, area preservation, and shape matching. Rapier resolves contacts against the actual deforming surfaces, rather than a rigid circle. Smooth SVG curves follow those particles; labels retain their own layout. Pressure keeps bubbles inflated and damped springs restore their circular rest shape when contact is removed. The fixed 60 Hz simulation uses six solver iterations. Frozen and hardware-covered bubbles have firmer membranes; drag and failed-return control keeps the held center exact. There is no physical tearing or rupture threshold. Only completing a word group triggers the game's pop animation.
- **Quiet, visual feedback:** a failed join shakes and returns the dragged bubble to its original center, displacing anything that settled there. Successful joins draw the bubbles together. A completed four becomes a darker bubble displaying its category, then pops; a returning category appears at the same center. Touch input remains available throughout: begin another drag immediately after releasing, reuse a freshly merged bubble, or pick up a still-returning bubble. Detached snapshots animate the old words while the live board updates immediately. Merge and special-state changes show no toasts.
- **Living underwater garden:** an original painted reef, moving sunlight, glowing motes, swaying plants, and slow fish stay behind the bubbles. Dragging leaves water trails and a luminous connection near the drop target. Taps ripple, merges shed foam, and completed groups reveal their name with a golden halo before popping into tiny rising bubbles. Pops transfer a gentle water impulse to neighboring bubbles; walls, collisions, and dragging flex the membranes while labels stay readable.
- **Sea-glass interface:** cohesive teal, lavender, and sunset palettes; glossy highlights that follow bubble position; locally bundled rounded typography; spring motion for presses and arrivals; animated progress; glass menus, dialogs, and level cards. Frozen bubbles have progressively cracking ice; screw locks show a metal ring and individual Phillips heads. State changes shed themed particles. Reduced motion stops decorative animation, trails, and particles while retaining all illustrations and playable states.
- **Portrait play area:** the S23 uses its full 360 CSS-pixel width, fitting just under five ordinary bubbles across. The water fills all remaining portrait height below the top navigation and progress strip. Instructions, reserve counts, found-group chips, and the footer have been removed from the play screen.
- **Free helpers:** open the header's three-dot menu for Hint, Magnet, More room, Shuffle, Undo, and the word library. Hint reveals a theme and highlights its bubbles; Magnet completes an available group and triggers its keys/pins; More room deals extra words, resets burst counters, and grants five challenge moves. Shuffle drops the live bubbles again. Undo restores the last action during the current session.
- **Live bubble physics:** choose Bubble physics in that menu to replace the top HUD with Gravity, Pressure, and Damping sliders. Gravity controls falling, pressure controls resistance to squashing while preserving each bubble's nominal size, and damping controls how quickly jiggles settle. They update existing membranes without restarting the puzzle or using a move. Reset restores 100% defaults, Done returns to the game HUD, and preferences are saved on this device and work offline.
- **Two ways to combine:** drag one bubble onto another, or tap one and then tap its partner. Combined bubbles show every member term with a blank space between terms and no fraction counter. Half-word, one-, two-, three-, and four-term bubbles have fixed diameters of 54, 74, 108, 134, and 158 CSS pixels on the S23; narrower phones scale that whole size set proportionally. Each term uses the largest font that fits its available width and height, up to 18px for singles and 19px for merged terms. Phrases can wrap at whitespace; contiguous words, including hyphenated clues, never split. Long compounds shrink below 10px when needed rather than overflowing. Larger bubbles use darker shades. The category is revealed only when all four join, unless you ask for a Hint.
- **One theme per clue in each deck:** every chosen word belongs to exactly one of that deck's selected themes, checked against their full dictionary pools rather than only their four dealt clues. The dictionary still shares meanings across decks: Bass can belong with Guitar in one deck and Carp in another. The same rule applies to category labels that return later, pictures, and the whole words behind split fragments. An ordinary clue also cannot equal any selected theme label: only the explicit child-to-parent return connection may reuse that label. Checks run in both selection directions and normalize Unicode, case, and whitespace without altering display text. Linked decoys deliberately belong to no selected theme. Existing saved decks keep their original fixed answers and progress; newly generated decks use the exclusive-membership rule.
- **Returning themes** are scheduled on four of every five post-introduction Journey levels, Free play rounds and Daily dates. A solved category becomes a word in a larger group. Gentle allows one return, Balanced two and Curious three. If needed, the game searches harder themes within the selected packs. All-split levels can skip a return when the chain cannot be split safely.
- **Runtime category transfers:** the deck builder discovers connections wherever a dictionary theme's name appears in another theme's word pool. It selects returning categories and fresh companion clues while assembling the deck, supporting chains up to three returns in Curious mode and changes of meaning such as Bass becoming a fish term. A word-allocation step selects clues exclusive to their theme within the chosen path, including each returning label, and routes cannot loop back into themselves. New dictionary memberships become available automatically without a separate list of chain templates. Existing saved puzzles retain their original words, routes, and theme names.
- **Personal touches:** three palettes, optional synthesized sounds, optional haptics on supported phones, and reduced motion. The OS's reduced-motion preference is respected.
- **Local progress:** each mode resumes independently. Settings includes JSON export and restore; restoring asks before replacing local progress. Browser data belongs to the device and site address, so export before clearing site data or moving to a different host.

## Featured levels

After the introductions, Journey tries a featured board every eight levels. The three types repeat every 24 levels. If the selected packs cannot supply a valid board, the game uses an ordinary puzzle.

| Journey levels | What changes |
| --- | --- |
| 15, 39, 63, … | **Picture majority.** More than half the opening bubbles and more than half the full initial deck, including the reserve, show emoji. Each picture appears only once. |
| 23, 47, 71, … | **All split.** Every clue arrives in two pieces, including returning theme names. Join both halves before combining the word with others. |
| 31, 55, 79, … | **All linked.** Every real clue arrives with its own unrelated decoy. Merging two real clues pops both decoys. Returning themes also arrive in pairs. |

Free play and Daily try a picture majority once every eight rounds or dates. Introductions and focused practice keep their individual mechanics. Resuming an older board preserves the original deal even if the level now has a different format.

## Special bubbles

| Mechanic | Behavior |
| --- | --- |
| Picture | Match the word represented by the emoji. Merging it reveals the word. A regular picture puzzle can show one picture, while a featured board can show a majority. |
| Frozen | Four successful merges thaw the bubble, including partial and split-word joins. Ice fragments fall away and cracks deepen at every step; the final layer melts. Wrong guesses and hardware taps do not thaw ice. |
| Split word | Ordinary split puzzles have four to eight pairs, including pieces that may arrive later. All-split levels divide every clue. Only single words made of letters can split. Join the lowercase fragments in either order to restore the original spelling. Two halves of one word can look alike, but a different word cannot reuse either fragment anywhere in a new deck. |
| Lock & key | Any successful merge involving a key consumes it and reveals the hidden word in its matching colored lock immediately, including partial and fragment joins. Wrong guesses leave keys intact. Several pairs can coexist, with distinct matching colors on their keys, lock icons, and rims. Locks enter the visible board before their keys are sprinkled in. |
| Screw | A ring needs two to five matching tools. Successfully merging a screwdriver word removes one screw of its color and consumes that tool. A wrong guess costs a move but keeps the tool. Dropping a screwdriver onto a blocked ring or tapping the ring has no effect. Rings arrive before their tools. |
| Backward | Read the word right to left. |
| Linked | A real clue and a secret decoy move together within the playfield. Merging the real word pops the decoy, which belongs to no deck theme. |
| Burst | Arrives only when every constituent is on the playfield and unblocked, including both split halves, partial joins, and earned returning category words. Complete its group before its nine-move countdown expires; waiting in reserve, arrival animations, and thinking take no countdown moves. Older premature countdowns wait safely without losing their clues or positive timer progress. |
| Theme bubble | A solved theme can return as a clue in a larger group, sometimes with a different meaning. On all-split and all-linked levels, the returning word also arrives as a pair. |
| Tangled | Kelp loosens when another group clears. |
| Pinned | Completing each green-pin group pulls one pin out; two pins release the bubble. |
| Dots | Letters hidden by dots emerge with every successful merge; joining the term reveals all its letters. |
| Bonus moves | Appears only with a move budget. The practice demo enables its own budget without changing your preference. |

The requested mobile mechanics and three helpers were researched through the [Google Play listing](https://play.google.com/store/apps/details?id=com.AppFore.BubbleWordJam) and publicly documented gameplay, including [key chains](https://levelsolve.com/bubble-word-jam/level/437/), [pinned locks](https://levelsolve.com/bubble-word-jam/level/532/), and [split words and octopus boards](https://levelsolve.com/bubble-word-jam/level/259/). Mobile and web editions differ. This implementation uses explicit, documented rules and original presentation and puzzles; it does not reproduce proprietary assets or level files.

## The dictionary

Vocabulary lives in `src/packs/<language>/<pack-id>.json`. English retains all **995 original theme IDs** in its original packs. The vocabulary audits revise qualifiers, clues, and returning labels without changing IDs; those packs now have **10,093 word-to-theme associations and 709 exact playable picture mappings**, including a punctuation-bearing song title and a Disney–Pixar category connection. German has its own curated clues and emoji spellings rather than mixing translated and English clues within a puzzle. The four added genres have independent English/German pools, focused story or period vocabulary, exact emoji spellings, and returning-category chains. Existing saved pack selections stay selected; the new packs are available in Word packs.

The sixteen independently selectable genres are Everyday, Nature & animals, Food & drink, Science & technology, Sports, Travel & places, Arts & creativity, Language & wordplay, Tabletop & games, Video games, Movies & TV, Music & artists, History, Books, Myth & folklore, and Comics & manga. All are enabled initially. Everyday (`base`) is optional: any one genre can supply an entire game, including tutorials and special-bubble practice. At least one pack must remain selected. Difficulty widens within the selected pool when necessary; it never silently adds another genre or language.

`src/catalog.js` exports `PACKS` (localized names), `ALL_PACK_IDS`, `normalizeLanguage`, `normalizePackIds`, and `getCatalog({language: 'en', packIds: ['science', 'movies']})`. A catalogue supplies immutable `themes`, `pictures`, `stats`, `language`, `packIds`, and `version`. Omitted pack IDs select all genres; empty or unrecognized selections normalize to Everyday. `src/data.js` preserves default English exports for compatibility and holds the special-bubble guide.

Use `group.sourceThemeId` to identify a pool in a new puzzle. For older groups, `resolveGroupTheme(group, catalog.themes)` returns a unique match when possible. `groupThemeCandidates` returns all plausible pools when a name or alias remains ambiguous. The [clue selection guide](wiki/clue-selection.md) explains how these matches affect linked decoys.

Each JSON pack has this shape:

```json
{
  "id": "music",
  "language": "en",
  "name": "Music & artists",
  "themes": [
    {
      "id": "stable-unique-id",
      "name": "Example songs",
      "domain": "music",
      "difficulty": 1,
      "words": ["Hello, Goodbye", "A | B", "What's next?", "A \"quoted\" title"]
    }
  ],
  "pictures": {}
}
```

Themes need stable unique IDs, difficulty `1`, `2`, or `3`, and at least four distinct clues. Answer names may repeat across separate catalog pools, but never within the same generated puzzle. Each new group records its `sourceThemeId` so the selected pool remains unambiguous. Words are JSON strings: commas, pipes, apostrophes, and other punctuation have no delimiter meaning; escape double quotes and backslashes according to JSON syntax. Shared words across catalog themes are intentional; deck generation resolves that overlap for each chosen set of themes. Prefer short meaningful theme names; preserve recognizable titles where abbreviating would make the association unfair. A curated pass shortens 62 existing labels in English and German, including Blood components → Blood, Family relations → Family, Am Flughafen → Flughafen, and Reisegepäck → Gepäck. Keep relation labels such as Night rhymes when they explain the rule, but do not add qualifiers solely to distinguish same-named pools. If a theme name is used as a clue elsewhere, keep that exact reference coherent when renaming it. Record previous labels in the optional `legacyNames` list so saved decks can retain their wording while decoy checks still recognize the original category.

The full multi-word audit reviewed 1,923 original phrase-clue occurrences and 592 multi-word labels across all 1,717 English/German themes. It revised 177 category names and 592 clue occurrences, including returning references. A category can itself become a clue, so its wording must not advertise the shared parent: Styles, Instrumentation, Composition, Jamming and Notation replace the repeated Music/Musical cluster. Preserve natural words and fair relations rather than stripping whitespace mechanically: Test tube, Petri dish, Golden Fleece and recognizable titles remain. German compound-completion sets hide their common stem instead of repeating it on every bubble. Simplifications that converge on the same clue are deduplicated, never dealt as duplicates. See `tests/semantic-vocabulary.test.mjs` and its stable-ID rename fixture for regressions.

The answer-giveaway audit replaces 152 clues across both languages without changing theme IDs or pool sizes. All twelve English compound answers and five German completion answers use the plain word; With teeth and With keys become Teeth and Keys. Same-named association and wordplay pools stay separate, and only one may appear in a puzzle. Recreation and Räume keep their returning subcategories without repeating the parent answer in Board games or Schlafzimmer. Previous names remain in `legacyNames`; existing saves retain their original clues, category labels, partial merges, and progress. Legacy groups without source IDs are resolved by their labels, aliases, and complete clue membership; ambiguous changed pools are conservatively excluded from linked decoys rather than silently combined or reassigned.

Pictures map exact playable clue spellings to emoji inside their own language's packs. Repeat a mapping in every pack that can supply its word. Both languages and every JSON pack ship in the offline cache. See the [pack guide](src/packs/AGENTS.md) for lookup examples and the [fixture guide](tests/fixtures/AGENTS.md) for reviewed renames, replacements and exceptions.

## Verify

```sh
npm test
npm run build
npm run check
```

The Node suite checks solvability across Journey, Daily, Free play and practice, including standalone packs in both languages. It covers the [featured level rotation](wiki/special-boards.md), returning themes, clue and label collisions, unique fragments, legacy saves, physics and text fitting. The asset check reads the production build and validates the offline files, dictionary, manifest and icon dimensions.

### Browser checks

To run the same five browser checks as [CI](.github/workflows/ci.yml), build once as above and run the following commands from the repository root.

```sh
npm install --no-save --package-lock=false playwright@1.62.1
npx playwright install chromium
node scripts/catalog-browser-check.mjs
node scripts/screw-check.mjs
node scripts/special-rules-check.mjs
node scripts/picture-majority-check.mjs
node scripts/journey-special-levels-check.mjs
```

The catalog check covers language, pack selection and text fitting. The picture-majority check verifies emoji counts, accessible labels, restart and word reveal. The Journey check starts fresh levels 23 and 31 in English and German, joins clues and verifies the result after reload.

For an individual check, the following shortcuts each rebuild the game first. The catalog and Journey checks above run directly through Node.

```sh
npm run test:browser
npm run test:interactions
npm run test:polish
npm run test:arrivals
npm run test:soft-bodies
npm run test:input-keys
npm run test:screws
npm run test:special-rules
npm run test:picture-majority
npm run test:specials
npm run test:physics-controls
```

The browser script starts and stops its own local test server. It checks real touch-pointer dragging, gravity after release, growing word clusters, delayed category reveal, incoming reserve bubbles, taps, undo, reload/resume, practice, themes, library search, PWA icons, offline reload and play, and layouts at 360 × 780, 360 × 680, 393 × 852, and 320 × 640. It also saves phone and desktop screenshots in ignored `test-results/`. `PLAYWRIGHT_PATH`, `BROWSER_PATH`, and `TEST_URL` can point it at an existing installation or server.

The interaction check verifies impact wobble, weight deformation with steady labels, the expanded playfield, failed-drop return, merge animations, four-bubble reveal and pop, category rebirth at the same center, progressive size shading, four-stage thawing from partial and split-word joins, thaw progress after reload, individual screw removal, hidden-letter reveals from fragment joins, scenery layering, and reduced motion.

The arrival check verifies individually spaced opening and refill drops, varied entry positions, waiting bubbles excluded from collisions, cadence after a slow frame, mid-stream shuffle and save/restore, immediate reduced motion, and settled-board resume.

The input/key check verifies an immediate next drag while a merge is animating, reuse of newly merged targets, dragging during the category reveal, interruptible failed returns, overlapping four-word completions, undo cancellation, category rebirth during overlapping input, visible lock-before-key arrivals, distinct paired colors, partial-merge unlocks, consumed keys, color isolation, and saved unlock state. Existing saves retain their clues; old keys carried by multiword bubbles trigger their unlock once when loaded.

The screw check verifies five distinct heads, colored screwdriver illustrations spread across themes, retained tools after failed joins and successful matching partners, rejected drag and tap contact with a blocked ring, visible ring-before-tool arrivals, immediate touch input, undo, saved and offline screw progress, ordinary key isolation, and reduced motion. Unit tests also cover single, pair, and triple partners in either direction; color isolation; frozen, keyed, tangled, pinned, fragment, decoy, and bonus targets; preservation of every clue; one-time tool consumption; and ordinary wrong-merge behavior. Legacy screw saves gain matching tools on existing clues without changing the word ledger, moves, or solved groups. If a late legacy save has no other clues left to carry tools, its ring opens so the remaining group stays playable.

The special-rules browser check covers failed and repeated screwdriver joins, undo/reload, split reserve/refills, intact phrases, and countdown readiness with frozen words, fragments, partial joins, and returning categories. It verifies that hidden arrivals do not spend countdown moves and that the timer becomes visible only after every constituent enters the field, in both motion modes. A final thaw or unlock may release only its waiting countdown between clears; ordinary reserve clues still wait for a refill.

Run `node scripts/special-rules-check.mjs --fixtures-only` to validate the saved-session fixtures without launching a browser.

The special-bubble refinement check (`node scripts/specials-check.mjs`) covers linked-pair boundaries in both motion modes, secret decoy pops, lock-word concealment and reveal, kelp and pin release animations, two-step category returns, demo-only bonus move budgets, migration of retired mechanics, and offline play.

The physics-controls check exercises native touch sliders, immediate gravity changes on live bubbles, continued dragging, HUD replacement, reset, preserved clues/moves, 320–393px portrait layouts, Done/Escape, and offline saved preferences. Physics tests compare pressure-dependent compression and damping-dependent recovery and check a full pile at the heavy/squishy extremes.

The polish check verifies actual canvas movement, drag trails, particle bursts, local font loading, readable color contrast in all three palettes, still scenery in reduced-motion mode, and offline reload with bundled art, fonts, and libraries. Canvas resolution and particle lifetimes are bounded; scenery runs at 30 frames per second and stops when the page is hidden. The build reports the current offline file count and size.

The soft-body browser check exercises a full S23-sized pile, real changing membrane contours, steady text, touch holding and release, and offline WebAssembly initialization. It measures a five-second interaction at four times CPU slowdown and records the frame distribution in `test-results/soft-body-performance.json`. This emulates a slower browser CPU; it is not a benchmark of a physical Galaxy S23. Physics unit checks cover surface nonpenetration, area retention, pressure under a pile, recovery to round, mixed bubble sizes, return displacement, wall resize, and impulses.

Libraries: [Rapier soft bodies](https://rapier.rs/docs/user_guides/javascript/soft_bodies/), [Anime.js](https://animejs.com/documentation/animation/), and [canvas-confetti](https://github.com/catdad/canvas-confetti). Their licenses and the font license ship in `THIRD-PARTY-NOTICES.txt`. The original image and generation prompt are documented in [assets/ARTWORK.md](assets/ARTWORK.md).

Checks use browser emulation; installation and haptics should also be tried on the physical phone after hosting.

## Files and maintenance

Start with the [feature table](AGENTS.md#find-a-feature) for implementation symbols and targeted tests. The [project wiki](wiki/index.md) links directory guides and troubleshooting notes. Run `node scripts/check-wiki.mjs` to check guide coverage, index entries and local links.

| File | Purpose |
| --- | --- |
| `index.html`, `styles.css`, `polish.css` | Responsive app shell, bubble appearance and visual overrides |
| `src/app.js` | Touch controls, bubble positioning, dialogs, sound, saves, and installation |
| `src/nesting.js` | Runtime dictionary routes and allocation of unique nested clues |
| `src/engine.js` | Deterministic puzzles, merge rules, special mechanics, and save validation |
| `src/physics.js` | Rapier elastic membranes, surface collisions, pressure, shape recovery, and held-bubble handling |
| `src/catalog.js`, `src/packs/` | Locale-aware genre catalogues, JSON theme pools, and image mappings |
| `src/data.js` | Default-catalogue compatibility exports and special-bubble guide |
| `src/art.js`, `src/experience.js` | SVG illustrations, scenery, trails and particle effects |
| `src/i18n.js`, `src/text-fit.js` | Interface translation and whole-word label fitting |
| `tests/`, `tests/fixtures/` | Node regressions and reviewed vocabulary changes |
| `manifest.webmanifest`, `sw.js`, `icons/` | Installation and complete offline caching |
| `scripts/` | Vite build, static server, checks, and optional browser/icon tools |

The build fingerprints all precached content and emits a matching service worker. Its install step caches the complete asset set before activation, then removes only old Bubble Grove caches. An installed copy reloads automatically after the new worker activates. Saved puzzle groups, shuffle seeds, partial joins, and progress stay intact. If generation rules change incompatibly, increment the seed version and/or save schema rather than silently changing an existing board.

MIT licensed. See `LICENSE`.

## Pull requests and automatic builds

[CI](.github/workflows/ci.yml) runs on pull requests, pushes to `main` and manual dispatch. It runs the Node suite, builds the game, checks offline assets and runs the [five browser checks](#browser-checks). Successful builds upload `dist/` as `bubble-grove-<commit>`. On failure, any files in `test-results/` are uploaded as `bubble-grove-browser-diagnostics-<commit>`. Both artifacts have a 14-day retention period. The workflow requests read access to repository contents and needs no repository secrets.

This workflow **does not deploy to OpenAI Sites**. The available public-Site publishing workflow uses authenticated Sites version-save and deployment operations; there is no verified external GitHub Actions deployment API or unattended authentication method. Short-lived Site source-repository credentials must not be saved as GitHub secrets, and an OpenAI API key is not documented as a Sites publishing credential. Publication to the existing OpenAI Site remains a separate supported publishing step after a reviewed merge.

The existing manually dispatched GitHub Pages workflow remains unchanged. It deploys to GitHub Pages, not to the OpenAI Site.
