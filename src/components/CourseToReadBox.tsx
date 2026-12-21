import { BookOpen, ExternalLink } from 'lucide-react';
import { COURSE_COMPANIONS } from '@/data/course-companions';
import { FREE_LIBRARY } from '@/data/library';

export default function CourseToReadBox({ courseId, baseUrl }: { courseId: string; baseUrl: string }) {
  const baseClean = (baseUrl || '/').replace(/\/+$/, '');
  const companion = COURSE_COMPANIONS[courseId];
  const courseBooks = FREE_LIBRARY.filter((b) => b.courseIds.includes(courseId));

  if (!companion && courseBooks.length === 0) return null;

  return (
    <div className="space-y-3 no-print">
      {companion && (
        <div className="rounded-2xl p-4 border space-y-2 text-xs" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
          <div className="font-code uppercase tracking-wider font-bold" style={{ color: 'var(--teal)' }}>
            Verified Free Extra Practice &amp; Books (Optional)
          </div>
          <p style={{ color: 'var(--ink-secondary)' }}>{companion.auditNote}</p>
          <div className="flex flex-wrap gap-2 pt-0.5">
            {companion.fccUrl && companion.fccLabel && (
              <a href={companion.fccUrl} target="_blank" rel="noopener noreferrer" className="pp-pill-ghost !py-1.5 !px-3 !text-[0.7rem]">
                {companion.fccLabel} <ExternalLink size={11} />
              </a>
            )}
            <a
              href={companion.booksUrl.startsWith('/') ? `${baseClean}${companion.booksUrl}` : companion.booksUrl}
              target={companion.booksUrl.startsWith('/') ? undefined : '_blank'}
              rel={companion.booksUrl.startsWith('/') ? undefined : 'noopener noreferrer'}
              className="pp-pill-ghost !py-1.5 !px-3 !text-[0.7rem]"
            >
              {companion.booksLabel} {companion.booksUrl.startsWith('/') ? '→' : <ExternalLink size={11} />}
            </a>
          </div>
        </div>
      )}

      {courseBooks.length > 0 && (
        <div className="rounded-2xl p-4 border space-y-3 text-xs" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border)' }}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="font-code uppercase tracking-wider font-bold flex items-center gap-1.5" style={{ color: 'var(--accent-ink)' }}>
              <BookOpen size={13} /> To Read &amp; Verify Sources (100% Free &amp; Legal)
            </div>
            <a href={`${baseClean}/library`} className="font-code font-bold hover:underline" style={{ color: 'var(--teal)' }}>
              Full Library ({FREE_LIBRARY.length}) →
            </a>
          </div>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {courseBooks.map((bk) => (
              <a
                key={bk.id}
                href={bk.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl p-3 border flex flex-col justify-between gap-1.5 transition-colors hover:opacity-90"
                style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}
              >
                <div className="space-y-0.5">
                  <div className="font-bold flex items-center justify-between gap-1.5" style={{ color: 'var(--ink)' }}>
                    <span>{bk.title}</span>
                    <ExternalLink size={11} className="shrink-0 opacity-70" />
                  </div>
                  <div className="text-[0.68rem] font-code" style={{ color: 'var(--ink-muted)' }}>
                    {bk.author} · {bk.license}
                  </div>
                  <p className="text-[0.72rem] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    <strong>Verifies:</strong> {bk.verifies}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
