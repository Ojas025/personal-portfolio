export interface SkillCategory {
  name: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  { name: "Languages", skills: ["Python", "Go", "TypeScript", "C++", "SQL"] },
  { name: "ML & Computer Vision", skills: ["PyTorch", "OpenCV", "ONNX", "TensorFlow Lite", "RT-DETR", "YOLO"] },
  { name: "AI & LLM Systems", skills: ["RAG", "LangGraph", "LangChain", "LoRA", "LLM Evaluation", "vLLM", "llama.cpp"] },
  { name: "Backend & Infrastructure", skills: ["FastAPI", "Redis", "Docker", "Linux/Bash", "Git", "CI/CD"] },
  { name: "MLOps & Observability", skills: ["MLflow", "DVC", "AWS S3", "OpenTelemetry", "Prometheus", "Grafana", "LangSmith"] },
];
