import type { ReactNode } from 'react';

/**
 * Safely renders tiny inline markdown (**bold**, *italic*, `code`) into real React nodes
 * without ever exposing raw asterisks/backticks or using dangerouslySetInnerHTML.
 */
export function FormattedText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;

  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const token = m[0];
    if (token.startsWith('**')) {
      parts.push(<strong key={k++}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith('`')) {
      parts.push(
        <code
          key={k++}
          className="font-code text-[0.86em] px-1.5 py-0.5 rounded-md border"
          style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink)' }}
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else {
      parts.push(<em key={k++}>{token.slice(1, -1)}</em>);
    }
    last = m.index + token.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
