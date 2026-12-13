# Install icons

[icon.svg](icon.svg) is the input for [the production build](../scripts/build.mjs).
Sharp generates the 192px, 512px and maskable 512px PNGs. The optional
[Python renderer](../scripts/make-icons.py) draws its own shapes into the same paths,
so its results will be replaced by the next build.

Keep the filenames, sizes and purposes in the [manifest](../manifest.webmanifest)
aligned with the icon links in [index.html](../index.html) and the build's copy list.
Follow the [build guide](../scripts/AGENTS.md) to regenerate the images and run
`npm run check`. [browser-check.mjs](../scripts/browser-check.mjs) checks the served icons.
