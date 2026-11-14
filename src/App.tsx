import { FormEvent, MouseEvent, useEffect, useMemo, useRef, useState } from "react";

type SkillCategory = "Programming" | "AI & Machine Learning" | "Engineering" | "Tools";

const navItems = [
  ["01", "HOME", "home"],
  ["02", "ARCHIVES", "about"],
  ["03", "ABILITIES", "skills"],
  ["04", "MISSIONS", "projects"],
  ["05", "HISTORY", "experience"],
  ["06", "HONOURS", "achievements"],
  ["07", "ACADEMY", "education"],
  ["08", "TRANSMIT", "contact"],
];

const skillData: Record<SkillCategory, { name: string; use: string }[]> = {
  Programming: [
    { name: "Python", use: "Machine learning models, data processing and a CLI library system." },
    { name: "C++", use: "Object-oriented programming and data structures & algorithms." },
    { name: "C", use: "Procedural programming foundations." },
    { name: "Java", use: "Programming language foundations." },
    { name: "JavaScript", use: "Software development and web foundations." },
  ],
  "AI & Machine Learning": [
    { name: "Scikit-learn", use: "Classification and multiple linear regression workflows." },
    { name: "Logistic Regression", use: "Iris flower classification." },
    { name: "Linear Regression", use: "Salary and car price prediction." },
    { name: "Data Preprocessing", use: "Feature selection, scaling and train-test preparation." },
    { name: "Model Evaluation", use: "MAE, MSE, R² and classification accuracy evaluation." },
  ],
  Engineering: [
    { name: "Django", use: "Backend web application development." },
    { name: "Django REST Framework", use: "REST API development." },
    { name: "Pandas", use: "Tabular data processing and persistent CSV workflows." },
    { name: "Agile Development", use: "Iterative software development practice." },
    { name: "OOP & DSA", use: "Structured problem solving and algorithm design." },
  ],
  Tools: [
    { name: "MySQL", use: "Relational database management." },
    { name: "PostgreSQL", use: "Relational database development." },
    { name: "Git & GitHub", use: "Version control and code collaboration." },
    { name: "Google Colab", use: "Machine learning experimentation." },
    { name: "VS Code", use: "Primary development environment." },
  ],
};

const projects = [
  {
    id: "GA-01",
    name: "Library Management System",
    type: "Software Engineering",
    tech: ["Python", "Pandas", "CSV"],
    problem:
      "Manage book inventory, lending activity and borrower records reliably from a command line.",
    solution:
      "A CLI system with persistent CSV storage, issue and return tracking, borrower records, input validation and structured error handling.",
    nodes: ["User Input", "Python CLI", "Validation", "Pandas", "CSV Storage"],
    color: "#58d7ff",
  },
  {
    id: "GA-02",
    name: "Iris Flower Classification",
    type: "Machine Learning",
    tech: ["Python", "Scikit-learn", "Seaborn", "Matplotlib"],
    problem: "Classify Iris flowers from measured botanical features.",
    solution:
      "A Logistic Regression model using preprocessing, a train-test split and model evaluation, with visual exploration of dataset patterns.",
    nodes: ["Iris Data", "Preprocessing", "Train / Test", "Logistic Regression", "Evaluation"],
    color: "#80f0c1",
  },
  {
    id: "GA-03",
    name: "Salary Prediction",
    type: "Regression Analysis",
    tech: ["Python", "Scikit-learn", "Multiple Linear Regression"],
    problem: "Estimate employee salary from professional experience features.",
    solution:
      "A regression pipeline using correlation analysis, feature selection and scaling, evaluated with MAE, MSE and R² metrics.",
    nodes: ["Experience Data", "Correlation", "Feature Selection", "Scaling", "MLR Model"],
    color: "#f1cc72",
  },
  {
    id: "GA-04",
    name: "Car Price Prediction",
    type: "Predictive Modelling",
    tech: ["Python", "Scikit-learn", "Multiple Linear Regression"],
    problem: "Estimate car prices using engine and performance metrics.",
    solution:
      "A predictive model applying feature selection, standardization and model evaluation techniques to improve prediction accuracy.",
    nodes: ["Vehicle Data", "Feature Selection", "Standardization", "MLR Model", "Price Estimate"],
    color: "#c199ff",
  },
];

const honours = [
  {
    type: "ACADEMIC DISTINCTION",
    title: "University Rank 1",
    detail: "10.0 / 10.0 CGPA, Semesters 1–3 · 2026",
    seal: "I",
  },
  {
    type: "COMPETITION WINNER",
    title: "Techneon 2k25",
    detail: "Physics Category Winner · Pimpri Chinchwad University",
    seal: "T",
  },
  {
    type: "RECOGNITION",
    title: "Logic League",
    detail: "Top Performer, Week 4 · Tech-A-Thon, ARSD College",
    seal: "L",
  },
];

const certificates = [
  "Crash Course on Python — Google (Coursera)",
  "Introduction to Databases for Back-End Development — Meta (Coursera)",
  "Programming with C++ — Simplilearn (Coursera)",
  "AI Tools & ChatGPT Workshop — be10x (Jan 2026)",
];

export interface TimelineItem {
  id: string;
  year: string;
  period: string;
  role: string;
  org: string;
  category: "Internship" | "Research" | "Engineering" | "Academic";
  location: string;
  badge: string;
  summary: string;
  details: string[];
  tech: string[];
  status: "CURRENT MISSION" | "COMPLETED" | "UPCOMING";
}

// Easily editable dummy data for Section 5 timeline
export const timelineData: TimelineItem[] = [
  {
    id: "tl-01",
    year: "2026",
    period: "JUN 2026 — AUG 2026",
    role: "Data Science & ML Intern",
    org: "Infotact Solutions",
    category: "Internship",
    location: "Pune, India · Hybrid",
    badge: "MISSION // AUDIO FORENSICS",
    summary:
      "Engineered an end-to-end audio deepfake detection system (AcousticSpace) and developed graph neural network pipelines for supply chain disruption forecasting.",
    details: [
      "Built audio classification model leveraging PyTorch, Librosa spectral feature extraction and Hugging Face AST architectures.",
      "Developed real-time graph intelligence pipeline connecting Neo4j, GNN embeddings and live WebSocket telemetry.",
      "Served inference microservices with FastAPI and built reactive visual exploration dashboards in React.",
    ],
    tech: ["PyTorch", "AST", "FastAPI", "Neo4j", "GNNs", "React", "WebSockets"],
    status: "CURRENT MISSION",
  },
  {
    id: "tl-02",
    year: "2026",
    period: "JUN 2026 — JUL 2026",
    role: "AI / ML Student Researcher",
    org: "IEEE EMBS Pune Chapter",
    category: "Research",
    location: "Pune, India",
    badge: "MISSION // CLINICAL AI",
    summary:
      "Designed and deployed SkinSenseAI, a dual-modal dermatology diagnostic platform combining deep computer vision with RAG assistant capabilities.",
    details: [
      "Trained EfficientNet-B3 visual classifier reaching 85.75% validation accuracy across 7 lesion categories.",
      "Engineered gradient-boosted tabular clinical diagnostic model achieving 93.42% accuracy over 24 symptom profiles.",
      "Implemented a LangChain and Groq conversational assistant powered by PostgreSQL and pgvector semantic retrieval.",
    ],
    tech: ["PyTorch", "XGBoost", "LangChain", "pgvector", "PostgreSQL", "FastAPI"],
    status: "COMPLETED",
  },
  {
    id: "tl-03",
    year: "2025",
    period: "NOV 2024 — MAR 2025",
    role: "Full-Stack AI Project Lead",
    org: "QueryForge Engineering Core",
    category: "Engineering",
    location: "PCU Open Innovation Labs",
    badge: "MISSION // AGENTIC SYSTEMS",
    summary:
      "Architected an autonomous database diagnostics assistant that analyzes complex SQL queries, flags bottlenecks, and recommends optimized execution paths.",
    details: [
      "Formulated agentic reasoning workflows with Gemini LLMs and LangGraph state machines for query parse tree inspection.",
      "Built multi-database connection telemetry pools across PostgreSQL and MySQL with Redis caching layer.",
      "Streamlined diagnostics workflow, reducing typical database bottleneck analysis time by 42%.",
    ],
    tech: ["LangGraph", "Gemini API", "FastAPI", "PostgreSQL", "Redis", "React"],
    status: "COMPLETED",
  },
  {
    id: "tl-04",
    year: "2024 — PRESENT",
    period: "AUG 2024 — PRESENT",
    role: "B.Tech in CSE — AI & Machine Learning",
    org: "Pimpri Chinchwad University",
    category: "Academic",
    location: "Pune, India",
    badge: "MISSION // ACADEMY DISTINCTION",
    summary:
      "Rank 1 academic scholar pursuing foundational and applied computer science with emphasis on neural networks, mathematical optimization and system design.",
    details: [
      "Rank 1 university standing with 9.89 / 10.0 CGPA across advanced engineering semesters.",
      "Deep study in Object-Oriented Programming, Data Structures & Algorithms, Linear Algebra, and Calculus.",
      "Authored open student code repositories for machine learning models and supervised data pipelines.",
    ],
    tech: ["Python", "C++", "DSA", "Scikit-learn", "Pandas", "Linear Algebra"],
    status: "CURRENT MISSION",
  },
  {
    id: "tl-05",
    year: "2022 — 2024",
    period: "JUN 2022 — MAY 2024",
    role: "Higher Secondary Certificate (Science)",
    org: "Novel Jr. College of Science & Commerce",
    category: "Academic",
    location: "Pune, India",
    badge: "MISSION // FOUNDATIONS",
    summary:
      "Completed higher secondary science and mathematics curriculum with high distinction, building procedural coding and analytical fundamentals.",
    details: [
      "Graduated with 87.5% distinction in Higher Secondary Certificate examinations.",
      "Concentration in Higher Mathematics, Modern Physics, and Procedural Programming.",
      "Recognized in inter-school STEM algorithms and physics problem solving olympiads.",
    ],
    tech: ["Mathematics", "Physics", "C", "Algorithmic Logic"],
    status: "COMPLETED",
  },
];

function Icon({
  name,
  size = 18,
}: {
  name:
    | "github"
    | "linkedin"
    | "mail"
    | "arrow"
    | "volume"
    | "download"
    | "external"
    | "check"
    | "chevron";
  size?: number;
}) {
  const paths: Record<string, React.ReactNode> = {
    github: (
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.1.68-.22.68-.48v-1.88c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.33 1.08 2.9.82.09-.64.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.84a9.6 9.6 0 0 1 2.5.34c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.59.69.49A10 10 0 0 0 12 2Z" />
    ),
    linkedin: (
      <path d="M6.5 8.5H3.3V19h3.2V8.5ZM4.9 3.2a1.86 1.86 0 1 0 0 3.72 1.86 1.86 0 0 0 0-3.72ZM19 13c0-3.17-1.7-4.65-3.96-4.65a3.41 3.41 0 0 0-3.1 1.7V8.5H8.75V19h3.2v-5.2c0-1.37.26-2.7 1.96-2.7 1.67 0 1.7 1.57 1.7 2.8V19H19v-6Z" />
    ),
    mail: (
      <path d="M3 5h18v14H3V5Zm2 2v.5l7 5 7-5V7H5Zm14 10V9.95l-7 5-7-5V17h14Z" />
    ),
    arrow: (
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    ),
    volume: (
      <path d="M4 10v4h3l4 3V7l-4 3H4Zm10.5-.5a4 4 0 0 1 0 5m2-7a7 7 0 0 1 0 9" fill="none" stroke="currentColor" strokeWidth="1.8" />
    ),
    download: (
      <path d="M12 3v13m0 0 5-5m-5 5-5-5M5 21h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    ),
    external: (
      <path d="M14 4h6v6M20 4 10 14M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    ),
    check: (
      <path d="M20 6 9 17l-5-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    ),
    chevron: (
      <path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    ),
  };

  const isStroke = ["arrow", "volume", "download", "external", "check", "chevron"].includes(name);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isStroke ? "none" : "currentColor"}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function App() {
  const [darkSide, setDarkSide] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [droidOpen, setDroidOpen] = useState(false);
  const [intro, setIntro] = useState(true);
  const [soundOn, setSoundOn] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [activeSkill, setActiveSkill] = useState<SkillCategory>("Programming");
  const [selectedSkill, setSelectedSkill] = useState(0);
  const [activeProject, setActiveProject] = useState(0);
  const [formStatus, setFormStatus] = useState("");
  const [holocronTilt, setHolocronTilt] = useState({ x: -8, y: 18 });
  const [timelineCategory, setTimelineCategory] = useState<string>("ALL");
  const [expandedTimeline, setExpandedTimeline] = useState<Record<string, boolean>>({
    "tl-01": true,
    "tl-02": true,
  });
  const cursorRef = useRef<HTMLDivElement>(null);
  const heroVisual = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const heroRaf = useRef<number | null>(null);

  const reduceMotion = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );

  useEffect(() => {
    if (reduceMotion) {
      setIntro(false);
      return;
    }
    const timer = window.setTimeout(() => setIntro(false), 2900);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  useEffect(() => {
    let scrollRaf: number | null = null;
    const onScroll = () => {
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      scrollRaf = requestAnimationFrame(() => {
        if (progressRef.current) {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          progressRef.current.style.height = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
        }
        const sections = navItems
          .map((item) => document.getElementById(item[2]))
          .filter(Boolean) as HTMLElement[];
        const current = [...sections].reverse().find((section) => section.getBoundingClientRect().top < 180);
        if (current) setActiveSection(current.id);
      });
    };

    let cursorRaf: number | null = null;
    const onMouseMove = (event: globalThis.MouseEvent) => {
      if (cursorRaf) cancelAnimationFrame(cursorRaf);
      cursorRaf = requestAnimationFrame(() => {
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) rotate(-35deg)`;
          if (!cursorRef.current.classList.contains("visible")) {
            cursorRef.current.classList.add("visible");
          }
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      if (cursorRaf) cancelAnimationFrame(cursorRaf);
    };
  }, []);

  const playInterfaceTone = (force = false) => {
    if (!soundOn && !force) return;
    const AudioContextClass =
      window.AudioContext ||
      (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(540, context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(760, context.currentTime + 0.08);
    gain.gain.setValueAtTime(0.035, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.1);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.1);
    oscillator.addEventListener("ended", () => void context.close());
  };

  const scrollTo = (id: string) => {
    playInterfaceTone();
    setMenuOpen(false);
    setDroidOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  const onHeroMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!heroVisual.current || reduceMotion) return;
    const clientX = event.clientX;
    const clientY = event.clientY;
    if (heroRaf.current) cancelAnimationFrame(heroRaf.current);
    heroRaf.current = requestAnimationFrame(() => {
      if (!heroVisual.current) return;
      const rect = heroVisual.current.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width - 0.5) * 10;
      const y = ((clientY - rect.top) / rect.height - 0.5) * -8;
      heroVisual.current.style.setProperty("--rx", `${y}deg`);
      heroVisual.current.style.setProperty("--ry", `${x}deg`);
    });
  };

  const onHeroLeave = () => {
    if (heroRaf.current) cancelAnimationFrame(heroRaf.current);
    if (!heroVisual.current) return;
    heroVisual.current.style.setProperty("--rx", "0deg");
    heroVisual.current.style.setProperty("--ry", "0deg");
  };

  const toggleTimelineExpand = (id: string) => {
    playInterfaceTone();
    setExpandedTimeline((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleHolocron = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setHolocronTilt({
      x: ((event.clientY - rect.top) / rect.height - 0.5) * -22,
      y: ((event.clientX - rect.left) / rect.width - 0.5) * 32,
    });
  };

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(data.get("subject")));
    const body = encodeURIComponent(
      `From: ${data.get("name")} (${data.get("email")})\n\n${data.get("message")}`,
    );
    setFormStatus("Opening your email client to complete transmission…");
    window.location.href = `mailto:parth.petkar2020@gmail.com?subject=${subject}&body=${body}`;
  };

  const project = projects[activeProject];
  const skill = skillData[activeSkill][selectedSkill] ?? skillData[activeSkill][0];

  return (
    <div className={`app ${darkSide ? "sith" : "jedi"}`}>
      {intro && (
        <div className="intro" role="dialog" aria-label="Hyperspace arrival">
          <div className="intro-stars" />
          <div className="ship-silhouette">◆</div>
          <div className="intro-copy">
            <span>GALACTIC ARCHIVE // IDENTITY LINK</span>
            <strong>TRANSMISSION FOUND</strong>
          </div>
          <button className="skip-intro" onClick={() => setIntro(false)}>
            SKIP INTRO <span>›</span>
          </button>
        </div>
      )}

      <div
        ref={cursorRef}
        className="saber-cursor"
        style={{ transform: "translate3d(-50px, -50px, 0) rotate(-35deg)" }}
      />

      <header className="topbar">
        <button className="brand" onClick={() => scrollTo("home")} aria-label="Go to home">
          <span className="brand-mark">P</span>
          <span>
            <b>GALACTIC ARCHIVES</b>
            <small>PARTH PETKAR // PORTFOLIO</small>
          </span>
        </button>
        <nav className={`nav ${menuOpen ? "open" : ""}`} aria-label="Primary navigation">
          {navItems.map(([number, label, id]) => (
            <button
              key={id}
              className={activeSection === id ? "active" : ""}
              onClick={() => scrollTo(id)}
            >
              <small>{number}</small> {label}
            </button>
          ))}
        </nav>
        <div className="controls">
          <button
            className="mode-toggle"
            onClick={() => setDarkSide(!darkSide)}
            aria-label={`Switch to ${darkSide ? "Jedi" : "Sith"} mode`}
            aria-pressed={darkSide}
          >
            <span />
            {darkSide ? "SITH" : "JEDI"}
          </button>
          <button
            className="icon-button sound"
            onClick={() => {
              if (!soundOn) playInterfaceTone(true);
              setSoundOn(!soundOn);
            }}
            aria-label={`${soundOn ? "Mute" : "Enable"} interface sound`}
          >
            <Icon name="volume" />
            <i className={!soundOn ? "muted" : ""} />
          </button>
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <aside className="journey-progress" aria-hidden="true">
        <div ref={progressRef} />
        {navItems.map(([, , id]) => (
          <span key={id} className={activeSection === id ? "active" : ""} />
        ))}
      </aside>

      <main>
        <section id="home" className={`hero ${!intro ? "hero-enter" : ""}`}>
          <div className="hero-copy">
            <div className="hero-kicker strip-reveal-item">
              <div className="strip-reveal-inner" style={{ animationDelay: "0.1s" }}>
                <span className="strip-curtain" style={{ animationDelay: "0.1s" }} aria-hidden="true" />
                <span className="strip-content">
                  <span className="status-dot" />
                  AI/ML ENGINEER · SOFTWARE DEVELOPER
                </span>
              </div>
            </div>

            <h1 aria-label="Parth Petkar">
              <div className="strip-reveal-item hero-name-line-1">
                <div className="strip-reveal-inner" style={{ animationDelay: "0.15s" }}>
                  <span className="strip-curtain" style={{ animationDelay: "0.15s" }} aria-hidden="true" />
                  <span className="strip-content name-solid">PARTH</span>
                </div>
              </div>
              <div className="strip-reveal-item hero-name-line-2">
                <div className="strip-reveal-inner" style={{ animationDelay: "0.15s" }}>
                  <span className="strip-curtain" style={{ animationDelay: "0.15s" }} aria-hidden="true" />
                  <span className="strip-content name-outline">PETKAR</span>
                </div>
              </div>
            </h1>

            <div className="hero-bottom">
              <div className="strip-reveal-item hero-desc-wrap">
                <div className="strip-reveal-inner" style={{ animationDelay: "0.22s" }}>
                  <span className="strip-curtain" style={{ animationDelay: "0.22s" }} aria-hidden="true" />
                  <p className="strip-content hero-desc">
                    Building end-to-end intelligent systems—from deep learning models and predictive
                    engines to production-ready AI products.
                  </p>
                </div>
              </div>

              <div className="hero-ctas-fade" style={{ animationDelay: "0.35s" }}>
                <div className="hero-ctas">
                  <button
                    type="button"
                    className="button button-primary"
                    onClick={() => scrollTo("projects")}
                  >
                    Explore my work <Icon name="arrow" />
                  </button>
                  <a
                    className="button button-quiet"
                    href="/assets/parth-petkar-resume.pdf"
                    download="Parth-Petkar-Resume.docx"
                  >
                    Resume <Icon name="download" />
                  </a>
                </div>
                <div className="social-row">
                  <a href="https://github.com/parthpetkar24" target="_blank" rel="noreferrer">
                    <Icon name="github" />
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/parth-petkar-a1b772324"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Icon name="linkedin" />
                    LinkedIn
                  </a>
                  <a href="mailto:parth.petkar2020@gmail.com">
                    <Icon name="mail" />
                    Email
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div
            className="hero-visual"
            ref={heroVisual}
            onMouseMove={onHeroMove}
            onMouseLeave={onHeroLeave}
          >
            <div className="portrait-frame">
              <div className="portrait-red" />
              <div className="portrait-grid" />
              <img
                src="/parth-petkar.png"
                alt="Parth Petkar in a navy suit"
                width="678"
                height="1116"
                fetchPriority="high"
              />
              <div className="orbit" aria-hidden="true">
                <span>PP</span>
              </div>
            </div>
            <div className="identity-card">
              <span>IDENTITY / 001</span>
              <strong>9.89</strong>
              <small>CGPA · B.TECH AI/ML</small>
            </div>
            <div className="hero-index">01 / 08</div>
          </div>

          <a
            className="scroll-cue"
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("about");
            }}
          >
            <span>SCROLL</span>
            <i />
          </a>
        </section>

        <section id="about" className="section archive-section">
          <SectionHeading
            index="02"
            eyebrow="JEDI ARCHIVES // CLASSIFIED ENTRY"
            title="THE MIND BEHIND"
            accent="THE MISSION"
            copy="A record of curiosity, discipline and an enduring drive to turn complex algorithms into useful systems."
          />
          <div className="archive-layout">
            <div className="archive-photo">
              <div className="photo-rings" />
              <img src="/parth-petkar.png" alt="" loading="lazy" />
              <div className="photo-label">ARCHIVE PORTRAIT // VERIFIED</div>
            </div>
            <div className="archive-copy">
              <span className="data-label">PERSONAL RECORD // DECRYPTED</span>
              <p className="lead">
                I’m a Computer Science undergraduate specializing in{" "}
                <em>Artificial Intelligence and Machine Learning</em>, driven by the challenge of
                creating software that can reason with data.
              </p>
              <p>
                My work spans machine learning models and practical software—from classification and
                regression pipelines to structured Python systems. Strong analytical thinking,
                problem solving and curiosity guide how I approach each build.
              </p>
              <div className="philosophy">
                <span>DEVELOPMENT PHILOSOPHY</span>
                <blockquote>
                  “Understand the system. Test the assumptions. Build for the real world.”
                </blockquote>
              </div>
              <div className="archive-facts">
                <div>
                  <small>ACADEMIC SIGNAL</small>
                  <b>10.0 / 10.0 CGPA</b>
                </div>
                <div>
                  <small>CURRENT PATH</small>
                  <b>B.Tech CSE — AI & ML</b>
                </div>
                <div>
                  <small>EXPECTED COMPLETION</small>
                  <b>AUGUST 2028</b>
                </div>
              </div>
            </div>
          </div>
          <div className="journey-map">
            <div className="map-line" />
            {[
              ["01", "FOUNDATIONS", "Procedural programming, OOP and algorithmic thinking"],
              ["02", "MODEL TRAINING", "Classification and regression systems with Scikit-learn"],
              ["03", "ACADEMIC DISTINCTION", "University Rank 1 with a 10.0 CGPA"],
              ["04", "NEXT SYSTEM", "Applying AI and software engineering to real-world problems"],
            ].map(([n, title, text], index) => (
              <article key={title}>
                <button aria-label={`Journey milestone: ${title}`}>
                  <span className={`map-planet p${index + 1}`} />
                  <small>SYS-{n}</small>
                </button>
                <div>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section skills-section">
          <SectionHeading
            index="03"
            eyebrow="FORCE ABILITIES // TECHNICAL MATRIX"
            title="THE HOLOCRON"
            accent="OF ABILITIES"
            copy="Select a Holocron face to reveal verified technologies and where they have been applied."
          />
          <div className="skills-layout">
            <div
              className="holocron-stage"
              onMouseMove={handleHolocron}
              onMouseLeave={() => setHolocronTilt({ x: -8, y: 18 })}
            >
              <div className="orbit-label o1">PROGRAMMING</div>
              <div className="orbit-label o2">MACHINE LEARNING</div>
              <div className="orbit-label o3">ENGINEERING</div>
              <div className="holocron-orbits" />
              <div
                className="holocron"
                style={{ transform: `rotateX(${holocronTilt.x}deg) rotateY(${holocronTilt.y}deg)` }}
              >
                <div className="holo-face front">P</div>
                <div className="holo-face back">AI</div>
                <div className="holo-face left">DB</div>
                <div className="holo-face right">DEV</div>
                <div className="holo-face top">+</div>
                <div className="holo-face bottom">+</div>
              </div>
              <span className="holo-instruction">
                MOVE POINTER TO ROTATE // SELECT A FORCE PATH
              </span>
            </div>
            <div className="skill-console">
              <div className="skill-tabs" role="tablist" aria-label="Skill categories">
                {(Object.keys(skillData) as SkillCategory[]).map((category, index) => (
                  <button
                    role="tab"
                    aria-selected={activeSkill === category}
                    key={category}
                    className={activeSkill === category ? "active" : ""}
                    onClick={() => {
                      setActiveSkill(category);
                      setSelectedSkill(0);
                    }}
                  >
                    <small>0{index + 1}</small>
                    <span>{category}</span>
                  </button>
                ))}
              </div>
              <div className="skill-display">
                <div className="skill-list">
                  {skillData[activeSkill].map((item, index) => (
                    <button
                      key={item.name}
                      className={selectedSkill === index ? "active" : ""}
                      onClick={() => setSelectedSkill(index)}
                    >
                      <i>{item.name.slice(0, 2).toUpperCase()}</i>
                      <span>{item.name}</span>
                    </button>
                  ))}
                </div>
                <div className="skill-detail">
                  <span>ABILITY RECORD // ACTIVE</span>
                  <div className="skill-glyph">{skill.name.slice(0, 2).toUpperCase()}</div>
                  <h3>{skill.name}</h3>
                  <p>{skill.use}</p>
                  <small>VERIFIED FROM SUPPLIED RESUME</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <SectionHeading
            index="04"
            eyebrow="GALACTIC MISSIONS // FIELD OPERATIONS"
            title="SELECTED"
            accent="MISSIONS"
            copy="Navigate the system map and open a classified mission record."
          />
          <div className="mission-layout">
            <div className="galaxy-map" aria-label="Project galaxy selector">
              <div className="galaxy-core" />
              <div className="system-orbit orbit-a" />
              <div className="system-orbit orbit-b" />
              {projects.map((item, index) => (
                <button
                  key={item.id}
                  className={`project-planet project-planet-${index + 1} ${activeProject === index ? "active" : ""}`}
                  onClick={() => setActiveProject(index)}
                  aria-label={`Open ${item.name}`}
                >
                  <span style={{ "--planet-color": item.color } as React.CSSProperties} />
                  <small>{item.id}</small>
                  <b>{item.name}</b>
                </button>
              ))}
              <div className="map-caption">GALACTIC MAP // 04 SYSTEMS DETECTED</div>
            </div>

            <article className="mission-brief">
              <div className="scanner" />
              <header>
                <span>CLASSIFIED MISSION BRIEF</span>
                <b>{project.id}</b>
              </header>
              <div className="mission-title">
                <small>{project.type}</small>
                <h3>{project.name}</h3>
              </div>
              <div className="mission-copy">
                <div>
                  <small>MISSION PROBLEM</small>
                  <p>{project.problem}</p>
                </div>
                <div>
                  <small>ENGINEERED SOLUTION</small>
                  <p>{project.solution}</p>
                </div>
              </div>
              <div className="architecture">
                <small>TECHNICAL ARCHITECTURE // SCHEMATIC</small>
                <div>
                  {project.nodes.map((node, index) => (
                    <span key={node}>
                      <b>{node}</b>
                      {index < project.nodes.length - 1 && <i>›</i>}
                    </span>
                  ))}
                </div>
              </div>
              <div className="tech-strip">
                {project.tech.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
              <footer>
                <p>Repository and deployment links were not included in the supplied records.</p>
                <div>
                  <button
                    onClick={() =>
                      setActiveProject((activeProject - 1 + projects.length) % projects.length)
                    }
                    aria-label="Previous mission"
                  >
                    ← PREV
                  </button>
                  <span>
                    0{activeProject + 1} / 0{projects.length}
                  </span>
                  <button
                    onClick={() => setActiveProject((activeProject + 1) % projects.length)}
                    aria-label="Next mission"
                  >
                    NEXT →
                  </button>
                </div>
              </footer>
            </article>
          </div>
        </section>

        <section id="experience" className="section experience-section">
          <SectionHeading
            index="05"
            eyebrow="CHRONICLE OF SERVICE // SERVICE RECORD"
            title="TIMELINE OF"
            accent="MISSIONS"
            copy="An interactive chronological log of machine learning research, software engineering, and academic milestones."
          />

          {/* Timeline Category Filter Tabs */}
          <div className="timeline-filter-bar" role="tablist" aria-label="Filter timeline missions">
            {(["ALL", "Internship", "Research", "Engineering", "Academic"] as const).map((cat) => {
              const count =
                cat === "ALL"
                  ? timelineData.length
                  : timelineData.filter((item) => item.category === cat).length;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={timelineCategory === cat}
                  className={`timeline-tab-btn ${timelineCategory === cat ? "active" : ""}`}
                  onClick={() => {
                    playInterfaceTone();
                    setTimelineCategory(cat);
                  }}
                >
                  <span>{cat.toUpperCase()}</span>
                  <small>[{count}]</small>
                </button>
              );
            })}
          </div>

          {/* Animated Interactive Timeline Container */}
          <div className="animated-timeline-container">
            {/* Glowing Central Laser Spine */}
            <div className="timeline-laser-spine" aria-hidden="true">
              <div className="timeline-pulse-beam" />
            </div>

            {/* Timeline Items Track */}
            <div className="timeline-nodes-track">
              {timelineData
                .filter(
                  (item) => timelineCategory === "ALL" || item.category === timelineCategory,
                )
                .map((item, index) => {
                  const isExpanded = !!expandedTimeline[item.id];
                  const isEven = index % 2 === 0;

                  return (
                    <div
                      key={item.id}
                      className={`timeline-row ${isEven ? "timeline-row-left" : "timeline-row-right"} ${isExpanded ? "expanded" : ""}`}
                    >
                      {/* Central Beacon Node */}
                      <div className="timeline-node-beacon" aria-hidden="true">
                        <span className="beacon-ring" />
                        <span className="beacon-core">{index + 1 < 10 ? `0${index + 1}` : index + 1}</span>
                      </div>

                      {/* Content Card */}
                      <article className="timeline-card">
                        <header className="timeline-card-header">
                          <div className="timeline-meta-row">
                            <span className="timeline-badge">{item.badge}</span>
                            <span className="timeline-period-pill">{item.period}</span>
                            <span
                              className={`timeline-status-pill ${item.status === "CURRENT MISSION" ? "status-active" : "status-complete"}`}
                            >
                              <i className="status-indicator-dot" />
                              {item.status}
                            </span>
                          </div>

                          <h3 className="timeline-role-title">{item.role}</h3>
                          <div className="timeline-org-location">
                            <strong className="timeline-org-name">{item.org}</strong>
                            <span className="timeline-separator">·</span>
                            <span className="timeline-location-text">{item.location}</span>
                          </div>
                        </header>

                        <p className="timeline-summary-text">{item.summary}</p>

                        {/* Expandable Details Section */}
                        <div className={`timeline-expandable-logs ${isExpanded ? "open" : ""}`}>
                          <div className="timeline-logs-inner">
                            <h4 className="timeline-logs-heading">KEY ACHIEVEMENTS & CONTRIBUTIONS:</h4>
                            <ul className="timeline-bullets-list">
                              {item.details.map((detail, idx) => (
                                <li key={idx}>
                                  <span className="timeline-bullet-arrow">›</span>
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Card Footer with Expand Toggle & Tech Chips */}
                        <footer className="timeline-card-footer">
                          <div className="timeline-tech-chips">
                            {item.tech.map((t) => (
                              <span key={t} className="timeline-tech-tag">
                                {t}
                              </span>
                            ))}
                          </div>

                          <button
                            type="button"
                            className="timeline-toggle-btn"
                            onClick={() => toggleTimelineExpand(item.id)}
                            aria-expanded={isExpanded}
                          >
                            <span>{isExpanded ? "COLLAPSE LOGS" : "MISSION LOGS"}</span>
                            <Icon name="chevron" size={14} />
                          </button>
                        </footer>
                      </article>
                    </div>
                  );
                })}
            </div>
          </div>
        </section>

        <section id="achievements" className="section honours-section">
          <SectionHeading
            index="06"
            eyebrow="JEDI HONOURS // VERIFIED RECOGNITION"
            title="MARKS OF"
            accent="DISTINCTION"
            copy="Academic achievements, competition recognition and completed learning paths."
          />
          <div className="honours-layout">
            <div className="honour-cards">
              {honours.map((honour) => (
                <article key={honour.title}>
                  <div className="seal">
                    <span>{honour.seal}</span>
                  </div>
                  <small>{honour.type}</small>
                  <h3>{honour.title}</h3>
                  <p>{honour.detail}</p>
                </article>
              ))}
            </div>
            <div className="certificates">
              <header>
                <span>CERTIFICATION ARCHIVE</span>
                <small>04 RECORDS</small>
              </header>
              {certificates.map((certificate, index) => (
                <div key={certificate}>
                  <span>0{index + 1}</span>
                  <p>{certificate}</p>
                  <i>VERIFIED ENTRY</i>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section education-section">
          <SectionHeading
            index="07"
            eyebrow="JEDI ACADEMY // ACADEMIC RECORD"
            title="KNOWLEDGE"
            accent="IN TRAINING"
            copy="A focused academic path through computer science, machine learning and software engineering."
          />
          <div className="academy-record">
            <div className="academy-symbol">
              <span>PCU</span>
            </div>
            <div className="academy-main">
              <span>ACTIVE ACADEMY RECORD</span>
              <h3>PCET’s Pimpri Chinchwad University</h3>
              <p>Bachelor of Technology in Computer Science & Engineering</p>
              <strong>Artificial Intelligence and Machine Learning</strong>
              <div className="coursework">
                {[
                  "Procedural Programming",
                  "Object-Oriented Programming",
                  "Data Structures & Algorithms",
                  "Python Programming",
                  "Database Management Systems",
                ].map((course) => (
                  <span key={course}>{course}</span>
                ))}
              </div>
            </div>
            <div className="academy-stats">
              <div>
                <small>CURRENT CGPA</small>
                <b>10.0</b>
                <span>/ 10.0</span>
              </div>
              <div>
                <small>EXPECTED GRADUATION</small>
                <strong>AUGUST 2028</strong>
              </div>
              <div className="academy-rank">UNIVERSITY RANK 1 // SEM 1–3</div>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="contact-grid">
            <div className="contact-copy">
              <span className="data-label">08 // HOLO TRANSMISSION</span>
              <h2>
                OPEN A<em>CHANNEL</em>
              </h2>
              <p>
                Have a project, collaboration or opportunity in mind? Send a transmission and your
                default email client will prepare the message for delivery.
              </p>
              <div className="direct-channel">
                <span>DIRECT CHANNEL</span>
                <a href="mailto:parth.petkar2020@gmail.com">parth.petkar2020@gmail.com</a>
              </div>
              <div className="contact-socials">
                <a href="https://github.com/parthpetkar24" target="_blank" rel="noreferrer">
                  <Icon name="github" /> GITHUB
                </a>
                <a
                  href="https://linkedin.com/in/parth-petkar-a1b772324"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon name="linkedin" /> LINKEDIN
                </a>
              </div>
            </div>
            <form className="transmission-form" onSubmit={submitContact}>
              <div className="form-status">
                <span>
                  <i /> TRANSMISSION ARRAY ONLINE
                </span>
                <small>ENCRYPTION: ACTIVE</small>
              </div>
              <label>
                YOUR DESIGNATION
                <input name="name" required autoComplete="name" placeholder="Enter your name" />
              </label>
              <label>
                RETURN FREQUENCY
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Enter your email"
                />
              </label>
              <label>
                TRANSMISSION SUBJECT
                <input name="subject" required placeholder="What is this about?" />
              </label>
              <label>
                MESSAGE DATA
                <textarea
                  name="message"
                  required
                  minLength={10}
                  rows={5}
                  placeholder="Compose your transmission..."
                />
              </label>
              <button className="primary-button" type="submit">
                INITIATE TRANSMISSION <Icon name="arrow" />
              </button>
              {formStatus && (
                <p className="submit-status" aria-live="polite">
                  {formStatus}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="brand">
          <span className="brand-mark">P</span>
          <span>
            <b>GALACTIC ARCHIVES</b>
            <small>PERSONAL RECORD // 2026</small>
          </span>
        </div>
        <p>Designed and engineered by Parth Petkar.</p>
        <button onClick={() => scrollTo("home")}>RETURN TO ORBIT ↑</button>
      </footer>

      <div className={`droid-dock ${droidOpen ? "open" : ""}`}>
        {droidOpen && (
          <div className="droid-menu">
            <span>BB UNIT // QUICK NAV</span>
            {[
              ["MISSIONS", "projects"],
              ["ABILITIES", "skills"],
              ["TRANSMIT", "contact"],
            ].map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)}>
                {label} <b>›</b>
              </button>
            ))}
          </div>
        )}
        <button
          className="bb8"
          onClick={() => setDroidOpen(!droidOpen)}
          aria-label="Open BB unit navigation shortcuts"
          aria-expanded={droidOpen}
        >
          <span className="bb8-head">
            <i />
            <b />
          </span>
          <span className="bb8-body">
            <i />
            <b />
          </span>
        </button>
      </div>
    </div>
  );
}

function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  copy,
}: {
  index: string;
  eyebrow: string;
  title: string;
  accent: string;
  copy: string;
}) {
  return (
    <header className="section-heading">
      <div className="section-index">{index}</div>
      <div>
        <span>{eyebrow}</span>
        <h2>
          {title} <em>{accent}</em>
        </h2>
      </div>
      <p>{copy}</p>
    </header>
  );
}

export default App;
