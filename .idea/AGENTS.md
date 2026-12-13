# JetBrains project settings

[modules.xml](modules.xml) points to [bubbles.iml](bubbles.iml), which declares a Python
module. For the game's JavaScript toolchain use [package.json](../package.json) and
the [build guide](../scripts/AGENTS.md). [vcs.xml](vcs.xml) maps this project to Git.

For editor diagnostics, check the [inspection profiles](inspectionProfiles/AGENTS.md).
Personal workspace files and shelves are excluded by the [local ignore rules](.gitignore).
