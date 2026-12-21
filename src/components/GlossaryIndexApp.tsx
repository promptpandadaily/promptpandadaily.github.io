import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { GLOSSARY, type GlossaryTerm } from '@/data/glossary';
import { FormattedText } from './FormattedText';

const CATEGORIES = ['All', ...Array.from(new Set(GLOSSARY.map((t) => t.category)))];

export default function GlossaryIndexApp() {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');

  const filtered: GlossaryTerm[] = useMemo(() => {
    const query = q.trim().toLowerCase();
    return GLOSSARY.filter((t) => {
      if (cat !== 'All' && t.category !== cat) return false;
      if (!query) return true;
      return `${t.term} ${t.short} ${t.analogy} ${t.background} ${(t.aliases || []).join(' ')}`.toLowerCase().includes(query);
    });
  }, [cat, q]);

  return (
    <div className="space-y-6">
      <div className="pp-card p-4 flex items-center gap-2.5">
        <Search size={18} style={{ color: 'var(--accent)' }} />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search any tech word: Node.js, API, shell, localhost, JSON, SQL..."
          className="w-full bg-transparent outline-none text-sm sm:text-base"
          style={{ color: 'var(--ink)' }}
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className="rounded-full px-3.5 py-1.5 text-xs font-semibold border cursor-pointer"
            style={{
              background: cat === c ? 'var(--ink)' : 'var(--bg-elevated)',
              color: cat === c ? 'var(--bg)' : 'var(--ink-secondary)',
              borderColor: cat === c ? 'var(--ink)' : 'var(--border)',
            }}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('pp-open-term', { detail: t.id }))}
            className="text-left pp-card pp-card-hover p-5 space-y-2 cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-1.5">
              <span className="pp-badge !text-[0.62rem]">{t.category}</span>
              <h2 className="text-lg font-extrabold">{t.term}</h2>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}><FormattedText text={t.short} /></p>
            </div>
            <div className="text-[0.72rem] font-code font-bold pt-2" style={{ color: 'var(--teal)' }}>
              Open full explanation →
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
