import { useState } from 'react';
import { Copy, Check, Send, ShieldAlert } from 'lucide-react';

export function VramBarVisualizer() {
  const [params, setParams] = useState(8);
  const [ctxK, setCtxK] = useState(8);
  const [vram, setVram] = useState(8);

  const weights = Number((params * 0.62).toFixed(1));
  const kv = Number(((params / 8) * (ctxK / 8) * 0.9).toFixed(1));
  const headroom = 1.2;
  const total = Number((weights + kv + headroom).toFixed(1));
  const fits = total <= vram;

  const scaleMax = Math.max(vram, total) * 1.05;
  const wPct = (weights / scaleMax) * 100;
  const kvPct = (kv / scaleMax) * 100;
  const hPct = (headroom / scaleMax) * 100;

  return (
    <div className="pp-card p-5 sm:p-6 space-y-5">
      <div>
        <div className="pp-eyebrow">Real-Time VRAM & KV-Cache Calculator</div>
        <h3 className="text-lg sm:text-xl font-extrabold mt-0.5">Will This Model Fit on Your GPU?</h3>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 text-xs font-code">
        <label className="space-y-1.5">
          <span className="flex justify-between"><span>Model Size (Q4_K_M)</span><strong>{params}B</strong></span>
          <input type="range" min={3} max={32} step={1} value={params} onChange={(e) => setParams(Number(e.target.value))} className="pp-slider" />
        </label>
        <label className="space-y-1.5">
          <span className="flex justify-between"><span>Context Window</span><strong>{ctxK}K tokens</strong></span>
          <input type="range" min={2} max={32} step={2} value={ctxK} onChange={(e) => setCtxK(Number(e.target.value))} className="pp-slider" />
        </label>
        <label className="space-y-1.5">
          <span className="flex justify-between"><span>Your GPU VRAM</span><strong>{vram} GB</strong></span>
          <input type="range" min={4} max={48} step={2} value={vram} onChange={(e) => setVram(Number(e.target.value))} className="pp-slider" />
        </label>
      </div>

      <div className="space-y-2">
        <div className="h-7 rounded-full overflow-hidden flex border" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border-strong)' }}>
          <div style={{ width: `${wPct}%`, background: '#6D5DF6' }} title={`Weights: ${weights} GB`} />
          <div style={{ width: `${kvPct}%`, background: '#0F766E' }} title={`KV Cache: ${kv} GB`} />
          <div style={{ width: `${hPct}%`, background: '#94A3B8' }} title={`OS Headroom: ${headroom} GB`} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-code">
          <div className="flex flex-wrap gap-3">
            <span><strong style={{ color: '#6D5DF6' }}>■</strong> Weights {weights} GB</span>
            <span><strong style={{ color: '#0F766E' }}>■</strong> KV Cache {kv} GB</span>
            <span><strong style={{ color: '#64748B' }}>■</strong> Headroom {headroom} GB</span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full font-bold" style={{ background: fits ? 'var(--teal-soft)' : 'rgba(225,29,72,0.12)', color: fits ? 'var(--teal)' : '#BE123C' }}>
            {total} GB / {vram} GB · {fits ? 'FITS 100% GPU ✓' : 'SPILLS TO RAM / OOM'}
          </span>
        </div>
      </div>
    </div>
  );
}

const HOPS = [
  { label: 'Browser', note: 'User clicks "Open Feed" → builds HTTPS GET request.' },
  { label: 'DNS', note: 'Translates domain name into the server’s numeric IP address.' },
  { label: 'API Gateway', note: 'Checks TLS encryption, rate limits & user session token.' },
  { label: 'Redis Cache', note: 'Checks RAM cache first — if hit, replies in < 2 milliseconds!' },
  { label: 'PostgreSQL', note: 'On cache miss, fetches durable rows & refreshes Redis.' },
  { label: 'Queue / Worker', note: 'Pushes slow jobs (emails, notifications) off the fast path.' },
];

export function HttpPacketVisualizer() {
  const [hop, setHop] = useState(0);
  const [animating, setAnimating] = useState(false);

  const send = () => {
    if (animating) return;
    setAnimating(true);
    setHop(0);
    let i = 0;
    const t = setInterval(() => {
      i++;
      if (i >= HOPS.length) {
        clearInterval(t);
        setAnimating(false);
      } else {
        setHop(i);
      }
    }, 480);
  };

  return (
    <div className="pp-card p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="pp-eyebrow">Live Request Animator</div>
          <h3 className="text-lg sm:text-xl font-extrabold mt-0.5">Follow 1 Click Across the Entire Backend</h3>
        </div>
        <button type="button" onClick={send} className="pp-pill-primary !py-1.5 !px-4 !text-xs">
          <Send size={13} /> {animating ? 'Sending...' : 'Send Request'}
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
        {HOPS.map((h, i) => (
          <button
            key={h.label}
            type="button"
            onClick={() => setHop(i)}
            className="rounded-xl p-3 border text-center transition-all cursor-pointer"
            style={{
              background: i === hop ? 'var(--accent)' : 'var(--bg-soft)',
              color: i === hop ? '#fff' : 'var(--ink)',
              borderColor: i === hop ? 'var(--accent)' : 'var(--border)',
              transform: i === hop ? 'translateY(-2px)' : 'none',
            }}
          >
            <div className="text-[0.65rem] font-code opacity-75">0{i + 1}</div>
            <div className="text-xs font-bold mt-0.5">{h.label}</div>
          </button>
        ))}
      </div>
      <div className="rounded-xl px-4 py-3 text-sm border" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}>
        <strong>{HOPS[hop].label}:</strong> {HOPS[hop].note}
      </div>
    </div>
  );
}

export function PromptAnatomyVisualizer() {
  const [role, setRole] = useState('Patient Python & SQL tutor');
  const [task, setTask] = useState('Explain LEFT JOIN vs INNER JOIN');
  const [context, setContext] = useState('Complete beginner with zero CS degree');
  const [constraints, setConstraints] = useState('No jargon without plain-English meaning; max 150 words');
  const [format, setFormat] = useState('1 analogy + 1 tiny table example + 1 quiz question');
  const [copied, setCopied] = useState(false);

  const built = `ROLE: ${role}\nTASK: ${task}\nCONTEXT: ${context}\nCONSTRAINTS: ${constraints}\nOUTPUT FORMAT: ${format}`;

  return (
    <div className="pp-card p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="pp-eyebrow">Interactive 5-Part Prompt Builder</div>
          <h3 className="text-lg sm:text-xl font-extrabold mt-0.5">Turn Vague Prompts Into Reliable Specs</h3>
        </div>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(built);
            setCopied(true);
            setTimeout(() => setCopied(false), 1200);
          }}
          className="pp-pill-primary !py-1.5 !px-3.5 !text-xs"
        >
          {copied ? <><Check size={13} /> Copied</> : <><Copy size={13} /> Copy Prompt</>}
        </button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2.5 text-xs">
          {[
            ['1. Role', role, setRole],
            ['2. Task', task, setTask],
            ['3. Context', context, setContext],
            ['4. Constraints', constraints, setConstraints],
            ['5. Output Format', format, setFormat],
          ].map(([label, val, setter]) => (
            <label key={String(label)} className="block space-y-1">
              <span className="font-code font-bold" style={{ color: 'var(--teal)' }}>{label as string}</span>
              <input
                value={val as string}
                onChange={(e) => (setter as (v: string) => void)(e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink)' }}
              />
            </label>
          ))}
        </div>
        <pre className="pp-surface-dark !rounded-2xl p-4 font-code text-xs leading-relaxed whitespace-pre-wrap overflow-x-auto">
          {built}
        </pre>
      </div>
    </div>
  );
}

const OWASP = [
  { id: 'LLM01', name: 'Prompt Injection', risk: 'Hidden text inside PDFs/emails hijacks agent instructions.', defense: 'Isolate untrusted text, enforce tool permissions in code, never rely on prompt wording alone.' },
  { id: 'LLM02', name: 'Sensitive Info Disclosure', risk: 'Model leaks secrets, API keys, or private user PII.', defense: 'Redact PII before inference, enforce RBAC on RAG chunks, never embed secrets in prompts.' },
  { id: 'LLM03', name: 'Excessive Agency', risk: 'Agent holds destructive tools (`delete`, `pay`) without approval.', defense: 'Principle of Least Agency: read-only by default + human approval gates for risky actions.' },
  { id: 'LLM04', name: 'Supply Chain / Slopsquatting', risk: 'AI hallucinates a fake package name that attackers register maliciously.', defense: 'Verify every package on PyPI/npm before installing; pin lockfiles and scan deps.' },
  { id: 'LLM06', name: 'Unbounded Consumption', risk: 'Infinite agent loops or giant inputs drain GPU/API budgets.', defense: 'Cap `maxSteps`, set timeouts, rate-limit per user, and set strict billing alerts.' },
  { id: 'LLM10', name: 'Improper Output Handling', risk: 'Blindly running LLM HTML/SQL output causes XSS or SQLi.', defense: 'Treat model output like untrusted user input — escape HTML and validate JSON schemas.' },
];

export function OwaspMatrixVisualizer() {
  const [selected, setSelected] = useState(OWASP[0]);
  return (
    <div className="pp-card p-5 sm:p-6 space-y-4">
      <div>
        <div className="pp-eyebrow">OWASP Top 10 for LLM Apps (2026)</div>
        <h3 className="text-lg sm:text-xl font-extrabold mt-0.5">Click Any AI Risk to See Its Engineering Defense</h3>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {OWASP.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className="text-left rounded-xl p-3 border transition-all cursor-pointer"
            style={{
              background: selected.id === item.id ? 'var(--accent)' : 'var(--bg-soft)',
              color: selected.id === item.id ? '#fff' : 'var(--ink)',
              borderColor: selected.id === item.id ? 'var(--accent)' : 'var(--border)',
            }}
          >
            <div className="text-[0.66rem] font-code opacity-80 flex items-center gap-1">
              <ShieldAlert size={11} /> {item.id}
            </div>
            <div className="text-xs font-bold mt-0.5">{item.name}</div>
          </button>
        ))}
      </div>
      <div className="rounded-2xl p-4 border space-y-2 text-sm" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
        <div className="font-bold" style={{ color: 'var(--ink)' }}>{selected.id}: {selected.name}</div>
        <p style={{ color: 'var(--ink-secondary)' }}><strong>Risk:</strong> {selected.risk}</p>
        <p style={{ color: 'var(--teal)' }}><strong>Defense:</strong> {selected.defense}</p>
      </div>
    </div>
  );
}
