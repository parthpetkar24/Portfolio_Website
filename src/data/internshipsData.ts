export interface InternshipItem {
  id?: string;
  stationNumber: string;
  role: string;
  org: string;
  location: string;
  period: string;
  status: "ACTIVE" | "COMPLETED" | string;
  summary: string;
  details: string[];
  tech: string[];
  badge?: string;
  row?: number;
}

export const internshipsData: InternshipItem[] = [
  {
    stationNumber: "01",
    role: "Machine Learning Intern",
    org: "SYNTECXHUB",
    location: "Remote",
    period: "FEB 2026 — MARCH 2026",
    status: "COMPLETED",
    summary:
      "Developed machine learning models that uses Regression to predict continuous values, clustering & grouping to identify patterns and recommendation system ",
    details: [
      "Improved model accuracy to 90-95% through preprocessing, tuning, and evaluation techniques.",
      "Built scalable ML workflows and completed assigned deliverables within deadlines.",
    ],
    tech: ["Python", "Scikit-learn", "FastAPI", "Pandas", "Numpy"],
    row: 1,
  },
  {
    stationNumber: "02",
    role: "AI & ML Student Research Intern",
    org: "IEEE EMBS Pune Chapter",
    location: "Remote",
    period: "JUN 2026 — JUL 2026",
    status: "COMPLETED",
    summary:
      "Designed and deployed SkinSenseAI, a dual-modal dermatology diagnostic platform combining deep computer vision with conversational symptom reasoning.",
    details: [
      "Trained EfficientNet-B3 visual classifier reaching 85.75% validation accuracy across 7 lesion categories.",
      "Engineered gradient-boosted tabular clinical diagnostic model achieving 93.42% accuracy over 24 symptom profiles.",
      "Implemented a LangChain and Groq conversational assistant powered by PostgreSQL and pgvector semantic retrieval.",
    ],
    tech: ["PyTorch", "XGBoost", "LangChain", "pgvector", "PostgreSQL", "FastAPI"],
    row: 1,
  },
  {
    stationNumber: "03",
    role: "Data Science & ML Intern",
    org: "Infotact Solutions",
    location: "Remote",
    period: "JUN 2026 — AUG 2025",
    status: "COMPLETED",
    summary:
      "Engineered an end-to-end audio deepfake detection system (AcousticSpace) and developed graph neural network pipelines for supply chain disruption forecasting.",
    details: [
      "Built audio classification model leveraging PyTorch, Librosa spectral feature extraction and Hugging Face AST architectures.",
      "Developed real-time graph intelligence pipeline connecting Neo4j, GNN embeddings and live WebSocket telemetry.",
      "Served inference microservices with FastAPI and built reactive visual exploration dashboards in React."
    ],
    tech: ["PyTorch", "AST", "Neo4j", "React"],
    row: 2,
  },
];
