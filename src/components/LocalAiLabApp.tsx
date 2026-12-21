import { useState } from 'react';
import { Copy, Check, ExternalLink, Plane, Cpu } from 'lucide-react';
import { LOCAL_RUNTIMES, MODEL_FAMILIES, FLIGHT_CHECKLIST, type LocalRuntime, type ModelFamily } from '@/data/local-ai';
import { VramBarVisualizer } from './InteractiveVisualizers';

function recommend(ram: number, vram: number) {
  if (vram >= 24) return { model: 'Qwen3 32B (Q4_K_M)', ctx: '16K–32K', cmd: 'ollama run qwen3:32b', gui: 'LM Studio', cli: 'Ollama / vLLM', note: 'Workstation power — runs coding agents & heavy local RAG smoothly.' };
  if (vram >= 12) return { model: 'Qwen3 14B (Q4_K_M)', ctx: '16K', cmd: 'ollama run qwen3:14b', gui: 'LM Studio', cli: 'Ollama', note: 'Sweet spot for crisp coding, structured JSON & local PDFs.' };
  if (vram >= 8) return { model: 'Qwen3 8B (Q4_K_M)', ctx: '8K', cmd: 'ollama run qwen3:8b', gui: 'LM Studio / Jan', cli: 'Ollama', note: '100% GPU speed for everyday learning, Python & offline coding.' };
  if (vram >= 4) return { model: 'Gemma 3 4B (Q4_K_M)', ctx: '4K–8K', cmd: 'ollama run gemma3:4b', gui: 'LM Studio', cli: 'Ollama', note: 'Compact laptop pick with fast responses inside tight VRAM.' };
  if (ram >= 16) return { model: 'Qwen3 4B / DeepSeek-R1 7B (CPU)', ctx: '4K', cmd: 'ollama run qwen3:4b', gui: 'GPT4All / Jan', cli: 'Ollama / llama.cpp', note: 'No dedicated GPU — slower CPU tokens, great for calm reading & study.' };
  return { model: 'Phi-4-mini 3.8B (CPU-only)', ctx: '4K', cmd: 'ollama run phi4-mini', gui: 'GPT4All', cli: 'Ollama', note: 'Featherweight pick built specifically for 8 GB RAM everyday laptops.' };
}

export default function LocalAiLabApp() {
  const [os, setOs] = useState<'windows' | 'macos' | 'linux'>('windows');
  const [ram, setRam] = useState(16);
  const [vram, setVram] = useState(8);
  const [copied, setCopied] = useState(false);
  const [activeRuntime, setActiveRuntime] = useState<LocalRuntime>(LOCAL_RUNTIMES[0]);
  const [activeModel, setActiveModel] = useState<ModelFamily>(MODEL_FAMILIES[0]);

  const rec = recommend(ram, vram);

  const copy = (txt: string) => {
    navigator.clipboard?.writeText(txt);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-12">
      {/* Interactive Hardware Recommender (Fixed light pill button inside dark card!) */}
      <section className="pp-card p-6 sm:p-8 space-y-6">
        <div>
          <div className="pp-eyebrow">Interactive Hardware Picker</div>
          <h2 className="text-2xl font-extrabold mt-0.5">Find the Best Offline AI Model for Your Exact Laptop</h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 text-sm">
          <label className="space-y-1.5">
            <span className="font-code text-xs font-bold" style={{ color: 'var(--ink-muted)' }}>Operating System</span>
            <select value={os} onChange={(e) => setOs(e.target.value as 'windows' | 'macos' | 'linux')} className="w-full rounded-xl border px-3.5 py-2.5 font-semibold" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border-strong)', color: 'var(--ink)' }}>
              <option value="windows">Windows 11 / 10</option>
              <option value="macos">macOS (Apple Silicon / Intel)</option>
              <option value="linux">Linux (Ubuntu / Fedora)</option>
            </select>
          </label>
          <label className="space-y-1.5">
            <span className="font-code text-xs font-bold" style={{ color: 'var(--ink-muted)' }}>System RAM</span>
            <select value={ram} onChange={(e) => setRam(Number(e.target.value))} className="w-full rounded-xl border px-3.5 py-2.5 font-semibold" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border-strong)', color: 'var(--ink)' }}>
              {[8, 16, 32, 64].map((v) => <option key={v} value={v}>{v} GB RAM</option>)}
            </select>
          </label>
          <label className="space-y-1.5">
            <span className="font-code text-xs font-bold" style={{ color: 'var(--ink-muted)' }}>Dedicated GPU VRAM</span>
            <select value={vram} onChange={(e) => setVram(Number(e.target.value))} className="w-full rounded-xl border px-3.5 py-2.5 font-semibold" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border-strong)', color: 'var(--ink)' }}>
              {[0, 4, 6, 8, 12, 16, 24, 48].map((v) => <option key={v} value={v}>{v === 0 ? 'None (CPU / Integrated)' : `${v} GB VRAM`}</option>)}
            </select>
          </label>
        </div>

        <div className="pp-surface-dark p-6 !rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="text-xs font-code uppercase tracking-wider text-teal-300 flex items-center gap-1.5">
              <Cpu size={13} /> Recommended Match · {os.toUpperCase()}
            </div>
            <div className="text-2xl font-extrabold text-white">{rec.model}</div>
            <p className="text-sm text-slate-300 max-w-xl">{rec.note}</p>
            <div className="flex flex-wrap gap-2 text-xs font-code text-slate-200 pt-1">
              <span className="px-2.5 py-1 rounded-full bg-white/10">Safe Context: {rec.ctx}</span>
              <span className="px-2.5 py-1 rounded-full bg-white/10">GUI: {rec.gui}</span>
              <span className="px-2.5 py-1 rounded-full bg-white/10">CLI: {rec.cli}</span>
            </div>
          </div>
          <div className="space-y-2.5 shrink-0">
            <pre className="text-xs font-code px-4 py-2.5 rounded-xl bg-black/35 text-teal-200">{rec.cmd}</pre>
            <button type="button" onClick={() => copy(rec.cmd)} className="pp-pill-light w-full">
              {copied ? <><Check size={14} /> Command Copied!</> : <><Copy size={14} /> Copy Run Command</>}
            </button>
          </div>
        </div>
      </section>

      <VramBarVisualizer />

      {/* 9 Clickable Local Runtimes */}
      <section className="space-y-5">
        <div>
          <div className="pp-eyebrow">All 9 Local LLM Runtimes</div>
          <h2 className="text-2xl font-extrabold mt-0.5">Click Any Runtime to View Full Setup Commands</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {LOCAL_RUNTIMES.map((rt) => {
            const active = activeRuntime.id === rt.id;
            return (
              <button
                key={rt.id}
                id={`rt-${rt.id}`}
                type="button"
                onClick={() => setActiveRuntime(rt)}
                className="text-left pp-card pp-card-hover p-4 space-y-1.5 cursor-pointer"
                style={{ borderColor: active ? 'var(--accent)' : 'var(--border)', background: active ? 'var(--accent-soft)' : 'var(--bg-elevated)' }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-extrabold text-sm">{rt.name}</span>
                  <span className="pp-badge !text-[0.6rem]">{rt.category}</span>
                </div>
                <p className="text-xs line-clamp-2" style={{ color: 'var(--ink-secondary)' }}>{rt.bestFor}</p>
                <div className="text-[0.68rem] font-code" style={{ color: 'var(--teal)' }}>{rt.port}</div>
              </button>
            );
          })}
        </div>
        <div className="pp-card p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-extrabold">{activeRuntime.name}</h3>
              <p className="text-sm mt-1" style={{ color: 'var(--ink-secondary)' }}>{activeRuntime.summary}</p>
            </div>
            <a href={activeRuntime.officialUrl} target="_blank" rel="noopener noreferrer" className="pp-pill-ghost !text-xs">
              Official Site <ExternalLink size={12} />
            </a>
          </div>
          <div className="flex flex-wrap gap-2">
            {activeRuntime.highlights.map((h) => <span key={h} className="pp-badge pp-badge-teal">{h}</span>)}
          </div>
          <pre className="pp-surface-dark !rounded-xl p-4 text-xs font-code overflow-x-auto whitespace-pre-wrap">
            {`# ${os.toUpperCase()} install:\n${activeRuntime.installCmd[os]}`}
          </pre>
        </div>
      </section>

      {/* 6 Clickable Open-Weight Model Families */}
      <section className="space-y-5">
        <div>
          <div className="pp-eyebrow">All 6 Open-Weight Model Families</div>
          <h2 className="text-2xl font-extrabold mt-0.5">Click Any Model Family to Inspect Strengths &amp; Tags</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {MODEL_FAMILIES.map((m) => {
            const active = activeModel.id === m.id;
            return (
              <button
                key={m.id}
                id={`model-${m.id}`}
                type="button"
                onClick={() => setActiveModel(m)}
                className="text-left pp-card pp-card-hover p-4 space-y-1.5 cursor-pointer"
                style={{ borderColor: active ? 'var(--accent)' : 'var(--border)', background: active ? 'var(--accent-soft)' : 'var(--bg-elevated)' }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-extrabold text-sm">{m.name}</span>
                  <span className="text-[0.66rem] font-code" style={{ color: 'var(--teal)' }}>{m.creator}</span>
                </div>
                <p className="text-xs line-clamp-2" style={{ color: 'var(--ink-secondary)' }}>{m.bestUse}</p>
                <div className="text-[0.68rem] font-code" style={{ color: 'var(--ink-muted)' }}>{m.typicalSizes}</div>
              </button>
            );
          })}
        </div>
        <div className="pp-card p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl font-extrabold">{activeModel.name} — {activeModel.creator}</h3>
            <span className="pp-badge">{activeModel.license}</span>
          </div>
          <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>{activeModel.summary}</p>
          <div className="flex flex-wrap items-center gap-3 text-xs font-code">
            <span className="pp-badge pp-badge-neutral">Min Hardware: {activeModel.minRam}</span>
            <span className="pp-badge pp-badge-teal">ollama run {activeModel.ollamaTag}</span>
          </div>
        </div>
      </section>

      {/* 6-Hour Flight Offline Capstone */}
      <section className="pp-surface-dark p-6 sm:p-8 space-y-4">
        <div className="text-xs font-code uppercase tracking-wider text-teal-300 flex items-center gap-1.5">
          <Plane size={14} /> Offline Flight Capstone
        </div>
        <h2 className="text-2xl font-extrabold text-white">The 6-Hour Airplane-Mode Coding Checklist</h2>
        <ul className="grid sm:grid-cols-2 gap-3 text-sm text-slate-200">
          {FLIGHT_CHECKLIST.map((item, idx) => (
            <li key={idx} className="flex gap-2.5">
              <span className="text-teal-300 font-code font-bold shrink-0">0{idx + 1}.</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
