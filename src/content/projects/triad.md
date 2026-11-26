---
title: TRIAD
tagline: One platform to build, test and secure any software product.
kind: product
role: Founder & sole developer
period: Oct 2026
order: 3
# live: https://your-triad-url.vercel.app   ← uncomment and set once TRIAD is hosted
stack: [Next.js 16, React 19, TypeScript, Tailwind CSS v4, zod, undici]
metrics:
  - { value: "27", label: "architecture layers in the stack recommender" }
  - { value: "8", label: "free data sources, ₹0 API cost" }
  - { value: "~7.4k", label: "lines of TypeScript" }
roles: [sde, fullstack, security, backend]
---

*Actively developed: I'm adding features and improving the scanners.*

TRIAD is a single workspace for the three people every product needs: the **developer** who builds it, the **QA engineer** who tests it, and the **security analyst** who attacks it.

## BUILD
A 5-step wizard (platform → use case → audience → requirements → constraints) feeds a deterministic rules engine that recommends a stack across **27 layers**, each with reasons and alternatives. It also produces an architecture diagram, data model, MVP and v2 features, scaling and cost notes, a roadmap and risks. Output exports as Markdown or as an AI scaffold prompt. It covers web, SaaS, mobile, desktop, games and AR/VR.

## TEST
A URL scan for availability, SEO, accessibility, mixed content, broken links, W3C HTML validation and Lighthouse (via PageSpeed). A test-plan generator writes **Playwright, axe, k6, Maestro and Unity** specs plus a GitHub Actions workflow, and a 12-stage QA playbook ties it together.

## SECURE
A passive attack-surface scan: security headers, CORS, cookies, TLS, Mozilla Observatory, DNS/SPF/DMARC/CAA/DNSSEC, Shodan InternetDB ports and CVEs (flagged against CISA KEV), and crt.sh subdomains. Also an OSV dependency audit across **5 ecosystems** and a STRIDE + OWASP (including LLM Top 10) threat-model generator.

## The part I'm proudest of: an SSRF-safe fetch layer
A tool that fetches user-supplied URLs is an SSRF vulnerability waiting to happen. TRIAD validates DNS answers **inside the socket's own lookup**, which blocks private, metadata and reserved ranges and closes the DNS-rebinding window. Every redirect hop is re-checked, size and time are capped, every endpoint has a per-IP rate limit, the security scan requires server-enforced authorization, and the app ships a strict CSP and HSTS.
