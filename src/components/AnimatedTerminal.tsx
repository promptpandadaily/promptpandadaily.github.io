import { useEffect, useState } from 'react';
import { Terminal } from 'lucide-react';

const SESSIONS = [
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
];

export default function AnimatedTerminal({ baseUrl }: { baseUrl: string }) {
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState(SESSIONS[0].cmd.length);
  const [showOut, setShowOut] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let cancelled = false;
    let charTimer: ReturnType<typeof setTimeout>;
    let nextTimer: ReturnType<typeof setTimeout>;

    const play = (sessionIndex: number) => {
      const cmd = SESSIONS[sessionIndex].cmd;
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
          nextTimer = setTimeout(() => play((sessionIndex + 1) % SESSIONS.length), 3400);
        }
      };
      charTimer = setTimeout(step, 180);
    };

    play(0);
    return () => {
      cancelled = true;
      clearTimeout(charTimer);
      clearTimeout(nextTimer);
    };
  }, []);

  const current = SESSIONS[idx];
  const refHref = `${(baseUrl || '/').replace(/\/+$/, '')}/terminal-reference`;

  return (
    <div className="pp-surface-dark p-5 sm:p-6 shadow-2xl w-full">
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
          <span className="ml-2 text-xs font-code text-slate-300">panda@school:~</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('pp-open-term', { detail: 'shell' }))}
            className="text-[0.68rem] font-code px-2.5 py-1 rounded-full bg-white/10 text-teal-300 hover:bg-white/20 transition-colors cursor-pointer"
          >
            What is a shell?
          </button>
          <a
            href={refHref}
            className="hidden sm:inline-flex items-center gap-1 text-[0.68rem] font-code px-2.5 py-1 rounded-full bg-violet-500/25 text-violet-200 hover:bg-violet-500/40 transition-colors"
          >
            <Terminal size={11} /> All Commands
          </a>
        </div>
      </div>

      <div className="pt-4 font-code text-[0.82rem] sm:text-[0.88rem] min-h-[126px] flex flex-col justify-between gap-3">
        <div className="space-y-2.5">
          <div className="text-slate-100 break-words leading-relaxed">
            <span className="text-teal-300 select-none">$ </span>
            <span>{current.cmd.slice(0, typed)}</span>
            <span className="pp-cursor inline-block w-2 h-4 align-middle bg-teal-300 ml-0.5" />
          </div>
          {showOut && (
            <div className="space-y-1 text-slate-300 text-xs sm:text-[0.8rem] pl-3 border-l border-white/15">
              {current.out.map((line) => (
                <div key={line} className="leading-relaxed">
                  {line}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10 text-[0.72rem] text-slate-400">
          <span>{current.note}</span>
          <div className="flex gap-1.5 shrink-0">
            {SESSIONS.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Terminal example ${i + 1}`}
                onClick={() => {
                  setIdx(i);
                  setTyped(SESSIONS[i].cmd.length);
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
}
