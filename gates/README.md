# The dash lint

[dash-lint.mjs](dash-lint.mjs) enforces a brand law: no em dashes, no stray en dashes, no prose double dashes, anywhere in the tree (copy, code comments, docs, commit-adjacent files). It runs as `prebuild` in every product, so a violation fails the production build itself, and it runs inside the commit-gate hook, so the agent cannot commit one either.

Details worth stealing:

- **The lint passes its own scan.** The banned characters are built from char codes (`String.fromCharCode(0x2014)`), so the file that hunts em dashes contains none.
- **Context-aware rules.** En dashes are allowed between digits (ranges like 9-5 typed with an en dash by an editor), banned elsewhere. In code files, double-hyphen CLI flags, decrement operators, and CSS custom properties are fine; only the prose pattern (space, double dash, space) is banned. In prose files, any bare double dash fails.
- **It has caught its own guards.** A regression test asserting "the bot's canned reply contains no em dashes" was itself written with a literal em dash in the regex. The lint failed the build and the test got rewritten with unicode escapes. A gate that exempts the files that enforce it is not a gate.

The rule itself exists because the brand writes like a person, and em dashes are the single strongest tell of unedited AI copy in 2026. The enforcement exists because a style rule that survives only while everyone remembers it is not a rule. Swap the dash scan for whatever your non-negotiable is; the pattern (prebuild + commit hook, hard fail, no exemptions) is the transferable part.
