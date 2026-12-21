export interface RepoEntry {
  id: string;
  fullName: string;
  name: string;
  category: 'Hot AI Agents' | 'Free Video & Media' | 'Local AI' | 'All-Time Legends';
  timeframe: 'Trending 2026' | 'All-Time';
  license: string;
  tagline: string;
  summary: string;
  bestFor: string[];
  installCmd: { windows: string; unix: string };
  agentPrompt: string;
  tips: string[];
  url: string;
  safetyNote?: string;
}

export const REPO_CATEGORIES = ['All', 'Hot AI Agents', 'Free Video & Media', 'Local AI', 'All-Time Legends'] as const;

export const CURATED_REPOS: RepoEntry[] = [
  // HOT AI & CODING AGENTS
  {
    id: 'ecc',
    fullName: 'affaan-m/ECC',
    name: 'ECC (Everything Claude Code)',
    category: 'Hot AI Agents',
    timeframe: 'Trending 2026',
    license: 'MIT',
    tagline: 'Agent harness operating system: specialized agents, hundreds of skills, rules, hooks & security scanning.',
    summary: 'Transforms bare AI coding assistants (Claude Code, Codex, Cursor, OpenCode, Antigravity) into disciplined engineering teams with structured plan → test → implement → review → verify loops and built-in AgentShield scanning.',
    bestFor: ['Claude Code', 'Codex', 'Cursor', 'Antigravity'],
    installCmd: {
      windows: 'git clone https://github.com/affaan-m/ECC.git\ncd ECC\n# Inspect install.ps1 first, then run only what you need!',
      unix: 'git clone https://github.com/affaan-m/ECC.git\ncd ECC\n# Read README.md and install only targeted skills/rules',
    },
    agentPrompt: 'Read ECC’s README.md and list the 5 smallest skills/rules that fit my Python + SQL project. Do NOT enable everything at once — recommend a clean minimal setup first.',
    tips: [
      'Start with 3–5 skills instead of dumping 200+ rules into your context window (keeps agents sharp & cheap!).',
      'Always pair ECC workflows with real `npm run build` / `pytest` gates.',
    ],
    url: 'https://github.com/affaan-m/ECC',
  },
  {
    id: 'graphify',
    fullName: 'Graphify-Labs/graphify',
    name: 'Graphify',
    category: 'Hot AI Agents',
    timeframe: 'Trending 2026',
    license: 'Open Source',
    tagline: 'Turns codebases, SQL schemas, configs & PDFs into a local queryable knowledge graph via AST parsing.',
    summary: 'Instead of stuffing giant files into every AI prompt or maintaining a heavy vector DB, Graphify maps exact dependencies deterministically so AI coding agents trace impact across repos with far fewer tokens.',
    bestFor: ['Claude Code', 'Cursor', 'MCP Servers', 'Large Repos'],
    installCmd: {
      windows: 'git clone https://github.com/Graphify-Labs/graphify.git\ncd graphify\n# Follow README install steps for CLI / MCP integration',
      unix: 'git clone https://github.com/Graphify-Labs/graphify.git\ncd graphify\n# Follow README install steps for CLI / MCP integration',
    },
    agentPrompt: 'Using Graphify on this repository, trace which files and SQL tables are affected if I rename the `course_id` field. Show a short impact list before editing.',
    tips: [
      'Ideal when refactoring a big existing codebase where simple text grep misses indirect imports.',
      'Re-index cleanly after big folder reorganizations.',
    ],
    url: 'https://github.com/Graphify-Labs/graphify',
  },
  {
    id: 'rea',
    fullName: 'morluto/rea',
    name: 'REA (Reverse Engineer Anything)',
    category: 'Hot AI Agents',
    timeframe: 'Trending 2026',
    license: 'Open Source',
    tagline: 'Bridges AI coding agents with binary analysis tools (Ghidra, IDA, PE/ELF/APK/firmware) via MCP.',
    summary: 'Lets security researchers and curious learners ask an AI agent to inspect compiled desktop apps, Android APKs, ELF/PE binaries, or firmware legally for security audits, debugging, and clean-room documentation.',
    bestFor: ['Cybersecurity', 'MCP Tools', 'Claude Code', 'Codex'],
    installCmd: {
      windows: 'git clone https://github.com/morluto/rea.git\ncd rea\n# Follow README setup for MCP + local analysis tools',
      unix: 'git clone https://github.com/morluto/rea.git\ncd rea\n# Follow README setup for MCP + local analysis tools',
    },
    agentPrompt: 'Inspect this binary I own legally: list exported functions, imports, and security hardening flags (ASLR/DEP/signing). Separate observed facts from guesses.',
    tips: [
      'Always separate observed binary evidence from inference when reading reports.',
      'Powerful companion for learning Track 7 Cybersecurity & Computer Doctor diagnostics.',
    ],
    safetyNote: 'Legal/ethical rule: analyze ONLY software you own, open-source binaries, or explicitly authorized targets.',
    url: 'https://github.com/morluto/rea',
  },

  // FREE OPEN-SOURCE VIDEO & MEDIA
  {
    id: 'ffmpeg',
    fullName: 'FFmpeg/FFmpeg',
    name: 'FFmpeg',
    category: 'Free Video & Media',
    timeframe: 'All-Time',
    license: 'LGPL / GPL',
    tagline: 'The undisputed free command-line engine behind almost every video editor, converter & AI pipeline on Earth.',
    summary: 'Trim, crop 16:9 → 9:16 vertical Shorts, normalize loudness (`-14 LUFS`), burn Whisper subtitles, extract audio, and convert formats in seconds with zero watermarks.',
    bestFor: ['Long YouTube Videos', 'Shorts/Reels', 'Automation'],
    installCmd: {
      windows: 'winget install Gyan.FFmpeg\n# Restart terminal, then verify:\nffmpeg -version',
      unix: 'brew install ffmpeg   # macOS\nsudo apt install -y ffmpeg   # Linux',
    },
    agentPrompt: 'Write one safe FFmpeg command to trim input.mp4 from 00:01:10 to 00:02:05, normalize audio to -14 LUFS, and output H.264 yuv420p MP4 with zero re-encode bugs.',
    tips: [
      'Always test commands on a 5-second copy first before processing a 1-hour recording!',
      'Use `-pix_fmt yuv420p` so every phone & YouTube player decodes smoothly.',
    ],
    url: 'https://github.com/FFmpeg/FFmpeg',
  },
  {
    id: 'remotion',
    fullName: 'remotion-dev/remotion',
    name: 'Remotion',
    category: 'Free Video & Media',
    timeframe: 'Trending 2026',
    license: 'Source-Available (Free for individuals/small teams)',
    tagline: 'Build crisp, animated long videos, captions & motion graphics programmatically with React + TypeScript.',
    summary: 'Turn scripts, JSON data, charts, and voiceovers into repeatable 1080p/4K MP4 videos purely in code — ideal for scaling educational YouTube tutorials and daily Shorts without dragging keyframes manually.',
    bestFor: ['AI Video Pipelines', 'Motion Graphics', 'React Devs'],
    installCmd: {
      windows: 'npx create-video@latest\n# Choose blank template, then run:\nnpm run dev',
      unix: 'npx create-video@latest\nnpm run dev',
    },
    agentPrompt: 'Create a 1920x1080 Remotion scene showing a 3-step animated diagram with smooth spring timing, Prompt Panda cream/navy/violet colors, and readable captions.',
    tips: [
      'Use `interpolate()` + `spring()` keyed off `useCurrentFrame()` (never CSS transitions, which break frame renders!).',
      'Check Remotion’s license terms if growing past a small team/company.',
    ],
    url: 'https://github.com/remotion-dev/remotion',
  },
  {
    id: 'hyperframes',
    fullName: 'heygen-com/hyperframes',
    name: 'HyperFrames',
    category: 'Free Video & Media',
    timeframe: 'Trending 2026',
    license: 'Open Source',
    tagline: 'Agent-friendly HTML/CSS/GSAP video studio letting AI agents design, check frames, and render crisp MP4s.',
    summary: 'Write video compositions using plain web tech (HTML, CSS, SVG, animations), preview frames cleanly, verify layout visually, and render crisp videos ready for YouTube or Instagram.',
    bestFor: ['AI Coding Agents', 'HTML/CSS Creators', 'Explainers'],
    installCmd: {
      windows: 'git clone https://github.com/heygen-com/hyperframes.git\n# Or check docs for CLI install commands',
      unix: 'git clone https://github.com/heygen-com/hyperframes.git\n# Check docs for CLI install commands',
    },
    agentPrompt: 'Scaffold a 60-second vertical 1080x1920 explainer scene, verify no text overlaps at key frames, and preview before final render.',
    tips: [
      'Capture & inspect keyframe PNGs before rendering the full long video — saves huge time!',
    ],
    url: 'https://github.com/heygen-com/hyperframes',
  },
  {
    id: 'comfyui',
    fullName: 'Comfy-Org/ComfyUI',
    name: 'ComfyUI',
    category: 'Free Video & Media',
    timeframe: 'Trending 2026',
    license: 'GPL-3.0',
    tagline: 'The #1 node-based local GUI for free open-weight image & video generation (Wan, LTX, Hunyuan, FLUX).',
    summary: 'Connect visual blocks to generate thumbnails, B-roll, consistent characters, upscales, and animated clips locally on your own GPU with zero monthly subscription fees.',
    bestFor: ['Local GPU', 'Free Thumbnails', 'AI B-Roll'],
    installCmd: {
      windows: 'git clone https://github.com/Comfy-Org/ComfyUI.git\n# Or download the portable Windows release from GitHub Releases',
      unix: 'git clone https://github.com/Comfy-Org/ComfyUI.git\ncd ComfyUI && python3 -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt',
    },
    agentPrompt: 'Explain this ComfyUI workflow JSON node-by-node in plain English and tell me the minimum VRAM needed before I download any weights.',
    tips: [
      'Verify your VRAM first on `/local-ai-lab` before pulling large video diffusion checkpoints.',
    ],
    url: 'https://github.com/Comfy-Org/ComfyUI',
  },
  {
    id: 'whisper',
    fullName: 'openai/whisper',
    name: 'Whisper (Auto-Captions)',
    category: 'Free Video & Media',
    timeframe: 'All-Time',
    license: 'MIT',
    tagline: 'Free offline speech-to-text generating accurate word-timestamped subtitles (.srt/.vtt) in dozens of languages.',
    summary: 'Record once, transcribe offline with zero API bills, burn crisp readable captions into your Shorts/Long YouTube videos, and generate searchable show notes!',
    bestFor: ['Free Subtitles', 'Podcasts', 'Hinglish / English'],
    installCmd: {
      windows: 'pip install -U openai-whisper\nwhisper video.mp4 --model small --output_format srt',
      unix: 'pip install -U openai-whisper\nwhisper video.mp4 --model small --output_format srt',
    },
    agentPrompt: 'Write a clean Python script using Whisper (or faster-whisper) to output clean SRT subtitles plus a chapter timestamp list for YouTube description.',
    tips: [
      'Use `faster-whisper` for 4× faster transcription on laptops!',
    ],
    url: 'https://github.com/openai/whisper',
  },
  {
    id: 'obs',
    fullName: 'obsproject/obs-studio',
    name: 'OBS Studio',
    category: 'Free Video & Media',
    timeframe: 'All-Time',
    license: 'GPL-2.0',
    tagline: 'Free gold-standard screen recorder & live studio — record crisp 1080p/4K coding tutorials with zero watermark.',
    summary: 'Layer your code editor, terminal, webcam, mic noise suppression, and scene shortcuts cleanly for both long YouTube tutorials and live streams.',
    bestFor: ['Screen Recording', 'Coding Tutorials', 'Free Forever'],
    installCmd: {
      windows: 'winget install OBSProject.OBSStudio',
      unix: 'brew install --cask obs   # macOS\nsudo apt install -y obs-studio   # Linux',
    },
    agentPrompt: 'Recommend crisp 1080p 30fps OBS recording settings (MKV format, NVENC/x264, -14 LUFS mic filter chain) for a beginner recording coding tutorials.',
    tips: [
      'Record as **MKV** (survives power cuts/crashes!) then auto-remux to MP4 inside OBS settings.',
    ],
    url: 'https://github.com/obsproject/obs-studio',
  },
  {
    id: 'openshorts',
    fullName: 'mutonby/openshorts',
    name: 'OpenShorts',
    category: 'Free Video & Media',
    timeframe: 'Trending 2026',
    license: 'Open Source',
    tagline: 'Self-hosted open-source AI video clipper turning long YouTube videos into 9:16 vertical Shorts with captions.',
    summary: 'Uses moment detection, auto-reframing, and Whisper subtitles — plus MCP support so AI agents can orchestrate clip creation directly.',
    bestFor: ['Long → Shorts Repurposing', 'Docker', 'Creators'],
    installCmd: {
      windows: 'git clone https://github.com/mutonby/openshorts.git\n# Check README for Docker Compose setup',
      unix: 'git clone https://github.com/mutonby/openshorts.git\n# Check README for Docker Compose setup',
    },
    agentPrompt: 'Review OpenShorts’ docker-compose.yml and list what ports, env vars, and local storage volumes it creates before I launch it.',
    tips: [
      'Review every auto-picked clip manually for clean hook pacing before publishing.',
    ],
    url: 'https://github.com/mutonby/openshorts',
  },

  // LOCAL AI
  {
    id: 'ollama-repo',
    fullName: 'ollama/ollama',
    name: 'Ollama',
    category: 'Local AI',
    timeframe: 'All-Time',
    license: 'MIT',
    tagline: 'Easiest CLI & local REST API for running open-weight LLMs (Qwen3, Llama, DeepSeek-R1, Gemma 3) offline.',
    summary: 'Pull and serve quantized models in one command on Windows, macOS, and Linux — connects directly to coding assistants, Python scripts, and RAG apps.',
    bestFor: ['Offline AI', 'Coding Agents', 'Local API'],
    installCmd: {
      windows: 'winget install Ollama.Ollama\nollama run qwen3:8b',
      unix: 'curl -fsSL https://ollama.com/install.sh | sh\nollama run qwen3:8b',
    },
    agentPrompt: 'Write a clean FastAPI endpoint calling local Ollama at http://127.0.0.1:11434/api/chat with explicit timeout and graceful offline error handling.',
    tips: [
      'Run `ollama ps` anytime to verify 100% GPU residency.',
    ],
    url: 'https://github.com/ollama/ollama',
  },
  {
    id: 'llama-cpp-repo',
    fullName: 'ggml-org/llama.cpp',
    name: 'llama.cpp',
    category: 'Local AI',
    timeframe: 'All-Time',
    license: 'MIT',
    tagline: 'The C/C++ inference engine powering almost the entire local LLM world with zero bloat.',
    summary: 'Gives systems engineers exact control over quantization (`Q4_K_M`, `Q8_0`), KV-cache precision, CPU/GPU layer split, and a built-in web server.',
    bestFor: ['C++ Systems', 'VRAM Tuning', 'Performance'],
    installCmd: {
      windows: 'winget install ggml.llamacpp',
      unix: 'brew install llama.cpp',
    },
    agentPrompt: 'Explain `-c`, `-ngl`, and `-ctk q8_0` flags in llama-server for an 8 GB VRAM laptop running Qwen3 8B Q4_K_M.',
    tips: [
      'Visit `/local-ai-lab` to check safe context sizes before tuning flags.',
    ],
    url: 'https://github.com/ggml-org/llama.cpp',
  },

  // ALL-TIME LEGENDS
  {
    id: 'build-your-own-x',
    fullName: 'codecrafters-io/build-your-own-x',
    name: 'Build Your Own X',
    category: 'All-Time Legends',
    timeframe: 'All-Time',
    license: 'CC0',
    tagline: 'Learn deeply by rebuilding Git, SQL databases, browsers, shells, Docker & neural nets from scratch.',
    summary: 'One of the most-starred repos in GitHub history — the ultimate antidote to shallow tutorial watching.',
    bestFor: ['Deep CS Mastery', 'Portfolio Projects'],
    installCmd: {
      windows: '# Reading / tutorial index — just open on GitHub or bookmark!',
      unix: '# Reading / tutorial index — just open on GitHub or bookmark!',
    },
    agentPrompt: 'Pick a tiny weekend "build your own Git" or "build your own mini-SQL" project from this repo and break it into 5 bite-sized Python milestones.',
    tips: [
      'Pick ONE tiny project (e.g. HTTP server in 50 lines of Python) rather than trying all 30.',
    ],
    url: 'https://github.com/codecrafters-io/build-your-own-x',
  },
  {
    id: 'public-apis',
    fullName: 'public-apis/public-apis',
    name: 'Public APIs',
    category: 'All-Time Legends',
    timeframe: 'All-Time',
    license: 'MIT',
    tagline: 'Giant community catalog of free REST APIs (weather, science, finance, botany, space, books) for projects.',
    summary: 'Never get stuck inventing fake mock JSON — grab a real live API (no key required!) and build real portfolio apps immediately.',
    bestFor: ['Projects', 'API Practice', 'Prototyping'],
    installCmd: {
      windows: '# Browse categories directly on GitHub or clone for offline search:\ngit clone https://github.com/public-apis/public-apis.git',
      unix: 'git clone https://github.com/public-apis/public-apis.git',
    },
    agentPrompt: 'Find 3 free APIs requiring Auth=No and HTTPS=Yes for a beginner Python/JS portfolio app focused on science or plants.',
    tips: [
      'Filter for `Auth: No` + `HTTPS: Yes` for your very first live app.',
    ],
    url: 'https://github.com/public-apis/public-apis',
  },
  {
    id: 'system-design-primer',
    fullName: 'donnemartin/system-design-primer',
    name: 'System Design Primer',
    category: 'All-Time Legends',
    timeframe: 'All-Time',
    license: 'CC-BY-4.0',
    tagline: 'Classic visual guide to scaling large systems (caches, load balancers, sharding, queues) & interviews.',
    summary: 'Pairs seamlessly with Prompt Panda Track 3 (`How Facebook Scales`) when preparing for backend, platform, and FDE interviews.',
    bestFor: ['Interviews', 'Architecture', 'Backend & FDE'],
    installCmd: {
      windows: 'git clone https://github.com/donnemartin/system-design-primer.git',
      unix: 'git clone https://github.com/donnemartin/system-design-primer.git',
    },
    agentPrompt: 'Quiz me gently on one system design tradeoff (e.g. Cache-Aside vs Write-Through) using a simple real-world example.',
    tips: [
      'Study diagrams first, then sketch them from memory on blank paper.',
    ],
    url: 'https://github.com/donnemartin/system-design-primer',
  },
  {
    id: 'freecodecamp',
    fullName: 'freeCodeCamp/freeCodeCamp',
    name: 'freeCodeCamp',
    category: 'All-Time Legends',
    timeframe: 'All-Time',
    license: 'BSD-3-Clause',
    tagline: 'One of the #1 most-starred repositories on GitHub — free open-source coding platform & verified certs.',
    summary: 'Pairs brilliantly with Prompt Panda’s mental models when you want extra automated browser drills and free verified web/JS certificates.',
    bestFor: ['Free Certificates', 'Extra Drills'],
    installCmd: {
      windows: '# Use free online at https://www.freecodecamp.org/learn/',
      unix: '# Use free online at https://www.freecodecamp.org/learn/',
    },
    agentPrompt: 'Compare my Prompt Panda progress against the freeCodeCamp JS certification projects and suggest which 1 project to build next.',
    tips: [
      'Claim free verified certificates right alongside Harvard CS50P & CS50SQL.',
    ],
    url: 'https://github.com/freeCodeCamp/freeCodeCamp',
  },
  {
    id: 'developer-roadmap',
    fullName: 'kamranahmedse/developer-roadmap',
    name: 'roadmap.sh (Developer Roadmap)',
    category: 'All-Time Legends',
    timeframe: 'All-Time',
    license: 'MIT / Open',
    tagline: 'Interactive visual skill maps for Frontend, Backend, DevOps, AI, Cybersecurity & FDE paths.',
    summary: 'Great visual sanity check to verify you haven’t missed a core foundational concept when targeting a specific job title.',
    bestFor: ['Career Planning', 'Skill Checklists'],
    installCmd: {
      windows: '# Explore interactively at https://roadmap.sh/',
      unix: '# Explore interactively at https://roadmap.sh/',
    },
    agentPrompt: 'Map my current completed lessons against the AI Engineer / FDE roadmap and highlight only the top 2 gaps worth studying next.',
    tips: [
      'Use roadmaps as a compass — NEVER let a giant box chart overwhelm you into freezing!',
    ],
    url: 'https://github.com/kamranahmedse/developer-roadmap',
  },
  {
    id: 'free-programming-books',
    fullName: 'EbookFoundation/free-programming-books',
    name: 'Free Programming Books',
    category: 'All-Time Legends',
    timeframe: 'All-Time',
    license: 'CC-BY-4.0',
    tagline: 'Crowdsourced directory of thousands of 100% legal, free programming textbooks in every language.',
    summary: 'When you want deeper reference reading on C, C++, Java, Go, Rust, Python, SQL, or Math — find legal free PDFs & web books here.',
    bestFor: ['Free Textbooks', 'C / C++ / Java / Rust'],
    installCmd: {
      windows: '# Browse directly at https://ebookfoundation.github.io/free-programming-books/',
      unix: '# Browse directly at https://ebookfoundation.github.io/free-programming-books/',
    },
    agentPrompt: 'Recommend the single best beginner-friendly free book from this list for Python + SQL without overwhelming me with 10 links.',
    tips: [
      'Pick 1 book as a desk reference — not 10 half-read PDFs!',
    ],
    url: 'https://github.com/EbookFoundation/free-programming-books',
  },
];
