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
}

/** Portfolio projects, ordered: featured work first, then archive. */
export const PROJECTS: Project[] = [
  {
    slug: "vouch-ai", title: "vouch.ai: Fraud Investigation Engine", date: "2026 — active", featured: true, status: "active", highlightColor: "purple",
    description: "An evidence-led system for investigating suspicious messages, links, files, and images without presenting uncertain conclusions as fact.",
    highlights: ["Turns forwarded artifacts into one auditable investigation rather than a collection of disconnected checks", "Produces evidence-backed verdicts and explicitly returns inconclusive when the available proof is not enough", "Designed for a fault-tolerant investigation workflow across multiple threat-intelligence sources"],
    tags: ["Python", "LangGraph", "FastAPI", "Redis", "PostgreSQL", "Docker"], github: "https://github.com/Ojas025/vouch.ai",
  },
  {
    slug: "flyt-ops", title: "flyt-ops: Drone Security Analyst", date: "2026", featured: true, status: "active", highlightColor: "green",
    description: "A video-investigation workspace that connects drone footage, telemetry, visual evidence, and analyst questions in one review flow.",
    highlights: ["Combines detection, tracking, visual retrieval, and event-aware analysis to investigate recorded drone missions", "Cuts redundant processing with frame gating: 68.87s wall time versus 122.91s on the measured sample", "Lets analysts investigate footage through scoped evidence questions, alerts, and timeline summaries"],
    tags: ["Python", "PyTorch", "OpenCV", "FastAPI", "Qdrant", "Docker"], github: "https://github.com/Ojas025/flyt-ops",
  },
  {
    slug: "luna-iris", title: "LUNA-IRIS: Lunar Image Registration", date: "2026", featured: true, status: "live", highlightColor: "blue",
    description: "A team project for registering lunar imagery under severe illumination shifts, built to make difficult surface matching measurable and usable.",
    highlights: ["Reduced mean rotation error from 6.45° to 0.17° and increased 1° success from 58% to 100% on StereoLunar", "Reached 40.6% severe-pair recall under 64–90° incidence, outperforming the compared individual matchers", "Shipped as an offline, CPU-capable browser workflow with a five-matcher benchmark"],
    tags: ["Python", "PyTorch", "OpenCV", "FastAPI", "Docker", "Computer Vision"], github: "https://github.com/harshaleemalu03/LUNA-IRIS", demo: "https://luna-iris.vercel.app/",
  },
  {
    slug: "sovereign", title: "Sovereign: Local AI Workbench", date: "2026", featured: true, status: "active", highlightColor: "orange",
    description: "An offline-first AI workbench for private coding and knowledge workflows where local control is a requirement, not a preference.",
    highlights: ["Keeps models, prompts, files, and knowledge search on local hardware", "Makes agent work inspectable through plans, guarded tool use, human review, and runtime status", "Pairs local model routing with built-in observability for understanding system behavior"],
    tags: ["Python", "llama.cpp", "Docker", "Prometheus", "Grafana", "CLI"], github: "https://github.com/Ojas025/Sovereign",
  },
  {
    slug: "almostgpt", title: "almostGPT: LLM Architecture Lab", date: "2026", featured: false, status: "research", highlightColor: "yellow",
    description: "A from-scratch GPT-style language-model lab built to make architecture, training stability, and controlled experiments understandable.",
    highlights: ["Explores modern transformer choices through explicit, modular training experiments", "Centers reproducibility and numerical stability instead of hiding the learning process behind framework abstractions"],
    tags: ["Python", "PyTorch", "CUDA", "Transformers", "LLM"], github: "https://github.com/Ojas025/almostGPT",
  },
  {
    slug: "neural-style-transfer", title: "Neural Style Transfer: Real-Time Stylization", date: "2026", featured: false, status: "repository", highlightColor: "blue",
    description: "A PyTorch implementation of feed-forward neural style transfer, turning a costly per-image process into fast visual stylization.",
    highlights: ["Implements perceptual-loss training to preserve content while transferring style", "Presents the model as a clean, reproducible learning project with real-time inference intent"],
    tags: ["Python", "PyTorch", "OpenCV", "Streamlit", "Computer Vision"], github: "https://github.com/Ojas025/Neural-Style-Transfer-Johnson",
  },
  {
    slug: "qwen25-coder", title: "Qwen2.5-Coder-7B Experimentations", date: "2026", featured: false, status: "research", highlightColor: "purple",
    description: "A constrained-hardware study of what finetuning changes for a local coding model, compared against a reproducible baseline.",
    highlights: ["Evaluates instruction following, tool use, and regression behavior instead of relying on anecdotal model impressions", "Anchors experiments to a documented local hardware budget and repeatable benchmark suite"],
    tags: ["Python", "llama.cpp", "LLM", "Benchmarking", "Finetuning", "LiveBench"], github: "https://github.com/Ojas025/Qwen2.5-Coder-7B-Local",
  },
  {
    slug: "auto-annotator", title: "Auto Annotator: Local Video Dataset Tool", date: "2026", featured: false, status: "active", highlightColor: "green",
    description: "A local-first video annotation workspace for turning reviewed detection and segmentation work into training-ready datasets.",
    highlights: ["Brings detector prelabels, segmentation-assisted review, tracking, and export into one human-in-the-loop workflow", "Keeps video data and model assets under local control while supporting CVAT-style dataset exports"],
    tags: ["Python", "TypeScript", "OpenCV", "Playwright", "Computer Vision"], github: "https://github.com/Ojas025/auto-annotator",
  },
  {
    slug: "listenwithme", title: "listenwithme: Peer Audio Streaming", date: "2026", featured: false, status: "repository", highlightColor: "orange",
    description: "A small Go CLI for discovering Tailscale peers and sharing audio directly between connected devices.",
    highlights: ["Uses the existing tailnet instead of introducing a separate audio relay service", "Focuses on a simple command-line workflow for direct, private peer-to-peer listening"],
    tags: ["Go", "Tailscale", "WireGuard", "CLI"], github: "https://github.com/Ojas025/listenwithme",
  },
  {
    slug: "alumni-portal", title: "Alumni Portal: Mentorship Network", date: "2025", featured: false, status: "repository", highlightColor: "yellow",
    description: "A full-stack platform for connecting students and alumni through mentorship, opportunities, direct communication, and shared knowledge.",
    highlights: ["Matches students with relevant alumni using profile and skills similarity", "Combines messaging, articles, job posts, and feedback into one institution-focused community product"],
    tags: ["React", "TypeScript", "Node.js", "FastAPI", "MongoDB", "AI"], github: "https://github.com/Ojas025/Alumni-Portal",
  },
];
