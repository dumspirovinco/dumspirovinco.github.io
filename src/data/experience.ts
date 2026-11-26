// ─────────────────────────────────────────────────────────────────────────────
//  Work experience. Every bullet is tagged with the roles it is relevant to, so
//  the role pages (/roles/sde, /roles/ai, …) can show only what matters for that
//  role. Role ids live in ./roles.ts.
// ─────────────────────────────────────────────────────────────────────────────

import type { RoleId } from './roles';

export interface Bullet {
  text: string; // **bold** is supported
  roles: RoleId[];
}

export interface WorkProject {
  id: string;
  name: string;
  tagline: string;
  period: string;
  stack: string[];
  bullets: Bullet[];
}

export interface Job {
  company: string;
  title: string;
  period: string;
  summary: string;
  projects: WorkProject[];
}

const ALL: RoleId[] = ['sde', 'ai', 'fullstack', 'backend', 'fintech', 'security'];

export const jobs: Job[] = [
  {
    company: 'Timble Technologies',
    title: 'Software Development Engineer (SDE): Backend, API & Platform',
    period: 'Jun 2026 – Present',
    summary:
      'B2B KYC & identity-verification API platform. I own work across the client and admin portal, the APISIX API gateway, billing and wallets, the internal finance portal, data-sync services and security hardening.',
    projects: [
      {
        id: 'timbleglance-v2',
        name: 'KYC Verification Platform (v2)',
        tagline: 'KYC & identity-verification SaaS: client and superadmin portal',
        period: 'Oct – Nov 2026',
        stack: ['Django 5.2', 'DRF', 'React 18', 'TypeScript', 'Celery', 'Redis', 'PostgreSQL', 'APISIX', 'AWS'],
        bullets: [
          { text: 'Replaced **over a hundred hard-coded vendor integrations** with a no-code API integration builder: superadmins onboard a vendor API from a cURL command, QA spec or vendor PDF, so a new vendor goes live in **about 1 day without a code release**. Built on versioned JSON service definitions with live testing, rollback and automatic secured APISIX route creation.', roles: ['sde', 'backend', 'fullstack', 'ai'] },
          { text: 'Enabled billing in **5 countries (IN, AE, GB, SG, US)** with zero cross-currency mixing, by storing a currency on every money record and implementing GST (CGST/SGST/IGST, LUT export), sequential tax invoices and credit notes, and monthly FX consolidation.', roles: ['fintech', 'backend', 'sde', 'fullstack'] },
          { text: 'Launched composite APIs that chain **2–10 vendor calls behind one client request**, billed once with partial-answer billing, via per-step request templating in an APISIX Lua plugin secured with HMAC-signed chain tokens.', roles: ['backend', 'sde', 'fintech'] },
          { text: 'Made billing loss-proof (**no settlement lost** when Redis or the backend is down, unresolved calls escalated within **30 minutes**) with a signed settle outbox on the gateway and a reconciliation worker.', roles: ['backend', 'fintech', 'sde'] },
          { text: 'Streamed branded Excel reports of **100,000 rows in about 20 seconds** using a few MB of memory, with native, colour-blind-safe charts.', roles: ['backend', 'sde', 'fullstack'] },
          { text: 'Brought the codebase to **0 medium / 0 high bandit findings** and achieved **DPDP Act 2023** compliance: consent with hashed identifiers, data-principal access/correction/erasure with a **30-day** deadline, and a **72-hour** breach-notification clock.', roles: ['security', 'backend', 'fintech'] },
          { text: 'Shipped browser-side **encrypted login** (RSA-OAEP-SHA256 + AES-256-GCM, signed single-use nonce, replay protection) and **OTP sign-in** over email or SMS via pluggable SMS and email providers, with hashed, rate-limited OTPs.', roles: ['security', 'fullstack', 'backend'] },
          { text: 'Added an **approved-vendor-host allow-list** with dual-superadmin approval that always refuses private, local and cloud-metadata hosts, an SSRF defence built in by design.', roles: ['security', 'backend'] },
          { text: 'Automated monthly reconciliation of internal product bills, matching every bill line to usage by request ID, with HMAC-signed push/pull and a Finance approve → invoice → payment workflow.', roles: ['fintech', 'backend'] },
          { text: 'Cut client onboarding by **1–2 days per client** with a documents-first wizard that OCRs agreement, PAN and GST documents on our own servers (pypdfium2 + Tesseract), validates GSTIN check digits and creates the client in one idempotent transaction.', roles: ['ai', 'fullstack', 'fintech', 'sde'] },
          { text: 'Built in-house identity services: PAN, driving-licence and voter-ID **OCR** plus **face match via AWS Rekognition**, never charging for unreadable input.', roles: ['ai', 'backend'] },
          { text: 'Built fine-grained **RBAC** (superadmin → client admin → user) by category or single service with every change audited, plus department dashboards (Finance, Support, Sales, Ops) showing p50/p95 latency, SLAs and receivables ageing.', roles: ['fullstack', 'security', 'sde', 'fintech'] },
          { text: 'Kept releases stable with **~1,700 backend, 89 frontend and 216 gateway-plugin tests** passing, adding regression and migration-safety tests with every feature.', roles: ALL },
        ],
      },
      {
        id: 'apisix-plugins',
        name: 'API Gateway Plugins',
        tagline: 'Apache APISIX 3.9 plugins in Lua',
        period: 'Oct – Nov 2026',
        stack: ['Lua', 'Apache APISIX', 'etcd', 'Redis', 'AWS Secrets Manager'],
        bullets: [
          { text: 'Ensured vendor credentials are **never stored on routes or sent by clients** by writing gateway plugins for credential injection and per-client request/response encryption that fails closed, replacing several duplicated plugins with one.', roles: ['security', 'backend', 'sde'] },
          { text: 'Gateway plugins carry **high-volume daily API traffic** across **dozens of live vendor integrations**, with credentials, encryption, media and billing all handled at the edge.', roles: ['backend', 'sde', 'fintech'] },
          { text: 'Hardened gateway administration by moving admin keys into **AWS Secrets Manager** and restricting admin access to trusted hosts.', roles: ['security', 'backend'] },
          { text: 'Built a **media plugin** that copies vendor file links into our storage and serves them through signed, expiring URLs.', roles: ['backend', 'security'] },
          { text: 'Extended the **gateway billing plugin**: submit-then-poll follow-ups billed once, a signed Redis settle outbox, vendor detection from upstream host, and gateway response codes passed to the dashboard.', roles: ['backend', 'fintech'] },
          { text: 'Restored a failing CI pipeline to **216 passing plugin tests** on the stock APISIX image without ever pointing tests at production Redis.', roles: ['backend', 'sde'] },
        ],
      },
      {
        id: 'revvit',
        name: 'RevvIT',
        tagline: 'Automotive dealership lead-intelligence SaaS, built 0 → 1',
        period: 'Jun – Jul 2026',
        stack: ['Django', 'Celery', 'Redis', 'PostgreSQL', 'Docker', 'Claude API', 'WhatsApp Business API'],
        bullets: [
          { text: 'Built and shipped a multi-tenant dealership CRM from scratch in **about 4 weeks**, now **live with multiple dealerships and workshops** (more in the onboarding queue) and processing **thousands of leads**, as sole main developer.', roles: ['sde', 'fullstack', 'backend', 'ai'] },
          { text: 'Architected tenant isolation (Dealership → Branch → Staff → Lead) at the query layer with a **5-level role hierarchy** and **14+ roles** of cascading RBAC.', roles: ['sde', 'backend', 'security', 'fullstack'] },
          { text: 'Built an **explainable real-time lead-scoring engine** on credit-bureau, vehicle-RC, EPFO/GST and behavioural signals, plus a **12-signal purchase-readiness** model and a cost-optimised vendor-API cascade.', roles: ['ai', 'fintech', 'backend'] },
          { text: 'Operated an **AI voice-calling system** with **7+ flows** (sales, loan, service, insurance, CSI) at **400+ calls/day**, with distributed locking, stale-call recovery and full transcript observability.', roles: ['ai', 'backend', 'sde'] },
          { text: 'Integrated the **WhatsApp Business API** with Meta-approved templates and built a **Claude LLM reply classifier** with human-in-the-loop review.', roles: ['ai', 'fullstack'] },
          { text: 'Built a **multi-bank loan-cascade engine**, the platform\'s first API-based bank submission, and a **KYC document fraud-detection** pipeline.', roles: ['fintech', 'ai', 'backend'] },
          { text: 'Automated **daily** lead ingestion for every dealership from the dealer DMS with de-duplication and E.164 phone normalisation, via a per-dealership Celery Beat fan-out.', roles: ['backend', 'sde'] },
          { text: 'Led a **security review and remediation** of the platform, and maintain a **1,000+ test** regression suite.', roles: ['security', 'sde', 'backend'] },
        ],
      },
      {
        id: 'accounts-portal',
        name: 'Finance & Billing Portal',
        tagline: 'Internal finance, billing and client provisioning',
        period: 'Jul – Sep 2026',
        stack: ['Django', 'PostgreSQL', 'APISIX', 'openpyxl'],
        bullets: [
          { text: 'Built **GST invoicing** (CGST/SGST/IGST), AMC/extra charges and **per-response-code API pricing**, billed from **lakhs of API transactions**, with invoicing running into **crores of rupees**.', roles: ['fintech', 'backend', 'sde'] },
          { text: 'Enabled self-serve API key issuance across **3 environments** (Pre-UAT, UAT, Production) with exactly one key pair per client per environment and APISIX consumer auto-provisioning.', roles: ['backend', 'sde', 'fullstack'] },
          { text: 'Automated the client-vs-vendor usage report on **2 runs per month** with catch-up and multi-worker-safe sending via PostgreSQL advisory locks.', roles: ['backend', 'fintech'] },
        ],
      },
      {
        id: 'timbleglance-v1',
        name: 'KYC Verification Platform (v1)',
        tagline: 'Legacy KYC verification platform',
        period: 'Jun – Oct 2026',
        stack: ['Django', 'PostgreSQL', 'AWS'],
        bullets: [
          { text: 'Remediated **security-assessment (VAPT) findings** on KYC verification APIs with input sanitisation, safe URL handling and a new rate-limiting module.', roles: ['security', 'backend'] },
          { text: 'Shipped a **credit-bureau integration** end to end (~3,200 lines): API client, background worker, results UI and PDF report.', roles: ['fintech', 'fullstack', 'sde'] },
          { text: 'Diagnosed and fixed a tricky cross-schema database bug, and restored a partner integration through git-history root-cause analysis.', roles: ['backend', 'security', 'sde'] },
        ],
      },
    ],
  },
];
