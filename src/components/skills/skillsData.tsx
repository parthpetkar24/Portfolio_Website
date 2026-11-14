import React from "react";

export interface ProjectReference {
  id: string;
  name: string;
  role: string;
  summary: string;
}

export interface TechnologyItem {
  id: string;
  name: string;
  shortName: string;
  disciplineId: string;
  disciplineName: string;
  category: string;
  color: string;
  starWarsLore: string;
  description: string;
  applications: string[];
  projects: ProjectReference[];
  icon: (color?: string) => React.ReactNode;
}

export interface Discipline {
  id: string;
  number: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  loreSubtitle: string;
  accentColor: string;
  technologies: TechnologyItem[];
}

export const disciplinesData: Discipline[] = [
  {
    id: "the-force",
    number: "01",
    code: "FORCE // CORE",
    title: "THE FORCE",
    subtitle: "Programming Languages",
    loreSubtitle: "LIGHTSABER CALIBRATION CHAMBER",
    description:
      "Foundational languages that channel pure computational logic into high-performance algorithms, systems, and intelligence engines.",
    accentColor: "#22c55e",
    technologies: [
      {
        id: "python",
        name: "Python",
        shortName: "PY",
        disciplineId: "the-force",
        disciplineName: "THE FORCE",
        category: "Programming Language",
        color: "#22c55e",
        starWarsLore: "JEDI CONSULAR EMERALD BLADE",
        description:
          "The core lingua franca of modern artificial intelligence, deep learning, statistical modeling, and microservice engineering.",
        applications: [
          "Deep learning model architectures with PyTorch & Librosa",
          "Multiple linear regression and classification with Scikit-learn",
          "Automated CLI systems with persistent CSV processing and Pandas",
          "REST API microservices with FastAPI and Django",
        ],
        projects: [
          {
            id: "GA-01",
            name: "Library Management System",
            role: "Backend & CLI Architect",
            summary: "Command-line book inventory and borrower ledger with persistent CSV transactions and error handling.",
          },
          {
            id: "tl-01",
            name: "AcousticSpace Deepfake Forensics",
            role: "Data Science & ML Intern",
            summary: "Audio deepfake detection model leveraging spectral feature extraction and AST transformer architectures.",
          },
          {
            id: "tl-02",
            name: "SkinSenseAI Clinical Platform",
            role: "Student Researcher",
            summary: "Dual-modal diagnostic system combining PyTorch computer vision with tabular gradient boosting.",
          },
        ],
        icon: (color = "#22c55e") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 2c-3.5 0-6 1.5-6 4v2h6v2H5c-2.5 0-4 2.5-4 6s1.5 6 4 6h2v-3c0-2.5 2-4 4.5-4H15c2 0 3-1.5 3-3V6c0-2.5-2.5-4-6-4Zm-2 3a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" fill={color} fillOpacity="0.85" stroke="none" />
            <path d="M12 22c3.5 0 6-1.5 6-4v-2h-6v-2h7c2.5 0 4-2.5 4-6s-1.5-6-4-6h-2v3c0 2.5-2 4-4.5 4H9c-2 0-3 1.5-3 3v4c0 2.5 2.5 4 6 4Zm2-3a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" fill={color} fillOpacity="0.45" stroke="none" />
          </svg>
        ),
      },
      {
        id: "cpp",
        name: "C++",
        shortName: "C++",
        disciplineId: "the-force",
        disciplineName: "THE FORCE",
        category: "Programming Language",
        color: "#00e5ff",
        starWarsLore: "JEDI GUARDIAN CERULEAN BLADE",
        description:
          "High-performance, resource-constrained systems programming with strong object-oriented principles, low-level memory control, and algorithmic speed.",
        applications: [
          "Data Structures & Algorithms (Trees, Graphs, Heaps, Dynamic Programming)",
          "Object-Oriented Programming (Polymorphism, Inheritance, Encapsulation)",
          "Low-latency computing and deterministic memory management",
          "Competitive algorithmic problem solving",
        ],
        projects: [
          {
            id: "acad-01",
            name: "PCU Computer Science Engineering Core",
            role: "Academic Distinction",
            summary: "Advanced implementations of linear and non-linear data structures, asymptotic complexity analysis, and algorithms.",
          },
        ],
        icon: (color = "#00e5ff") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="2">
            <path d="M10 6.5A5.5 5.5 0 1 0 10 17.5" strokeLinecap="round" />
            <path d="M15 10v4M13 12h4" strokeLinecap="round" />
            <path d="M20 10v4M18 12h4" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: "java",
        name: "Java",
        shortName: "JV",
        disciplineId: "the-force",
        disciplineName: "THE FORCE",
        category: "Programming Language",
        color: "#a855f7",
        starWarsLore: "JEDI SENTINEL AMETHYST BLADE",
        description:
          "Enterprise object-oriented engineering with cross-platform byte-code execution, robust type systems, and multithreaded architecture.",
        applications: [
          "Object-oriented software foundations and design patterns",
          "Modular application development with encapsulation and interfaces",
          "Concurrent task execution and garbage-collected memory management",
        ],
        projects: [
          {
            id: "acad-02",
            name: "OOP & Architectural Systems",
            role: "Developer",
            summary: "Class hierarchy modeling, exception handling frameworks, and structured application foundations.",
          },
        ],
        icon: (color = "#a855f7") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="1.8">
            <path d="M5 19c3 1 11 1 14 0M6 16c2.5.8 9.5.8 12 0M8 13c1.8.6 6.2.6 8 0" strokeLinecap="round" />
            <path d="M13 3c-1.5 2.5-3 4-2 6 1.5 3 4 3 2 6" strokeLinecap="round" />
            <path d="M16 4c-1 2-2 3-1 4.5 1 2 2.5 2 1.5 4.5" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: "c-lang",
        name: "C",
        shortName: "C",
        disciplineId: "the-force",
        disciplineName: "THE FORCE",
        category: "Programming Language",
        color: "#eab308",
        starWarsLore: "TEMPLE GUARD AMBER BLADE",
        description:
          "The bedrock of modern computing: procedural architecture, direct pointer arithmetic, stack-heap memory layout, and systems programming.",
        applications: [
          "Procedural programming foundations and structured control flow",
          "Memory allocation, pointers, and memory-mapped buffers",
          "Hardware-adjacent algorithms and mathematical compute loops",
        ],
        projects: [
          {
            id: "tl-05",
            name: "Procedural Computing & Foundations",
            role: "STEM Scholar",
            summary: "Fundamental procedural programming, bitwise logic, and mathematical algorithms during Higher Secondary Science distinction.",
          },
        ],
        icon: (color = "#eab308") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="2">
            <path d="M16 6a7 7 0 1 0 0 12" strokeLinecap="round" />
            <circle cx="12" cy="12" r="2" fill={color} stroke="none" />
          </svg>
        ),
      },
      {
        id: "javascript",
        name: "JavaScript",
        shortName: "JS",
        disciplineId: "the-force",
        disciplineName: "THE FORCE",
        category: "Programming Language",
        color: "#f59e0b",
        starWarsLore: "JEDI SENTINEL PLASMA BLADE",
        description:
          "Event-driven asynchronous language driving interactive client-side web interfaces, reactive dashboards, and dynamic data visualizations.",
        applications: [
          "Asynchronous event-loop workflows and Promise orchestration",
          "DOM manipulation, custom cursor physics, and audio synthesized interfaces",
          "WebSocket telemetry client integration and responsive UI states",
        ],
        projects: [
          {
            id: "tl-03",
            name: "QueryForge Interactive Console",
            role: "Frontend AI Lead",
            summary: "Engineered responsive query diagnostics interface displaying explain plans and real-time execution graphs.",
          },
          {
            id: "port-01",
            name: "Galactic Archives Star Wars Portfolio",
            role: "Lead Architect",
            summary: "Full interactive portfolio with 3D tilt tracking, audio synthesizers, holographic neural networks, and lightsaber mechanics.",
          },
        ],
        icon: (color = "#f59e0b") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="3" stroke={color} />
            <path d="M8 13v4c0 1-1 1-2 1M14 13c1 0 2 .5 2 1.5s-1 1.5-2 1.5c-1 0-2 .5-2 1.5s1 1.5 2 1.5 2-.5 2-1" strokeLinecap="round" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "force-mastery",
    number: "02",
    code: "NEURAL // MATRIX",
    title: "FORCE MASTERY",
    subtitle: "AI & Machine Learning",
    loreSubtitle: "HOLOGRAPHIC SYNAPTIC NEXUS",
    description:
      "Advanced neural networks, deep learning architectures, computer vision classifiers, and predictive intelligence that learn directly from complex data.",
    accentColor: "#38bdf8",
    technologies: [
      {
        id: "pytorch",
        name: "PyTorch",
        shortName: "TORCH",
        disciplineId: "force-mastery",
        disciplineName: "FORCE MASTERY",
        category: "Deep Learning Framework",
        color: "#f97316",
        starWarsLore: "SYNAPTIC TENSOR CORE",
        description:
          "Dynamic autograd tensor computation framework powering modern deep neural networks, transfer learning, and production inference pipelines.",
        applications: [
          "Audio Spectrogram Transformer (AST) deepfake detection in AcousticSpace",
          "EfficientNet-B3 convolutional vision models for skin lesion classification",
          "Custom neural loss functions, backpropagation tuning, and GPU tensors",
        ],
        projects: [
          {
            id: "tl-01",
            name: "AcousticSpace Audio Forensics",
            role: "ML Intern",
            summary: "Trained AST deep learning model with PyTorch and Librosa spectral features to detect synthetic voice clones.",
          },
          {
            id: "tl-02",
            name: "SkinSenseAI Vision Classifier",
            role: "Student Researcher",
            summary: "Trained deep vision model achieving 85.75% validation accuracy across 7 clinical dermatological classes.",
          },
        ],
        icon: (color = "#f97316") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="1.8">
            <path d="M12 2l4 4-2.5 2.5-4-4L12 2Z" fill={color} fillOpacity="0.8" />
            <circle cx="16" cy="8" r="1.5" fill={color} />
            <path d="M8 8a6 6 0 1 0 8 8" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: "scikit-learn",
        name: "Scikit-learn",
        shortName: "SKL",
        disciplineId: "force-mastery",
        disciplineName: "FORCE MASTERY",
        category: "Machine Learning Framework",
        color: "#38bdf8",
        starWarsLore: "PREDICTIVE ALGORITHMIC ARRAY",
        description:
          "Industry standard Python library for statistical machine learning, classical regression, multi-class classification, and feature engineering.",
        applications: [
          "Multiple linear regression with feature scaling, correlation analysis, and R² evaluation",
          "Logistic regression with confusion matrix diagnostics for botanical classification",
          "Cross-validation, train-test splitting, standardization, and outlier pruning",
        ],
        projects: [
          {
            id: "GA-02",
            name: "Iris Flower Classification",
            role: "ML Engineer",
            summary: "Implemented Logistic Regression pipeline with feature correlation, visual pair plots, and evaluation metrics.",
          },
          {
            id: "GA-03",
            name: "Salary Prediction Pipeline",
            role: "ML Engineer",
            summary: "Engineered Multiple Linear Regression model with feature standardization, evaluated with MAE, MSE, and R².",
          },
          {
            id: "GA-04",
            name: "Car Price Regression Engine",
            role: "ML Engineer",
            summary: "Built predictive pricing model applying multi-feature selection, normalization, and error minimization.",
          },
        ],
        icon: (color = "#38bdf8") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="2">
            <circle cx="7" cy="12" r="4" strokeLinecap="round" />
            <circle cx="17" cy="12" r="4" strokeLinecap="round" />
            <path d="M11 9l2 6M13 9l-2 6" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: "computer-vision",
        name: "Computer Vision",
        shortName: "CV",
        disciplineId: "force-mastery",
        disciplineName: "FORCE MASTERY",
        category: "AI Domain",
        color: "#60a5fa",
        starWarsLore: "HOLOGRAPHIC OPTICAL SENSOR",
        description:
          "Extracting spatial feature hierarchies and diagnostic patterns from high-resolution imagery using modern deep convolutional networks.",
        applications: [
          "Transfer learning with EfficientNet and ResNet backbones",
          "Data augmentation (rotations, color jitter, affine transforms) for class imbalance",
          "Visual attention maps and clinical diagnostic feature identification",
        ],
        projects: [
          {
            id: "tl-02",
            name: "SkinSenseAI Visual Diagnostic",
            role: "Researcher",
            summary: "Classified dermatological lesions across 7 disease categories using fine-tuned EfficientNet-B3 architectures.",
          },
        ],
        icon: (color = "#60a5fa") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="2">
            <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z" strokeLinecap="round" />
            <circle cx="12" cy="12" r="3" fill={color} fillOpacity="0.4" />
          </svg>
        ),
      },
      {
        id: "nlp-llms",
        name: "NLP & LLM Systems",
        shortName: "LLM",
        disciplineId: "force-mastery",
        disciplineName: "FORCE MASTERY",
        category: "AI Domain",
        color: "#a78bfa",
        starWarsLore: "GALACTIC TRANSLATOR MATRIX",
        description:
          "Conversational reasoning systems combining Large Language Models, Retrieval-Augmented Generation (RAG), and agentic workflows.",
        applications: [
          "Retrieval-Augmented Generation (RAG) with vector databases and semantic search",
          "Agentic multi-step reasoning workflows with LangGraph and Gemini APIs",
          "Context injection and medical knowledge conversational assistants",
        ],
        projects: [
          {
            id: "tl-02",
            name: "SkinSenseAI Conversational Assistant",
            role: "Lead Developer",
            summary: "Integrated LangChain and Groq LLMs backed by pgvector semantic retrieval for clinical question answering.",
          },
          {
            id: "tl-03",
            name: "QueryForge Autonomous Agent",
            role: "AI Lead",
            summary: "Designed agentic SQL diagnostic loops using Gemini and LangGraph state machines to detect query bottlenecks.",
          },
        ],
        icon: (color = "#a78bfa") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="1.8">
            <rect x="3" y="4" width="18" height="13" rx="2" />
            <path d="M8 17v4l4-4h6a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h4Z" />
            <path d="M7 9h6M7 12h4" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: "gnn",
        name: "Graph Neural Networks",
        shortName: "GNN",
        disciplineId: "force-mastery",
        disciplineName: "FORCE MASTERY",
        category: "Advanced Deep Learning",
        color: "#34d399",
        starWarsLore: "GALACTIC TOPOLOGY ROUTING CORE",
        description:
          "Graph representation learning that passes neural messages along non-Euclidean graph topologies to predict node, edge, and system states.",
        applications: [
          "Graph convolution networks (GCNs) and Graph Attention Networks (GAT)",
          "Supply chain disruption forecasting and critical vulnerability path detection",
          "Neo4j graph property extraction mapped into dense vector embeddings",
        ],
        projects: [
          {
            id: "tl-01",
            name: "Supply Chain Disruption Forecasting",
            role: "ML Intern · Infotact",
            summary: "Engineered real-time graph intelligence pipeline connecting Neo4j graph nodes and GNN embeddings.",
          },
        ],
        icon: (color = "#34d399") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="1.8">
            <circle cx="6" cy="6" r="3" fill={color} fillOpacity="0.5" />
            <circle cx="18" cy="6" r="3" fill={color} fillOpacity="0.5" />
            <circle cx="12" cy="18" r="3" fill={color} fillOpacity="0.5" />
            <path d="M8.5 7.5l7 0M7.5 8.5l3.5 7M16.5 8.5l-3.5 7" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: "eval-metrics",
        name: "Model Evaluation & Preprocessing",
        shortName: "EVAL",
        disciplineId: "force-mastery",
        disciplineName: "FORCE MASTERY",
        category: "ML Engineering",
        color: "#fbbf24",
        starWarsLore: "HOLOCRON TELEMETRY VERIFIER",
        description:
          "Rigorous validation methods to guarantee model generalization, prevent data leakage, and ensure accurate error quantification.",
        applications: [
          "Regression metrics: Mean Absolute Error (MAE), Mean Squared Error (MSE), R² score",
          "Classification diagnostics: Confusion matrices, Precision, Recall, F1, ROC-AUC",
          "Feature selection, scaling (StandardScaler, MinMaxScaler), and train-test partitioning",
        ],
        projects: [
          {
            id: "GA-03",
            name: "Salary & Car Price Benchmarking",
            role: "ML Engineer",
            summary: "Formulated rigorous evaluation pipelines measuring MAE and R² variance across regression models.",
          },
          {
            id: "tl-02",
            name: "Clinical Diagnostic Accuracy Audit",
            role: "Researcher",
            summary: "Achieved 93.42% diagnostic accuracy across 24 symptoms using gradient-boosted tabular pipelines.",
          },
        ],
        icon: (color = "#fbbf24") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="2">
            <path d="M4 19h16M7 15l4-5 4 3 5-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "droid-engineering",
    number: "03",
    code: "DROID // DEV",
    title: "DROID ENGINEERING",
    subtitle: "Software Development",
    loreSubtitle: "ASTROMECH WORKSTATION BLUEPRINT",
    description:
      "Modern web architecture, client-side rendering engines, asynchronous backend services, and real-time communication protocols.",
    accentColor: "#00e5ff",
    technologies: [
      {
        id: "react",
        name: "React 19",
        shortName: "RCT",
        disciplineId: "droid-engineering",
        disciplineName: "DROID ENGINEERING",
        category: "Frontend Architecture",
        color: "#00e5ff",
        starWarsLore: "PRIMARY OPTICAL DOME & HUD",
        description:
          "Component-driven reactive user interface architecture with optimized virtual DOM reconciliation, concurrent hooks, and modular UI trees.",
        applications: [
          "Reactive UI dashboards with real-time state synchronization",
          "Custom canvas/SVG rendering pipelines and interactive physics components",
          "Modular architectural state machines with hooks and custom refs",
        ],
        projects: [
          {
            id: "tl-01",
            name: "AcousticSpace Live Telemetry Dashboard",
            role: "Full-Stack ML Intern",
            summary: "Built reactive explorer dashboard in React rendering spectral audio heatmaps and classification confidence meters.",
          },
          {
            id: "port-01",
            name: "Star Wars Galactic Archives UI",
            role: "Lead Architect",
            summary: "Engineered high-performance portfolio featuring 3D perspective tilts, custom audio synthesizers, and Jedi training chambers.",
          },
        ],
        icon: (color = "#00e5ff") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="1.8">
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)" />
            <circle cx="12" cy="12" r="2" fill={color} />
          </svg>
        ),
      },
      {
        id: "typescript",
        name: "TypeScript",
        shortName: "TS",
        disciplineId: "droid-engineering",
        disciplineName: "DROID ENGINEERING",
        category: "Frontend Architecture",
        color: "#3b82f6",
        starWarsLore: "LOGIC COMPILER CO-PROCESSOR",
        description:
          "Strict structural type system enhancing JavaScript with compile-time type safety, automated refactoring, and deterministic contracts.",
        applications: [
          "Zero runtime type regressions with interfaces and discriminated unions",
          "Strongly-typed API response envelopes and state modeling",
          "Full-stack contract sharing between backend endpoints and client views",
        ],
        projects: [
          {
            id: "port-01",
            name: "Galactic Archives Engineering",
            role: "Architect",
            summary: "Enforced strict TypeScript typing across all portfolio subsystems, navigation state, and timeline data structures.",
          },
        ],
        icon: (color = "#3b82f6") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="3" stroke={color} />
            <path d="M8 8h4M10 8v8M15 11c1-1 3 0 2 2s-3 1-2 3h3" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: "django",
        name: "Django & DRF",
        shortName: "DJ",
        disciplineId: "droid-engineering",
        disciplineName: "DROID ENGINEERING",
        category: "Backend Framework",
        color: "#10b981",
        starWarsLore: "CENTRAL CHASSIS POWER CORE",
        description:
          "High-level Python web framework encouraging clean design, battery-included ORM security, authentication, and RESTful APIs.",
        applications: [
          "RESTful web APIs with Django REST Framework serializers and viewsets",
          "Database abstraction with Django ORM, migrations, and relationship models",
          "Role-based access control, session management, and CSRF protection",
        ],
        projects: [
          {
            id: "tl-04",
            name: "University Enterprise Engineering",
            role: "Backend Lead",
            summary: "Developed robust backend database applications with relational schemas, input validation, and secure authentication.",
          },
        ],
        icon: (color = "#10b981") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="2">
            <rect x="4" y="4" width="16" height="16" rx="3" />
            <path d="M9 8v8M9 16c2 0 3-1 3-3V8" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: "fastapi",
        name: "FastAPI",
        shortName: "FST",
        disciplineId: "droid-engineering",
        disciplineName: "DROID ENGINEERING",
        category: "Backend Framework",
        color: "#06b6d4",
        starWarsLore: "SUB-LIGHT INFERENCE ENGINE",
        description:
          "Modern high-performance asynchronous API framework built on Starlette and Pydantic, ideal for serving live machine learning inference.",
        applications: [
          "Asynchronous non-blocking endpoints for deep learning model predictions",
          "Pydantic data validation with automatic OpenAPI schema documentation",
          "Low-latency JSON payloads and WebSocket integration",
        ],
        projects: [
          {
            id: "tl-01",
            name: "AcousticSpace Real-Time Inference Microservice",
            role: "ML Intern",
            summary: "Exposed audio classification pipeline over high-throughput FastAPI endpoints, streaming predictions in under 120ms.",
          },
          {
            id: "tl-02",
            name: "SkinSenseAI Diagnostic API",
            role: "Developer",
            summary: "Served dual-modal computer vision and tabular diagnostic models via async FastAPI backend.",
          },
        ],
        icon: (color = "#06b6d4") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <path d="M13 6l-5 7h5l-1 5 6-7h-5l1-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        id: "websockets",
        name: "WebSockets & Real-Time APIs",
        shortName: "WS",
        disciplineId: "droid-engineering",
        disciplineName: "DROID ENGINEERING",
        category: "Protocols & Networking",
        color: "#8b5cf6",
        starWarsLore: "COMMS TRANSCEIVER COMM-LINK",
        description:
          "Full-duplex persistent communication channels over a single TCP connection, streaming continuous telemetry and updates with minimal latency.",
        applications: [
          "Bidirectional real-time telemetry streaming from server to client",
          "Live event broadcasting for machine learning pipeline progress",
          "Sub-millisecond data pushes without HTTP polling overhead",
        ],
        projects: [
          {
            id: "tl-01",
            name: "AcousticSpace Live Telemetry",
            role: "Engineer",
            summary: "Maintained WebSocket streams updating client UI with real-time confidence scores during continuous audio monitoring.",
          },
        ],
        icon: (color = "#8b5cf6") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="1.8">
            <path d="M4 11a8 8 0 0 1 16 0M7 14a5 5 0 0 1 10 0M10 17a2 2 0 0 1 4 0" strokeLinecap="round" />
            <circle cx="12" cy="20" r="1" fill={color} />
          </svg>
        ),
      },
      {
        id: "html-css",
        name: "HTML5 & Tailwind CSS",
        shortName: "HTML",
        disciplineId: "droid-engineering",
        disciplineName: "DROID ENGINEERING",
        category: "Frontend Styling & Semantics",
        color: "#ec4899",
        starWarsLore: "HULL PLATING & CYBERNETIC ARMOUR",
        description:
          "Semantic document structuring coupled with utility-first modern CSS engines for responsive, GPU-accelerated cybernetic design systems.",
        applications: [
          "Accessible semantic layouts (ARIA attributes, keyboard navigation)",
          "GPU-composited CSS keyframe animations with hardware layer isolation",
          "Responsive multi-device viewport design (Desktop, Tablet, Mobile)",
        ],
        projects: [
          {
            id: "port-01",
            name: "Star Wars Jedi Portfolio Theme",
            role: "Designer & Engineer",
            summary: "Crafted responsive Star Wars themed styling, lightsaber glow shaders, and interactive terminal consoles.",
          },
        ],
        icon: (color = "#ec4899") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="2">
            <path d="M4 3l1.5 15L12 21l6.5-3L20 3H4Z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 8h8M8 12h7l-.5 4-2.5 1-2.5-1-.2-2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "galactic-engineering",
    number: "04",
    code: "GALAXY // INFRA",
    title: "GALACTIC ENGINEERING",
    subtitle: "Databases & Infrastructure",
    loreSubtitle: "STAR DESTROYER COMMAND BRIDGE",
    description:
      "Enterprise relational data vaults, graph relationship topologies, high-speed memory caches, and containerized deployment pipelines.",
    accentColor: "#6366f1",
    technologies: [
      {
        id: "postgresql",
        name: "PostgreSQL",
        shortName: "PG",
        disciplineId: "galactic-engineering",
        disciplineName: "GALACTIC ENGINEERING",
        category: "Relational Database",
        color: "#3b82f6",
        starWarsLore: "PRIMARY HYPERDRIVE DATA VAULT",
        description:
          "Advanced open-source relational database supporting ACID transactions, complex SQL queries, JSONB documents, and vector similarity via pgvector.",
        applications: [
          "Vector embeddings storage and cosine similarity search using pgvector extension",
          "Complex relational joins, indexes (B-Tree, GIN, HNSW), and stored procedures",
          "ACID compliance and transaction isolation for mission-critical records",
        ],
        projects: [
          {
            id: "tl-02",
            name: "SkinSenseAI Semantic Knowledge Store",
            role: "Database Engineer",
            summary: "Implemented PostgreSQL database with pgvector to index and query medical knowledge embeddings for RAG retrieval.",
          },
          {
            id: "tl-03",
            name: "QueryForge Telemetry Analysis",
            role: "Lead",
            summary: "Constructed database query analyzer pooling PostgreSQL telemetry for performance audit.",
          },
        ],
        icon: (color = "#3b82f6") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="1.8">
            <ellipse cx="12" cy="7" rx="8" ry="3" />
            <path d="M4 7v6c0 1.66 3.58 3 8 3s8-1.34 8-3V7M4 13v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
          </svg>
        ),
      },
      {
        id: "mysql",
        name: "MySQL",
        shortName: "MY",
        disciplineId: "galactic-engineering",
        disciplineName: "GALACTIC ENGINEERING",
        category: "Relational Database",
        color: "#0284c7",
        starWarsLore: "FLEET ARCHIVE REGISTRY",
        description:
          "High-performance open-source relational database management system powering web backends with fast reads and proven reliability.",
        applications: [
          "Relational schema architecture and normalized table relationships",
          "Query optimization, index strategies, and execution explain plans",
          "Integration with Python ORMs and backend data services",
        ],
        projects: [
          {
            id: "tl-03",
            name: "QueryForge Multi-DB Diagnostic Core",
            role: "Developer",
            summary: "Integrated MySQL connection pools into QueryForge to inspect query parse trees and index usage.",
          },
        ],
        icon: (color = "#0284c7") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="2">
            <ellipse cx="12" cy="6" rx="8" ry="3" />
            <path d="M4 6v5c0 1.66 3.58 3 8 3s8-1.34 8-3V6M4 11v5c0 1.66 3.58 3 8 3s8-1.34 8-3v-5" />
          </svg>
        ),
      },
      {
        id: "neo4j",
        name: "Neo4j",
        shortName: "N4J",
        disciplineId: "galactic-engineering",
        disciplineName: "GALACTIC ENGINEERING",
        category: "Graph Database",
        color: "#00b4d8",
        starWarsLore: "HYPERSPACE ROUTING GRAPH",
        description:
          "Native graph database storing interconnected entities as nodes and relationships, queried natively using the declarative Cypher language.",
        applications: [
          "Complex network modeling with nodes, labels, and typed directed edges",
          "Cypher graph traversal for pathfinding and shortest path identification",
          "Graph embedding integration with Graph Neural Networks for prediction",
        ],
        projects: [
          {
            id: "tl-01",
            name: "Supply Chain Disruption Forecasting",
            role: "ML Intern · Infotact",
            summary: "Constructed Neo4j graph of multi-tier supplier dependencies to uncover systemic single points of failure.",
          },
        ],
        icon: (color = "#00b4d8") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="2">
            <circle cx="6" cy="12" r="3" fill={color} fillOpacity="0.4" />
            <circle cx="18" cy="6" r="3" fill={color} fillOpacity="0.4" />
            <circle cx="18" cy="18" r="3" fill={color} fillOpacity="0.4" />
            <path d="M8.5 10.5l7-3.5M8.5 13.5l7 3.5" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: "redis",
        name: "Redis",
        shortName: "RDS",
        disciplineId: "galactic-engineering",
        disciplineName: "GALACTIC ENGINEERING",
        category: "In-Memory Cache & Store",
        color: "#ef4444",
        starWarsLore: "SUB-LIGHT PLASMA BOOSTER",
        description:
          "In-memory data structure store used as a distributed cache, message broker, and fast key-value database for sub-millisecond lookups.",
        applications: [
          "Sub-millisecond query result caching and rate limiting",
          "Session state storage and distributed locks",
          "Pub/Sub messaging channels for real-time notifications",
        ],
        projects: [
          {
            id: "tl-03",
            name: "QueryForge Diagnostic Cache Layer",
            role: "Backend Lead",
            summary: "Implemented Redis caching layer across database connection telemetry pools, slashing repeated query latency by 42%.",
          },
        ],
        icon: (color = "#ef4444") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="2">
            <path d="M3 8l9-4 9 4-9 4-9-4Z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M3 12l9 4 9-4M3 16l9 4 9-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        id: "git-github",
        name: "Git & GitHub",
        shortName: "GIT",
        disciplineId: "galactic-engineering",
        disciplineName: "GALACTIC ENGINEERING",
        category: "DevOps & Version Control",
        color: "#f97316",
        starWarsLore: "IMPERIAL COMM-LINK VAULT",
        description:
          "Distributed version control and collaborative cloud development platform managing branching strategies, code reviews, and releases.",
        applications: [
          "Git branch strategies (feature branching, pull requests, semantic tags)",
          "Commit hygiene, merge conflict resolution, and history rebasing",
          "Collaborative code reviews, issue tracking, and CI/CD automation",
        ],
        projects: [
          {
            id: "all-01",
            name: "Production AI & Open Source Codebases",
            role: "Repository Maintainer",
            summary: "Maintains structured Git workflows, version tags, and documentation across all open engineering repositories.",
          },
        ],
        icon: (color = "#f97316") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="1.8">
            <circle cx="6" cy="6" r="3" fill={color} fillOpacity="0.4" />
            <circle cx="18" cy="18" r="3" fill={color} fillOpacity="0.4" />
            <circle cx="6" cy="18" r="3" fill={color} fillOpacity="0.4" />
            <path d="M6 9v6M9 6h6a3 3 0 0 1 3 3v6" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: "pandas",
        name: "Pandas & CSV Pipelines",
        shortName: "PD",
        disciplineId: "galactic-engineering",
        disciplineName: "GALACTIC ENGINEERING",
        category: "Data Processing Engine",
        color: "#14b8a6",
        starWarsLore: "GALACTIC SURVEY TELEMETRY",
        description:
          "High-performance tabular data manipulation library providing DataFrames for ETL pipelines, filtering, aggregation, and persistent data storage.",
        applications: [
          "ETL data ingestion, schema validation, and missing value imputation",
          "Grouping, multi-index aggregation, and tabular pivot analysis",
          "Persistent CSV read-write loops with transactional state tracking",
        ],
        projects: [
          {
            id: "GA-01",
            name: "Library Management System",
            role: "Developer",
            summary: "Engineered persistent tabular storage engine in Python using Pandas for book cataloging and user activity tracking.",
          },
          {
            id: "GA-03",
            name: "Predictive Dataset Preprocessing",
            role: "ML Engineer",
            summary: "Processed and transformed multi-feature datasets for salary and vehicle price prediction models.",
          },
        ],
        icon: (color = "#14b8a6") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="2">
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <path d="M4 10h16M10 4v16" strokeLinecap="round" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "mandalorian-armoury",
    number: "05",
    code: "ARMOURY // BESKAR",
    title: "MANDALORIAN ARMOURY",
    subtitle: "Tools & Development Workflow",
    loreSubtitle: "BESKAR WEAPON & EQUIPMENT RACK",
    description:
      "Precision developer tools, cloud machine learning workbenches, terminal virtualization, and diagnostic instruments forged for high-velocity engineering.",
    accentColor: "#f59e0b",
    technologies: [
      {
        id: "vscode",
        name: "VS Code",
        shortName: "VSC",
        disciplineId: "mandalorian-armoury",
        disciplineName: "MANDALORIAN ARMOURY",
        category: "Development Cockpit",
        color: "#0284c7",
        starWarsLore: "BESKAR HELMET HEADS-UP DISPLAY",
        description:
          "Primary integrated development environment configured with language servers, interactive debugging, linting, and Git management.",
        applications: [
          "Full-stack Python, C++, and TypeScript development with intelligent autocomplete",
          "Integrated multi-process terminal orchestration and virtual environments",
          "Visual debugging with breakpoints, call stacks, and watch expressions",
        ],
        projects: [
          {
            id: "all-02",
            name: "Primary Engineering Cockpit",
            role: "Lead Engineer",
            summary: "Daily engineering hub utilized for building all portfolio machine learning models, web services, and CLI tools.",
          },
        ],
        icon: (color = "#0284c7") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="1.8">
            <path d="M4 8l10-6 6 3-10 7L4 8Z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4 16l10 6 6-3-10-7L4 16Z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 12l10-7v14L10 12Z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        id: "google-colab",
        name: "Google Colab",
        shortName: "COLAB",
        disciplineId: "mandalorian-armoury",
        disciplineName: "MANDALORIAN ARMOURY",
        category: "Cloud Experimentation",
        color: "#f59e0b",
        starWarsLore: "GAUNTLET ACCELERATOR CORE",
        description:
          "Hosted cloud Jupyter notebook environment providing GPU acceleration for training deep neural networks and rapid prototyping.",
        applications: [
          "Cloud GPU model training for computer vision and audio spectrogram transformers",
          "Rapid iterative ML experimentation with live matplotlib / seaborn visualization",
          "Dataset sharing, model checkpointing, and experimental reproducibility",
        ],
        projects: [
          {
            id: "tl-02",
            name: "SkinSenseAI Deep Vision Prototyping",
            role: "Researcher",
            summary: "Conducted GPU-accelerated transfer learning iterations with EfficientNet architectures.",
          },
          {
            id: "tl-01",
            name: "AcousticSpace Audio Classifier Training",
            role: "ML Intern",
            summary: "Trained transformer audio models using cloud GPU runtime and spectral data transforms.",
          },
        ],
        icon: (color = "#f59e0b") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="2">
            <circle cx="8" cy="12" r="5" />
            <circle cx="16" cy="12" r="5" />
          </svg>
        ),
      },
      {
        id: "jupyter",
        name: "Jupyter Notebooks",
        shortName: "JUP",
        disciplineId: "mandalorian-armoury",
        disciplineName: "MANDALORIAN ARMOURY",
        category: "Data Science Workbench",
        color: "#ea580c",
        starWarsLore: "VAMBRACE SCHEMATIC ANALYZER",
        description:
          "Interactive literate computational environment combining live execution cells, markdown documentation, and inline visualizations.",
        applications: [
          "Exploratory Data Analysis (EDA) with statistical profiling",
          "Feature correlation heatmaps and distribution plot inspections",
          "Step-by-step model training diagnostics and evaluation curves",
        ],
        projects: [
          {
            id: "GA-02",
            name: "Iris & Regression Exploratory Workbooks",
            role: "ML Developer",
            summary: "Documented complete ML experimentation workflows with Seaborn and Matplotlib visualization plots.",
          },
        ],
        icon: (color = "#ea580c") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="1.8">
            <circle cx="12" cy="12" r="3" fill={color} />
            <path d="M5 8c2-3 12-3 14 0M5 16c2 3 12 3 14 0" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: "linux-bash",
        name: "Linux & Terminal",
        shortName: "BASH",
        disciplineId: "mandalorian-armoury",
        disciplineName: "MANDALORIAN ARMOURY",
        category: "Systems & Scripting",
        color: "#10b981",
        starWarsLore: "MANDALORIAN JETPACK PROPULSION",
        description:
          "Unix shell command-line environments, process management, shell scripting, and automation pipelines for reproducible deployments.",
        applications: [
          "Shell scripting for dataset preparation, environment automation, and builds",
          "Process monitoring, background daemon management, and SSH telemetry",
          "File system permissions, pipeline piping, and text stream manipulation",
        ],
        projects: [
          {
            id: "GA-01",
            name: "CLI Systems & Pipeline Automation",
            role: "Developer",
            summary: "Authored interactive command-line interfaces and procedural shell scripts for data pipelines.",
          },
        ],
        icon: (color = "#10b981") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="2">
            <path d="M4 17l6-5-6-5M12 19h8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        id: "github-desktop",
        name: "GitHub Desktop & Git CLI",
        shortName: "GHD",
        disciplineId: "mandalorian-armoury",
        disciplineName: "MANDALORIAN ARMOURY",
        category: "Workflow Utility",
        color: "#a855f7",
        starWarsLore: "TACTICAL TARGETING RETICLE",
        description:
          "Visual Git workflow client streamlining branch management, staging hunks, synchronizing remotes, and reviewing pull request diffs.",
        applications: [
          "Visual hunk staging and atomic commit construction",
          "Branch switching, stash management, and remote synchronization",
          "Rapid conflict inspection and timeline auditing",
        ],
        projects: [
          {
            id: "all-03",
            name: "Daily Collaborative Workflow",
            role: "Engineer",
            summary: "Used across all research and software engineering repositories for disciplined version tracking.",
          },
        ],
        icon: (color = "#a855f7") => (
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={color} strokeWidth="1.8">
            <rect x="3" y="3" width="18" height="18" rx="4" />
            <circle cx="12" cy="12" r="3" fill={color} fillOpacity="0.5" />
            <path d="M12 3v6M12 15v6M3 12h6M15 12h6" strokeLinecap="round" />
          </svg>
        ),
      },
    ],
  },
];
