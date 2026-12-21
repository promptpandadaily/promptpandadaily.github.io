import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { runInstantSearch, type SearchDoc } from '@/lib/search';

declare global {
  interface Window {
    __ppSearchReady?: boolean;
    __ppPendingSearch?: boolean;
  }
}

function joinBase(baseUrl: string, path: string): string {
  const cleanBase = (baseUrl || '/').replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return cleanBase ? `${cleanBase}${cleanPath}` : cleanPath;
}

const STARTERS = ['shell', 'python', 'sql join', 'path', 'vram', 'owasp', 'fde', 'repos'];

export default function CommandSearch({ baseUrl }: { baseUrl: string }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [isApple, setIsApple] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const results: SearchDoc[] = useMemo(() => {
    if (!query.trim()) return [];
    return runInstantSearch(query, 10);
  }, [query]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
    const p = `${nav.userAgentData?.platform || ''} ${navigator.platform || ''} ${navigator.userAgent || ''}`.toLowerCase();
    setIsApple(/mac|iphone|ipad|ipod/.test(p));

    const onOpen = () => setOpen(true);
    const onToggle = () => setOpen((v) => !v);
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    window.addEventListener('pp-open-search', onOpen);
    window.addEventListener('pp-toggle-search', onToggle);
    document.addEventListener('keydown', onEsc);

    window.__ppSearchReady = true;
    if (window.__ppPendingSearch) {
      window.__ppPendingSearch = false;
      setOpen(true);
    }

    return () => {
      window.__ppSearchReady = false;
      window.removeEventListener('pp-open-search', onOpen);
      window.removeEventListener('pp-toggle-search', onToggle);
      document.removeEventListener('keydown', onEsc);
    };
  }, []);

  useEffect(() => {
    if (open) {
      const id = requestAnimationFrame(() => inputRef.current?.focus());
      setActive(0);
      return () => cancelAnimationFrame(id);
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
      className="fixed inset-0 z-50 flex items-start justify-center pt-[6vh] sm:pt-[10vh] px-3 sm:px-4"
      style={{ background: 'rgba(11, 16, 32, 0.58)', backdropFilter: 'blur(6px)' }}
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border overflow-hidden shadow-2xl"
        style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-strong)', animation: 'pp-fade-up 0.14s ease both' }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Instant search"
      >
        <div className="flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-3 border-b" style={{ borderColor: 'var(--border)' }}>
          <Search size={18} className="shrink-0" style={{ color: 'var(--accent)' }} />
          <input
            ref={inputRef}
            type="search"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            enterKeyHint="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search shell, Python, SQL JOIN, VRAM, repos..."
            className="w-full bg-transparent outline-none text-[16px] min-w-0"
            style={{ color: 'var(--ink)' }}
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="h-9 w-9 inline-flex items-center justify-center rounded-full opacity-80 hover:opacity-100 cursor-pointer shrink-0"
            style={{ color: 'var(--ink)', background: 'var(--bg-soft)' }}
            aria-label="Close search"
          >
            <X size={18} />
          </button>
        </div>

        <div className="max-h-[60dvh] overflow-y-auto overscroll-contain p-2.5">
          {!query.trim() ? (
            <div className="p-2.5 sm:p-3 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[0.7rem] font-code uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                <span>Instant Search · Zero Lag</span>
                <span className="hidden sm:inline">{isApple ? '⌘K · Ctrl+K' : 'Ctrl+K · ⌘K'} or / anytime · Esc closes</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {STARTERS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setQuery(s);
                      inputRef.current?.focus();
                    }}
                    className="pp-pill-ghost !py-2 !px-3.5 !text-xs font-code min-h-[38px]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="p-6 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>
              No exact match for <strong>"{query}"</strong>. Try <code>shell</code>, <code>python</code>, <code>join</code>, <code>repos</code>, or <code>vram</code>.
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((r, idx) => (
                <li key={r.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(idx)}
                    onClick={() => activateItem(r)}
                    className="w-full text-left flex items-start justify-between gap-3 px-3.5 py-3 min-h-[48px] rounded-xl transition-colors cursor-pointer"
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
