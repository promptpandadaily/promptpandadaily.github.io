import { useEffect, useState } from 'react';
import { Play, RotateCcw, StepForward } from 'lucide-react';

const FOR_STEPS = [
  { line: -1, iVal: '—', screen: [], note: 'Press "Next Turn" (or "Auto Play") to watch Python run this loop slowly, one single line at a time.' },
  { line: 0, iVal: '0', screen: [], note: 'Turn 1 starts: `range(3)` hands out the FIRST number: `0`. Python puts `0` inside the box named `i`.' },
  { line: 1, iVal: '0', screen: ['Hello! Turn 0'], note: 'Line 2 runs (indented 4 spaces = INSIDE loop). `print()` sends `"Hello! Turn 0"` onto the black terminal screen!' },
  { line: 0, iVal: '1', screen: ['Hello! Turn 0'], note: 'Python jumps back UP to line 1. `range(3)` hands out the SECOND number: `1`.' },
  { line: 1, iVal: '1', screen: ['Hello! Turn 0', 'Hello! Turn 1'], note: 'Line 2 runs again — printing `"Hello! Turn 1"` right underneath.' },
  { line: 0, iVal: '2', screen: ['Hello! Turn 0', 'Hello! Turn 1'], note: 'Python jumps back UP to line 1. `range(3)` hands out the LAST number: `2` (remember: `3` itself is never included!).' },
  { line: 1, iVal: '2', screen: ['Hello! Turn 0', 'Hello! Turn 1', 'Hello! Turn 2'], note: 'Line 2 runs one final time — printing `"Hello! Turn 2"`.' },
  { line: 2, iVal: 'done', screen: ['Hello! Turn 0', 'Hello! Turn 1', 'Hello! Turn 2', 'All done!'], note: 'No more numbers left! Python exits the loop and runs Line 3 (NOT indented = AFTER the loop).' },
];

export default function LoopVisualizer({ baseUrl = '/' }: { baseUrl?: string }) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const cur = FOR_STEPS[step];
  const baseClean = (baseUrl || '/').replace(/\/+$/, '');

  useEffect(() => {
    if (!playing) return;
    if (step >= FOR_STEPS.length - 1) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setStep((s) => s + 1), 950);
    return () => clearTimeout(t);
  }, [playing, step]);

  return (
    <div className="pp-card p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="pp-eyebrow">Slow-Motion Loop Visualizer</div>
          <h3 className="text-lg sm:text-xl font-extrabold mt-0.5">Where Do You Type a Loop — and Where Does It Print?</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStep(0);
            }}
            className="pp-pill-ghost !py-1.5 !px-3 !text-xs"
          >
            <RotateCcw size={12} /> Reset
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStep((s) => Math.min(s + 1, FOR_STEPS.length - 1));
            }}
            disabled={step >= FOR_STEPS.length - 1}
            className="pp-pill-ghost !py-1.5 !px-3 !text-xs disabled:opacity-40"
          >
            <StepForward size={12} /> Next Turn
          </button>
          <button
            type="button"
            onClick={() => {
              if (step >= FOR_STEPS.length - 1) setStep(0);
              setPlaying((p) => !p);
            }}
            className="pp-pill-primary !py-1.5 !px-3.5 !text-xs"
          >
            <Play size={12} /> {playing ? 'Pause' : 'Auto Play'}
          </button>
        </div>
      </div>

      <div className="rounded-xl px-4 py-2.5 text-xs border" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}>
        <strong>Where to type this:</strong> Right inside our built-in{' '}
        <a href={`${baseClean}/playground`} className="underline font-bold" style={{ color: 'var(--accent-ink)' }}>
          Code Studio (Browser IDE) →
        </a>{' '}
        with zero install — or in VS Code inside a file named <code>loop.py</code>.
      </div>

      <div className="grid md:grid-cols-12 gap-4">
        {/* Left: Code file */}
        <div className="md:col-span-6 pp-surface-dark !rounded-2xl overflow-hidden">
          <div className="px-4 py-2 text-[0.68rem] font-code text-slate-400 border-b border-white/10">
            loop.py (the code you type)
          </div>
          <div className="py-3 font-code text-xs sm:text-[0.82rem]">
            {[
              'for i in range(3):',
              '    print("Hello! Turn", i)',
              'print("All done!")',
            ].map((ln, idx) => (
              <div
                key={idx}
                className="flex gap-3 px-4 py-2 transition-colors"
                style={{
                  background: cur.line === idx ? 'rgba(109,93,246,0.34)' : 'transparent',
                  borderLeft: cur.line === idx ? '3px solid #5EEAD4' : '3px solid transparent',
                }}
              >
                <span className="text-slate-500 w-4 text-right select-none">{idx + 1}</span>
                <code className="text-slate-100 whitespace-pre">{ln}</code>
              </div>
            ))}
          </div>
          <div className="px-4 py-2.5 border-t border-white/10 text-xs font-code flex items-center justify-between">
            <span className="text-slate-400">Box named `i` holds:</span>
            <span className="px-2.5 py-0.5 rounded-full bg-teal-400/20 text-teal-300 font-bold">{cur.iVal}</span>
          </div>
        </div>

        {/* Right: Simulated output screen */}
        <div className="md:col-span-6 rounded-2xl border overflow-hidden flex flex-col justify-between" style={{ background: '#0F172A', borderColor: 'rgba(255,255,255,0.12)' }}>
          <div>
            <div className="px-4 py-2 text-[0.68rem] font-code text-teal-300 border-b border-white/10">
              Output Screen (where print() shows up!)
            </div>
            <div className="p-4 font-code text-xs sm:text-[0.82rem] min-h-[104px] space-y-1 text-emerald-300">
              {cur.screen.length === 0 ? (
                <span className="text-slate-500 italic">(nothing printed yet...)</span>
              ) : (
                cur.screen.map((line, k) => <div key={k}>{line}</div>)
              )}
            </div>
          </div>
          <div className="px-4 py-3 border-t border-white/10 bg-black/25 text-xs text-slate-200 leading-relaxed">
            <strong>Step {step + 1}/{FOR_STEPS.length}:</strong> {cur.note}
          </div>
        </div>
      </div>
    </div>
  );
}
