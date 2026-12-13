# Build, preview and checks

See the [feature table](../AGENTS.md#find-a-feature) for browser script names and the
[test guide](../tests/AGENTS.md) for the corresponding Node suites. Commands run from the root.

## Production build

1. `npm run build` runs [build.mjs](build.mjs). Sharp regenerates the [reef](../assets/AGENTS.md)
   and [icons](../icons/AGENTS.md) in tracked locations. Check the diff for unintended binary
   changes after building. The script stages icons and the manifest in `public/` before Vite runs.
2. After [Vite](../vite.config.js) bundles the game, the script copies selected readable
   source modules and each locale's JSON files for diagnostics. If a copied module gains
   a new import, check that the dependency also exists in the output.
3. The script hashes the output and replaces `CACHE` and `ASSETS` in the [worker template](../sw.js).
   Change the source and build logic together if the declaration format changes. Inspect
   `dist/sw.js` to see what will actually be cached.
4. `npm run check` runs [check.mjs](check.mjs) against that build. `npm run preview` runs
   [server.mjs](server.mjs) on `127.0.0.1:4173` by default. Both need a current `dist/`.

## Browser checks

- See [CI](../.github/workflows/ci.yml) for Playwright and Chromium setup. The
  `test:*` commands in [package.json](../package.json) each rebuild first. For several
  checks on unchanged code, build once and run individual scripts directly.
- To reproduce the browser portion of CI, run these scripts in order after one build.
  The catalog and Journey rotation checks run directly through Node.

| Command | What to inspect |
| --- | --- |
| `node scripts/catalog-browser-check.mjs` | Language, packs, text fitting, returning words and reload |
| `node scripts/screw-check.mjs` | Drag and tap interactions, tool consumption and undo |
| `node scripts/special-rules-check.mjs` | Saved boards with tools, splits, pending arrivals and countdowns in both motion modes |
| `node scripts/picture-majority-check.mjs` | Emoji rendering, accessibility, restart and word reveal |
| `node scripts/journey-special-levels-check.mjs` | Fresh Journey levels 23 and 31, paired bubbles and progress after reload in both languages |

- `node scripts/special-rules-check.mjs --fixtures-only` validates its saved states
  without a build or browser. On a browser failure, look for `special-rules-failure.json`
  and `special-rules-failure.png` in `test-results/`.
- Run checks sharing a port sequentially. Catalog and [interaction](interaction-check.mjs)
  use 4176. Picture majority and [specials](specials-check.mjs) use 4184.
- [browser-check.mjs](browser-check.mjs) covers touch, progress and offline reload.
  It accepts `TEST_URL`, `PLAYWRIGHT_PATH` and `BROWSER_PATH` overrides. Its screenshots
  go to the ignored `test-results/` directory.

For the separate project memory check, run [check-wiki.mjs](check-wiki.mjs) as
described in the [wiki conventions](../wiki/AGENTS.md).
