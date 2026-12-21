export interface DecodedField {
  term: string;
  value?: string;
  meaning: string;
}

export interface DecodeRule {
  id: string;
  category: 'Shell & OS' | 'Version Number' | 'Python' | 'JavaScript / Web' | 'Java / C / C++' | 'Git' | 'SQL' | 'PATH & Permissions' | 'Local AI / GPU';
  status: 'info' | 'warning' | 'error';
  title: string;
  pattern: RegExp;
  summary: string;
  fields: (match: RegExpMatchArray, raw: string) => DecodedField[];
  nextStep: string;
  learnHref: string;
}

export const SAMPLE_OUTPUTS: { label: string; text: string }[] = [
  {
    label: 'PowerShell Version',
    text: `Major  Minor  Build  Revision\n-----  -----  -----  --------\n5      1      26100  2161`,
  },
  {
    label: 'Python Traceback',
    text: `Traceback (most recent call last):\n  File "app.py", line 4, in <module>\n    print(age + 1)\nTypeError: can only concatenate str (not "int") to str`,
  },
  {
    label: 'PATH Not Recognized',
    text: `'python' is not recognized as an internal or external command,\noperable program or batch file.`,
  },
  {
    label: 'Java Error',
    text: `Exception in thread "main" java.lang.NullPointerException: Cannot invoke "String.length()" because "name" is null\n    at Main.main(Main.java:6)`,
  },
  {
    label: 'C++ Linker Error',
    text: `main.cpp: undefined reference to 'greet()'`,
  },
  {
    label: 'Git Rejected',
    text: `! [rejected] main -> main (non-fast-forward)\nerror: failed to push some refs to 'https://github.com/user/repo.git'`,
  },
  {
    label: 'Port Already Used',
    text: `Error: listen EADDRINUSE: address already in use :::3000`,
  },
  {
    label: 'CUDA OOM (Local AI)',
    text: `torch.OutOfMemoryError: CUDA out of memory. Tried to allocate 2.40 GiB.`,
  },
];

export const DECODE_RULES: DecodeRule[] = [
  {
    id: 'ps-version-table',
    category: 'Shell & OS',
    status: 'info',
    title: 'PowerShell Version Output ($PSVersionTable.PSVersion)',
    pattern: /major\s+minor\s+build\s+revision[\s\S]*?(\d+)\s+(\d+)\s+(-?\d+)\s+(-?\d+)/i,
    summary: 'Not an error! Your terminal just printed the exact version of **Windows PowerShell** you are running — broken into 4 numbers from biggest change to smallest patch.',
    fields: (m) => [
      {
        term: 'Major',
        value: m[1],
        meaning: m[1] === '5'
          ? 'Big generation number. **5** means built-in **Windows PowerShell 5.1** (ships inside Windows 10/11). Notice it does NOT support bash `&&` chaining (`;` works instead!).'
          : m[1] === '7'
          ? 'Big generation number. **7** means modern cross-platform **PowerShell 7+** (supports `&&` and newer features).'
          : 'Big generation number — changing this introduces major breaking updates.',
      },
      {
        term: 'Minor',
        value: m[2],
        meaning: 'Smaller feature update inside the same generation. `5` + `1` = **PowerShell 5.1**.',
      },
      {
        term: 'Build',
        value: m[3],
        meaning: 'Exact Windows internal build snapshot (for example, `26100` corresponds to Windows 11 24H2). Used to verify exact OS compatibility.',
      },
      {
        term: 'Revision',
        value: m[4],
        meaning: 'Tiny security or bug-fix patch number inside that build (`-1` simply means unspecified in some PowerShell 7 releases).',
      },
    ],
    nextStep: 'You are in **PowerShell**. Everything is healthy! For Windows commands inside Prompt Panda, always pick the **Windows PowerShell** tab (and use `;` instead of `&&` on PowerShell 5.1).',
    learnHref: '/terminal-reference#which-shell',
  },
  {
    id: 'unix-shell-path',
    category: 'Shell & OS',
    status: 'info',
    title: 'Unix Shell Path (macOS / Linux)',
    pattern: /\/(?:usr\/)?bin\/(zsh|bash|fish|sh)/i,
    summary: 'Not an error! This tells you which shell program interprets commands inside your terminal.',
    fields: (m) => [
      { term: 'Shell Name', value: m[1], meaning: m[1] === 'zsh' ? '**Zsh** — default modern shell on macOS (very compatible with Bash commands).' : m[1] === 'bash' ? '**Bash** — classic default shell on Linux servers, WSL, and GitHub Actions.' : `**${m[1]}** — your active command interpreter.` },
    ],
    nextStep: 'Pick the **macOS / Linux (Zsh / Bash)** tab when copying commands from Prompt Panda.',
    learnHref: '/terminal-reference#which-shell',
  },
  {
    id: 'python-type-error',
    category: 'Python',
    status: 'error',
    title: 'Python TypeError — Mixing Incompatible Types',
    pattern: /TypeError:\s*(.*)/i,
    summary: 'Python tried combining two incompatible types — most commonly **text (`str`)** with a **number (`int`)**, or running math on `None`.',
    fields: (m, raw) => {
      const lineMatch = raw.match(/line\s+(\d+)/i);
      return [
        { term: 'Bottom-line Error', value: 'TypeError', meaning: m[1] },
        ...(lineMatch ? [{ term: 'Where to Look', value: `Line ${lineMatch[1]}`, meaning: 'Open your file at this exact line number first.' }] : []),
        { term: 'Likely Cause', meaning: '`input()` always returns a string (`"30"`), or a function forgot `return` and returned `None`.' },
      ];
    },
    nextStep: 'Convert text numbers with `int(...)` / `float(...)`, format output with an f-string `f"Age: {age}"`, or add `return` to your function.',
    learnHref: '/courses/python-mastery#py-03-input-casting',
  },
  {
    id: 'python-syntax-indent',
    category: 'Python',
    status: 'error',
    title: 'Python SyntaxError / IndentationError',
    pattern: /(SyntaxError|IndentationError):\s*(.*)/i,
    summary: 'Python could not even start running the file because a punctuation mark, quote, colon `:`, or 4-space indentation is off.',
    fields: (m) => [
      { term: 'Error Type', value: m[1], meaning: m[2] },
      { term: 'Common Culprits', meaning: 'Missing closing quote `"` or `)`, missing `:` after `if`/`for`/`def`, or mixing tabs with spaces.' },
    ],
    nextStep: 'Check the highlighted line AND the line directly **above** it. Enable auto-format on save in VS Code to lock in clean 4-space indentation.',
    learnHref: '/courses/python-mastery#py-04-conditionals',
  },
  {
    id: 'python-module-missing',
    category: 'Python',
    status: 'error',
    title: 'Python ModuleNotFoundError',
    pattern: /ModuleNotFoundError:\s*No module named ['"]?([\w.\-]+)['"]?/i,
    summary: 'Python cannot find the requested library in the **currently active Python interpreter / venv**.',
    fields: (m) => [
      { term: 'Missing Package', value: m[1], meaning: 'Either never installed, or installed into a *different* Python/venv than the one running now!' },
    ],
    nextStep: `Activate your project \`.venv\` first, then run \`python -m pip install <package>\` so it installs into the exact Python you execute.`,
    learnHref: '/terminal-reference#venv-cmd',
  },
  {
    id: 'python-key-index-name',
    category: 'Python',
    status: 'error',
    title: 'Python Lookup Error (Name / Key / Index / Value)',
    pattern: /(NameError|KeyError|IndexError|ValueError):\s*(.*)/i,
    summary: 'Your code syntax is valid, but a variable name, dictionary key, list position, or text-to-number value was wrong at runtime.',
    fields: (m) => [
      { term: m[1], value: 'Runtime', meaning: m[2] },
      {
        term: 'Quick Rule',
        meaning: m[1] === 'NameError' ? 'Typo in variable name or forgot quotes around text.'
          : m[1] === 'KeyError' ? 'Dictionary key does not exist — use `.get(key, default)`.'
          : m[1] === 'IndexError' ? 'Remember lists start at `0` and end at `len(list) - 1`.'
          : 'Passed invalid value (e.g., `int("abc")` or `int("3.5")`).',
      },
    ],
    nextStep: 'Log the variable right before the failing line (`print(repr(x))`) so you see the exact value and type!',
    learnHref: '/courses/python-mastery#py-08-dicts-tuples-sets',
  },
  {
    id: 'path-not-recognized',
    category: 'PATH & Permissions',
    status: 'error',
    title: 'Command Not Found / Missing from PATH',
    pattern: /is not recognized as an internal or external command|command not found/i,
    summary: 'Your shell searched every folder listed in **`PATH`** and could not find that program executable.',
    fields: () => [
      { term: 'Meaning', meaning: 'Either the tool is NOT installed yet, its folder is missing from `PATH`, or you installed it while this terminal window was already open.' },
      { term: 'Quick Check', meaning: 'Run `where.exe <name>` (Windows) or `which <name>` (macOS/Linux).' },
    ],
    nextStep: '1) **Restart your terminal completely** after installing. 2) Check `PATH` in the Terminal Atlas. 3) On Windows, re-run the installer and check "Add to PATH".',
    learnHref: '/terminal-reference#show-path',
  },
  {
    id: 'java-npe',
    category: 'Java / C / C++',
    status: 'error',
    title: 'Java NullPointerException (NPE)',
    pattern: /NullPointerException:?\s*(.*)/i,
    summary: 'Java tried to call a method or read a property on a variable holding `null` (nothing!).',
    fields: (m, raw) => {
      const loc = raw.match(/at\s+([\w.$]+\([^)]+\))/);
      return [
        { term: 'Cause', meaning: m[1] || 'An object reference was `null` when used.' },
        ...(loc ? [{ term: 'Exact Spot', value: loc[1], meaning: 'Click or open this file and line number first.' }] : []),
      ];
    },
    nextStep: 'Check where that variable should have been assigned (`new ...` or returned from a helper), and guard with `if (x != null)` or `Optional`.',
    learnHref: '/languages#java',
  },
  {
    id: 'cpp-linker-segfault',
    category: 'Java / C / C++',
    status: 'error',
    title: 'C / C++ Linker or Memory Error',
    pattern: /(undefined reference to|segmentation fault|SIGSEGV)/i,
    summary: 'Either the **linker** couldn’t find the compiled function body (`undefined reference`), or your program touched forbidden memory (`segfault`).',
    fields: (m) => [
      {
        term: m[1],
        meaning: /undefined reference/i.test(m[1])
          ? 'You *declared* a function in a header, but forgot to define it or pass its `.cpp`/`.c` file to the compiler.'
          : 'Pointer dereferenced `NULL`, freed memory, or ran past the end of an array!',
      },
    ],
    nextStep: 'For linker errors: check all source files & `-l` flags are passed to `g++`/`clang++`. For segfaults: compile with `-g -fsanitize=address` to pinpoint the exact line!',
    learnHref: '/languages#cpp',
  },
  {
    id: 'eaddrinuse',
    category: 'JavaScript / Web',
    status: 'error',
    title: 'EADDRINUSE — Port Already Occupied',
    pattern: /EADDRINUSE.*?(\d{2,5})/i,
    summary: 'Another server (usually an old dev terminal tab you forgot to close) is already using that port door number.',
    fields: (m) => [
      { term: 'Busy Port', value: m[1], meaning: 'Only one program can listen on the same port on `localhost` at a time.' },
    ],
    nextStep: `Stop the old server with \`Ctrl + C\`, inspect who owns port ${'$PORT'} (\`netstat -ano | findstr :3000\` or \`lsof -i :3000\`), or start on another port.`,
    learnHref: '/terminal-reference#ports',
  },
  {
    id: 'json-html-cors',
    category: 'JavaScript / Web',
    status: 'error',
    title: 'Web API Error (JSON / CORS)',
    pattern: /(Unexpected token < in JSON|CORS policy)/i,
    summary: 'A frontend `fetch()` call either received an HTML 404/500 error page instead of JSON, or the browser blocked a cross-origin request lacking CORS headers.',
    fields: (m) => [
      {
        term: m[1],
        meaning: /JSON/i.test(m[1])
          ? 'The server replied with `<!DOCTYPE html>...` (usually wrong URL or backend crash) instead of JSON data.'
          : 'Browser security requires the **backend API** to send `Access-Control-Allow-Origin` matching your frontend URL.',
      },
    ],
    nextStep: 'Always check `if (!res.ok)` before `res.json()`, and inspect the exact HTTP status inside DevTools → Network.',
    learnHref: '/tracks/javascript-and-async',
  },
  {
    id: 'git-rejected',
    category: 'Git',
    status: 'warning',
    title: 'Git Push Rejected (Remote Has Newer Commits)',
    pattern: /rejected.*non-fast-forward|failed to push some refs/i,
    summary: 'Nothing is broken or lost! GitHub has newer commits (like a README or Action edit) that your local copy doesn’t have yet.',
    fields: () => [
      { term: 'Meaning', meaning: 'Git protects you from accidentally overwriting someone else’s (or your own online) work.' },
    ],
    nextStep: 'Run `git pull --rebase origin main` to fetch and replay your commits cleanly, then run `git push`.',
    learnHref: '/terminal-reference#git-core',
  },
  {
    id: 'git-identity',
    category: 'Git',
    status: 'warning',
    title: 'Git Author Identity Unknown',
    pattern: /Author identity unknown|unable to auto-detect email/i,
    summary: 'Git wants your name & email stamp before saving your first commit snapshot.',
    fields: () => [
      { term: 'Why It Asks', meaning: 'Every commit records who authored the change inside Git history.' },
    ],
    nextStep: 'Run `git config --global user.name "Your Name"` and `git config --global user.email "you@example.com"`, then retry `git commit`.',
    learnHref: '/terminal-reference#git-core',
  },
  {
    id: 'sql-errors',
    category: 'SQL',
    status: 'error',
    title: 'SQL Query Error (Table / Column / FK)',
    pattern: /(no such table|ambiguous column|FOREIGN KEY constraint failed|must appear in the GROUP BY)/i,
    summary: 'The database rejected your SQL query structure or tried to protect data integrity.',
    fields: (m) => [
      {
        term: m[1],
        meaning: /no such table/i.test(m[1]) ? 'Typo in table name or connected to the wrong database file.'
          : /ambiguous column/i.test(m[1]) ? 'Two joined tables share that column name — add alias prefix like `s.id`.'
          : /FOREIGN KEY/i.test(m[1]) ? 'Referenced parent row ID does not exist yet.'
          : 'A selected column is missing from your `GROUP BY` clause.',
      },
    ],
    nextStep: 'Check table schema + prefix every column with its table alias during JOINs.',
    learnHref: '/courses/sql-mastery',
  },
  {
    id: 'cuda-oom',
    category: 'Local AI / GPU',
    status: 'error',
    title: 'GPU Out of Memory (VRAM / CUDA OOM)',
    pattern: /(CUDA out of memory|OutOfMemoryError)/i,
    summary: 'Your local AI model + KV cache + OS overhead exceeded your graphics card’s available VRAM.',
    fields: () => [
      { term: 'Formula', meaning: 'Model Weights (`~0.62 GB × Billions` at Q4_K_M) + KV Cache (grows with context length!) + `1–2 GB` OS headroom must fit inside VRAM.' },
    ],
    nextStep: 'Shrink your context window (e.g., 32K → 8K), drop to a smaller quantized model (e.g. `qwen3:8b` or `gemma3:4b`), and verify with `ollama ps`.',
    learnHref: '/local-ai-lab',
  },
  {
    id: 'generic-semver',
    category: 'Version Number',
    status: 'info',
    title: 'Software Version Number (Semantic Versioning)',
    pattern: /\b(?:v|python\s+|node\s+|git version\s+)?(\d+)\.(\d+)\.(\d+)(?:\.(\d+))?\b/i,
    summary: 'Standard software version format telling you how big the update is: **Major.Minor.Patch** (plus optional Build/Revision).',
    fields: (m) => [
      { term: 'Major', value: m[1], meaning: 'Big release — may include breaking changes that require code updates.' },
      { term: 'Minor', value: m[2], meaning: 'New features added safely (backwards compatible).' },
      { term: 'Patch', value: m[3], meaning: 'Small bug fixes and security patches — safe to upgrade!' },
      ...(m[4] ? [{ term: 'Build / Revision', value: m[4], meaning: 'Exact internal build or tiny patch stamp.' }] : []),
    ],
    nextStep: 'When installing tools like Python or Node, always pick the latest stable **LTS** (Long-Term Support) release.',
    learnHref: '/glossary',
  },
];

export interface DecodeResult {
  rule: DecodeRule;
  fields: DecodedField[];
}

export function decodeTerminalText(input: string): DecodeResult | null {
  const clean = input.trim();
  if (!clean) return null;
  for (const rule of DECODE_RULES) {
    const match = clean.match(rule.pattern);
    if (match) {
      return { rule, fields: rule.fields(match, clean) };
    }
  }
  return null;
}
