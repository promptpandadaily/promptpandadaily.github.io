import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Copy, Check, X, ArrowRight, Sparkles, ShieldAlert, Search, GitBranch } from 'lucide-react';
import { CURATED_REPOS, REPO_CATEGORIES, type RepoEntry } from '@/data/repos';
import { FormattedText } from './FormattedText';

export default function ReposApp() {
  const [cat, setCat] = useState<string>('All');
  const [q, setQ] = useState('');
  const [os, setOs] = useState<'windows' | 'unix'>('windows');
  const [openRepo, setOpenRepo] = useState<RepoEntry | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return CURATED_REPOS.filter((r) => {
      if (cat !== 'All' && r.category !== cat) return false;
      if (!query) return true;
      return `${r.name} ${r.fullName} ${r.tagline} ${r.category} ${r.bestFor.join(' ')}`.toLowerCase().includes(query);
    });
  }, [cat, q]);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const id = window.location.hash.slice(1);
      const found = CURATED_REPOS.find((r) => r.id === id);
      if (found) setOpenRepo(found);
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenRepo(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const copy = (k: string, txt: string) => {
    navigator.clipboard?.writeText(txt);
    setCopiedKey(k);
    setTimeout(() => setCopiedKey(null), 1300);
  };

  return (
    <div className="space-y-6">
      <div className="pp-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 flex-1 rounded-xl border px-3.5 py-2" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border-strong)' }}>
          <Search size={16} style={{ color: 'var(--accent)' }} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search repo: ECC, Graphify, REA, FFmpeg, Remotion, ComfyUI, Whisper..."
            className="w-full bg-transparent outline-none text-sm"
            style={{ color: 'var(--ink)' }}
          />
        </div>
        <a
          href="https://github.com/trending"
          target="_blank"
          rel="noopener noreferrer"
          className="pp-pill-ghost !py-2 !px-4 !text-xs shrink-0 self-start md:self-center"
        >
          Live GitHub Trending Today <ExternalLink size={12} />
        </a>
      </div>

      <div className="flex flex-wrap gap-2">
        {REPO_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className="rounded-full px-4 py-1.5 text-xs font-bold border cursor-pointer"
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

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((r) => (
          <button
            key={r.id}
            id={r.id}
            type="button"
            onClick={() => setOpenRepo(r)}
            className="group text-left pp-card pp-card-hover p-5 space-y-2.5 cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="pp-badge">{r.category}</span>
                <span className="text-[0.65rem] font-code" style={{ color: 'var(--teal)' }}>{r.timeframe}</span>
              </div>
              <h2 className="text-lg font-extrabold group-hover:underline">{r.name}</h2>
              <div className="text-[0.7rem] font-code flex items-center gap-1" style={{ color: 'var(--ink-muted)' }}>
                <GitBranch size={11} /> {r.fullName}
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>{r.tagline}</p>
            </div>
            <div className="flex items-center justify-between pt-2 text-[0.72rem] font-code">
              <span style={{ color: 'var(--ink-muted)' }}>{r.license}</span>
              <span className="font-bold inline-flex items-center gap-1" style={{ color: 'var(--teal)' }}>
                Install &amp; Use <ArrowRight size={12} />
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Slide-Over Install + AI-Agent Prompt Drawer */}
      {openRepo && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          style={{ background: 'rgba(11, 16, 32, 0.56)', backdropFilter: 'blur(5px)' }}
          onClick={() => setOpenRepo(null)}
        >
          <aside
            className="w-full max-w-xl h-full overflow-y-auto border-l shadow-2xl p-6 sm:p-7 flex flex-col gap-5"
            style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-strong)', animation: 'pp-fade-up 0.2s ease both' }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label={`${openRepo.name} setup guide`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap gap-2">
                  <span className="pp-badge">{openRepo.category}</span>
                  <span className="pp-badge pp-badge-teal">{openRepo.license}</span>
                </div>
                <h2 className="text-2xl font-extrabold mt-2">{openRepo.name}</h2>
                <div className="text-xs font-code mt-0.5" style={{ color: 'var(--ink-muted)' }}>{openRepo.fullName}</div>
              </div>
              <button type="button" onClick={() => setOpenRepo(null)} className="h-9 w-9 inline-flex items-center justify-center rounded-full border shrink-0 cursor-pointer" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}>
                <X size={16} />
              </button>
            </div>

            <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>{openRepo.summary}</p>

            <div className="flex flex-wrap gap-1.5">
              {openRepo.bestFor.map((b) => <span key={b} className="pp-badge pp-badge-neutral">{b}</span>)}
            </div>

            <div className="pp-surface-dark p-5 !rounded-2xl space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-code uppercase tracking-wider text-teal-300">1. Install Command</span>
                <div className="flex rounded-full bg-white/10 p-0.5 text-[0.7rem] font-code">
                  <button type="button" onClick={() => setOs('windows')} className={`px-2.5 py-0.5 rounded-full cursor-pointer ${os === 'windows' ? 'bg-white text-slate-900 font-bold' : 'text-slate-300'}`}>Windows</button>
                  <button type="button" onClick={() => setOs('unix')} className={`px-2.5 py-0.5 rounded-full cursor-pointer ${os === 'unix' ? 'bg-white text-slate-900 font-bold' : 'text-slate-300'}`}>macOS / Linux</button>
                </div>
              </div>
              <pre className="text-xs font-code text-slate-100 bg-black/30 p-3.5 rounded-xl whitespace-pre-wrap overflow-x-auto leading-relaxed">
                {openRepo.installCmd[os]}
              </pre>
              <button type="button" onClick={() => copy('cmd', openRepo.installCmd[os])} className="pp-pill-light !py-1.5 !px-3.5 !text-xs">
                {copiedKey === 'cmd' ? <><Check size={12} /> Copied!</> : <><Copy size={12} /> Copy command</>}
              </button>
            </div>

            <div className="rounded-2xl p-4 border space-y-2.5" style={{ background: 'var(--accent-soft)', borderColor: 'rgba(109,93,246,0.28)' }}>
              <div className="text-xs font-code font-bold uppercase tracking-wider flex items-center gap-1.5" style={{ color: 'var(--accent-ink)' }}>
                <Sparkles size={13} /> 2. Use With AI Coding Agents (Claude Code / Codex / Cursor / Antigravity)
              </div>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink)' }}>
                <FormattedText text={openRepo.agentPrompt} />
              </p>
              <button type="button" onClick={() => copy('prompt', openRepo.agentPrompt)} className="pp-pill-primary !py-1.5 !px-3.5 !text-xs">
                {copiedKey === 'prompt' ? <><Check size={12} /> Prompt Copied!</> : <><Copy size={12} /> Copy Agent Prompt</>}
              </button>
            </div>

            <div className="space-y-2">
              <div className="pp-eyebrow">3. Pro Tips to Get the Best Out of It</div>
              <ul className="list-disc pl-5 space-y-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {openRepo.tips.map((t) => <li key={t}><FormattedText text={t} /></li>)}
              </ul>
            </div>

            {openRepo.safetyNote && (
              <div className="flex items-start gap-2 rounded-xl p-3.5 border text-xs" style={{ background: 'rgba(245,158,11,0.12)', borderColor: 'rgba(245,158,11,0.35)', color: 'var(--ink-secondary)' }}>
                <ShieldAlert size={15} className="shrink-0 mt-0.5 text-amber-600" />
                <span>{openRepo.safetyNote}</span>
              </div>
            )}

            <div className="pt-4 border-t mt-auto" style={{ borderColor: 'var(--border)' }}>
              <a href={openRepo.url} target="_blank" rel="noopener noreferrer" className="pp-pill-primary !text-xs">
                Open on GitHub <ExternalLink size={12} />
              </a>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
