---
title: Neeche
tagline: "Going downstairs? Take everyone's order. An office pooled-runs PWA."
kind: product
role: Sole developer
period: Nov 2026
order: 2
live: https://neeche.vercel.app
liveNote: Installable PWA. Open it on your phone and add it to your home screen.
stack: [Next.js 16, React 19, Supabase, Postgres RLS, Web Push, UPI, Vitest, Playwright, pgTAP]
metrics:
  - { value: "41", label: "pgTAP tests guarding Row-Level Security" }
  - { value: "₹0", label: "monthly hosting cost on free tiers" }
  - { value: "Daily", label: "used by colleagues at my office" }
roles: [fullstack, sde, security, fintech]
---

My colleagues at the office already use Neeche for their downstairs runs.

*Neeche* is Hindi for "downstairs". One colleague heading down to the café, canteen or chemist posts a **run**. Everyone else adds their order, from partner menus (prices enforced on the server) or as free text. The runner gets one combined list, everyone settles with a **one-tap UPI deep link**, and the runner earns karma and an optional fee.

## Product
- Realtime feeds and Web Push notifications
- Offices with owner, admin and member roles, optionally locked to an email domain
- Per-office policies: spend caps, fee caps, partners-only mode
- An office leaderboard, because karma should be visible

## Security lives in the database
Every table has **Row-Level Security**, and all writes go through validated RPCs. **41 pgTAP tests** prove it. The app also uses a per-request nonce CSP and runs CodeQL and gitleaks in CI. Privacy rules are strict: a runner's UPI ID is shown only to people who owe them money.

## Zero-rupee architecture
It's an installable PWA with no app store, passwordless sign-in (OTP / magic link via Brevo), and Supabase + Vercel free tiers. A Playwright end-to-end test covers the full flow.
