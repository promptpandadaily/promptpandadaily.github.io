import { useMemo, useState } from 'react';
import { Search, Copy, Check, AlertTriangle } from 'lucide-react';
import { TERMINAL_COMMANDS, TERMINAL_GROUPS } from '@/data/terminal-commands';
import { FormattedText } from './FormattedText';

export default function TerminalAtlasApp() {
  const [os, setOs] = useState<'windows' | 'unix'>('windows');
  const [group, setGroup] = useState<string>('All');
  const [q, setQ] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return TERMINAL_COMMANDS.filter((c) => {
      if (group !== 'All' && c.group !== group) return false;
      if (!query) return true;
      return `${c.name} ${c.meaning} ${c.windows} ${c.unix} ${c.group}`.toLowerCase().includes(query);
    });
  }, [group, q]);

  const copy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1200);
  };

  return (
    <div className="space-y-6">
      <div className="pp-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <div className="text-xs font-code uppercase tracking-wider font-bold" style={{ color: 'var(--teal)' }}>Got a confusing reply?</div>
          <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Paste any output like <code>Major / Minor / Build / Revision</code>, Python tracebacks, Java/C++ errors, or Git messages to decode every word.
          </p>
        </div>
        <a href="/output-decoder" className="pp-pill-primary !py-2 !px-4 !text-xs shrink-0 self-start md:self-center">
          Open Output Decoder →
        </a>
      </div>

      <div className="pp-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 flex-1 rounded-xl border px-3.5 py-2" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border-strong)' }}>
          <Search size={16} style={{ color: 'var(--accent)' }} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search command: shell, path, ls, grep, git, curl, ports..."
            className="w-full bg-transparent outline-none text-sm"
            style={{ color: 'var(--ink)' }}
          />
        </div>
        <div className="flex rounded-full p-1 border text-xs font-code shrink-0 self-start" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
          <button
            type="button"
            onClick={() => setOs('windows')}
            className="px-3.5 py-1.5 rounded-full cursor-pointer"
            style={{ background: os === 'windows' ? 'var(--ink)' : 'transparent', color: os === 'windows' ? 'var(--bg)' : 'var(--ink-secondary)', fontWeight: 700 }}
          >
            Windows PowerShell
          </button>
          <button
            type="button"
            onClick={() => setOs('unix')}
            className="px-3.5 py-1.5 rounded-full cursor-pointer"
            style={{ background: os === 'unix' ? 'var(--ink)' : 'transparent', color: os === 'unix' ? 'var(--bg)' : 'var(--ink-secondary)', fontWeight: 700 }}
          >
            macOS / Linux (Zsh / Bash)
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {['All', ...TERMINAL_GROUPS].map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGroup(g)}
            className="rounded-full px-3.5 py-1.5 text-xs font-semibold border cursor-pointer"
            style={{
              background: group === g ? 'var(--accent)' : 'var(--bg-elevated)',
              color: group === g ? '#fff' : 'var(--ink-secondary)',
              borderColor: group === g ? 'var(--accent)' : 'var(--border)',
            }}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="grid gap-4">
        {filtered.map((cmd) => {
          const text = os === 'windows' ? cmd.windows : cmd.unix;
          return (
            <div key={cmd.id} id={cmd.id} className="pp-card p-5 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="pp-badge pp-badge-neutral !text-[0.62rem]">{cmd.group}</span>
                  <h3 className="text-lg font-extrabold mt-1">{cmd.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => copy(cmd.id, text)}
                  className="pp-pill-ghost !py-1.5 !px-3 !text-xs"
                >
                  {copiedId === cmd.id ? <><Check size={12} /> Copied</> : <><Copy size={12} /> Copy</>}
                </button>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}><FormattedText text={cmd.meaning} /></p>
              <pre className="pp-surface-dark !rounded-xl p-3.5 text-xs font-code overflow-x-auto whitespace-pre-wrap leading-relaxed">
                {text}
              </pre>
              {cmd.watchOut && (
                <div className="flex items-start gap-2 text-xs rounded-xl px-3.5 py-2.5 border" style={{ background: 'rgba(245, 158, 11, 0.1)', borderColor: 'rgba(245, 158, 11, 0.35)', color: 'var(--ink-secondary)' }}>
                  <AlertTriangle size={14} className="shrink-0 mt-0.5 text-amber-600" />
                  <span><strong>Watch out:</strong> <FormattedText text={cmd.watchOut} /></span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
