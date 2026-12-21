export interface CareerRole {
  id: string;
  title: string;
  group: 'AI & Data' | 'Software & Cloud' | 'Cybersecurity' | 'Client & Bridge';
  beginnerFriendly: 'High' | 'Medium' | 'Stepping-Stone Friendly';
  tags: string[];
  summary: string;
  dayToDay: string[];
  coreSkills: string[];
  recommendedTracks: string[];
  certs: string[];
  firstPortfolioProject: string;
  steppingStone: string;
  indiaGlobalContext: string;
}

export const CAREER_FILTERS = [
  { id: 'all', label: 'All Careers' },
  { id: 'AI & Data', label: 'AI, ML & Data' },
  { id: 'Software & Cloud', label: 'Software & Cloud' },
  { id: 'Cybersecurity', label: 'Cybersecurity' },
  { id: 'Client & Bridge', label: 'FDE & Career-Switch Bridges' },
] as const;

export const CAREER_ROLES: CareerRole[] = [
  {
    id: 'fde',
    title: 'Forward Deployed Engineer (FDE)',
    group: 'Client & Bridge',
    beginnerFriendly: 'Stepping-Stone Friendly',
    tags: ['Palantir Model', 'OpenAI / Anthropic Style', 'High Demand', 'Non-CS Friendly w/ Domain'],
    summary: 'A hybrid software engineer, applied AI builder, and technical consultant who embeds directly inside a customer’s environment to turn messy real-world problems into secure, live production systems.',
    dayToDay: [
      'Sit with non-technical leaders and operators to uncover the REAL workflow bottleneck.',
      'Clean dirty legacy spreadsheets, PDFs, and undocumented SQL databases into structured models.',
      'Build end-to-end APIs, RAG workflows, MCP tool connectors, and thin clean UIs.',
      'Write automated evaluations (evals), security guardrails, runbooks, and executive ROI summaries.',
    ],
    coreSkills: ['Python & FastAPI', 'SQL & JOINs', 'REST APIs & Auth', 'TypeScript / React basics', 'RAG, MCP & Evals', 'Docker & Cloud', 'OWASP LLM Security', 'Clear Communication'],
    recommendedTracks: ['Track 0.3', 'Track 1.1 (Python)', 'Track 1.3 (SQL)', 'Track 3', 'Track 4', 'Track 5', 'Track 7', 'Track 8'],
    certs: ['Harvard CS50P', 'Harvard CS50SQL', 'AWS Certified AI Practitioner', 'Google Associate Cloud Engineer'],
    firstPortfolioProject: 'Messy CSV/PDF Ops Assistant with Citations, Golden Eval Suite, RBAC & 1-Page ROI Doc',
    steppingStone: 'Solutions Engineer, Implementation Engineer, Technical Account Manager, or Applied AI Engineer',
    indiaGlobalContext: 'Rapidly growing across AI labs, enterprise SaaS, and global capability centers. Companies hire both senior FDEs and rising applied-AI generalists who can prove end-to-end shipping.',
  },
  {
    id: 'solutions-engineer',
    title: 'Solutions Engineer / Implementation Engineer',
    group: 'Client & Bridge',
    beginnerFriendly: 'High',
    tags: ['Best Entry Bridge', 'Client-Facing', 'Less LeetCode'],
    summary: 'Designs demos, integrates APIs, migrates customer data, and helps enterprises adopt a software or AI product smoothly — arguably the #1 realistic stepping stone into FDE.',
    dayToDay: [
      'Build working technical proofs-of-concept (POCs) tailored to customer use cases.',
      'Debug webhooks, API auth, CSV imports, and browser CORS issues with client teams.',
      'Translate product capabilities honestly without overselling.',
    ],
    coreSkills: ['APIs & JSON', 'Python or JS basics', 'SQL querying', 'Postman / curl', 'Problem Scoping', 'Clear Demos'],
    recommendedTracks: ['Track 0.3', 'Track 1.1', 'Track 1.3', 'Track 3', 'Track 4', 'Track 8'],
    certs: ['CS50P', 'AWS AI Practitioner', 'Azure AI-900'],
    firstPortfolioProject: 'Working API integration demo with setup docs + 5-min Loom walkthrough',
    steppingStone: 'Direct on-ramp to FDE or Solutions Architect within 12–24 months',
    indiaGlobalContext: 'Widely hired by B2B SaaS, fintech, developer-tool, and AI startups in India and remote-first teams.',
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst / Analytics Engineer',
    group: 'AI & Data',
    beginnerFriendly: 'High',
    tags: ['Fastest First Tech Role', 'SQL-First', 'Science Degree Advantage'],
    summary: 'Turns raw business or scientific tables into trustworthy metrics, dashboards, and decisions using SQL, Python/Pandas, and visualization tools.',
    dayToDay: [
      'Write multi-table SQL JOINs, CTEs, and Window Functions to answer real questions.',
      'Clean missing values, duplicate IDs, and inconsistent date formats.',
      'Present crisp insights and statistical tradeoffs to leadership.',
    ],
    coreSkills: ['SQL (Mastery)', 'Python Pandas', 'Probability & Stats', 'Data Cleaning', 'Data Storytelling', 'dbt / BI tools'],
    recommendedTracks: ['Track 1.3 (SQL)', 'Track 1.1 (Python)', 'Track 2.3 (Stats)', 'Track 6.1'],
    certs: ['Harvard CS50SQL', 'Google Data Analytics / Cloud Essentials'],
    firstPortfolioProject: 'Dirty CSV → Normalized SQL Analytics Repo with 5 executive queries & anomaly log',
    steppingStone: 'Natural bridge from MSc/BSc research backgrounds into Data Engineering or Applied AI',
    indiaGlobalContext: 'Strong entry-level and mid-level volume across e-commerce, healthcare, AgriTech, fintech, and consulting.',
  },
  {
    id: 'fullstack-dev',
    title: 'Full-Stack Software Engineer',
    group: 'Software & Cloud',
    beginnerFriendly: 'High',
    tags: ['Broadest Job Pool', 'Build Products'],
    summary: 'Builds complete web applications from responsive user interfaces (React/Next.js/Astro) through APIs, authentication, databases, and cloud deployment.',
    dayToDay: [
      'Build accessible UI flows, forms, state management, and fast search.',
      'Design REST endpoints, database schemas, and secure login sessions.',
      'Review PRs, write automated tests, fix bugs, and ship continuously.',
    ],
    coreSkills: ['HTML/CSS/Tailwind', 'JavaScript & TypeScript', 'React / Next.js', 'Python FastAPI or Node', 'PostgreSQL', 'Git & CI/CD'],
    recommendedTracks: ['Track 0.3', 'Track 1.1', 'Track 1.2', 'Track 1.3', 'Track 3', 'Track 7.2'],
    certs: ['freeCodeCamp Responsive Web & JS', 'Harvard CS50W', 'Meta Front-End / Back-End'],
    firstPortfolioProject: 'Notes App with Secure Auth or Mini-Facebook Capstone deployed live',
    steppingStone: 'Can pivot easily into Backend, Platform, Product Engineering, or FDE',
    indiaGlobalContext: 'Largest steady software hiring market worldwide — portfolio quality & clean TypeScript/Python code beat memorization.',
  },
  {
    id: 'backend-platform',
    title: 'Backend / API Engineer',
    group: 'Software & Cloud',
    beginnerFriendly: 'Medium',
    tags: ['Systems & Databases', 'Scale & Reliability'],
    summary: 'Owns the invisible engine behind apps: database design, caching, queues, concurrency, security, and fast reliable APIs under load.',
    dayToDay: [
      'Optimize slow SQL queries with indexes and EXPLAIN plans.',
      'Design resilient webhooks, Redis caches, and background workers.',
      'Monitor latency, error budgets, and production incidents calmly.',
    ],
    coreSkills: ['Python / Go / Java / Node', 'PostgreSQL & Redis', 'System Design', 'Docker & Linux', 'API Security', 'Testing'],
    recommendedTracks: ['Track 1.1', 'Track 1.3', 'Track 1.4', 'Track 3.2', 'Track 3.3'],
    certs: ['CS50x', 'CS50SQL', 'Google Associate Cloud Engineer'],
    firstPortfolioProject: 'URL Shortener + Rate Limiter + Redis Cache + Load Test Notes',
    steppingStone: 'Strong foundation for System Architect, SRE, or FDE roles',
    indiaGlobalContext: 'Core role at every SaaS, payments, AI infrastructure, and enterprise product company.',
  },
  {
    id: 'applied-ai',
    title: 'Applied AI / LLM Engineer',
    group: 'AI & Data',
    beginnerFriendly: 'Medium',
    tags: ['Hottest 2026 Role', 'No PhD Required'],
    summary: 'Ships real products powered by existing frontier or open-weight LLMs using RAG, MCP tool calling, structured outputs, evals, and local inference — without needing to train GPT from scratch.',
    dayToDay: [
      'Design prompt specs, hybrid search RAG pipelines, and typed MCP servers.',
      'Run automated eval suites measuring accuracy, grounding, cost, and latency.',
      'Defend against prompt injection, hallucinations, and runaway token bills.',
    ],
    coreSkills: ['Python', 'Prompt & Context Eng', 'RAG & Vector Search', 'MCP & Agents', 'Evals', 'Local LLMs (Ollama/vLLM)', 'OWASP LLM Top 10'],
    recommendedTracks: ['Track 1.1', 'Track 4', 'Track 5', 'Track 7.3', 'Track 8'],
    certs: ['AWS Certified AI Practitioner', 'Azure AI-900', 'CS50AI'],
    firstPortfolioProject: 'Private Offline PDF RAG Workspace with Citations & 20-Case Eval Report',
    steppingStone: 'Shares ~80% of the technical stack with modern OpenAI/Anthropic-style FDE roles',
    indiaGlobalContext: 'Fastest-expanding software specialty; practical shipped evals matter far more than trendy buzzwords.',
  },
  {
    id: 'ml-mlops',
    title: 'Machine Learning & MLOps Engineer',
    group: 'AI & Data',
    beginnerFriendly: 'Medium',
    tags: ['Math + Models', 'Production Training'],
    summary: 'Trains, evaluates, fine-tunes, and deploys classical statistical models, computer vision nets, and LoRA-adapted LLMs reliably at scale.',
    dayToDay: [
      'Engineer clean leak-free features and compare simple baselines against deep nets.',
      'Run reproducible PyTorch training or QLoRA fine-tuning jobs.',
      'Package models in Docker, track experiments (MLflow), and monitor drift.',
    ],
    coreSkills: ['Linear Algebra & Probability', 'NumPy / Pandas / Scikit-learn', 'PyTorch', 'Transformers & Fine-Tuning', 'Docker & MLflow'],
    recommendedTracks: ['Track 1.1', 'Track 2', 'Track 6', 'Track 3.3'],
    certs: ['Harvard CS50AI', 'AWS Certified AI Practitioner / ML Specialty'],
    firstPortfolioProject: 'Plant Leaf Disease Vision Classifier (or Tabular Baseline) with honest F1 metrics & live API',
    steppingStone: 'Usually easiest after shipping Data Analyst or Python/Backend work first',
    indiaGlobalContext: 'More selective than Applied AI; shines strongly when combined with domain science (AgriTech, BioTech, Healthcare).',
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity Analyst / AppSec Engineer',
    group: 'Cybersecurity',
    beginnerFriendly: 'Stepping-Stone Friendly',
    tags: ['Computer Doctor', 'High Trust', 'AI Security Boom'],
    summary: 'Protects systems, cloud accounts, web apps, and AI agents by spotting misconfigurations, testing defenses legally, hardening access, and investigating incidents.',
    dayToDay: [
      'Hunt SQLi, XSS, IDOR, leaked `.env` secrets, and broken RBAC rules.',
      'Analyze network logs, Linux permissions, and suspicious login spikes.',
      'Audit AI agents for prompt injection, excessive agency, and supply-chain risks.',
    ],
    coreSkills: ['Linux & Bash', 'Networking (DNS/TCP/TLS)', 'OWASP Web & LLM Top 10', 'Python scripting', 'IAM / RBAC', 'Incident Response'],
    recommendedTracks: ['Track 0.3', 'Track 1.4', 'Track 3', 'Track 7'],
    certs: ['Harvard CS50 Cybersecurity', 'CompTIA Security+'],
    firstPortfolioProject: 'Security audit walkthrough of your own Notes App + hardened OWASP checklist',
    steppingStone: 'Start via SOC Analyst, IT/Cloud Support, QA Security, or AppSec Junior roles',
    indiaGlobalContext: 'Perennial talent shortage — and AI Security / LLM red-teaming is one of the freshest niches in 2026.',
  },
  {
    id: 'cloud-devops',
    title: 'Cloud / DevOps / SRE Engineer',
    group: 'Software & Cloud',
    beginnerFriendly: 'Medium',
    tags: ['Linux & Automation', 'Infrastructure'],
    summary: 'Keeps websites, databases, and GPU servers fast, secure, backed up, and automatically deployed via containers, CI/CD, and cloud infrastructure.',
    dayToDay: [
      'Build GitHub Actions pipelines so tests and deploys run automatically.',
      'Containerize apps with Docker and debug container networking/ports.',
      'Configure IAM least-privilege policies, backups, alerts, and cost guards.',
    ],
    coreSkills: ['Linux & Bash', 'Git & GitHub Actions', 'Docker', 'AWS / GCP / Azure', 'Networking', 'Monitoring & Logs'],
    recommendedTracks: ['Track 0.3', 'Track 1.4', 'Track 3.3', 'Track 7.1'],
    certs: ['Google Associate Cloud Engineer', 'AWS Cloud Practitioner'],
    firstPortfolioProject: 'Zero-downtime Dockerized app with CI/CD checks, backups & uptime alert',
    steppingStone: 'Great fit for systems-minded "Computer Doctors" who love terminals & reliability',
    indiaGlobalContext: 'Stable, well-compensated global market across startups and enterprises alike.',
  },
  {
    id: 'domain-ai',
    title: 'Domain AI Specialist (BioTech / AgriTech / Health / Finance)',
    group: 'Client & Bridge',
    beginnerFriendly: 'High',
    tags: ['MSc / Non-CS Superpower', 'Differentiated'],
    summary: 'Pairs deep non-CS domain mastery (like Botany, Biology, Medicine, Law, or Finance) with Python, SQL, and Applied AI — solving problems generic coders misunderstand.',
    dayToDay: [
      'Define scientifically valid datasets, labels, and realistic evaluation criteria.',
      'Build RAG knowledge assistants, image diagnostics, or structured lab data pipelines.',
      'Translate between domain researchers/doctors and software engineering teams.',
    ],
    coreSkills: ['Your Domain Degree', 'Python & Pandas', 'SQL', 'Classical ML / Vision', 'RAG & Evals', 'Data Ethics'],
    recommendedTracks: ['Track 1.1', 'Track 1.3', 'Track 2.3', 'Track 4', 'Track 6.1'],
    certs: ['CS50P', 'CS50AI', 'AWS AI Practitioner'],
    firstPortfolioProject: 'Botanical / AgriTech Disease Identifier + Cited Agronomy RAG Assistant',
    steppingStone: 'Uniquely high signal for career switchers from MSc/BSc/MBA backgrounds',
    indiaGlobalContext: 'AgriTech, pharma, diagnostics, and climate-tech AI startups aggressively need bilingual domain+code talent.',
  },
];

export const TRANSITION_PLAYBOOK = [
  {
    phase: '01 · Honest Grounding',
    title: 'Stop comparing Day 1 to someone else’s Year 5',
    body: 'Whether you are a 20-year-old student picking your first direction or switching careers in your late 20s, 30s, or 40s, strong reading habits, reliability, and domain curiosity open real doors. Focus on shipping small real software every week — not rushing to finish in 10 days.',
  },
  {
    phase: '02 · Escape Tutorial Hell',
    title: 'Use the 30 / 70 Rule (Read 30%, Build 70%)',
    body: 'Watching 40 hours of playlists without typing builds false confidence. After every lesson here, close the solution box, write the code yourself, trigger one bug on purpose, fix it, and save the lesson to your Bug Log.',
  },
  {
    phase: '03 · Smart Stepping Stones',
    title: 'Apply to adjacent doors, not just one dream title',
    body: 'Dreaming of FDE at OpenAI or Palantir? Keep it as your North Star — while also interviewing for Data Analyst, Solutions Engineer, Implementation Engineer, Junior Full-Stack, Applied AI, or Domain-AI roles that build paid real-world experience immediately.',
  },
  {
    phase: '04 · Proof Beats Claims',
    title: 'Ship 3 Real, Documented Projects (Not 20 Tiny Clones)',
    body: 'One dirty-data SQL+Python project, one live full-stack/auth app, and one evaluated RAG/Local-AI app tailored to a real domain — each with a clean README, architecture diagram, tests, and a 3-minute demo video — outperforms 10 generic to-do lists.',
  },
];

export const APPROACH_2026 = [
  {
    topic: 'Computer Science (CS)',
    changed: 'Syntax memorization is less critical because editors autocomplete boilerplate.',
    stillMatters: 'Mental models (memory, Big-O, SQL JOINs, HTTP, auth, debugging, reading stack traces) matter MORE than ever — because you must verify whether AI-generated code is actually safe and correct.',
    action: 'Follow Track 0.3 → Python Mastery (12 lessons) → SQL → JS/TS → Core CS foundations.',
  },
  {
    topic: 'Artificial Intelligence (Applied AI)',
    changed: 'Calling an LLM API takes 5 lines of code — basic chatbot demos no longer impress anyone.',
    stillMatters: 'Grounding answers (RAG), typed tool access (MCP), automated evaluations (evals), latency/cost budgets, and OWASP security guardrails separate real engineers from hobbyists.',
    action: 'Master Track 4 (Prompting/RAG/MCP) + Track 5 (Local AI) + Track 7.3 (OWASP LLM Top 10).',
  },
  {
    topic: 'Machine Learning (ML & DL)',
    changed: 'Do NOT jump straight into training huge Transformers from scratch on Day 1.',
    stillMatters: 'Clean train/val/test splits, preventing data leakage, simple baselines (Random Forest/XGBoost), honest metrics (Precision/Recall/F1), and knowing WHEN not to use an LLM.',
    action: 'Learn visual math intuition (Track 2) right alongside practical Scikit-learn & PyTorch (Track 6).',
  },
  {
    topic: 'Vibe / AI-Assisted Coding',
    changed: 'AI coding tools (Antigravity, Claude Code, Cursor, Copilot) multiply output dramatically.',
    stillMatters: 'Follow the strict rule: **Prompt → Review Diff → Run Tests → Own Every Line.** If you cannot explain what a line does, click it in Code X-Ray until you can!',
    action: 'Use AI as a Socratic tutor explaining errors — never as a blind copy-paste crutch.',
  },
];
