// ─────────────────────────────────────────────────────────────────────────────
//  Role lenses. Each role gets its own page at /roles/<id> with a tailored
//  summary, skills, the experience bullets tagged with that role (see
//  experience.ts), featured projects, and a resume PDF download.
//
//  To attach a resume PDF: drop it into public/resumes/ with the file name given
//  in `resume` below. If the file is missing, the download button is hidden.
// ─────────────────────────────────────────────────────────────────────────────

export type RoleId = 'sde' | 'ai' | 'fullstack' | 'backend' | 'fintech' | 'security';

export interface Role {
  id: RoleId;
  label: string; // short chip label
  title: string; // full job title
  pitch: string; // one-liner
  summary: string;
  skills: { group: string; items: string[] }[];
  projects: string[]; // slugs from src/content/projects
  resume: string; // file name inside public/resumes/
}

export const roles: Role[] = [
  {
    id: 'sde',
    label: 'SDE',
    title: 'Software Development Engineer',
    pitch: 'Ships reliable systems end to end, from data model to deploy.',
    summary:
      'Software engineer who has taken products from zero to live customers and hardened large platforms in production. I replaced over a hundred hard-coded vendor integrations with a no-code builder, built multi-country billing, and keep ~2,000 automated tests green across three codebases.',
    skills: [
      { group: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Lua', 'C++', 'C'] },
      { group: 'Backend', items: ['Django', 'Django REST Framework', 'Celery', 'REST APIs', 'Webhooks', 'OpenAPI'] },
      { group: 'Frontend', items: ['React 18', 'Next.js', 'Vite', 'TanStack Query', 'Tailwind CSS'] },
      { group: 'Data & Infra', items: ['PostgreSQL', 'Redis', 'Docker', 'AWS', 'CI/CD', 'Linux'] },
      { group: 'Fundamentals', items: ['Data Structures & Algorithms', 'Testing (pytest, Vitest, Playwright)', 'Git'] },
    ],
    projects: ['triad', 'neeche', 'revvit'],
    resume: 'Aman_Kashyap_Resume_SDE.pdf',
  },
  {
    id: 'ai',
    label: 'AI Engineer',
    title: 'AI / ML Engineer',
    pitch: 'Puts LLMs, OCR and ML into production where they earn money.',
    summary:
      'Engineer shipping applied AI in production: a voice-AI calling system at 400+ calls/day, a Claude LLM reply classifier with human review, an explainable lead-scoring engine, and on-server OCR and face match for KYC. Academic grounding in RAG agents, PINNs and TimeGANs from IIT Kanpur.',
    skills: [
      { group: 'LLMs & Agents', items: ['Claude API', 'OpenAI API', 'LangChain', 'LangGraph', 'RAG', 'ReAct agents', 'Guardrails', 'LLM Evaluation'] },
      { group: 'ML', items: ['PyTorch', 'TensorFlow / Keras', 'Hugging Face', 'scikit-learn', 'NLP', 'Embeddings', 'FAISS'] },
      { group: 'Vision & Docs', items: ['Tesseract OCR', 'pypdfium2', 'AWS Rekognition', 'Computer Vision'] },
      { group: 'Serving', items: ['FastAPI', 'Django', 'Celery', 'Streamlit', 'MLOps', 'Docker'] },
    ],
    projects: ['iitk-companion-agent', 'pinn-cfd', 'timegan-regimes', 'revvit'],
    resume: 'Aman_Kashyap_Resume_AI_Engineer.pdf',
  },
  {
    id: 'fullstack',
    label: 'Full-Stack',
    title: 'Full-Stack Engineer',
    pitch: 'Owns the whole slice: database, API, UI and the tests around them.',
    summary:
      'Full-stack engineer working across Django REST and React/TypeScript on a KYC SaaS platform, and builder of two Next.js 16 products on my own: TRIAD (build/test/secure platform) and Neeche (an office pooled-runs PWA on Supabase running at ₹0 hosting cost).',
    skills: [
      { group: 'Frontend', items: ['React 19', 'Next.js 16', 'TypeScript', 'Tailwind CSS v4', 'TanStack Query', 'HTML', 'PWA'] },
      { group: 'Backend', items: ['Django', 'DRF', 'Supabase', 'PostgreSQL', 'Redis', 'GraphQL', 'WebSockets'] },
      { group: 'Auth & Security', items: ['OAuth', 'JWT', 'OTP / magic link', 'Row-Level Security', 'CSP'] },
      { group: 'Quality', items: ['Vitest', 'Playwright', 'pgTAP', 'CI (GitHub Actions)'] },
    ],
    projects: ['neeche', 'triad', 'revvit'],
    resume: 'Aman_Kashyap_Resume_Full_Stack.pdf',
  },
  {
    id: 'backend',
    label: 'Backend / Platform',
    title: 'Backend & Platform Engineer',
    pitch: 'Gateways, queues and ledgers that don’t lose a single event.',
    summary:
      'Backend and platform engineer who owns the API monetisation stack end to end: custom Apache APISIX plugins in Lua, a loss-proof billing settle outbox, Celery pipelines, environment-scoped key provisioning and a gateway sync with nightly drift detection.',
    skills: [
      { group: 'Backend', items: ['Python', 'Django', 'DRF', 'Celery / Beat', 'Lua', 'REST APIs'] },
      { group: 'Gateway & Messaging', items: ['Apache APISIX', 'etcd', 'Redis', 'Kafka', 'Message queues', 'Nginx'] },
      { group: 'Data', items: ['PostgreSQL', 'Advisory locks', 'AWS Aurora', 'Outbox pattern'] },
      { group: 'Cloud & Ops', items: ['AWS (Secrets Manager, SNS, CodeDeploy)', 'Docker', 'Terraform', 'systemd', 'Monitoring'] },
    ],
    projects: ['triad', 'revvit', 'neeche'],
    resume: 'Aman_Kashyap_Resume_Backend_Platform.pdf',
  },
  {
    id: 'fintech',
    label: 'Fintech',
    title: 'Fintech / Billing Engineer',
    pitch: 'Money systems: multi-currency, GST-correct, reconciled to the paisa.',
    summary:
      'Engineer behind multi-country billing (IN, AE, GB, SG, US), GST tax invoicing and credit notes, Razorpay recharge, per-response-code pricing over lakhs of transactions, product-bill reconciliation, and credit-bureau and KYC integrations.',
    skills: [
      { group: 'Billing', items: ['Multi-currency ledgers', 'GST (CGST/SGST/IGST, LUT)', 'Invoicing & credit notes', 'FX consolidation', 'Price tiers'] },
      { group: 'Payments & KYC', items: ['Razorpay', 'UPI deep links', 'Credit bureau', 'PAN / Aadhaar OKYC / UAN', 'Bank account verification'] },
      { group: 'Risk & Compliance', items: ['DPDP Act 2023', 'AML', 'Risk management', 'Fraud detection', 'Reconciliation'] },
      { group: 'Stack', items: ['Python', 'Django', 'PostgreSQL', 'Redis', 'Celery'] },
    ],
    projects: ['neeche', 'revvit'],
    resume: 'Aman_Kashyap_Resume_Fintech.pdf',
  },
  {
    id: 'security',
    label: 'Security',
    title: 'Application Security Engineer',
    pitch: 'Secure by construction: SSRF-proof fetches, RLS, encrypted logins.',
    summary:
      'Security-minded engineer: VAPT remediation across KYC APIs, a bandit-clean codebase (0 medium / 0 high), DPDP Act 2023 compliance, encrypted logins, SSRF and DNS-rebinding defences, gateway secret management, and Row-Level Security verified by pgTAP tests.',
    skills: [
      { group: 'AppSec', items: ['VAPT remediation', 'OWASP Top 10', 'SSRF / DNS-rebinding defence', 'IDOR / XSS fixes', 'Rate limiting'] },
      { group: 'Crypto & Secrets', items: ['RSA-OAEP', 'AES-256-GCM', 'HMAC signing', 'MultiFernet key rotation', 'AWS Secrets Manager'] },
      { group: 'Tooling', items: ['bandit', 'ruff', 'CodeQL', 'gitleaks', 'OSV', 'STRIDE threat modelling'] },
      { group: 'Compliance', items: ['DPDP Act 2023', 'RBAC & audit trails', 'Data retention'] },
    ],
    projects: ['triad', 'neeche'],
    resume: 'Aman_Kashyap_Resume_Security.pdf',
  },
];

export const roleById = (id: string) => roles.find((r) => r.id === id);
