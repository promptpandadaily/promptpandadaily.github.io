import { useEffect, useState } from 'react';
import { Terminal, Minus, Square, Copy, X, Maximize2 } from 'lucide-react';

type OsKind = 'macos' | 'windows' | 'linux';

const SESSIONS: Record<OsKind, { cmd: string; out: string[]; note: string }[]> = {
  macos: [
    {
      cmd: 'echo $SHELL && python3 --version',
      out: ['/bin/zsh  (Click "shell" anywhere to check yours!)', 'Python 3.12.7 · Ready for Module 1 → Module 4'],
      note: 'Every new term on this site opens its full background when clicked.',
    },
    {
      cmd: 'SELECT s.name, c.title FROM students s LEFT JOIN courses c ON s.course_id = c.id;',
      out: ['Maya   | NULL              (kept by LEFT JOIN!)', 'Asha   | Python Mastery    (matched on id = 1)'],
      note: 'Never guess SQL again — watch rows match live.',
    },
    {
      cmd: 'ollama run qwen3:8b   # 100% offline, 8 GB VRAM',
      out: ['loaded: 5.2 GB weights + 1.1 GB KV cache · 100% GPU', '>>> Explain PATH like I am 10 years old.'],
      note: 'Private AI directly on your laptop, even on Airplane Mode.',
    },
  ],
  windows: [
    {
      cmd: '$PSVersionTable.PSVersion; python --version',
      out: ['Major  Minor  Build  Revision  →  7  4  6  0  (PowerShell 7!)', 'Python 3.12.7 · Paste any reply in Output Decoder!'],
      note: 'Auto-detected Windows style — switch OS tabs anytime.',
    },
    {
      cmd: 'SELECT s.name, c.title FROM students s LEFT JOIN courses c ON s.course_id = c.id;',
      out: ['Maya   | NULL              (kept by LEFT JOIN!)', 'Asha   | Python Mastery    (matched on id = 1)'],
      note: 'Never guess SQL again — watch rows match live.',
    },
    {
      cmd: 'ollama run qwen3:8b   # 100% offline, 8 GB VRAM',
      out: ['loaded: 5.2 GB weights + 1.1 GB KV cache · 100% GPU', '>>> Explain PATH like I am 10 years old.'],
      note: 'Private AI directly on your laptop, even on Airplane Mode.',
    },
  ],
  linux: [
    {
      cmd: 'echo $SHELL && python3 --version',
      out: ['/bin/bash  (Click "shell" anywhere to check yours!)', 'Python 3.12.7 · Ready for Module 1 → Module 4'],
      note: 'Every new term on this site opens its full background when clicked.',
    },
    {
      cmd: 'SELECT s.name, c.title FROM students s LEFT JOIN courses c ON s.course_id = c.id;',
      out: ['Maya   | NULL              (kept by LEFT JOIN!)', 'Asha   | Python Mastery    (matched on id = 1)'],
      note: 'Never guess SQL again — watch rows match live.',
    },
    {
      cmd: 'ollama run qwen3:8b   # 100% offline, 8 GB VRAM',
      out: ['loaded: 5.2 GB weights + 1.1 GB KV cache · 100% GPU', '>>> Explain PATH like I am 10 years old.'],
      note: 'Private AI directly on your laptop, even on Airplane Mode.',
    },
  ],
};

function detectOs(): OsKind {
  if (typeof navigator === 'undefined') return 'macos';
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const raw = `${nav.userAgentData?.platform || ''} ${navigator.platform || ''} ${navigator.userAgent || ''}`.toLowerCase();
  if (raw.includes('win')) return 'windows';
  if (raw.includes('mac') || raw.includes('darwin')) return 'macos';
  if (raw.includes('linux')) return 'linux';
  return 'macos';
}

export default function AnimatedTerminal({ baseUrl }: { baseUrl: string }) {
  const [os, setOs] = useState<OsKind>('macos');
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState(SESSIONS.macos[0].cmd.length);
  const [showOut, setShowOut] = useState(true);
  const [winState, setWinState] = useState<'normal' | 'minimized' | 'maximized' | 'closed'>('normal');

  useEffect(() => {
    setOs(detectOs());
  }, []);

  useEffect(() => {
    if (winState === 'closed' || winState === 'minimized') return;
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const list = SESSIONS[os];
    if (prefersReduced) {
      setTyped(list[idx].cmd.length);
      setShowOut(true);
      return;
    }

    let cancelled = false;
    let charTimer: ReturnType<typeof setTimeout>;
    let nextTimer: ReturnType<typeof setTimeout>;

    const play = (sessionIndex: number) => {
      const cmd = list[sessionIndex].cmd;
      setIdx(sessionIndex);
      setTyped(0);
      setShowOut(false);

      let i = 0;
      const step = () => {
        if (cancelled) return;
        i++;
        setTyped(i);
        if (i < cmd.length) {
          charTimer = setTimeout(step, 24);
        } else {
          setShowOut(true);
          nextTimer = setTimeout(() => play((sessionIndex + 1) % list.length), 3600);
        }
      };
      charTimer = setTimeout(step, 180);
    };

    play(idx);
    return () => {
      cancelled = true;
      clearTimeout(charTimer);
      clearTimeout(nextTimer);
    };
  }, [os, winState]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && winState === 'maximized') setWinState('normal');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [winState]);

  const list = SESSIONS[os];
  const current = list[idx] || list[0];
  const refHref = `${(baseUrl || '/').replace(/\/+$/, '')}/terminal-reference`;
  const promptPrefix = os === 'windows' ? 'PS C:\\Users\\panda> ' : os === 'linux' ? 'panda@linux:~$ ' : 'panda@mac ~ % ';

  // Closed launcher strip — 1-click reopen right in place!
  if (winState === 'closed') {
    return (
      <div className="pp-surface-dark px-5 py-3.5 !rounded-2xl flex flex-wrap items-center justify-between gap-3 w-full shadow-lg">
        <div className="flex items-center gap-2.5 text-xs sm:text-sm font-code text-slate-300">
          <Terminal size={15} className="text-teal-300 shrink-0" />
          <span>Terminal closed ({os === 'windows' ? 'PowerShell' : os === 'macos' ? 'zsh' : 'bash'})</span>
        </div>
        <div className="flex items-center gap-2">
          <a href={refHref} className="text-xs font-code text-slate-300 hover:text-white px-2.5 py-1">
            All Commands
          </a>
          <button
            type="button"
            onClick={() => setWinState('normal')}
            className="pp-pill-light !py-1.5 !px-3.5 !text-xs"
          >
            <Terminal size={12} /> Open Terminal
          </button>
        </div>
      </div>
    );
  }

  const headerContent = (
    <div
      className={`flex items-center justify-between gap-2 select-none ${
        winState === 'minimized' ? '' : 'pb-3.5 border-b border-white/10'
      }`}
    >
      {/* Left side: macOS traffic lights OR Windows tab */}
      {os === 'macos' ? (
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex items-center gap-2 shrink-0" role="group" aria-label="macOS window controls">
            <button
              type="button"
              onClick={() => setWinState('closed')}
              title="Close terminal"
              aria-label="Close terminal"
              className="group h-3 w-3 rounded-full bg-[#FF5F57] hover:brightness-110 inline-flex items-center justify-center cursor-pointer transition-transform active:scale-90"
            >
              <X size={7} strokeWidth={3} className="text-black/70 opacity-0 group-hover:opacity-100" />
            </button>
            <button
              type="button"
              onClick={() => setWinState(winState === 'minimized' ? 'normal' : 'minimized')}
              title={winState === 'minimized' ? 'Restore terminal' : 'Minimize terminal'}
              aria-label={winState === 'minimized' ? 'Restore terminal' : 'Minimize terminal'}
              className="group h-3 w-3 rounded-full bg-[#FEBC2E] hover:brightness-110 inline-flex items-center justify-center cursor-pointer transition-transform active:scale-90"
            >
              <Minus size={7} strokeWidth={3} className="text-black/70 opacity-0 group-hover:opacity-100" />
            </button>
            <button
              type="button"
              onClick={() => setWinState(winState === 'maximized' ? 'normal' : 'maximized')}
              title={winState === 'maximized' ? 'Exit full view' : 'Expand terminal'}
              aria-label={winState === 'maximized' ? 'Exit full view' : 'Expand terminal'}
              className="group h-3 w-3 rounded-full bg-[#28C840] hover:brightness-110 inline-flex items-center justify-center cursor-pointer transition-transform active:scale-90"
            >
              <Maximize2 size={6} strokeWidth={3} className="text-black/70 opacity-0 group-hover:opacity-100" />
            </button>
          </div>
          <span
            onClick={() => winState === 'minimized' && setWinState('normal')}
            className="ml-1 text-xs font-code text-slate-300 truncate cursor-pointer"
          >
            panda — zsh — {winState === 'maximized' ? '120×34' : '80×24'}
          </span>
        </div>
      ) : (
        <div className="flex items-center gap-2 min-w-0">
          <div
            onClick={() => winState === 'minimized' && setWinState('normal')}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-t-lg bg-white/10 text-xs font-code text-slate-100 truncate cursor-pointer"
          >
            <Terminal size={12} className="text-teal-300 shrink-0" />
            <span>{os === 'windows' ? 'PowerShell' : 'bash'}</span>
          </div>
          {winState === 'minimized' && (
            <button
              type="button"
              onClick={() => setWinState('normal')}
              className="text-[0.68rem] font-code text-teal-300 hover:underline cursor-pointer"
            >
              Click to restore
            </button>
          )}
        </div>
      )}

      {/* Right side: OS Preview toggle + helper links + Windows/Linux caption buttons */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <div className="hidden md:inline-flex items-center rounded-full bg-white/5 border border-white/10 p-0.5 text-[0.62rem] font-code">
          {(['macos', 'windows', 'linux'] as OsKind[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setOs(k);
                setTyped(SESSIONS[k][idx].cmd.length);
                setShowOut(true);
              }}
              className={`px-2 py-0.5 rounded-full cursor-pointer transition-colors ${
                os === k ? 'bg-white/20 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {k === 'macos' ? 'Mac' : k === 'windows' ? 'Win' : 'Linux'}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent('pp-open-term', { detail: 'shell' }))}
          className="hidden sm:inline-flex text-[0.66rem] font-code px-2.5 py-1 rounded-full bg-white/10 text-teal-300 hover:bg-white/20 transition-colors cursor-pointer"
        >
          What is a shell?
        </button>

        {os === 'macos' && (
          <a
            href={refHref}
            className="inline-flex items-center gap-1 text-[0.66rem] font-code px-2.5 py-1 rounded-full bg-violet-500/25 text-violet-200 hover:bg-violet-500/40 transition-colors"
          >
            <Terminal size={10} /> All Commands
          </a>
        )}

        {os !== 'macos' && (
          <div className="flex items-center gap-0.5 pl-1" role="group" aria-label={`${os} window controls`}>
            <button
              type="button"
              onClick={() => setWinState(winState === 'minimized' ? 'normal' : 'minimized')}
              title={winState === 'minimized' ? 'Restore' : 'Minimize'}
              aria-label={winState === 'minimized' ? 'Restore terminal' : 'Minimize terminal'}
              className="h-7 w-7 rounded-lg inline-flex items-center justify-center text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <Minus size={13} />
            </button>
            <button
              type="button"
              onClick={() => setWinState(winState === 'maximized' ? 'normal' : 'maximized')}
              title={winState === 'maximized' ? 'Restore down' : 'Maximize'}
              aria-label={winState === 'maximized' ? 'Restore terminal size' : 'Maximize terminal'}
              className="h-7 w-7 rounded-lg inline-flex items-center justify-center text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              {winState === 'maximized' ? <Copy size={11} /> : <Square size={11} />}
            </button>
            <button
              type="button"
              onClick={() => setWinState('closed')}
              title="Close terminal"
              aria-label="Close terminal"
              className="h-7 w-7 rounded-lg inline-flex items-center justify-center text-slate-300 hover:bg-rose-600 hover:text-white cursor-pointer transition-colors"
            >
              <X size={13} />
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const bodyContent = winState !== 'minimized' && (
    <div
      className={`pt-4 font-code flex flex-col justify-between gap-3 ${
        winState === 'maximized' ? 'text-sm sm:text-base flex-1 min-h-[320px]' : 'text-[0.82rem] sm:text-[0.88rem] min-h-[132px]'
      }`}
    >
      <div className="space-y-3">
        <div className="text-slate-100 break-words leading-relaxed">
          <span className={`select-none ${os === 'windows' ? 'text-sky-300' : 'text-teal-300'}`}>{promptPrefix}</span>
          <span>{current.cmd.slice(0, typed)}</span>
          <span className="pp-cursor inline-block w-2 h-4 align-middle bg-teal-300 ml-0.5" />
        </div>
        {showOut && (
          <div className="space-y-1.5 text-slate-300 text-xs sm:text-[0.82rem] pl-3 border-l border-white/15">
            {current.out.map((line) => (
              <div key={line} className="leading-relaxed">
                {line}
              </div>
            ))}
          </div>
        )}
        {winState === 'maximized' && (
          <div className="pt-4 grid sm:grid-cols-3 gap-2.5 text-xs">
            {list.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setIdx(i);
                  setTyped(s.cmd.length);
                  setShowOut(true);
                }}
                className={`text-left rounded-xl p-3 border cursor-pointer transition-all ${
                  i === idx ? 'bg-white/15 border-teal-300/60 text-white' : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                <div className="text-[0.65rem] text-teal-300 mb-1">Example 0{i + 1}</div>
                <div className="truncate">{s.cmd}</div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10 text-[0.72rem] text-slate-400">
        <span>{current.note}</span>
        <div className="flex items-center gap-3 shrink-0">
          {os !== 'macos' && (
            <a href={refHref} className="text-violet-300 hover:text-violet-200 hover:underline">
              All Commands →
            </a>
          )}
          <div className="flex gap-1.5">
            {list.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Terminal example ${i + 1}`}
                onClick={() => {
                  setIdx(i);
                  setTyped(list[i].cmd.length);
                  setShowOut(true);
                }}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${i === idx ? 'w-5 bg-teal-300' : 'w-1.5 bg-white/25'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Maximized focused modal overlay
  if (winState === 'maximized') {
    return (
      <>
        {/* Preserve subtle placeholder inside Hero so page doesn't jump */}
        <div className="pp-surface-dark px-5 py-3.5 !rounded-2xl flex items-center justify-between text-xs font-code text-slate-300 opacity-75">
          <span>Terminal expanded — press Esc or click Restore to return</span>
          <button type="button" onClick={() => setWinState('normal')} className="text-teal-300 hover:underline cursor-pointer">
            Restore here
          </button>
        </div>

        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          style={{ background: 'rgba(11, 16, 32, 0.72)', backdropFilter: 'blur(8px)' }}
          onClick={() => setWinState('normal')}
        >
          <div
            className="pp-surface-dark p-6 sm:p-8 shadow-2xl w-full max-w-5xl min-h-[420px] flex flex-col border border-white/20"
            style={{ animation: 'pp-fade-up 0.18s ease both' }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="Expanded terminal window"
          >
            {headerContent}
            {bodyContent}
          </div>
        </div>
      </>
    );
  }

  return (
    <div
      className={`pp-surface-dark shadow-2xl w-full transition-all ${
        winState === 'minimized' ? 'px-5 py-3 !rounded-2xl' : 'p-5 sm:p-6'
      }`}
    >
      {headerContent}
      {bodyContent}
    </div>
  );
}
