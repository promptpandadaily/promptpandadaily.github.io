export interface BugLogItem {
  id: string;
  error: string;
  cause: string;
  fix: string;
  lessonSlug?: string;
  createdAt: string;
}

export interface ProgressState {
  mastered: string[];
  activity: Record<string, number>; // YYYY-MM-DD -> count
  notes: Record<string, string>; // lessonSlug -> note text
  bugs: BugLogItem[];
  paceMode: 'explore' | 'casual' | 'steady' | 'builder';
  certsChecked: string[];
  lastLesson?: string;
}

const STORAGE_KEY = 'prompt_panda_progress_v2';

export function todayKey(): string {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}

export function defaultProgress(): ProgressState {
  return {
    mastered: [],
    activity: {},
    notes: {},
    bugs: [],
    paceMode: 'casual',
    certsChecked: [],
    lastLesson: undefined,
  };
}

export function loadProgress(): ProgressState {
  if (typeof window === 'undefined') return defaultProgress();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw);
    return { ...defaultProgress(), ...parsed };
  } catch {
    return defaultProgress();
  }
}

export function saveProgress(state: ProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent('pp-progress-change', { detail: state }));
  } catch {
    // ignore quota errors
  }
}

export function toggleMastered(slug: string): ProgressState {
  const s = loadProgress();
  const exists = s.mastered.includes(slug);
  const nextMastered = exists ? s.mastered.filter((x) => x !== slug) : [...s.mastered, slug];
  const today = todayKey();
  const nextActivity = { ...s.activity };
  if (!exists) nextActivity[today] = (nextActivity[today] || 0) + 1;
  const next: ProgressState = {
    ...s,
    mastered: nextMastered,
    activity: nextActivity,
    lastLesson: slug,
  };
  saveProgress(next);
  return next;
}

export function logStudyToday(): ProgressState {
  const s = loadProgress();
  const today = todayKey();
  const next: ProgressState = {
    ...s,
    activity: { ...s.activity, [today]: (s.activity[today] || 0) + 1 },
  };
  saveProgress(next);
  return next;
}

export function addBug(item: Omit<BugLogItem, 'id' | 'createdAt'>): ProgressState {
  const s = loadProgress();
  const nextBug: BugLogItem = {
    ...item,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: todayKey(),
  };
  const next: ProgressState = { ...s, bugs: [nextBug, ...s.bugs] };
  saveProgress(next);
  return next;
}

export function deleteBug(id: string): ProgressState {
  const s = loadProgress();
  const next: ProgressState = { ...s, bugs: s.bugs.filter((b) => b.id !== id) };
  saveProgress(next);
  return next;
}

export function saveLessonNote(slug: string, text: string): ProgressState {
  const s = loadProgress();
  const next: ProgressState = {
    ...s,
    notes: { ...s.notes, [slug]: text },
    lastLesson: slug,
  };
  saveProgress(next);
  return next;
}

export function toggleCert(id: string): ProgressState {
  const s = loadProgress();
  const exists = s.certsChecked.includes(id);
  const next: ProgressState = {
    ...s,
    certsChecked: exists ? s.certsChecked.filter((c) => c !== id) : [...s.certsChecked, id],
  };
  saveProgress(next);
  return next;
}

export function setPaceMode(mode: ProgressState['paceMode']): ProgressState {
  const s = loadProgress();
  const next: ProgressState = { ...s, paceMode: mode };
  saveProgress(next);
  return next;
}

export function computeStreak(activity: Record<string, number>): number {
  let streak = 0;
  const d = new Date();
  for (let i = 0; i < 365; i++) {
    const key = d.toISOString().slice(0, 10);
    if ((activity[key] || 0) > 0) {
      streak++;
    } else if (i === 0) {
      // allow today not logged yet if yesterday was active
    } else {
      break;
    }
    d.setDate(d.getDate() - 1);
  }
  return streak;
}
