import { useEffect, useState } from 'react';
import { Flame, CheckCircle2, Bug, Download, Upload, Trash2, ArrowRight, Award, ExternalLink } from 'lucide-react';
import { TRACKS, LESSONS } from '@/data/curriculum';
import { PYTHON_LESSONS } from '@/data/python-course';
import { SQL_LESSONS } from '@/data/sql-course';
import { JS_COURSE } from '@/data/js-course';
import { AI_COURSE } from '@/data/ai-course';
import { CYBER_COURSE } from '@/data/cyber-course';
import { CERTIFICATIONS } from '@/data/certifications';
import {
  loadProgress,
  saveProgress,
  logStudyToday,
  addBug,
  deleteBug,
  toggleCert,
  setPaceMode,
  computeStreak,
  type ProgressState,
  defaultProgress,
} from '@/lib/progress';

const TOTAL_UNITS =
  PYTHON_LESSONS.length +
  SQL_LESSONS.length +
  JS_COURSE.lessons.length +
  AI_COURSE.lessons.length +
  CYBER_COURSE.lessons.length +
  LESSONS.length;

function lastNDates(n: number): string[] {
  const out: string[] = [];
  const d = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const x = new Date(d);
    x.setDate(d.getDate() - i);
    out.push(x.toISOString().slice(0, 10));
  }
  return out;
}

export default function DashboardApp({ baseUrl }: { baseUrl: string }) {
  const [state, setState] = useState<ProgressState>(defaultProgress());
  const [bugError, setBugError] = useState('');
  const [bugCause, setBugCause] = useState('');
  const [bugFix, setBugFix] = useState('');
  const [bugFilter, setBugFilter] = useState('');
  const [importMsg, setImportMsg] = useState('');

  useEffect(() => {
    setState(loadProgress());
    const sync = (e: Event) => {
      const next = (e as CustomEvent<ProgressState>).detail;
      if (next) setState(next);
    };
    window.addEventListener('pp-progress-change', sync);
    return () => window.removeEventListener('pp-progress-change', sync);
  }, []);

  const streak = computeStreak(state.activity);
  const doneTotal = state.mastered.length;
  const pct = Math.round((doneTotal / TOTAL_UNITS) * 100);
  const pyDone = PYTHON_LESSONS.filter((l) => state.mastered.includes(l.slug)).length;
  const pyPct = Math.round((pyDone / PYTHON_LESSONS.length) * 100);
  const sqlDone = SQL_LESSONS.filter((l) => state.mastered.includes(l.slug)).length;
  const sqlPct = Math.round((sqlDone / SQL_LESSONS.length) * 100);
  const jsDone = JS_COURSE.lessons.filter((l) => state.mastered.includes(l.slug)).length;
  const jsPct = Math.round((jsDone / JS_COURSE.lessons.length) * 100);
  const aiDone = AI_COURSE.lessons.filter((l) => state.mastered.includes(l.slug)).length;
  const aiPct = Math.round((aiDone / AI_COURSE.lessons.length) * 100);
  const cybDone = CYBER_COURSE.lessons.filter((l) => state.mastered.includes(l.slug)).length;
  const cybPct = Math.round((cybDone / CYBER_COURSE.lessons.length) * 100);
  const dates = lastNDates(126); // 18 weeks crisp heatmap
  const baseClean = (baseUrl || '/').replace(/\/+$/, '');

  const continueHref = state.lastLesson
    ? state.lastLesson.startsWith('py-')
      ? `${baseClean}/courses/python-mastery#${state.lastLesson}`
      : state.lastLesson.startsWith('sql-') && !state.lastLesson.includes('joins-deep-dive')
      ? `${baseClean}/courses/sql-mastery#${state.lastLesson}`
      : state.lastLesson.startsWith('js-')
      ? `${baseClean}/courses/javascript-mastery#${state.lastLesson}`
      : state.lastLesson.startsWith('ai-')
      ? `${baseClean}/courses/ai-engineering-mastery#${state.lastLesson}`
      : state.lastLesson.startsWith('cyb-')
      ? `${baseClean}/courses/cybersecurity-mastery#${state.lastLesson}`
      : `${baseClean}/tracks/${state.lastLesson}`
    : `${baseClean}/courses/python-mastery`;

  const filteredBugs = state.bugs.filter((b) =>
    `${b.error} ${b.cause} ${b.fix}`.toLowerCase().includes(bugFilter.toLowerCase()),
  );

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prompt-panda-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    file.text().then((txt) => {
      try {
        const parsed = JSON.parse(txt);
        const merged = { ...defaultProgress(), ...parsed };
        saveProgress(merged);
        setState(merged);
        setImportMsg('Progress restored ✓');
      } catch {
        setImportMsg('Invalid backup JSON file.');
      }
    });
  };

  return (
    <div className="space-y-8">
      {/* Top Hero Strip */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="pp-card p-6 space-y-2 md:col-span-2 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="pp-eyebrow">Mission Control · Saved in Your Browser</div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tabular-nums">
              {doneTotal} / {TOTAL_UNITS} Live Lessons Mastered ({pct}%)
            </h2>
            <div className="h-2.5 rounded-full overflow-hidden mt-2" style={{ background: 'var(--bg-soft)' }}>
              <div className="h-full transition-all duration-300" style={{ width: `${pct}%`, background: 'var(--accent)' }} />
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-4">
            <a href={continueHref} className="pp-pill-primary !text-xs">
              Continue Where You Left Off <ArrowRight size={14} />
            </a>
            <button type="button" onClick={exportJson} className="pp-pill-ghost !py-2 !px-3.5 !text-xs">
              <Download size={13} /> Export Backup
            </button>
            <label className="pp-pill-ghost !py-2 !px-3.5 !text-xs cursor-pointer">
              <Upload size={13} /> Restore
              <input type="file" accept=".json" onChange={importJson} className="hidden" />
            </label>
            {importMsg && <span className="text-xs font-code" style={{ color: 'var(--teal)' }}>{importMsg}</span>}
          </div>
        </div>

        <div className="pp-surface-dark p-6 flex flex-col justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-code uppercase tracking-wider text-teal-300 flex items-center gap-1.5">
              <Flame size={13} /> Study Streak
            </div>
            <div className="text-4xl font-extrabold tabular-nums text-white">{streak} {streak === 1 ? 'day' : 'days'}</div>
            <p className="text-xs text-slate-300">Self-paced — zero pressure. Even 10 focused minutes keeps momentum alive.</p>
          </div>
          <button
            type="button"
            onClick={() => setState(logStudyToday())}
            className="pp-pill-light w-full !text-xs"
          >
            <CheckCircle2 size={14} /> Log Today’s Study Session
          </button>
        </div>
      </div>

      {/* Self-Paced Mode Selector */}
      <div className="pp-card p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-code font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>Self-Paced Mode (No Forced Deadlines)</div>
          <div className="text-sm font-semibold mt-0.5">Choose what fits your week right now</div>
        </div>
        <div className="flex flex-wrap gap-2">
          {([
            ['explore', 'Explore'],
            ['casual', '20 min/day'],
            ['steady', '1 hr/day'],
            ['builder', 'Career Builder'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setState(setPaceMode(id))}
              className="rounded-full px-3.5 py-1.5 text-xs font-semibold border cursor-pointer"
              style={{
                background: state.paceMode === id ? 'var(--accent)' : 'var(--bg-soft)',
                color: state.paceMode === id ? '#fff' : 'var(--ink-secondary)',
                borderColor: state.paceMode === id ? 'var(--accent)' : 'var(--border)',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Activity Heatmap */}
      <div className="pp-card p-6 space-y-3 overflow-x-auto">
        <div className="flex items-center justify-between gap-2">
          <div className="pp-eyebrow">18-Week Activity Heatmap</div>
          <span className="text-xs font-code" style={{ color: 'var(--ink-muted)' }}>Updates live on every mastered lesson</span>
        </div>
        <div className="grid grid-flow-col grid-rows-7 gap-1.5 w-max">
          {dates.map((d) => {
            const count = state.activity[d] || 0;
            const bg =
              count === 0
                ? 'var(--bg-soft)'
                : count === 1
                ? 'rgba(15, 118, 110, 0.35)'
                : count === 2
                ? 'rgba(15, 118, 110, 0.65)'
                : 'var(--teal)';
            return (
              <div
                key={d}
                title={`${d}: ${count} session(s)`}
                className="h-3.5 w-3.5 rounded-[4px] border"
                style={{ background: bg, borderColor: 'var(--border)' }}
              />
            );
          })}
        </div>
      </div>

      {/* Track Mastery Bars */}
      <div className="pp-card p-6 space-y-4">
        <div className="pp-eyebrow">Progress By Track</div>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            ['1.1 · Python Mastery (12 Lessons)', pyDone, 12, pyPct],
            ['1.2 · JS & TypeScript (12 Lessons)', jsDone, 12, jsPct],
            ['1.3 · SQL Mastery (12 Lessons)', sqlDone, 12, sqlPct],
            ['4.0 · AI, RAG & MCP (12 Lessons)', aiDone, 12, aiPct],
            ['7.0 · Cyber & OWASP (12 Lessons)', cybDone, 12, cybPct],
          ].map(([label, done, total, p]) => (
            <div key={String(label)} className="space-y-1.5 p-3.5 rounded-xl border" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
              <div className="flex justify-between text-xs font-bold">
                <span>{label}</span>
                <span style={{ color: 'var(--teal)' }}>{done}/{total} ({p}%)</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--bg-elevated)' }}>
                <div className="h-full" style={{ width: `${p}%`, background: 'var(--teal)' }} />
              </div>
            </div>
          ))}
          {TRACKS.filter((t) => t.id !== 'track-1').slice(0, 5).map((t) => {
            const ls = LESSONS.filter((l) => l.trackId === t.id);
            const done = ls.filter((l) => state.mastered.includes(l.slug)).length;
            const p = ls.length ? Math.round((done / ls.length) * 100) : 0;
            return (
              <div key={t.id} className="space-y-1.5 p-3.5 rounded-xl border" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
                <div className="flex justify-between text-xs font-bold gap-2">
                  <span className="truncate">Track {t.number} · {t.title}</span>
                  <span style={{ color: 'var(--accent-ink)' }}>{done}/{ls.length}</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--bg-elevated)' }}>
                  <div className="h-full" style={{ width: `${p}%`, background: 'var(--accent)' }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Certification Readiness Exam Tracker */}
      <section id="certs" className="pp-card p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="pp-eyebrow flex items-center gap-1.5"><Award size={13} /> Certification Exam Readiness</div>
            <h2 className="text-xl font-extrabold mt-0.5">Real Certificates Aligned to Your Tracks</h2>
          </div>
          <span className="pp-badge pp-badge-teal">{state.certsChecked.length} / {CERTIFICATIONS.length} Targeted</span>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {CERTIFICATIONS.map((c) => {
            const checked = state.certsChecked.includes(c.id);
            return (
              <div key={c.id} className="rounded-xl p-4 border flex items-start justify-between gap-3" style={{ borderColor: checked ? 'var(--teal)' : 'var(--border)', background: checked ? 'var(--teal-soft)' : 'var(--bg-elevated)' }}>
                <label className="flex items-start gap-2.5 cursor-pointer text-xs space-y-0.5">
                  <input type="checkbox" checked={checked} onChange={() => setState(toggleCert(c.id))} className="mt-1 accent-teal-600" />
                  <div>
                    <div className="font-bold text-sm" style={{ color: 'var(--ink)' }}>{c.name}</div>
                    <div className="font-code" style={{ color: 'var(--teal)' }}>{c.issuer} · {c.cost}</div>
                    <div style={{ color: 'var(--ink-secondary)' }}>{c.tracksCovered} — {c.focus}</div>
                  </div>
                </label>
                <a href={c.officialUrl} target="_blank" rel="noopener noreferrer" aria-label={`Official ${c.name} page`} className="shrink-0 opacity-70 hover:opacity-100">
                  <ExternalLink size={14} />
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* Personal Computer Doctor Bug Log */}
      <section className="pp-card p-6 space-y-4">
        <div>
          <div className="pp-eyebrow flex items-center gap-1.5"><Bug size={13} /> Computer Doctor Notebook</div>
          <h2 className="text-xl font-extrabold mt-0.5">Personal Bug Log ({state.bugs.length} saved)</h2>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!bugError.trim()) return;
            setState(addBug({ error: bugError.trim(), cause: bugCause.trim() || 'Investigating', fix: bugFix.trim() || 'Pending fix' }));
            setBugError('');
            setBugCause('');
            setBugFix('');
          }}
          className="grid sm:grid-cols-3 gap-3"
        >
          <input value={bugError} onChange={(e) => setBugError(e.target.value)} placeholder="Error message (e.g. PATH not found)" className="rounded-xl border px-3 py-2 text-sm outline-none" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border-strong)', color: 'var(--ink)' }} />
          <input value={bugCause} onChange={(e) => setBugCause(e.target.value)} placeholder="Root cause" className="rounded-xl border px-3 py-2 text-sm outline-none" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border-strong)', color: 'var(--ink)' }} />
          <div className="flex gap-2">
            <input value={bugFix} onChange={(e) => setBugFix(e.target.value)} placeholder="Exact fix" className="w-full rounded-xl border px-3 py-2 text-sm outline-none" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border-strong)', color: 'var(--ink)' }} />
            <button type="submit" className="pp-pill-primary !px-4 !text-xs shrink-0">+ Save</button>
          </div>
        </form>

        {state.bugs.length > 0 && (
          <input value={bugFilter} onChange={(e) => setBugFilter(e.target.value)} placeholder="Filter your saved bugs..." className="w-full sm:max-w-xs rounded-xl border px-3 py-1.5 text-xs outline-none" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border)', color: 'var(--ink)' }} />
        )}

        {filteredBugs.length === 0 ? (
          <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
            No bugs logged yet — add errors here or click <strong>+ Bug Log</strong> inside any lesson!
          </p>
        ) : (
          <div className="space-y-2.5">
            {filteredBugs.map((b) => (
              <div key={b.id} className="rounded-xl p-3.5 border flex items-start justify-between gap-3 text-xs" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
                <div className="space-y-0.5">
                  <div className="font-code font-bold" style={{ color: '#BE123C' }}>{b.error}</div>
                  <div><strong>Cause:</strong> {b.cause}</div>
                  <div style={{ color: 'var(--teal)' }}><strong>Fix:</strong> {b.fix}</div>
                </div>
                <button type="button" onClick={() => setState(deleteBug(b.id))} className="opacity-60 hover:opacity-100 cursor-pointer" aria-label="Delete bug">
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
