# OpenAI Sites

[hosting.json](hosting.json) binds the existing Bubble Grove Site via `project_id`
and selects `dist` through `static.directory`. Preserve the binding when changing
the build. For a missing file, check [bundle generation](../scripts/AGENTS.md) first.

The [GitHub workflows](../.github/workflows/AGENTS.md) handle validation and GitHub Pages.
See the [publishing notes](../README.md#pull-requests-and-automatic-builds) for the
separate Sites path. Keep credentials and local hosting checkouts out of this wiki.
