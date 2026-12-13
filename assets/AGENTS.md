# Reef artwork

[ARTWORK.md](ARTWORK.md) records the provenance of [reef-source.png](reef-source.png).
[The build](../scripts/build.mjs) uses Sharp to resize it to 800 pixels wide and writes
[reef.webp](reef.webp). A manual edit to the WebP will be overwritten on the next build.

For a visual issue, follow `.ocean` in [polish.css](../polish.css), `oceanArt` in
[art.js](../src/art.js) and the moving canvas in [experience.js](../src/experience.js).
[The polish check](../scripts/polish-check.mjs) inspects the background and motion.
Use the [build guide](../scripts/AGENTS.md) to verify offline inclusion.
