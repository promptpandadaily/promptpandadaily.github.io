export interface RuntimeTroubleshoot {
  problem: string;
  fix: string;
}

export interface LocalRuntime {
  id: string;
  name: string;
  category: 'GUI App' | 'CLI / API' | 'Engine' | 'Workspace / RAG' | 'Production';
  port: string;
  license: string;
  bestFor: string;
  summary: string;
  installCmd: Record<'windows' | 'macos' | 'linux', string>;
  steps: string[];
  verifyCmd: string;
  troubleshooting: RuntimeTroubleshoot[];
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
  pickTip: string;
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
      linux: 'Download AppImage from https://lmstudio.ai/download\nchmod +x LM-Studio*.AppImage && ./LM-Studio*.AppImage',
    },
    steps: [
      'Open LM Studio and switch to the Search (magnifying glass) tab.',
      'Search `Qwen3 8B Q4_K_M` (look for the green "Full GPU offload possible" badge).',
      'Click Download, then open the Chat tab and load the model into memory.',
      'Optional for coding tools: open the Developer tab → toggle "Start Server" (`localhost:1234`).',
    ],
    verifyCmd: 'curl http://localhost:1234/v1/models',
    troubleshooting: [
      { problem: 'Download stuck or fails halfway', fix: 'Check free SSD space (models are 3–20 GB each), pause/resume, or switch Wi-Fi.' },
      { problem: 'Replies crawl at 1 token/second', fix: 'Open Model Load Settings → raise GPU Offload Layers, or pick a smaller Q4_K_M model that fits 100% inside VRAM.' },
      { problem: 'Linux AppImage fails to start', fix: 'Install `libfuse2` (`sudo apt install libfuse2`) or run with `--appimage-extract-and-run`.' },
    ],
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
    steps: [
      'Install Ollama using the command above, then **restart your terminal** so `PATH` reloads.',
      'Run `ollama pull qwen3:8b` once while online to download the model weights.',
      'Run `ollama run qwen3:8b` to chat offline straight inside your terminal.',
      'Check GPU usage anytime in another terminal tab with `ollama ps`.',
    ],
    verifyCmd: 'ollama ps\n# or browser: http://localhost:11434',
    troubleshooting: [
      { problem: "'ollama' is not recognized / command not found", fix: 'Close & reopen your terminal completely after install. On Windows verify `%LOCALAPPDATA%\\Programs\\Ollama` is in PATH.' },
      { problem: '`ollama ps` shows 40% CPU / 60% GPU and feels sluggish', fix: 'Model + KV cache spilled out of VRAM. Lower context or pick a smaller tag (`qwen3:4b` or `phi4-mini`).' },
      { problem: 'Connection refused on port 11434', fix: 'Launch the Ollama app / run `ollama serve` in a separate terminal tab.' },
    ],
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
    steps: [
      'Install `llama.cpp` (adds `llama-cli` and `llama-server`).',
      'Download any `.gguf` quantized file (e.g. `Q4_K_M`) from Hugging Face.',
      'Start the built-in web UI: `llama-server -m model.gguf -c 8192 -ngl 99 --port 8080`.',
      'Open `http://localhost:8080` in your browser!',
    ],
    verifyCmd: 'llama-cli --version',
    troubleshooting: [
      { problem: 'CUDA / GPU not used (0% GPU)', fix: 'Pass `-ngl 99` to offload layers AND ensure you installed a CUDA/Vulkan/Metal build rather than CPU-only.' },
      { problem: 'Out of memory loading context', fix: 'Lower `-c` context size (e.g. `-c 4096`) or add quantized KV cache flags (`-ctk q8_0`).' },
      { problem: 'cmake build fails on Linux', fix: 'Install compiler tools first: `sudo apt install build-essential cmake`.' },
    ],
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
      linux: 'Download AppImage or .deb from https://jan.ai',
    },
    steps: [
      'Install and launch Jan.',
      'Open the Hub tab → download a recommended model sized for your RAM/VRAM.',
      'Switch to Threads and start chatting privately with zero account signup.',
      'Optional: toggle Local API Server inside Settings (`localhost:1337`).',
    ],
    verifyCmd: 'curl http://localhost:1337/v1/models',
    troubleshooting: [
      { problem: 'Model download button greyed out or slow', fix: 'Check internet & free disk space; restart Jan after updating to the latest release.' },
      { problem: 'GPU acceleration disabled on Windows', fix: 'Update NVIDIA/AMD drivers, then enable GPU acceleration in Jan Settings → Hardware.' },
    ],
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
      windows: 'Download installer from https://www.nomic.ai/gpt4all',
      macos: 'Download .dmg from https://www.nomic.ai/gpt4all',
      linux: 'Download .run installer from https://www.nomic.ai/gpt4all',
    },
    steps: [
      'Install GPT4All and open Models → download a compact 3B–8B model.',
      'Click LocalDocs → "+ Add Collection" and choose a folder of PDFs/TXTs.',
      'Wait for indexing to finish (runs locally on CPU/GPU).',
      'Open Chat, toggle your LocalDocs collection ON, and ask cited questions offline!',
    ],
    verifyCmd: 'Toggle LocalDocs ON and verify source file citations appear under answers.',
    troubleshooting: [
      { problem: 'Scanned PDF returns empty answers', fix: 'Image-only scanned PDFs contain zero selectable text — run OCR first before adding to LocalDocs.' },
      { problem: 'Slow initial folder indexing', fix: 'Start with a small 5–10 PDF folder first instead of pointing at your entire Documents drive.' },
    ],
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
    steps: [
      'Ensure Docker Desktop (or Docker Engine) AND Ollama are both running.',
      'Run the single `docker run` command above.',
      'Wait ~20 seconds, then visit `http://localhost:3000`.',
      'Create your local admin login (stored inside the Docker volume) and select an Ollama model!',
    ],
    verifyCmd: 'docker ps | grep open-webui\n# Open http://localhost:3000',
    troubleshooting: [
      { problem: 'Open WebUI says "No models found" / cannot reach Ollama', fix: 'Verify `--add-host=host.docker.internal:host-gateway` is present AND Ollama listens on `0.0.0.0` (on Linux set `OLLAMA_HOST=0.0.0.0`).' },
      { problem: 'Port 3000 already in use (`EADDRINUSE`)', fix: 'Change `-p 3000:8080` to `-p 3005:8080` and visit `http://localhost:3005`.' },
      { problem: 'Docker command not found', fix: 'Install Docker Desktop and wait until its status indicator turns green before running.' },
    ],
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
      windows: 'Download desktop installer from https://anythingllm.com',
      macos: 'Download desktop .dmg from https://anythingllm.com',
      linux: 'curl -fsSL https://cdn.anythingllm.com/latest/installer.sh | sh',
    },
    steps: [
      'Install AnythingLLM Desktop (zero Docker needed!).',
      'In LLM Preference, pick Built-in, Ollama (`localhost:11434`), or LM Studio (`localhost:1234`).',
      'Create a Workspace, upload 1–2 PDFs, click "Move to Workspace" → "Save and Embed".',
      'Ask a specific question and inspect the inline document citations!',
    ],
    verifyCmd: 'Upload a short note PDF and ask for one exact number inside it.',
    troubleshooting: [
      { problem: 'Uploaded PDF is ignored in chat', fix: 'Make sure you clicked **"Save and Embed"** to move the file from uploaded staging into the active workspace!' },
      { problem: 'Connection error to Ollama', fix: 'Confirm Ollama is running locally and check Base URL matches `http://127.0.0.1:11434`.' },
    ],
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
      windows: 'Use WSL2 Ubuntu (NVIDIA GPU required):\npip install vllm',
      macos: 'vLLM targets Linux NVIDIA GPUs; use Apple MLX on M-series Macs.',
      linux: 'pip install vllm\nvllm serve Qwen/Qwen3-8B --max-model-len 8192',
    },
    steps: [
      'Confirm NVIDIA GPU + CUDA driver work (`nvidia-smi`).',
      'Install inside a clean Python `.venv`: `pip install vllm`.',
      'Launch server: `vllm serve Qwen/Qwen3-8B --max-model-len 8192`.',
      'Query its OpenAI-compatible API at `http://localhost:8000/v1/chat/completions`.',
    ],
    verifyCmd: 'nvidia-smi\ncurl http://localhost:8000/v1/models',
    troubleshooting: [
      { problem: 'CUDA out of memory on startup', fix: 'Lower `--max-model-len 4096` or `--gpu-memory-utilization 0.85`, or pick an AWQ/FP8 quantized checkpoint.' },
      { problem: 'Install fails directly on Windows CMD/PowerShell', fix: 'vLLM officially targets Linux — run it inside **WSL2 Ubuntu** or Docker.' },
    ],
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
      windows: 'Download a .llamafile binary from Hugging Face & rename to .llamafile.exe',
      macos: 'pip install mlx-lm\nmlx_lm.generate --model mlx-community/Qwen3-8B-4bit --prompt "Hi!"',
      linux: 'chmod +x model.llamafile && ./model.llamafile',
    },
    steps: [
      'On M-series Mac: install `mlx-lm` in a venv and run any `mlx-community/*-4bit` model.',
      'For USB/air-gapped demos on any OS: grab one `.llamafile` binary, mark executable (or add `.exe` on Windows), and double-click!',
      'Browser opens automatically to `http://127.0.0.1:8080`.',
    ],
    verifyCmd: 'python -m mlx_lm --help   # Mac\n./model.llamafile --help  # Linux',
    troubleshooting: [
      { problem: 'macOS blocks llamafile ("unverified developer")', fix: 'Right-click → Open, or clear quarantine attribute only for trusted official downloads.' },
      { problem: 'Windows SmartScreen warning on .exe', fix: 'Verify SHA-256 hash matches the official Mozilla/Hugging Face release page before running.' },
    ],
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
    pickTip: 'Start with `qwen3:8b` on 8 GB VRAM, `qwen3:14b` on 12–16 GB VRAM, or `qwen3:4b` on tight laptops.',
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
    pickTip: 'Great when following older LoRA/fine-tuning guides built around the Llama tokenizer.',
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
    pickTip: 'Expect slightly longer wait times while it thinks step-by-step before printing the final answer.',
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
    pickTip: 'Top pick if you have 4–6 GB VRAM or want to test reading screenshots/images offline.',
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
    pickTip: 'Needs 16+ GB VRAM (or Apple Silicon 24–32 GB unified memory) to fly comfortably.',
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
    pickTip: 'Best fallback model to keep pre-downloaded before traveling with an everyday laptop.',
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
