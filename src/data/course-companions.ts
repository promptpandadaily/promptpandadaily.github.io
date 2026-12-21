export interface CourseCompanion {
  fccLabel?: string;
  fccUrl?: string;
  booksLabel: string;
  booksUrl: string;
  auditNote: string;
}

const FPB_LANGS = 'https://github.com/EbookFoundation/free-programming-books/blob/main/books/free-programming-books-langs.md';
const FPB_SUBJECTS = 'https://github.com/EbookFoundation/free-programming-books/blob/main/books/free-programming-books-subjects.md';
const FPB_SEARCH = 'https://ebookfoundation.github.io/free-programming-books-search/';

export const COURSE_COMPANIONS: Record<string, CourseCompanion> = {
  'foundations-mastery': {
    fccLabel: 'freeCodeCamp · Relational DB (Bash & Git basics)',
    fccUrl: 'https://www.freecodecamp.org/learn/relational-database/',
    booksLabel: 'Free Programming Books · Command Line & OS',
    booksUrl: FPB_SUBJECTS,
    auditNote: 'Prompt Panda adds Class 2–3 fundamentals, PowerShell Major/Minor/Build/Revision decoding, PATH & beginner scam defense beyond standard coding sites.',
  },
  'python-mastery': {
    fccLabel: 'freeCodeCamp · Scientific Computing with Python (300 hrs)',
    fccUrl: 'https://www.freecodecamp.org/learn/scientific-computing-with-python/',
    booksLabel: 'Free Programming Books · Python Index',
    booksUrl: FPB_LANGS + '#python',
    auditNote: 'Finish our 12 lessons first for crisp mental models, then claim freeCodeCamp’s 5-project verified Python certificate for extra drills!',
  },
  'javascript-mastery': {
    fccLabel: 'freeCodeCamp · JS Algorithms & Data Structures (300 hrs)',
    fccUrl: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/',
    booksLabel: 'Free Programming Books · JavaScript Index',
    booksUrl: FPB_LANGS + '#javascript',
    auditNote: 'Pair our visual JS/TS + React lessons with freeCodeCamp’s algorithm drills for strong interview muscle memory.',
  },
  'sql-mastery': {
    fccLabel: 'freeCodeCamp · Relational Database (PostgreSQL + Bash)',
    fccUrl: 'https://www.freecodecamp.org/learn/relational-database/',
    booksLabel: 'Free Programming Books · SQL / Databases',
    booksUrl: FPB_LANGS + '#sql',
    auditNote: 'Master live JOINs, CTEs & Window Functions here first, then practice PostgreSQL CLI builds inside freeCodeCamp.',
  },
  'math-mastery': {
    fccLabel: 'freeCodeCamp · Data Analysis with Python',
    fccUrl: 'https://www.freecodecamp.org/learn/data-analysis-with-python/',
    booksLabel: 'Free Programming Books · Math & CS Theory',
    booksUrl: FPB_SUBJECTS,
    auditNote: 'Visual intuition (vectors, cosine similarity, gradients, Bayes) mapped directly to Python code + free legal university textbooks. For D3.js web charts, also check freeCodeCamp’s Data Visualization cert.',
  },
  'fullstack-system-design': {
    fccLabel: 'freeCodeCamp · Responsive Web + Front End + Back End APIs',
    fccUrl: 'https://www.freecodecamp.org/learn/',
    booksLabel: 'Free Programming Books · Web & Architecture',
    booksUrl: FPB_SUBJECTS,
    auditNote: 'Prompt Panda adds "How Facebook Scales" architecture, Redis, Docker & CI/CD — pair with freeCodeCamp’s Quality Assurance & Data Visualization (D3.js) certs if you want extra browser testing/chart drills.',
  },
  'prompt-engineering-mastery': {
    booksLabel: 'Search Free AI & LLM Books',
    booksUrl: FPB_SEARCH,
    auditNote: 'Unique to Prompt Panda: freeCodeCamp focuses on traditional coding certs rather than a dedicated 12-lesson Prompt Engineering hub.',
  },
  'ai-engineering-mastery': {
    booksLabel: 'Free Programming Books · AI & NLP Subjects',
    booksUrl: FPB_SUBJECTS,
    auditNote: 'Unique to Prompt Panda: covers hybrid RAG, MCP servers, bounded agents & golden evals aligned with modern 2026 production teams.',
  },
  'ml-mlops-mastery': {
    fccLabel: 'freeCodeCamp · Machine Learning with Python (300 hrs)',
    fccUrl: 'https://www.freecodecamp.org/learn/machine-learning-with-python/',
    booksLabel: 'Free Programming Books · Machine Learning',
    booksUrl: FPB_SUBJECTS + '#machine-learning',
    auditNote: 'Pair our PyTorch + QLoRA + MLOps lessons with freeCodeCamp’s ML certificate projects and fast.ai free book.',
  },
  'cybersecurity-mastery': {
    fccLabel: 'freeCodeCamp · Information Security (300 hrs)',
    fccUrl: 'https://www.freecodecamp.org/learn/information-security/',
    booksLabel: 'Free Programming Books · Security & Privacy',
    booksUrl: FPB_SUBJECTS + '#security--privacy',
    auditNote: 'Covers classic web defense (SQLi/XSS/IDOR) PLUS 2026 OWASP LLM Top 10 & agentic security.',
  },
  'fde-mastery': {
    booksLabel: 'Search Free Software Engineering & System Books',
    booksUrl: FPB_SEARCH,
    auditNote: 'Unique to Prompt Panda: Forward Deployed Engineer scoping, dirty enterprise data, executive ROI & VPC delivery aren’t covered in freeCodeCamp.',
  },
  'free-video-mastery': {
    booksLabel: 'Free Open-Source Video Repos on Prompt Panda',
    booksUrl: '/repos',
    auditNote: 'Unique to Prompt Panda: 100% free open-source video production (OBS, Whisper, FFmpeg, Remotion, HyperFrames, ComfyUI).',
  },
};
