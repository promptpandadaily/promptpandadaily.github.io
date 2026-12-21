import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { TRACKS, LESSONS, LENSES, type LensTag } from '@/data/curriculum';
import { PYTHON_LESSONS } from '@/data/python-course';
import { SQL_LESSONS } from '@/data/sql-course';

export default function TracksExplorer({ baseUrl }: { baseUrl: string }) {
  const [lens, setLens] = useState<LensTag>('all');
  const baseClean = (baseUrl || '/').replace(/\/+$/, '');
  const visible = TRACKS.filter((t) => lens === 'all' || t.lenses.includes(lens));
  const activeLens = LENSES.find((l) => l.id === lens)!;

  return (
    <div className="space-y-8">
      {/* Lens Filter Pills */}
      <div className="space-y-2.5">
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
        <p className="text-sm" style={{ color: 'var(--ink-muted)' }}>
          Showing <strong>{visible.length}</strong> tracks · {activeLens.desc}
        </p>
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

              {/* Flagship 12-lesson Python & SQL Hubs inside Track 1 */}
              {t.id === 'track-1' && (
                <div className="grid md:grid-cols-2 gap-4">
                  <a
                    href={`${baseClean}/courses/python-mastery`}
                    className="pp-surface-dark p-5 sm:p-6 !rounded-2xl flex flex-col justify-between gap-4 transition-transform hover:-translate-y-0.5 block"
                  >
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 text-[0.68rem] font-code uppercase tracking-wider text-teal-300">
                        <Sparkles size={12} /> Full Course Live · {PYTHON_LESSONS.length} Real Lessons
                      </div>
                      <h3 className="text-xl font-extrabold text-white">Course 1.1: Python Mastery</h3>
                      <p className="text-xs sm:text-sm text-slate-300">
                        From print() to OOP, files, pytest &amp; APIs — Code X-Ray, quizzes &amp; Harvard CS50P aligned.
                      </p>
                    </div>
                    <span className="pp-pill-light !text-xs self-start">
                      Open Python Course <ArrowRight size={14} />
                    </span>
                  </a>
                  <a
                    href={`${baseClean}/courses/sql-mastery`}
                    className="pp-surface-dark p-5 sm:p-6 !rounded-2xl flex flex-col justify-between gap-4 transition-transform hover:-translate-y-0.5 block"
                  >
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 text-[0.68rem] font-code uppercase tracking-wider text-teal-300">
                        <Sparkles size={12} /> Full Course Live · {SQL_LESSONS.length} Real Lessons
                      </div>
                      <h3 className="text-xl font-extrabold text-white">Course 1.3: SQL &amp; Databases</h3>
                      <p className="text-xs sm:text-sm text-slate-300">
                        SELECT to Live JOINs, CTEs, Window Functions, Indexes &amp; SQLi defense — CS50SQL aligned.
                      </p>
                    </div>
                    <span className="pp-pill-light !text-xs self-start">
                      Open SQL Course <ArrowRight size={14} />
                    </span>
                  </a>
                </div>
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
    </div>
  );
}
