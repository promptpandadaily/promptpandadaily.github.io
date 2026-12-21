import { useEffect, useState } from 'react';
import {
  Play,
  CheckCircle2,
  XCircle,
  Sparkles,
  X,
  ArrowRight,
  Wrench,
  Bug,
  Copy,
  Check,
  RotateCcw,
} from 'lucide-react';
import { PROJECTS, type ProjectSpec } from '@/data/projects';
import { FormattedText } from './FormattedText';
import { addBug } from '@/lib/progress';

export default function ProjectsApp() {
  const [openProject, setOpenProject] = useState<ProjectSpec | null>(null);
  const [code, setCode] = useState('');
  const [results, setResults] = useState<{ label: string; pass: boolean; actual: string; expected: string }[] | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [savedBug, setSavedBug] = useState<string | null>(null);

  const selectProject = (p: ProjectSpec) => {
    setOpenProject(p);
    setCode(p.checker.starterCode);
    setResults(null);
    setErrorMsg(null);
    setSavedBug(null);
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const h = window.location.hash.slice(1);
      const found = PROJECTS.find((p) => p.slug === h);
      if (found) selectProject(found);
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const copy = (key: string, txt: string) => {
    navigator.clipboard?.writeText(txt);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1300);
  };

  const runChecks = () => {
    if (!openProject) return;
    setErrorMsg(null);
    const out: { label: string; pass: boolean; actual: string; expected: string }[] = [];
    try {
      for (const t of openProject.checker.tests) {
        // Sandboxed browser-only evaluator for deterministic client practice tests
        const fn = new Function(`${code}\nreturn JSON.stringify(${t.expr});`);
        const actual = String(fn());
        out.push({ label: t.label, pass: actual === t.expected, actual, expected: t.expected });
      }
      setResults(out);
    } catch (e) {
      setResults(null);
      setErrorMsg(e instanceof Error ? e.message : String(e));
    }
  };

  const allPassed = results && results.length > 0 && results.every((r) => r.pass);

  return (
    <div className="space-y-8">
      {/* 6 Clickable Project Cards — Click opens unmistakable full Slide-Over Drawer! */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {PROJECTS.map((p) => (
          <button
            key={p.slug}
            id={p.slug}
            type="button"
            onClick={() => selectProject(p)}
            className="group text-left pp-card pp-card-hover p-5 space-y-2.5 cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="pp-badge">{p.difficulty}</span>
                <span className="text-[0.68rem] font-code" style={{ color: 'var(--teal)' }}>{p.trackRef}</span>
              </div>
              <h3 className="text-lg font-extrabold group-hover:underline">{p.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>{p.summary}</p>
            </div>
            <div className="flex items-center justify-between gap-2 pt-3 border-t text-[0.7rem] font-code" style={{ borderColor: 'var(--border)' }}>
              <span style={{ color: 'var(--ink-muted)' }}>{p.estimatedHours.replace(' (self-paced)', '')}</span>
              <span className="font-bold inline-flex items-center gap-1 shrink-0" style={{ color: 'var(--teal)' }}>
                Open Project <ArrowRight size={12} />
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* How It Works — concise 3-step dark guide strip */}
      <div className="pp-surface-dark p-6 sm:p-8 !rounded-3xl space-y-4">
        <div className="text-xs font-code uppercase tracking-wider text-teal-300">How to Use the Project Lab</div>
        <h2 className="text-2xl font-extrabold text-white">From Browser Tests to Portfolio-Ready App</h2>
        <div className="grid sm:grid-cols-3 gap-4 text-sm text-slate-200">
          <div className="rounded-2xl p-4 bg-white/10 border border-white/10 space-y-1">
            <div className="text-xs font-code font-bold text-teal-300">01 · OPEN DRAWER</div>
            <p className="text-xs text-slate-300 leading-relaxed">Click any project card above to inspect deliverables, stack, build steps, and real FDE expectations.</p>
          </div>
          <div className="rounded-2xl p-4 bg-white/10 border border-white/10 space-y-1">
            <div className="text-xs font-code font-bold text-teal-300">02 · PASS AUTO-CHECKER</div>
            <p className="text-xs text-slate-300 leading-relaxed">Test the core logic function live right inside the drawer with instant unit-test pass/fail feedback.</p>
          </div>
          <div className="rounded-2xl p-4 bg-white/10 border border-white/10 space-y-1">
            <div className="text-xs font-code font-bold text-teal-300">03 · SHIP &amp; LOG BUGS</div>
            <p className="text-xs text-slate-300 leading-relaxed">Build locally in VS Code, run the verify command, and save any errors straight to your Bug Log.</p>
          </div>
        </div>
      </div>

      {/* FULL SLIDE-OVER DRAWER FOR PROJECT SPEC, AUTO-CHECKER & TROUBLESHOOTING */}
      {openProject && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          style={{ background: 'rgba(11, 16, 32, 0.56)', backdropFilter: 'blur(5px)' }}
          onClick={() => setOpenProject(null)}
        >
          <aside
            className="w-full max-w-2xl h-full overflow-y-auto border-l shadow-2xl p-6 sm:p-7 flex flex-col gap-6"
            style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-strong)', animation: 'pp-fade-up 0.2s ease both' }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label={`${openProject.title} project guide`}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="pp-badge">{openProject.difficulty}</span>
                  <span className="pp-badge pp-badge-teal">{openProject.certTag}</span>
                  <span className="pp-badge pp-badge-neutral">{openProject.trackRef}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold mt-2">{openProject.title}</h2>
                <p className="text-sm mt-1.5 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {openProject.problemStatement}
                </p>
                <div className="text-xs font-code mt-2" style={{ color: 'var(--ink-muted)' }}>
                  Estimated: {openProject.estimatedHours}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpenProject(null)}
                className="h-9 w-9 inline-flex items-center justify-center rounded-full border shrink-0 cursor-pointer"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
                aria-label="Close project guide"
              >
                <X size={16} />
              </button>
            </div>

            {/* Deliverables & Stack + FDE Edge */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl p-4 border space-y-2" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
                <div className="pp-eyebrow">What You Must Deliver</div>
                <ul className="list-disc pl-4 space-y-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {openProject.deliverables.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </div>
              <div className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {openProject.stack.map((st) => <span key={st} className="pp-badge pp-badge-neutral">{st}</span>)}
                </div>
                <div className="rounded-2xl p-4 border text-xs leading-relaxed" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
                  <div className="font-code font-bold mb-1 flex items-center gap-1" style={{ color: 'var(--accent-ink)' }}>
                    <Sparkles size={12} /> FDE Production Edge
                  </div>
                  <p style={{ color: 'var(--ink-secondary)' }}><FormattedText text={openProject.fdeEdge} /></p>
                </div>
              </div>
            </div>

            {/* Live Browser Auto-Checker */}
            <div className="pp-surface-dark p-5 !rounded-2xl space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-code uppercase tracking-wider text-teal-300">1. Instant Browser Auto-Checker (Unit Tests)</div>
                  <p className="text-xs sm:text-sm text-slate-200 mt-1 leading-relaxed">
                    <FormattedText text={openProject.checker.prompt} />
                  </p>
                </div>
              </div>

              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                rows={8}
                spellCheck={false}
                className="w-full rounded-xl bg-black/35 border border-white/15 p-3.5 font-code text-xs text-slate-100 outline-none leading-relaxed"
              />

              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={runChecks} className="pp-pill-light !py-2 !px-4 !text-xs">
                  <Play size={13} /> Run Tests
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCode(openProject.checker.starterCode);
                    setResults(null);
                    setErrorMsg(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 cursor-pointer"
                >
                  <RotateCcw size={12} /> Reset Starter
                </button>
                {allPassed && (
                  <span className="text-xs font-code font-bold text-teal-300 ml-auto">
                    All {results.length} tests passed!
                  </span>
                )}
              </div>

              {errorMsg && (
                <div className="rounded-xl bg-rose-500/20 border border-rose-400/40 px-4 py-3 text-xs font-code text-rose-100">
                  Syntax / Runtime Error: {errorMsg}
                </div>
              )}

              {results && (
                <div className="space-y-2">
                  {results.map((r) => (
                    <div key={r.label} className="rounded-xl px-3.5 py-2.5 text-xs font-code flex flex-wrap items-center justify-between gap-2 border border-white/10 bg-white/5">
                      <span className="flex items-center gap-2 text-slate-100">
                        {r.pass ? <CheckCircle2 size={14} className="text-teal-300 shrink-0" /> : <XCircle size={14} className="text-rose-400 shrink-0" />}
                        {r.label}
                      </span>
                      <span className={r.pass ? 'text-teal-300 font-bold' : 'text-rose-300'}>
                        {r.pass ? 'PASS' : `Got ${r.actual} (expected ${r.expected})`}
                      </span>
                    </div>
                  ))}
                  <p className="text-xs text-slate-400 pt-1">
                    <strong>Hint:</strong> <FormattedText text={openProject.checker.hint} />
                  </p>
                </div>
              )}
            </div>

            {/* Step-by-Step Build Plan */}
            <div className="space-y-2.5">
              <div className="pp-eyebrow">2. Step-by-Step Local Build Plan</div>
              <ol className="space-y-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {openProject.steps.map((st, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="font-code font-bold shrink-0" style={{ color: 'var(--teal)' }}>0{idx + 1}.</span>
                    <span><FormattedText text={st} /></span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Verify Check */}
            <div className="rounded-2xl p-4 border space-y-2" style={{ background: 'var(--teal-soft)', borderColor: 'rgba(15,118,110,0.28)' }}>
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="text-xs font-code font-bold uppercase tracking-wider flex items-center gap-1.5" style={{ color: 'var(--teal)' }}>
                  <CheckCircle2 size={13} /> 3. Verify It Locally
                </div>
                <button
                  type="button"
                  onClick={() => copy(`ver-${openProject.slug}`, openProject.verifyCmd)}
                  className="pp-pill-ghost !py-1 !px-2.5 !text-[0.68rem]"
                >
                  {copiedKey === `ver-${openProject.slug}` ? <><Check size={11} /> Copied!</> : <><Copy size={11} /> Copy</>}
                </button>
              </div>
              <pre className="text-xs font-code whitespace-pre-wrap overflow-x-auto" style={{ color: 'var(--ink)' }}>{openProject.verifyCmd}</pre>
            </div>

            {/* Stuck? Common Issues & Exact Fixes */}
            <div className="space-y-3">
              <div className="pp-eyebrow flex items-center gap-1.5">
                <Wrench size={13} /> 4. Stuck? Common Issues &amp; Exact Fixes
              </div>
              {openProject.troubleshooting.map((tb) => (
                <div key={tb.problem} className="rounded-xl p-4 border space-y-1.5 text-xs" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
                  <div className="font-bold" style={{ color: '#BE123C' }}>{tb.problem}</div>
                  <p className="leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    <strong>Fix:</strong> <FormattedText text={tb.fix} />
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      addBug({ error: `${openProject.title}: ${tb.problem}`, cause: 'Project build/runtime issue', fix: tb.fix });
                      setSavedBug(tb.problem);
                    }}
                    className="pp-pill-ghost !py-1 !px-2.5 !text-[0.68rem] mt-1"
                  >
                    <Bug size={11} /> {savedBug === tb.problem ? 'Saved to Bug Log ✓' : '+ Save to Bug Log'}
                  </button>
                </div>
              ))}
            </div>

            {/* Footer Actions */}
            <div className="pt-4 border-t flex flex-wrap gap-2 mt-auto" style={{ borderColor: 'var(--border)' }}>
              <a href="/playground" className="pp-pill-primary !text-xs">
                Open Code Studio (IDE) →
              </a>
              <a href="/output-decoder" className="pp-pill-ghost !text-xs">
                Paste Error in Decoder →
              </a>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
