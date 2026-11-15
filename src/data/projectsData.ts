export interface ProjectItem {
  id: string;
  name: string;
  type: string;
  categories: ("highlight" | "python" | "ml" | "web" | "ai")[];
  tech: string[];
  problem: string;
  solution: string;
  nodes: string[];
  color: string;
  githubUrl: string;
  liveDemoUrl?: string;
}

export interface GalaxyCategory {
  id: "highlight" | "python" | "ml" | "web" | "ai";
  name: string;
  shortName: string;
  sectorCode: string;
  loreName: string;
  description: string;
  themeColor: string;
  accentClass: string;
}

export const galaxyCategories: GalaxyCategory[] = [
  {
    id: "highlight",
    name: "HIGHLIGHT GALAXY",
    shortName: "CORE",
    sectorCode: "SECTOR 01 // CORE WORLDS",
    loreName: "THE ILLUMINATED CORE",
    description: "Featured engineering operations, premier AI models, and primary production architectures.",
    themeColor: "#58d7ff",
    accentClass: "galaxy-highlight",
  },
  {
    id: "python",
    name: "PYTHON GALAXY",
    shortName: "PYTHON",
    sectorCode: "SECTOR 02 // MID RIM",
    loreName: "THE PYTHIAN REACHES",
    description: "Algorithmic engines, CLI frameworks, data pipelines and numerical computing in Python.",
    themeColor: "#f59e0b",
    accentClass: "galaxy-python",
  },
  {
    id: "ml",
    name: "MACHINE LEARNING GALAXY",
    shortName: "ML / DL",
    sectorCode: "SECTOR 03 // DEEP SPACE MATRIX",
    loreName: "SYNAPTIC NEBULA CLUSTER",
    description: "Statistical learning pipelines, regression models, classification architectures, and deep neural nets.",
    themeColor: "#38bdf8",
    accentClass: "galaxy-ml",
  },
  {
    id: "web",
    name: "WEB DEVELOPMENT GALAXY",
    shortName: "WEB DEV",
    sectorCode: "SECTOR 04 // EXPANSION REGION",
    loreName: "HYPERDRIVE COMM-GRID",
    description: "Full-stack web applications, asynchronous REST services, reactive frontends, and real-time protocols.",
    themeColor: "#00e5ff",
    accentClass: "galaxy-web",
  },
  {
    id: "ai",
    name: "AI & RESEARCH GALAXY",
    shortName: "AI RESEARCH",
    sectorCode: "SECTOR 05 // UNKNOWN REGIONS",
    loreName: "THE COGNITIVE REACHES",
    description: "Agentic systems, transformer architectures, vector embeddings RAG, and multimodal diagnostic models.",
    themeColor: "#a855f7",
    accentClass: "galaxy-ai",
  },
];

export const allProjects: ProjectItem[] = [
  {
    id: "GA-05",
    name: "AcousticSpace Audio Forensics",
    type: "Audio Deepfake Intelligence",
    categories: ["highlight", "python", "ml", "web", "ai"],
    tech: ["PyTorch", "AST Transformer", "Librosa", "FastAPI", "Neo4j", "React", "WebSockets"],
    problem:
      "Detect synthetic voice clones and malicious audio deepfakes in real-time streaming audio telemetry.",
    solution:
      "An end-to-end detection pipeline leveraging spectrogram transforms, attention-based deep learning, FastAPI microservices, and live WebSocket telemetry.",
    nodes: ["Audio Stream", "Librosa Spectrogram", "AST Attention", "FastAPI Service", "Live Telemetry"],
    color: "#ff708f",
    githubUrl: "https://github.com/parthpetkar24",
    liveDemoUrl: "https://github.com/parthpetkar24",
  },
  {
    id: "GA-06",
    name: "SkinSenseAI Clinical Platform",
    type: "Clinical Diagnostic AI",
    categories: ["highlight", "python", "ml", "ai"],
    tech: ["PyTorch", "EfficientNet-B3", "XGBoost", "LangChain", "PostgreSQL", "pgvector", "FastAPI"],
    problem:
      "Assist dermatological triage by combining high-resolution lesion computer vision with conversational symptom intelligence.",
    solution:
      "Dual-modal diagnostic system uniting an 85.75% val accuracy vision classifier, 93.42% accuracy tabular gradient booster, and pgvector RAG assistant.",
    nodes: ["Dermoscopy Image", "EfficientNet-B3", "XGBoost Tabular", "pgvector RAG", "Clinical Brief"],
    color: "#38bdf8",
    githubUrl: "https://github.com/parthpetkar24",
    liveDemoUrl: "https://github.com/parthpetkar24",
  },
  {
    id: "GA-07",
    name: "QueryForge Autonomous Diagnostics",
    type: "Agentic Database Systems",
    categories: ["highlight", "web", "ai"],
    tech: ["LangGraph", "Gemini API", "FastAPI", "PostgreSQL", "MySQL", "Redis", "React"],
    problem:
      "Analyze complex SQL queries across multi-database connection pools to flag bottlenecks and recommend optimized execution paths.",
    solution:
      "Agentic reasoning loops with Gemini LLMs and LangGraph state machines parsing AST query trees, reducing database bottleneck triage time by 42%.",
    nodes: ["SQL Query", "Parse Tree AST", "LangGraph Agent", "Gemini Reasoning", "Optimized Plan"],
    color: "#a78bfa",
    githubUrl: "https://github.com/parthpetkar24",
    liveDemoUrl: "https://github.com/parthpetkar24",
  },
  {
    id: "GA-01",
    name: "Library Management System",
    type: "Software Engineering",
    categories: ["highlight", "python", "web"],
    tech: ["Python", "Pandas", "CSV", "CLI"],
    problem:
      "Manage book inventory, lending activity and borrower records reliably from a command line.",
    solution:
      "A CLI system with persistent CSV storage, issue and return tracking, borrower records, input validation and structured error handling.",
    nodes: ["User Input", "Python CLI", "Validation", "Pandas", "CSV Storage"],
    color: "#58d7ff",
    githubUrl: "https://github.com/parthpetkar24",
  },
  {
    id: "GA-02",
    name: "Iris Flower Classification",
    type: "Machine Learning",
    categories: ["highlight", "python", "ml"],
    tech: ["Python", "Scikit-learn", "Seaborn", "Matplotlib"],
    problem: "Classify Iris flowers from measured botanical features.",
    solution:
      "A Logistic Regression model using preprocessing, a train-test split and model evaluation, with visual exploration of dataset patterns.",
    nodes: ["Iris Data", "Preprocessing", "Train / Test", "Logistic Regression", "Evaluation"],
    color: "#80f0c1",
    githubUrl: "https://github.com/parthpetkar24",
  },
  {
    id: "GA-03",
    name: "Salary Prediction",
    type: "Regression Analysis",
    categories: ["python", "ml"],
    tech: ["Python", "Scikit-learn", "Multiple Linear Regression"],
    problem: "Estimate employee salary from professional experience features.",
    solution:
      "A regression pipeline using correlation analysis, feature selection and scaling, evaluated with MAE, MSE and R² metrics.",
    nodes: ["Experience Data", "Correlation", "Feature Selection", "Scaling", "MLR Model"],
    color: "#f1cc72",
    githubUrl: "https://github.com/parthpetkar24",
  },
  {
    id: "GA-04",
    name: "Car Price Prediction",
    type: "Predictive Modelling",
    categories: ["python", "ml"],
    tech: ["Python", "Scikit-learn", "Multiple Linear Regression"],
    problem: "Estimate car prices using engine and performance metrics.",
    solution:
      "A predictive model applying feature selection, standardization and model evaluation techniques to improve prediction accuracy.",
    nodes: ["Vehicle Data", "Feature Selection", "Standardization", "MLR Model", "Price Estimate"],
    color: "#c199ff",
    githubUrl: "https://github.com/parthpetkar24",
  },
  {
    id: "GA-08",
    name: "Galactic Archives Portfolio",
    type: "Frontend Architecture & Systems",
    categories: ["web"],
    tech: ["React 19", "TypeScript", "Tailwind CSS", "Web Audio API", "Canvas 3D"],
    problem:
      "Create an ultra-responsive, immersive Star Wars themed developer portfolio with 3D interactions and zero third-party framework lag.",
    solution:
      "High-performance portfolio engine featuring custom Web Audio synthesizers, interactive holographic neural network canvas, dynamic lightsabers, and GPU-accelerated CSS perspective shaders.",
    nodes: ["React 19 VDOM", "TypeScript Contracts", "Web Audio Synth", "Canvas 3D Mesh", "Tailwind Theme Engine"],
    color: "#00e5ff",
    githubUrl: "https://github.com/parthpetkar24",
    liveDemoUrl: "#",
  },
];

// Helper to get orbital positions for N planets around the elliptical orbits
export const getOrbitalPosition = (index: number, total: number): { top: string; left: string } => {
  if (total === 5) {
    const coords = [
      { top: "20%", left: "36%" },
      { top: "42%", left: "78%" },
      { top: "76%", left: "58%" },
      { top: "72%", left: "20%" },
      { top: "36%", left: "7%" },
    ];
    return coords[index] || { top: "50%", left: "50%" };
  }

  if (total === 4) {
    const coords = [
      { top: "22%", left: "34%" },
      { top: "48%", left: "80%" },
      { top: "76%", left: "24%" },
      { top: "38%", left: "8%" },
    ];
    return coords[index] || { top: "50%", left: "50%" };
  }

  if (total === 3) {
    const coords = [
      { top: "22%", left: "38%" },
      { top: "62%", left: "76%" },
      { top: "62%", left: "14%" },
    ];
    return coords[index] || { top: "50%", left: "50%" };
  }

  // Fallback parametric elliptical distribution
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
  const rx = 38;
  const ry = 30;
  const top = 50 + ry * Math.sin(angle);
  const left = 50 + rx * Math.cos(angle);
  return { top: `${top}%`, left: `${left}%` };
};
