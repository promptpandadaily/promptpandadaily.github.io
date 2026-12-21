import { useMemo, useState } from 'react';
import { FormattedText } from './FormattedText';

type JoinType = 'INNER' | 'LEFT' | 'RIGHT' | 'FULL OUTER' | 'CROSS';

interface Student {
  id: number;
  name: string;
  course_id: number | null;
}

interface Course {
  id: number;
  title: string;
}

const STUDENTS: Student[] = [
  { id: 1, name: 'Asha', course_id: 10 },
  { id: 2, name: 'Rohan', course_id: 20 },
  { id: 3, name: 'Maya', course_id: null },
  { id: 4, name: 'Kabir', course_id: 10 },
];

const COURSES: Course[] = [
  { id: 10, title: 'Python Mastery' },
  { id: 20, title: 'SQL & Databases' },
  { id: 30, title: 'Rust Systems' },
];

const DESCRIPTIONS: Record<JoinType, string> = {
  INNER: 'Keeps ONLY rows where `s.course_id` matches a real `c.id`. Maya (NULL) and Rust (no student) are dropped.',
  LEFT: 'Keeps ALL students from the left table — Maya stays with `NULL` in the course column!',
  RIGHT: 'Keeps ALL courses from the right table — Rust Systems stays with `NULL` in the student column!',
  'FULL OUTER': 'Keeps EVERYTHING from both tables — matches combined, unmatched filled with `NULL`.',
  CROSS: 'Pairs EVERY student with EVERY course (4 × 3 = 12 rows). Careful on large production tables!',
};

export default function SqlJoinVisualizer() {
  const [joinType, setJoinType] = useState<JoinType>('LEFT');

  const rows = useMemo(() => {
    const out: { student: string | null; cid: number | null; course: string | null; status: 'match' | 'left-only' | 'right-only' | 'cross' }[] = [];
    if (joinType === 'CROSS') {
      for (const s of STUDENTS) {
        for (const c of COURSES) {
          out.push({ student: s.name, cid: s.course_id, course: c.title, status: 'cross' });
        }
      }
      return out;
    }
    const matchedCourseIds = new Set<number>();
    for (const s of STUDENTS) {
      const match = COURSES.find((c) => c.id === s.course_id);
      if (match) {
        matchedCourseIds.add(match.id);
        out.push({ student: s.name, cid: s.course_id, course: match.title, status: 'match' });
      } else if (joinType === 'LEFT' || joinType === 'FULL OUTER') {
        out.push({ student: s.name, cid: null, course: null, status: 'left-only' });
      }
    }
    if (joinType === 'RIGHT' || joinType === 'FULL OUTER') {
      for (const c of COURSES) {
        if (!matchedCourseIds.has(c.id)) {
          out.push({ student: null, cid: c.id, course: c.title, status: 'right-only' });
        }
      }
    }
    return out;
  }, [joinType]);

  const sql =
    joinType === 'CROSS'
      ? `SELECT s.name, c.title\nFROM students s\nCROSS JOIN courses c;`
      : `SELECT s.name, c.title\nFROM students s\n${joinType} JOIN courses c\n  ON s.course_id = c.id;`;

  return (
    <div className="pp-card p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="pp-eyebrow">Live Real-Time SQL Visualizer</div>
          <h3 className="text-lg sm:text-xl font-extrabold mt-0.5">Watch {joinType} JOIN Match Rows Live</h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['INNER', 'LEFT', 'RIGHT', 'FULL OUTER', 'CROSS'] as JoinType[]).map((jt) => (
            <button
              key={jt}
              type="button"
              onClick={() => setJoinType(jt)}
              className="px-3 py-1.5 rounded-full text-xs font-code font-bold border transition-all cursor-pointer"
              style={{
                background: joinType === jt ? 'var(--accent)' : 'var(--bg-soft)',
                color: joinType === jt ? '#fff' : 'var(--ink-secondary)',
                borderColor: joinType === jt ? 'var(--accent)' : 'var(--border)',
              }}
            >
              {jt}
            </button>
          ))}
        </div>
      </div>

      {/* Tiny Venn SVG + Explanation */}
      <div className="grid sm:grid-cols-12 gap-4 items-center rounded-2xl p-4 border" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
        <div className="sm:col-span-4 flex justify-center">
          <svg viewBox="0 0 180 90" className="w-44 h-22" aria-label={`${joinType} JOIN Venn diagram`}>
            <defs>
              <clipPath id="pp-left-clip"><circle cx="68" cy="45" r="34" /></clipPath>
            </defs>
            <circle
              cx="68"
              cy="45"
              r="34"
              fill={joinType === 'LEFT' || joinType === 'FULL OUTER' || joinType === 'CROSS' ? 'var(--accent)' : 'transparent'}
              fillOpacity={joinType === 'CROSS' ? 0.35 : 0.48}
              stroke="var(--ink)"
              strokeWidth="2"
            />
            <circle
              cx="112"
              cy="45"
              r="34"
              fill={joinType === 'RIGHT' || joinType === 'FULL OUTER' || joinType === 'CROSS' ? 'var(--teal)' : 'transparent'}
              fillOpacity={joinType === 'CROSS' ? 0.35 : 0.48}
              stroke="var(--ink)"
              strokeWidth="2"
            />
            {joinType !== 'CROSS' && (
              <circle
                cx="112"
                cy="45"
                r="34"
                clipPath="url(#pp-left-clip)"
                fill="var(--accent)"
                fillOpacity="0.88"
              />
            )}
            <text x="52" y="49" fontSize="10" fontWeight="700" fill="var(--ink)" textAnchor="middle">students</text>
            <text x="129" y="49" fontSize="10" fontWeight="700" fill="var(--ink)" textAnchor="middle">courses</text>
          </svg>
        </div>
        <div className="sm:col-span-8 space-y-2">
          <p className="text-sm font-medium leading-relaxed" style={{ color: 'var(--ink)' }}>
            <FormattedText text={DESCRIPTIONS[joinType]} />
          </p>
          <pre className="text-xs font-code p-3 rounded-xl bg-[#172033] text-teal-200 overflow-x-auto leading-relaxed">
            {sql}
          </pre>
        </div>
      </div>

      {/* Source tables */}
      <div className="grid md:grid-cols-2 gap-4 text-xs">
        <div className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--border)' }}>
          <div className="px-3 py-2 font-code font-bold border-b" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
            Left Table: students
          </div>
          <table className="w-full text-left font-code">
            <thead>
              <tr style={{ color: 'var(--ink-muted)' }}>
                <th className="px-3 py-1.5">id</th>
                <th className="px-3 py-1.5">name</th>
                <th className="px-3 py-1.5">course_id</th>
              </tr>
            </thead>
            <tbody>
              {STUDENTS.map((s) => (
                <tr key={s.id} className="border-t" style={{ borderColor: 'var(--border)' }}>
                  <td className="px-3 py-1.5">{s.id}</td>
                  <td className="px-3 py-1.5 font-semibold">{s.name}</td>
                  <td className="px-3 py-1.5" style={{ color: s.course_id === null ? 'var(--accent-ink)' : 'inherit' }}>
                    {s.course_id ?? 'NULL'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--border)' }}>
          <div className="px-3 py-2 font-code font-bold border-b" style={{ background: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
            Right Table: courses
          </div>
          <table className="w-full text-left font-code">
            <thead>
              <tr style={{ color: 'var(--ink-muted)' }}>
                <th className="px-3 py-1.5">id</th>
                <th className="px-3 py-1.5">title</th>
              </tr>
            </thead>
            <tbody>
              {COURSES.map((c) => (
                <tr key={c.id} className="border-t" style={{ borderColor: 'var(--border)' }}>
                  <td className="px-3 py-1.5">{c.id}</td>
                  <td className="px-3 py-1.5 font-semibold">{c.title}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Live Output Grid */}
      <div className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--border-strong)' }}>
        <div
          className="px-3.5 py-2 font-code text-xs font-bold flex items-center justify-between border-b"
          style={{ background: 'var(--accent-soft)', borderColor: 'var(--border)', color: 'var(--accent-ink)' }}
        >
          <span>Live Result Table ({rows.length} rows)</span>
          <span>ON s.course_id = c.id</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-code">
            <thead>
              <tr style={{ color: 'var(--ink-muted)' }}>
                <th className="px-3.5 py-2">s.name</th>
                <th className="px-3.5 py-2">c.title</th>
                <th className="px-3.5 py-2">Why it appeared</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr
                  key={i}
                  className="border-t transition-colors"
                  style={{
                    borderColor: 'var(--border)',
                    background:
                      r.status === 'match'
                        ? 'rgba(15, 118, 110, 0.08)'
                        : r.status === 'left-only' || r.status === 'right-only'
                        ? 'rgba(109, 93, 246, 0.09)'
                        : 'transparent',
                  }}
                >
                  <td className="px-3.5 py-2 font-semibold">
                    {r.student ?? <span className="italic opacity-65" style={{ color: 'var(--accent-ink)' }}>NULL</span>}
                  </td>
                  <td className="px-3.5 py-2 font-semibold">
                    {r.course ?? <span className="italic opacity-65" style={{ color: 'var(--accent-ink)' }}>NULL</span>}
                  </td>
                  <td className="px-3.5 py-2" style={{ color: 'var(--ink-muted)' }}>
                    {r.status === 'match' && 'Key matched!'}
                    {r.status === 'left-only' && 'Kept from LEFT (unmatched)'}
                    {r.status === 'right-only' && 'Kept from RIGHT (unmatched)'}
                    {r.status === 'cross' && 'Cartesian pair'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
