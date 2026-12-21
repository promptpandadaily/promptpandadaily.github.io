# Changelog

All notable changes to Prompt Panda® are documented here in chronological order.

## v1.0.0 — 2026-12-22
### Added
- **Quality & Community Infrastructure:** `.github/workflows/quality.yml` (automated build, broken-link check, SEO, baseline accessibility, data integrity, and unit tests), `scripts/audit-site.mjs`, `scripts/test-checkers.mjs`, `npm run verify`, issue templates, PR template, `ROADMAP.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, and MIT `LICENSE`.
- **SEO & Discoverability:** Canonical URLs, dynamic JSON-LD (`EducationalOrganization`, `WebSite`, `Course`, `WebPage`), auto-generated `/sitemap.xml` (`42` URLs), `public/robots.txt`, live README screenshots, badges, architecture overview, and FAQ.
- **Research Wing (`/research`):** 12 seminal CS/AI/systems papers explained in plain English + 3-stage Practitioner → MTech → PhD map.
- **Free Legal To-Read Library (`/library`):** 32 verified open-access books and official docs, plus reusable `CourseToReadBox` wired across all 12 courses (including Python & SQL).
- **C# (.NET) Primer:** Added to `/courses/systems-languages` alongside C, C++, Java, Go, and Rust.
- **Best Repos Directory (`/repos`):** 32 curated open-source repositories with OS install guides & AI agent prompts + Live GitHub Top tab (weekly/monthly/all-time).
- **New 12-Lesson Courses:** Prompt Engineering Zero to Hero (`/courses/prompt-engineering-mastery`) and Make Long Free Videos — Open-Source Stack (`/courses/free-video-mastery`), bringing total sequential hub lessons to **144**.
- **Interactive UX Upgrades:** Slide-over setup/build drawers on `/local-ai-lab` and `/projects` (all 6 projects now have live unit tests — 17 assertions), OS-aware working Hero Terminal (`macOS` / `Windows` / `Linux` with close/minimize/maximize), and 3-step **How Prompt Panda Works** default homepage section.

### Fixed
- Fixed global header Search visibility on phones, dual `Ctrl+K · ⌘K` + `/` shortcut capture handling across View Transitions, and 1-line button wrapping in header & Code Studio.
- Fixed raw backticks rendering inside `SqlJoinVisualizer`, missing gap between Hero Search and Terminal, and escaped `\$` inside Free Video course text.
- Fixed README quick-start commands to work on Windows PowerShell 5.1 (removed `&&`).
