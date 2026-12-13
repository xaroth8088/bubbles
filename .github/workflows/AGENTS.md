# Validation and publishing

| Question | Evidence |
| --- | --- |
| What runs on a pull request or push to `main`? | [ci.yml](ci.yml) installs with `npm ci`, runs the Node suite, builds, checks offline assets, runs browser checks and uploads `dist/` as an artifact. It also supports manual dispatch. |
| What publishes GitHub Pages? | [pages.yml](pages.yml) runs on manual dispatch. It validates and builds, uploads the Pages artifact and deploys it to the `github-pages` environment. |
| Where is the separate OpenAI Site selected? | The [hosting configuration](../../.openai/AGENTS.md) identifies the Site. Neither workflow deploys there. |

CI runs the [five browser checks](../../scripts/AGENTS.md#browser-checks) against one
production build. On failure, look for `bubble-grove-browser-diagnostics-<commit>`
if `test-results/` contains files. On success, the build artifact is `bubble-grove-<commit>`.
Both uploads use 14-day retention. The Pages job skips the browser suite.

Use the [build guide](../../scripts/AGENTS.md) to reproduce failures locally. If build
commands change, compare both workflows with [package.json](../../package.json).
For subdirectory hosting, check the relative `base` in [vite.config.js](../../vite.config.js).
