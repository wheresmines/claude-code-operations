# Product Factory Template (sanitized)

This is the CLAUDE.md every product in the portfolio starts from, with private paths and business specifics generalized. Every product is a fork of one scaffold, so every hard rule and every hard-won lesson ships with the code that needs it.

## Stack
Next.js (App Router, TypeScript, Tailwind v4) + Supabase (auth, data, storage) + Stripe (subscriptions and payment links) + Resend (transactional email) + Vercel (deploy). Anthropic API for generation inside product pipelines.

## Hard rules (enforced by machines)
- No em dashes or double dashes anywhere: copy, comments, docs, commit messages. `npm run lint:dash` runs automatically before every build and fails hard. Do not weaken the lint; fix the text.
- Brand voice rules live in brand/VOICE.md and design law in brand/DESIGN.md. Both are read before writing any copy or UI, and both are enforced by an audit skill before any deploy.
- Every flow is self-serve. Support surfaces are async text.

## Model routing (inside product pipelines)
- Customer-facing generation (kit copy, descriptions, first lines, support drafts): claude-sonnet-5
- Enrichment, tiering, classification, internal summaries: claude-haiku-4-5
- Batch API for anything that can wait overnight (enrichment, programmatic SEO). Prompt-cache stable prefixes (VOICE, DESIGN, instructions) and verify hits land.

## Forking a new product
1. Copy this repo to a sibling folder, rename in package.json.
2. Copy .env.example to .env.local and fill keys.
3. Build the product inside src/app; shared brand tokens and fonts are already wired.
4. Before any deploy: npm run build must pass (includes the dash lint), plus the design audit workflow.
5. If the product is gated (a paid tier, a subscription check), wire the standing admin bypass so the owner can test every gated feature without a real subscription: a secret code grants a signed sentinel identity that short-circuits entitlement checks. Copy the reference implementation; do not reinvent it.
6. Every gated product also ships member session management, copied from the reference implementation:
   - Passwordless re-entry by the email the member paid with (Stripe lookup, 15-minute HMAC magic link, uniform response whether or not the email matches). Cleared cookies must never lock a paying member out.
   - A prominent "Already a Member? Sign In" button in the sales-page hero, next to the buy CTA, plus a link on any locked screen.
   - A sign-out route that clears the access cookie, linked from inside the product.
7. Honeypot fields must use meaningless names, never real-word names like "company" that browser autofill fills for real humans, and every tripped honeypot logs a warning so drops are visible in deploy logs.
8. Every email send includes a plain-text part alongside the html; HTML-only mail from a young domain lands in spam.

## Commands
- npm run dev: local dev server
- npm run build: production build, dash lint runs first
- npm run lint:dash: dash scan alone
- npm run test:run: full Vitest suite (also enforced by the commit-gate hook)
