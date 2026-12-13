# Bubble Grove project memory

Use the [feature table](../AGENTS.md#find-a-feature) to jump from a player-facing feature to a
symbol and its tests. For a known symptom or directory, follow the links below.

## Questions across directories

- [Why did the board change?](board-saves.md) distinguishes a reload, a fresh Journey deal, a Daily rollover and a language or pack switch.
- [Which special board should appear?](special-boards.md) explains the rotation, returning themes, fallbacks and how to reproduce the deal.
- [Why is a clue missing?](clue-selection.md) traces pool identity, legacy labels, deck selection, nested themes, pictures and fragments.

## Game and content

- [Trace a move](../src/AGENTS.md) through input, merging, rendering and arrival timing.
- [Look up word packs](../src/packs/AGENTS.md) and check renames, pictures and new genres.
- [Check English clues](../src/packs/en/AGENTS.md) for stable pool IDs, ambiguity and punctuation.
- [Check German clues](../src/packs/de/AGENTS.md) for spelling, split fragments and long compounds.
- [Follow the reef artwork](../assets/AGENTS.md) through compression, CSS and effects.
- [Find the install icon source](../icons/AGENTS.md) and verify the generated PNGs.

## Development and delivery

- [Choose a Node test](../tests/AGENTS.md) and locate fixtures, solvers and migration checks.
- [Find a vocabulary fixture](../tests/fixtures/AGENTS.md) for renames, repeated concepts, answer giveaways or reviewed exceptions.
- [Build and preview](../scripts/AGENTS.md) the production bundle, verify caching and run Playwright.
- [Identify the GitHub integration](../.github/AGENTS.md) for validation, Pages or Sites.
- [Trace workflow triggers](../.github/workflows/AGENTS.md) to artifacts and deployment.
- [Locate the OpenAI Site binding](../.openai/AGENTS.md) and static output directory.
- [Inspect JetBrains settings](../.idea/AGENTS.md) for module metadata and workspace exclusions.
- [Investigate editor warnings](../.idea/inspectionProfiles/AGENTS.md) and the active profile.

## Memory maintenance

- [Wiki conventions](AGENTS.md) explain how to file findings and check the links.
- [Log](log.md) records dated updates and reviews.
