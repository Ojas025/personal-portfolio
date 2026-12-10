export interface ExperienceMetric {
  value: string;
  label: string;
}

export interface ExperienceTrack {
  title: string;
  summary: string;
  details: string[];
  tech: string[];
}

export interface Experience {
  id: string;
  title: string;
  company?: string;
  location?: string;
  period: string;
  description: string;
  highlights: string[];
  tech: string[];
  metrics: ExperienceMetric[];
  tracks: ExperienceTrack[];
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
      "Worked on production computer-vision systems spanning on-device measurement, garment-video intelligence, and the MLOps pipeline behind iterative model improvement.",
    highlights: [
      "Replaced fixed-orientation scale-reading with YOLO26n-OBB detector, eliminating orientation-driven read failures on-device",
      "Cut on-device inference latency 66% (2.5s → 850ms) via FP16 quantization and tensor graph optimization; benchmarked Android delegates and found CPU consistently outperformed GPU/NNAPI",
      "Built production ML deployment pipeline (DVC, MLflow, S3) with dataset/model versioning and capture-to-feedback retraining loop, supporting 37,860+ production scans",
      "Architected a garment intelligence pipeline using RT-DETR detection and BoT-SORT multi-object tracking to retain identity through motion and occlusion",
      "Built retrieval-based brand recognition across 22 brands using SAHI embeddings and OCR",
    ],
    tech: ["Python", "PyTorch", "YOLO", "DVC", "MLflow", "Computer Vision"],
    metrics: [
      { value: "66%", label: "latency reduction" },
      { value: "37,860+", label: "production scans" },
      { value: "22", label: "brands recognized" },
    ],
    tracks: [
      {
        title: "On-device weight detection",
        summary: "Reworked scale reading around object orientation instead of a fixed camera pose.",
        details: [
          "YOLO26n-OBB and a gateway CNN removed orientation-driven failures on-device.",
          "FP16 and tensor-graph optimization reduced latency from 2.5s to 850ms; CPU outperformed GPU and NNAPI in delegate tests.",
        ],
        tech: ["YOLO26n-OBB", "CNN", "PyTorch", "FP16", "Android"],
      },
      {
        title: "Garment intelligence",
        summary: "Built a video pipeline that preserves garment identities through motion and occlusion before recognition.",
        details: [
          "RT-DETR and BoT-SORT preserved garment identities through motion and occlusion.",
          "SAHI, visual embeddings, and OCR supported retrieval across 22 brands; video-level splits prevented frame leakage.",
        ],
        tech: ["RT-DETR", "BoT-SORT", "SAHI", "OCR", "Embeddings"],
      },
      {
        title: "Production ML operations",
        summary: "Connected model training, versioning, deployment, and feedback into one production loop.",
        details: [
          "DVC, MLflow, and S3 versioned datasets and model artifacts for repeatable releases.",
          "Model rollout without app releases and feedback-driven retraining supported 37,860+ production scans.",
        ],
        tech: ["DVC", "MLflow", "AWS S3", "Model rollout", "Retraining"],
      },
    ],
    type: "work",
  },
];
