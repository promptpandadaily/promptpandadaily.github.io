import { useState } from 'react';
import { Copy, Check, Eye } from 'lucide-react';
import type { CodeXRayLine } from '@/data/curriculum';

export default function CodeXRay({
  title,
  lines,
  lang = 'code',
}: {
  title?: string;
  lines: CodeXRayLine[];
  lang?: string;
}) {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);

  const fullCode = lines.map((l) => l.code).join('\n');
  const current = lines[active] || lines[0];

  const copy = () => {
    navigator.clipboard?.writeText(fullCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="pp-surface-dark overflow-hidden !rounded-2xl">
      <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          <Eye size={14} className="text-teal-300 shrink-0" />
          <span className="text-xs font-code text-slate-200 truncate">
            {title || 'Line-by-Line Code X-Ray'}
          </span>
          <span className="hidden sm:inline text-[0.65rem] font-code px-2 py-0.5 rounded-full bg-white/10 text-slate-300">
            {lang}
          </span>
        </div>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 text-[0.7rem] font-code px-2.5 py-1 rounded-full bg-white/10 text-slate-100 hover:bg-white/20 transition-colors cursor-pointer shrink-0"
        >
          {copied ? <><Check size={12} /> Copied</> : <><Copy size={12} /> Copy</>}
        </button>
      </div>

      <div className="grid md:grid-cols-12">
        <div className="md:col-span-7 py-3 overflow-x-auto font-code text-[0.8rem] sm:text-[0.84rem] leading-relaxed">
          {lines.map((line, i) => {
            const isActive = i === active;
            return (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className="w-full text-left flex items-start gap-3 px-4 py-1.5 transition-colors cursor-pointer"
                style={{
                  background: isActive ? 'rgba(109, 93, 246, 0.28)' : 'transparent',
                  borderLeft: isActive ? '3px solid #5EEAD4' : '3px solid transparent',
                }}
              >
                <span className="text-slate-500 select-none w-5 text-right shrink-0">{i + 1}</span>
                <code className="text-slate-100 whitespace-pre">{line.code}</code>
              </button>
            );
          })}
        </div>

        <div className="md:col-span-5 p-4 sm:p-5 border-t md:border-t-0 md:border-l border-white/10 bg-black/20 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="text-[0.68rem] font-code uppercase tracking-wider text-teal-300">
              Line {active + 1} · What this line does
            </div>
            <p className="text-sm text-slate-100 leading-relaxed">{current.explain}</p>
          </div>
          {current.state && (
            <div className="rounded-xl bg-white/10 px-3 py-2 text-xs font-code flex items-center justify-between gap-2">
              <span className="text-slate-400">Memory / Effect</span>
              <span className="text-teal-300 font-semibold">{current.state}</span>
            </div>
          )}
          <div className="text-[0.68rem] font-code text-slate-400">
            Click or hover any line on the left to inspect it.
          </div>
        </div>
      </div>
    </div>
  );
}
