# Anatomy of a CLAUDE.md that works

[factory-template.md](factory-template.md) is the (lightly sanitized) CLAUDE.md that every product in my current portfolio forks. The structure below is what I have converged on across eight shipped products. The test of a good CLAUDE.md: could a fresh session with zero conversation history pick the project up cold and not repeat a single mistake I have already paid for?

## The sections that earn their tokens

**1. What this is, in two sentences, with the money mechanics.** Not a vision statement. "Paid book portal, $47 one-time, migrating off platform X onto Next.js + Vercel." The agent makes a hundred small decisions per session; all of them go better when it knows what the product is and how it earns.

**2. Status as a running ledger.** Each priority gets a line, marked DONE when it lands, with what remains. My migration project ran four numbered priorities across many sessions; every session opened knowing exactly where the ball was. This section gets edited constantly. That is the point: CLAUDE.md is working memory, and memory that is never updated is decoration.

**3. Hard rules, stated as enforcement, not preference.** "No em dashes anywhere. `npm run lint:dash` runs before every build and fails hard. Do not weaken the lint; fix the text." A rule with a machine behind it gets followed. A rule phrased as a wish gets averaged away over long sessions.

**4. The gotchas that already cost an hour.** Media too big for git and where it lives instead. The Stripe search API's indexing lag and which flow must not depend on it. The platform quirk that reports schema changes late. Each one is a sentence; each one saves its cost every session after.

**5. Exact env vars, exact commands.** Names, not descriptions. The agent should never guess whether the variable is `SITE_URL` or `NEXT_PUBLIC_SITE_URL`.

**6. Pointers instead of payloads.** A 1MB reference export gets one line: where it is, and "grep it for specific files rather than reading whole." Context is a budget; CLAUDE.md's job is to spend as little as possible while preventing every known repeat mistake.

## What stays out

Anything derivable from the code in seconds (route lists that go stale, dependency inventories), anything aspirational (roadmaps beyond the current priorities), and anything secret (CLAUDE.md gets committed; secrets live in env).
