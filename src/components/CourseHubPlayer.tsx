import { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Bug, BookOpen, Eye, EyeOff, NotebookPen, Printer, ExternalLink } from 'lucide-react';
import type { CourseHubConfig } from '@/data/course-types';
import { COURSE_COMPANIONS } from '@/data/course-companions';
import { FREE_LIBRARY } from '@/data/library';
import { findGlossaryTerm } from '@/data/glossary';
import CodeXRay from './CodeXRay';
import SqlJoinVisualizer from './SqlJoinVisualizer';
import PythonTracer from './PythonTracer';
import LoopVisualizer from './LoopVisualizer';
import { VramBarVisualizer, HttpPacketVisualizer, PromptAnatomyVisualizer, OwaspMatrixVisualizer } from './InteractiveVisualizers';
import { RichLessonParagraph, TermButton } from './InlineConceptText';
import { FormattedText } from './FormattedText';
import { loadProgress, toggleMastered, addBug, saveLessonNote } from '@/lib/progress';

export default function CourseHubPlayer({ config, baseUrl }: { config: CourseHubConfig; baseUrl: string }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [mastered, setMastered] = useState<string[]>([]);
  const [showSolution, setShowSolution] = useState(false);
  const [quizChoice, setQuizChoice] = useState<Record<number, number>>({});
  const [savedBug, setSavedBug] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [showNotes, setShowNotes] = useState(false);

  const lesson = config.lessons[activeIdx];
  const isDone = mastered.includes(lesson.slug);
  const doneCount = config.lessons.filter((l) => mastered.includes(l.slug)).length;
  const pct = Math.round((doneCount / config.lessons.length) * 100);
  const baseClean = (baseUrl || '/').replace(/\/+$/, '');
  const companion = COURSE_COMPANIONS[config.id];
  const courseBooks = FREE_LIBRARY.filter((b) => b.courseIds.includes(config.id));

  useEffect(() => {
    const p = loadProgress();
    setMastered(p.mastered);
    if (typeof window !== 'undefined' && window.location.hash) {
      const target = window.location.hash.slice(1);
      const foundIdx = config.lessons.findIndex((l) => l.slug === target);
      if (foundIdx >= 0) setActiveIdx(foundIdx);
    }
    const sync = (e: Event) => {
      const st = (e as CustomEvent).detail;
      if (st?.mastered) setMastered(st.mastered);
    };
    window.addEventListener('pp-progress-change', sync);
    return () => window.removeEventListener('pp-progress-change', sync);
  }, [config.lessons]);

  useEffect(() => {
    setShowSolution(false);
    setQuizChoice({});
    setSavedBug(null);
    const p = loadProgress();
    setNote(p.notes[lesson.slug] || '');
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${lesson.slug}`);
    }
  }, [activeIdx, lesson.slug]);

  const selectLesson = (idx: number) => {
    setActiveIdx(idx);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start min-w-0">
      <aside className="lg:col-span-4 min-w-0 w-full pp-card p-4 sm:p-5 space-y-4 lg:sticky lg:top-24 no-print">
        <div>
          <div className="pp-eyebrow">{config.trackLabel}</div>
          <h2 className="text-xl font-extrabold mt-0.5">{config.title}</h2>
          <p className="text-xs mt-1" style={{ color: 'var(--ink-muted)' }}>{config.subtitle}</p>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-code">
            <span style={{ color: 'var(--ink-secondary)' }}>Course Progress</span>
            <strong style={{ color: 'var(--teal)' }}>{doneCount} / {config.lessons.length} · {pct}%</strong>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--bg-soft)' }}>
            <div className="h-full transition-all duration-300" style={{ width: `${pct}%`, background: 'var(--teal)' }} />
          </div>
        </div>

        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
          {config.modules.map((mod) => (
            <div key={mod.num} className="space-y-1">
              <div className="text-[0.7rem] font-code uppercase tracking-wider px-2 pt-1" style={{ color: 'var(--ink-muted)' }}>
                {mod.title}
              </div>
              {config.lessons.filter((l) => l.moduleNum === mod.num).map((l) => {
                const idx = config.lessons.findIndex((x) => x.slug === l.slug);
                const active = idx === activeIdx;
                const done = mastered.includes(l.slug);
                return (
                  <button
                    key={l.slug}
                    type="button"
                    onClick={() => selectLesson(idx)}
                    className="w-full text-left flex items-start gap-2.5 px-2.5 py-2 rounded-xl text-xs transition-all cursor-pointer"
                    style={{
                      background: active ? 'var(--accent-soft)' : 'transparent',
                      color: active ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                      fontWeight: active ? 700 : 500,
                    }}
                  >
                    <span
                      className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[0.6rem]"
                      style={{
                        borderColor: done ? 'var(--teal)' : active ? 'var(--accent)' : 'var(--border-strong)',
                        background: done ? 'var(--teal)' : 'transparent',
                        color: done ? '#fff' : 'transparent',
                      }}
                    >
                      ✓
                    </span>
                    <span className="leading-snug">{l.lessonNum}. {l.title}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </aside>

      <article className="lg:col-span-8 min-w-0 w-full space-y-6">
        <div className="pp-card p-5 sm:p-8 space-y-6 min-w-0 overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b" style={{ borderColor: 'var(--border)' }}>
            <div className="space-y-2 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="pp-badge">{lesson.module}</span>
                <span className="pp-badge pp-badge-teal">{lesson.certTag}</span>
                <span className="text-xs font-code" style={{ color: 'var(--ink-muted)' }}>{lesson.duration}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold">
                Lesson {lesson.lessonNum}: {lesson.title}
              </h1>
              <p className="text-sm sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                <FormattedText text={lesson.summary} />
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const st = toggleMastered(lesson.slug);
                setMastered(st.mastered);
              }}
              className="shrink-0 self-start rounded-full px-4 py-2 text-xs font-bold border inline-flex items-center gap-2 cursor-pointer transition-all"
              style={{
                background: isDone ? 'var(--teal)' : 'var(--bg-elevated)',
                color: isDone ? '#fff' : 'var(--ink)',
                borderColor: isDone ? 'var(--teal)' : 'var(--border-strong)',
              }}
            >
              <Check size={14} /> {isDone ? 'Mastered' : 'Mark as Mastered'}
            </button>
          </div>

          <div className="rounded-2xl p-4 border space-y-2" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
            <div className="text-[0.7rem] font-code uppercase tracking-wider flex items-center gap-1.5" style={{ color: 'var(--accent-ink)' }}>
              <BookOpen size={13} /> Click any word below for its A-B-C background
            </div>
            <div className="flex flex-wrap gap-2">
              {lesson.glossaryIds.map((gid) => {
                const term = findGlossaryTerm(gid);
                if (!term) return null;
                return (
                  <span key={gid} className="rounded-full border px-3 py-1 text-xs" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-strong)' }}>
                    <TermButton id={gid}>{term.term}</TermButton>
                  </span>
                );
              })}
            </div>
          </div>

          <div className="space-y-5">
            {lesson.concepts.map((c) => (
              <section key={c.heading} className="space-y-2">
                <h2 className="text-lg font-extrabold">{c.heading}</h2>
                <p className="text-[0.98rem] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  <RichLessonParagraph text={c.body} />
                </p>
              </section>
            ))}
          </div>

          <CodeXRay title={lesson.codeTitle} lines={lesson.codeXRay} lang={lesson.codeLang} />

          <div className="rounded-xl p-4 border font-code text-xs overflow-x-auto" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
            <div className="text-[0.68rem] uppercase tracking-wider mb-1" style={{ color: 'var(--teal)' }}>
              Expected Output
            </div>
            <pre className="whitespace-pre-wrap" style={{ color: 'var(--ink)' }}>{lesson.expectedOutput}</pre>
          </div>

          {lesson.visualizer === 'sql-join' && <SqlJoinVisualizer />}
          {lesson.visualizer === 'python-trace' && <PythonTracer />}
          {lesson.visualizer === 'loop' && <LoopVisualizer baseUrl={baseUrl} />}
          {lesson.visualizer === 'prompt-anatomy' && <PromptAnatomyVisualizer />}
          {lesson.visualizer === 'http-packet' && <HttpPacketVisualizer />}
          {lesson.visualizer === 'vram-bar' && <VramBarVisualizer />}
          {lesson.visualizer === 'owasp-matrix' && <OwaspMatrixVisualizer />}

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl px-4 py-3 border text-xs" style={{ background: 'var(--accent-soft)', borderColor: 'rgba(109,93,246,0.25)' }}>
            <span style={{ color: 'var(--ink)' }}>
              <strong>{config.playgroundCta || 'Want to test code right here with zero install?'}</strong> Open Code Studio or paste errors in Output Decoder.
            </span>
            <div className="flex gap-2">
              <a href={`${baseClean}/playground`} className="pp-pill-primary !py-1.5 !px-3.5 !text-xs">Code Studio →</a>
              <a href={`${baseClean}/output-decoder`} className="pp-pill-ghost !py-1.5 !px-3 !text-xs">Decoder</a>
            </div>
          </div>

          <div className="rounded-2xl p-5 border space-y-3" style={{ borderColor: 'var(--border-strong)', background: 'var(--bg-elevated)' }}>
            <div className="pp-eyebrow">Practice Challenge · Do It Yourself</div>
            <p className="text-sm font-medium leading-relaxed" style={{ color: 'var(--ink)' }}>
              <FormattedText text={lesson.tryIt.task} />
            </p>
            <pre className="pp-surface-dark !rounded-xl p-3.5 text-xs font-code overflow-x-auto leading-relaxed">
              {lesson.tryIt.starter}
            </pre>
            <button type="button" onClick={() => setShowSolution((v) => !v)} className="pp-pill-ghost !py-1.5 !px-3.5 !text-xs">
              {showSolution ? <><EyeOff size={13} /> Hide Solution</> : <><Eye size={13} /> Reveal Solution</>}
            </button>
            {showSolution && (
              <div className="space-y-2 pt-1">
                <pre className="rounded-xl p-3.5 text-xs font-code overflow-x-auto border" style={{ background: 'var(--teal-soft)', borderColor: 'var(--teal)', color: 'var(--ink)' }}>
                  {lesson.tryIt.solution}
                </pre>
                <p className="text-xs" style={{ color: 'var(--ink-muted)' }}><FormattedText text={lesson.tryIt.note} /></p>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-extrabold">Quick Mastery Check</h2>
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
                      <strong>{picked === q.correct ? 'Spot on!' : 'Not quite —'}</strong> <FormattedText text={q.explanation} />
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-extrabold flex items-center gap-2">
              <Bug size={18} style={{ color: 'var(--accent)' }} /> Stuck? Common Bugs &amp; Fixes
            </h2>
            {lesson.bugs.map((b) => (
              <div key={b.error} className="rounded-2xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-3" style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}>
                <div className="space-y-1 text-xs">
                  <div className="font-code font-bold" style={{ color: '#BE123C' }}>{b.error}</div>
                  <div style={{ color: 'var(--ink-secondary)' }}><strong>Why:</strong> <FormattedText text={b.cause} /></div>
                  <div style={{ color: 'var(--teal)' }}><strong>Fix:</strong> <FormattedText text={b.fix} /></div>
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
          </div>

          <div className="space-y-3 no-print">
            {companion && (
              <div className="rounded-2xl p-4 border space-y-2 text-xs" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
                <div className="font-code uppercase tracking-wider font-bold" style={{ color: 'var(--teal)' }}>
                  Verified Free Extra Practice &amp; Books (Optional)
                </div>
                <p style={{ color: 'var(--ink-secondary)' }}>{companion.auditNote}</p>
                <div className="flex flex-wrap gap-2 pt-0.5">
                  {companion.fccUrl && companion.fccLabel && (
                    <a href={companion.fccUrl} target="_blank" rel="noopener noreferrer" className="pp-pill-ghost !py-1.5 !px-3 !text-[0.7rem]">
                      {companion.fccLabel} <ExternalLink size={11} />
                    </a>
                  )}
                  <a
                    href={companion.booksUrl.startsWith('/') ? `${baseClean}${companion.booksUrl}` : companion.booksUrl}
                    target={companion.booksUrl.startsWith('/') ? undefined : '_blank'}
                    rel={companion.booksUrl.startsWith('/') ? undefined : 'noopener noreferrer'}
                    className="pp-pill-ghost !py-1.5 !px-3 !text-[0.7rem]"
                  >
                    {companion.booksLabel} {companion.booksUrl.startsWith('/') ? '→' : <ExternalLink size={11} />}
                  </a>
                </div>
              </div>
            )}
            {courseBooks.length > 0 && (
              <div className="rounded-2xl p-4 border space-y-3 text-xs" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border)' }}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-code uppercase tracking-wider font-bold flex items-center gap-1.5" style={{ color: 'var(--accent-ink)' }}>
                    <BookOpen size={13} /> To Read &amp; Verify Sources (100% Free &amp; Legal)
                  </div>
                  <a href={`${baseClean}/library`} className="font-code font-bold hover:underline" style={{ color: 'var(--teal)' }}>
                    Full Library (32) →
                  </a>
                </div>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {courseBooks.map((bk) => (
                    <a
                      key={bk.id}
                      href={bk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl p-3 border flex flex-col justify-between gap-1.5 transition-colors hover:opacity-90"
                      style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}
                    >
                      <div className="space-y-0.5">
                        <div className="font-bold flex items-center justify-between gap-1.5" style={{ color: 'var(--ink)' }}>
                          <span>{bk.title}</span>
                          <ExternalLink size={11} className="shrink-0 opacity-70" />
                        </div>
                        <div className="text-[0.68rem] font-code" style={{ color: 'var(--ink-muted)' }}>
                          {bk.author} · {bk.license}
                        </div>
                        <p className="text-[0.72rem] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                          <strong>Verifies:</strong> {bk.verifies}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setShowNotes((v) => !v)} className="pp-pill-ghost !py-1.5 !px-3.5 !text-xs">
                <NotebookPen size={13} /> {showNotes ? 'Hide Notes' : 'Personal Notes'}
              </button>
              <button type="button" onClick={() => window.print()} className="pp-pill-ghost !py-1.5 !px-3.5 !text-xs">
                <Printer size={13} /> Print Cheatsheet
              </button>
            </div>
            {showNotes && (
              <textarea
                value={note}
                onChange={(e) => {
                  setNote(e.target.value);
                  saveLessonNote(lesson.slug, e.target.value);
                }}
                rows={4}
                placeholder="Write your notes here — auto-saved to your browser..."
                className="w-full rounded-xl border p-3 text-sm outline-none"
                style={{ background: 'var(--bg-soft)', borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
              />
            )}
          </div>

          <div className="pt-5 border-t flex flex-wrap items-center justify-between gap-3 no-print" style={{ borderColor: 'var(--border)' }}>
            {activeIdx > 0 ? (
              <button type="button" onClick={() => selectLesson(activeIdx - 1)} className="pp-pill-ghost !text-xs">
                <ChevronLeft size={14} /> Lesson {config.lessons[activeIdx - 1].lessonNum}
              </button>
            ) : (
              <a href={`${baseClean}/tracks`} className="pp-pill-ghost !text-xs">
                <ChevronLeft size={14} /> All Tracks
              </a>
            )}
            {activeIdx < config.lessons.length - 1 ? (
              <button
                type="button"
                onClick={() => {
                  if (!isDone) {
                    const st = toggleMastered(lesson.slug);
                    setMastered(st.mastered);
                  }
                  selectLesson(activeIdx + 1);
                }}
                className="pp-pill-primary !text-xs"
              >
                Complete &amp; Next: Lesson {config.lessons[activeIdx + 1].lessonNum} <ChevronRight size={14} />
              </button>
            ) : (
              <a href={`${baseClean}${config.nextHref}`} className="pp-pill-primary !text-xs">
                {config.nextLabel} <ChevronRight size={14} />
              </a>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
