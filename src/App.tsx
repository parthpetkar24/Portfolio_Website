import { FormEvent, MouseEvent, useEffect, useMemo, useRef, useState } from "react";
import { JediTrainingGrounds } from "./components/skills/JediTrainingGrounds";
import "./components/skills/skills.css";
import {
  allProjects,
  galaxyCategories,
  getOrbitalPosition,
  GalaxyCategory,
  ProjectItem,
} from "./data/projectsData";
import "./components/projects/projects.css";
import { InternshipRoadmap } from "./components/experience/InternshipRoadmap";
import "./components/experience/internships.css";
import schoolLogo from "./assets/snbp-logo.webp";

const navItems = [
  ["01", "HOME", "home"],
  ["02", "ABOUT", "about"],
  ["03", "SKILLS", "skills"],
  ["04", "PROJECTS", "projects"],
  ["05", "INTERNSHIPS", "experience"],
  ["06", "ACHIEVEMENTS", "achievements"],
  ["07", "EDUCATION", "education"],
  ["08", "CONTACT", "contact"],
];



const honours = [
  {
    type: "ACADEMIC DISTINCTION",
    title: "University Rank 1",
    detail: "9.89 / 10.0 CGPA, Pimpri Chinchwad University · 2026",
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
  const [activeProject, setActiveProject] = useState(0);
  const [selectedGalaxyId, setSelectedGalaxyId] = useState<GalaxyCategory["id"]>("highlight");
  const [isHyperspaceTransition, setIsHyperspaceTransition] = useState(false);
  const [formStatus, setFormStatus] = useState("");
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

  const currentGalaxy = useMemo(
    () => galaxyCategories.find((g) => g.id === selectedGalaxyId) || galaxyCategories[0],
    [selectedGalaxyId],
  );
  const filteredProjects = useMemo(
    () => allProjects.filter((p) => p.categories.includes(selectedGalaxyId)),
    [selectedGalaxyId],
  );
  const project = filteredProjects[activeProject] || filteredProjects[0];

  const handleGalaxySelect = (galaxyId: GalaxyCategory["id"]) => {
    if (galaxyId === selectedGalaxyId) return;
    playInterfaceTone();
    setIsHyperspaceTransition(true);
    setSelectedGalaxyId(galaxyId);
    setActiveProject(0);
    setTimeout(() => {
      setIsHyperspaceTransition(false);
    }, 320);
  };

  return (
    <div className={`app ${darkSide ? "sith" : "jedi"}`}>
      {intro && (
        <div className="intro" role="dialog" aria-label="Hyperspace arrival">
          <div className="intro-stars" />
          <div className="ship-silhouette">◆</div>
          <div className="intro-copy">
            {/* <span>GALACTIC ARCHIVE // IDENTITY LINK</span> */}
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
          <img className="brand-mark" src="/initials.webp" alt="" width="36" height="36" />
          <span>
            <b>PARTH PETKAR</b>
            <small>PORTFOLIO</small>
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
            {darkSide ? "RED" : "BLUE"}
          </button>
          {/* <button
            className="icon-button sound"
            onClick={() => {
              if (!soundOn) playInterfaceTone(true);
              setSoundOn(!soundOn);
            }}
            aria-label={`${soundOn ? "Mute" : "Enable"} interface sound`}
          >
            <Icon name="volume" />
            <i className={!soundOn ? "muted" : ""} />
          </button> */}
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
                    href="https://www.linkedin.com/in/parth-v-petkar"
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
                src="/parth-petkar.webp"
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
              <span>IDENTITY</span>
              <strong>9.89</strong>
              <small>CGPA · B.TECH AI/ML</small>
            </div>
            {/* <div className="hero-index">01 / 08</div> */}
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
            index=""
            eyebrow=""
            title="ABOUT"
            accent="ME"
            copy=""
          />
          <div className="archive-layout">
            <div className="archive-photo">
              <div className="photo-rings" />
              <img src="/parth-petkar.webp" alt="" loading="lazy" />
              {/* <div className="photo-label">ARCHIVE PORTRAIT // VERIFIED</div> */}
            </div>
            <div className="archive-copy">
              <span className="data-label">PERSONAL RECORD // DECRYPTED</span>
              <p className="lead">
                Computer Science undergraduate specializing in {" "}
                <em>Artificial Intelligence & Machine Learning (9.89 CGPA, University Ranker)</em>, with hands-on experience designing and deploying full-stack AI systems.
              </p>
              <p>
                 My work spans the full AI/ML development lifecycle - from data preprocessing and model training to deployment - including projects like CNN-based image classifiers, predictive ML models, and LangChain-powered RAG chatbots backed by PostgreSQL/pgvector, taken from prototype to fully deployed, production-style applications.
              </p>
              <br></br>
              <p>
                Proficient in Python, PyTorch, Scikit-learn, FastAPI, Django, and React, with a strong foundation in data structures, algorithms, and database systems. I've applied these skills through internships at Infotact Solutions,IEEE EMBS Pune and SyntecxHub, and through independent projects covering Deep Learning, Computer Vision, Agentic AI, and SQL query optimization tools.
              </p>
              <br></br>
              <div className="archive-facts">
                <div>
                  <small>ACADEMIC SIGNAL</small>
                  <b>9.89 / 10.0 CGPA</b>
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
            index=""
            eyebrow=""
            title="THE"
            accent="SKILLS"
            copy="Explore the technologies, disciplines and engineering capabilities behind my journey."
          />
          <JediTrainingGrounds
            soundOn={soundOn}
            onNavigateToProjects={(projectId) => {
              const target = allProjects.find((p) => p.id === projectId);
              if (target) {
                let targetGalaxy = selectedGalaxyId;
                if (!target.categories.includes(selectedGalaxyId)) {
                  targetGalaxy = target.categories.includes("highlight")
                    ? "highlight"
                    : target.categories[0];
                  setSelectedGalaxyId(targetGalaxy);
                }
                const list = allProjects.filter((p) => p.categories.includes(targetGalaxy));
                const projIdx = list.findIndex((p) => p.id === projectId);
                setActiveProject(projIdx !== -1 ? projIdx : 0);
                scrollTo("projects");
              }
            }}
          />
        </section>

        <section id="projects" className="section projects-section">
          <SectionHeading
            index=""
            eyebrow=""
            title="DEVELOPED"
            accent="PROJECTS"
            copy="Explore the Projects developed over the years with different technologies."
          />

          {/* Galaxy Astrogation Sector Selector */}
          <div className="galaxy-selector-wrapper">
            <div className="galaxy-selector-header">
              <span className="galaxy-selector-tag">
                <span className="galaxy-beacon-dot" />
                SELECT PROJECT ACCORDING TO TECHNOLOGY/DOMAIN
              </span>
              <span className="galaxy-sector-status">
                ACTIVE SECTOR: <b>{currentGalaxy.sectorCode}</b>
              </span>
            </div>

            <div className="galaxy-selector-bar" role="tablist" aria-label="Select Galaxy Sector">
              {galaxyCategories.map((galaxy) => {
                const isActive = selectedGalaxyId === galaxy.id;
                const count = allProjects.filter((p) => p.categories.includes(galaxy.id)).length;
                return (
                  <button
                    key={galaxy.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`galaxy-sector-btn ${isActive ? "active" : ""}`}
                    style={{ "--galaxy-color": galaxy.themeColor } as React.CSSProperties}
                    onClick={() => handleGalaxySelect(galaxy.id)}
                    aria-label={`Enter ${galaxy.name} (${count} planetary systems)`}
                  >
                    <div className="sector-btn-meta">
                      <span className="sector-num">{galaxy.shortName}</span>
                      <span className="sector-count">{count} SYSTEMS</span>
                    </div>
                    <span className="sector-name">{galaxy.name}</span>
                    <span className="sector-lore">{galaxy.loreName}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mission-layout">
            <div
              className={`galaxy-map ${currentGalaxy.accentClass} ${
                isHyperspaceTransition ? "galaxy-hyperspace-active" : ""
              }`}
              aria-label={`Project galaxy selector: ${currentGalaxy.name}`}
            >
              <div className="galaxy-core" />
              <div className="system-orbit orbit-a" />
              <div className="system-orbit orbit-b" />
              {filteredProjects.map((item, index) => {
                const pos = getOrbitalPosition(index, filteredProjects.length);
                return (
                  <button
                    key={item.id}
                    className={`project-planet project-planet-${index + 1} ${
                      activeProject === index ? "active" : ""
                    }`}
                    style={
                      {
                        top: pos.top,
                        left: pos.left,
                        "--planet-color": item.color,
                      } as React.CSSProperties
                    }
                    onClick={() => {
                      playInterfaceTone();
                      setActiveProject(index);
                    }}
                    aria-label={`Open ${item.name}`}
                  >
                    <span style={{ "--planet-color": item.color } as React.CSSProperties} />
                    <small>{item.id}</small>
                    <b>{item.name}</b>
                  </button>
                );
              })}
              <div className="map-caption">
                {currentGalaxy.sectorCode} // 0{filteredProjects.length} SYSTEMS DETECTED
              </div>
            </div>

            <article className="mission-brief">
              <div className="scanner" />
              <header>
                <span>{currentGalaxy.shortName}</span>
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
                <div className="mission-links-container">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mission-link-btn"
                      aria-label={`View ${project.name} on GitHub`}
                    >
                      <span>GITHUB REPO</span> <i>↗</i>
                    </a>
                  )}
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mission-link-btn demo-btn"
                      aria-label={`View live telemetry of ${project.name}`}
                    >
                      <span>LIVE TELEMETRY</span> <i>↗</i>
                    </a>
                  )}
                </div>
                <div>
                  <button
                    onClick={() => {
                      playInterfaceTone();
                      setActiveProject(
                        (activeProject - 1 + filteredProjects.length) % filteredProjects.length,
                      );
                    }}
                    aria-label="Previous mission"
                  >
                    ← PREV
                  </button>
                  <span>
                    0{activeProject + 1} / 0{filteredProjects.length}
                  </span>
                  <button
                    onClick={() => {
                      playInterfaceTone();
                      setActiveProject((activeProject + 1) % filteredProjects.length);
                    }}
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
            index=""
            eyebrow=""
            title="GAINED"
            accent="EXPERIENCE"
            copy="A chronological roadmap of industry and research internships, engineering production systems and AI telemetry."
          />
          <InternshipRoadmap playSound={() => playInterfaceTone()} />
        </section>

        <section id="achievements" className="section honours-section">
          <SectionHeading
            index=""
            eyebrow=""
            title="ACHIEVEMENTS"
            accent="OVER THE YEARS"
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
                {/* <small>04 RECORDS</small> */}
              </header>
              {certificates.map((certificate, index) => (
                <div key={certificate}>
                  <span>0{index + 1}</span>
                  <p>{certificate}</p>
                  {/* <i>VERIFIED ENTRY</i> */}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section education-section">
          <SectionHeading
            index=""
            eyebrow=""
            title="LEARNING"
            accent="JOURNEY"
            copy="A focused academic path through years."
          />
          <div className="academy-record">
            <div className="academy-symbol">
              <img src="/assets/pcu-logo.svg" alt="PCU Logo" />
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
                  "Applied Statistical Techniques",
                  "Java Programming",
                  "Digital Image Processing",
                  "Artificial Intelligence",
                  "Computational Theory",
                  "Networking"
                ].map((course) => (
                  <span key={course}>{course}</span>
                ))}
              </div>
            </div>
            <div className="academy-stats">
              <div>
                <small>CURRENT CGPA</small>
                <b>9.89</b>
                <span>/ 10.0</span>
              </div>
              <div>
                <small>EXPECTED GRADUATION</small>
                <strong>AUGUST 2028</strong>
              </div>
              <div className="academy-rank">UNIVERSITY RANK 1 </div>
            </div>
          </div>
          <br></br>
          <div className="academy-record">
            <div className="academy-symbol">
              <img src="/assets/novel-logo.webp" alt="Novel Jr. College of Science & Commerce Logo" />
            </div>
            <div className="academy-main">
              <h3>Novel Junior College of Science & Commerce</h3>
              <p>12th</p>
              <strong>Higher Secondary Certificate, Maharashtra Board</strong>
              <div className="coursework">
                {[
                  "Science"
                ].map((course) => (
                  <span key={course}>{course}</span>
                ))}
              </div>
            </div>
            <div className="academy-stats">
              <div>
                <small>Achieved Percentage</small>
                <b>87.50</b>
                <span>/ 100 %</span>
              </div>
              <div>
                <small>COMPLETED</small>
                <strong>APRIL 2024</strong>
              </div>
              <div className="academy-rank">COLLEGE RANK 5 </div>
            </div>
          </div>
          <br></br>
          <div className="academy-record">
            <div className="academy-symbol">
              <img src={schoolLogo} alt="SNBP International School Logo" />
            </div>
            <div className="academy-main">
              <h3>SNBP International School, Morewadi</h3>
              <p>Jr.KG - 10th </p>
              <strong>Central Board of Secondary Education</strong>
              <div className="coursework">
                {[
                  "Schooling"
                ].map((course) => (
                  <span key={course}>{course}</span>
                ))}
              </div>
            </div>
            <div className="academy-stats">
              <div>
                <small>Achieved Percentage</small>
                <b>90.60</b>
                <span>/ 100 %</span>
              </div>
              <div>
                <small>COMPLETED</small>
                <strong>APRIL 2022</strong>
              </div>
              <div className="academy-rank">TOP 30 ACHIEVER</div>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="contact-grid">
            <div className="contact-copy">
              {/* <span className="data-label">08 // HOLO TRANSMISSION</span> */}
              <h2>
                CONTACT<em>ME</em>
              </h2>
              <p>
                Have a project, collaboration or opportunity in mind? Send a message and your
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
                  href="https://linkedin.com/in/parth-v-petkar"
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
                ENTER YOUR NAME
                <input name="name" required autoComplete="name" placeholder="Enter your name" />
              </label>
              <label>
                ENTER EMAIL ID
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Enter your email"
                />
              </label>
              <label>
                ENTER SUBJECT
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
          {/* <span className="brand-mark">P</span> */}
          <span>
            <b>PARTH PETKAR</b>
            <small>PERSONAL RECORD // 2026</small>
          </span>
        </div>
        <p>© {new Date().getFullYear()} Parth Petkar. Designed and engineered by Parth Petkar.</p>
        <button onClick={() => scrollTo("home")}>RETURN TO HOME ↑</button>
      </footer>

      <div className={`droid-dock ${droidOpen ? "open" : ""}`}>
        {droidOpen && (
          <div className="droid-menu">
            <span>BB UNIT // QUICK NAV</span>
            {[
              ["PROJECTS", "projects"],
              ["SKILLS", "skills"],
              ["CONTACT", "contact"],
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
