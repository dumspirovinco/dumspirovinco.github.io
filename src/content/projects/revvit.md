---
title: RevvIT
tagline: Lead intelligence, voice-AI and loan automation for car dealerships.
kind: work
role: Sole main developer · Timble Technologies
period: Jun – Jul 2026
order: 1
stack: [Django, Celery, Redis, PostgreSQL, Docker, Claude API, WhatsApp Business API]
metrics:
  - { value: "Live", label: "at multiple dealerships & workshops" }
  - { value: "400+", label: "AI calls per day" }
  - { value: "1000s", label: "of leads processed" }
roles: [sde, ai, backend, fullstack, fintech]
---

RevvIT is a multi-tenant SaaS that tells a car dealership **which leads are worth calling, and calls them**. I took it from zero to production in about 4 weeks. It is live at multiple dealerships and workshops, has processed thousands of leads, and more are in the onboarding queue.

## What I built
- **Lead sync from the dealer DMS:** login, auto-discovery, CSV sync with de-duplication, a daily Celery Beat fan-out per dealership, and E.164 phone normalisation.
- **Explainable lead scoring:** credit-bureau, vehicle-RC, EPFO/GST and behavioural signals feed a 12-signal purchase-readiness model. A rule-based "remark" column explains every tier.
- **Consent-gated enrichment** through an in-house enrichment API, with HMAC-SHA256-verified webhooks and automatic sub-status.
- **Voice AI:** 7+ call flows (sales, loan, service, insurance, CSI) at 400+ calls/day, an inbound AI receptionist, and per-branch car-price answers.
- **WhatsApp Business API** with Meta-approved templates and a **Claude reply classifier** with human-in-the-loop review.
- **Loan-cascade engine** across multiple banks, plus KYC document fraud detection.
- **Multi-tenant RBAC:** platform admin → dealer → branch manager → sales manager → sales exec, with branch-level data isolation.

## Hardening
I led a security review and remediation of the platform, and it is covered by a 1,000+ test regression suite.
