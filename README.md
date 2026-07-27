# Claude Code Operations

How I ship production software with Claude Code doing most of the typing. Not a framework, not a starter kit: this is the actual operating system behind nine live products, curated for the parts that transfer.

The production repos are private (they are running businesses), but everything here is real: the hooks and gates are copied from the repos they protect, the CLAUDE.md example is the template my products fork, and the war stories link to what is live today.

## The live portfolio

See [PORTFOLIO.md](PORTFOLIO.md) for the nine deployed products, what the agent got right, what it got wrong, and what I did about it.

## The operating principles

**1. Machines, not memory.** Any rule that matters gets enforced by a machine, not by remembering to check. My brand bans em dashes in all copy; a lint script fails every build that contains one ([gates/dash-lint.mjs](gates/dash-lint.mjs)). Tests must pass before any commit; a Claude Code hook blocks the commit while they are red ([hooks/commit-gate.mjs](hooks/commit-gate.mjs)). The day I wrote the dash test for a Fair Housing guard, the dash lint caught a banned character inside the test file itself. Gates catch the gatekeeper. That is the point of gates.

**2. CLAUDE.md is working memory, not documentation.** A good CLAUDE.md answers the question "what would I need to know to pick this up cold tomorrow": current status, priority order, the gotchas that already burned an hour, standing rules, exact env var names. See [claude-md/](claude-md/) for the template my products fork and the anatomy of why it works.

**3. Skills are contracts, not prompts.** A skill that needs re-tuning every session is a prompt. A skill with a defined trigger, a checklist, and an output contract (PASS or FAIL, findings with file:line, minimal fixes) produces the same quality on run 40 as on run 1. Two examples in [skills/](skills/).

**4. Test-first, enforced.** Agents claim tests pass. The commit-gate hook makes that a checked claim: every `git commit` the agent issues runs the dash lint and the full Vitest suite first, and red blocks the commit with the failure output fed straight back to the agent. For behavior changes, the discipline is red commit then green commit, so the history proves the test came first. A real example, from a live product: the repo history shows a failing test proving that "Is this a single-family home?" (the most common question in US real estate) was being wrongly blocked by a Fair Housing guard, followed by the fix. Story in [war-stories/fair-housing-tdd.md](war-stories/fair-housing-tdd.md).

**5. Token economy is a routing table, written down.** Every product CLAUDE.md carries the same table: Sonnet for anything customer-facing, Haiku for enrichment, tiering, classification, and internal summaries, Batch API (half price) for anything that can wait overnight, prompt-cache every stable prefix and verify the hits land. Opus-class models are reserved for the work that needs them: architecture, long-horizon builds, overnight autonomous runs. The routing lives in the repo so the agent applies it without being told.

**6. The environment is part of the system.** Early on I kept code inside a OneDrive folder and lost hours to sync fights with node_modules. Production code now lives outside any synced directory. Small lesson, permanent rule, written into the project docs so no agent ever scaffolds there again.

**7. Verify end to end, in production, every time.** Every API ships with a curl transcript against localhost and then against the live domain. DNS cutovers get verified with status checks on every hostname before the old host is cancelled. "It builds" is not "it works."

## What is in this repo

| Path | What it is |
|---|---|
| [PORTFOLIO.md](PORTFOLIO.md) | The nine live products with honest notes |
| [claude-md/](claude-md/) | The factory CLAUDE.md template and what makes it work |
| [skills/](skills/) | Two reusable skills with output contracts |
| [hooks/](hooks/) | The commit-gate hook (PreToolUse, verified red and green paths) |
| [gates/](gates/) | The dash lint that fails any build containing banned characters, and the count lint that keeps my own portfolio claims from drifting |
| [war-stories/](war-stories/) | Four short, true stories from production |

This repo passes its own gates: `node gates/dash-lint.mjs` and `node gates/count-lint.mjs` both run clean on every file here. The count lint derives the expected number from the portfolio itself, because I have shipped a stale product count twice and would rather have a machine than a habit.
