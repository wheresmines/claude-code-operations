// Claude Code PreToolUse hook: no commit lands while the gates are red.
//
// Registered in .claude/settings.json for the Bash tool. When the agent (or a
// human driving it) tries to run `git commit`, this script runs the dash lint
// and the full test suite first. Either one failing blocks the commit (exit 2)
// and feeds the failure output back to the agent, so "the tests pass" is a
// checked claim, not a vibe. Every other Bash command passes through untouched.
import { execSync } from "node:child_process";

let raw = "";
for await (const chunk of process.stdin) raw += chunk;

let command = "";
try {
  command = JSON.parse(raw)?.tool_input?.command || "";
} catch {
  process.exit(0);
}

if (!/\bgit\b[^|;&]*\bcommit\b/.test(command)) process.exit(0);

const gates = [
  ["dash lint", "node scripts/dash-lint.mjs"],
  ["test suite", "npx vitest run --reporter=dot"],
];

for (const [name, cmd] of gates) {
  try {
    execSync(cmd, { stdio: ["ignore", "pipe", "pipe"], encoding: "utf8" });
  } catch (err) {
    const output = `${err.stdout || ""}\n${err.stderr || ""}`.trim().slice(-2000);
    console.error(
      `Commit blocked: the ${name} is red. Fix it, then commit.\n${output}`
    );
    process.exit(2);
  }
}

process.exit(0);
