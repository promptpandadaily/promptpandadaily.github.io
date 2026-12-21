import { useState } from 'react';
import { Compass, ArrowRight, Sparkles, CheckCircle2, Layers } from 'lucide-react';
import { CAREER_FILTERS, CAREER_ROLES, TRANSITION_PLAYBOOK, APPROACH_2026 } from '@/data/careers';
import { FormattedText } from './FormattedText';

type TabId = 'roles' | 'fde' | 'transition' | 'approach';

export default function CareersApp({ baseUrl }: { baseUrl: string }) {
  const [tab, setTab] = useState<TabId>('roles');
  const [filter, setFilter] = useState<string>('all');
  const baseClean = (baseUrl || '/').replace(/\/+$/, '');

  const visibleRoles = CAREER_ROLES.filter((r) => filter === 'all' || r.group === filter);
  const fde = CAREER_ROLES.find((r) => r.id === 'fde')!;

  return (
    <div className="space-y-8">
      {/* Main Career Advice Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl border w-fit" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
        {([
          ['roles', 'All Career Options (10)'],
          ['fde', 'What Is FDE? (Deep Dive)'],
          ['transition', 'Career Switch Advice'],
          ['approach', 'How to Approach CS / AI / ML'],
        ] as [TabId, string][]).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer"
            style={{
              background: tab === id ? 'var(--ink)' : 'transparent',
              color: tab === id ? 'var(--bg)' : 'var(--ink-secondary)',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* TAB 1: ALL 10 CAREER PATHS */}
      {tab === 'roles' && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {CAREER_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className="rounded-full px-3.5 py-1.5 text-xs font-semibold border cursor-pointer"
                style={{
                  background: filter === f.id ? 'var(--accent)' : 'var(--bg-elevated)',
                  color: filter === f.id ? '#fff' : 'var(--ink-secondary)',
                  borderColor: filter === f.id ? 'var(--accent)' : 'var(--border)',
                }}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-5">
            {visibleRoles.map((role) => (
              <article key={role.id} id={role.id} className="pp-card p-6 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="pp-badge">{role.group}</span>
                    <span className="pp-badge pp-badge-teal">Entry: {role.beginnerFriendly}</span>
                  </div>
                  <h2 className="text-2xl font-extrabold">{role.title}</h2>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>{role.summary}</p>

                  <div className="space-y-1.5">
                    <div className="text-[0.68rem] font-code uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>What You Actually Do Day-to-Day</div>
                    <ul className="space-y-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                      {role.dayToDay.map((d) => (
                        <li key={d} className="flex gap-2">
                          <CheckCircle2 size={13} className="shrink-0 mt-0.5" style={{ color: 'var(--teal)' }} />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {role.coreSkills.map((s) => (
                      <span key={s} className="pp-badge pp-badge-neutral !text-[0.62rem]">{s}</span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t space-y-2 text-xs" style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}>
                  <div><strong>Best First Project:</strong> {role.firstPortfolioProject}</div>
                  <div><strong>Stepping Stone:</strong> {role.steppingStone}</div>
                  <div><strong>Tracks:</strong> {role.recommendedTracks.join(' · ')}</div>
                  <div><strong>Certs:</strong> {role.certs.join(' · ')}</div>
                  <p className="pt-1 italic" style={{ color: 'var(--ink-muted)' }}>{role.indiaGlobalContext}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: COMPLETE FDE DEEP DIVE */}
      {tab === 'fde' && (
        <div id="fde-guide" className="space-y-6">
          <div className="pp-surface-dark p-7 sm:p-10 space-y-4">
            <div className="text-xs font-code uppercase tracking-widest text-teal-300 flex items-center gap-1.5">
              <Compass size={14} /> Complete Encyclopedia Guide
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              What Is a Forward Deployed Engineer (<span className="font-editorial font-normal text-violet-300">FDE</span>)?
            </h2>
            <p className="text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
              An FDE is NOT a generic salesperson and NOT someone sitting isolated writing theory. Pioneered by <strong>Palantir</strong> and now heavily hired by <strong>OpenAI, Anthropic, and enterprise AI companies</strong>, an FDE owns the entire gap between a raw AI demo and a secure, trusted system running inside a real customer’s messy environment.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div className="pp-card p-6 space-y-3">
              <div className="pp-eyebrow">Palantir-Style FDE</div>
              <h3 className="text-xl font-extrabold">Heavy Data &amp; Operations</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Focuses on unifying messy legacy enterprise databases, cleaning complex pipelines, modeling real-world ontologies (linked objects like Factories → Shipments → Orders), strict access controls (RBAC), and high-stakes deployments.
              </p>
            </div>
            <div className="pp-card p-6 space-y-3">
              <div className="pp-eyebrow">OpenAI / Anthropic-Style FDE</div>
              <h3 className="text-xl font-extrabold">Applied AI, Agents &amp; Evals</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Builds production harnesses around frontier &amp; open-weight LLMs: hybrid RAG, typed MCP tool servers, automated golden evaluation suites, latency/cost optimization, prompt-injection defense, and client engineering enablement.
              </p>
            </div>
          </div>

          <div className="pp-card p-6 sm:p-8 space-y-4">
            <h3 className="text-xl font-extrabold">Complete FDE Checklist (Study Self-Paced Inside Prompt Panda)</h3>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              {fde.coreSkills.map((sk) => (
                <div key={sk} className="rounded-xl p-3 border flex items-center gap-2.5" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
                  <Sparkles size={14} style={{ color: 'var(--accent)' }} />
                  <span className="font-semibold">{sk}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={`${baseClean}/courses/python-mastery`} className="pp-pill-primary !text-xs">Start Python Mastery <ArrowRight size={14} /></a>
              <a href={`${baseClean}/tracks/fde-delivery-and-certifications`} className="pp-pill-ghost !text-xs">Open FDE Delivery Lesson</a>
              <a href={`${baseClean}/dashboard#certs`} className="pp-pill-ghost !text-xs">Certification Checklist</a>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CAREER SWITCH ADVICE */}
      {tab === 'transition' && (
        <div className="grid md:grid-cols-2 gap-5">
          {TRANSITION_PLAYBOOK.map((item) => (
            <div key={item.phase} className="pp-card p-6 sm:p-7 space-y-2.5">
              <div className="pp-eyebrow">{item.phase}</div>
              <h2 className="text-xl font-extrabold">{item.title}</h2>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                <FormattedText text={item.body} />
              </p>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: HOW TO APPROACH CS, AI & ML IN 2026 */}
      {tab === 'approach' && (
        <div className="space-y-5">
          {APPROACH_2026.map((row) => (
            <div key={row.topic} className="pp-card p-6 space-y-3">
              <div className="flex items-center gap-2">
                <Layers size={16} style={{ color: 'var(--accent)' }} />
                <h2 className="text-xl font-extrabold">{row.topic}</h2>
              </div>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div className="rounded-xl p-3.5 border" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
                  <div className="text-[0.68rem] font-code uppercase font-bold mb-1" style={{ color: 'var(--ink-muted)' }}>What Changed</div>
                  <p style={{ color: 'var(--ink-secondary)' }}><FormattedText text={row.changed} /></p>
                </div>
                <div className="rounded-xl p-3.5 border" style={{ background: 'var(--teal-soft)', borderColor: 'rgba(15,118,110,0.22)' }}>
                  <div className="text-[0.68rem] font-code uppercase font-bold mb-1" style={{ color: 'var(--teal)' }}>What Still Matters Deeply</div>
                  <p style={{ color: 'var(--ink)' }}><FormattedText text={row.stillMatters} /></p>
                </div>
                <div className="rounded-xl p-3.5 border" style={{ background: 'var(--accent-soft)', borderColor: 'rgba(109,93,246,0.22)' }}>
                  <div className="text-[0.68rem] font-code uppercase font-bold mb-1" style={{ color: 'var(--accent-ink)' }}>Exact Next Step Here</div>
                  <p style={{ color: 'var(--ink)' }}><FormattedText text={row.action} /></p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
