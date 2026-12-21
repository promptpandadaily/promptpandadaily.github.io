import type { ReactNode } from 'react';
import { GLOSSARY } from '@/data/glossary';

const TERMS_SORTED = GLOSSARY.flatMap((t) => [
  { label: t.term, id: t.id },
  ...(t.aliases || []).map((a) => ({ label: a, id: t.id })),
])
  .filter((x) => x.label.length >= 3 && !['int', 'str', 'def', 'set', 'all'].includes(x.label.toLowerCase()))
  .sort((a, b) => b.label.length - a.label.length);

export function openTerm(id: string) {
  window.dispatchEvent(new CustomEvent('pp-open-term', { detail: id }));
}

export function TermButton({ id, children }: { id: string; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={() => openTerm(id)}
      className="inline font-semibold underline decoration-dotted decoration-2 underline-offset-4 cursor-pointer transition-colors hover:opacity-80"
      style={{ textDecorationColor: 'var(--accent)', color: 'inherit' }}
      title="Click to read full background from zero"
    >
      {children}
    </button>
  );
}

/**
 * Parses **bold** and automatically links the FIRST occurrence of known glossary terms
 * so learners can click any unfamiliar word ("shell", "terminal", "variable", "JOIN"...)
 * to open its plain-English background drawer right away.
 */
export function RichLessonParagraph({ text }: { text: string }) {
  const cleanBold = text.replace(/\*\*(.+?)\*\*/g, '$1');
  const seen = new Set<string>();
  const escaped = TERMS_SORTED.map((t) => t.label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  const regex = new RegExp(`\\b(${escaped})\\b`, 'gi');
  const parts: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;

  while ((m = regex.exec(cleanBold)) !== null) {
    const matchText = m[0];
    const matchDef = TERMS_SORTED.find((t) => t.label.toLowerCase() === matchText.toLowerCase());
    if (!matchDef || seen.has(matchDef.id)) continue;
    seen.add(matchDef.id);
    if (m.index > last) parts.push(cleanBold.slice(last, m.index));
    parts.push(
      <TermButton key={`${matchDef.id}-${m.index}`} id={matchDef.id}>
        {matchText}
      </TermButton>,
    );
    last = m.index + matchText.length;
  }
  if (last < cleanBold.length) parts.push(cleanBold.slice(last));

  return <>{parts}</>;
}
