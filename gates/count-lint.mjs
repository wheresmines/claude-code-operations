/**
 * Count lint: fails when any prose claim about how many products exist
 * disagrees with the portfolio itself.
 *
 * The number is DERIVED, never declared. It is the count of product
 * sections in PORTFOLIO.md, so adding a product to the portfolio is the
 * only way to change the expected number. There is no constant to forget
 * to update, which is the whole point: the last two portfolio additions
 * each left a stale count behind in a file nobody thought to grep.
 *
 * Scope: markdown files, which is where prose claims live. Run it over
 * another tree by passing a root: node gates/count-lint.mjs "C:\path".
 *
 * Exits 1 on any mismatch, 1 if the portfolio cannot be read, 0 otherwise.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname, resolve } from "node:path";

const ROOT = resolve(process.argv[2] ?? process.cwd());
const SKIP_DIRS = new Set(["node_modules", ".git", ".next", "dist", "build"]);

const WORDS = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7,
  eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13,
  fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18,
  nineteen: 19, twenty: 20,
};

/** Phrasings that assert a product count. Group 1 is the number. */
const CLAIMS = [
  /\b(\w+)\s+(?:live|deployed|shipped|production)\s+products\b/gi,
  /\b(\w+)\s+products\s+in\s+production\b/gi,
  /\b(\w+)\s+of\s+my\s+products\s+are\s+live\b/gi,
  /\ball\s+(\w+),\s+with\s+receipts\b/gi,
];

function toNumber(token) {
  const t = token.toLowerCase();
  if (/^\d+$/.test(t)) return Number(t);
  return Object.prototype.hasOwnProperty.call(WORDS, t) ? WORDS[t] : null;
}

/** The expected count: product sections in PORTFOLIO.md. */
function expectedCount() {
  const path = join(ROOT, "PORTFOLIO.md");
  let text;
  try {
    text = readFileSync(path, "utf8");
  } catch {
    return null;
  }
  const headings = text
    .split(/\r?\n/)
    .filter((line) => /^##\s+\S/.test(line));
  return headings.length;
}

function walk(dir, out) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (!SKIP_DIRS.has(name)) walk(full, out);
      continue;
    }
    if (extname(name).toLowerCase() === ".md") out.push(full);
  }
  return out;
}

const expected = expectedCount();
if (expected === null) {
  console.error(`Count lint FAILED: no PORTFOLIO.md at ${ROOT}, so there is nothing to derive the count from.`);
  process.exit(1);
}
if (expected === 0) {
  console.error("Count lint FAILED: PORTFOLIO.md has zero product sections. Refusing to validate against a count of zero.");
  process.exit(1);
}

const violations = [];
let claimsChecked = 0;

for (const file of walk(ROOT, [])) {
  const rel = file.slice(ROOT.length + 1);
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    for (const pattern of CLAIMS) {
      pattern.lastIndex = 0;
      let m;
      while ((m = pattern.exec(line)) !== null) {
        const found = toNumber(m[1]);
        if (found === null) continue; // not a number word, e.g. "the live products"
        claimsChecked += 1;
        if (found !== expected) {
          violations.push(`${rel}:${i + 1} claims ${found}, portfolio has ${expected}  ("${m[0].trim()}")`);
        }
      }
    }
  });
}

if (violations.length > 0) {
  console.error(`Count lint FAILED (${violations.length} of ${claimsChecked} claim${claimsChecked === 1 ? "" : "s"} disagree with PORTFOLIO.md):`);
  for (const v of violations) console.error("  " + v);
  console.error(`\nEither the portfolio gained or lost an entry, or a file was missed. Expected count is derived from the ${expected} product sections in PORTFOLIO.md.`);
  process.exit(1);
}

console.log(`Count lint passed: ${claimsChecked} product-count claim${claimsChecked === 1 ? "" : "s"} all agree with PORTFOLIO.md (${expected}).`);
