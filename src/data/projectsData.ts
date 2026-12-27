export interface ProjectItem {
  id: string;
  name: string;
  type: string;
  categories: ("featured" | "experimental" | "ml_ds" | "web_full_stack" | "ai_system")[];
  tech: string[];
  problem: string;
  solution: string;
  nodes: string[];
  color: string;
  githubUrl: string;
  liveDemoUrl?: string;
}

export interface GalaxyCategory {
  id: "featured" | "experimental" | "ml_ds" | "web_full_stack" | "ai_system";
  name: string;
  shortName: string;
  sectorCode: string;
  description: string;
  themeColor: string;
  accentClass: string;
}

export const galaxyCategories: GalaxyCategory[] = [
  {
    id: "featured",
    name: "FEATURED GALAXY",
    shortName: "CORE",
    sectorCode: "SECTOR 01",
    description: "A selection of high-impact projects demonstrating technical proficiency, engineering excellence, and practical problem-solving.",
    themeColor: "#58d7ff",
    accentClass: "galaxy-featured",
  },
  {
    id: "ai_system",
    name: "AI SYSTEMS GALAXY",
    shortName: "AI SYS.",
    sectorCode: "SECTOR 02",
    description: "End-to-end intelligent solutions integrating large language models, retrieval-augmented generation, autonomous agents, and advanced AI architectures.",
    themeColor: "#a855f7",
    accentClass: "galaxy-ai_system",
  },
  {
    id: "ml_ds",
    name: "MACHINE LEARNING & DATA SCIENCE GALAXY",
    shortName: "ML & DS",
    sectorCode: "SECTOR 03",
    description: "Solutions leveraging statistical analysis, machine learning, and deep learning to derive insights and address complex data-driven problems.",
    themeColor: "#38bdf8",
    accentClass: "galaxy-ml_ds",
  },
  {
    id: "web_full_stack",
    name: "WEB DEVELOPMENT & FULL STACK GALAXY",
    shortName: "WEB & ENGR",
    sectorCode: "SECTOR 04",
    description: "Scalable web applications engineered through modern frontend technologies, backend systems, API development, and database integration.",
    themeColor: "#00e5ff",
    accentClass: "galaxy-web_full_stack",
  },
  {
    id: "experimental",
    name: "EXPERIMENTAL GALAXY",
    shortName: "EXPERIMENTAL",
    sectorCode: "SECTOR 05",
    description: "Exploratory implementations focused on evaluating emerging technologies, methodologies, and innovative technical concepts.",
    themeColor: "#f59e0b",
    accentClass: "galaxy-experimental",
  },
  
];

export const allProjects: ProjectItem[] = [
  {
    id: "GA-01",
    name: "Annex (Governance,Risk & Compliance)",
    type: "Governance,Risk & Compliance System",
    categories: ["featured", "web_full_stack"],
    tech: ["Python", "FastAPI", "SQLAlchemy", "PyMuPDF", "pdfplumber", "openpyxl", "React", "TypeScript", "Vite", "TanStack Table", "Docker", "pytest"],
    problem:
      "Preparing an ISO 27001 / ISO 42001 Statement of Applicability (SoA) and tracking privacy-law deadlines is slow, manual spreadsheet work.",
    solution:
      "A web app that interviews an organisation, derives a draft SoA with a deterministic rule engine, overlays date-aware regulatory status (India DPDP first, with other jurisdiction packs as stubs) and exports a 7-sheet Excel workbook. LLM-written justifications are optional, and all output is a draft for human review.",
    nodes: ["Upload standards", "Interview" , "Rule engine" , "SoA" , "Regulatory overlay", "Excel export"],
    color: "#ff708f",
    githubUrl: "https://github.com/parthpetkar24/Governance_Risk_Compliance",
  },
  {
    id: "GA-02",
    name: "JustiAI",
    type: "Legal AI Systems",
    categories: ["featured", "ai_system"],
    tech: ["LLMs", "Vision-Language Models (VLMs)", "Retrieval-Augmented Generation (RAG)", "Agentic AI (specific frameworks to be confirmed)"],
    problem:
      "Reading legal documents and researching relevant information is slow and difficult, especially for people without legal training.",
    solution:
      "An AI legal assistant for document processing and research. VLMs read documents, RAG retrieves relevant material, and agents coordinate the steps so an LLM can produce a grounded response.",
    nodes: ["Upload document", "VLM extraction", "Retrieval", "Agent reasoning", "Response"],
    color: "#38bdf8",
    githubUrl: "https://github.com/parthpetkar24/JustiAI",
  },
  {
    id: "GA-03",
    name: "SkinSenseAI",
    type: "Healthcare AI",
    categories: ["featured","ml_ds","ai_system"],
    tech: ["PyTorch (EfficientNet-B3)", "XGBoost", "LangChain", "Groq", "pgvector", "FastAPI", "React", "TypeScript", "Tailwind", "Firebase"],
    problem:
      "People with skin concerns often lack quick, accessible guidance on what they might be seeing and whether to consult a specialist.",
    solution:
      "A full-stack screening aid with three tools: image classification of skin lesions (7 classes), symptom-based prediction (24 conditions) and a chatbot grounded in dermatology PDFs. It is not a medical diagnosis. The README reports 85.75% image accuracy and 93.42% symptom accuracy.",
    nodes: ["Sign in", "Upload image / Select symptoms / Ask", "Model or RAG", "Result", "History"],
    color: "#ff708f",
    githubUrl: "https://github.com/parthpetkar24/SkinSenseAI",
  },
  {
    id: "GA-04",
    name: "QueryForge",
    type: "Agentic Database Systems",
    categories: ["ai_system"],
    tech: ["FastAPI", "LangGraph", "Gemini 2.5 Flash", "PostgreSQL", "React", "TypeScript", "Monaco", "Zustand", "Tailwind", "Docker"],
    problem:
      "Slow SQL queries are hard to diagnose without knowing how to read execution plans and design indexes.",
    solution:
      "A web workspace where users connect a PostgreSQL database and submit a query. A four-step agent pipeline parses, analyses and optimises it, then returns recommendations alongside EXPLAIN insights.",
    nodes: ["Connect database", "Write query", "Parse", "Analyse", "Optimise", "Respond"],
    color: "#a78bfa",
    githubUrl: "https://github.com/parthpetkar24/QueryForge",
  },
  {
    id: "GA-05",
    name: "SkillNova",
    type: "AI Talent Platform",
    categories: ["ai_system"],
    tech: ["Next.js", "React", "TypeScript", "FastAPI", "Neon PostgreSQL", "Groq (Llama 3.3)", "sentence-transformers", "scikit-learn", "Firebase"],
    problem:
      "Résumé keyword screening misses real ability and rewards unverified claims.",
    solution:
      "A talent platform that scores candidates using evidence from résumés, GitHub activity and hackathon projects, then ranks them against jobs with semantic similarity and skill coverage.",
    nodes: ["Résumé + GitHub", "Analysis", "Talent score", "Job matching", "Recruiter shortlist"],
    color: "#80f0c1",
    githubUrl: "https://github.com/krazyDarshan/logic_loop",
  },
  {
    id: "GA-06",
    name: "ClimatePulse",
    type: "Environmental Intelligence",
    categories: ["ml_ds","ai_system"],
    tech: ["XGBoost", "scikit-learn", "PyTorch (LSTM)", "SHAP", "Groq", "FastAPI", "React", "Vite", "Recharts"],
    problem:
      "Air quality, climate risk and carbon data are scattered and rarely explain what drives them or what to do next.",
    solution:
      "A unified dashboard that predicts and explains AQI, forecasts seven days ahead, simulates policy interventions and audits carbon emissions. The selected XGBoost AQI model records a test R² of 0.81.",
    nodes: ["Environmental data", "Models", "SHAP explanation", "Advisory and simulation", "Dashboard"],
    color: "#f1cc72",
    githubUrl: "https://github.com/parthpetkar24/Climate_Pulse",
  },
  {
    id: "GA-07",
    name: "AcousticSpace",
    type: "Audio Deepfake Detection",
    categories: ["ml_ds"],
    tech: ["Python", "PyTorch", "Librosa", "FastAPI", "SQLAlchemy", "React", "TypeScript", "Wavesurfer.js", "Docker"],
    problem:
      "Synthetic voices can sound convincing enough to enable fraud and impersonation.",
    solution:
      "A deepfake audio detector in development that studies speech together with room acoustics (Room Impulse Response). The feature pipeline and baseline CNN exist. A branch has audio upload, but the frontend still falls back to mock analysis results.",
    nodes: ["Audio upload", "Feature extraction", "CNN", "Bonafide/spoof verdict (integration pending)"],
    color: "#58d7ff",
    githubUrl: "https://github.com/Lokesh180407/AcousticSpace",
  },
    {
    id: "GA-12",
    name: "House Price Prediction",
    type: "Regression Modeling",
    categories: ["ml_ds"],
    tech: ["Python", "pandas", "NumPy", "scikit-learn", "XGBoost", "joblib", "FastAPI", "Pydantic", "Uvicorn", "React 18", "TypeScript", "Vite"],
    problem:
      "Estimating what a house is worth is difficult when price depends on many factors such as size, condition, age and location.",
    solution:
      "A web app that estimates what a house in Washington State is worth. It combines a scikit-learn training pipeline, a FastAPI backend and a React + TypeScript frontend with an illustrated house that changes as you answer. The selected Ridge Regression model records a test R² of 0.78.",
    nodes: ["House Details", "Feature Engineering", "Ridge Regression", "Price Estimate", "Typical Error"],
    color: "#58d7ff",
    githubUrl: "https://github.com/parthpetkar24/Machine_Learning/tree/main/House_Price_Prediction",
  },
  {
    id: "GA-09",
    name: "Email Spam Detection",
    type: "NLP Classification",
    categories: ["ml_ds"],
    tech: ["Python", "scikit-learn", "Logistic Regression", "TF-IDF", "FastAPI", "React", "Vite", "TypeScript"],
    problem:
      "Spam filters often give a verdict without showing how confident they are or which words led to it.",
    solution:
      "FastAPI service and training code for a Logistic Regression spam classifier. Paste an email and it rides a conveyor belt to the inbox or the junk bin. The belt position is the model's spam probability, the flag is the junk line you can move, and every word in the email is highlighted by how strongly it pushed the verdict. It scores 98.1% accuracy and 96.9% F1 on 927 test emails.",
    nodes: ["Email Text", "TF-IDF", "Logistic Regression", "Spam Probability", "Inbox / Junk"],
    color: "#80f0c1",
    githubUrl: "https://github.com/parthpetkar24/Machine_Learning/tree/main/Email_Spam_Detection",
  },
  {
    id: "GA-10",
    name: "Python Projects",
    type: "Programming Fundamentals",
    categories: ["experimental"],
    tech: ["Python", "pandas", "FastAPI", "SQLAlchemy", "PostgreSQL", "React", "Tailwind"],
    problem:
      "Programming fundamentals are best learned by building small, complete programs.",
    solution:
      "A collection of command-line utilities and games, plus a To-Do app with a CRUD API and a React dashboard. The dashboard does not yet call that API.",
    nodes: ["Fundamentals", "CLI programs", "File handling", "REST API", "Web UI"],
    color: "#ff708f",
    githubUrl: "https://github.com/parthpetkar24/Python_Projects",
  },
  {
    id: "GA-11",
    name: "AtmoGraph",
    type: "Supply Chain Analytics",
    categories: ["experimental"],
    tech: ["Not yet decided in the repo"],
    problem:
      "Disruptions in one part of a supply chain can ripple into others.",
    solution:
      "A concept for a supply chain ripple effect predictor. The repo currently holds only a one-line README.",
    nodes: ["Disruption", "Supply graph", "Ripple prediction", "Impact report"],
    color: "#38bdf8",
    githubUrl: "https://github.com/parthpetkar24/AtmoGraph",
  },
    {
    id: "GA-12",
    name: "TEDxPCU Website",
    type: "Event Website",
    categories: ["featured", "web_full_stack"],
    tech: ["React 19", "TypeScript", "Vite", "Tailwind CSS v4", "GSAP", "Framer Motion", "Lenis", "tsParticles"],
    problem:
      "A TEDx event needs one engaging place to present its theme, speakers and team, and to direct visitors to tickets and applications.",
    solution:
      "A responsive, animation-rich event website for TEDxPCU. It introduces the theme through an interactive reveal, showcases speakers and organisers, and links out to external forms and ticketing.",
    nodes: ["Landing", "Theme reveal", "Speakers", "Team", "Apply / Partner / Tickets"],
    color: "#ff708f",
    githubUrl: "https://github.com/parthpetkar24/TedXPCU_Website",
    liveDemoUrl: "https://pcu.edu.in/tedxpcu",
  },
  {
    id: "GA-13",
    name: "IEEE IM3-2027 Conference Website",
    type: "Conference Website",
    categories: ["web_full_stack"],
    tech: ["React 19", "TypeScript", "Vite", "Tailwind CSS v4", "Motion", "OGL"],
    problem:
      "Authors and delegates of an international conference need clear, central information on tracks, deadlines, fees and committees.",
    solution:
      "A multi-page website for the IEEE International Master-Mind Meet 2027 (6–8 May 2027, PCU Pune). It organises the call for papers, important dates, registration tariffs and leadership details into easy-to-navigate pages.",
    nodes: ["Home", "Tracks and call for papers", "Important dates", "Registration", "Committees"],
    color: "#a78bfa",
    githubUrl: "https://github.com/codewithmoru/Pcu-Conference/tree/main/IM3_Website",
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
