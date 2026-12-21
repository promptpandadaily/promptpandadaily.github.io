import { useState } from 'react';
import { ArrowRight, Sparkles, Compass, CheckCircle2 } from 'lucide-react';
import { TRACKS, LESSONS, LENSES, type LensTag } from '@/data/curriculum';
import { PYTHON_LESSONS } from '@/data/python-course';
import { SQL_LESSONS } from '@/data/sql-course';
import { JS_COURSE } from '@/data/js-course';
import { AI_COURSE } from '@/data/ai-course';
import { PROMPT_COURSE } from '@/data/prompt-course';
import { FREE_VIDEO_COURSE } from '@/data/free-video-course';
import { CURATED_REPOS } from '@/data/repos';
import { CYBER_COURSE } from '@/data/cyber-course';
import { FOUNDATIONS_COURSE } from '@/data/foundations-course';
import { MATH_COURSE } from '@/data/math-course';
import { FULLSTACK_COURSE } from '@/data/fullstack-course';
import { ML_COURSE } from '@/data/ml-course';
import { FDE_COURSE } from '@/data/fde-course';

const RECOMMENDED_SEQUENCES: Record<LensTag, { headline: string; steps: { title: string; note: string; href: string }[] }> = {
  all: {
    headline: 'Complete Systematic Order — Zero Guesswork (1 Best Resource Per Step)',
    steps: [
      { title: '1. Computers, Shell & PATH', note: 'Setup + Terminal Atlas + Output Decoder', href: '/tracks/day-0-setup-path-debugging' },
      { title: '2. Python Mastery (12 Lessons)', note: 'Full sequential course (CS50P aligned)', href: '/courses/python-mastery' },
      { title: '3. SQL Mastery (12 Lessons)', note: 'Queries → Live JOINs → Indexes (CS50SQL)', href: '/courses/sql-mastery' },
      { title: '4. Web, AI, Cyber & FDE', note: 'APIs → RAG/MCP → Local AI → OWASP → FDE', href: '/tracks/http-apis-and-system-design' },
    ],
  },
  fde: {
    headline: 'Recommended FDE Career-Switch Sequence (Skip Random Tutorials)',
    steps: [
      { title: '1. Day 0 Setup & Debugging', note: 'Shell, PATH & Output Decoder', href: '/tracks/day-0-setup-path-debugging' },
      { title: '2. Python Mastery (12 Lessons)', note: 'Backend, data & automation core', href: '/courses/python-mastery' },
      { title: '3. SQL Mastery (12 Lessons)', note: 'JOINs, CTEs, clean dirty data', href: '/courses/sql-mastery' },
      { title: '4. APIs, RAG, Security & FDE', note: 'Ship evaluated client-ready apps', href: '/careers' },
    ],
  },
  cyber: {
    headline: 'Cybersecurity & "Computer Doctor" Sequence',
    steps: [
      { title: '1. Terminal, Shell & PATH', note: 'Know your OS inside out', href: '/terminal-reference' },
      { title: '2. Web & SQLi / XSS Defense', note: 'Prepared SQL, RBAC & auth safety', href: '/tracks/cyber-olympiad-to-security' },
      { title: '3. OWASP Top 10 for LLMs (2026)', note: 'Prompt injection & least agency', href: '/tracks/owasp-llm-security' },
      { title: '4. Output & Error Decoder', note: 'Diagnose tracebacks & crashes fast', href: '/output-decoder' },
    ],
  },
  kids: {
    headline: 'Kids Visual Coding Sequence (Ages 5–12, Gentle & Playful)',
    steps: [
      { title: '1. Loops, Events & Games', note: 'ScratchJr & Scratch logic (zero typing)', href: '/tracks/kids-visual-coding' },
      { title: '2. How Computers Work', note: 'Kitchen analogy for CPU, RAM & SSD', href: '/tracks/computers-and-safe-ai' },
      { title: '3. A-Z Plain-English Dictionary', note: 'Friendly pictures & analogies', href: '/glossary' },
      { title: '4. First Python Steps', note: 'Only when ready: print() & fun math', href: '/courses/python-mastery' },
    ],
  },
  everyday: {
    headline: 'Safe Everyday Tech & AI Sequence (Ages 40–60+)',
    steps: [
      { title: '1. Safe Computers & Scams', note: 'Passwords, 2FA, deepfake safety', href: '/tracks/computers-and-safe-ai' },
      { title: '2. Practical 5-Part Prompts', note: 'Get accurate answers without jargon', href: '/tracks/prompting-and-rag' },
      { title: '3. Private Offline AI', note: 'Keep family files off the cloud', href: '/local-ai-lab' },
      { title: '4. Plain-English Dictionary', note: 'Look up any unfamiliar word anytime', href: '/glossary' },
    ],
  },
  'bio-ai': {
    headline: 'Science / Bio / Botany → Applied AI Bridge',
    steps: [
      { title: '1. Python Mastery (12 Lessons)', note: 'Turn lab CSVs into clean code', href: '/courses/python-mastery' },
      { title: '2. SQL Mastery (12 Lessons)', note: 'Structure experiments cleanly', href: '/courses/sql-mastery' },
      { title: '3. Visual Math + Classical ML', note: 'Vectors, Iris dataset & honest F1', href: '/tracks/ml-and-transformers-intro' },
      { title: '4. Domain AI Career Guide', note: 'BioTech / AgriTech / Health AI edge', href: '/careers#domain-ai' },
    ],
  },
};

export default function TracksExplorer({ baseUrl }: { baseUrl: string }) {
  const [lens, setLens] = useState<LensTag>('all');
  const baseClean = (baseUrl || '/').replace(/\/+$/, '');
  const visible = TRACKS.filter((t) => lens === 'all' || t.lenses.includes(lens));
  const activeLens = LENSES.find((l) => l.id === lens)!;
  const seq = RECOMMENDED_SEQUENCES[lens];

  return (
    <div className="space-y-8">
      {/* Quick Reference Strip (Never lose IDE, Dictionary, Terminal Atlas, Decoder, Languages, or Best Repos!) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          ['Code Studio (IDE)', 'Run Py / JS / HTML / SQL', '/playground'],
          ['C, C++, Java, C#, Go, Rust', 'Side-by-side primer', '/courses/systems-languages'],
          ['A-Z Dictionary', 'Plain-English meanings', '/glossary'],
          ['Terminal Atlas', 'Shell, PATH & commands', '/terminal-reference'],
          ['Output Decoder', 'Paste & explain any output', '/output-decoder'],
          ['To-Read Library', '32 free legal books', '/library'],
        ].map(([title, sub, href]) => (
          <a
            key={href}
            href={`${baseClean}${href}`}
            className="pp-card pp-card-hover px-4 py-3.5 space-y-0.5 block"
          >
            <div className="font-extrabold text-sm" style={{ color: 'var(--accent-ink)' }}>{title} →</div>
            <div className="text-[0.72rem]" style={{ color: 'var(--ink-muted)' }}>{sub}</div>
          </a>
        ))}
      </div>

      {/* Lens Filter Pills */}
      <div className="space-y-3">
        <div className="text-xs font-code uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
          Choose Your Goal — Roadmap Below Updates Immediately
        </div>
        <div className="flex flex-wrap gap-2">
          {LENSES.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setLens(l.id)}
              className="rounded-full px-4 py-2 text-xs font-bold border transition-all cursor-pointer"
              style={{
                background: lens === l.id ? 'var(--ink)' : 'var(--bg-elevated)',
                color: lens === l.id ? 'var(--bg)' : 'var(--ink-secondary)',
                borderColor: lens === l.id ? 'var(--ink)' : 'var(--border-strong)',
              }}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {/* Instant Visible Curated Roadmap Panel (Changes dramatically on EVERY click!) */}
      <div className="pp-surface-dark p-6 sm:p-7 !rounded-3xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-1">
            <div className="text-[0.7rem] font-code uppercase tracking-widest text-teal-300 flex items-center gap-1.5">
              <Compass size={13} /> Active View: {activeLens.label} · {visible.length} Tracks Matched
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">{seq.headline}</h2>
            <p className="text-xs sm:text-sm text-slate-300">{activeLens.desc}</p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {seq.steps.map((st) => (
            <a
              key={st.title}
              href={`${baseClean}${st.href}`}
              className="rounded-2xl p-4 bg-white/10 hover:bg-white/15 border border-white/15 transition-all flex flex-col justify-between gap-2"
            >
              <div className="space-y-1">
                <div className="font-bold text-sm text-white flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-teal-300 shrink-0" />
                  <span>{st.title}</span>
                </div>
                <p className="text-xs text-slate-300">{st.note}</p>
              </div>
              <span className="text-[0.7rem] font-code text-teal-300 font-bold">Open →</span>
            </a>
          ))}
        </div>
      </div>

      {/* Track Cards */}
      <div className="space-y-6">
        {visible.map((t) => {
          const trackLessons = LESSONS.filter((l) => l.trackId === t.id);
          return (
            <section key={t.id} id={t.id} className="pp-card p-6 sm:p-8 space-y-5">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 border-b" style={{ borderColor: 'var(--border)' }}>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-code font-bold" style={{ color: 'var(--teal)' }}>TRACK {t.number}</span>
                    <span className="pp-badge">{t.badge}</span>
                    {t.certTags.map((ct) => (
                      <span key={ct} className="pp-badge pp-badge-teal">{ct}</span>
                    ))}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold">{t.title}</h2>
                  <p className="text-sm sm:text-base max-w-2xl" style={{ color: 'var(--ink-secondary)' }}>{t.subtitle}</p>
                </div>
                <p className="text-xs font-code max-w-[220px] shrink-0" style={{ color: 'var(--ink-muted)' }}>
                  Outcome: {t.outcome}
                </p>
              </div>

              {t.id === 'track-0' && (
                <a href={`${baseClean}/courses/foundations-mastery`} className="pp-surface-dark p-5 sm:p-6 !rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-transform hover:-translate-y-0.5 block">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-[0.68rem] font-code uppercase tracking-wider text-teal-300"><Sparkles size={12} /> Full Course Live · {FOUNDATIONS_COURSE.lessons.length} Real Lessons</div>
                    <h3 className="text-xl font-extrabold text-white">Digital ABCD, Setup &amp; Computer Doctor</h3>
                    <p className="text-xs sm:text-sm text-slate-300">Class 2–3 computers, visual logic, hardware, scam defense, shell/Major/Minor/Build/Revision, PATH, Git &amp; debugging.</p>
                  </div>
                  <span className="pp-pill-light !text-xs shrink-0 self-start sm:self-center">Open Foundations <ArrowRight size={14} /></span>
                </a>
              )}

              {t.id === 'track-2' && (
                <a href={`${baseClean}/courses/math-mastery`} className="pp-surface-dark p-5 sm:p-6 !rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-transform hover:-translate-y-0.5 block">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-[0.68rem] font-code uppercase tracking-wider text-teal-300"><Sparkles size={12} /> Full Course Live · {MATH_COURSE.lessons.length} Real Lessons</div>
                    <h3 className="text-xl font-extrabold text-white">Visual CS &amp; AI Math (MIT 18.06 &amp; 6.041)</h3>
                    <p className="text-xs sm:text-sm text-slate-300">Binary, logic, modulo, vectors, cosine similarity, matrices, gradients, Bayes &amp; Precision/Recall/F1 in Python.</p>
                  </div>
                  <span className="pp-pill-light !text-xs shrink-0 self-start sm:self-center">Open Math Course <ArrowRight size={14} /></span>
                </a>
              )}

              {t.id === 'track-3' && (
                <a href={`${baseClean}/courses/fullstack-system-design`} className="pp-surface-dark p-5 sm:p-6 !rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-transform hover:-translate-y-0.5 block">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-[0.68rem] font-code uppercase tracking-wider text-teal-300"><Sparkles size={12} /> Full Course Live · {FULLSTACK_COURSE.lessons.length} Real Lessons</div>
                    <h3 className="text-xl font-extrabold text-white">Full-Stack Web, System Design &amp; Cloud</h3>
                    <p className="text-xs sm:text-sm text-slate-300">HTML/CSS, REST, Auth/RBAC, Redis, Queues, How Facebook Scales, Docker, GitHub Actions CI/CD &amp; Mini-Facebook Capstone.</p>
                  </div>
                  <span className="pp-pill-light !text-xs shrink-0 self-start sm:self-center">Open Full-Stack <ArrowRight size={14} /></span>
                </a>
              )}

              {t.id === 'track-5' && (
                <a href={`${baseClean}/local-ai-lab`} className="pp-surface-dark p-5 sm:p-6 !rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-transform hover:-translate-y-0.5 block">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-[0.68rem] font-code uppercase tracking-wider text-teal-300"><Sparkles size={12} /> Full Interactive Lab · 9 Runtimes · 6 Models</div>
                    <h3 className="text-xl font-extrabold text-white">Local &amp; Offline AI Lab (Zero Internet)</h3>
                    <p className="text-xs sm:text-sm text-slate-300">Interactive VRAM &amp; KV-cache bar, hardware picker, copyable install commands &amp; 6-hour offline flight checklist.</p>
                  </div>
                  <span className="pp-pill-light !text-xs shrink-0 self-start sm:self-center">Open Local AI Lab <ArrowRight size={14} /></span>
                </a>
              )}

              {t.id === 'track-6' && (
                <a href={`${baseClean}/courses/ml-mlops-mastery`} className="pp-surface-dark p-5 sm:p-6 !rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-transform hover:-translate-y-0.5 block">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-[0.68rem] font-code uppercase tracking-wider text-teal-300"><Sparkles size={12} /> Full Course Live · {ML_COURSE.lessons.length} Real Lessons</div>
                    <h3 className="text-xl font-extrabold text-white">ML, Deep Learning &amp; MLOps Mastery</h3>
                    <p className="text-xs sm:text-sm text-slate-300">Stanford CS229, MIT 6.S191, CS231n &amp; CS224N: XGBoost, PyTorch, CNN leaf classifier, Transformers, QLoRA, MLflow &amp; serving.</p>
                  </div>
                  <span className="pp-pill-light !text-xs shrink-0 self-start sm:self-center">Open ML &amp; MLOps <ArrowRight size={14} /></span>
                </a>
              )}

              {t.id === 'track-8' && (
                <a href={`${baseClean}/courses/fde-mastery`} className="pp-surface-dark p-5 sm:p-6 !rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-transform hover:-translate-y-0.5 block">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-[0.68rem] font-code uppercase tracking-wider text-teal-300"><Sparkles size={12} /> Full Course Live · {FDE_COURSE.lessons.length} Real Lessons</div>
                    <h3 className="text-xl font-extrabold text-white">Forward Deployed Engineer (FDE) &amp; Certs</h3>
                    <p className="text-xs sm:text-sm text-slate-300">Discovery, dirty data, 2-week scoping, executive ROI, VPC/RBAC, eval harnesses, demos, runbooks &amp; cert launch plan.</p>
                  </div>
                  <span className="pp-pill-light !text-xs shrink-0 self-start sm:self-center">Open FDE Course <ArrowRight size={14} /></span>
                </a>
              )}

              {t.id === 'track-1' && (
                <div className="grid md:grid-cols-3 gap-4">
                  <a
                    href={`${baseClean}/courses/python-mastery`}
                    className="pp-surface-dark p-5 !rounded-2xl flex flex-col justify-between gap-4 transition-transform hover:-translate-y-0.5 block"
                  >
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 text-[0.68rem] font-code uppercase tracking-wider text-teal-300">
                        <Sparkles size={12} /> Full Course · {PYTHON_LESSONS.length} Lessons
                      </div>
                      <h3 className="text-lg font-extrabold text-white">1.1: Python Mastery</h3>
                      <p className="text-xs text-slate-300">
                        print() → Loops → Functions → OOP, pytest &amp; APIs (CS50P).
                      </p>
                    </div>
                    <span className="pp-pill-light !text-xs self-start">
                      Open Python <ArrowRight size={13} />
                    </span>
                  </a>
                  <a
                    href={`${baseClean}/courses/javascript-mastery`}
                    className="pp-surface-dark p-5 !rounded-2xl flex flex-col justify-between gap-4 transition-transform hover:-translate-y-0.5 block"
                  >
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 text-[0.68rem] font-code uppercase tracking-wider text-teal-300">
                        <Sparkles size={12} /> Full Course · {JS_COURSE.lessons.length} Lessons
                      </div>
                      <h3 className="text-lg font-extrabold text-white">1.2: JS &amp; TypeScript</h3>
                      <p className="text-xs text-slate-300">
                        Arrays → Async/API → TS Interfaces → React State.
                      </p>
                    </div>
                    <span className="pp-pill-light !text-xs self-start">
                      Open JS/TS <ArrowRight size={13} />
                    </span>
                  </a>
                  <a
                    href={`${baseClean}/courses/sql-mastery`}
                    className="pp-surface-dark p-5 !rounded-2xl flex flex-col justify-between gap-4 transition-transform hover:-translate-y-0.5 block"
                  >
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 text-[0.68rem] font-code uppercase tracking-wider text-teal-300">
                        <Sparkles size={12} /> Full Course · {SQL_LESSONS.length} Lessons
                      </div>
                      <h3 className="text-lg font-extrabold text-white">1.3: SQL &amp; Databases</h3>
                      <p className="text-xs text-slate-300">
                        SELECT → Live JOINs → CTEs → Window &amp; Indexes (CS50SQL).
                      </p>
                    </div>
                    <span className="pp-pill-light !text-xs self-start">
                      Open SQL <ArrowRight size={13} />
                    </span>
                  </a>
                </div>
              )}

              {t.id === 'track-4' && (
                <div className="grid md:grid-cols-2 gap-4">
                  <a
                    href={`${baseClean}/courses/prompt-engineering-mastery`}
                    className="pp-surface-dark p-5 !rounded-2xl flex flex-col justify-between gap-4 transition-transform hover:-translate-y-0.5 block"
                  >
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 text-[0.68rem] font-code uppercase tracking-wider text-teal-300">
                        <Sparkles size={12} /> Full Course Live · {PROMPT_COURSE.lessons.length} Real Lessons
                      </div>
                      <h3 className="text-lg sm:text-xl font-extrabold text-white">4.1: Prompt Engineering Zero to Hero</h3>
                      <p className="text-xs sm:text-sm text-slate-300">
                        Role/Task/Context/Constraints, few-shot, JSON schemas, reasoning, coding specs, debugging &amp; prompt safety.
                      </p>
                    </div>
                    <span className="pp-pill-light !text-xs self-start">
                      Open Prompting <ArrowRight size={13} />
                    </span>
                  </a>
                  <a
                    href={`${baseClean}/courses/ai-engineering-mastery`}
                    className="pp-surface-dark p-5 !rounded-2xl flex flex-col justify-between gap-4 transition-transform hover:-translate-y-0.5 block"
                  >
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 text-[0.68rem] font-code uppercase tracking-wider text-teal-300">
                        <Sparkles size={12} /> Full Course Live · {AI_COURSE.lessons.length} Real Lessons
                      </div>
                      <h3 className="text-lg sm:text-xl font-extrabold text-white">4.2: RAG, MCP &amp; AI Agents Mastery</h3>
                      <p className="text-xs sm:text-sm text-slate-300">
                        Tokens, hybrid RAG, MCP tools, bounded agents, golden evals &amp; disciplined vibe coding.
                      </p>
                    </div>
                    <span className="pp-pill-light !text-xs self-start">
                      Open RAG &amp; Agents <ArrowRight size={13} />
                    </span>
                  </a>
                </div>
              )}

              {t.id === 'track-7' && (
                <a
                  href={`${baseClean}/courses/cybersecurity-mastery`}
                  className="pp-surface-dark p-5 sm:p-6 !rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-transform hover:-translate-y-0.5 block"
                >
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-[0.68rem] font-code uppercase tracking-wider text-teal-300">
                      <Sparkles size={12} /> Full Course Live · {CYBER_COURSE.lessons.length} Real Lessons
                    </div>
                    <h3 className="text-xl font-extrabold text-white">Cybersecurity &amp; Computer Doctor Mastery (OWASP 2026)</h3>
                    <p className="text-xs sm:text-sm text-slate-300">
                      Linux, ports, Argon2 auth, SQLi/XSS/IDOR/RBAC, secrets, slopsquatting &amp; OWASP LLM Top 10 defenses.
                    </p>
                  </div>
                  <span className="pp-pill-light !text-xs shrink-0 self-start sm:self-center">
                    Open Cyber Course <ArrowRight size={14} />
                  </span>
                </a>
              )}

              <div className="grid gap-3">
                {trackLessons.map((l) => (
                  <a
                    key={l.slug}
                    href={`${baseClean}/tracks/${l.slug}`}
                    className="group rounded-2xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all hover:-translate-y-0.5"
                    style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[0.68rem] font-code" style={{ color: 'var(--ink-muted)' }}>{l.module}</span>
                        <span className="pp-badge !text-[0.6rem]">{l.certTag}</span>
                        {l.visualizer !== 'none' && <span className="pp-badge pp-badge-teal !text-[0.6rem]">Interactive Visualizer</span>}
                      </div>
                      <h3 className="font-extrabold text-base group-hover:underline">{l.title}</h3>
                      <p className="text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>{l.summary}</p>
                    </div>
                    <span className="text-xs font-code font-bold inline-flex items-center gap-1 shrink-0" style={{ color: 'var(--teal)' }}>
                      {l.duration} <ArrowRight size={14} />
                    </span>
                  </a>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Bonus Free Creator & Open-Source Hubs */}
      <div className="grid md:grid-cols-2 gap-4 pt-2">
        <a
          href={`${baseClean}/courses/free-video-mastery`}
          className="pp-surface-dark p-6 !rounded-3xl flex flex-col justify-between gap-4 transition-transform hover:-translate-y-0.5 block"
        >
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-[0.68rem] font-code uppercase tracking-wider text-teal-300">
              <Sparkles size={12} /> 100% Free &amp; Open-Source · {FREE_VIDEO_COURSE.lessons.length} Lessons
            </div>
            <h3 className="text-xl font-extrabold text-white">Make Long Free Videos (Open-Source Stack)</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              OBS Studio, Whisper offline captions, FFmpeg, Kdenlive/DaVinci Free, Remotion, HyperFrames &amp; ComfyUI — zero paid subscriptions.
            </p>
          </div>
          <span className="pp-pill-light !text-xs self-start">
            Open Free Video Course <ArrowRight size={13} />
          </span>
        </a>
        <a
          href={`${baseClean}/repos`}
          className="pp-card pp-card-hover p-6 !rounded-3xl flex flex-col justify-between gap-4 block"
        >
          <div className="space-y-1.5">
            <div className="text-[0.68rem] font-code font-bold uppercase tracking-wider" style={{ color: 'var(--teal)' }}>
              Trending 2026 &amp; All-Time · {CURATED_REPOS.length} Verified Repos
            </div>
            <h3 className="text-xl font-extrabold">Best Open-Source Repos Directory</h3>
            <p className="text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
              Install guides &amp; copyable AI agent prompts for ECC, Graphify, REA, FFmpeg, Remotion, ComfyUI, Whisper, Ollama, build-your-own-x &amp; more.
            </p>
          </div>
          <span className="text-xs font-code font-bold" style={{ color: 'var(--accent-ink)' }}>
            Browse Best Repos →
          </span>
        </a>
        <a
          href={`${baseClean}/research`}
          className="pp-card pp-card-hover p-6 !rounded-3xl flex flex-col justify-between gap-4 block md:col-span-2"
        >
          <div className="space-y-1.5">
            <div className="text-[0.68rem] font-code font-bold uppercase tracking-wider" style={{ color: 'var(--teal)' }}>
              Post-Grad, Specialization &amp; PhD Bridge · 12 Seminal Papers
            </div>
            <h3 className="text-xl font-extrabold">Research Papers Explained in Plain English (Cream Only)</h3>
            <p className="text-xs sm:text-sm max-w-3xl" style={{ color: 'var(--ink-secondary)' }}>
              Zero 500-paper overwhelm: master the 12 ideas that shaped modern AI &amp; CS — Transformer, RAG, Chain-of-Thought, ReAct, LoRA, QLoRA, DPO, FlashAttention, ResNet, AlphaFold 2, MapReduce &amp; Raft — with direct official arXiv/PDF links.
            </p>
          </div>
          <span className="text-xs font-code font-bold" style={{ color: 'var(--accent-ink)' }}>
            Open Research Wing →
          </span>
        </a>
      </div>
    </div>
  );
}
