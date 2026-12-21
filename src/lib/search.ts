import MiniSearch from 'minisearch';
import { TRACKS, LESSONS } from '../data/curriculum';
import { PYTHON_LESSONS } from '../data/python-course';
import { SQL_LESSONS } from '../data/sql-course';
import { JS_COURSE } from '../data/js-course';
import { AI_COURSE } from '../data/ai-course';
import { PROMPT_COURSE } from '../data/prompt-course';
import { FREE_VIDEO_COURSE } from '../data/free-video-course';
import { CURATED_REPOS } from '../data/repos';
import { FREE_LIBRARY } from '../data/library';
import { SEMINAL_PAPERS } from '../data/research-papers';
import { CYBER_COURSE } from '../data/cyber-course';
import { FOUNDATIONS_COURSE } from '../data/foundations-course';
import { MATH_COURSE } from '../data/math-course';
import { FULLSTACK_COURSE } from '../data/fullstack-course';
import { ML_COURSE } from '../data/ml-course';
import { FDE_COURSE } from '../data/fde-course';
import { GLOSSARY } from '../data/glossary';
import { TERMINAL_COMMANDS } from '../data/terminal-commands';
import { LANGUAGES } from '../data/languages';
import { LOCAL_RUNTIMES, MODEL_FAMILIES } from '../data/local-ai';
import { PROJECTS } from '../data/projects';
import { CERTIFICATIONS } from '../data/certifications';
import { CAREER_ROLES } from '../data/careers';

export interface SearchDoc {
  id: string;
  title: string;
  category:
    | 'Python Course'
    | 'SQL Course'
    | 'Lesson'
    | 'Track'
    | 'Term'
    | 'Terminal'
    | 'Language'
    | 'Local AI'
    | 'Repo'
    | 'Book'
    | 'Research'
    | 'Project'
    | 'Certification'
    | 'Career'
    | 'Bug Fix';
  summary: string;
  keywords: string;
  href: string;
  badge: string;
  termId?: string;
}

export function buildSearchDocs(): SearchDoc[] {
  const docs: SearchDoc[] = [];

  for (const t of TRACKS) {
    docs.push({
      id: `track-${t.id}`,
      title: `Track ${t.number}: ${t.title}`,
      category: 'Track',
      summary: t.subtitle,
      keywords: `${t.badge} ${t.certTags.join(' ')} ${t.lenses.join(' ')}`,
      href: `/tracks#${t.id}`,
      badge: t.badge,
    });
  }

  for (const py of PYTHON_LESSONS) {
    docs.push({
      id: `py-${py.slug}`,
      title: `Python ${py.lessonNum}. ${py.title}`,
      category: 'Python Course',
      summary: py.summary,
      keywords: `python course mastery ${py.module} ${py.cs50pTag} ${py.glossaryIds.join(' ')}`,
      href: `/courses/python-mastery#${py.slug}`,
      badge: `Lesson ${py.lessonNum}`,
    });
  }

  for (const sq of SQL_LESSONS) {
    docs.push({
      id: `sql-${sq.slug}`,
      title: `SQL ${sq.lessonNum}. ${sq.title}`,
      category: 'SQL Course',
      summary: sq.summary,
      keywords: `sql database postgres sqlite join cte window ${sq.module} ${sq.cs50sqlTag} ${sq.glossaryIds.join(' ')}`,
      href: `/courses/sql-mastery#${sq.slug}`,
      badge: `Lesson ${sq.lessonNum}`,
    });
  }

  for (const cfg of [FOUNDATIONS_COURSE, JS_COURSE, MATH_COURSE, FULLSTACK_COURSE, PROMPT_COURSE, AI_COURSE, ML_COURSE, CYBER_COURSE, FDE_COURSE, FREE_VIDEO_COURSE]) {
    for (const ln of cfg.lessons) {
      docs.push({
        id: `${cfg.prefix}${ln.slug}`,
        title: `${cfg.title.split(' ')[0]} ${ln.lessonNum}. ${ln.title}`,
        category: 'Lesson',
        summary: ln.summary,
        keywords: `${cfg.title} ${ln.module} ${ln.certTag} ${ln.glossaryIds.join(' ')}`,
        href: `${cfg.routePath}#${ln.slug}`,
        badge: `Lesson ${ln.lessonNum}`,
      });
    }
  }

  for (const l of LESSONS) {
    docs.push({
      id: `lesson-${l.slug}`,
      title: l.title,
      category: 'Lesson',
      summary: l.summary,
      keywords: `${l.module} ${l.certTag} ${l.level} ${l.visualizer} ${l.lenses.join(' ')} fda fde`,
      href: `/tracks/${l.slug}`,
      badge: l.certTag,
    });

    for (const b of l.bugs) {
      docs.push({
        id: `bug-${l.slug}-${b.error.slice(0, 18)}`,
        title: b.error,
        category: 'Bug Fix',
        summary: `${b.cause} Fix: ${b.fix}`,
        keywords: `bug error fix troubleshoot doctor ${l.title}`,
        href: `/tracks/${l.slug}#bugs`,
        badge: 'Bug Fix',
      });
    }
  }

  for (const g of GLOSSARY) {
    docs.push({
      id: `term-${g.id}`,
      title: g.term,
      category: 'Term',
      summary: g.short,
      keywords: `${(g.aliases || []).join(' ')} ${g.category} definition meaning background explain`,
      href: g.learnMoreHref || `/tracks`,
      badge: g.category,
      termId: g.id,
    });
  }

  docs.push({
    id: 'tool-code-studio',
    title: 'Prompt Panda Code Studio (Built-In Browser IDE)',
    category: 'Terminal',
    summary: 'Run real Python 3 (Pyodide), JavaScript, HTML/CSS live preview, and SQLite SQL directly in your browser — plus Java, C, C++, Go, and Rust starters.',
    keywords: 'ide playground editor run python javascript html css sql java cpp c go rust compiler sandbox',
    href: '/playground',
    badge: 'Browser IDE',
  });
  docs.push({
    id: 'course-systems-languages',
    title: 'C, C++, Java, C#, Go & Rust Foundations Hub',
    category: 'Language',
    summary: 'Side-by-side starter lessons teaching C, C++, Java, C#, Go, and Rust with Code X-Ray, compile commands, bugs & free courses.',
    keywords: 'c c++ cpp java c# csharp dotnet go golang rust compiled systems language course',
    href: '/courses/systems-languages',
    badge: '6 Languages',
  });
  docs.push({
    id: 'tool-output-decoder',
    title: 'Terminal Output & Error Decoder',
    category: 'Terminal',
    summary: 'Paste any output or error from PowerShell (Major/Minor/Build/Revision), Bash, Python, Java, C++, Git, SQL, or CUDA for instant plain-English decoding.',
    keywords: 'decode output major minor build revision error traceback java cpp python powershell version explain paste',
    href: '/output-decoder',
    badge: 'Live Tool',
  });

  for (const cmd of TERMINAL_COMMANDS) {
    docs.push({
      id: `cmd-${cmd.id}`,
      title: cmd.name,
      category: 'Terminal',
      summary: cmd.meaning,
      keywords: `terminal shell bash zsh powershell command ${cmd.group} ${cmd.windows} ${cmd.unix}`,
      href: `/terminal-reference#${cmd.id}`,
      badge: 'Command',
    });
  }

  for (const lang of LANGUAGES) {
    docs.push({
      id: `lang-${lang.id}`,
      title: lang.name,
      category: 'Language',
      summary: lang.whyLearn,
      keywords: `${lang.tier} ${lang.bestFor.join(' ')} ${lang.certAlignment}`,
      href: `/languages#${lang.id}`,
      badge: lang.tier,
    });
  }

  for (const rt of LOCAL_RUNTIMES) {
    docs.push({
      id: `rt-${rt.id}`,
      title: rt.name,
      category: 'Local AI',
      summary: rt.summary,
      keywords: `offline local runtime ${rt.category} ${rt.bestFor} ${rt.port}`,
      href: `/local-ai-lab#rt-${rt.id}`,
      badge: rt.category,
    });
  }

  for (const m of MODEL_FAMILIES) {
    docs.push({
      id: `model-${m.id}`,
      title: m.name,
      category: 'Local AI',
      summary: m.summary,
      keywords: `model open weight ${m.creator} ${m.strengths} ${m.ollamaTag} offline`,
      href: `/local-ai-lab#model-${m.id}`,
      badge: m.typicalSizes.split('·')[0].trim(),
    });
  }

  docs.push({
    id: 'tool-best-repos',
    title: 'Best Open-Source Repos Directory',
    category: 'Repo',
    summary: 'Curated trending 2026 & all-time GitHub repositories with OS install guides and copyable AI agent prompts (ECC, Graphify, REA, FFmpeg, Remotion, ComfyUI, Whisper, Ollama & more).',
    keywords: 'github trending best repos open source ecc graphify rea ffmpeg remotion comfyui whisper obs openshorts free video',
    href: '/repos',
    badge: `${CURATED_REPOS.length} Repos`,
  });

  for (const r of CURATED_REPOS) {
    docs.push({
      id: `repo-${r.id}`,
      title: `${r.name} (${r.fullName})`,
      category: 'Repo',
      summary: r.tagline,
      keywords: `github repo open source ${r.category} ${r.timeframe} ${r.bestFor.join(' ')} ${r.fullName}`,
      href: `/repos#${r.id}`,
      badge: r.timeframe,
    });
  }

  docs.push({
    id: 'tool-free-library',
    title: 'Free Legal Books & To-Read Library',
    category: 'Book',
    summary: '32 verified, 100% legal, free and open-source books & official references mapped to every Prompt Panda course.',
    keywords: 'books library read verify free open source pdf textbook think python eloquent js ostep pro git islp owasp',
    href: '/library',
    badge: `${FREE_LIBRARY.length} Books`,
  });

  for (const b of FREE_LIBRARY) {
    docs.push({
      id: `book-${b.id}`,
      title: b.title,
      category: 'Book',
      summary: `${b.author} — ${b.whyRead}`,
      keywords: `book read pdf textbook free legal ${b.author} ${b.category} ${b.license} ${b.verifies}`,
      href: `/library#${b.id}`,
      badge: 'Free Book',
    });
  }

  docs.push({
    id: 'tool-research-wing',
    title: 'Post-Grad & PhD Seminal Research Papers',
    category: 'Research',
    summary: '12 foundational papers (Transformer, RAG, LoRA, QLoRA, DPO, FlashAttention, ResNet, AlphaFold 2, MapReduce, Raft) explained in plain English.',
    keywords: 'phd postgrad research papers arxiv attention transformer rag lora qlora dpo flashattention resnet alphafold mapreduce raft',
    href: '/research',
    badge: `${SEMINAL_PAPERS.length} Papers`,
  });

  for (const rp of SEMINAL_PAPERS) {
    docs.push({
      id: `paper-${rp.id}`,
      title: rp.title,
      category: 'Research',
      summary: rp.geniusIdea,
      keywords: `research paper phd mtech ${rp.authors} ${rp.year} ${rp.category} ${rp.problemBefore}`,
      href: `/research#${rp.id}`,
      badge: rp.year,
    });
  }

  for (const p of PROJECTS) {
    docs.push({
      id: `proj-${p.slug}`,
      title: p.title,
      category: 'Project',
      summary: p.summary,
      keywords: `${p.difficulty} ${p.stack.join(' ')} ${p.certTag} capstone`,
      href: `/projects#${p.slug}`,
      badge: p.difficulty,
    });
  }

  for (const c of CERTIFICATIONS) {
    docs.push({
      id: `cert-${c.id}`,
      title: c.name,
      category: 'Certification',
      summary: c.focus,
      keywords: `certificate exam ${c.issuer} ${c.cost} ${c.tracksCovered}`,
      href: `/dashboard#certs`,
      badge: c.issuer,
    });
  }

  for (const r of CAREER_ROLES) {
    docs.push({
      id: `career-${r.id}`,
      title: r.title,
      category: 'Career',
      summary: r.summary,
      keywords: `career job role transition salary ${r.group} ${r.coreSkills.join(' ')} ${r.tags.join(' ')}`,
      href: `/careers#${r.id}`,
      badge: r.group,
    });
  }

  return docs;
}

let cachedIndex: MiniSearch<SearchDoc> | null = null;

export function getSearchIndex(): MiniSearch<SearchDoc> {
  if (cachedIndex) return cachedIndex;
  const docs = buildSearchDocs();
  const ms = new MiniSearch<SearchDoc>({
    fields: ['title', 'summary', 'keywords', 'category'],
    storeFields: ['title', 'category', 'summary', 'href', 'badge', 'termId'],
    searchOptions: {
      boost: { title: 4, category: 1.5, keywords: 2, summary: 1 },
      fuzzy: 0.2,
      prefix: true,
    },
  });
  ms.addAll(docs);
  cachedIndex = ms;
  return ms;
}

export function runInstantSearch(query: string, limit = 12): SearchDoc[] {
  const clean = query.trim().toLowerCase().replace(/\bfda\b/g, 'fde');
  if (!clean) return [];
  const ms = getSearchIndex();
  const results = ms.search(clean);
  return results.slice(0, limit).map((r) => ({
    id: String(r.id),
    title: String(r.title),
    category: r.category as SearchDoc['category'],
    summary: String(r.summary),
    keywords: '',
    href: String(r.href),
    badge: String(r.badge),
    termId: r.termId ? String(r.termId) : undefined,
  }));
}
