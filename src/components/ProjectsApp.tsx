import { useState } from 'react';
import { Play, CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { PROJECTS, type ProjectSpec } from '@/data/projects';
import { FormattedText } from './FormattedText';

export default function ProjectsApp() {
  const [selected, setSelected] = useState<ProjectSpec>(PROJECTS[0]);
  const [code, setCode] = useState(PROJECTS[0].checker?.starterCode || '');
  const [results, setResults] = useState<{ label: string; pass: boolean; actual: string; expected: string }[] | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const pickProject = (p: ProjectSpec) => {
    setSelected(p);
    setCode(p.checker?.starterCode || '');
    setResults(null);
    setErrorMsg(null);
  };

  const runChecks = () => {
    if (!selected.checker) return;
    setErrorMsg(null);
    const out: { label: string; pass: boolean; actual: string; expected: string }[] = [];
    try {
      for (const t of selected.checker.tests) {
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

  return (
    <div className="space-y-8">
      {/* 6 Clickable Project Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {PROJECTS.map((p) => {
          const active = selected.slug === p.slug;
          return (
            <button
              key={p.slug}
              id={p.slug}
              type="button"
              onClick={() => pickProject(p)}
              className="text-left pp-card pp-card-hover p-5 space-y-2.5 cursor-pointer"
              style={{ borderColor: active ? 'var(--accent)' : 'var(--border)', background: active ? 'var(--accent-soft)' : 'var(--bg-elevated)' }}
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="pp-badge">{p.difficulty}</span>
                <span className="text-[0.68rem] font-code" style={{ color: 'var(--teal)' }}>{p.trackRef}</span>
              </div>
              <h3 className="text-lg font-extrabold">{p.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>{p.summary}</p>
              <div className="text-[0.68rem] font-code" style={{ color: 'var(--ink-muted)' }}>{p.estimatedHours} · {p.certTag}</div>
            </button>
          );
        })}
      </div>

      {/* Selected Project Spec + Deliverables */}
      <div className="pp-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b" style={{ borderColor: 'var(--border)' }}>
          <div className="space-y-1.5">
            <div className="flex flex-wrap gap-2">
              <span className="pp-badge">{selected.difficulty}</span>
              <span className="pp-badge pp-badge-teal">{selected.certTag}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">{selected.title}</h2>
            <p className="text-sm sm:text-base max-w-3xl" style={{ color: 'var(--ink-secondary)' }}>{selected.problemStatement}</p>
          </div>
          <span className="text-xs font-code" style={{ color: 'var(--ink-muted)' }}>{selected.estimatedHours}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2.5">
            <div className="pp-eyebrow">What You Must Deliver</div>
            <ul className="list-disc pl-5 space-y-1.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {selected.deliverables.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </div>
          <div className="space-y-3">
            <div className="pp-eyebrow">Stack &amp; FDE Production Edge</div>
            <div className="flex flex-wrap gap-1.5">
              {selected.stack.map((st) => <span key={st} className="pp-badge pp-badge-neutral">{st}</span>)}
            </div>
            <div className="rounded-xl p-4 border text-sm" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
              <div className="text-xs font-code font-bold mb-1 flex items-center gap-1" style={{ color: 'var(--accent-ink)' }}>
                <Sparkles size={12} /> FDE Edge
              </div>
              <p style={{ color: 'var(--ink-secondary)' }}>{selected.fdeEdge}</p>
            </div>
          </div>
        </div>

        {/* Live Browser Auto-Checker */}
        {selected.checker ? (
          <div className="pp-surface-dark p-5 sm:p-6 !rounded-2xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-code uppercase tracking-wider text-teal-300">Instant Browser Auto-Checker (Unit Tests)</div>
                <p className="text-sm text-slate-200 mt-1"><FormattedText text={selected.checker.prompt} /></p>
              </div>
              <button type="button" onClick={runChecks} className="pp-pill-light !py-2 !px-4 !text-xs shrink-0">
                <Play size={13} /> Run Tests
              </button>
            </div>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              rows={9}
              spellCheck={false}
              className="w-full rounded-xl bg-black/35 border border-white/15 p-3.5 font-code text-xs sm:text-[0.82rem] text-slate-100 outline-none leading-relaxed"
            />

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
                      {r.pass ? <CheckCircle2 size={14} className="text-teal-300" /> : <XCircle size={14} className="text-rose-400" />}
                      {r.label}
                    </span>
                    <span className={r.pass ? 'text-teal-300' : 'text-rose-300'}>
                      {r.pass ? 'PASS' : `Got ${r.actual} (expected ${r.expected})`}
                    </span>
                  </div>
                ))}
                <p className="text-xs text-slate-400 pt-1">Hint: {selected.checker.hint}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-2xl p-4 border text-xs font-code" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}>
            Build this capstone locally in VS Code + GitHub and verify every deliverable above. Full server-side AI code review attaches later via an optional Cloudflare Worker without exposing keys on GitHub Pages.
          </div>
        )}
      </div>
    </div>
  );
}
