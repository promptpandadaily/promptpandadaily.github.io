import { useRef, useState } from 'react';
import { Play, RotateCcw, Copy, Check, ExternalLink, Loader2, Terminal } from 'lucide-react';

type LangId = 'python' | 'javascript' | 'html' | 'sql' | 'java' | 'cpp' | 'c' | 'go' | 'rust';

interface LangTemplate {
  id: LangId;
  label: string;
  runMode: 'browser' | 'external';
  filename: string;
  hint: string;
  starter: string;
  compileCmd?: string;
  sandboxUrl?: string;
}

const TEMPLATES: LangTemplate[] = [
  {
    id: 'python',
    label: 'Python 3',
    runMode: 'browser',
    filename: 'main.py',
    hint: 'Runs **REAL Python 3** directly inside your browser via Pyodide — zero install! First run loads Python (~2–4 sec), then runs instantaneously.',
    starter: `# Try changing 3 to 5 and click "Run Code"!\nfor i in range(3):\n    print("Hello! Turn", i)\n\nprint("All done! 2 + 3 =", 2 + 3)`,
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    runMode: 'browser',
    filename: 'script.js',
    hint: 'Runs **instantly** in your browser! Use `console.log(...)` to print output right below.',
    starter: `const names = ["Asha", "Rohan", "Maya"];\nfor (let i = 0; i < names.length; i++) {\n  console.log(\`Student \${i + 1}: \${names[i]}\`);\n}\nconsole.log("Total students:", names.length);`,
  },
  {
    id: 'html',
    label: 'HTML / CSS',
    runMode: 'browser',
    filename: 'index.html',
    hint: 'Renders a **live webpage preview** right below — edit the heading, colors, or button text!',
    starter: `<style>\n  body { font-family: system-ui; background: #fbf7ef; padding: 24px; color: #172033; }\n  .card { background: white; border: 1px solid #ddd; border-radius: 16px; padding: 20px; max-width: 360px; }\n  button { background: #6d5df6; color: white; border: 0; border-radius: 999px; padding: 8px 16px; font-weight: 700; cursor: pointer; }\n</style>\n<div class="card">\n  <h2>Hello from Prompt Panda!</h2>\n  <p>Edit this HTML &amp; CSS and click Run Code.</p>\n  <button onclick="this.textContent='Clicked!'">Click me</button>\n</div>`,
  },
  {
    id: 'sql',
    label: 'SQL (SQLite)',
    runMode: 'browser',
    filename: 'query.sql',
    hint: 'Runs **REAL SQLite queries** against sample `students` & `courses` tables right in your browser (powered by Python’s built-in `sqlite3`).',
    starter: `SELECT s.name, COALESCE(c.title, 'Not enrolled yet') AS course\nFROM students s\nLEFT JOIN courses c ON s.course_id = c.id\nORDER BY s.id;`,
  },
  {
    id: 'java',
    label: 'Java',
    runMode: 'external',
    filename: 'Main.java',
    hint: 'Java needs a JVM compiler (`javac`). Edit/copy this clean starter here, then run it locally OR in 1 click on the free online compiler link below.',
    starter: `public class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 3; i++) {\n            System.out.println("Hello Java! Turn " + i);\n        }\n    }\n}`,
    compileCmd: 'javac Main.java && java Main',
    sandboxUrl: 'https://www.programiz.com/java-programming/online-compiler/',
  },
  {
    id: 'cpp',
    label: 'C++',
    runMode: 'external',
    filename: 'main.cpp',
    hint: 'C++ compiles straight to fast machine code (`g++`). Edit/copy here and run locally or in a free online compiler.',
    starter: `#include <iostream>\nint main() {\n    for (int i = 0; i < 3; i++) {\n        std::cout << "Hello C++! Turn " << i << "\\n";\n    }\n    return 0;\n}`,
    compileCmd: 'g++ main.cpp -o main && ./main',
    sandboxUrl: 'https://www.programiz.com/cpp-programming/online-compiler/',
  },
  {
    id: 'c',
    label: 'C',
    runMode: 'external',
    filename: 'main.c',
    hint: 'C is the foundational systems language taught in Harvard CS50x. Compile with `gcc` or test free online.',
    starter: `#include <stdio.h>\nint main(void) {\n    for (int i = 0; i < 3; i++) {\n        printf("Hello C! Turn %d\\n", i);\n    }\n    return 0;\n}`,
    compileCmd: 'gcc main.c -o main && ./main',
    sandboxUrl: 'https://www.programiz.com/c-programming/online-compiler/',
  },
  {
    id: 'go',
    label: 'Go',
    runMode: 'external',
    filename: 'main.go',
    hint: 'Go powers Docker, Kubernetes & blazing cloud APIs. Test directly on the official free Go Playground!',
    starter: `package main\nimport "fmt"\nfunc main() {\n    for i := 0; i < 3; i++ {\n        fmt.Println("Hello Go! Turn", i)\n    }\n}`,
    compileCmd: 'go run main.go',
    sandboxUrl: 'https://go.dev/play/',
  },
  {
    id: 'rust',
    label: 'Rust',
    runMode: 'external',
    filename: 'main.rs',
    hint: 'Rust delivers C-level speed with compile-time memory safety. Test directly on the official free Rust Playground!',
    starter: `fn main() {\n    for i in 0..3 {\n        println!("Hello Rust! Turn {}", i);\n    }\n}`,
    compileCmd: 'rustc main.rs && ./main',
    sandboxUrl: 'https://play.rust-lang.org/',
  },
];

declare global {
  interface Window {
    loadPyodide?: (opts?: { indexURL?: string }) => Promise<{
      runPythonAsync: (code: string) => Promise<unknown>;
      setStdout: (opts: { batched: (s: string) => void }) => void;
      setStderr: (opts: { batched: (s: string) => void }) => void;
    }>;
  }
}

export default function BrowserIdeApp() {
  const [lang, setLang] = useState<LangId>('python');
  const [buffers, setBuffers] = useState<Record<string, string>>(() =>
    Object.fromEntries(TEMPLATES.map((t) => [t.id, t.starter])),
  );
  const [output, setOutput] = useState<string>('Click "Run Code" to execute right here in your browser!');
  const [htmlPreview, setHtmlPreview] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const pyRef = useRef<Awaited<ReturnType<NonNullable<Window['loadPyodide']>>> | null>(null);

  const tpl = TEMPLATES.find((t) => t.id === lang)!;
  const code = buffers[lang];

  const ensurePyodide = async () => {
    if (pyRef.current) return pyRef.current;
    if (!window.loadPyodide) {
      await new Promise<void>((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/pyodide/v0.27.3/full/pyodide.js';
        s.onload = () => resolve();
        s.onerror = () => reject(new Error('Could not load Python runtime (check internet connection).'));
        document.head.appendChild(s);
      });
    }
    const py = await window.loadPyodide!({ indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.3/full/' });
    pyRef.current = py;
    return py;
  };

  const runCode = async () => {
    if (tpl.runMode === 'external') {
      setOutput(`Compiled language (${tpl.label}) — copy this code and run locally:\n\n  ${tpl.compileCmd}\n\nOr click "Open Free Online Compiler" above to run it immediately with zero install!`);
      return;
    }

    if (lang === 'html') {
      setHtmlPreview(code);
      setOutput('Live HTML/CSS preview updated below.');
      return;
    }

    if (lang === 'javascript') {
      const logs: string[] = [];
      const fakeConsole = {
        log: (...args: unknown[]) => logs.push(args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ')),
        error: (...args: unknown[]) => logs.push('ERROR: ' + args.join(' ')),
      };
      try {
        const fn = new Function('console', code);
        fn(fakeConsole);
        setOutput(logs.length ? logs.join('\n') : '(ran cleanly — no console.log output)');
      } catch (e) {
        setOutput(`Error: ${e instanceof Error ? e.message : String(e)}`);
      }
      return;
    }

    // Python or SQL (both run inside real Pyodide!)
    setLoading(true);
    setOutput(pyRef.current ? 'Running...' : 'Loading real Python 3 runtime into your browser (first time takes ~2–4s)...');
    const lines: string[] = [];
    try {
      const py = await ensurePyodide();
      py.setStdout({ batched: (s: string) => lines.push(s) });
      py.setStderr({ batched: (s: string) => lines.push(`STDERR: ${s}`) });
      if (lang === 'python') {
        await py.runPythonAsync(code);
      } else {
        const sqlEscaped = JSON.stringify(code);
        await py.runPythonAsync(`
import sqlite3
_c = sqlite3.connect(":memory:")
_c.executescript("""
CREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT);
INSERT INTO courses VALUES (10, 'Python Mastery'), (20, 'SQL & Databases'), (30, 'Rust Systems');
CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, course_id INTEGER);
INSERT INTO students VALUES (1, 'Asha', 10), (2, 'Rohan', 20), (3, 'Maya', NULL), (4, 'Kabir', 10);
""")
_cur = _c.execute(${sqlEscaped})
if _cur.description:
    _hdr = [d[0] for d in _cur.description]
    print(" | ".join(_hdr))
    print("-" * (len(" | ".join(_hdr)) + 4))
    for _r in _cur.fetchall():
        print(" | ".join("NULL" if v is None else str(v) for v in _r))
else:
    print("Query executed successfully.")
`);
      }
      setOutput(lines.length ? lines.join('\n') : '(ran cleanly — no output printed)');
    } catch (e) {
      setOutput(`Error:\n${e instanceof Error ? e.message : String(e)}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Language Tabs */}
      <div className="flex flex-wrap gap-2">
        {TEMPLATES.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setLang(t.id);
              setHtmlPreview('');
              setOutput(
                t.runMode === 'browser'
                  ? `Ready to run ${t.label} right here in your browser!`
                  : `${t.label} starter loaded — compile command: ${t.compileCmd}`,
              );
            }}
            className="rounded-full px-3.5 py-1.5 text-xs font-bold border cursor-pointer transition-all inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            style={{
              background: lang === t.id ? 'var(--ink)' : 'var(--bg-elevated)',
              color: lang === t.id ? 'var(--bg)' : 'var(--ink-secondary)',
              borderColor: lang === t.id ? 'var(--ink)' : 'var(--border-strong)',
            }}
          >
            <span>{t.label}</span>
            <span className="text-[0.6rem] font-code opacity-75 whitespace-nowrap">
              {t.runMode === 'browser' ? '● LIVE' : '○ GUIDE'}
            </span>
          </button>
        ))}
      </div>

      {/* Info strip */}
      <div className="pp-card px-4 py-3 text-xs sm:text-sm flex flex-wrap items-center justify-between gap-3" style={{ color: 'var(--ink-secondary)' }}>
        <span>{tpl.hint.replace(/\*\*/g, '').replace(/`/g, '')}</span>
        {tpl.sandboxUrl && (
          <a href={tpl.sandboxUrl} target="_blank" rel="noopener noreferrer" className="pp-pill-ghost !py-1.5 !px-3 !text-xs shrink-0">
            Open Free Online Compiler <ExternalLink size={12} />
          </a>
        )}
      </div>

      {/* Editor + Output split */}
      <div className="grid lg:grid-cols-12 gap-4 items-stretch min-w-0">
        <div className="lg:col-span-7 pp-surface-dark !rounded-2xl overflow-hidden flex flex-col min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-white/10">
            <div className="flex items-center gap-2 text-xs font-code text-slate-300">
              <Terminal size={13} className="text-teal-300" />
              <span>{tpl.filename}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(code);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1200);
                }}
                className="text-[0.7rem] font-code px-2.5 py-1 rounded-full bg-white/10 text-slate-100 hover:bg-white/20 cursor-pointer inline-flex items-center gap-1 whitespace-nowrap shrink-0"
              >
                {copied ? <><Check size={11} /> Copied</> : <><Copy size={11} /> Copy</>}
              </button>
              <button
                type="button"
                onClick={() => setBuffers((b) => ({ ...b, [lang]: tpl.starter }))}
                className="text-[0.7rem] font-code px-2.5 py-1 rounded-full bg-white/10 text-slate-100 hover:bg-white/20 cursor-pointer inline-flex items-center gap-1 whitespace-nowrap shrink-0"
              >
                <RotateCcw size={11} /> Reset
              </button>
              <button
                type="button"
                onClick={runCode}
                disabled={loading}
                className="pp-pill-light !py-1.5 !px-4 !text-xs disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                {loading ? <><Loader2 size={13} className="animate-spin" /> Loading...</> : <><Play size={13} /> Run Code</>}
              </button>
            </div>
          </div>

          <textarea
            value={code}
            onChange={(e) => setBuffers((b) => ({ ...b, [lang]: e.target.value }))}
            spellCheck={false}
            rows={13}
            className="w-full flex-1 bg-transparent p-4 font-code text-xs sm:text-[0.84rem] text-slate-100 outline-none leading-relaxed resize-y"
          />
        </div>

        <div className="lg:col-span-5 rounded-2xl border overflow-hidden flex flex-col min-w-0" style={{ background: '#0F172A', borderColor: 'rgba(255,255,255,0.12)' }}>
          <div className="px-4 py-3 border-b border-white/10 text-xs font-code text-teal-300 flex items-center justify-between">
            <span>Output Screen</span>
            {tpl.compileCmd && <span className="text-slate-400 text-[0.65rem] truncate ml-2">{tpl.compileCmd}</span>}
          </div>
          {lang === 'html' && htmlPreview ? (
            <iframe
              title="HTML preview"
              sandbox="allow-scripts"
              srcDoc={htmlPreview}
              className="w-full flex-1 min-h-[260px] bg-white"
            />
          ) : (
            <pre className="p-4 font-code text-xs sm:text-[0.82rem] text-emerald-300 whitespace-pre-wrap leading-relaxed overflow-auto flex-1 min-h-[260px]">
              {output}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
