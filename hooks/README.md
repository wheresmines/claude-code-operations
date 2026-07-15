# The commit-gate hook

[commit-gate.mjs](commit-gate.mjs) is a Claude Code PreToolUse hook, copied from the live repo it protects. It makes "the tests pass" a checked claim instead of an agent's assertion: any `git commit` the agent issues runs the dash lint and the full Vitest suite first. Red blocks the commit (exit code 2) and the failure output is fed straight back to the agent as the reason.

## Why a hook and not discipline

Agents under a long task drift toward declaring victory. Instructions ("always run tests before committing") decay as context fills; hooks do not, because the harness executes them outside the model. This is the general principle behind every gate I run: any rule that matters gets a machine, not a reminder.

## Registration

`.claude/settings.json` in the project root:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "node \"$CLAUDE_PROJECT_DIR/scripts/hooks/commit-gate.mjs\""
          }
        ]
      }
    ]
  }
}
```

## Verified behavior (not assumed)

- A non-commit Bash command passes through untouched (exit 0).
- `git commit` with green gates passes (exit 0).
- `git commit` with a deliberately failing test in the tree blocks with exit 2, and stderr carries the tail of the test output so the agent sees exactly which test failed and why.

The TDD loop this enables: the agent writes the failing test and commits it red only when explicitly doing a red-green demonstration (the hook is disabled for nothing, so red commits are a conscious human call, made by running the commit outside the agent). In normal flow, the agent physically cannot land a commit while the suite is red, which removes the entire category of "fixed it, committed, tests were actually broken."
