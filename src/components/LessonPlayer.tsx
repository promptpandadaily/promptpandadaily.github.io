import { useEffect, useState } from 'react';
import { Check, Copy, Bug, NotebookPen, Printer, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Lesson } from '@/data/curriculum';
import CodeXRay from './CodeXRay';
import SqlJoinVisualizer from './SqlJoinVisualizer';
import PythonTracer from './PythonTracer';
import { VramBarVisualizer, HttpPacketVisualizer, PromptAnatomyVisualizer, OwaspMatrixVisualizer } from './InteractiveVisualizers';
import { RichLessonParagraph } from './InlineConceptText';
import { loadProgress, toggleMastered, addBug, saveLessonNote } from '@/lib/progress';

export default function LessonPlayer({
  lesson,
  prev,
  next,
  baseUrl,
}: {
  lesson: Lesson;
  prev?: { slug: string; title: string };
  next?: { slug: string; title: string };
  baseUrl: string;
}) {
  const [mastered, setMastered] = useState(false);
  const [osTab, setOsTab] = useState<'windows' | 'macos' | 'linux'>('windows');
  const [copiedOs, setCopiedOs] = useState(false);
  const [quizChoice, setQuizChoice] = useState<Record<number, number>>({});
  const [savedBug, setSavedBug] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [showNotes, setShowNotes] = useState(false);

  useEffect(() => {
    const p = loadProgress();
    setMastered(p.mastered.includes(lesson.slug));
    setNote(p.notes[lesson.slug] || '');
  }, [lesson.slug]);

  const baseClean = (baseUrl || '/').replace(/\/+$/, '');

  return (
    <article className="space-y-6">
      <div className="pp-card p-6 sm:p-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b" style={{ borderColor: 'var(--border)' }}>
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="pp-badge">{lesson.module}</span>
              <span className="pp-badge pp-badge-teal">{lesson.certTag}</span>
              <span className="pp-badge pp-badge-neutral">{lesson.level}</span>
              <span className="text-xs font-code" style={{ color: 'var(--ink-muted)' }}>{lesson.duration}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold">{lesson.title}</h1>
            <p className="text-sm sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
              {lesson.summary}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const st = toggleMastered(lesson.slug);
              setMastered(st.mastered.includes(lesson.slug));
            }}
            className="shrink-0 self-start rounded-full px-4 py-2 text-xs font-bold border inline-flex items-center gap-2 cursor-pointer transition-all"
            style={{
              background: mastered ? 'var(--teal)' : 'var(--bg-elevated)',
              color: mastered ? '#fff' : 'var(--ink)',
              borderColor: mastered ? 'var(--teal)' : 'var(--border-strong)',
            }}
          >
            <Check size={14} /> {mastered ? 'Mastered ✓' : 'Mark as Mastered'}
          </button>
        </div>

        {/* 1. Why it matters (clickable glossary words!) */}
        <section className="space-y-2">
          <div className="pp-eyebrow">1 · Why This Matters (Plain English)</div>
          <p className="text-[1.02rem] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            <RichLessonParagraph text={lesson.whyItMatters} />
          </p>
          <p className="text-xs font-code" style={{ color: 'var(--ink-muted)' }}>
            Tip: Click any dotted-underlined word to open its full A-B-C background drawer.
          </p>
        </section>

        {/* 2. Mental Model SVG Flow */}
        <section className="rounded-2xl p-5 border space-y-4" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
          <div className="pp-eyebrow">2 · Visual Mental Model</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {lesson.mentalModel.steps.map((st, idx) => (
              <div
                key={st.label}
                className="rounded-xl p-3.5 border text-center"
                style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border)' }}
              >
                <div className="text-[0.66rem] font-code mb-1" style={{ color: 'var(--accent-ink)' }}>0{idx + 1}</div>
                <div className="font-extrabold text-sm">{st.label}</div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>{st.sub}</div>
              </div>
            ))}
          </div>
          <p className="text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>{lesson.mentalModel.caption}</p>
        </section>

        {/* 3. Line-by-Line Code X-Ray */}
        {lesson.codeXRay.length > 0 && (
          <section className="space-y-2.5">
            <div className="pp-eyebrow">3 · Line-by-Line Code X-Ray</div>
            <CodeXRay title={lesson.codeTitle} lines={lesson.codeXRay} lang={lesson.codeLang} />
          </section>
        )}

        {/* 4. OS Commands if applicable */}
        {lesson.osCommands && (
          <section className="pp-surface-dark p-5 !rounded-2xl space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-code uppercase tracking-wider text-teal-300">Setup Commands by OS</div>
              <div className="flex rounded-full bg-white/10 p-0.5 text-xs font-code">
                {(['windows', 'macos', 'linux'] as const).map((os) => (
                  <button
                    key={os}
                    type="button"
                    onClick={() => setOsTab(os)}
                    className={`px-3 py-1 rounded-full cursor-pointer capitalize ${osTab === os ? 'bg-white text-slate-900 font-bold' : 'text-slate-300'}`}
                  >
                    {os}
                  </button>
                ))}
              </div>
            </div>
            <pre className="text-xs font-code text-slate-100 bg-black/25 p-3.5 rounded-xl overflow-x-auto whitespace-pre-wrap leading-relaxed">
              {lesson.osCommands[osTab]}
            </pre>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(lesson.osCommands![osTab]);
                setCopiedOs(true);
                setTimeout(() => setCopiedOs(false), 1200);
              }}
              className="pp-pill-light !py-1.5 !px-3.5 !text-xs"
            >
              {copiedOs ? <><Check size={12} /> Copied</> : <><Copy size={12} /> Copy {osTab} command</>}
            </button>
          </section>
        )}

        {/* 5. Live Concept Visualizer */}
        {lesson.visualizer === 'sql-join' && <SqlJoinVisualizer />}
        {lesson.visualizer === 'python-trace' && <PythonTracer />}
        {lesson.visualizer === 'vram-bar' && <VramBarVisualizer />}
        {lesson.visualizer === 'http-packet' && <HttpPacketVisualizer />}
        {lesson.visualizer === 'prompt-anatomy' && <PromptAnatomyVisualizer />}
        {lesson.visualizer === 'owasp-matrix' && <OwaspMatrixVisualizer />}

        {/* 6. Practice Steps */}
        <section className="space-y-2.5">
          <div className="pp-eyebrow">Practice It Yourself</div>
          <ol className="space-y-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {lesson.stepsToPractice.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="font-code font-bold shrink-0" style={{ color: 'var(--teal)' }}>0{i + 1}.</span>
                <span><RichLessonParagraph text={s} /></span>
              </li>
            ))}
          </ol>
        </section>

        {/* 7. Quiz */}
        <section className="space-y-3">
          <div className="pp-eyebrow">Quick Mastery Check</div>
          {lesson.quiz.map((q, qi) => {
            const picked = quizChoice[qi];
            return (
              <div key={qi} className="rounded-2xl p-4 border space-y-3" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
                <p className="text-sm font-semibold">{qi + 1}. {q.q}</p>
                <div className="flex flex-wrap gap-2">
                  {q.options.map((opt, oi) => {
                    const isPicked = picked === oi;
                    const isRight = oi === q.correct;
                    return (
                      <button
                        key={oi}
                        type="button"
                        onClick={() => setQuizChoice((prev) => ({ ...prev, [qi]: oi }))}
                        className="rounded-full px-3.5 py-1.5 text-xs font-semibold border cursor-pointer transition-all"
                        style={{
                          background: isPicked ? (isRight ? 'var(--teal)' : '#BE123C') : 'var(--bg-elevated)',
                          color: isPicked ? '#fff' : 'var(--ink)',
                          borderColor: isPicked ? 'transparent' : 'var(--border-strong)',
                        }}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {picked !== undefined && (
                  <p className="text-xs leading-relaxed" style={{ color: picked === q.correct ? 'var(--teal)' : '#BE123C' }}>
                    <strong>{picked === q.correct ? 'Correct!' : 'Review:'}</strong> {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </section>

        {/* 8. Computer Doctor Bug Box */}
        <section id="bugs" className="space-y-3">
          <h2 className="text-lg font-extrabold flex items-center gap-2">
            <Bug size={18} style={{ color: 'var(--accent)' }} /> Stuck? Common Bugs &amp; Fixes
          </h2>
          {lesson.bugs.map((b) => (
            <div key={b.error} className="rounded-2xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-3" style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}>
              <div className="space-y-1 text-xs">
                <div className="font-code font-bold" style={{ color: '#BE123C' }}>{b.error}</div>
                <div style={{ color: 'var(--ink-secondary)' }}><strong>Why:</strong> {b.cause}</div>
                <div style={{ color: 'var(--teal)' }}><strong>Fix:</strong> {b.fix}</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  addBug({ error: b.error, cause: b.cause, fix: b.fix, lessonSlug: lesson.slug });
                  setSavedBug(b.error);
                }}
                className="pp-pill-ghost !py-1.5 !px-3 !text-[0.72rem] shrink-0 self-start sm:self-center"
              >
                {savedBug === b.error ? 'Saved ✓' : '+ Bug Log'}
              </button>
            </div>
          ))}
        </section>

        {/* Printable Cheatsheet Takeaways */}
        <section className="rounded-2xl p-5 border space-y-2" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="pp-eyebrow">1-Page Printable Summary</div>
            <div className="flex gap-2 no-print">
              <button type="button" onClick={() => setShowNotes((v) => !v)} className="pp-pill-ghost !py-1 !px-3 !text-xs">
                <NotebookPen size={12} /> Notes
              </button>
              <button type="button" onClick={() => window.print()} className="pp-pill-ghost !py-1 !px-3 !text-xs">
                <Printer size={12} /> Print PDF
              </button>
            </div>
          </div>
          <ul className="list-disc pl-5 space-y-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
            {lesson.cheatsheetPoints.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
          {showNotes && (
            <textarea
              value={note}
              onChange={(e) => {
                setNote(e.target.value);
                saveLessonNote(lesson.slug, e.target.value);
              }}
              rows={3}
              placeholder="Write your own notes here (auto-saved)..."
              className="w-full mt-2 rounded-xl border p-3 text-sm outline-none no-print"
              style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
            />
          )}
        </section>

        {/* Footer links */}
        <div className="pt-5 border-t flex flex-wrap items-center justify-between gap-3 no-print" style={{ borderColor: 'var(--border)' }}>
          {prev ? (
            <a href={`${baseClean}/tracks/${prev.slug}`} className="pp-pill-ghost !text-xs">
              <ChevronLeft size={14} /> {prev.title}
            </a>
          ) : (
            <a href={`${baseClean}/tracks`} className="pp-pill-ghost !text-xs">
              <ChevronLeft size={14} /> All 9 Tracks
            </a>
          )}
          <a href={lesson.deepDive.url} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold hover:underline inline-flex items-center gap-1" style={{ color: 'var(--teal)' }}>
            {lesson.deepDive.label} <ExternalLink size={12} />
          </a>
          {next ? (
            <a href={`${baseClean}/tracks/${next.slug}`} className="pp-pill-primary !text-xs">
              Next: {next.title} <ChevronRight size={14} />
            </a>
          ) : (
            <a href={`${baseClean}/dashboard`} className="pp-pill-primary !text-xs">
              Open Mission Control <ChevronRight size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
