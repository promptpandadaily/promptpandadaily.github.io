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
  steps: string[];
  verifyCmd: string;
  troubleshooting: { problem: string; fix: string }[];
  checker: {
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
    steps: [
      'Create a folder `url-shortener/`, open a Python virtual env (`python -m venv .venv`), and install `fastapi uvicorn pytest`.',
      'Create a SQLite table `links(code TEXT PRIMARY KEY, target_url TEXT NOT NULL, clicks INTEGER DEFAULT 0)`.',
      'Build `POST /shorten` using `normalizeUrl()` logic and return a short 6-character code.',
      'Build `GET /{code}` that increments `clicks` atomically and returns HTTP `302` (or `404` if missing).',
    ],
    verifyCmd: 'uvicorn main:app --reload\n# Test in another terminal:\ncurl -i http://127.0.0.1:8000/abc123\npytest',
    troubleshooting: [
      {
        problem: '422 Unprocessable Entity on POST /shorten',
        fix: 'Send JSON with the exact header `Content-Type: application/json` and matching Pydantic field name (e.g. `{"url": "example.com"}`).',
      },
      {
        problem: 'sqlite3.IntegrityError: UNIQUE constraint failed',
        fix: 'Two URLs generated the same short code. Catch `IntegrityError` and retry generating a fresh code (up to 5 tries) or return the existing code.',
      },
    ],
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
    steps: [
      'Inspect raw CSV headers, duplicate IDs, negative refunds, and mixed date formats (`DD/MM/YY` vs `YYYY-MM-DD`).',
      'Write a repeatable Python cleaning script that logs every dropped/fixed row count into `audit.txt`.',
      'Load clean rows into normalized SQLite tables (`customers`, `orders`, `products`) with foreign keys enabled.',
      'Write 5 `.sql` queries using `JOIN`, `GROUP BY`, `CTE`, and `ROW_NUMBER()` and verify totals match the clean CSV.',
    ],
    verifyCmd: 'python clean_csv.py\nsqlite3 sales.db ".read queries.sql"',
    troubleshooting: [
      {
        problem: 'UnicodeDecodeError when reading client CSV',
        fix: 'Retry with `encoding="utf-8-sig"` (handles Excel BOM) or `encoding="latin-1"` when reading legacy Windows exports.',
      },
      {
        problem: 'Revenue doubled after adding a LEFT JOIN',
        fix: 'One order matched multiple child rows (1-to-many fan-out). Aggregate the child table inside a CTE first before joining!',
      },
    ],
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
    steps: [
      'Store secrets (`DATABASE_URL`, `SESSION_SECRET`) inside `.env` and add `.env` to `.gitignore` before your first commit.',
      'Hash passwords using Argon2 or bcrypt — never plain text, never MD5/SHA-256 alone.',
      'Require authentication middleware on every `/notes` route and check `note.owner_id === user.id || user.role === "admin"`.',
      'Add explicit automated tests proving User B gets `403`/`404` when requesting User A’s note ID.',
    ],
    verifyCmd: 'pytest tests/test_auth_idor.py\n# Verify .env is NOT tracked by Git:\ngit ls-files .env',
    troubleshooting: [
      {
        problem: 'Browser drops auth cookie across localhost ports',
        fix: 'Set `credentials: "include"` on fetch, configure explicit CORS `allow_origins` (never `*`), and use `SameSite=Lax` for local HTTP testing.',
      },
      {
        problem: 'User B can read User A’s note by changing /notes/1 to /notes/2',
        fix: 'Classic **IDOR** bug! Filter SQL directly with `WHERE id = ? AND owner_id = ?` so ownership is enforced at the query layer.',
      },
    ],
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
    steps: [
      'Start Ollama locally (`ollama pull qwen3:8b` and `ollama pull nomic-embed-text`) — check VRAM on `/local-ai-lab` first.',
      'Extract PDF text with page numbers (`pypdf` or `pymupdf`) and split into ~500-token chunks with 80-token overlap.',
      'Store embeddings + `{ source, page }` metadata inside local Chroma or SQLite/pgvector.',
      'Wrap retrieved text inside `<context>...</context>` boundary tags and instruct the LLM to return `INSUFFICIENT_EVIDENCE` when no chunk answers the question.',
    ],
    verifyCmd: 'ollama list\npython ingest_pdfs.py ./docs\npython eval_golden.py',
    troubleshooting: [
      {
        problem: 'Model hallucinates facts not inside the uploaded PDF',
        fix: 'Lower temperature to `0`–`0.2`, require citations for every claim, and test 5 unanswerable questions in your golden eval suite.',
      },
      {
        problem: 'Scanned image PDFs extract empty text',
        fix: '`pypdf` only reads embedded text layers. Detect empty pages and route them through OCR (Tesseract) before chunking.',
      },
    ],
    checker: {
      prompt: 'Write `formatCitedAnswer(answer, sources)` returning `"INSUFFICIENT_EVIDENCE"` if `answer` is blank or `sources` has no non-empty strings — otherwise returning the trimmed answer followed by unique sources in brackets (`"Text [p.4, p.9]"`).',
      starterCode: `function formatCitedAnswer(answer, sources) {
  if (!answer || !answer.trim()) return 'INSUFFICIENT_EVIDENCE';
  if (!Array.isArray(sources) || sources.length === 0) return 'INSUFFICIENT_EVIDENCE';
  const unique = [...new Set(sources.map((s) => String(s).trim()).filter(Boolean))];
  if (unique.length === 0) return 'INSUFFICIENT_EVIDENCE';
  return answer.trim() + ' [' + unique.join(', ') + ']';
}`,
      hint: 'Always refuse to output uncited answers! Deduplicate repeated page tags using `new Set(...)`.',
      tests: [
        { label: 'Appends unique citations', expr: 'formatCitedAnswer("Leaves absorb light.", ["p.4", "p.4", "p.9"])', expected: '"Leaves absorb light. [p.4, p.9]"' },
        { label: 'Refuses answer with zero sources', expr: 'formatCitedAnswer("Guessing without docs", [])', expected: '"INSUFFICIENT_EVIDENCE"' },
        { label: 'Refuses blank answer', expr: 'formatCitedAnswer("   ", ["p.1"])', expected: '"INSUFFICIENT_EVIDENCE"' },
      ],
    },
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
    steps: [
      'Create a minimal WebSocket server tracking `rooms: Map<string, Set<Socket>>` so messages stay strictly inside each room.',
      'Persist messages in SQLite/PostgreSQL BEFORE broadcasting so refreshing the browser keeps chat history.',
      'Add client-side exponential backoff reconnection (`getReconnectDelay`) so flaky Wi-Fi never hammers your server.',
      'Render messages as plain text nodes (never `innerHTML` / `dangerouslySetInnerHTML`) to block XSS scripts.',
    ],
    verifyCmd: 'npm run dev\n# Open two browser tabs to the same room and disconnect Wi-Fi briefly to verify reconnect.',
    troubleshooting: [
      {
        problem: 'WebSocket fails in production HTTPS with Mixed Content error',
        fix: 'Upgrade `ws://` to `wss://` when the page loads over `https://` — browsers block unencrypted WebSockets on secure origins.',
      },
      {
        problem: 'Server crashes with flood of reconnects after brief outage',
        fix: 'Always use capped exponential backoff (plus random jitter) instead of reconnecting every 100ms in a tight loop!',
      },
    ],
    checker: {
      prompt: 'Write `getReconnectDelay(attempt, baseMs = 500, capMs = 8000)` computing exponential backoff `baseMs * 2^attempt`, capped at `capMs` (returning `baseMs` if `attempt < 0` or invalid).',
      starterCode: `function getReconnectDelay(attempt, baseMs = 500, capMs = 8000) {
  if (typeof attempt !== 'number' || attempt < 0) return baseMs;
  return Math.min(baseMs * Math.pow(2, attempt), capMs);
}`,
      hint: 'Double the wait on each retry (500 → 1000 → 2000 → 4000 → 8000) and never exceed `capMs`.',
      tests: [
        { label: 'First retry waits baseMs', expr: 'getReconnectDelay(0)', expected: '500' },
        { label: 'Third retry quadruples delay', expr: 'getReconnectDelay(2)', expected: '2000' },
        { label: 'Caps runaway retries safely', expr: 'getReconnectDelay(10)', expected: '8000' },
      ],
    },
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
    steps: [
      'Sketch your ER diagram (`users`, `follows`, `posts`, `likes`, `comments`, `notifications`) and add indexes on foreign keys + `created_at`.',
      'Build auth + post CRUD first, then add follows and the ranked home feed backed by a Redis cache.',
      'Validate uploaded images strictly by MIME/magic bytes and size limits — never serve raw user HTML/SVG.',
      'Containerize with `Dockerfile` + `docker-compose.yml`, wire GitHub Actions CI tests, and record a 5-min demo walkthrough.',
    ],
    verifyCmd: 'docker compose up --build\n# Run CI test suite locally:\npytest && npm run build',
    troubleshooting: [
      {
        problem: 'N+1 query makes home feed take 4+ seconds',
        fix: 'Fetching author/like counts inside a loop hits the DB once per post. Replace with a single `JOIN` + `GROUP BY` or pre-aggregated cache!',
      },
      {
        problem: 'Docker container cannot reach local Postgres at localhost:5432',
        fix: 'Inside Docker Compose, `localhost` means the container itself. Use the Compose service name (e.g. `postgres://user:pass@db:5432/app`).',
      },
    ],
    checker: {
      prompt: 'Write `rankFeed(posts)` accepting `{ id, likes, comments }[]`, scoring each post `likes + comments * 2`, and returning an array of post `id`s sorted highest score first (tie-breaking alphabetically by `id`).',
      starterCode: `function rankFeed(posts) {
  return [...posts]
    .map((p) => ({ id: p.id, score: (p.likes || 0) + (p.comments || 0) * 2 }))
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id))
    .map((p) => p.id);
}`,
      hint: 'Copy the array with `[...posts]` so you never mutate the caller’s input, and handle ties cleanly with `localeCompare`.',
      tests: [
        { label: 'Ranks comments higher than single likes', expr: 'rankFeed([{id:"a",likes:5,comments:0},{id:"b",likes:2,comments:3},{id:"c",likes:1,comments:1}])', expected: '["b","a","c"]' },
        { label: 'Breaks score ties alphabetically by id', expr: 'rankFeed([{id:"p2",likes:4,comments:0},{id:"p1",likes:2,comments:1}])', expected: '["p1","p2"]' },
      ],
    },
  },
];
