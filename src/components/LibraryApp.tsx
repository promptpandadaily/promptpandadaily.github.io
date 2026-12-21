import { useMemo, useState } from 'react';
import { BookOpen, ExternalLink, Search, ShieldCheck } from 'lucide-react';
import { FREE_LIBRARY, LIBRARY_CATEGORIES } from '@/data/library';

export default function LibraryApp() {
  const [cat, setCat] = useState<string>('All');
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return FREE_LIBRARY.filter((b) => {
      if (cat !== 'All' && b.category !== cat) return false;
      if (!query) return true;
      return `${b.title} ${b.author} ${b.category} ${b.whyRead} ${b.verifies} ${b.license}`.toLowerCase().includes(query);
    });
  }, [cat, q]);

  return (
    <div className="space-y-6">
      {/* Legal & Verification Promise */}
      <div className="pp-surface-dark p-6 !rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-xs font-code uppercase tracking-wider text-teal-300 flex items-center gap-1.5">
            <ShieldCheck size={14} /> 100% Legal · Free &amp; Open-Source Only · Zero Pirated PDFs
          </div>
          <p className="text-sm text-slate-200 leading-relaxed">
            Every book and official handbook below is published legally free by its author, university, or open-source foundation. Cross-check any Prompt Panda lesson straight against these primary sources — or search thousands more inside <strong>free-programming-books</strong>.
          </p>
        </div>
        <a
          href="https://ebookfoundation.github.io/free-programming-books-search/"
          target="_blank"
          rel="noopener noreferrer"
          className="pp-pill-light !text-xs shrink-0 self-start md:self-center"
        >
          Search 1,000+ Legal Books <ExternalLink size={12} />
        </a>
      </div>

      {/* Search Bar */}
      <div className="pp-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-1 rounded-xl border px-3.5 py-2" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border-strong)' }}>
          <Search size={16} style={{ color: 'var(--accent)' }} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search books: Think Python, Eloquent JS, Pro Git, OSTEP, ISLP, OWASP, Rust..."
            className="w-full bg-transparent outline-none text-sm"
            style={{ color: 'var(--ink)' }}
          />
        </div>
        <span className="text-xs font-code shrink-0" style={{ color: 'var(--ink-muted)' }}>
          {filtered.length} of {FREE_LIBRARY.length} books
        </span>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {LIBRARY_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className="rounded-full px-3.5 py-1.5 text-xs font-bold border cursor-pointer transition-colors"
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

      {/* Book Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((b) => (
          <article key={b.id} id={b.id} className="pp-card p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="pp-badge !text-[0.6rem]">{b.category}</span>
                <span className="text-[0.65rem] font-code" style={{ color: 'var(--teal)' }}>{b.format}</span>
              </div>
              <h2 className="text-lg font-extrabold leading-snug">{b.title}</h2>
              <div className="text-xs font-code" style={{ color: 'var(--ink-muted)' }}>By {b.author}</div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>{b.whyRead}</p>
              <div className="rounded-xl p-2.5 border text-[0.72rem]" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}>
                <strong style={{ color: 'var(--ink)' }}>Verifies:</strong> {b.verifies}
              </div>
            </div>

            <div className="pt-3 border-t flex items-center justify-between gap-2" style={{ borderColor: 'var(--border)' }}>
              <span className="text-[0.65rem] font-code truncate" style={{ color: 'var(--ink-muted)' }}>
                {b.license}
              </span>
              <a
                href={b.url}
                target="_blank"
                rel="noopener noreferrer"
                className="pp-pill-primary !py-1.5 !px-3.5 !text-[0.72rem] shrink-0"
              >
                <BookOpen size={11} /> Read Free <ExternalLink size={10} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
