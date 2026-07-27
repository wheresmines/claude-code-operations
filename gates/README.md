# The gates

Two of them: a dash lint that enforces a brand law, and a count lint that stops my own portfolio claims from drifting. Both run clean on this repo.

# The count lint

[count-lint.mjs](count-lint.mjs) fails when any prose claim about how many products I run disagrees with the portfolio itself.

The design point is that the number is **derived, never declared**. It is the count of product sections in [PORTFOLIO.md](../PORTFOLIO.md), so adding an entry to the portfolio is the only way to change the expected number. There is no constant to forget.

That matters because I have now made the same mistake twice. When the portfolio went from six products to eight, the number six survived in five files. When it went from eight to nine, the number eight survived in a subdirectory, because the verification I ran globbed the repo root and never descended. Both times the stale claim was in something a stranger reads first. A count that lives in prose in a dozen places is a fact with a dozen chances to rot, so it now has a machine behind it instead of my attention.

Verified in both directions, which is the only kind of verification that counts: it passes on this repo (five claims, all agreeing), and it exits 1 with `file:line` when a stale count is planted in a subdirectory.

```
node gates/count-lint.mjs                 # this repo
node gates/count-lint.mjs "C:\other\tree" # any tree with a PORTFOLIO.md
```

Scope is markdown, which is where prose claims live. It refuses to run against a portfolio with zero entries rather than validating everything against nothing, because a check that passes vacuously is the failure mode I write about in [war stories](../war-stories/).

# The dash lint

[dash-lint.mjs](dash-lint.mjs) enforces a brand law: no em dashes, no stray en dashes, no prose double dashes, anywhere in the tree (copy, code comments, docs, commit-adjacent files). It runs as `prebuild` in every product, so a violation fails the production build itself, and it runs inside the commit-gate hook, so the agent cannot commit one either.

Details worth stealing:

- **The lint passes its own scan.** The banned characters are built from char codes (`String.fromCharCode(0x2014)`), so the file that hunts em dashes contains none.
- **Context-aware rules.** En dashes are allowed between digits (ranges like 9-5 typed with an en dash by an editor), banned elsewhere. In code files, double-hyphen CLI flags, decrement operators, and CSS custom properties are fine; only the prose pattern (space, double dash, space) is banned. In prose files, any bare double dash fails.
- **It has caught its own guards.** A regression test asserting "the bot's canned reply contains no em dashes" was itself written with a literal em dash in the regex. The lint failed the build and the test got rewritten with unicode escapes. A gate that exempts the files that enforce it is not a gate.

The rule itself exists because the brand writes like a person, and em dashes are the single strongest tell of unedited AI copy in 2026. The enforcement exists because a style rule that survives only while everyone remembers it is not a rule. Swap the dash scan for whatever your non-negotiable is; the pattern (prebuild + commit hook, hard fail, no exemptions) is the transferable part.
