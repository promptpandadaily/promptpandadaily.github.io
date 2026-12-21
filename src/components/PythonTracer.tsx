import { useState } from 'react';
import { ChevronRight, RotateCcw } from 'lucide-react';

const CODE = [
  'def count_passed(scores, cutoff=50):',
  '    passed = 0',
  '    for score in scores:',
  '        if score >= cutoff:',
  '            passed += 1',
  '    return passed',
  'result = count_passed([42, 68, 91, 50])',
];

const STEPS = [
  { line: 6, vars: { scores: '[42, 68, 91, 50]', cutoff: '50', score: '—', passed: '—', result: 'calling...' }, note: 'Calling count_passed with 4 scores and default cutoff = 50.' },
  { line: 1, vars: { scores: '[42, 68, 91, 50]', cutoff: '50', score: '—', passed: '0', result: 'pending' }, note: 'Creates local variable `passed = 0` inside function scope.' },
  { line: 3, vars: { scores: '[42, 68, 91, 50]', cutoff: '50', score: '42', passed: '0', result: 'pending' }, note: 'Iteration 1: is 42 >= 50? False — skip increment.' },
  { line: 4, vars: { scores: '[42, 68, 91, 50]', cutoff: '50', score: '68', passed: '1', result: 'pending' }, note: 'Iteration 2: is 68 >= 50? True! `passed` becomes 1.' },
  { line: 4, vars: { scores: '[42, 68, 91, 50]', cutoff: '50', score: '91', passed: '2', result: 'pending' }, note: 'Iteration 3: is 91 >= 50? True! `passed` becomes 2.' },
  { line: 4, vars: { scores: '[42, 68, 91, 50]', cutoff: '50', score: '50', passed: '3', result: 'pending' }, note: 'Iteration 4: is 50 >= 50? True (inclusive `>=`)! `passed` becomes 3.' },
  { line: 5, vars: { scores: '[42, 68, 91, 50]', cutoff: '50', score: '—', passed: '3', result: '3' }, note: 'Returns `3` to the caller and stores it in `result`. Done!' },
];

export default function PythonTracer() {
  const [step, setStep] = useState(0);
  const s = STEPS[step];

  return (
    <div className="pp-card p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="pp-eyebrow">Interactive Execution Tracer</div>
          <h3 className="text-lg sm:text-xl font-extrabold mt-0.5">Watch Python Memory Update Step-by-Step</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStep(0)}
            className="pp-pill-ghost !py-1.5 !px-3 !text-xs"
            aria-label="Reset trace"
          >
            <RotateCcw size={13} /> Reset
          </button>
          <button
            type="button"
            onClick={() => setStep((i) => Math.min(i + 1, STEPS.length - 1))}
            disabled={step === STEPS.length - 1}
            className="pp-pill-primary !py-1.5 !px-4 !text-xs disabled:opacity-40"
          >
            Next Step <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-4">
        <div className="md:col-span-7 pp-surface-dark !rounded-2xl py-3 font-code text-xs sm:text-[0.8rem] overflow-x-auto">
          {CODE.map((ln, idx) => (
            <div
              key={idx}
              className="flex gap-3 px-4 py-1.5 transition-colors"
              style={{
                background: idx === s.line ? 'rgba(45, 212, 191, 0.22)' : 'transparent',
                borderLeft: idx === s.line ? '3px solid #2DD4BF' : '3px solid transparent',
              }}
            >
              <span className="text-slate-500 w-4 text-right select-none">{idx + 1}</span>
              <code className="text-slate-100 whitespace-pre">{ln}</code>
            </div>
          ))}
        </div>

        <div className="md:col-span-5 rounded-2xl p-4 border flex flex-col justify-between gap-3" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
          <div>
            <div className="text-[0.68rem] font-code uppercase tracking-wider mb-2" style={{ color: 'var(--teal)' }}>
              Step {step + 1} / {STEPS.length} · Live Memory Boxes
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-code">
              {Object.entries(s.vars).map(([k, v]) => (
                <div key={k} className="rounded-lg border px-2.5 py-2" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border)' }}>
                  <div className="text-[0.65rem]" style={{ color: 'var(--ink-muted)' }}>{k}</div>
                  <div className="font-bold truncate" style={{ color: 'var(--ink)' }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {s.note}
          </p>
        </div>
      </div>
    </div>
  );
}
