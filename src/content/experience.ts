export interface Experience {
  id: string;
  title: string;
  company?: string;
  location?: string;
  period: string;
  description: string;
  highlights: string[];
  tech: string[];
  type: "work" | "personal";
}

export const EXPERIENCE: Experience[] = [
  {
    id: "noscrubs",
    title: "Machine Learning Engineer Intern",
    company: "NoScrubs Technologies",
    location: "Pune, India (Remote)",
    period: "Feb 2026 – Jul 2026",
    description:
      "Built production ML systems for on-device inference and video-based garment intelligence.",
    highlights: [
      "Replaced fixed-orientation scale-reading with YOLO26n-OBB detector, eliminating orientation-driven read failures on-device",
      "Cut on-device inference latency 66% (2.5s → 850ms) via FP16 quantization and tensor graph optimization; benchmarked Android delegates and found CPU consistently outperformed GPU/NNAPI",
      "Built production ML deployment pipeline (DVC, MLflow, S3) with dataset/model versioning and capture-to-feedback retraining loop, supporting 37,860+ production scans",
      "Architected a garment intelligence pipeline using RT-DETR detection and BoT-SORT multi-object tracking to retain identity through motion and occlusion",
      "Built retrieval-based brand recognition across 22 brands, fusing SAHI sliced-inference embeddings with OCR and evaluating on video-level splits to prevent frame-level leakage",
    ],
    tech: ["Python", "PyTorch", "YOLO", "DVC", "MLflow", "Computer Vision"],
    type: "work",
  },
];
