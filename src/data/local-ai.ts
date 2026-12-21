export interface LocalRuntime {
  id: string;
  name: string;
  category: 'GUI App' | 'CLI / API' | 'Engine' | 'Workspace / RAG' | 'Production';
  port: string;
  license: string;
  bestFor: string;
  summary: string;
  installCmd: Record<'windows' | 'macos' | 'linux', string>;
  highlights: string[];
  officialUrl: string;
}

export interface ModelFamily {
  id: string;
  name: string;
  creator: string;
  strengths: string;
  typicalSizes: string;
  minRam: string;
  bestUse: string;
  ollamaTag: string;
  license: string;
  summary: string;
}

export const LOCAL_RUNTIMES: LocalRuntime[] = [
  {
    id: 'lm-studio',
    name: 'LM Studio',
    category: 'GUI App',
    port: 'localhost:1234',
    license: 'Free (closed source)',
    bestFor: 'Visual beginners, easy model downloads, OpenAI-compatible local API',
    summary: 'Best first desktop app if you want to click, download a model, chat offline, and switch context sizes visually with instant VRAM feedback.',
    installCmd: {
      windows: 'winget install ElementLabs.LMStudio',
      macos: 'brew install --cask lm-studio',
      linux: 'Download AppImage from lmstudio.ai/download',
    },
    highlights: ['Visual GPU layer slider', 'Built-in OpenAI-compatible server', 'Supports GGUF & Apple MLX'],
    officialUrl: 'https://lmstudio.ai/',
  },
  {
    id: 'ollama',
    name: 'Ollama',
    category: 'CLI / API',
    port: 'localhost:11434',
    license: 'MIT Open Source',
    bestFor: 'Developers, VS Code coding assistants, scripts, fast CLI workflows',
    summary: 'One-command local model runner with clean REST APIs — ideal for integrating local LLMs into Python, FastAPI, Continue, or Cline.',
    installCmd: {
      windows: 'winget install Ollama.Ollama',
      macos: 'brew install ollama',
      linux: 'curl -fsSL https://ollama.com/install.sh | sh',
    },
    highlights: ['One command: ollama run qwen3:8b', 'Clean local REST endpoint', 'Works seamlessly with coding tools'],
    officialUrl: 'https://ollama.com/',
  },
  {
    id: 'llama-cpp',
    name: 'llama.cpp',
    category: 'Engine',
    port: 'localhost:8080',
    license: 'MIT Open Source',
    bestFor: 'Systems learners, custom CPU/GPU offload tuning, maximum speed',
    summary: 'The ultra-fast C/C++ inference engine powering Ollama and LM Studio under the hood. Learn quantization, KV-cache flags, and `-ngl` offloading directly.',
    installCmd: {
      windows: 'winget install ggml.llamacpp',
      macos: 'brew install llama.cpp',
      linux: 'git clone https://github.com/ggml-org/llama.cpp && cmake -B build && cmake --build build -j',
    },
    highlights: ['Tiny binary, zero Python bloat', 'Fine-grained GPU/CPU layer control', 'Built-in llama-server web UI'],
    officialUrl: 'https://github.com/ggml-org/llama.cpp',
  },
  {
    id: 'jan',
    name: 'Jan',
    category: 'GUI App',
    port: 'localhost:1337',
    license: 'Apache 2.0',
    bestFor: 'Privacy-first open-source desktop chat',
    summary: 'A clean, 100% open-source ChatGPT-style desktop alternative that stores your threads locally on disk.',
    installCmd: {
      windows: 'winget install Jan.Jan',
      macos: 'brew install --cask jan',
      linux: 'Download AppImage / .deb from jan.ai',
    },
    highlights: ['Apache 2.0 fully open source', 'Local folder storage', 'Local API server included'],
    officialUrl: 'https://jan.ai/',
  },
  {
    id: 'gpt4all',
    name: 'GPT4All',
    category: 'Workspace / RAG',
    port: 'localhost:4891',
    license: 'MIT Open Source',
    bestFor: 'Zero-setup offline PDF & folder Q&A on regular laptops',
    summary: 'Point LocalDocs at a folder of PDFs or notes and ask private questions completely offline — great for students and researchers.',
    installCmd: {
      windows: 'Download installer from nomic.ai/gpt4all',
      macos: 'Download .dmg from nomic.ai/gpt4all',
      linux: 'Download installer from nomic.ai/gpt4all',
    },
    highlights: ['Built-in LocalDocs PDF RAG', 'CPU-friendly defaults', 'Simple non-technical UX'],
    officialUrl: 'https://www.nomic.ai/gpt4all',
  },
  {
    id: 'open-webui',
    name: 'Open WebUI',
    category: 'Workspace / RAG',
    port: 'localhost:3000',
    license: 'Open WebUI License',
    bestFor: 'Team self-hosted ChatGPT interface connected to Ollama',
    summary: 'Run a sleek, feature-rich browser UI with accounts, RAG documents, prompt templates, and model comparison over Docker.',
    installCmd: {
      windows: 'docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui ghcr.io/open-webui/open-webui:main',
      macos: 'docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui ghcr.io/open-webui/open-webui:main',
      linux: 'docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui ghcr.io/open-webui/open-webui:main',
    },
    highlights: ['Self-hosted multi-user auth', 'Compare two models side-by-side', 'Built-in document uploads'],
    officialUrl: 'https://github.com/open-webui/open-webui',
  },
  {
    id: 'anythingllm',
    name: 'AnythingLLM',
    category: 'Workspace / RAG',
    port: 'localhost:3001',
    license: 'MIT Open Source',
    bestFor: 'All-in-one offline RAG workspaces & simple agents',
    summary: 'Turn PDFs, DOCX, CSVs, and websites into organized private workspaces with built-in embeddings, vector storage, and citations.',
    installCmd: {
      windows: 'Download desktop installer from anythingllm.com',
      macos: 'Download desktop .dmg from anythingllm.com',
      linux: 'curl -fsSL https://cdn.anythingllm.com/latest/installer.sh | sh',
    },
    highlights: ['Workspace-level citations', 'Connects to Ollama & LM Studio', 'Built-in LanceDB vector store'],
    officialUrl: 'https://anythingllm.com/',
  },
  {
    id: 'vllm',
    name: 'vLLM',
    category: 'Production',
    port: 'localhost:8000',
    license: 'Apache 2.0',
    bestFor: 'High-throughput multi-user enterprise GPU serving (FDE)',
    summary: 'Production serving standard using PagedAttention and continuous batching — what FDEs deploy when dozens or thousands of users hit one GPU.',
    installCmd: {
      windows: 'Run inside WSL2 Ubuntu: pip install vllm',
      macos: 'Best on Linux NVIDIA GPUs; use MLX on Mac',
      linux: 'pip install vllm && vllm serve Qwen/Qwen3-8B',
    },
    highlights: ['PagedAttention KV-cache efficiency', 'High concurrent throughput', 'OpenAI-compatible API server'],
    officialUrl: 'https://docs.vllm.ai/',
  },
  {
    id: 'mlx-llamafile',
    name: 'Apple MLX / llamafile',
    category: 'Engine',
    port: 'localhost:8080',
    license: 'MIT / Apache 2.0',
    bestFor: 'Apple Silicon Macs (MLX) & portable single-file demos (llamafile)',
    summary: 'MLX unlocks unified memory directly on M-series Macs, while llamafile packs a model + server into one portable executable file.',
    installCmd: {
      windows: 'Download a .llamafile binary and rename to .exe',
      macos: 'pip install mlx-lm',
      linux: 'chmod +x model.llamafile && ./model.llamafile',
    },
    highlights: ['Zero-dependency single file', 'Native Apple Silicon speed', 'Great for USB air-gapped demos'],
    officialUrl: 'https://github.com/ml-explore/mlx-lm',
  },
];

export const MODEL_FAMILIES: ModelFamily[] = [
  {
    id: 'qwen3',
    name: 'Qwen3',
    creator: 'Alibaba Qwen',
    strengths: 'Coding, multilingual fluency, strong tool calling, wide size range',
    typicalSizes: '0.6B · 4B · 8B · 14B · 32B',
    minRam: '8 GB RAM / 6+ GB VRAM',
    bestUse: 'All-round default for learning, coding & RAG',
    ollamaTag: 'qwen3:8b',
    license: 'Apache 2.0',
    summary: 'Arguably the best balanced open-weight family for learners and FDE prototypes — great coding accuracy and structured JSON output even at 8B.',
  },
  {
    id: 'llama-3',
    name: 'Llama 3.1 / 3.3',
    creator: 'Meta',
    strengths: 'Ecosystem maturity, instruction following, long context',
    typicalSizes: '1B · 3B · 8B · 70B',
    minRam: '8 GB RAM / 8+ GB VRAM',
    bestUse: 'General chat, fine-tuning tutorials & RAG apps',
    ollamaTag: 'llama3.1:8b',
    license: 'Llama Community',
    summary: 'Backed by the largest open ecosystem of tutorials, LoRA adapters, and fine-tuning recipes.',
  },
  {
    id: 'deepseek-r1',
    name: 'DeepSeek-R1 Distill',
    creator: 'DeepSeek',
    strengths: 'Step-by-step math, logic, algorithms, debugging chains',
    typicalSizes: '1.5B · 7B · 8B · 14B · 32B',
    minRam: '8 GB RAM / 8+ GB VRAM',
    bestUse: 'Math intuition, DSA proofs & hard bug tracing',
    ollamaTag: 'deepseek-r1:8b',
    license: 'MIT Open Source',
    summary: 'Shows explicit reasoning traces before answering — awesome for studying how complex bugs and math problems break down.',
  },
  {
    id: 'gemma-3',
    name: 'Gemma 3',
    creator: 'Google',
    strengths: 'Lightweight laptop efficiency, multimodal vision options',
    typicalSizes: '1B · 4B · 12B · 27B',
    minRam: '8 GB RAM / 4–12 GB VRAM',
    bestUse: 'Compact multimodal apps & laptop demos',
    ollamaTag: 'gemma3:4b',
    license: 'Gemma Terms',
    summary: 'Built to shine on consumer hardware, with clean 4B/12B footprints and optional image understanding.',
  },
  {
    id: 'mistral-devstral',
    name: 'Mistral / Devstral',
    creator: 'Mistral AI',
    strengths: 'Codebase editing, agentic loops, crisp concise writing',
    typicalSizes: '7B · 12B · 24B',
    minRam: '16 GB RAM / 12–24 GB VRAM',
    bestUse: 'Local coding agents & diff-based refactors',
    ollamaTag: 'devstral:24b',
    license: 'Apache 2.0',
    summary: 'Tuned specifically for exploring multi-file repositories and proposing real engineering patches offline.',
  },
  {
    id: 'phi-4-mini',
    name: 'Phi-4-mini',
    creator: 'Microsoft',
    strengths: 'Tiny footprint, CPU-only friendliness, crisp logic',
    typicalSizes: '3.8B',
    minRam: '8 GB RAM (CPU-only OK)',
    bestUse: 'Older laptops, kids/student PCs, edge devices',
    ollamaTag: 'phi4-mini',
    license: 'MIT Open Source',
    summary: 'Proves small models can still be genuinely helpful when your machine has zero dedicated GPU.',
  },
];

export const FLIGHT_CHECKLIST = [
  'Install LM Studio or Ollama + verify offline launch once before leaving Wi-Fi.',
  'Pull 1 fast coding model (e.g. Qwen3 8B Q4_K_M) and 1 tiny fallback (Phi-4-mini 3.8B).',
  'Verify your safe context window (4K–8K on 8 GB VRAM) so you never hit OOM mid-flight.',
  'Install VS Code + Continue / Cline pointed at localhost:11434 or localhost:1234.',
  'Cache Python packages (uv pip wheel / venv) or npm packages while still online.',
  'Save MDN / Python / SQL offline docs (DevDocs.io offline toggle) in your browser.',
  'Test Airplane Mode ON for 5 minutes: run code, query your local model, commit to Git.',
];
