import type { CodeXRayLine, BugEntry, QuizQuestion } from './curriculum';

export interface CourseModuleMeta {
  num: number;
  title: string;
  range: string;
}

export interface HubLesson {
  slug: string;
  module: string;
  moduleNum: number;
  lessonNum: number;
  title: string;
  duration: string;
  summary: string;
  concepts: { heading: string; body: string }[];
  glossaryIds: string[];
  codeTitle: string;
  codeLang: string;
  codeXRay: CodeXRayLine[];
  expectedOutput: string;
  visualizer?: 'sql-join' | 'python-trace' | 'loop' | 'prompt-anatomy' | 'http-packet' | 'vram-bar' | 'owasp-matrix';
  tryIt: {
    task: string;
    starter: string;
    solution: string;
    note: string;
  };
  quiz: QuizQuestion[];
  bugs: BugEntry[];
  certTag: string;
}

export interface CourseHubConfig {
  id: string;
  prefix: string;
  trackLabel: string;
  title: string;
  subtitle: string;
  routePath: string;
  nextHref: string;
  nextLabel: string;
  modules: CourseModuleMeta[];
  lessons: HubLesson[];
  playgroundCta?: string;
}
