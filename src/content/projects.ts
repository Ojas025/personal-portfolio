import type { AccentColor } from "@/components/design/Highlight";

export type ProjectStatus = "live" | "active" | "research" | "repository";

export interface Project {
  slug: string;
  title: string;
  date: string;
  featured: boolean;
  status: ProjectStatus;
  highlightColor: AccentColor;
  description: string;
  highlights: string[];
  tags: string[];
  github: string;
  demo?: string;
  architecture?: string;
}

/** Portfolio projects, ordered: featured work first, then archive. */
export const PROJECTS: Project[] = [
  {
    slug: "vouch-ai", title: "vouch.ai: Fraud Investigation Engine", date: "2026 — active", featured: true, status: "active", highlightColor: "purple",
    description: "A multimodal threat-investigation runtime for suspicious messages, links, files, and screenshots. It coordinates evidence and model work without losing context or recoverability.",
    highlights: ["LangGraph delegates focused work across web research, artifact analysis, hypothesis generation, verification, and synthesis using typed claims and evidence references.", "PostgreSQL stores submissions and checkpoints; a transactional outbox commits queue events with them, then a relay publishes work to Redis Streams.", "Distributed leases and fencing tokens make recovery safe, while a policy gateway controls tool permissions, budgets, rate limits, audits, and traces across the Dockerized stack."],
    tags: ["Python", "LangGraph", "FastAPI", "Redis", "PostgreSQL", "Docker"], github: "https://github.com/Ojas025/vouch.ai", demo: "https://vouch-ai.pages.dev/", architecture: "/projects/vouch-ai-architecture.png",
  },
  {
    slug: "flyt-ops", title: "flyt-ops: Drone Security Analyst", date: "2026", featured: true, status: "active", highlightColor: "green",
    description: "A cascaded video-intelligence pipeline that turns drone footage and telemetry into a searchable investigation record, without treating every frame as equally valuable.",
    highlights: ["A visual gate filters frames using image change, waypoint transitions, track activity, and coverage intervals before detection, tracking, association, and SigLIP embedding.", "A bounded VLM scheduler analyzes event-triggered and periodic windows selected from track changes, motion, novelty, waypoints, and entity collisions.", "SQLite stores evidence and alerts, Qdrant stores visual vectors, and a mission-scoped analyst combines retrieval, rules, SSE progress, and on-demand VLM review."],
    tags: ["Python", "PyTorch", "OpenCV", "FastAPI", "Qdrant", "Docker"], github: "https://github.com/Ojas025/flyt-ops", architecture: "/projects/flyt-ops/architecture.png",
  },
  {
    slug: "luna-iris", title: "LUNA-IRIS: Lunar Image Registration", date: "2026", featured: true, status: "live", highlightColor: "blue",
    description: "A sensor-aware lunar image registration pipeline for aligning multi-mission imagery across scale, terrain relief, and extreme illumination changes.",
    highlights: ["Sensor metadata controls preprocessing, scale search, and photometric normalization instead of forcing every image pair through one parameter set.", "Structural phase matching handles changing shadows while neural correspondence improves coverage; quality gates check spatial distribution, inliers, and geometric error before fusion.", "Global or local geometric models handle terrain relief, then verified matches receive sub-pixel refinement and produce visual overlays with RMSE and inlier metrics."],
    tags: ["Python", "PyTorch", "OpenCV", "FastAPI", "Docker", "Computer Vision"], github: "https://github.com/harshaleemalu03/LUNA-IRIS", demo: "https://luna-iris.vercel.app/", architecture: "/projects/luna-iris/architecture.png",
  },
  {
    slug: "sovereign", title: "Sovereign: Local AI Workbench", date: "2026", featured: false, status: "active", highlightColor: "orange",
    description: "An offline-first AI workbench for private coding and knowledge workflows, built around local model execution and inspectable agent actions.",
    highlights: ["Keeps models, prompts, files, and knowledge search on local hardware", "Uses plans, guarded tools, human review, and runtime status to make agent work inspectable", "Combines local model routing with Prometheus and Grafana observability"],
    tags: ["Python", "llama.cpp", "Docker", "Prometheus", "Grafana", "CLI"], github: "https://github.com/Ojas025/Sovereign",
  },
  {
    slug: "almostgpt", title: "almostGPT: LLM Architecture Lab", date: "2026", featured: false, status: "research", highlightColor: "yellow",
    description: "A from-scratch GPT-style language-model lab for experimenting with transformer architecture, training stability, and generation.",
    highlights: ["Implements configurable attention, dense or MoE feed-forward blocks, KV-cached generation, and sampling", "Uses typed configuration, smoke profiles, mixed precision, gradient accumulation, and reproducible training controls"],
    tags: ["Python", "PyTorch", "CUDA", "Transformers", "LLM"], github: "https://github.com/Ojas025/almostGPT",
  },
  {
    slug: "neural-style-transfer", title: "Neural Style Transfer: Real-Time Stylization", date: "2026", featured: true, status: "repository", highlightColor: "blue",
    description: "A feed-forward style-transfer pipeline spanning perceptual-loss training, ONNX export, numerical validation, and private browser inference.",
    highlights: ["Dedicated style networks learn content, Gram-matrix style, and smoothness objectives against a frozen VGG perceptual network.", "PyTorch checkpoints become portable single-file ONNX models with dynamic spatial axes and verified output parity.", "ONNX Runtime Web executes locally through WebAssembly with lazy loading, session caching, cross-origin threading, and no image backend."],
    tags: ["Python", "PyTorch", "OpenCV", "Streamlit", "Computer Vision"], github: "https://github.com/Ojas025/Neural-Style-Transfer-Johnson", demo: "https://fast-neural-style-transfer.streamlit.app/?embed=true",
  },
  {
    slug: "qwen25-coder", title: "Qwen2.5-Coder-7B Experimentations", date: "2026", featured: false, status: "research", highlightColor: "purple",
    description: "A constrained-hardware evaluation harness for serving and benchmarking Qwen2.5-Coder-7B locally before finetuning.",
    highlights: ["Runs a quantized GGUF model through llama.cpp with GPU offload, custom chat templates, and controlled context settings", "Measures throughput, coding, tool use, and instruction-following regressions across repeatable benchmark suites"],
    tags: ["Python", "llama.cpp", "LLM", "Benchmarking", "Finetuning", "LiveBench"], github: "https://github.com/Ojas025/Qwen2.5-Coder-7B-Local",
  },
  {
    slug: "auto-annotator", title: "Auto Annotator: Local Video Dataset Tool", date: "2026", featured: false, status: "active", highlightColor: "green",
    description: "A local-first video annotation workspace for converting detection and segmentation review into training-ready datasets.",
    highlights: ["Combines YOLO or RF-DETR prelabels, ByteTrack propagation, SAM2-assisted masks, and browser-based correction", "Persists review sessions locally and exports CVAT annotations or deterministic train/validation YOLO datasets"],
    tags: ["Python", "TypeScript", "OpenCV", "Playwright", "Computer Vision"], github: "https://github.com/Ojas025/auto-annotator",
  },
  {
    slug: "listenwithme", title: "listenwithme: Peer Audio Streaming", date: "2026", featured: false, status: "repository", highlightColor: "orange",
    description: "A Go CLI for streaming live system audio between Tailscale-connected peers without a separate relay service.",
    highlights: ["Discovers peers through the Tailscale CLI, captures PulseAudio output through FFmpeg, and streams PCM over WebSockets", "Uses bounded buffering and drop-on-backpressure to prioritize low-latency playback over unbounded audio lag"],
    tags: ["Go", "Tailscale", "WireGuard", "CLI"], github: "https://github.com/Ojas025/listenwithme",
  },
  {
    slug: "alumni-portal", title: "Alumni Portal: Mentorship Network", date: "2025", featured: false, status: "repository", highlightColor: "yellow",
    description: "A full-stack alumni network combining mentorship matching, profiles, opportunities, articles, and real-time communication.",
    highlights: ["Uses a React and Node.js application with MongoDB, JWT authentication, Socket.IO chat, and Cloudinary media storage", "Separates mentor matching into a FastAPI service using sentence embeddings, FAISS, skill graphs, fuzzy matching, and similarity scoring"],
    tags: ["React", "TypeScript", "Node.js", "FastAPI", "MongoDB", "AI"], github: "https://github.com/Ojas025/Alumni-Portal",
  },
];
