import { useState } from 'react';
import { Compass, BookOpen, PlayCircle, ArrowRight, MousePointerClick, CheckCircle2, Terminal } from 'lucide-react';
import SqlJoinVisualizer from './SqlJoinVisualizer';

export default function HowItWorksShowcase({ baseUrl }: { baseUrl: string }) {
  const [tab, setTab] = useState<'guide' | 'demo'>('guide');
  const baseClean = (baseUrl || '/').replace(/\/+$/, '');

  return (
    <div className="space-y-5">
      {/* Clear 2-tab switcher: Beginner Site Guide FIRST, SQL Demo optional */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex rounded-2xl p-1 border"
          style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}
        >
          <button
            type="button"
            onClick={() => setTab('guide')}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-all"
            style={{
              background: tab === 'guide' ? 'var(--ink)' : 'transparent',
              color: tab === 'guide' ? 'var(--bg)' : 'var(--ink-secondary)',
            }}
          >
            How Prompt Panda Works
          </button>
          <button
            type="button"
            onClick={() => setTab('demo')}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-all"
            style={{
              background: tab === 'demo' ? 'var(--ink)' : 'transparent',
              color: tab === 'demo' ? 'var(--bg)' : 'var(--ink-secondary)',
            }}
          >
            Try a Sample SQL Lesson
          </button>
        </div>

        <a
          href={`${baseClean}/tracks`}
          className="pp-pill-ghost !text-xs"
        >
          Browse all 9 tracks →
        </a>
      </div>

      {/* TAB 1 (DEFAULT): CRYSTAL-CLEAR 3-STEP BEGINNER GUIDE */}
      {tab === 'guide' ? (
        <div className="grid md:grid-cols-3 gap-4">
          <div className="pp-card p-6 space-y-3 flex flex-col justify-between">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="h-9 w-9 rounded-xl inline-flex items-center justify-center" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
                  <Compass size={18} />
                </span>
                <span className="text-xs font-code font-bold" style={{ color: 'var(--teal)' }}>STEP 01</span>
              </div>
              <h3 className="text-lg font-extrabold">Pick your starting line</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Start from computer basics (even if you have zero coding background), or jump straight into Python, SQL, AI, Cybersecurity, or Forward Deployed Engineering.
              </p>
            </div>
            <a href={`${baseClean}/courses/foundations-mastery`} className="text-xs font-code font-bold inline-flex items-center gap-1 pt-2" style={{ color: 'var(--accent-ink)' }}>
              Start from zero <ArrowRight size={12} />
            </a>
          </div>

          <div className="pp-card p-6 space-y-3 flex flex-col justify-between">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="h-9 w-9 rounded-xl inline-flex items-center justify-center" style={{ background: 'var(--teal-soft)', color: 'var(--teal)' }}>
                  <BookOpen size={18} />
                </span>
                <span className="text-xs font-code font-bold" style={{ color: 'var(--teal)' }}>STEP 02</span>
              </div>
              <h3 className="text-lg font-extrabold">Click any word you don’t know</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Every lesson explains code line-by-line in plain English. Unfamiliar word like <code>shell</code>, <code>API</code>, or <code>PATH</code>? Click it to open its A-B-C explanation without losing your page.
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('pp-open-term', { detail: 'shell' }))}
              className="text-xs font-code font-bold inline-flex items-center gap-1 pt-2 cursor-pointer self-start"
              style={{ color: 'var(--teal)' }}
            >
              <MousePointerClick size={12} /> Try clicking “shell” right now →
            </button>
          </div>

          <div className="pp-card p-6 space-y-3 flex flex-col justify-between">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="h-9 w-9 rounded-xl inline-flex items-center justify-center" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
                  <PlayCircle size={18} />
                </span>
                <span className="text-xs font-code font-bold" style={{ color: 'var(--teal)' }}>STEP 03</span>
              </div>
              <h3 className="text-lg font-extrabold">Practice, decode &amp; track</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Run real code in <strong>Code Studio</strong>, paste confusing terminal replies into <strong>Output Decoder</strong>, build <strong>6 auto-checked projects</strong>, and save progress &amp; bugs automatically — 100% free.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2 text-xs font-code font-bold">
              <a href={`${baseClean}/playground`} className="inline-flex items-center gap-1" style={{ color: 'var(--accent-ink)' }}>
                <Terminal size={12} /> Code Studio
              </a>
              <a href={`${baseClean}/output-decoder`} className="inline-flex items-center gap-1" style={{ color: 'var(--teal)' }}>
                <CheckCircle2 size={12} /> Output Decoder
              </a>
            </div>
          </div>
        </div>
      ) : (
        /* TAB 2 (OPTIONAL): Clearly explained SQL JOIN preview */
        <div className="space-y-3">
          <div className="rounded-2xl p-4 border text-xs sm:text-sm leading-relaxed" style={{ background: 'var(--teal-soft)', borderColor: 'rgba(15,118,110,0.28)', color: 'var(--ink)' }}>
            <strong>Plain-English preview:</strong> Think of this like combining <strong>two Excel sheets</strong> — one listing <em>students</em> and one listing <em>courses</em>. Click the buttons below (<code>INNER</code>, <code>LEFT</code>, <code>RIGHT</code>, etc.) to see which rows stay when a match is missing. <em>(Don’t worry if this looks new — Track 1.3 teaches tables from scratch before JOINs!)</em>
          </div>
          <SqlJoinVisualizer />
          <div className="flex justify-end">
            <a href={`${baseClean}/courses/sql-mastery`} className="pp-pill-primary !text-xs">
              Learn SQL from Lesson 1 (Zero Prerequisites) →
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
