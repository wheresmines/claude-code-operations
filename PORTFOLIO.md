# Live portfolio

Eight products in production, all built with Claude Code writing most of the code under my direction. Each entry lists what the agent got right, what it got wrong, and what I did about it, because both halves are the job.

## softwareisnottheagency.com
Paid reader portal for a published book: Stripe $47 checkout, purchase-gated content APIs (the book never ships in the public bundle; the paywall is server-side), email one-time-code login with no-enumeration responses, signed sessions, 18 audiobook chapters (610MB) served from Vercel Blob. Migrated off a dying no-code platform under a 5-day deadline. Full story: [war-stories/base44-exit.md](war-stories/base44-exit.md).

- **Agent got right:** the entire Stripe integration on the first pass, including using the retrieved checkout session as the authoritative purchase proof instead of the search API (which has indexing lag).
- **Agent got wrong:** the first purchaser login gate quietly swallowed email failures and mis-searched Stripe, so a real buyer could pay and then not get in. Caught it by running the flow end to end as a buyer before launch; the fix commit surfaces email failures loudly.
- **My call:** no database. Stripe is the source of truth and an env allowlist covers comps and admin. One less system to secure and migrate for a product this size.

## make.launchedlisting.com and launchedlisting.com
Self-serve SaaS for real estate agents: paste a listing, get a complete marketing kit. Supabase (RLS on, all access server-side with the service role, no anon policies), Stripe subscriptions with live status checks so a cancellation revokes access without a database of entitlements, passwordless magic-link re-entry (15-minute HMAC tokens, uniform responses against enumeration), an AI listing FAQ bot behind three Fair Housing guard layers.

- **Agent got right:** graceful degradation everywhere. The whole app builds and runs with zero env vars: gate open, db off, emails dry-run. CI needs no secrets because of it.
- **Agent got wrong:** the Fair Housing pre-filter blocked "Is this a single-family home?", the most common legitimate question in US real estate, because the familial-status pattern matched the "family" inside "single-family." Found while writing characterization tests, fixed red-green: [war-stories/fair-housing-tdd.md](war-stories/fair-housing-tdd.md).
- **My call:** the guard stays deterministic (regex pre- and post-filters around the model), because a legal constraint should not depend on a model's mood.

## seamlessgrowth.ai
Agency-launch program site: free audit tool, gated founder toolkit, application flow, founder access auto-verified against Stripe purchases from the book product above (two products, one customer truth).

## honestfinalexpense.com
Insurance lead generation: landing page, lead API with SQLite persistence, agent dashboard, an AI question-answering cockpit for the licensed agent, Meta Pixel conversion events. Deployed on Render with the TypeScript build compiled on install so a deploy can never skip it.

## 4alcsessions.com
Client work (the one project with an external stakeholder): session-booking site with a 3D hero, request hub gated by a per-device PIN, urgency-ordered queue, Resend email flow, payment routing to the client's PayPal.

## fundingaccessplatform.com
Bilingual (English and Spanish) funding-referral site for roofing contractors, served through Cloudflare Workers & Pages, feeding a named referral partner. Behind it: a SQLite lead database with shell tooling for import, email-pattern guessing, reporting, and analytics sync, plus a five-skill cold-email suite (strategy, copywriting, A/B testing with a z-test reference implementation, campaign deploy).

- **My call:** the trades get the worst of the banking system, and the Spanish-language page is not a translation gesture; roofing crews in this market are heavily Spanish-speaking and the page stands alone with its own copy.

## theminesfamilystory.com
A digital family heirloom: an interactive illustrated book with original recorded audio, built for my family. The book is locked behind two keys that only the family holds; my sons will pass them to their children. What the public sees is the lock. What the family sees is the inheritance.

- **Why it belongs in a work portfolio:** range. Gated access design (two-key unlock), audio integration, and an interactive reading experience, on the same stack and gates as everything else here. Also the honest answer to "what do you build when nobody is paying you": something meant to outlive me.

## The distribution machine (not a website)
A shorts pipeline that turns scripts into scheduled, native-captioned posts across four platforms: ElevenLabs voiceover with word timestamps, ffmpeg assembly (normalize, concatenate, burn subtitles), one post per day on a scheduled autonomous Claude task. Plus a cold-email engine that tiers scraped leads on a recency waterfall and writes first lines anchored to each lead's real listing data, with deterministic tiering (no model spend where a rule does the job).
