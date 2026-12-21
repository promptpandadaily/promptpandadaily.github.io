export interface ProjectSpec {
  slug: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Capstone';
  trackRef: string;
  certTag: string;
  estimatedHours: string;
  summary: string;
  problemStatement: string;
  stack: string[];
  deliverables: string[];
  fdeEdge: string;
  checker?: {
    prompt: string;
    starterCode: string;
    hint: string;
    tests: { label: string; expr: string; expected: string }[];
  };
}

export const PROJECTS: ProjectSpec[] = [
  {
    slug: 'url-shortener',
    title: 'URL Shortener API',
    difficulty: 'Beginner',
    trackRef: 'Track 1 & 3',
    certTag: 'CS50P · CS50W',
    estimatedHours: '4–6 hrs (self-paced)',
    summary: 'Turn long messy URLs into tiny shareable codes with click counts, validation, and SQLite persistence.',
    problemStatement: 'Design a clean REST service that validates incoming URLs, prevents duplicate collisions, stores mappings in SQLite/PostgreSQL, and redirects safely without open-redirect vulnerabilities.',
    stack: ['Python / FastAPI', 'SQLite', 'HTML/CSS', 'pytest'],
    deliverables: [
      'POST /shorten endpoint with URL validation',
      'GET /{code} 302 redirect + click counter',
      'Graceful 404 for unknown codes + unit tests',
    ],
    fdeEdge: 'Add rate limiting and write a 1-page API contract doc a client engineer could integrate in 5 minutes.',
    checker: {
      prompt: 'Write `normalizeUrl(raw)` that trims whitespace, ensures the URL starts with `https://` or `http://` (otherwise prepends `https://`), and lowercases the hostname only — returning empty string for invalid/empty input.',
      starterCode: `function normalizeUrl(raw) {
  if (!raw || typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const withScheme = /^https?:\\/\\//i.test(trimmed) ? trimmed : 'https://' + trimmed;
  try {
    const u = new URL(withScheme);
    return u.origin.toLowerCase() + u.pathname + u.search;
  } catch {
    return '';
  }
}`,
      hint: 'Check empty strings, whitespace-only strings, missing schemes like "promptpanda.dev/Tracks", and preserve path case!',
      tests: [
        { label: 'Adds https:// to bare domain', expr: 'normalizeUrl("example.com/Docs")', expected: '"https://example.com/Docs"' },
        { label: 'Trims whitespace & lowercases host', expr: 'normalizeUrl("  HTTP://Example.COM/Path ")', expected: '"http://example.com/Path"' },
        { label: 'Rejects empty input safely', expr: 'normalizeUrl("   ")', expected: '""' },
      ],
    },
  },
  {
    slug: 'sql-analytics-engine',
    title: 'Dirty CSV → Clean SQL Analytics',
    difficulty: 'Beginner',
    trackRef: 'Track 1.3 & 8',
    certTag: 'CS50SQL · AWS AI',
    estimatedHours: '5–8 hrs (self-paced)',
    summary: 'Ingest messy real-world CSV data, normalize into relational tables, and write JOIN + CTE reports.',
    problemStatement: 'Enterprise clients never hand you spotless tables. Clean duplicate rows, standardize dates, load into SQLite/PostgreSQL, and answer 5 executive revenue questions with zero silent errors.',
    stack: ['SQL (SQLite/Postgres)', 'Python Pandas', 'JOINs & CTEs'],
    deliverables: [
      'Normalized schema with PK/FK constraints',
      '5 verified analytical queries using JOINs, GROUP BY & window functions',
      'Data quality audit report listing every anomaly fixed',
    ],
    fdeEdge: 'Document the assumptions made on missing values so leadership can trust the dashboard numbers.',
    checker: {
      prompt: 'Write `summarizeSales(rows)` taking `{ region, amount }[]` and returning an object mapping each region to its rounded numeric total (skipping negative or non-numeric amounts).',
      starterCode: `function summarizeSales(rows) {
  const totals = {};
  for (const row of rows) {
    if (typeof row.amount !== 'number' || Number.isNaN(row.amount) || row.amount < 0) continue;
    totals[row.region] = (totals[row.region] || 0) + row.amount;
  }
  return totals;
}`,
      hint: 'Always filter out negative numbers and NaN values before summing dirty enterprise spreadsheets.',
      tests: [
        { label: 'Sums clean regional totals', expr: 'summarizeSales([{region:"North",amount:10},{region:"South",amount:5},{region:"North",amount:15}])', expected: '{"North":25,"South":5}' },
        { label: 'Skips dirty negative & NaN rows', expr: 'summarizeSales([{region:"West",amount:20},{region:"West",amount:-9},{region:"East",amount:NaN}])', expected: '{"West":20}' },
      ],
    },
  },
  {
    slug: 'notes-app-auth',
    title: 'Notes App with Secure Auth',
    difficulty: 'Intermediate',
    trackRef: 'Track 3 & 7',
    certTag: 'CS50W · CompTIA Security+',
    estimatedHours: '8–12 hrs (self-paced)',
    summary: 'Full-stack CRUD workspace with salted Argon2/bcrypt passwords, RBAC ownership checks, and CSRF defense.',
    problemStatement: 'Users can register, sign in, create/edit/delete private notes, and never read another user’s note — even if they guess the note ID in the URL.',
    stack: ['TypeScript / React', 'FastAPI or Node', 'PostgreSQL', 'Argon2'],
    deliverables: [
      'Parameterized SQL queries (zero SQL injection)',
      'Per-user ownership enforcement on every read/write route',
      'Clean loading, empty, and error UI states',
    ],
    fdeEdge: 'Run an OWASP mini-audit checking IDOR, XSS escaping, `.env` secrets, and cookie flags.',
    checker: {
      prompt: 'Write `canAccessNote(user, note)` returning `true` only if the user is authenticated AND either owns the note (`note.ownerId === user.id`) OR has `user.role === "admin"`.',
      starterCode: `function canAccessNote(user, note) {
  if (!user || !note || !user.id) return false;
  return user.role === 'admin' || note.ownerId === user.id;
}`,
      hint: 'Default-deny! If user or note is missing, always return false first.',
      tests: [
        { label: 'Allows owner', expr: 'canAccessNote({id:"u1",role:"member"},{ownerId:"u1"})', expected: 'true' },
        { label: 'Blocks different user (IDOR defense)', expr: 'canAccessNote({id:"u2",role:"member"},{ownerId:"u1"})', expected: 'false' },
        { label: 'Allows admin override', expr: 'canAccessNote({id:"a1",role:"admin"},{ownerId:"u1"})', expected: 'true' },
        { label: 'Denies anonymous user', expr: 'canAccessNote(null,{ownerId:"u1"})', expected: 'false' },
      ],
    },
  },
  {
    slug: 'offline-rag-workspace',
    title: 'Private Offline PDF RAG Workspace',
    difficulty: 'Intermediate',
    trackRef: 'Track 4 & 5',
    certTag: 'AWS AI Practitioner · CS50AI',
    estimatedHours: '10–14 hrs (self-paced)',
    summary: 'Drop local PDFs, chunk & embed them offline, query with citations via Ollama or LM Studio — zero cloud leaks.',
    problemStatement: 'Build a document Q&A assistant that answers strictly from supplied chunks, cites source page numbers, and refuses to hallucinate when evidence is missing.',
    stack: ['Python', 'Ollama / Qwen3', 'Chroma / pgvector', 'FastAPI'],
    deliverables: [
      'Overlap chunking + metadata citations',
      'Prompt-injection boundary tags around retrieved text',
      '20-question golden eval suite measuring citation accuracy',
    ],
    fdeEdge: 'Compare cloud cost vs. local GPU cost on a 1-page Executive ROI sheet.',
  },
  {
    slug: 'realtime-chat-websockets',
    title: 'Real-Time Chat (WebSockets)',
    difficulty: 'Intermediate',
    trackRef: 'Track 3',
    certTag: 'Meta Back-End · CS50W',
    estimatedHours: '10–14 hrs (self-paced)',
    summary: 'Bi-directional live messaging with rooms, typing indicators, reconnect backoff, and message history.',
    problemStatement: 'Replace wasteful polling loops with persistent WebSocket connections that survive temporary network drops cleanly.',
    stack: ['TypeScript', 'WebSockets', 'Redis Pub/Sub', 'PostgreSQL'],
    deliverables: [
      'Live broadcast within room boundaries',
      'Exponential backoff reconnection client',
      'Sanitized message rendering (XSS-proof)',
    ],
    fdeEdge: 'Write a quick architecture diagram showing how Redis Pub/Sub scales chat beyond 1 server.',
  },
  {
    slug: 'mini-facebook-capstone',
    title: 'Mini-Facebook Social Network Capstone',
    difficulty: 'Capstone',
    trackRef: 'Track 3, 7 & 8',
    certTag: 'Full-Stack + FDE Portfolio',
    estimatedHours: '25–40 hrs (self-paced)',
    summary: 'End-to-end social app with auth, follows, ranked feed, media uploads, notifications, Docker, and live deploy.',
    problemStatement: 'Apply the full "How Facebook Works" architecture at portfolio scale: relational data model, cached home feed, safe media uploads, background notification queue, and documented CI/CD deployment.',
    stack: ['Next.js / React', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    deliverables: [
      'Live deployed URL + clean GitHub README with architecture diagram',
      'Automated test suite + GitHub Actions CI',
      'Executive scoping doc, cost estimate, and "What Broke & Fixes" post-mortem',
    ],
    fdeEdge: 'Record a crisp 5-minute walkthrough pitching architecture tradeoffs like a real Forward Deployed Engineer.',
  },
];
