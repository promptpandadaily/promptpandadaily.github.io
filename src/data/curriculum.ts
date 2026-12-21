export interface CodeXRayLine {
  code: string;
  explain: string;
  state?: string;
}

export interface BugEntry {
  error: string;
  cause: string;
  fix: string;
}

export interface QuizQuestion {
  q: string;
  options: string[];
  correct: number;
  explanation: string;
}

export type VisualizerType =
  | 'sql-join'
  | 'python-trace'
  | 'prompt-anatomy'
  | 'http-packet'
  | 'vram-bar'
  | 'owasp-matrix'
  | 'none';

export type LensTag = 'all' | 'fde' | 'cyber' | 'kids' | 'everyday' | 'bio-ai';

export interface Lesson {
  slug: string;
  trackId: string;
  module: string;
  order: number;
  title: string;
  summary: string;
  duration: string;
  level: 'Zero Start' | 'Beginner' | 'Intermediate' | 'Advanced';
  certTag: string;
  lenses: LensTag[];
  whyItMatters: string;
  mentalModel: {
    steps: { label: string; sub: string }[];
    caption: string;
  };
  codeTitle?: string;
  codeLang?: string;
  codeXRay: CodeXRayLine[];
  osCommands?: {
    windows: string;
    macos: string;
    linux: string;
  };
  visualizer: VisualizerType;
  stepsToPractice: string[];
  quiz: QuizQuestion[];
  bugs: BugEntry[];
  deepDive: { label: string; url: string };
  cheatsheetPoints: string[];
}

export interface Track {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  badge: string;
  certTags: string[];
  lenses: LensTag[];
  outcome: string;
}

export const LENSES: { id: LensTag; label: string; desc: string }[] = [
  { id: 'all', label: 'All 9 Tracks', desc: 'Complete Class 2–3 to University & FDE roadmap' },
  { id: 'fde', label: 'FDE Career Path', desc: 'Self-paced sequence for transitioning into Forward Deployed Engineering' },
  { id: 'cyber', label: 'Cyber & Computer Doctor', desc: 'Linux, debugging, networking, web security & OWASP 2026' },
  { id: 'kids', label: 'Ages 5–12', desc: 'Visual coding, logic games & first gentle steps' },
  { id: 'everyday', label: 'Ages 40–60+', desc: 'Safe computers, scam defense & practical everyday AI' },
  { id: 'bio-ai', label: 'Science / Bio → AI', desc: 'Bridge domain research (e.g. Botany/Life Sciences) into applied AI' },
];

export const TRACKS: Track[] = [
  {
    id: 'track-0',
    number: '00',
    title: 'Digital ABCD & Day 0 Setup',
    subtitle: 'From Class 2–3 computers & kids visual logic to VS Code, Git, PATH, and Computer Doctor debugging.',
    badge: 'Ages 5–60+',
    certTags: ['CS50x Prep', 'Digital Literacy'],
    lenses: ['all', 'kids', 'everyday', 'fde', 'cyber', 'bio-ai'],
    outcome: 'Never fear a blank screen, a terminal, or an error message again.',
  },
  {
    id: 'track-1',
    number: '01',
    title: 'Core CS, Python, JS/TS & SQL',
    subtitle: 'Harvard CS50x & OSSU depth: variables, async JS, visual SQL JOINs, C memory, and DSA.',
    badge: 'University Core',
    certTags: ['CS50x', 'CS50P', 'CS50SQL'],
    lenses: ['all', 'fde', 'cyber', 'bio-ai'],
    outcome: 'Read and write real production Python, SQL, and TypeScript with line-by-line clarity.',
  },
  {
    id: 'track-2',
    number: '02',
    title: 'Visual CS & AI Math',
    subtitle: 'MIT 18.06 Linear Algebra, 6.041 Probability, Calculus intuition & Discrete Math coded in Python.',
    badge: 'MIT Companion',
    certTags: ['CS50AI Prep'],
    lenses: ['all', 'bio-ai', 'fde'],
    outcome: 'Actually see what vectors, gradients, and probability mean instead of memorizing dry formulas.',
  },
  {
    id: 'track-3',
    number: '03',
    title: 'Full-Stack Web & System Design',
    subtitle: 'HTTP, REST APIs, React, Auth, Docker, CI/CD, cloud deployment, and how Facebook scales.',
    badge: 'Build & Ship',
    certTags: ['CS50W', 'Meta Dev', 'Google ACE'],
    lenses: ['all', 'fde'],
    outcome: 'Ship secure full-stack apps from localhost to live production URLs.',
  },
  {
    id: 'track-4',
    number: '04',
    title: 'Prompting, RAG, MCP & Vibe Coding',
    subtitle: '5-part prompt design, structured JSON, production RAG, MCP servers, evals & safe AI-assisted coding.',
    badge: '2026 Standard',
    certTags: ['AWS AI Practitioner', 'AI-900'],
    lenses: ['all', 'everyday', 'fde', 'bio-ai'],
    outcome: 'Move far beyond casual chatting into reliable, testable AI workflows.',
  },
  {
    id: 'track-5',
    number: '05',
    title: 'Local & Offline LLM Lab',
    subtitle: 'RAM vs. VRAM, quantization, KV-cache math, 9 runtimes, 6 model families & offline flight coding.',
    badge: 'Zero Internet',
    certTags: ['Self-Hosted AI'],
    lenses: ['all', 'fde', 'cyber', 'bio-ai'],
    outcome: 'Run capable private AI models right on your own laptop without cloud bills.',
  },
  {
    id: 'track-6',
    number: '06',
    title: 'Machine Learning, Deep Learning & MLOps',
    subtitle: 'Stanford CS229, MIT 6.S191, CS231n, CS224N, PyTorch, LoRA/QLoRA fine-tuning & MLflow serving.',
    badge: 'Stanford / MIT',
    certTags: ['CS50AI', 'AWS AI'],
    lenses: ['all', 'bio-ai', 'fde'],
    outcome: 'Train, evaluate, fine-tune, and deploy classical and deep learning models responsibly.',
  },
  {
    id: 'track-7',
    number: '07',
    title: 'Cybersecurity & AI Safety (OWASP 2026)',
    subtitle: 'From Cyber Olympiad fundamentals to Linux hardening, SQLi/XSS defense, and OWASP LLM Top 10.',
    badge: 'Computer Doctor',
    certTags: ['CS50 Cyber', 'CompTIA Security+'],
    lenses: ['all', 'cyber', 'fde', 'everyday'],
    outcome: 'Diagnose vulnerabilities, secure web/AI apps, and think like a calm defensive engineer.',
  },
  {
    id: 'track-8',
    number: '08',
    title: 'Forward Deployed Engineer & Certs',
    subtitle: 'Dirty enterprise data, client scoping, ROI summaries, runbooks, interviews & certification readiness.',
    badge: 'Career Capstone',
    certTags: ['AWS AI', 'Google ACE', 'Security+'],
    lenses: ['all', 'fde', 'bio-ai'],
    outcome: 'Bridge messy real-world problems and production AI software — ready for FDE & adjacent roles.',
  },
];

export const LESSONS: Lesson[] = [
  // TRACK 0
  {
    slug: 'kids-visual-coding',
    trackId: 'track-0',
    module: 'Module 0.1 · Visual Logic',
    order: 1,
    title: 'Kids Visual Coding: Loops, Events & Games',
    summary: 'Start Ages 5–12 with unplugged puzzles, ScratchJr stories, and Scratch loops — zero typing errors.',
    duration: '15 min',
    level: 'Zero Start',
    certTag: 'CS50x Week 0 Prep',
    lenses: ['all', 'kids', 'everyday'],
    whyItMatters: 'Coding is not about fast typing — it is about giving clear, step-by-step instructions. Starting with snap-together visual blocks lets kids (and nervous adults) master loops, conditions, and cause-and-effect in minutes with zero red error screens.',
    mentalModel: {
      steps: [
        { label: 'Event', sub: 'Click / Tap starts it' },
        { label: 'Sequence', sub: 'Steps run top → down' },
        { label: 'Loop', sub: 'Repeat smartly' },
        { label: 'Game!', sub: 'Character moves' },
      ],
      caption: 'Every program in the world — from Scratch to self-driving cars — combines Events, Sequences, Loops, and Decisions.',
    },
    codeTitle: 'Square-drawing loop in plain pseudocode',
    codeLang: 'text',
    codeXRay: [
      { code: 'when green flag clicked', explain: 'Event trigger: nothing runs until the player starts the story.', state: 'status = running' },
      { code: 'repeat 4 times:', explain: 'Loop: instead of writing move+turn 4 separate times, we group it once.', state: 'count = 1..4' },
      { code: '  move 100 steps forward', explain: 'Action inside the loop: draws one side of the square.', state: 'side drawn' },
      { code: '  turn right 90 degrees', explain: 'Four 90° turns make 360° — bringing the sprite cleanly back home!', state: 'angle = 90° × count' },
    ],
    visualizer: 'none',
    stepsToPractice: [
      'Play a 2-minute unplugged game: guide a parent across the room using only "Step Forward", "Turn Left", and "Turn Right".',
      'Open scratch.mit.edu (free, no download required) and snap the 4-block square loop above.',
      'Challenge: change repeat 4 / turn 90 to repeat 3 / turn 120 — what shape appears?',
    ],
    quiz: [
      {
        q: 'To draw a hexagon (6 equal sides), how many times should the loop repeat?',
        options: ['4 times, turn 90°', '6 times, turn 60°', '3 times, turn 120°'],
        correct: 1,
        explanation: '6 × 60° = 360°, closing the shape cleanly with 6 equal sides!',
      },
      {
        q: 'What is a "bug" in programming?',
        options: ['A broken keyboard key', 'A tiny mistake in our instructions', 'A real insect inside Wi-Fi'],
        correct: 1,
        explanation: 'Bugs are normal instruction mistakes — even senior engineers fix bugs every single day.',
      },
    ],
    bugs: [
      { error: 'Sprite flies off the edge of the screen', cause: 'Move distance is too large or starting position was never reset.', fix: 'Add "go to x: 0 y: 0" right under the green flag block.' },
      { error: 'Shape looks like a weird zigzag', cause: 'Wrong turn angle (e.g. turning 100° instead of 90°).', fix: 'Divide 360 by the number of sides to get the exact turn angle.' },
      { error: 'Nothing happens on click', cause: 'Blocks are floating apart without a starting event hat.', fix: 'Snap the "when green flag clicked" block cleanly on top.' },
    ],
    deepDive: { label: 'MIT Scratch Official Free Playground', url: 'https://scratch.mit.edu/' },
    cheatsheetPoints: [
      'Event → starts your program.',
      'Sequence → order matters.',
      'Loop → repeat without copying.',
      'Angle rule → 360 ÷ number of sides.',
    ],
  },
  {
    slug: 'computers-and-safe-ai',
    trackId: 'track-0',
    module: 'Module 0.2 · Computer Literacy',
    order: 2,
    title: 'How Computers Work & Safe AI for Everyone',
    summary: 'CPU vs. RAM vs. SSD vs. VRAM explained with a kitchen analogy — plus scam & deepfake safety.',
    duration: '15 min',
    level: 'Zero Start',
    certTag: 'Digital & AI Safety',
    lenses: ['all', 'everyday', 'kids', 'cyber'],
    whyItMatters: 'Whether you are buying a laptop, running local AI, or protecting a parent from online scams, understanding the 4 parts of a computer removes 90% of tech anxiety forever.',
    mentalModel: {
      steps: [
        { label: 'CPU (Chef)', sub: 'Does the thinking' },
        { label: 'RAM (Countertop)', sub: 'Fast short-term desk' },
        { label: 'SSD (Pantry)', sub: 'Long-term storage' },
        { label: 'GPU/VRAM (Team)', sub: 'Parallel AI engine' },
      ],
      caption: 'If RAM is full, the chef slows down. If VRAM is full, large local AI models spill onto slower RAM.',
    },
    codeTitle: 'Safe-AI Checklist (Before Sharing Anything)',
    codeLang: 'text',
    codeXRay: [
      { code: 'NEVER paste passwords, OTPs, or ID numbers', explain: 'Treat every public AI chat box like a postcard — never send secrets inside it.', state: 'privacy = protected' },
      { code: 'VERIFY urgent money/voice requests directly', explain: 'AI can clone a relative’s voice in seconds. Hang up and call back on the saved number.', state: 'scam risk = blocked' },
      { code: 'CHECK facts with a second trusted source', explain: 'AI predicts plausible text — it can sound 100% confident while being wrong.', state: 'accuracy = verified' },
      { code: 'ENABLE 2FA + a password manager', explain: 'Unique passwords stop one leaked website from unlocking your bank or email.', state: 'account = hardened' },
    ],
    visualizer: 'vram-bar',
    stepsToPractice: [
      'Check your own laptop RAM & storage (Windows Task Manager → Performance, or Mac → About This Mac).',
      'Spot the difference between an official email domain (`support@bank.com`) and a fake lookalike (`support-bank-verify.xyz`).',
      'Enable Two-Factor Authentication (2FA) on your primary email account today.',
    ],
    quiz: [
      {
        q: 'Which part of your computer acts like a fast temporary workbench that clears when you restart?',
        options: ['SSD / Hard Drive', 'RAM', 'Monitor'],
        correct: 1,
        explanation: 'RAM holds active apps temporarily for instant access; files you save stay on the SSD.',
      },
      {
        q: 'Why is a dedicated GPU with VRAM crucial for local AI models?',
        options: ['It makes Wi-Fi faster', 'It runs thousands of small math ops in parallel at high memory bandwidth', 'It replaces the SSD'],
        correct: 1,
        explanation: 'LLM math is heavily parallel and memory-bandwidth bound — VRAM is typically 5×–20× faster than system RAM.',
      },
    ],
    bugs: [
      { error: 'Laptop freezes with 20 browser tabs open', cause: 'RAM countertop is completely full.', fix: 'Close unused tabs, restart weekly, or upgrade RAM from 8 GB to 16 GB.' },
      { error: 'Urgent SMS says "Account blocked in 2 hours — click here"', cause: 'Classic phishing urgency trick.', fix: 'Never click the SMS link. Open your official app or bank website directly.' },
      { error: 'Local AI model crawls at 1 word per second', cause: 'Model is larger than GPU VRAM and spilled onto slow CPU/RAM.', fix: 'Pick a smaller quantized model (e.g., Q4_K_M) that fits completely inside VRAM.' },
    ],
    deepDive: { label: 'Harvard CS50 Cybersecurity (Free)', url: 'https://cs50.harvard.edu/cybersecurity/' },
    cheatsheetPoints: [
      'CPU = fast single tasks; GPU = massive parallel AI math.',
      'RAM = fast short-term desk; SSD = permanent cabinet.',
      'Scam rule: urgency + secret link + OTP request = STOP.',
    ],
  },
  {
    slug: 'day-0-setup-path-debugging',
    trackId: 'track-0',
    module: 'Module 0.3 · Day 0 Setup',
    order: 3,
    title: 'Terminal, PATH & the 6-Step Computer Doctor Protocol',
    summary: 'Install VS Code, Git, Python & Node cleanly — and permanently cure "command not recognized".',
    duration: '20 min',
    level: 'Beginner',
    certTag: 'CS50x & DevOps Prep',
    lenses: ['all', 'fde', 'cyber', 'bio-ai'],
    whyItMatters: 'Every beginner hits the exact same wall on Day 1: typing `python` or `git` and seeing "not recognized". Understanding `PATH` turns that scary error into a 10-second fix — the very first superpower of a Computer Doctor.',
    mentalModel: {
      steps: [
        { label: 'You Type', sub: 'python app.py' },
        { label: 'OS Checks PATH', sub: 'Ordered folder list' },
        { label: 'Finds Binary', sub: 'python.exe / python3' },
        { label: 'Runs Code', sub: 'Output in terminal' },
      ],
      caption: 'PATH is simply the phonebook of folders where your terminal looks for installed programs.',
    },
    codeTitle: 'Verify your Day 0 setup (click any line)',
    codeLang: 'bash',
    codeXRay: [
      { code: 'pwd', explain: 'Print Working Directory — tells you exactly which folder you are standing inside.', state: 'folder shown' },
      { code: 'ls', explain: 'List files inside the current folder so you never edit the wrong file.', state: 'files listed' },
      { code: 'python3 --version', explain: 'Confirms Python is installed AND reachable inside your PATH.', state: 'Python 3.12+' },
      { code: 'git --version', explain: 'Confirms Git (your code time-machine) is ready to track changes.', state: 'git 2.x' },
      { code: 'node --version', explain: 'Confirms Node.js LTS is ready for JavaScript, React & web builds.', state: 'v22 LTS' },
    ],
    osCommands: {
      windows: 'winget install Microsoft.VisualStudioCode Git.Git Python.Python.3.12 OpenJS.NodeJS.LTS\n# Restart terminal, then check:\npython --version; git --version; node --version',
      macos: 'brew install --cask visual-studio-code\nbrew install git python node\npython3 --version && git --version && node --version',
      linux: 'sudo apt update && sudo apt install -y git python3 python3-venv python3-pip nodejs npm\npython3 --version && git --version && node --version',
    },
    visualizer: 'none',
    stepsToPractice: [
      'Run the verification commands for your OS in the VS Code integrated terminal.',
      'Practice the 6-Step Computer Doctor Protocol on purpose: (1) Read the bottom line of the error first, (2) Note file + line number, (3) Reproduce in smallest form, (4) Check PATH/versions/typos, (5) Change ONE thing at a time, (6) Log the fix in your Bug Log.',
      'Create a dedicated folder named `dev/` so all your projects stay neat.',
    ],
    quiz: [
      {
        q: 'You installed Python, but the terminal says "python is not recognized". What is the #1 most common cause?',
        options: ['Python requires paid Wi-Fi', 'The Python folder is missing from PATH (or the terminal needs a restart)', 'VS Code deleted Python'],
        correct: 1,
        explanation: 'Old open terminals do not reload newly updated PATH entries — restart your terminal first, then verify PATH.',
      },
      {
        q: 'When reading a long Python traceback error, which line should you read FIRST?',
        options: ['The very top line', 'The very bottom line (error type + message)', 'Random middle line'],
        correct: 1,
        explanation: 'The bottom line names the exact failure (e.g., KeyError, ModuleNotFoundError); the lines right above show where it happened.',
      },
    ],
    bugs: [
      { error: "'python' is not recognized as an internal or external command", cause: 'Python bin folder missing from Windows PATH.', fix: 'Re-run installer checking "Add python.exe to PATH", then restart terminal.' },
      { error: 'EADDRINUSE: address already in use :::3000', cause: 'Another dev server is still running on port 3000.', fix: 'Stop the old terminal tab or run on a different port (e.g. --port 3001).' },
      { error: 'ModuleNotFoundError even after pip install', cause: 'Package installed into global Python instead of your active venv.', fix: 'Activate your venv first, then run `python -m pip install <pkg>`.' },
    ],
    deepDive: { label: 'MIT Missing Semester of Your CS Education (Free)', url: 'https://missing.csail.mit.edu/' },
    cheatsheetPoints: [
      'PATH = ordered list of folders searched when running commands.',
      'Always read stack traces from the bottom up.',
      'Use `venv` / `uv` per project so packages never clash.',
    ],
  },

  // TRACK 1
  {
    slug: 'python-fundamentals',
    trackId: 'track-1',
    module: 'Module 1.1 · Python Mastery',
    order: 1,
    title: 'Python Zero to Functions — With Live Execution Trace',
    summary: 'Variables, loops, dicts & functions explained line by line so you watch memory change in real time.',
    duration: '20 min',
    level: 'Beginner',
    certTag: 'Harvard CS50P',
    lenses: ['all', 'fde', 'bio-ai', 'cyber'],
    whyItMatters: 'Python is the universal language of AI, data cleaning, FastAPI backends, automation, and BioTech research. If you truly understand variables, loops, and functions in memory, every advanced framework feels logical instead of magical.',
    mentalModel: {
      steps: [
        { label: 'Input List', sub: '[12, 18, 25]' },
        { label: 'Loop Item', sub: 'Pick 1 at a time' },
        { label: 'Condition', sub: 'Keep if >= 18' },
        { label: 'Return', sub: 'Clean result' },
      ],
      caption: 'Functions package a small thinking step with clear inputs and outputs — reusable anywhere.',
    },
    codeTitle: 'Filter passing scores cleanly (Line-by-Line X-Ray)',
    codeLang: 'python',
    codeXRay: [
      { code: 'def count_passed(scores: list[int], cutoff: int = 50) -> int:', explain: 'Defines a typed function. `cutoff` defaults to 50 unless the caller overrides it.', state: 'function registered' },
      { code: '    passed = 0', explain: 'Initializes a counter box in local memory starting at zero.', state: 'passed = 0' },
      { code: '    for score in scores:', explain: 'Visits each number in the list one by one, storing the current one in `score`.', state: 'loop begins' },
      { code: '        if score >= cutoff:', explain: 'Checks condition: True only when `score` meets or beats the cutoff.', state: 'branch tested' },
      { code: '            passed += 1', explain: 'Updates the counter inside memory (`passed = passed + 1`).', state: 'passed increments' },
      { code: '    return passed', explain: 'Hands the final integer back to whoever called `count_passed`.', state: 'returns int' },
      { code: 'print(count_passed([42, 68, 91, 50]))', explain: 'Calls the function with 4 scores and prints `3` (68, 91, and 50 pass).', state: 'output: 3' },
    ],
    visualizer: 'python-trace',
    stepsToPractice: [
      'Step through the live Python Execution Tracer below and predict `passed` before clicking Next Step.',
      'Modify the function locally to return a list of the passing scores instead of just the count.',
      'Write 1 `assert count_passed([10, 50, 100]) == 2` check to verify your code automatically.',
    ],
    quiz: [
      {
        q: 'What does `count_passed([49, 50, 51])` return with the default `cutoff = 50`?',
        options: ['1', '2', '3'],
        correct: 1,
        explanation: 'Because the condition uses `>=` (greater than or equal to), both 50 and 51 pass — returning 2.',
      },
      {
        q: 'Why is `return` better than `print` inside reusable functions?',
        options: ['`print` is slower than `return`', '`return` lets other code test, store, or reuse the result', '`print` only works with numbers'],
        correct: 1,
        explanation: 'A function that returns a value can be tested automatically with pytest and plugged into APIs or pipelines.',
      },
    ],
    bugs: [
      { error: 'IndentationError: expected an indented block', cause: 'Missing 4-space indentation after `def`, `for`, or `if`.', fix: 'Use consistent 4 spaces (enable VS Code auto-format on save).' },
      { error: 'TypeError: ">=" not supported between str and int', cause: 'Comparing text like `"68"` with number `50`.', fix: 'Convert input cleanly using `int(value)` inside a `try/except ValueError`.' },
      { error: 'Function returns `None` unexpectedly', cause: 'You used `print(result)` instead of `return result`.', fix: 'Return the value explicitly at the end of the function.' },
    ],
    deepDive: { label: 'Harvard CS50P — Introduction to Python (Free)', url: 'https://cs50.harvard.edu/python/' },
    cheatsheetPoints: [
      'Use `list` for ordered items, `dict` for key → value lookups, `set` for unique items.',
      'Prefer `return` over `print` so functions stay testable.',
      'Type hints make code dramatically easier to debug.',
    ],
  },
  {
    slug: 'sql-joins-deep-dive',
    trackId: 'track-1',
    module: 'Module 1.3 · SQL & Databases',
    order: 2,
    title: 'SQL JOINs Deep Dive — Live Real-Time Table Matcher',
    summary: 'Watch INNER, LEFT, RIGHT, FULL OUTER & CROSS JOINs match real rows and fill NULLs live.',
    duration: '20 min',
    level: 'Beginner',
    certTag: 'Harvard CS50SQL',
    lenses: ['all', 'fde', 'bio-ai'],
    whyItMatters: 'Real databases split information into separate clean tables (users, orders, courses) so facts are never duplicated inconsistently. A `JOIN` stitches those tables back together on the fly using a shared key — and it is one of the most tested skills in every FDE, Analyst, and Backend interview.',
    mentalModel: {
      steps: [
        { label: 'Left Table', sub: 'students (id, name, course_id)' },
        { label: 'ON Key', sub: 's.course_id = c.id' },
        { label: 'Right Table', sub: 'courses (id, title)' },
        { label: 'Result Grid', sub: 'Matched + NULL rules' },
      ],
      caption: 'Pick your JOIN type carefully: INNER drops unmatched rows, while LEFT keeps every row from the left table.',
    },
    codeTitle: 'Combine students with their enrolled course title',
    codeLang: 'sql',
    codeXRay: [
      { code: 'SELECT s.name, c.title', explain: 'Choose only the exact columns you need (never spam `SELECT *` in production).', state: '2 columns selected' },
      { code: 'FROM students AS s', explain: 'Sets `students` as the LEFT table with short alias `s`.', state: 'left = students' },
      { code: 'LEFT JOIN courses AS c', explain: 'Keeps ALL students — even those not enrolled yet (filling missing course with NULL).', state: 'mode = LEFT JOIN' },
      { code: '  ON s.course_id = c.id;', explain: 'The bridge condition telling SQL which row on the left matches which row on the right.', state: 'rows matched' },
    ],
    visualizer: 'sql-join',
    stepsToPractice: [
      'Click through every tab (`INNER`, `LEFT`, `RIGHT`, `FULL OUTER`, `CROSS`) in the live visualizer below and watch which rows appear or disappear.',
      'Spot Maya (who has `course_id = NULL`): verify she vanishes in `INNER JOIN` but stays in `LEFT JOIN`.',
      'Spot Rust Systems (no student enrolled): verify it appears only in `RIGHT` and `FULL OUTER` joins.',
    ],
    quiz: [
      {
        q: 'You want a list of ALL students — including students who have NOT enrolled in any course yet. Which JOIN do you use?',
        options: ['INNER JOIN', 'LEFT JOIN (with students on the left)', 'CROSS JOIN'],
        correct: 1,
        explanation: 'LEFT JOIN preserves every row from the left table (`students`), putting NULL in the right columns when no match exists.',
      },
      {
        q: 'What happens if you forget the `ON` condition in a join (or use `CROSS JOIN`) on two 1,000-row tables?',
        options: ['It returns 0 rows', 'It returns 1,000,000 rows (Cartesian explosion)', 'SQL auto-guesses correctly'],
        correct: 1,
        explanation: 'Every row pairs with every other row (1,000 × 1,000 = 1,000,000) — a classic production database slowdown!',
      },
    ],
    bugs: [
      { error: 'Ambiguous column name: id', cause: 'Both joined tables contain a column named `id`.', fix: 'Prefix every column with its table alias (`s.id`, `c.id`).' },
      { error: 'Missing expected rows after INNER JOIN', cause: 'Foreign key is `NULL` or unmatched in the right table.', fix: 'Switch to `LEFT JOIN` to expose unmatched records for cleanup.' },
      { error: 'Duplicate totals after JOIN + SUM', cause: 'One-to-many join duplicated left-table rows before summing.', fix: 'Aggregate inside a CTE (`WITH`) first, then join.' },
    ],
    deepDive: { label: 'Harvard CS50SQL — Databases with SQL (Free)', url: 'https://cs50.harvard.edu/sql/' },
    cheatsheetPoints: [
      'INNER = only matching pairs.',
      'LEFT = all left rows + matching right (NULL if missing).',
      'RIGHT = all right rows + matching left.',
      'FULL OUTER = all rows from both sides.',
      'Always alias tables & always specify `ON`.',
    ],
  },
  {
    slug: 'javascript-and-async',
    trackId: 'track-1',
    module: 'Module 1.2 · JS & TypeScript',
    order: 3,
    title: 'JavaScript, TypeScript & Async/Await Made Visual',
    summary: 'How browsers fetch live data without freezing the screen — Promises, async/await, and TS safety.',
    duration: '18 min',
    level: 'Beginner',
    certTag: 'freeCodeCamp JS · Meta',
    lenses: ['all', 'fde'],
    whyItMatters: 'Every modern website, chat UI, and AI dashboard runs JavaScript in the browser. Understanding `async/await` stops frozen UIs, race conditions, and those mysterious `[object Promise]` bugs forever.',
    mentalModel: {
      steps: [
        { label: 'UI Calls fetch()', sub: 'Starts network request' },
        { label: 'Browser Stays Live', sub: 'Scroll & click still work' },
        { label: 'Promise Resolves', sub: 'JSON arrives safely' },
        { label: 'State Updates', sub: 'Screen re-renders' },
      ],
      caption: 'Async means: send the order to the kitchen, keep chatting with guests, and serve when the bell rings.',
    },
    codeTitle: 'Type-safe async fetch with proper error handling',
    codeLang: 'typescript',
    codeXRay: [
      { code: 'interface Course { id: string; title: string; }', explain: 'TypeScript contract: catches typos like `course.titel` BEFORE you even run the code.', state: 'type checked' },
      { code: 'async function loadCourse(url: string): Promise<Course> {', explain: '`async` marks that this function waits on I/O and returns a Promise of a Course.', state: 'Promise created' },
      { code: '  const res = await fetch(url);', explain: 'Pauses only THIS function until HTTP headers arrive — the rest of the page stays silky smooth.', state: 'awaiting response' },
      { code: '  if (!res.ok) throw new Error(`HTTP ${res.status}`);', explain: 'Crucial check! `fetch` does NOT throw on 404 or 500 errors unless you check `res.ok`.', state: 'errors guarded' },
      { code: '  return (await res.json()) as Course;', explain: 'Parses the JSON body asynchronously and returns typed data to the caller.', state: 'Course returned' },
    ],
    visualizer: 'http-packet',
    stepsToPractice: [
      'Notice the `if (!res.ok)` guard — try removing it mentally when an API returns 404.',
      'Wrap every UI `loadCourse()` call in `try / catch` and show a friendly retry button.',
      'Convert one plain JS function in your scratch editor to TypeScript with explicit parameter & return types.',
    ],
    quiz: [
      {
        q: 'You log `const data = fetch("/api"); console.log(data);` and see `Promise { <pending> }`. Why?',
        options: ['The internet is disconnected', 'You forgot to `await` the Promise before reading it', 'console.log cannot print objects'],
        correct: 1,
        explanation: 'Without `await` (or `.then()`), you inspect the Promise wrapper itself before the network reply arrives.',
      },
      {
        q: 'Does `fetch()` automatically throw an error on a `404 Not Found` HTTP response?',
        options: ['Yes, always', 'No — it only rejects on network failures; check `res.ok` manually', 'Only in Chrome'],
        correct: 1,
        explanation: 'Checking `if (!res.ok)` prevents silent bugs where your app tries to parse an HTML error page as JSON.',
      },
    ],
    bugs: [
      { error: 'Unexpected token < in JSON at position 0', cause: 'Server returned an HTML 404/500 page instead of JSON.', fix: 'Check `res.ok` and inspect the URL + Network tab response.' },
      { error: 'CORS policy blocked request', cause: 'Browser blocks cross-origin API calls lacking matching headers.', fix: 'Configure `Access-Control-Allow-Origin` on your backend API — never disable browser security.' },
      { error: 'Cannot read properties of undefined', cause: 'Accessing nested fields before async data finished loading.', fix: 'Show a loading state and guard with optional chaining (`course?.title`).' },
    ],
    deepDive: { label: 'MDN Official JavaScript & Async Guide (Free)', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS' },
    cheatsheetPoints: [
      'Always `await` Promises or handle `.then/.catch`.',
      'Always check `res.ok` after `fetch()`.',
      'Use TypeScript interfaces at API boundaries.',
    ],
  },
  {
    slug: 'cs-foundations-and-dsa',
    trackId: 'track-1',
    module: 'Module 1.4 · CS Foundations',
    order: 4,
    title: 'Memory, Big-O & Data Structures (CS50x + OSSU)',
    summary: 'Why hash maps beat nested loops 10,000×, how pointers work, and when to pick arrays, stacks, or trees.',
    duration: '20 min',
    level: 'Intermediate',
    certTag: 'Harvard CS50x',
    lenses: ['all', 'cyber', 'fde'],
    whyItMatters: 'Code that works on 10 test rows often crashes on 100,000 real customer rows. Choosing the right data structure (e.g., a Hash Map/Set instead of a nested list scan) turns a 30-second freeze into a 3-millisecond response.',
    mentalModel: {
      steps: [
        { label: 'O(1)', sub: 'Hash Map lookup (instant)' },
        { label: 'O(log n)', sub: 'Binary search (halves)' },
        { label: 'O(n)', sub: 'Single loop (linear)' },
        { label: 'O(n²)', sub: 'Nested loops (danger!)' },
      ],
      caption: 'At n = 100,000 items: O(n) does ~100K steps; O(n²) does ~10 BILLION steps.',
    },
    codeTitle: 'Turning O(n²) duplicate check into O(n) with a Set',
    codeLang: 'python',
    codeXRay: [
      { code: 'def has_duplicate(items: list[int]) -> bool:', explain: 'Checks whether any number appears twice.', state: 'O(n) target' },
      { code: '    seen = set()', explain: 'Hash Set gives average O(1) instant membership lookup.', state: 'seen = {}' },
      { code: '    for x in items:', explain: 'Single pass over the input list.', state: 'steps <= n' },
      { code: '        if x in seen: return True', explain: 'Instant hash check — exits early on the first duplicate found.', state: 'fast hit!' },
      { code: '        seen.add(x)', explain: 'Records the item in memory so future lookups stay instant.', state: 'added x' },
      { code: '    return False', explain: 'No duplicates found after scanning once.', state: 'done' },
    ],
    visualizer: 'none',
    stepsToPractice: [
      'Compare checking duplicates with a nested `for/for` loop vs. a `set()` on 20,000 random numbers in Python.',
      'Sketch Stack (LIFO — Undo button) vs. Queue (FIFO — print jobs) using everyday examples.',
      'Read Harvard CS50x Week 4 (Memory) to visualize pointers as street addresses.',
    ],
    quiz: [
      {
        q: 'Which data structure gives average O(1) lookup by key?',
        options: ['Linked List', 'Hash Map / Dictionary', 'Unsorted Array'],
        correct: 1,
        explanation: 'A hash function jumps directly to the bucket in memory instead of scanning item by item.',
      },
    ],
    bugs: [
      { error: 'Script times out on large input despite passing small tests', cause: 'Hidden O(n²) lookup (`x in list` inside a loop).', fix: 'Convert the lookup list to a `set` or `dict` before looping.' },
      { error: 'MemoryError / runaway RAM usage', cause: 'Loading a giant file completely into a list at once.', fix: 'Stream line by line using generators (`yield`).' },
    ],
    deepDive: { label: 'Harvard CS50x Full Free Course', url: 'https://cs50.harvard.edu/x/' },
    cheatsheetPoints: [
      'Hash Map/Set: O(1) lookup — your #1 everyday optimizer.',
      'Binary search requires SORTED data.',
      'Always test performance on realistic input sizes.',
    ],
  },

  // TRACK 2
  {
    slug: 'visual-math-for-ai',
    trackId: 'track-2',
    module: 'Module 2.1–2.3 · Visual Math',
    order: 1,
    title: 'Vectors, Dot Products & Probability for AI (MIT Intuition)',
    summary: 'How AI turns words and plants into numbers — cosine similarity, gradients, and Bayes in Python.',
    duration: '18 min',
    level: 'Intermediate',
    certTag: 'MIT 18.06 & CS50AI',
    lenses: ['all', 'bio-ai', 'fde'],
    whyItMatters: 'You do not need to memorize chalkboard proofs to understand AI. You need 3 crystal-clear visual ideas: vectors (lists of features), dot products (measuring similarity for RAG search), and gradients (nudging weights downhill during training).',
    mentalModel: {
      steps: [
        { label: 'Word / Leaf', sub: 'Raw observation' },
        { label: 'Vector', sub: '[0.8, 0.2, 0.9]' },
        { label: 'Dot Product', sub: 'Angle similarity' },
        { label: 'AI Match!', sub: 'Top RAG results' },
      ],
      caption: 'Two similar meanings point in almost the same direction in vector space — just like arrows.',
    },
    codeTitle: 'Cosine similarity from scratch (powers RAG search)',
    codeLang: 'python',
    codeXRay: [
      { code: 'import math', explain: 'Brings in `sqrt` so zero external heavy packages are needed.', state: 'stdlib loaded' },
      { code: 'def cosine_sim(a, b):', explain: 'Measures how closely two vectors point in the same direction (-1 to +1).', state: 'takes 2 vectors' },
      { code: '    dot = sum(x * y for x, y in zip(a, b))', explain: 'Multiplies matching dimensions and adds them — bigger when aligned.', state: 'dot product' },
      { code: '    mag = math.sqrt(sum(x*x for x in a)) * math.sqrt(sum(y*y for y in b))', explain: 'Dividing by both lengths removes size bias, comparing direction only.', state: 'lengths normalized' },
      { code: '    return round(dot / mag, 3)', explain: '1.0 means identical direction; 0.0 means completely unrelated.', state: 'score in [-1, 1]' },
    ],
    visualizer: 'none',
    stepsToPractice: [
      'Compute `cosine_sim([1, 1], [2, 2])` mentally — even though the second arrow is twice as long, direction matches (`1.0`).',
      'Connect this to your Botany background: feature vectors work identically for leaf length/width/color measurements!',
      'Watch MIT 18.06 Lecture 1 for geometric intuition on rows, columns, and linear combinations.',
    ],
    quiz: [
      {
        q: 'In RAG search, what does a cosine similarity close to `1.0` mean?',
        options: ['The two texts are completely opposite', 'Their embedding vectors point in almost the same direction (high semantic similarity)', 'The database crashed'],
        correct: 1,
        explanation: 'Embeddings map similar meanings nearby; cosine similarity close to 1.0 signals a strong match.',
      },
    ],
    bugs: [
      { error: 'ZeroDivisionError in cosine similarity', cause: 'One of the vectors is all zeros `[0, 0]`.', fix: 'Return `0.0` safely when `mag == 0`.' },
      { error: 'Wrong similarity scores from mismatched dimensions', cause: 'Comparing a 384-dim embedding with a 1536-dim embedding.', fix: 'Always embed documents AND user queries with the exact same model.' },
    ],
    deepDive: { label: 'MIT 18.06 Linear Algebra — Gilbert Strang (Free)', url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/' },
    cheatsheetPoints: [
      'Vector = list of numbers representing features.',
      'Cosine similarity compares direction, not length.',
      'Gradient = steepest slope; training steps opposite the slope.',
    ],
  },

  // TRACK 3
  {
    slug: 'http-apis-and-system-design',
    trackId: 'track-3',
    module: 'Module 3.1–3.2 · Web & Systems',
    order: 1,
    title: 'HTTP, REST APIs & How Facebook Works Under the Hood',
    summary: 'Follow a single request from browser → DNS → Load Balancer → API → Redis → SQL → Queue.',
    duration: '18 min',
    level: 'Intermediate',
    certTag: 'CS50W · Google ACE',
    lenses: ['all', 'fde'],
    whyItMatters: 'Whether you are building a small SaaS app or pitching architecture to a client as an FDE, understanding how one button click flows across DNS, APIs, caches, databases, and queues turns black boxes into clear diagrams.',
    mentalModel: {
      steps: [
        { label: 'Client + DNS', sub: 'Turns name → IP' },
        { label: 'API Gateway', sub: 'Auth & rate limit' },
        { label: 'Redis Cache', sub: 'Sub-ms hot feed' },
        { label: 'SQL + Queue', sub: 'Durable writes' },
      ],
      caption: 'Speed comes from caching reads (Redis); reliability comes from durable databases (PostgreSQL) and queues.',
    },
    codeTitle: 'Anatomy of a clean REST API route',
    codeLang: 'python',
    codeXRay: [
      { code: 'from fastapi import FastAPI, HTTPException', explain: 'Imports FastAPI and standard HTTP error responses.', state: 'app imports' },
      { code: 'app = FastAPI()', explain: 'Creates your web application instance listening for HTTP requests.', state: 'server ready' },
      { code: '@app.get("/posts/{post_id}")', explain: 'Maps HTTP GET + URL path parameter to this Python function.', state: 'route bound' },
      { code: 'async def get_post(post_id: int):', explain: 'Validates `post_id` is an integer automatically (rejects garbage with 422).', state: 'input validated' },
      { code: '    if post_id <= 0: raise HTTPException(404, "Not found")', explain: 'Returns proper HTTP status codes — never return HTTP 200 for an error!', state: 'clean status' },
      { code: '    return {"id": post_id, "status": "ok"}', explain: 'Automatically serializes the Python dict into clean JSON.', state: 'JSON sent' },
    ],
    visualizer: 'http-packet',
    stepsToPractice: [
      'Click "Send Request" in the animated HTTP Packet Flow below to watch DNS, TLS, API, Redis, and DB work together.',
      'Open browser DevTools → Network tab on any site and inspect status codes (200, 304, 401, 404, 500).',
      'Sketch a 5-box diagram for your own future app: UI → API → Auth → DB → Cache/Queue.',
    ],
    quiz: [
      {
        q: 'Why do large social apps like Facebook place Redis in front of PostgreSQL for home feeds?',
        options: ['Redis replaces permanent backups', 'In-memory cache serves hot reads in milliseconds, preventing database overload', 'PostgreSQL cannot store text'],
        correct: 1,
        explanation: 'Databases prioritize durability on disk; Redis keeps frequently viewed data in ultra-fast RAM.',
      },
    ],
    bugs: [
      { error: '422 Unprocessable Entity from FastAPI', cause: 'Client JSON field type/name does not match the Pydantic schema.', fix: 'Inspect the exact `detail` array — it names the bad field.' },
      { error: '502 Bad Gateway behind proxy/Docker', cause: 'Upstream app crashed or listens on `127.0.0.1` instead of `0.0.0.0` inside container.', fix: 'Bind container server to `--host 0.0.0.0` and check container logs.' },
    ],
    deepDive: { label: 'MDN HTTP Overview (Free)', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview' },
    cheatsheetPoints: [
      '2xx = OK · 3xx = Redirect · 4xx = Client mistake · 5xx = Server crash.',
      'Cache hot reads (Redis); queue slow jobs (email, notifications).',
      'Always validate input at the API boundary.',
    ],
  },

  // TRACK 4
  {
    slug: 'prompting-and-rag',
    trackId: 'track-4',
    module: 'Module 4.1–4.2 · Prompting, RAG & MCP',
    order: 1,
    title: '5-Part Prompt Anatomy, RAG & MCP Servers (2026 Standard)',
    summary: 'Design repeatable structured prompts — then connect LLMs safely to real docs and tools via RAG + MCP.',
    duration: '18 min',
    level: 'Beginner',
    certTag: 'AWS AI Practitioner · AI-900',
    lenses: ['all', 'everyday', 'fde', 'bio-ai'],
    whyItMatters: 'Vague prompts get vague guesses. Engineers treat prompts like specs: Role, Task, Context, Constraints, and Output Format — then ground answers in private data using RAG and wire live tools with typed MCP servers.',
    mentalModel: {
      steps: [
        { label: '5-Part Prompt', sub: 'Clear contract' },
        { label: 'RAG Retrieval', sub: 'Fetch real evidence' },
        { label: 'MCP Tool Call', sub: 'Typed safe action' },
        { label: 'Eval Check', sub: 'Score & verify' },
      ],
      caption: 'Production AI = structured prompt + grounded facts + least-privilege tools + automated evals.',
    },
    codeTitle: 'Structured 5-part prompt returning verifiable JSON',
    codeLang: 'text',
    codeXRay: [
      { code: 'ROLE: You are a senior SQL reliability reviewer.', explain: 'Sets domain vocabulary, standards, and reasoning lens.', state: 'persona locked' },
      { code: 'TASK: Spot bugs and missing indexes in the query below.', explain: 'Single concrete objective — avoid mixing 5 unrelated jobs.', state: 'goal clear' },
      { code: 'CONTEXT: PostgreSQL 16, orders table has 2M rows.', explain: 'Real constraints radically change the right engineering answer.', state: 'grounded' },
      { code: 'CONSTRAINTS: Do not invent columns. State unknowns explicitly.', explain: 'Reduces hallucinations by giving the model permission to say "unknown".', state: 'safer output' },
      { code: 'OUTPUT: JSON with keys {severity, issue, fix_sql}.', explain: 'Machine-readable output lets software validate and display results reliably.', state: 'schema ready' },
    ],
    visualizer: 'prompt-anatomy',
    stepsToPractice: [
      'Use the interactive 5-Part Prompt Builder below to compose a real prompt for your own study or work task.',
      'Compare a 1-line vague prompt vs. your 5-part prompt — inspect accuracy, structure, and fluff reduction.',
      'Define a 10-case "golden eval list" before trusting any AI workflow with real user data.',
    ],
    quiz: [
      {
        q: 'Which technique best stops an LLM from answering internal company questions from outdated guessing?',
        options: ['Asking in ALL CAPS', 'RAG (retrieving relevant current chunks + requiring citations)', 'Setting temperature to 2.0'],
        correct: 1,
        explanation: 'RAG grounds the model in fresh, authoritative source text right inside the context window.',
      },
    ],
    bugs: [
      { error: 'Model breaks JSON format randomly', cause: 'No strict schema / structured-output mode enabled.', fix: 'Use provider JSON schema / Pydantic validation + retry on parse error.' },
      { error: 'RAG answers from irrelevant paragraphs', cause: 'Chunks too huge or missing keyword+vector hybrid search.', fix: 'Tune chunk size (300–600 tokens), add overlap, use hybrid BM25 + dense + reranking.' },
    ],
    deepDive: { label: 'Model Context Protocol (MCP) Official Docs', url: 'https://modelcontextprotocol.io/' },
    cheatsheetPoints: [
      '5 Parts: Role · Task · Context · Constraints · Output Format.',
      'RAG = ground facts; MCP = standardized safe tool access.',
      'Never ship an AI prompt without automated eval examples.',
    ],
  },

  // TRACK 5
  {
    slug: 'local-llm-vram-and-quantization',
    trackId: 'track-5',
    module: 'Module 5.1 · Hardware & Memory',
    order: 1,
    title: 'RAM vs. VRAM, Quantization & the KV-Cache Formula',
    summary: 'Know exactly what model fits your laptop before downloading a single gigabyte.',
    duration: '15 min',
    level: 'Beginner',
    certTag: 'Self-Hosted AI Lab',
    lenses: ['all', 'fde', 'cyber'],
    whyItMatters: 'Running AI offline feels intimidating only until you learn one simple formula: `Model Weights + KV Cache + 1–2 GB Headroom <= VRAM`. Once you see the math, you stop guessing and run fast, private AI anywhere.',
    mentalModel: {
      steps: [
        { label: 'Model Weights', sub: '~0.6 GB per 1B (Q4)' },
        { label: 'KV Cache', sub: 'Grows with context!' },
        { label: 'OS Headroom', sub: 'Keep 1–2 GB free' },
        { label: 'Fast Tokens', sub: 'Fits inside VRAM' },
      ],
      caption: 'Q4_K_M quantization shrinks model weight memory by ~70% while keeping roughly ~95% of practical quality.',
    },
    codeTitle: 'One-command offline launch with Ollama',
    codeLang: 'bash',
    codeXRay: [
      { code: 'ollama pull qwen3:8b', explain: 'Downloads quantized Qwen3 8B (~5.2 GB) once onto your disk.', state: 'cached locally' },
      { code: 'ollama run qwen3:8b', explain: 'Loads weights into GPU VRAM (if enough fits) and opens instant local chat.', state: 'localhost:11434' },
      { code: 'ollama ps', explain: 'Shows exact GB used and `% GPU` vs `% CPU` split — instant Computer Doctor check!', state: 'VRAM verified' },
    ],
    visualizer: 'vram-bar',
    stepsToPractice: [
      'Adjust the interactive VRAM & Context Bar below to watch KV Cache eat memory as context jumps from 4K to 32K.',
      'Open `/local-ai-lab` and test your exact machine RAM + VRAM combo.',
      'Practice the 6-Hour Offline Flight Checklist with Airplane Mode ON for 5 minutes.',
    ],
    quiz: [
      {
        q: 'What does `Q4_K_M` quantization achieve?',
        options: ['Compresses weights from 16-bit down to ~4-bit to save ~70% memory with minimal quality loss', 'Makes the model 4× larger', 'Requires an active internet connection'],
        correct: 0,
        explanation: 'Quantization packs numbers into fewer bits so powerful models fit cleanly on everyday laptops.',
      },
    ],
    bugs: [
      { error: 'CUDA out of memory (OOM) at long prompts', cause: 'KV cache pushed total VRAM past 100%.', fix: 'Lower context window (e.g. 32K → 8K) or drop to a smaller model / quant.' },
      { error: 'ollama ps shows 40% CPU / 60% GPU and feels sluggish', cause: 'Partial offload spilling over slow system RAM.', fix: 'Pick the next smaller model or trim context so it hits 100% GPU.' },
    ],
    deepDive: { label: 'llama.cpp Official Repository & Tuning Docs', url: 'https://github.com/ggml-org/llama.cpp' },
    cheatsheetPoints: [
      'Safe budget = Model Weights + KV Cache + 1–2 GB headroom.',
      'Check `ollama ps` to confirm 100% GPU residency.',
      'Use Qwen3 8B on 8 GB VRAM; Phi-4-mini on CPU-only 8 GB RAM.',
    ],
  },

  // TRACK 6
  {
    slug: 'ml-and-transformers-intro',
    trackId: 'track-6',
    module: 'Module 6.1–6.3 · ML & Deep Learning',
    order: 1,
    title: 'Classical ML, Evaluation Metrics & Transformers',
    summary: 'From Stanford CS229 tabular models (incl. plant/BioTech datasets) to attention and QLoRA fine-tuning.',
    duration: '20 min',
    level: 'Intermediate',
    certTag: 'Stanford CS229 · CS50AI',
    lenses: ['all', 'bio-ai', 'fde'],
    whyItMatters: 'Not every problem needs a giant LLM! Tabular problems (churn, crop yield, disease risk) often run 100× cheaper and more accurately with Scikit-learn/XGBoost — while LLMs shine on unstructured text, images, and reasoning.',
    mentalModel: {
      steps: [
        { label: 'Clean Data', sub: 'Train / Val / Test split' },
        { label: 'Fit Model', sub: 'Learn patterns' },
        { label: 'Measure Honesty', sub: 'Precision / Recall / F1' },
        { label: 'Serve & Monitor', sub: 'Watch data drift' },
      ],
      caption: 'Always lock away an unseen Test Set — memorizing training data (overfitting) looks great until real life hits.',
    },
    codeTitle: 'Honest train/test split with Scikit-learn',
    codeLang: 'python',
    codeXRay: [
      { code: 'from sklearn.model_selection import train_test_split', explain: 'Separates study data from final-exam data so accuracy is honest.', state: 'split imported' },
      { code: 'from sklearn.ensemble import RandomForestClassifier', explain: 'Strong, forgiving baseline for messy tabular data (e.g. botanical traits).', state: 'model imported' },
      { code: 'X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)', explain: 'Reserves 20% unseen rows for testing; `random_state` keeps experiments reproducible.', state: '80/20 split' },
      { code: 'clf = RandomForestClassifier().fit(X_train, y_train)', explain: 'Trains ONLY on the 80% training split — zero peeking at test answers.', state: 'model trained' },
      { code: 'print(clf.score(X_test, y_test))', explain: 'Grades the model fairly on unseen real-world-style examples.', state: 'honest score' },
    ],
    visualizer: 'none',
    stepsToPractice: [
      'Pick a small public CSV (e.g., Iris botanical dataset — a classic tie to MSc Botany!) and run the 5 lines above.',
      'Explain why accuracy alone misleads when 99% of cases are negative (use Precision/Recall/F1 instead).',
      'Watch MIT 6.S191 Lecture 1 for how neural nets stack simple math into deep representation learning.',
    ],
    quiz: [
      {
        q: 'Your model scores 99% on training data but 62% on unseen test data. What happened?',
        options: ['Underfitting', 'Overfitting (it memorized noise instead of general patterns)', 'Perfect model'],
        correct: 1,
        explanation: 'Overfitting means memorizing training examples — fix with more data, simpler models, regularization, or cross-validation.',
      },
    ],
    bugs: [
      { error: 'Unrealistically perfect 100% test accuracy', cause: 'Data leakage (test info accidentally leaked into training features or scaling).', fix: 'Fit scalers/encoders strictly inside the training split using sklearn `Pipeline`.' },
    ],
    deepDive: { label: 'Stanford CS229 & MIT 6.S191 Free Lectures', url: 'https://introtodeeplearning.com/' },
    cheatsheetPoints: [
      'Simple baseline first (logistic regression / random forest) before deep nets.',
      'Prevent leakage: split FIRST, fit transforms on train only.',
      'Fine-tune with LoRA/QLoRA only after prompting + RAG peak.',
    ],
  },

  // TRACK 7
  {
    slug: 'cyber-olympiad-to-security',
    trackId: 'track-7',
    module: 'Module 7.1–7.2 · Defensive Security',
    order: 1,
    title: 'Web Security Essentials: SQL Injection, XSS & RBAC',
    summary: 'Channel your inner Computer Doctor: defend real apps legally against the top classic breaches.',
    duration: '18 min',
    level: 'Intermediate',
    certTag: 'CS50 Cyber · Security+',
    lenses: ['all', 'cyber', 'fde'],
    whyItMatters: 'Building fast features means nothing if one unescaped input leaks every customer password. Defensive security trains you to ask one calm question on every route: "What if a user sends something unexpected on purpose?"',
    mentalModel: {
      steps: [
        { label: 'Untrusted Input', sub: 'Forms, URLs, headers' },
        { label: 'Parameterized DB', sub: 'Separates code & data' },
        { label: 'Auth + RBAC', sub: 'Verify identity + owner' },
        { label: 'Audit Logs', sub: 'Spot weird spikes' },
      ],
      caption: 'Never concatenate user text into SQL queries, shell commands, or raw HTML.',
    },
    codeTitle: 'Vulnerable vs. Safe Parameterized SQL',
    codeLang: 'python',
    codeXRay: [
      { code: '# BAD: cursor.execute(f"SELECT * FROM users WHERE email=\'{email}\'")', explain: 'Attacker types `\' OR 1=1 --` and rewrites your SQL logic to dump every user!', state: 'SQLi CRITICAL' },
      { code: 'cursor.execute(', explain: 'Starts a safe parameterized database call.', state: 'safe mode' },
      { code: '    "SELECT id, email FROM users WHERE email = ?",', explain: 'The `?` placeholder strictly isolates data from executable SQL instructions.', state: 'query compiled' },
      { code: '    (email,)', explain: 'Passes user text strictly as harmless literal data — injection impossible.', state: 'SQLi blocked' },
      { code: ')', explain: 'Never select `password_hash` unless verifying login!', state: 'least data' },
    ],
    visualizer: 'none',
    stepsToPractice: [
      'Audit one project of yours for any string-concatenated SQL, `dangerouslySetInnerHTML`, or committed `.env` secrets.',
      'Practice legally on OverTheWire Bandit (levels 0–10) to sharpen Linux + security instincts.',
      'Check PortSwigger Web Security Academy free interactive labs for SQLi and XSS.',
    ],
    quiz: [
      {
        q: 'What is the single most effective fix for SQL Injection?',
        options: ['Blocking the letter Q', 'Parameterized queries / prepared statements', 'Renaming the database table'],
        correct: 1,
        explanation: 'Prepared statements separate SQL structure from user data so input can never be interpreted as code.',
      },
    ],
    bugs: [
      { error: 'API key accidentally pushed to public GitHub', cause: '`.env` was missing from `.gitignore`.', fix: 'Immediately REVOKE & rotate the key first — simply deleting it from the next commit does NOT erase Git history!' },
    ],
    deepDive: { label: 'PortSwigger Web Security Academy (100% Free)', url: 'https://portswigger.net/web-security' },
    cheatsheetPoints: [
      'Parameterized SQL stops SQLi; escaping stops XSS; server ownership checks stop IDOR.',
      'Store passwords with Argon2/bcrypt — never plain text or MD5/SHA1.',
      'If a secret hits Git, rotate it immediately.',
    ],
  },
  {
    slug: 'owasp-llm-security',
    trackId: 'track-7',
    module: 'Module 7.3 · AI Security (OWASP 2026)',
    order: 2,
    title: 'OWASP Top 10 for LLM Apps & Agentic Guardrails',
    summary: 'Defend AI assistants and autonomous agents from prompt injection, secret leaks & excessive agency.',
    duration: '18 min',
    level: 'Intermediate',
    certTag: 'OWASP 2026 · Security+',
    lenses: ['all', 'cyber', 'fde'],
    whyItMatters: 'Traditional firewalls cannot read intent inside natural language. If your AI agent can read untrusted emails AND run destructive tools (delete rows, wire funds, send mail), one hidden sentence in a PDF can hijack the whole workflow.',
    mentalModel: {
      steps: [
        { label: 'Untrusted Data', sub: 'PDF / Web / Email' },
        { label: 'Trust Boundary', sub: 'Tag & isolate text' },
        { label: 'Least Agency', sub: 'Minimal tool scopes' },
        { label: 'Human Gate', sub: 'Approve risky ops' },
      ],
      caption: 'Assume prompt injection WILL bypass wording filters eventually — enforce permissions in deterministic code.',
    },
    codeTitle: 'Deterministic Human Approval Gate for Agent Actions',
    codeLang: 'typescript',
    codeXRay: [
      { code: 'const HIGH_RISK_TOOLS = new Set(["delete_record", "send_email", "charge_card"]);', explain: 'Explicit list of irreversible actions that an LLM must NEVER execute blindly.', state: 'policy defined' },
      { code: 'export function requiresApproval(toolName: string): boolean {', explain: 'Enforced in regular TypeScript — immune to clever prompt wording.', state: 'code guardrail' },
      { code: '  return HIGH_RISK_TOOLS.has(toolName);', explain: 'If risky, pause agent execution and ask the human to click Approve.', state: 'human-in-loop' },
      { code: '}', explain: 'Principle of Least Agency: agents get read access by default, write access only with consent.', state: 'safe default' },
    ],
    visualizer: 'owasp-matrix',
    stepsToPractice: [
      'Inspect every risk card in the interactive OWASP 2026 matrix below.',
      'Audit any AI agent idea using 3 questions: Can it read untrusted text? What is its worst tool? What secret could it leak?',
      'Always enforce spend limits, rate limits, and deterministic JSON validation around model outputs.',
    ],
    quiz: [
      {
        q: 'Why is "please ignore bad instructions" inside a system prompt NOT enough to stop indirect prompt injection?',
        options: ['Models run too slowly', 'System instructions and attacker data share the same token stream, so wording alone is probabilistic', 'HTTPS breaks prompts'],
        correct: 1,
        explanation: 'Real security lives in deterministic code outside the LLM: tool scoping, sandboxed execution, and human approval gates.',
      },
    ],
    bugs: [
      { error: 'Agent calls a tool in an infinite retry loop draining API budget', cause: 'Missing `maxSteps` / token cap (OWASP Unbounded Consumption).', fix: 'Enforce strict `maxSteps`, timeouts, per-user rate limits, and daily budget alerts.' },
    ],
    deepDive: { label: 'OWASP GenAI Security Project (Official)', url: 'https://genai.owasp.org/' },
    cheatsheetPoints: [
      'Never rely on prompt wording alone for security.',
      'Apply Principle of Least Agency + human approval gates.',
      'Verify packages before installing (defend against slopsquatting).',
    ],
  },

  // TRACK 8
  {
    slug: 'fde-delivery-and-certifications',
    trackId: 'track-8',
    module: 'Module 8.1–8.4 · FDE & Cert Readiness',
    order: 1,
    title: 'Forward Deployed Engineering: From Messy Data to ROI',
    summary: 'How Palantir, OpenAI & Anthropic FDEs scope problems, prove value with evals, and ship inside real orgs.',
    duration: '20 min',
    level: 'Advanced',
    certTag: 'FDE Capstone · AWS AI',
    lenses: ['all', 'fde', 'bio-ai'],
    whyItMatters: 'An FDE sits right where real business pain meets production software. Instead of saying "cool demo!", you clean messy legacy data, write a tight 2-week scope, build automated evaluations, harden security, and leave behind clear runbooks the client team can actually run.',
    mentalModel: {
      steps: [
        { label: 'Discovery', sub: 'Find real bottleneck' },
        { label: '2-Wk Scope', sub: 'Clear definition of done' },
        { label: 'Build + Evals', sub: 'Prove quantitative gain' },
        { label: 'Handoff', sub: 'Runbooks & ROI summary' },
      ],
      caption: 'Your MSc Botany scientific rigor + Cyber Olympiad debugging instincts are real FDE differentiators.',
    },
    codeTitle: '1-Page Executive ROI & Scoping Blueprint',
    codeLang: 'markdown',
    codeXRay: [
      { code: '# Client Problem: 14 hrs/week spent sorting messy CSV tickets', explain: 'Anchor everything to a measurable time/cost/accuracy pain point.', state: 'ROI framed' },
      { code: '# Baseline Metric: 78% manual tag accuracy, 3-day turnaround', explain: 'Without a baseline, nobody can prove your AI system actually helped.', state: 'baseline locked' },
      { code: '# Sprint Deliverable: FastAPI + RAG + 50-case Eval Suite', explain: 'Tightly scoped, deployable system — not vague R&D.', state: 'scope crisp' },
      { code: '# Security Gate: RBAC + PII mask + zero secret keys in repo', explain: 'Enterprise adoption lives or dies on trust and compliance.', state: 'deployable' },
      { code: '# Handoff: Runbook + 5-min demo + rollback steps', explain: 'True FDEs empower client engineers instead of creating dependency.', state: 'handoff ready' },
    ],
    visualizer: 'none',
    stepsToPractice: [
      'Pick ONE real problem from a domain you already know (life sciences, labs, education, small business ops) and fill out the 5-line Scoping Blueprint.',
      'List 3 adjacent stepping-stone roles alongside FDE: Solutions Engineer, Implementation Engineer, Applied AI Engineer.',
      'Map your next 2 official certificates on `/dashboard` (recommended first pair: Harvard **CS50P** + **CS50SQL**, then **AWS Certified AI Practitioner**).',
    ],
    quiz: [
      {
        q: 'What separates a production FDE deployment from a weekend AI demo?',
        options: ['A cooler dark-mode animation', 'Dirty-data handling, quantitative evals, security guardrails, runbooks & measurable ROI', 'Using the longest prompt possible'],
        correct: 1,
        explanation: 'Clients pay for trustworthy, observable, secure outcomes — not fragile demos.',
      },
    ],
    bugs: [
      { error: 'Scope creep derails a 2-week client sprint', cause: 'No written "Out of Scope" list agreed upfront.', fix: 'Write a 1-page Scoping Doc with explicit In-Scope, Out-of-Scope, and Definition of Done before coding.' },
    ],
    deepDive: { label: 'AWS Certified AI Practitioner Official Guide', url: 'https://aws.amazon.com/certification/certified-ai-practitioner/' },
    cheatsheetPoints: [
      'Domain expertise + engineering + clear communication = FDE edge.',
      'Always establish a quantitative baseline before deploying AI.',
      'Free credential start: CS50x / CS50P / CS50SQL → AWS AI Practitioner.',
    ],
  },
];

export function getLessonsByTrack(trackId: string): Lesson[] {
  return LESSONS.filter((l) => l.trackId === trackId).sort((a, b) => a.order - b.order);
}

export function getLessonBySlug(slug: string): Lesson | undefined {
  return LESSONS.find((l) => l.slug === slug);
}
