# Prompt Panda®

A **100% free, self-paced, English-first** learning OS covering **Class 2–3 computer basics → University-standard CS, SQL, Web, AI/ML, Local LLMs, Cybersecurity & Forward Deployed Engineering (FDE)** — designed for ages **5 to 60+**.

## What Makes It Different
- **Zero-lag `<10ms` instant search** (MiniSearch client-side index + `Cmd+K` Spotlight).
- **A-to-Z Plain-English Clickable Dictionary (`/glossary`):** Click any dotted-underlined term (`shell`, `terminal`, `Node.js`, `API`, `PATH`, `JOIN`, `VRAM`, `RAG`, `MCP`...) anywhere in a lesson to open its full background, analogy, and commands to inspect it on your own OS.
- **Terminal Command Atlas (`/terminal-reference`):** Searchable Windows PowerShell + macOS Zsh / Linux Bash command reference — starting with *how to tell which shell you are running*.
- **Real Multi-Lesson `Python Mastery` Course (`/courses/python-mastery`):** 4 modules, 12 sequential hands-on lessons from `print()` to OOP, files, `pytest`, and APIs — with Line-by-Line Code X-Ray, quizzes, revealable solutions, and Harvard CS50P alignment.
- **Live Interactive Visualizers:** Real-time **SQL `JOIN` Table Matcher**, **Python Execution Tracer**, **VRAM & KV-Cache Stacked Bar**, **HTTP Packet Flow**, **5-Part Prompt Builder**, and **OWASP LLM Top 10 (2026) Matrix**.
- **Mission Control (`/dashboard`):** Browser-local progress tracker, study streak, 18-week heatmap, Certification Exam Checklist, Computer Doctor Bug Log, and JSON backup/restore (zero login required).
- **100% Free Static Hosting on GitHub Pages (`github.io`)** — zero Netlify badge!

## Run Locally
```bash
npm install
npm run dev
```

## Build for GitHub Pages
```bash
GITHUB_PAGES=true npm run build
```

## Publish Free to `github.io`
1. Create a free GitHub Organization (recommended: `promptpandadaily`).
2. Create a **public** repository inside it named `<org-name>.github.io`.
3. In **Settings → Pages → Source**, select **GitHub Actions**.
4. Push this folder to `main`:
   ```bash
   git remote add origin https://github.com/<org-name>/<org-name>.github.io.git
   git branch -M main
   git push -u origin main
   ```
   GitHub Actions (`.github/workflows/deploy.yml`) builds and publishes live to `https://<org-name>.github.io/` — 100% free, no badges.

---
*AI presenter Amaya disclosed. Future affiliate links will always be clearly disclosed.*
