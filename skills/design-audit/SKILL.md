---
name: design-audit
description: Audit any LaunchedListing page, component, kit theme, or creative against brand/DESIGN.md before it ships. Use before any deploy or publish, or when the user asks if something passes the design gate.
user-invocable: true
metadata:
  argument-hint: "[file path, URL, or component to audit]"
---

# Design Audit Gate

Nothing publishes until it passes this audit. The law is brand/DESIGN.md; read it first, then check the target against every rule below. Diagnose before prescribing: list findings first, then fixes.

## The checklist
1. **Fonts:** Fraunces (display) and Archivo (body) only, loaded via next/font. FAIL on Inter, Roboto, Arial, Geist, or system stacks in any rendered surface.
2. **Palette:** ivory/bone backgrounds, charcoal foregrounds, brass accent, from the tokens in globals.css. FAIL on pure #FFFFFF large fields, purple/blue gradients, rainbow palettes, neon, or hex values outside the token set.
3. **Spacing:** 8px grid. Margins, padding, and gaps divisible by 8 (4 allowed for fine detail). Generous whitespace; luxury is restraint.
4. **Type hierarchy:** a real ramp (display size clearly dominant), tight letter-spacing on display, comfortable line height on body.
5. **Banned patterns:** flat gray card boxes, bouncy or spinning motion, confetti, emoji in UI chrome, centered walls of text, stock-photo cliches.
6. **Copy scan:** run the dash lint (factory repo: npm run lint:dash, or scan manually for em dashes, stray en dashes, prose double dashes). Check VOICE.md banned words (revolutionary, game-changer, seamless, unlock, AI-powered as a selling point).
7. **Kit themes only:** personalization limited to defined slots (photo, logo, name, license, brokerage, contact, curated accent). FAIL if any font, layout, or free hex choice is exposed to the agent.
8. **Screenshot pass:** when a dev server is available, screenshot the surface and compare against the DESIGN.md intent. Three build-and-compare passes before showing V1 of anything new.

## Output format
- **Verdict:** PASS or FAIL, first line.
- **Findings:** numbered, each with file:line or element reference and which rule it breaks.
- **Fixes:** the minimal change per finding.
- On PASS with reservations, say what is legal but weak, and the one upgrade that would most lift the surface (per the frontend-design skill's audit-first philosophy).

A FAIL blocks deploy. No exceptions, including for "just a placeholder" pages: every public surface is the brand.
