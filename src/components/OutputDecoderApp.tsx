import { useMemo, useState } from 'react';
import { Sparkles, AlertTriangle, Info, CheckCircle2, ArrowRight, Bug } from 'lucide-react';
import { decodeTerminalText, SAMPLE_OUTPUTS } from '@/data/output-decoder';
import { FormattedText } from './FormattedText';
import { addBug } from '@/lib/progress';

export default function OutputDecoderApp({ baseUrl }: { baseUrl: string }) {
  const [input, setInput] = useState(SAMPLE_OUTPUTS[0].text);
  const [saved, setSaved] = useState(false);

  const result = useMemo(() => decodeTerminalText(input), [input]);
  const baseClean = (baseUrl || '/').replace(/\/+$/, '');

  return (
    <div className="space-y-6">
      <div className="pp-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="pp-eyebrow">Paste Any Output or Error — Instant Plain-English Decoder</div>
          <span className="text-xs font-code" style={{ color: 'var(--teal)' }}>100% private · runs in your browser</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SAMPLE_OUTPUTS.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => {
                setInput(s.text);
                setSaved(false);
              }}
              className="rounded-full px-3 py-1 text-[0.7rem] font-code border cursor-pointer transition-colors"
              style={{
                background: input === s.text ? 'var(--accent)' : 'var(--bg-soft)',
                color: input === s.text ? '#fff' : 'var(--ink-secondary)',
                borderColor: input === s.text ? 'var(--accent)' : 'var(--border)',
              }}
            >
              {s.label}
            </button>
          ))}
        </div>

        <textarea
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setSaved(false);
          }}
          rows={5}
          placeholder="Paste ANY output from PowerShell, Bash/Zsh, Python, Java, C++, Node.js, Git, SQL, or Ollama..."
          className="w-full rounded-2xl border p-4 font-code text-xs sm:text-sm outline-none leading-relaxed"
          style={{ background: '#172033', color: '#F1F5F9', borderColor: 'rgba(255,255,255,0.14)' }}
        />
      </div>

      {result ? (
        <div className="pp-card p-6 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b" style={{ borderColor: 'var(--border)' }}>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1 text-[0.68rem] font-code font-bold px-2.5 py-0.5 rounded-full"
                  style={{
                    background:
                      result.rule.status === 'info'
                        ? 'var(--teal-soft)'
                        : result.rule.status === 'warning'
                        ? 'rgba(245, 158, 11, 0.16)'
                        : 'rgba(225, 29, 72, 0.13)',
                    color:
                      result.rule.status === 'info'
                        ? 'var(--teal)'
                        : result.rule.status === 'warning'
                        ? '#B45309'
                        : '#BE123C',
                  }}
                >
                  {result.rule.status === 'info' && <><Info size={12} /> Normal Output (Not an Error)</>}
                  {result.rule.status === 'warning' && <><AlertTriangle size={12} /> Warning (Easy Fix)</>}
                  {result.rule.status === 'error' && <><AlertTriangle size={12} /> Error Detected</>}
                </span>
                <span className="pp-badge">{result.rule.category}</span>
              </div>
              <h2 className="text-2xl font-extrabold">{result.rule.title}</h2>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                <FormattedText text={result.rule.summary} />
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="pp-eyebrow flex items-center gap-1.5">
              <Sparkles size={13} /> Line-by-Line / Field Breakdown
            </div>
            <div className="grid gap-3">
              {result.fields.map((f, i) => (
                <div
                  key={i}
                  className="rounded-xl p-4 border flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4"
                  style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}
                >
                  <div className="font-code text-xs font-bold shrink-0 sm:w-44 flex items-center gap-2">
                    <span style={{ color: 'var(--accent-ink)' }}>{f.term}</span>
                    {f.value && (
                      <span className="px-2 py-0.5 rounded-md border" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-strong)', color: 'var(--ink)' }}>
                        {f.value}
                      </span>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    <FormattedText text={f.meaning} />
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl p-4 border space-y-1.5" style={{ background: 'var(--teal-soft)', borderColor: 'rgba(15,118,110,0.28)' }}>
            <div className="text-xs font-code font-bold uppercase tracking-wider flex items-center gap-1.5" style={{ color: 'var(--teal)' }}>
              <CheckCircle2 size={14} /> Exact Next Step
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--ink)' }}>
              <FormattedText text={result.rule.nextStep} />
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a href={`${baseClean}${result.rule.learnHref}`} className="pp-pill-primary !text-xs">
              Open Matching Guide <ArrowRight size={14} />
            </a>
            {result.rule.status !== 'info' && (
              <button
                type="button"
                onClick={() => {
                  addBug({
                    error: input.trim().split('\n').slice(-1)[0].slice(0, 120),
                    cause: result.rule.title,
                    fix: result.rule.nextStep.replace(/[*`]/g, ''),
                  });
                  setSaved(true);
                }}
                className="pp-pill-ghost !text-xs"
              >
                <Bug size={13} /> {saved ? 'Saved to Bug Log ✓' : 'Save to My Bug Log'}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="pp-card p-6 space-y-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
          <div className="font-bold" style={{ color: 'var(--ink)' }}>No instant pattern matched that exact snippet yet.</div>
          <p>
            Try the <strong>6-Step Computer Doctor Protocol</strong>: (1) Read the <strong>very last line</strong> first, (2) Note the exact file + line number, (3) Search that exact phrase in our <a href={`${baseClean}/glossary`} className="underline font-semibold">A-Z Dictionary</a> or <a href={`${baseClean}/terminal-reference`} className="underline font-semibold">Terminal Atlas</a>, or save it in your <a href={`${baseClean}/dashboard`} className="underline font-semibold">Bug Log</a> so we can add a decoder rule for it!
          </p>
        </div>
      )}
    </div>
  );
}
