/**
 * Dash lint: blocks em dashes, stray en dashes, and prose double dashes
 * before anything builds or publishes. Hard brand rule, no exceptions.
 * See brand/VOICE.md. Exits 1 on any violation.
 *
 * The banned characters are built from char codes below so this file
 * passes its own scan.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const ROOT = process.cwd();
const SKIP_DIRS = new Set(["node_modules", ".next", ".git", ".vercel", "dist", "build"]);
const CODE_EXT = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".css", ".json", ".html"]);
const PROSE_EXT = new Set([".md", ".mdx", ".txt"]);

// Characters built from char codes (0x2014 em dash, 0x2013 en dash) so no
// banned character ever appears literally in this file.
const EM = String.fromCharCode(0x2014);
const EN = String.fromCharCode(0x2013);
const EM_DASH = new RegExp(EM);
const EN_DASH = new RegExp(EN);
const EN_DASH_RANGE = new RegExp("\\d" + EN + "\\d");

const violations = [];

function checkLine(file, lineNo, line, isProse) {
  if (EM_DASH.test(line)) {
    violations.push(`${file}:${lineNo} em dash`);
  }
  // En dash allowed only between digits (rare ranges); flagged otherwise.
  if (EN_DASH.test(line) && !EN_DASH_RANGE.test(line)) {
    violations.push(`${file}:${lineNo} en dash`);
  }
  if (isProse) {
    // In prose files any bare double dash is banned. Three or more hyphens
    // (markdown rules, frontmatter fences) are allowed.
    if (/(^|[^-])--([^-]|$)/.test(line)) {
      violations.push(`${file}:${lineNo} double dash`);
    }
  } else {
    // In code, decrement operators, CLI flags, and CSS custom properties are
    // legitimate. Only the prose pattern (space, dash dash, space) is banned.
    if (/\s--\s/.test(line)) {
      violations.push(`${file}:${lineNo} prose double dash in code`);
    }
  }
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      if (!SKIP_DIRS.has(name)) walk(full);
      continue;
    }
    const ext = extname(name).toLowerCase();
    const isProse = PROSE_EXT.has(ext);
    if (!isProse && !CODE_EXT.has(ext)) continue;
    const rel = full.slice(ROOT.length + 1);
    const lines = readFileSync(full, "utf8").split(/\r?\n/);
    lines.forEach((line, i) => checkLine(rel, i + 1, line, isProse));
  }
}

walk(ROOT);

if (violations.length > 0) {
  console.error(`Dash lint FAILED (${violations.length} violation${violations.length === 1 ? "" : "s"}):`);
  for (const v of violations) console.error("  " + v);
  process.exit(1);
}
console.log("Dash lint passed: no em dashes, stray en dashes, or prose double dashes.");
