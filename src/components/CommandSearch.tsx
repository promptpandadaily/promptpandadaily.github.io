import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { runInstantSearch, type SearchDoc } from '@/lib/search';

function joinBase(baseUrl: string, path: string): string {
  const cleanBase = (baseUrl || '/').replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return cleanBase ? `${cleanBase}${cleanPath}` : cleanPath;
}

const STARTERS = ['shell', 'python', 'sql join', 'path', 'vram', 'owasp', 'fde', 'cs50'];

export default function CommandSearch({ baseUrl }: { baseUrl: string }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results: SearchDoc[] = useMemo(() => {
    if (!query.trim()) return [];
    return runInstantSearch(query, 10);
  }, [query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const onCustom = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('pp-open-search', onCustom);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pp-open-search', onCustom);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
      setActive(0);
    } else {
      setQuery('');
    }
  }, [open]);

  if (!open) return null;

  const activateItem = (item: SearchDoc) => {
    setOpen(false);
    if (item.category === 'Term' && item.termId) {
      window.dispatchEvent(new CustomEvent('pp-open-term', { detail: item.termId }));
    } else {
      window.location.href = joinBase(baseUrl, item.href);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, Math.max(results.length - 1, 0)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && results[active]) {
      e.preventDefault();
      activateItem(results[active]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4"
      style={{ background: 'rgba(11, 16, 32, 0.58)', backdropFilter: 'blur(6px)' }}
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border overflow-hidden shadow-2xl"
        style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-strong)' }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Instant search"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b" style={{ borderColor: 'var(--border)' }}>
          <Search size={18} style={{ color: 'var(--accent)' }} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Instant search: shell, Python, SQL JOIN, PATH, VRAM, OWASP..."
            className="w-full bg-transparent outline-none text-[0.98rem]"
            style={{ color: 'var(--ink)' }}
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="p-1 rounded-md opacity-70 hover:opacity-100 cursor-pointer"
            style={{ color: 'var(--ink)' }}
            aria-label="Close search"
          >
            <X size={18} />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-2.5">
          {!query.trim() ? (
            <div className="p-3">
              <div className="text-xs font-code uppercase tracking-wider mb-3" style={{ color: 'var(--ink-muted)' }}>
                Instant Zero-Lag Search · Try One
              </div>
              <div className="flex flex-wrap gap-2">
                {STARTERS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setQuery(s)}
                    className="pp-pill-ghost !py-1.5 !px-3.5 !text-xs font-code"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="p-6 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>
              No exact match for <strong>"{query}"</strong>. Try <code>shell</code>, <code>python</code>, <code>join</code>, <code>terminal</code>, or <code>vram</code>.
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((r, idx) => (
                <li key={r.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(idx)}
                    onClick={() => activateItem(r)}
                    className="w-full text-left flex items-start justify-between gap-3 px-3.5 py-2.5 rounded-xl transition-colors cursor-pointer"
                    style={{ background: idx === active ? 'var(--accent-soft)' : 'transparent' }}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-sm" style={{ color: 'var(--ink)' }}>
                          {r.title}
                        </span>
                        <span className="pp-badge !text-[0.62rem]">{r.category}</span>
                      </div>
                      <p className="text-xs mt-0.5 line-clamp-1" style={{ color: 'var(--ink-muted)' }}>
                        {r.summary}
                      </p>
                    </div>
                    <ArrowRight size={14} className="shrink-0 mt-1" style={{ color: 'var(--teal)' }} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
