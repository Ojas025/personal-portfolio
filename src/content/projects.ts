/**
 * Project author model for academic / engineering paper listings.
 */
export interface ProjectAuthor {
  name: string;
  avatar?: string;
  verified?: boolean;
}

/**
 * Project content model — single source of truth for the PROJECTS.md
 * section. Add/edit projects here; the section renders automatically.
 */
export interface Project {
  slug: string;
  title: string;
  date: string;
  /** Role or affiliation on the project */
  role?: string;
  /** Authors displayed in the meta row with avatars and verified badges */
  authors?: (string | ProjectAuthor)[];
  /** Abstract-style summary — the "what and why", impact first. */
  description: string;
  tags: string[];
  /** Optional headline metric, e.g. "ARC-AGI-3: 30% → 95.5%". */
  metric?: string;
  github?: string;
  demo?: string;
  /** Interactive stats for like count, stars, views */
  stats?: {
    likes?: number;
    githubStars?: number | string;
    views?: number;
    bookmarks?: number;
  };
  /** Paper preview metadata */
  paper?: {
    arxivId?: string;
    pdfUrl?: string;
    views?: number;
  };
}

export const PROJECTS: Project[] = [
  {
    slug: "prime-agent",
    title: "Prime Agent: A Self-Improving RLM Harness",
    date: "24 Aug 2026",
    role: "Lead Author",
    authors: [
      {
        name: "Seth Karten",
        avatar: "/profile.png",
        verified: true,
      },
      {
        name: "Alex L. Zhang",
        avatar: "/profile2.jpg",
        verified: true,
      },
      {
        name: "Kevin Thomas",
        verified: false,
      },
    ],
    description:
      "An open-source, self-improving harness that extends language models' capabilities for complex tasks through persistent execution environments, recursive subagents, and dynamic information management.",
    tags: ["RLM", "Subagents", "ARC-AGI-3", "Opus 5"],
    metric: "ARC-AGI-3: 30% → 95.5%",
    github: "https://github.com/Ojas025",
    demo: "https://github.com/Ojas025",
    stats: {
      likes: 48,
      githubStars: 18399,
      views: 864,
    },
    paper: {
      arxivId: "arXiv:2608.23452v1 [cs.AI] 24 Aug 2026",
      views: 864,
    },
  },
  {
    slug: "portfolio-harness",
    title: "Portfolio Harness: A Queryable Career Interface",
    date: "Aug 2026",
    role: "Solo build",
    authors: [
      {
        name: "Ojas Deshpande",
        avatar: "/profile.png",
        verified: true,
      },
    ],
    description:
      "A snap-paged portfolio where every claim is structured content: a command harness with modes, models, and effort levels; file-explorer navigation; and message cards with hard-shadow design.",
    tags: ["Next.js", "React 19", "Tailwind 4", "TypeScript"],
    metric: "0 backend calls",
    github: "https://github.com/Ojas025/personal-portfolio",
    demo: "https://github.com/Ojas025/personal-portfolio",
    stats: {
      likes: 124,
      githubStars: 342,
      views: 1250,
    },
    paper: {
      arxivId: "arXiv:2608.11024v1 [cs.SE] 18 Aug 2026",
      views: 1250,
    },
  },
  {
    slug: "rag-pipeline",
    title: "RAG Pipeline: Grounded Answers with Citations",
    date: "2026",
    role: "Design + implementation",
    authors: [
      {
        name: "Ojas Deshpande",
        avatar: "/profile.png",
        verified: true,
      },
    ],
    description:
      "A retrieval-augmented generation pipeline that answers questions strictly from sourced documents, attaching a citation to every claim across chunking, embedding, and reranking stages.",
    tags: ["Python", "Embeddings", "Vector DB"],
    metric: "every claim cited",
    github: "https://github.com/Ojas025",
    demo: "https://github.com/Ojas025",
    stats: {
      likes: 89,
      githubStars: 1540,
      views: 920,
    },
    paper: {
      arxivId: "arXiv:2605.09112v2 [cs.IR] 12 May 2026",
      views: 920,
    },
  },
  {
    slug: "agent-evals",
    title: "Agent Evals: Benchmarking Before Shipping",
    date: "2026",
    role: "Design + implementation",
    authors: [
      {
        name: "Ojas Deshpande",
        avatar: "/profile.png",
        verified: true,
      },
    ],
    description:
      "An evaluation harness for LLM agents featuring task suites, scored runs, and regression diffs between model versions so every prompt change ships with a verified before/after score.",
    tags: ["LLMs", "Evals", "Tooling"],
    metric: "regression-proof prompts",
    github: "https://github.com/Ojas025",
    demo: "https://github.com/Ojas025",
    stats: {
      likes: 67,
      githubStars: 2890,
      views: 740,
    },
    paper: {
      arxivId: "arXiv:2603.14890v1 [cs.AI] 30 Mar 2026",
      views: 740,
    },
  },
];
