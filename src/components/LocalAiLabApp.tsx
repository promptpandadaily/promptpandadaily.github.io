import { useEffect, useState } from 'react';
import { Copy, Check, ExternalLink, Plane, Cpu, X, Wrench, CheckCircle2, Bug, ArrowRight } from 'lucide-react';
import { LOCAL_RUNTIMES, MODEL_FAMILIES, FLIGHT_CHECKLIST, type LocalRuntime, type ModelFamily } from '@/data/local-ai';
import { VramBarVisualizer } from './InteractiveVisualizers';
import { FormattedText } from './FormattedText';
import { addBug } from '@/lib/progress';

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
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [openRuntime, setOpenRuntime] = useState<LocalRuntime | null>(null);
  const [openModel, setOpenModel] = useState<ModelFamily | null>(null);
  const [savedBug, setSavedBug] = useState<string | null>(null);

  const rec = recommend(ram, vram);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const h = window.location.hash.slice(1);
      if (h.startsWith('rt-')) {
        const found = LOCAL_RUNTIMES.find((r) => `rt-${r.id}` === h);
        if (found) setOpenRuntime(found);
      } else if (h.startsWith('model-')) {
        const found = MODEL_FAMILIES.find((m) => `model-${m.id}` === h);
        if (found) setOpenModel(found);
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenRuntime(null);
        setOpenModel(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const copy = (key: string, txt: string) => {
    navigator.clipboard?.writeText(txt);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1300);
  };

  return (
    <div className="space-y-12">
      {/* Interactive Hardware Recommender */}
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
            <button type="button" onClick={() => copy('rec', rec.cmd)} className="pp-pill-light w-full">
              {copiedKey === 'rec' ? <><Check size={14} /> Command Copied!</> : <><Copy size={14} /> Copy Run Command</>}
            </button>
          </div>
        </div>
      </section>

      <VramBarVisualizer />

      {/* 9 Local Runtimes — Click opens unmistakable full Slide-Over Setup & Troubleshooting Drawer! */}
      <section className="space-y-5">
        <div>
          <div className="pp-eyebrow">All 9 Local LLM Runtimes</div>
          <h2 className="text-2xl font-extrabold mt-0.5">Click Any Runtime — Full Setup &amp; Troubleshooting Drawer Opens</h2>
          <p className="text-sm mt-1" style={{ color: 'var(--ink-muted)' }}>
            Each card opens step-by-step installation, verification checks, copyable commands for Windows/Mac/Linux, and exact fixes if you get stuck.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {LOCAL_RUNTIMES.map((rt) => (
            <button
              key={rt.id}
              id={`rt-${rt.id}`}
              type="button"
              onClick={() => {
                setOpenModel(null);
                setSavedBug(null);
                setOpenRuntime(rt);
              }}
              className="group text-left pp-card pp-card-hover p-5 space-y-2 cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-extrabold text-base group-hover:underline">{rt.name}</span>
                  <span className="pp-badge !text-[0.6rem]">{rt.category}</span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>{rt.bestFor}</p>
              </div>
              <div className="flex items-center justify-between pt-2 text-[0.72rem] font-code">
                <span style={{ color: 'var(--ink-muted)' }}>{rt.port}</span>
                <span className="font-bold inline-flex items-center gap-1" style={{ color: 'var(--teal)' }}>
                  Open Guide <ArrowRight size={12} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 6 Open-Weight Model Families — Click opens unmistakable Model Drawer! */}
      <section className="space-y-5">
        <div>
          <div className="pp-eyebrow">All 6 Open-Weight Model Families</div>
          <h2 className="text-2xl font-extrabold mt-0.5">Click Any Model Family for Run Tags &amp; Picking Tips</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {MODEL_FAMILIES.map((m) => (
            <button
              key={m.id}
              id={`model-${m.id}`}
              type="button"
              onClick={() => {
                setOpenRuntime(null);
                setOpenModel(m);
              }}
              className="group text-left pp-card pp-card-hover p-5 space-y-2 cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-extrabold text-base group-hover:underline">{m.name}</span>
                  <span className="text-[0.66rem] font-code" style={{ color: 'var(--teal)' }}>{m.creator}</span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>{m.bestUse}</p>
              </div>
              <div className="flex items-center justify-between pt-2 text-[0.72rem] font-code">
                <span style={{ color: 'var(--ink-muted)' }}>{m.typicalSizes}</span>
                <span className="font-bold inline-flex items-center gap-1" style={{ color: 'var(--accent-ink)' }}>
                  Inspect <ArrowRight size={12} />
                </span>
              </div>
            </button>
          ))}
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

      {/* FULL SLIDE-OVER DRAWER FOR RUNTIME SETUP + TROUBLESHOOTING */}
      {openRuntime && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          style={{ background: 'rgba(11, 16, 32, 0.56)', backdropFilter: 'blur(5px)' }}
          onClick={() => setOpenRuntime(null)}
        >
          <aside
            className="w-full max-w-xl h-full overflow-y-auto border-l shadow-2xl p-6 sm:p-7 flex flex-col gap-6"
            style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-strong)', animation: 'pp-fade-up 0.2s ease both' }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label={`${openRuntime.name} setup guide`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="pp-badge">{openRuntime.category}</span>
                  <span className="pp-badge pp-badge-teal">{openRuntime.port}</span>
                  <span className="pp-badge pp-badge-neutral">{openRuntime.license}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold mt-2">{openRuntime.name}</h2>
                <p className="text-sm mt-1.5 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {openRuntime.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpenRuntime(null)}
                className="h-9 w-9 inline-flex items-center justify-center rounded-full border shrink-0 cursor-pointer"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
                aria-label="Close runtime guide"
              >
                <X size={16} />
              </button>
            </div>

            {/* OS Tabs right inside drawer */}
            <div className="pp-surface-dark p-5 !rounded-2xl space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-code uppercase tracking-wider text-teal-300">1. Install Command</div>
                <div className="flex rounded-full bg-white/10 p-0.5 text-[0.7rem] font-code">
                  {(['windows', 'macos', 'linux'] as const).map((o) => (
                    <button
                      key={o}
                      type="button"
                      onClick={() => setOs(o)}
                      className={`px-2.5 py-0.5 rounded-full cursor-pointer capitalize ${os === o ? 'bg-white text-slate-900 font-bold' : 'text-slate-300'}`}
                    >
                      {o}
                    </button>
                  ))}
                </div>
              </div>
              <pre className="text-xs font-code text-slate-100 bg-black/30 p-3.5 rounded-xl whitespace-pre-wrap overflow-x-auto leading-relaxed">
                {openRuntime.installCmd[os]}
              </pre>
              <button
                type="button"
                onClick={() => copy(`inst-${openRuntime.id}`, openRuntime.installCmd[os])}
                className="pp-pill-light !py-1.5 !px-3.5 !text-xs"
              >
                {copiedKey === `inst-${openRuntime.id}` ? <><Check size={12} /> Copied!</> : <><Copy size={12} /> Copy {os} command</>}
              </button>
            </div>

            {/* Step-by-step first run */}
            <div className="space-y-2.5">
              <div className="pp-eyebrow">2. Step-by-Step First Run</div>
              <ol className="space-y-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {openRuntime.steps.map((st, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="font-code font-bold shrink-0" style={{ color: 'var(--teal)' }}>0{idx + 1}.</span>
                    <span><FormattedText text={st} /></span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Verify check */}
            <div className="rounded-2xl p-4 border space-y-2" style={{ background: 'var(--teal-soft)', borderColor: 'rgba(15,118,110,0.28)' }}>
              <div className="text-xs font-code font-bold uppercase tracking-wider flex items-center gap-1.5" style={{ color: 'var(--teal)' }}>
                <CheckCircle2 size={13} /> 3. Verify It Works
              </div>
              <pre className="text-xs font-code whitespace-pre-wrap" style={{ color: 'var(--ink)' }}>{openRuntime.verifyCmd}</pre>
            </div>

            {/* Stuck? Troubleshooting Fixes */}
            <div className="space-y-3">
              <div className="pp-eyebrow flex items-center gap-1.5">
                <Wrench size={13} /> 4. Stuck? Common Issues &amp; Exact Fixes
              </div>
              {openRuntime.troubleshooting.map((tb) => (
                <div key={tb.problem} className="rounded-xl p-4 border space-y-1.5 text-xs" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
                  <div className="font-bold" style={{ color: '#BE123C' }}>{tb.problem}</div>
                  <p className="leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    <strong>Fix:</strong> <FormattedText text={tb.fix} />
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      addBug({ error: `${openRuntime.name}: ${tb.problem}`, cause: 'Local AI runtime setup/runtime issue', fix: tb.fix });
                      setSavedBug(tb.problem);
                    }}
                    className="pp-pill-ghost !py-1 !px-2.5 !text-[0.68rem] mt-1"
                  >
                    <Bug size={11} /> {savedBug === tb.problem ? 'Saved to Bug Log ✓' : '+ Save to Bug Log'}
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t flex flex-wrap gap-2 mt-auto" style={{ borderColor: 'var(--border)' }}>
              <a href={openRuntime.officialUrl} target="_blank" rel="noopener noreferrer" className="pp-pill-primary !text-xs">
                Official {openRuntime.name} Site <ExternalLink size={12} />
              </a>
              <a href="/output-decoder" className="pp-pill-ghost !text-xs">
                Paste Error in Decoder →
              </a>
            </div>
          </aside>
        </div>
      )}

      {/* FULL SLIDE-OVER DRAWER FOR MODEL FAMILY */}
      {openModel && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          style={{ background: 'rgba(11, 16, 32, 0.56)', backdropFilter: 'blur(5px)' }}
          onClick={() => setOpenModel(null)}
        >
          <aside
            className="w-full max-w-md h-full overflow-y-auto border-l shadow-2xl p-6 flex flex-col gap-5"
            style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-strong)', animation: 'pp-fade-up 0.2s ease both' }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label={`${openModel.name} details`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="pp-badge">{openModel.license}</span>
                <h2 className="text-2xl font-extrabold mt-2">{openModel.name}</h2>
                <div className="text-xs font-code mt-0.5" style={{ color: 'var(--teal)' }}>By {openModel.creator}</div>
              </div>
              <button type="button" onClick={() => setOpenModel(null)} className="h-9 w-9 inline-flex items-center justify-center rounded-full border cursor-pointer" style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}>
                <X size={16} />
              </button>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>{openModel.summary}</p>
            <div className="rounded-xl p-4 border text-xs space-y-1.5" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
              <div><strong>Strengths:</strong> {openModel.strengths}</div>
              <div><strong>Sizes:</strong> {openModel.typicalSizes}</div>
              <div><strong>Minimum Hardware:</strong> {openModel.minRam}</div>
              <div><strong>Picking Tip:</strong> <FormattedText text={openModel.pickTip} /></div>
            </div>
            <div className="pp-surface-dark p-4 !rounded-2xl space-y-2.5">
              <div className="text-xs font-code text-teal-300">Quick Ollama Run Command</div>
              <pre className="text-xs font-code text-slate-100 bg-black/30 p-3 rounded-xl">ollama run {openModel.ollamaTag}</pre>
              <button type="button" onClick={() => copy(`mdl-${openModel.id}`, `ollama run ${openModel.ollamaTag}`)} className="pp-pill-light !py-1.5 !px-3.5 !text-xs">
                {copiedKey === `mdl-${openModel.id}` ? <><Check size={12} /> Copied!</> : <><Copy size={12} /> Copy command</>}
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
