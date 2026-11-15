export interface InternshipItem {
  id: string;
  stationNumber: string;
  role: string;
  org: string;
  location: string;
  period: string;
  badge: string;
  status: "CURRENT MISSION" | "COMPLETED";
  summary: string;
  details: string[];
  tech: string[];
  row: number;
}

export const internshipsData: InternshipItem[] = [
  {
    id: "intern-01",
    stationNumber: "01",
    role: "Data Science & ML Intern",
    org: "Infotact Solutions",
    location: "Pune, India · Hybrid",
    period: "JUN 2026 — AUG 2026",
    badge: "EXPEDITION // AUDIO FORENSICS",
    status: "CURRENT MISSION",
    summary:
      "Engineered an end-to-end audio deepfake detection system (AcousticSpace) and developed graph neural network pipelines for supply chain disruption forecasting.",
    details: [
      "Built audio classification model leveraging PyTorch, Librosa spectral feature extraction and Hugging Face AST architectures.",
      "Developed real-time graph intelligence pipeline connecting Neo4j, GNN embeddings and live WebSocket telemetry.",
      "Served inference microservices with FastAPI and built reactive visual exploration dashboards in React.",
    ],
    tech: ["PyTorch", "AST", "FastAPI", "Neo4j", "GNNs", "React", "WebSockets"],
    row: 1,
  },
  {
    id: "intern-02",
    stationNumber: "02",
    role: "AI & ML Research Intern",
    org: "IEEE EMBS Pune Chapter",
    location: "Pune, India",
    period: "JUN 2026 — JUL 2026",
    badge: "EXPEDITION // CLINICAL AI",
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
    id: "intern-03",
    stationNumber: "03",
    role: "Full-Stack AI Project Lead",
    org: "QueryForge Engineering Core",
    location: "PCU Open Innovation Labs",
    period: "NOV 2024 — MAR 2025",
    badge: "EXPEDITION // AGENTIC SYSTEMS",
    status: "COMPLETED",
    summary:
      "Architected an autonomous database diagnostics assistant that analyzes complex SQL queries, flags bottlenecks, and recommends optimized execution paths.",
    details: [
      "Formulated agentic reasoning workflows with Gemini LLMs and LangGraph state machines for query parse tree inspection.",
      "Built multi-database connection telemetry pools across PostgreSQL and MySQL with Redis caching layer.",
      "Streamlined diagnostics workflow, reducing typical database bottleneck analysis time by 42%.",
    ],
    tech: ["LangGraph", "Gemini API", "FastAPI", "PostgreSQL", "Redis", "React"],
    row: 2,
  },
  {
    id: "intern-04",
    stationNumber: "04",
    role: "Applied ML & Systems Fellow",
    org: "PCU AI Engineering Core",
    location: "Pimpri Chinchwad University",
    period: "AUG 2024 — PRESENT",
    badge: "EXPEDITION // CORE ALGORITHMS",
    status: "CURRENT MISSION",
    summary:
      "Rank 1 academic scholar leading implementation of high-performance data structures, regression pipelines, algorithmic benchmarks, and open research repositories.",
    details: [
      "Secured 9.89 / 10.0 CGPA standing with University Rank 1 distinction across advanced engineering semesters.",
      "Authored optimized data structures & algorithms implementations and supervised data pipelines in Python and C++.",
      "Conducted benchmarking of model loss functions, feature selection algorithms, and procedural compute loops.",
    ],
    tech: ["Python", "C++", "DSA", "Scikit-learn", "Pandas", "Linear Algebra"],
    row: 2,
  },
];
