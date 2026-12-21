import { useMemo, useState } from 'react';
import { ExternalLink, BookOpen, Sparkles, Compass, CheckCircle2 } from 'lucide-react';
import { RESEARCH_CATEGORIES, SEMINAL_PAPERS, SPECIALIZATION_STAGES } from '@/data/research-papers';
import { FormattedText } from './FormattedText';

export default function ResearchApp() {
  const [cat, setCat] = useState<string>('All');
  const visible = useMemo(
    () => SEMINAL_PAPERS.filter((p) => cat === 'All' || p.category === cat),
    [cat],
  );

  return (
    <div className="space-y-10">
      {/* 3-Stage Honest Specialization Map */}
      <section className="grid md:grid-cols-3 gap-4">
        {SPECIALIZATION_STAGES.map((st, i) => (
          <div key={st.stage} className="pp-card p-6 space-y-2.5 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="text-[0.68rem] font-code font-bold uppercase tracking-wider" style={{ color: i === 0 ? 'var(--teal)' : 'var(--accent-ink)' }}>
                {st.stage}
              </div>
              <p className="text-sm font-bold leading-snug">{st.focus}</p>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                <strong>Cream to master:</strong> {st.whatToMaster}
              </p>
            </div>
            <div className="rounded-xl p-2.5 border text-[0.72rem]" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink-muted)' }}>
              <strong>Skip for now:</strong> {st.skipForNow}
            </div>
          </div>
        ))}
      </section>

      {/* 4-Step Calm Paper Reading Method */}
      <section className="pp-surface-dark p-6 sm:p-8 !rounded-3xl space-y-4">
        <div className="text-xs font-code uppercase tracking-wider text-teal-300 flex items-center gap-1.5">
          <Compass size={14} /> Zero-Fear Research Method
        </div>
        <h2 className="text-2xl font-extrabold text-white">How to Read Any PhD Paper in 15 Minutes</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-slate-200">
          {[
            ['01 · Title + Abstract', 'Read ONLY what problem existed and what changed.'],
            ['02 · Main Diagram', 'One picture explains 80% of the paper’s core idea.'],
            ['03 · Results & Limits', 'Check what it actually beat — and where it still fails!'],
            ['04 · Build a Tiny Demo', 'Code a 20-line toy version to own the idea forever.'],
          ].map(([h, d]) => (
            <div key={h} className="rounded-2xl p-4 bg-white/10 border border-white/10 space-y-1">
              <div className="font-code font-bold text-teal-300">{h}</div>
              <p className="text-slate-300 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Category Filter */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="pp-eyebrow">Only the Cream — Zero 500-Paper Dump</div>
            <h2 className="text-2xl font-extrabold mt-0.5">12 Seminal Papers Explained in Plain English</h2>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {RESEARCH_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className="rounded-full px-3.5 py-1.5 text-xs font-bold border cursor-pointer"
              style={{
                background: cat === c ? 'var(--ink)' : 'var(--bg-elevated)',
                color: cat === c ? 'var(--bg)' : 'var(--ink-secondary)',
                borderColor: cat === c ? 'var(--ink)' : 'var(--border-strong)',
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Paper Cards */}
      <div className="grid md:grid-cols-2 gap-5">
        {visible.map((p) => (
          <article key={p.id} id={p.id} className="pp-card p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="pp-badge">{p.category}</span>
                <span className="text-xs font-code font-bold" style={{ color: 'var(--teal)' }}>{p.year}</span>
              </div>
              <div>
                <h3 className="text-xl font-extrabold leading-snug">{p.title}</h3>
                <div className="text-xs font-code mt-0.5" style={{ color: 'var(--ink-muted)' }}>{p.authors}</div>
              </div>

              <div className="rounded-xl p-3 border text-xs space-y-1" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
                <div className="font-code font-bold uppercase tracking-wider text-[0.65rem]" style={{ color: 'var(--ink-muted)' }}>Problem Before It</div>
                <p style={{ color: 'var(--ink-secondary)' }}><FormattedText text={p.problemBefore} /></p>
              </div>

              <div className="rounded-xl p-3 border text-xs space-y-1" style={{ background: 'var(--accent-soft)', borderColor: 'rgba(109,93,246,0.25)' }}>
                <div className="font-code font-bold uppercase tracking-wider text-[0.65rem] flex items-center gap-1" style={{ color: 'var(--accent-ink)' }}>
                  <Sparkles size={11} /> The 1 Genius Idea
                </div>
                <p style={{ color: 'var(--ink)' }}><FormattedText text={p.geniusIdea} /></p>
              </div>

              <ul className="space-y-1.5 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                {p.takeaways.map((tk) => (
                  <li key={tk} className="flex gap-2">
                    <CheckCircle2 size={13} className="shrink-0 mt-0.5" style={{ color: 'var(--teal)' }} />
                    <span><FormattedText text={tk} /></span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t flex items-center justify-between gap-2" style={{ borderColor: 'var(--border)' }}>
              <span className="text-[0.68rem] font-code" style={{ color: 'var(--ink-muted)' }}>Original source · Free to read</span>
              <a href={p.verifyUrl} target="_blank" rel="noopener noreferrer" className="pp-pill-primary !py-1.5 !px-3.5 !text-xs">
                <BookOpen size={11} /> {p.sourceLabel} <ExternalLink size={10} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
