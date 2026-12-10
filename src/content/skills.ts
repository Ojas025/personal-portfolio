export interface SkillGroup {
  id: string;
  slug: string;
  title: string;
  description: string;
  order: number;
  accent: string;
  visible: boolean;
  layout: { viewBox: { width: number; height: number }; silhouette: string };
}

export interface SkillNode {
  id: string;
  groupId: string;
  slug: string;
  label: string;
  description: string;
  x: number;
  y: number;
  labelPosition?: { dx: number; dy: number; anchor?: "start" | "middle" | "end" };
  icon?: string;
  order: number;
  visible: boolean;
  emphasis?: "bright" | "large";
}

export interface SkillConnection {
  id: string;
  sourceNodeId: string;
  targetNodeId: string;
  label?: string;
  style?: string;
}

export interface SkillEvidence {
  id: string;
  nodeId: string;
  projectSlug?: string;
  projectTitle?: string;
  contribution: string;
  outcome?: string;
  links?: string[];
}

export interface SkillContent {
  carousel: { autoplay: boolean; intervalMs: number; transitionMs: number };
  groups: SkillGroup[];
  nodes: SkillNode[];
  connections: SkillConnection[];
  evidence: SkillEvidence[];
}

export const SKILL_CONSTELLATIONS: SkillContent = {
  carousel: { autoplay: true, intervalMs: 8500, transitionMs: 650 },
  groups: [
    { id: "group-languages", slug: "languages", title: "Languages", description: "Languages used across model training, backend services, data tooling, and interfaces.", order: 0, accent: "#58c6e8", visible: true, layout: { viewBox: { width: 1000, height: 520 }, silhouette: "ascending" } },
    { id: "group-vision", slug: "ml-computer-vision", title: "ML & Computer Vision", description: "Detection, tracking, matching, OCR, and on-device inference across internship and research systems.", order: 1, accent: "#70d6bc", visible: true, layout: { viewBox: { width: 1000, height: 520 }, silhouette: "eye" } },
    { id: "group-ai", slug: "ai-llm-systems", title: "AI & LLM Systems", description: "Agent orchestration, retrieval, local inference, and model evaluation.", order: 2, accent: "#bc9bff", visible: true, layout: { viewBox: { width: 1000, height: 520 }, silhouette: "branches" } },
    { id: "group-backend", slug: "backend-infrastructure", title: "Backend & Infrastructure", description: "APIs, queues, containers, and delivery workflows supporting working systems.", order: 3, accent: "#f5a35c", visible: true, layout: { viewBox: { width: 1000, height: 520 }, silhouette: "bracket" } },
    { id: "group-ops", slug: "mlops-observability", title: "MLOps & Observability", description: "Versioned model delivery and telemetry for production and long-running systems.", order: 4, accent: "#e6cb69", visible: true, layout: { viewBox: { width: 1000, height: 520 }, silhouette: "loop" } },
  ],
  nodes: [],
  connections: [],
  evidence: [],
};

const seedNodes: Array<[string, string, Array<[string, number, number, number, number, "start" | "middle" | "end"]>]> = [
  ["group-languages", "languages", [["Python", 50, 47, 0, -18, "middle"], ["Go", 27, 24, -10, -15, "end"], ["TypeScript", 73, 24, 10, -15, "start"], ["C++", 16, 70, -9, 20, "end"], ["SQL", 84, 70, 9, 20, "start"]]],
  ["group-vision", "vision", [["PyTorch", 50, 52, 0, -19, "middle"], ["OpenCV", 28, 26, -10, -15, "end"], ["ONNX", 72, 26, 10, -15, "start"], ["TensorFlow Lite", 15, 69, -10, 20, "end"], ["RT-DETR", 50, 83, 0, 21, "middle"], ["YOLO", 85, 69, 10, 20, "start"]]],
  ["group-ai", "ai", [["LangGraph", 50, 50, 0, -18, "middle"], ["RAG", 24, 28, -9, -14, "end"], ["LangChain", 76, 28, 9, -14, "start"], ["LoRA", 15, 68, -9, 18, "end"], ["LLM Evaluation", 50, 82, 0, 20, "middle"], ["vLLM", 85, 68, 9, 18, "start"], ["llama.cpp", 76, 89, 9, 17, "start"]]],
  ["group-backend", "backend", [["FastAPI", 50, 50, 0, -18, "middle"], ["Redis", 25, 26, -9, -14, "end"], ["Docker", 75, 26, 9, -14, "start"], ["Linux/Bash", 18, 72, -9, 19, "end"], ["Git", 50, 82, 0, 20, "middle"], ["CI/CD", 82, 72, 9, 19, "start"]]],
  ["group-ops", "ops", [["MLflow", 50, 28, 0, -16, "middle"], ["DVC", 25, 48, -9, 0, "end"], ["AWS S3", 75, 48, 9, 0, "start"], ["OpenTelemetry", 30, 78, -9, 18, "end"], ["Prometheus", 70, 78, 9, 18, "start"], ["Grafana", 50, 90, 0, 17, "middle"], ["LangSmith", 50, 62, 0, 18, "middle"]]],
];

for (const [groupId, prefix, labels] of seedNodes) {
  labels.forEach(([label, x, y, dx, dy, anchor], order) => {
    const id = `skill-${prefix}-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
    SKILL_CONSTELLATIONS.nodes.push({ id, groupId, slug: id.replace(/^skill-/, ""), label, description: "", x, y, labelPosition: { dx, dy, anchor }, order, visible: true });
  });
}

const skillDescriptions: Record<string, string> = {
  Python: "Primary language for model training, computer-vision pipelines, APIs, and agent workers.",
  Go: "Systems language used for backend and distributed-systems work.",
  TypeScript: "Frontend and browser tooling for annotation, investigation, and model demos.",
  "C++": "Low-level programming foundation for performance-oriented engineering.",
  SQL: "Persistent data and query layer for submissions, evidence, and benchmark records.",
  PyTorch: "Training and inference across NoScrubs, LUNA-IRIS, and Neural Style Transfer.",
  OpenCV: "Image preprocessing, geometric transforms, and visual inspection in CV systems.",
  ONNX: "Portable model export and browser-side inference for Neural Style Transfer.",
  "TensorFlow Lite": "On-device inference runtime used in the NoScrubs weight-detection path.",
  "RT-DETR": "Garment detection stage in the NoScrubs video intelligence pipeline.",
  YOLO: "Detection and tracking in Flyt-Ops, plus oriented weight detection at NoScrubs.",
  LangGraph: "Stateful task orchestration, checkpoints, and delegation in vouch.ai investigations.",
  RAG: "Retrieval-grounded context for evidence and local knowledge workflows.",
  LangChain: "LLM tool and chain composition in agent-system experimentation.",
  LoRA: "Parameter-efficient adaptation experiments for language-model workflows.",
  "LLM Evaluation": "Benchmarking and validation harnesses for model and pipeline decisions.",
  vLLM: "Local or served model inference experiments for LLM systems.",
  "llama.cpp": "Local model execution and private inference in Sovereign.",
  FastAPI: "Service APIs for vouch.ai, Flyt-Ops, and LUNA-IRIS.",
  Redis: "Streams, worker coordination, and caching in vouch.ai.",
  Docker: "Reproducible multi-service and offline deployments across featured projects.",
  "Linux/Bash": "Development, benchmark, and container operations across project work.",
  Git: "Versioned source, experiments, and release history across the portfolio.",
  "CI/CD": "Automated checks and container workflows for service projects.",
  MLflow: "Experiment and model tracking in the NoScrubs production ML pipeline.",
  DVC: "Dataset and model artifact versioning in the NoScrubs retraining loop.",
  "AWS S3": "Artifact storage supporting NoScrubs model delivery and rollback.",
  OpenTelemetry: "Trace propagation and service instrumentation across vouch.ai workers.",
  Prometheus: "Metrics collection for the vouch.ai observability stack.",
  Grafana: "Operational dashboards for vouch.ai services and telemetry.",
  LangSmith: "LLM run inspection and evaluation during agent-system development.",
};
SKILL_CONSTELLATIONS.nodes.forEach((node) => { node.description = skillDescriptions[node.label] ?? node.description; });

const nodeId = (label: string) => SKILL_CONSTELLATIONS.nodes.find((node) => node.label === label)?.id;

const edgePairs: Array<[string, string]> = [
  ["Python", "Go"], ["Python", "TypeScript"], ["Go", "C++"], ["TypeScript", "SQL"],
  ["PyTorch", "OpenCV"], ["PyTorch", "ONNX"], ["OpenCV", "RT-DETR"], ["OpenCV", "YOLO"], ["ONNX", "TensorFlow Lite"],
  ["LangGraph", "RAG"], ["LangGraph", "LangChain"], ["LangGraph", "LoRA"], ["LangGraph", "LLM Evaluation"], ["LangChain", "vLLM"], ["vLLM", "llama.cpp"],
  ["FastAPI", "Redis"], ["FastAPI", "Docker"], ["Docker", "Linux/Bash"], ["Docker", "Git"], ["Docker", "CI/CD"],
  ["MLflow", "DVC"], ["MLflow", "LangSmith"], ["DVC", "AWS S3"], ["LangSmith", "Prometheus"], ["LangSmith", "OpenTelemetry"], ["Prometheus", "Grafana"],
];
edgePairs.forEach(([source, target], i) => {
  const sourceNodeId = nodeId(source); const targetNodeId = nodeId(target);
  if (sourceNodeId && targetNodeId) SKILL_CONSTELLATIONS.connections.push({ id: `connection-${i + 1}`, sourceNodeId, targetNodeId });
});

const addEvidence = (label: string, projectSlug: string, contribution: string, outcome?: string) => {
  const id = nodeId(label);
  if (id) SKILL_CONSTELLATIONS.evidence.push({ id: `evidence-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${projectSlug}`, nodeId: id, projectSlug, contribution, ...(outcome ? { outcome } : {}) });
};
const addTitleEvidence = (label: string, projectTitle: string, contribution: string, outcome?: string) => {
  const id = nodeId(label);
  if (id) SKILL_CONSTELLATIONS.evidence.push({ id: `evidence-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${projectTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`, nodeId: id, projectTitle, contribution, ...(outcome ? { outcome } : {}) });
};

addEvidence("Python", "flyt-ops", "Built the sampled video, CV, VLM, indexing, and analyst workflow.");
addEvidence("Python", "vouch-ai", "Built the API, worker, preprocessing, agent, and evidence services.");
addEvidence("Python", "luna-iris", "Built registration, matching, evaluation, and FastAPI pipeline code.");
addEvidence("Python", "neural-style-transfer", "Implemented training, perceptual losses, ONNX export, and inference tooling.");
addEvidence("TypeScript", "auto-annotator", "Built the local video annotation workspace and review interactions.");
addEvidence("TypeScript", "vouch-ai", "Built the investigation frontend and API-facing workflow UI.");
addEvidence("SQL", "vouch-ai", "Modeled submissions, investigation state, evidence, and durable delivery records in PostgreSQL.");
addEvidence("PyTorch", "luna-iris", "Fine-tuned and evaluated lunar image matchers.", "Saved validation reduced mean rotation error from 6.45° to 0.17° on StereoLunar.");
addEvidence("PyTorch", "neural-style-transfer", "Trained Johnson-style TransformerNet models with perceptual content, style, and total-variation losses.");
addEvidence("OpenCV", "flyt-ops", "Handled frame-level image operations in the drone video investigation pipeline.");
addEvidence("OpenCV", "luna-iris", "Supported image preprocessing, geometric transforms, and registration visualizations.");
addEvidence("ONNX", "neural-style-transfer", "Exported style-specific models for browser inference through ONNX Runtime Web.");
addTitleEvidence("TensorFlow Lite", "NoScrubs Technologies", "Used in the on-device weight-detection runtime and delegate benchmarking.");
addTitleEvidence("RT-DETR", "NoScrubs Technologies", "Built the garment detection stage feeding tracking and brand recognition.");
addEvidence("YOLO", "flyt-ops", "Implemented mission-object detection with persistent BoT-SORT association.");
addEvidence("YOLO", "auto-annotator", "Integrated detector prelabels into the human-reviewed annotation workflow.");
SKILL_CONSTELLATIONS.evidence.push({ id: "evidence-yolo-noscrubs", nodeId: nodeId("YOLO")!, projectTitle: "NoScrubs Technologies", contribution: "Replaced fixed-orientation scale reading with an oriented bounding box detector." });
addEvidence("LangGraph", "vouch-ai", "Designed the stateful investigation graph for specialized, evidence-scoped agent tasks.");
addEvidence("RAG", "sovereign", "Implemented local knowledge search in an offline-first AI workbench.");
addEvidence("llama.cpp", "sovereign", "Used local model routing for private coding and knowledge workflows.");
addEvidence("FastAPI", "vouch-ai", "Implemented submission, investigation, and report APIs.");
addEvidence("FastAPI", "flyt-ops", "Implemented mission ingestion and analyst-facing backend services.");
addEvidence("FastAPI", "luna-iris", "Served the CPU-only registration pipeline behind the browser interface.");
addEvidence("Redis", "vouch-ai", "Built Redis Streams workers with consumer-group recovery and TTL-backed coordination.");
addEvidence("Docker", "vouch-ai", "Packaged API, workers, PostgreSQL, Redis, and observability services as a reproducible stack.");
addEvidence("Docker", "luna-iris", "Deployed the offline CPU-only API and reverse-proxy stack.");
addEvidence("Docker", "flyt-ops", "Containerized the video investigation services and supporting infrastructure.");
addEvidence("CI/CD", "vouch-ai", "Maintained automated test and container checks in the service repository.");
addTitleEvidence("MLflow", "NoScrubs Technologies", "Tracked model and dataset versions in the production ML delivery pipeline.");
addTitleEvidence("DVC", "NoScrubs Technologies", "Versioned datasets and model artifacts for feedback-driven retraining.");
addTitleEvidence("AWS S3", "NoScrubs Technologies", "Stored versioned artifacts used for model rollout without app releases.");
addEvidence("OpenTelemetry", "vouch-ai", "Propagated traces across API, Redis Stream, worker, and agent boundaries.");
addEvidence("Prometheus", "vouch-ai", "Collected service and telemetry metrics through the observability stack.");
addEvidence("Grafana", "vouch-ai", "Provided dashboards for service health and investigation runtime visibility.");

export function validateSkillContent(content: SkillContent, projectSlugs: Iterable<string> = []): string[] {
  const errors: string[] = [];
  if (content.carousel.intervalMs < 7000 || content.carousel.intervalMs > 10000) errors.push("carousel.intervalMs: expected 7000–10000ms");
  if (content.carousel.transitionMs < 350 || content.carousel.transitionMs > 1000) errors.push("carousel.transitionMs: expected 350–1000ms");
  const unique = (items: Array<{ id: string }>, path: string) => {
    const seen = new Set<string>();
    items.forEach((item, i) => { if (!item.id || seen.has(item.id)) errors.push(`${path}[${i}].id: must be non-empty and unique`); seen.add(item.id); });
  };
  unique(content.groups, "groups"); unique(content.nodes, "nodes"); unique(content.connections, "connections"); unique(content.evidence, "evidence");
  const groupIds = new Set(content.groups.map((x) => x.id)); const nodeIds = new Set(content.nodes.map((x) => x.id));
  const groupSlugs = new Set<string>(); const nodeSlugs = new Set<string>(); const edgePairs = new Set<string>();
  content.groups.forEach((g, i) => {
    if (groupSlugs.has(g.slug)) errors.push(`groups[${i}].slug: must be unique`); groupSlugs.add(g.slug);
    if (!/^#[\da-f]{6}$/i.test(g.accent)) errors.push(`groups[${i}].accent: expected six-digit hex colour`);
    if (!Number.isFinite(g.order) || g.order < 0) errors.push(`groups[${i}].order: expected non-negative number`);
    if (!(g.layout.viewBox.width > 0 && g.layout.viewBox.height > 0)) errors.push(`groups[${i}].layout.viewBox: dimensions must be positive`);
  });
  content.nodes.forEach((n, i) => {
    if (!groupIds.has(n.groupId)) errors.push(`nodes[${i}].groupId: unknown group`);
    if (nodeSlugs.has(n.slug)) errors.push(`nodes[${i}].slug: must be unique`); nodeSlugs.add(n.slug);
    if (!n.label.trim()) errors.push(`nodes[${i}].label: required`);
    if (!(Number.isFinite(n.x) && n.x >= 0 && n.x <= 100 && Number.isFinite(n.y) && n.y >= 0 && n.y <= 100)) errors.push(`nodes[${i}].position: coordinates must be normalized from 0 to 100`);
    if (!Number.isFinite(n.order) || n.order < 0) errors.push(`nodes[${i}].order: expected non-negative number`);
  });
  content.connections.forEach((e, i) => {
    if (!nodeIds.has(e.sourceNodeId) || !nodeIds.has(e.targetNodeId)) errors.push(`connections[${i}]: dangling node reference`);
    if (e.sourceNodeId === e.targetNodeId) errors.push(`connections[${i}]: self-connections are not allowed`);
    const key = [e.sourceNodeId, e.targetNodeId].sort().join("|"); if (edgePairs.has(key)) errors.push(`connections[${i}]: duplicate edge`); edgePairs.add(key);
  });
  const knownProjects = new Set(projectSlugs);
  content.evidence.forEach((e, i) => {
    if (!nodeIds.has(e.nodeId)) errors.push(`evidence[${i}].nodeId: unknown skill node`);
    if (!e.contribution.trim()) errors.push(`evidence[${i}].contribution: required`);
    if (!e.projectSlug && !e.projectTitle) errors.push(`evidence[${i}]: projectSlug or projectTitle required`);
    if (e.projectSlug && knownProjects.size && !knownProjects.has(e.projectSlug)) errors.push(`evidence[${i}].projectSlug: unknown project`);
    e.links?.forEach((link, j) => { try { const u = new URL(link); if (u.protocol !== "https:" && u.protocol !== "http:") throw new Error(); } catch { errors.push(`evidence[${i}].links[${j}]: expected http(s) URL`); } });
  });
  return errors;
}

export function getVisibleSkillContent(): SkillContent {
  const groups = SKILL_CONSTELLATIONS.groups.filter((group) => group.visible).sort((a, b) => a.order - b.order);
  const groupIds = new Set(groups.map((group) => group.id));
  const nodes = SKILL_CONSTELLATIONS.nodes.filter((node) => node.visible && groupIds.has(node.groupId));
  const nodeIds = new Set(nodes.map((node) => node.id));
  return { carousel: SKILL_CONSTELLATIONS.carousel, groups, nodes, connections: SKILL_CONSTELLATIONS.connections.filter((edge) => nodeIds.has(edge.sourceNodeId) && nodeIds.has(edge.targetNodeId)), evidence: SKILL_CONSTELLATIONS.evidence.filter((item) => nodeIds.has(item.nodeId)) };
}
