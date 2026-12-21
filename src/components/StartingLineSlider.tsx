import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const TIERS = [
  {
    label: 'Ages 5–7',
    headline: 'Visual play & first sequences (no heavy typing)',
    route: 'Start with Track 0.1 · Unplugged games & ScratchJr stories',
    href: '/tracks/kids-visual-coding',
    cert: 'Logic Foundation',
  },
  {
    label: 'Ages 7–12',
    headline: 'Scratch games, puzzles & gentle Python bridge',
    route: 'Track 0.1 → Track 0.2 · Build mazes & understand hardware',
    href: '/tracks/kids-visual-coding',
    cert: 'CS50x Week 0 Ready',
  },
  {
    label: 'Ages 13–25',
    headline: 'Full self-paced CS, Python, SQL & real portfolio projects',
    route: 'Track 0.3 → Python Mastery (12 lessons) → SQL JOINs → Web',
    href: '/courses/python-mastery',
    cert: 'Harvard CS50x / CS50P / CS50SQL',
  },
  {
    label: 'Ages 25–40',
    headline: 'Career switch into Software, AI, Cyber or FDE',
    route: 'Track 0.3 → Python Mastery → SQL → APIs → RAG & OWASP 2026',
    href: '/courses/python-mastery',
    cert: 'CS50P + AWS AI Practitioner',
  },
  {
    label: 'Ages 40–60',
    headline: 'Practical AI fluency, privacy & scam-proof digital skills',
    route: 'Track 0.2 Safe AI → Track 4 Prompting → Offline Local AI',
    href: '/tracks/computers-and-safe-ai',
    cert: 'AI Literacy & Safety',
  },
  {
    label: 'Ages 60+',
    headline: 'Calm, jargon-free computer & everyday AI confidence',
    route: 'Track 0.2 · Plain-English guides with clickable definitions',
    href: '/tracks/computers-and-safe-ai',
    cert: 'Safe Digital Confidence',
  },
  {
    label: 'FDE & Cyber',
    headline: 'Systems, defensive security, RAG evals & client delivery',
    route: 'Track 1 → Track 5 Local AI → Track 7 OWASP → Track 8 FDE',
    href: '/tracks/fde-delivery-and-certifications',
    cert: 'Security+ · AWS AI · Google ACE',
  },
];

export default function StartingLineSlider({ baseUrl }: { baseUrl: string }) {
  const [val, setVal] = useState(3);
  const tier = TIERS[val];
  const fullHref = `${(baseUrl || '/').replace(/\/+$/, '')}${tier.href}`;

  return (
    <div className="pp-card p-6 sm:p-8 space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 text-xs font-code uppercase tracking-wider" style={{ color: 'var(--teal)' }}>
          <span>Pick your starting line</span>
          <span>100% self-paced · zero deadlines</span>
        </div>
        <input
          type="range"
          min={0}
          max={TIERS.length - 1}
          value={val}
          onChange={(e) => setVal(Number(e.target.value))}
          aria-label="Choose your learning starting point"
          className="pp-slider"
        />
        <div className="flex flex-wrap justify-between gap-x-3 gap-y-1.5 text-[0.7rem] font-code pt-1" style={{ color: 'var(--ink-muted)' }}>
          {TIERS.map((t, i) => (
            <button
              key={t.label}
              type="button"
              onClick={() => setVal(i)}
              className="whitespace-nowrap cursor-pointer transition-colors"
              style={{ color: i === val ? 'var(--accent-ink)' : 'var(--ink-muted)', fontWeight: i === val ? 700 : 500 }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="rounded-2xl p-5 sm:p-6 border flex flex-col md:flex-row md:items-center justify-between gap-5"
        style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}
      >
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="pp-badge">{tier.label}</span>
            <span className="pp-badge pp-badge-teal">{tier.cert}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold">{tier.headline}</h3>
          <p className="text-sm font-code" style={{ color: 'var(--ink-secondary)' }}>
            {tier.route}
          </p>
        </div>
        <a href={fullHref} className="pp-pill-primary shrink-0 self-start md:self-center">
          Start here <ArrowRight size={15} />
        </a>
      </div>
    </div>
  );
}
