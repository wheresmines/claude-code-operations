# Skills with output contracts

Two of the roughly fifteen skills running across my projects, chosen because they show the pattern that makes a skill reusable instead of a one-off prompt:

- **A trigger.** The frontmatter description says exactly when the skill fires, so it activates without being summoned by name.
- **A checklist, not vibes.** Numbered rules the model walks in order. The design-audit skill checks fonts, palette tokens, an 8px grid, banned patterns, and a copy scan, each with concrete FAIL conditions.
- **An output contract.** The design audit opens with a verdict (PASS or FAIL, first line) and findings carry file:line references with the minimal fix per finding. The scorecard has fixed scoring bands and a mandatory "do this first" pick. Same shape on run 40 as on run 1.
- **Teeth.** A FAIL from the design audit blocks deploy, no exceptions. A skill whose verdict nothing obeys is a suggestion.

[design-audit](design-audit/SKILL.md) is a project gate (runs before any deploy or publish). [offer-scorecard](offer-scorecard/SKILL.md) is installed at user level and fires whenever an offer needs grading. The larger private set includes a cold-email suite (strategy, copywriting, A/B testing with a z-test reference implementation, campaign deploy), a launch-motion ranker, and a content repurposer, all built on the same skeleton.
