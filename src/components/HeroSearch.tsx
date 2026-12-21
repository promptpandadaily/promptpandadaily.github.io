import { useMemo, useState } from 'react';
import { Search, ArrowRight, Zap } from 'lucide-react';
import { runInstantSearch, type SearchDoc } from '@/lib/search';

function joinBase(baseUrl: string, path: string): string {
  const cleanBase = (baseUrl || '/').replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return cleanBase ? `${cleanBase}${cleanPath}` : cleanPath;
}

export default function HeroSearch({ baseUrl }: { baseUrl: string }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  const { results, elapsedMs } = useMemo(() => {
    if (!query.trim()) return { results: [] as SearchDoc[], elapsedMs: 0 };
    const t0 = typeof performance !== 'undefined' ? performance.now() : 0;
    const found = runInstantSearch(query, 8);
    const t1 = typeof performance !== 'undefined' ? performance.now() : 0;
    return { results: found, elapsedMs: Math.max(0.1, Number((t1 - t0).toFixed(1))) };
  }, [query]);

  const openItem = (item: SearchDoc) => {
    if (item.category === 'Term' && item.termId) {
      window.dispatchEvent(new CustomEvent('pp-open-term', { detail: item.termId }));
    } else {
      window.location.href = joinBase(baseUrl, item.href);
    }
  };

  return (
    <div className="w-full">
      <div
        className="flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 transition-shadow focus-within:ring-2"
        style={{
          background: 'var(--bg-elevated)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-sm)',
          '--tw-ring-color': 'var(--accent)',
        } as React.CSSProperties}
      >
        <Search size={18} className="shrink-0" style={{ color: 'var(--accent)' }} />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setActive((i) => Math.min(i + 1, Math.max(results.length - 1, 0)));
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setActive((i) => Math.max(i - 1, 0));
            } else if (e.key === 'Enter' && results[active]) {
              openItem(results[active]);
            }
          }}
          placeholder="Search Python, shell, SQL JOIN, VRAM..."
          aria-label="Search Prompt Panda instantly"
          className="w-full bg-transparent outline-none text-[0.95rem] min-w-0"
          style={{ color: 'var(--ink)' }}
        />
        {query.trim() ? (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="text-xs font-code px-2.5 py-1 rounded-full shrink-0 cursor-pointer"
            style={{ background: 'var(--bg-soft)', color: 'var(--ink-secondary)' }}
          >
            Clear
          </button>
        ) : (
          <span
            className="hidden sm:inline-flex items-center gap-1 text-[0.7rem] font-code px-2.5 py-1 rounded-full shrink-0"
            style={{ background: 'var(--teal-soft)', color: 'var(--teal)' }}
          >
            <Zap size={11} /> instant
          </span>
        )}
      </div>

      {query.trim() && (
        <div
          className="mt-2.5 rounded-2xl border overflow-hidden"
          style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-strong)', boxShadow: 'var(--shadow-md)' }}
        >
          <div
            className="flex items-center justify-between px-4 py-2 text-[0.7rem] font-code border-b"
            style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
          >
            <span>{results.length} matches</span>
            <span style={{ color: 'var(--teal)' }}>{elapsedMs} ms · zero server lag</span>
          </div>
          {results.length === 0 ? (
            <div className="px-4 py-5 text-sm" style={{ color: 'var(--ink-muted)' }}>
              No match for <strong>"{query}"</strong>. Try <code>shell</code>, <code>python</code>, <code>join</code>, <code>path</code>, or <code>cyber</code>.
            </div>
          ) : (
            <ul>
              {results.map((r, i) => (
                <li key={r.id} className="border-b last:border-b-0" style={{ borderColor: 'var(--border)' }}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onClick={() => openItem(r)}
                    className="w-full text-left flex items-center justify-between gap-3 px-4 py-3 transition-colors cursor-pointer"
                    style={{ background: i === active ? 'var(--accent-soft)' : 'transparent' }}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-sm" style={{ color: 'var(--ink)' }}>
                          {r.title}
                        </span>
                        <span className="pp-badge !text-[0.64rem]">{r.category}</span>
                      </div>
                      <p className="text-xs mt-0.5 line-clamp-1" style={{ color: 'var(--ink-muted)' }}>
                        {r.summary}
                      </p>
                    </div>
                    <ArrowRight size={14} className="shrink-0" style={{ color: 'var(--teal)' }} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
