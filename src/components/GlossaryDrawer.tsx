import { useEffect, useState } from 'react';
import { X, Copy, Check, ArrowRight, Terminal, BookOpen, Sparkles } from 'lucide-react';
import { findGlossaryTerm, GLOSSARY, type GlossaryTerm } from '@/data/glossary';
import { FormattedText } from './FormattedText';

function joinBase(baseUrl: string, path: string): string {
  const cleanBase = (baseUrl || '/').replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return cleanBase ? `${cleanBase}${cleanPath}` : cleanPath;
}

export default function GlossaryDrawer({ baseUrl }: { baseUrl: string }) {
  const [term, setTerm] = useState<GlossaryTerm | null>(null);
  const [osTab, setOsTab] = useState<'unix' | 'windows'>('windows');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const open = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      const found = findGlossaryTerm(detail) || GLOSSARY.find((t) => t.term.toLowerCase() === String(detail).toLowerCase());
      if (found) setTerm(found);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTerm(null);
    };
    window.addEventListener('pp-open-term', open);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pp-open-term', open);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  if (!term) return null;

  const checkCmd = term.howToCheck ? (osTab === 'windows' ? term.howToCheck.windows : term.howToCheck.unix) : '';

  const copy = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      style={{ background: 'rgba(11, 16, 32, 0.5)', backdropFilter: 'blur(4px)' }}
      onClick={() => setTerm(null)}
    >
      <aside
        className="w-full max-w-md h-full overflow-y-auto border-l shadow-2xl p-6 flex flex-col gap-5"
        style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-strong)', animation: 'pp-fade-up 0.22s ease both' }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label={`${term.term} explanation`}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="pp-badge">{term.category}</span>
            <h2 className="text-2xl font-extrabold mt-2">{term.term}</h2>
            {term.aliases && term.aliases.length > 0 && (
              <div className="text-xs font-code mt-1" style={{ color: 'var(--ink-muted)' }}>
                Also called: {term.aliases.join(' · ')}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => setTerm(null)}
            className="h-9 w-9 inline-flex items-center justify-center rounded-full border cursor-pointer shrink-0"
            style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
            aria-label="Close definition drawer"
          >
            <X size={16} />
          </button>
        </div>

        <p className="text-[1.02rem] font-semibold leading-relaxed" style={{ color: 'var(--ink)' }}>
          <FormattedText text={term.short} />
        </p>

        <div className="rounded-2xl p-4 border" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
          <div className="text-xs font-code uppercase tracking-wider mb-1.5 flex items-center gap-1.5" style={{ color: 'var(--teal)' }}>
            <Sparkles size={13} /> Everyday Analogy
          </div>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            <FormattedText text={term.analogy} />
          </p>
        </div>

        <div>
          <div className="text-xs font-code uppercase tracking-wider mb-1.5 flex items-center gap-1.5" style={{ color: 'var(--ink-muted)' }}>
            <BookOpen size={13} /> Full Background (From Zero)
          </div>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            <FormattedText text={term.background} />
          </p>
        </div>

        {term.howToCheck && (
          <div className="pp-surface-dark p-4 !rounded-2xl space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="text-xs font-code uppercase tracking-wider text-teal-300 flex items-center gap-1.5">
                <Terminal size={13} /> {term.howToCheck.label}
              </div>
              <div className="flex rounded-full bg-white/10 p-0.5 text-[0.7rem] font-code">
                <button
                  type="button"
                  onClick={() => setOsTab('windows')}
                  className={`px-2.5 py-0.5 rounded-full cursor-pointer ${osTab === 'windows' ? 'bg-white text-slate-900 font-bold' : 'text-slate-300'}`}
                >
                  Windows
                </button>
                <button
                  type="button"
                  onClick={() => setOsTab('unix')}
                  className={`px-2.5 py-0.5 rounded-full cursor-pointer ${osTab === 'unix' ? 'bg-white text-slate-900 font-bold' : 'text-slate-300'}`}
                >
                  macOS / Linux
                </button>
              </div>
            </div>
            <pre className="text-xs font-code text-slate-100 whitespace-pre-wrap leading-relaxed bg-black/25 p-3 rounded-xl">
              {checkCmd}
            </pre>
            <button
              type="button"
              onClick={() => copy(checkCmd)}
              className="pp-pill-light !py-1.5 !px-3.5 !text-xs"
            >
              {copied ? <><Check size={12} /> Copied!</> : <><Copy size={12} /> Copy command</>}
            </button>
          </div>
        )}

        {term.example && (
          <div>
            <div className="text-xs font-code uppercase tracking-wider mb-1.5" style={{ color: 'var(--ink-muted)' }}>
              Quick Example
            </div>
            <pre
              className="text-xs font-code p-3.5 rounded-xl border overflow-x-auto leading-relaxed"
              style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink)' }}
            >
              {term.example}
            </pre>
          </div>
        )}

        {term.related && term.related.length > 0 && (
          <div>
            <div className="text-xs font-code uppercase tracking-wider mb-2" style={{ color: 'var(--ink-muted)' }}>
              Click Related Concepts Next
            </div>
            <div className="flex flex-wrap gap-2">
              {term.related.map((rid) => {
                const rt = findGlossaryTerm(rid);
                if (!rt) return null;
                return (
                  <button
                    key={rid}
                    type="button"
                    onClick={() => setTerm(rt)}
                    className="pp-pill-ghost !py-1 !px-3 !text-xs"
                  >
                    {rt.term} →
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-auto pt-4 border-t flex flex-wrap gap-2" style={{ borderColor: 'var(--border)' }}>
          {term.learnMoreHref && (
            <a
              href={joinBase(baseUrl, term.learnMoreHref)}
              className="pp-pill-primary !text-xs !py-2.5 !px-4"
              onClick={() => setTerm(null)}
            >
              Open Full Guide <ArrowRight size={13} />
            </a>
          )}
          <a
            href={joinBase(baseUrl, '/output-decoder')}
            className="pp-pill-ghost !text-xs !py-2.5 !px-4"
            onClick={() => setTerm(null)}
          >
            Output Decoder
          </a>
          <a
            href={joinBase(baseUrl, '/terminal-reference')}
            className="pp-pill-ghost !text-xs !py-2.5 !px-4"
            onClick={() => setTerm(null)}
          >
            Terminal Atlas
          </a>
          <a
            href={joinBase(baseUrl, '/glossary')}
            className="pp-pill-ghost !text-xs !py-2.5 !px-4"
            onClick={() => setTerm(null)}
          >
            A-Z Dictionary
          </a>
        </div>
      </aside>
    </div>
  );
}
