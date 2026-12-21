import { useEffect, useMemo, useState } from 'react';
import {
  ExternalLink,
  Copy,
  Check,
  X,
  ArrowRight,
  Sparkles,
  ShieldAlert,
  Search,
  GitBranch,
  Star,
  RefreshCw,
  Flame,
} from 'lucide-react';
import { CURATED_REPOS, REPO_CATEGORIES, type RepoEntry } from '@/data/repos';
import { FormattedText } from './FormattedText';

type LiveWindow = 'week' | 'month' | 'all';
type LiveTopic = 'ai-agent' | 'python' | 'video' | 'cybersecurity' | 'fullstack';

interface LiveRepo {
  id: number;
  full_name: string;
  name: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
  html_url: string;
  license?: { spdx_id?: string } | null;
}

const TOPIC_QUERIES: Record<LiveTopic, { label: string; q: string }> = {
  'ai-agent': { label: 'AI & Agents', q: 'ai agent OR mcp OR llm' },
  python: { label: 'Python', q: 'language:python' },
  video: { label: 'Free Video & Media', q: 'video OR ffmpeg OR whisper OR comfyui' },
  cybersecurity: { label: 'Cybersecurity', q: 'security OR owasp OR pentest' },
  fullstack: { label: 'Web & Full-Stack', q: 'topic:web OR topic:fullstack OR fastapi OR react' },
};

function isoDaysAgo(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
}

function fmtStars(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  return String(n);
}

export default function ReposApp() {
  const [tab, setTab] = useState<'curated' | 'live'>('curated');
  const [cat, setCat] = useState<string>('All');
  const [q, setQ] = useState('');
  const [os, setOs] = useState<'windows' | 'unix'>('windows');
  const [openRepo, setOpenRepo] = useState<RepoEntry | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Live GitHub API discovery state
  const [liveWindow, setLiveWindow] = useState<LiveWindow>('week');
  const [liveTopic, setLiveTopic] = useState<LiveTopic>('ai-agent');
  const [liveRepos, setLiveRepos] = useState<LiveRepo[]>([]);
  const [liveLoading, setLiveLoading] = useState(false);
  const [liveError, setLiveError] = useState<string | null>(null);
  const [liveUpdatedAt, setLiveUpdatedAt] = useState<string | null>(null);

  useEffect(() => {
    if (typeof navigator !== 'undefined') {
      const ua = `${navigator.platform || ''} ${navigator.userAgent || ''}`.toLowerCase();
      if (ua.includes('mac') || ua.includes('linux')) setOs('unix');
    }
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

  const fetchLiveRepos = async (win: LiveWindow, topic: LiveTopic, force = false) => {
    const cacheKey = `pp_live_repos_${win}_${topic}`;
    if (!force && typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem(cacheKey);
        if (raw) {
          const parsed = JSON.parse(raw) as { ts: number; items: LiveRepo[] };
          if (Date.now() - parsed.ts < 6 * 60 * 60 * 1000 && Array.isArray(parsed.items)) {
            setLiveRepos(parsed.items);
            setLiveUpdatedAt(new Date(parsed.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
            setLiveError(null);
            return;
          }
        }
      } catch {
        // Ignore storage errors
      }
    }

    setLiveLoading(true);
    setLiveError(null);
    try {
      const topicExpr = TOPIC_QUERIES[topic].q;
      const dateClause = win === 'week' ? `created:>${isoDaysAgo(7)}` : win === 'month' ? `created:>${isoDaysAgo(30)}` : 'stars:>20000';
      const query = encodeURIComponent(`${topicExpr} ${dateClause}`);
      const res = await fetch(`https://api.github.com/search/repositories?q=${query}&sort=stars&order=desc&per_page=18`, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!res.ok) {
        throw new Error(res.status === 403 ? 'GitHub public rate limit hit — retry shortly or open GitHub Trending directly.' : `GitHub API returned ${res.status}`);
      }
      const data = await res.json();
      const items: LiveRepo[] = Array.isArray(data.items) ? data.items : [];
      setLiveRepos(items);
      const ts = Date.now();
      setLiveUpdatedAt(new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      try {
        localStorage.setItem(cacheKey, JSON.stringify({ ts, items }));
      } catch {
        // Ignore quota errors
      }
    } catch (err) {
      setLiveError(err instanceof Error ? err.message : 'Unable to reach GitHub right now.');
    } finally {
      setLiveLoading(false);
    }
  };

  useEffect(() => {
    if (tab === 'live') {
      fetchLiveRepos(liveWindow, liveTopic);
    }
  }, [tab, liveWindow, liveTopic]);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return CURATED_REPOS.filter((r) => {
      if (cat !== 'All' && r.category !== cat) return false;
      if (!query) return true;
      return `${r.name} ${r.fullName} ${r.tagline} ${r.category} ${r.bestFor.join(' ')}`.toLowerCase().includes(query);
    });
  }, [cat, q]);

  const copy = (k: string, txt: string) => {
    navigator.clipboard?.writeText(txt);
    setCopiedKey(k);
    setTimeout(() => setCopiedKey(null), 1300);
  };

  return (
    <div className="space-y-6">
      {/* Mode Switch: Curated Guides vs. Live Auto-Updated GitHub Discovery */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-2xl p-1 border" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
          <button
            type="button"
            onClick={() => setTab('curated')}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-all"
            style={{ background: tab === 'curated' ? 'var(--ink)' : 'transparent', color: tab === 'curated' ? 'var(--bg)' : 'var(--ink-secondary)' }}
          >
            Curated &amp; Guides ({CURATED_REPOS.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('live')}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer inline-flex items-center gap-1.5 transition-all"
            style={{ background: tab === 'live' ? 'var(--ink)' : 'transparent', color: tab === 'live' ? 'var(--bg)' : 'var(--ink-secondary)' }}
          >
            <Flame size={13} /> Live GitHub Top (Auto-Updated)
          </button>
        </div>

        <a
          href="https://github.com/trending"
          target="_blank"
          rel="noopener noreferrer"
          className="pp-pill-ghost !py-2 !px-4 !text-xs"
        >
          GitHub Trending Today <ExternalLink size={12} />
        </a>
      </div>

      {/* TAB 1: CURATED GUIDES */}
      {tab === 'curated' && (
        <div className="space-y-6">
          <div className="pp-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 flex-1 rounded-xl border px-3.5 py-2" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border-strong)' }}>
              <Search size={16} style={{ color: 'var(--accent)' }} />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search 32 repos: ECC, Graphify, REA, FastAPI, Supabase, Playwright, Karpathy, FFmpeg..."
                className="w-full bg-transparent outline-none text-sm"
                style={{ color: 'var(--ink)' }}
              />
            </div>
            <span className="text-xs font-code shrink-0" style={{ color: 'var(--ink-muted)' }}>
              Showing {filtered.length} of {CURATED_REPOS.length}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {REPO_CATEGORIES.map((c) => (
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
        </div>
      )}

      {/* TAB 2: LIVE GITHUB AUTO-UPDATED FEED */}
      {tab === 'live' && (
        <div className="space-y-5">
          <div className="pp-card p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="pp-eyebrow">Direct From GitHub Public API · Cached 6 Hours</div>
                <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--ink-secondary)' }}>
                  Fresh top-starred open-source repos pulled live right inside your browser — zero server needed.
                </p>
              </div>
              <button
                type="button"
                onClick={() => fetchLiveRepos(liveWindow, liveTopic, true)}
                className="pp-pill-ghost !py-1.5 !px-3.5 !text-xs"
                disabled={liveLoading}
              >
                <RefreshCw size={12} className={liveLoading ? 'animate-spin' : ''} /> {liveLoading ? 'Fetching...' : 'Refresh Live'}
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {([
                ['week', 'Top This Week'],
                ['month', 'Top This Month'],
                ['all', 'All-Time Giants'],
              ] as [LiveWindow, string][]).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setLiveWindow(id)}
                  className="rounded-full px-3.5 py-1.5 text-xs font-bold border cursor-pointer"
                  style={{
                    background: liveWindow === id ? 'var(--accent)' : 'var(--bg-soft)',
                    color: liveWindow === id ? '#fff' : 'var(--ink-secondary)',
                    borderColor: liveWindow === id ? 'var(--accent)' : 'var(--border)',
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {(Object.keys(TOPIC_QUERIES) as LiveTopic[]).map((tk) => (
                <button
                  key={tk}
                  type="button"
                  onClick={() => setLiveTopic(tk)}
                  className="rounded-full px-3 py-1 text-[0.72rem] font-semibold border cursor-pointer"
                  style={{
                    background: liveTopic === tk ? 'var(--ink)' : 'var(--bg-elevated)',
                    color: liveTopic === tk ? 'var(--bg)' : 'var(--ink-secondary)',
                    borderColor: liveTopic === tk ? 'var(--ink)' : 'var(--border-strong)',
                  }}
                >
                  {TOPIC_QUERIES[tk].label}
                </button>
              ))}
            </div>

            {liveUpdatedAt && !liveError && (
              <div className="text-[0.68rem] font-code" style={{ color: 'var(--teal)' }}>
                Last updated at {liveUpdatedAt} (cached locally so loading stays instant).
              </div>
            )}
          </div>

          {liveError && (
            <div className="pp-card p-5 space-y-3 text-sm" style={{ borderColor: 'rgba(245,158,11,0.45)', background: 'rgba(245,158,11,0.08)' }}>
              <div className="font-bold">Couldn’t fetch live GitHub rankings right now</div>
              <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>{liveError}</p>
              <a href="https://github.com/trending" target="_blank" rel="noopener noreferrer" className="pp-pill-primary !text-xs">
                Open Live GitHub Trending <ExternalLink size={12} />
              </a>
            </div>
          )}

          {liveLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="pp-card p-5 h-36 animate-pulse opacity-60" />
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {liveRepos.map((r) => (
                <a
                  key={r.id}
                  href={r.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group pp-card pp-card-hover p-5 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs font-code">
                      <span className="inline-flex items-center gap-1 font-bold" style={{ color: 'var(--teal)' }}>
                        <Star size={12} /> {fmtStars(r.stargazers_count)}
                      </span>
                      {r.language && <span className="pp-badge !text-[0.6rem]">{r.language}</span>}
                    </div>
                    <h3 className="font-extrabold text-base group-hover:underline break-words">{r.name}</h3>
                    <div className="text-[0.68rem] font-code truncate" style={{ color: 'var(--ink-muted)' }}>{r.full_name}</div>
                    <p className="text-xs leading-relaxed line-clamp-3" style={{ color: 'var(--ink-secondary)' }}>
                      {r.description || 'Open-source repository on GitHub — click to read its README.'}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-[0.7rem] font-code pt-2 border-t" style={{ borderColor: 'var(--border)' }}>
                    <span style={{ color: 'var(--ink-muted)' }}>{r.license?.spdx_id || 'Check LICENSE'}</span>
                    <span className="font-bold inline-flex items-center gap-1" style={{ color: 'var(--accent-ink)' }}>
                      GitHub <ExternalLink size={11} />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}

          <p className="text-[0.72rem] font-code" style={{ color: 'var(--ink-muted)' }}>
            Always inspect unfamiliar repositories and their LICENSE before installing or running scripts on your system.
          </p>
        </div>
      )}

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
