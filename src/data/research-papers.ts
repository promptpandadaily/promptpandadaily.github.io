export type ResearchCategory = 'LLMs & Transformers' | 'Agents, RAG & Reasoning' | 'Efficiency & Post-Training' | 'Vision & Science AI' | 'Distributed Systems';

export interface SeminalPaper {
  id: string;
  title: string;
  year: string;
  authors: string;
  category: ResearchCategory;
  problemBefore: string;
  geniusIdea: string;
  takeaways: string[];
  verifyUrl: string;
  sourceLabel: string;
}

export const RESEARCH_CATEGORIES = [
  'All',
  'LLMs & Transformers',
  'Agents, RAG & Reasoning',
  'Efficiency & Post-Training',
  'Vision & Science AI',
  'Distributed Systems',
] as const;

export const SEMINAL_PAPERS: SeminalPaper[] = [
  {
    id: 'attention',
    title: 'Attention Is All You Need (Transformer)',
    year: '2017',
    authors: 'Vaswani et al. (Google)',
    category: 'LLMs & Transformers',
    problemBefore: 'Older RNNs/LSTMs read sentences word-by-word in slow sequence and forgot early context inside long paragraphs.',
    geniusIdea: 'Read every word at the SAME time in parallel and let each word spotlight ("attend to") whichever other words matter most — like highlighting every clue on a page simultaneously.',
    takeaways: [
      'Enables massive parallel GPU training — the direct engine behind ChatGPT, Claude, Gemini, Qwen & Llama.',
      'Self-attention links distant words (`"bank"` ↔ `"river"` vs `"money"`) effortlessly.',
      'Quadratic attention cost explains why long context windows chew up KV-cache VRAM!',
    ],
    verifyUrl: 'https://arxiv.org/abs/1706.03762',
    sourceLabel: 'arXiv:1706.03762',
  },
  {
    id: 'rag',
    title: 'Retrieval-Augmented Generation (RAG)',
    year: '2020',
    authors: 'Lewis et al. (Meta AI)',
    category: 'Agents, RAG & Reasoning',
    problemBefore: 'LLMs froze knowledge at training time and hallucinated facts when asked about private company PDFs or recent changes.',
    geniusIdea: 'Give the AI an open-book exam! Search trusted documents first, paste only the relevant pages into the prompt, and force citations.',
    takeaways: [
      'Update facts instantly by editing documents — zero expensive retraining.',
      'Dramatically slashes hallucinations and lets FDEs audit exact source pages.',
      'Remember: bad chunking or poor search retrieval ruins the answer before the LLM even starts.',
    ],
    verifyUrl: 'https://arxiv.org/abs/2005.11401',
    sourceLabel: 'arXiv:2005.11401',
  },
  {
    id: 'cot',
    title: 'Chain-of-Thought Prompting',
    year: '2022',
    authors: 'Wei et al. (Google)',
    category: 'Agents, RAG & Reasoning',
    problemBefore: 'Asking an LLM for a final math/logic answer in 1 shot forced it to guess before working out intermediate steps.',
    geniusIdea: 'Show 2–3 worked examples writing out intermediate reasoning steps — just like a teacher awarding marks for showing your working!',
    takeaways: [
      'Unlocks huge leaps on multi-step math, debugging, and planning tasks.',
      'Directly inspired modern "reasoning models" (DeepSeek-R1, o-series, thinking modes).',
      'Skip verbose CoT on simple formatting/extraction tasks to save latency & tokens.',
    ],
    verifyUrl: 'https://arxiv.org/abs/2201.11903',
    sourceLabel: 'arXiv:2201.11903',
  },
  {
    id: 'react',
    title: 'ReAct: Synergizing Reasoning and Acting',
    year: '2022',
    authors: 'Yao et al. (Princeton / Google)',
    category: 'Agents, RAG & Reasoning',
    problemBefore: 'Pure thinking models hallucinated facts; pure tool-calling scripts blindly looped without adapting to errors.',
    geniusIdea: 'Alternate a tiny loop: **Thought → Action (call tool) → Observation (read result) → Repeat** until solved!',
    takeaways: [
      'The core blueprint behind nearly every AI coding agent (Claude Code, Cursor, MCP tool loops).',
      'Always add a strict max-step limit and human approval gate so agents can’t spiral!',
    ],
    verifyUrl: 'https://arxiv.org/abs/2210.03629',
    sourceLabel: 'arXiv:2210.03629',
  },
  {
    id: 'lora',
    title: 'LoRA: Low-Rank Adaptation',
    year: '2021',
    authors: 'Hu et al. (Microsoft)',
    category: 'Efficiency & Post-Training',
    problemBefore: 'Fine-tuning a 70B parameter model required updating ALL 70 billion weights — costing huge GPU clusters per customer.',
    geniusIdea: 'Freeze the giant original brain and attach two tiny trainable sticky-note matrices (`A × B`) beside each layer!',
    takeaways: [
      'Cuts trainable parameters by 1,000×–10,000× with virtually zero quality loss.',
      'One base model can serve 50 tiny customer adapter files cheaply on disk.',
    ],
    verifyUrl: 'https://arxiv.org/abs/2106.09685',
    sourceLabel: 'arXiv:2106.09685',
  },
  {
    id: 'qlora',
    title: 'QLoRA: Fine-Tuning Quantized LLMs',
    year: '2023',
    authors: 'Dettmers et al. (UW)',
    category: 'Efficiency & Post-Training',
    problemBefore: 'Even LoRA needed giant VRAM just to hold the frozen 16-bit base model weights.',
    geniusIdea: 'Compress the frozen base weights down to 4-bit (`NF4`) and train only the tiny LoRA adapters on top.',
    takeaways: [
      'Lets students fine-tune real 7B–14B open models on a FREE Kaggle T4 GPU or a single consumer GPU!',
      'Democratized custom domain AI (botany, law, support, local languages) for solo builders.',
    ],
    verifyUrl: 'https://arxiv.org/abs/2305.14314',
    sourceLabel: 'arXiv:2305.14314',
  },
  {
    id: 'dpo',
    title: 'Direct Preference Optimization (DPO)',
    year: '2023',
    authors: 'Rafailov et al. (Stanford)',
    category: 'Efficiency & Post-Training',
    problemBefore: 'Aligning models with human taste (RLHF / PPO) required 4 separate models simultaneously and was notoriously unstable.',
    geniusIdea: 'Skip the complex reward model — directly train the LLM on pairs of *(Good Preferred Answer, Bad Rejected Answer)* with simple math!',
    takeaways: [
      'Massively simpler and more stable than classic RLHF for teaching tone, safety & format.',
      'Shows why collecting honest thumbs-up / thumbs-down preference pairs in production is gold.',
    ],
    verifyUrl: 'https://arxiv.org/abs/2305.18290',
    sourceLabel: 'arXiv:2305.18290',
  },
  {
    id: 'flash-attention',
    title: 'FlashAttention',
    year: '2022',
    authors: 'Dao et al. (Stanford)',
    category: 'Efficiency & Post-Training',
    problemBefore: 'Standard attention kept dumping huge matrices back and forth to slow GPU memory — starving fast compute cores.',
    geniusIdea: 'Slice attention into tiny tiles that fit inside lightning-fast on-chip GPU SRAM, like chopping veggies right on the cutting board instead of walking to the fridge per slice!',
    takeaways: [
      'Exact same mathematical result — 2×–4× faster and dramatically lower memory!',
      'A masterclass proving systems engineering (memory bandwidth!) matters as much as ML math.',
    ],
    verifyUrl: 'https://arxiv.org/abs/2205.14135',
    sourceLabel: 'arXiv:2205.14135',
  },
  {
    id: 'resnet',
    title: 'Deep Residual Learning (ResNet)',
    year: '2015',
    authors: 'He et al. (Microsoft Research)',
    category: 'Vision & Science AI',
    problemBefore: 'Stacking neural network layers deeper suddenly made accuracy *worse* because training gradients vanished.',
    geniusIdea: 'Add simple "skip-connection highways" (`output = F(x) + x`) letting signals bypass layers cleanly without fading.',
    takeaways: [
      'Made 100+ layer vision networks & plant/leaf disease classifiers reliable and easy to train.',
      'Skip connections are still inside every modern Transformer block today!',
    ],
    verifyUrl: 'https://arxiv.org/abs/1512.03385',
    sourceLabel: 'arXiv:1512.03385',
  },
  {
    id: 'alphafold',
    title: 'AlphaFold 2 (Protein Structure Prediction)',
    year: '2021',
    authors: 'Jumper et al. (DeepMind)',
    category: 'Vision & Science AI',
    problemBefore: 'Predicting a protein’s 3D shape from amino-acid letters took months or years of lab work and defeated biology for 50 years.',
    geniusIdea: 'Combine evolutionary sequence alignment with geometry-aware Transformer attention to predict atomic-level 3D structures in minutes!',
    takeaways: [
      'Proof that **Biology/Botany domain knowledge + AI engineering** creates world-changing breakthroughs.',
      'Honest scientific rigor: predicts a per-atom confidence score (`pLDDT`) so researchers know what NOT to trust blindly.',
    ],
    verifyUrl: 'https://www.nature.com/articles/s41586-021-03819-2',
    sourceLabel: 'Nature (Open Access)',
  },
  {
    id: 'mapreduce',
    title: 'MapReduce (Large-Scale Data Processing)',
    year: '2004',
    authors: 'Dean & Ghemawat (Google)',
    category: 'Distributed Systems',
    problemBefore: 'Processing petabytes of web data on one computer was impossible, and coordinating 1,000 fragile servers by hand was chaos.',
    geniusIdea: 'Split huge work into two simple functions: **Map** (count pieces on each laptop) and **Reduce** (combine the mini-answers together) — automatically retrying failed machines!',
    takeaways: [
      'The mental ancestor of Apache Spark, BigQuery, Snowflake, and modern batch AI pipelines.',
      'Teaches the golden distributed-systems lesson: assume hardware WILL fail mid-job.',
    ],
    verifyUrl: 'https://research.google/pubs/mapreduce-simplified-data-processing-on-large-clusters/',
    sourceLabel: 'Google Research PDF',
  },
  {
    id: 'raft',
    title: 'Raft: Understandable Consensus',
    year: '2014',
    authors: 'Ongaro & Ousterhout (Stanford)',
    category: 'Distributed Systems',
    problemBefore: 'Classic Paxos distributed consensus kept databases consistent across server crashes, but was famously cryptic to learn and implement.',
    geniusIdea: 'Decompose agreement cleanly into 3 human-readable pieces: **Leader Election → Log Replication → Safety**.',
    takeaways: [
      'Powers Kubernetes (`etcd`), CockroachDB, TiKV, and modern replicated databases.',
      'Proof that **clarity of explanation** IS an engineering superpower!',
    ],
    verifyUrl: 'https://raft.github.io/raft.pdf',
    sourceLabel: 'Official Raft PDF',
  },
];

export const SPECIALIZATION_STAGES = [
  {
    stage: 'Stage 1 · Practitioner & FDE (Goal for Career Switch)',
    focus: 'Ship reliable, evaluated, secure apps with real dirty data.',
    whatToMaster: 'Python, SQL JOINs/CTEs, REST APIs, Git, RAG, MCP, OWASP LLM Top 10, 6 portfolio projects.',
    skipForNow: 'Do NOT wait to master calculus proofs or distributed consensus before applying for jobs!',
  },
  {
    stage: 'Stage 2 · MTech / MS / Deep Systems Engineer',
    focus: 'Understand *why* tools fail under scale, memory limits & math assumptions.',
    whatToMaster: 'MML (linear algebra/gradients), OpenIntro Stats, OSTEP (OS), System Design Primer, d2l.ai / ISLP, CUDA/memory bandwidth.',
    skipForNow: 'Skip random hype newsletters — stick to 1 textbook + 1 reproduced lab at a time.',
  },
  {
    stage: 'Stage 3 · PhD & Frontier Research',
    focus: 'Invent & rigorously prove new methods with reproducible ablations.',
    whatToMaster: 'Read the 12 seminal papers above → reproduce 1 baseline cleanly → run controlled ablations (seeds, error analysis) → pick a narrow frontier problem.',
    skipForNow: 'Never trust a single benchmark number without checking data leakage and baseline fairness.',
  },
];
