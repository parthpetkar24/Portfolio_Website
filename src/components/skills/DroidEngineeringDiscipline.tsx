import React, { useState } from "react";
import { Discipline, TechnologyItem } from "./skillsData";
import { TechnologyDetailPanel } from "./TechnologyDetailPanel";

interface DroidEngineeringDisciplineProps {
  discipline: Discipline;
  onSelectTechnology: (tech: TechnologyItem) => void;
  selectedTech: TechnologyItem | null;
  onNavigateToProjects?: (projectId: string) => void;
  playSound?: (type?: string) => void;
}

type DroidLayer = "ALL" | "FRONTEND" | "BACKEND" | "PROTOCOLS";

export const DroidEngineeringDiscipline: React.FC<DroidEngineeringDisciplineProps> = ({
  discipline,
  onSelectTechnology,
  selectedTech,
  onNavigateToProjects,
  playSound,
}) => {
  const [activeLayer, setActiveLayer] = useState<DroidLayer>("ALL");
  const [isScanning, setIsScanning] = useState(false);

  const activeTech = selectedTech || discipline.technologies[0];

  const handleLayerSelect = (layer: DroidLayer) => {
    setActiveLayer(layer);
    setIsScanning(true);
    setTimeout(() => setIsScanning(false), 900);
    if (playSound) playSound("droid");
  };

  const handleTechClick = (tech: TechnologyItem) => {
    onSelectTechnology(tech);
    if (playSound) playSound("click");
  };

  // Filter technologies based on droid component layer
  const filteredTechs = discipline.technologies.filter((tech) => {
    if (activeLayer === "ALL") return true;
    if (activeLayer === "FRONTEND") {
      return ["react", "typescript", "html-css"].includes(tech.id);
    }
    if (activeLayer === "BACKEND") {
      return ["django", "fastapi"].includes(tech.id);
    }
    if (activeLayer === "PROTOCOLS") {
      return ["websockets"].includes(tech.id);
    }
    return true;
  });

  return (
    <div className="jt-discipline-chamber droid-engineering-chamber">
      <div className="jt-chamber-headline">
        <span className="jt-chamber-code">{discipline.code}</span>
        <h3 className="jt-chamber-title">{discipline.title} // {discipline.subtitle}</h3>
        <p className="jt-chamber-desc">{discipline.description}</p>
        <span className="jt-chamber-lore-hint">
          ⚙ ASTROMECH WORKSTATION BLUEPRINT — SELECT MECHANICAL LAYERS TO INSPECT SYSTEM SCHEMATICS
        </span>
      </div>

      <div className="droid-engineering-grid">
        {/* Left Side: Interactive Astromech Blueprint */}
        <div className="droid-workstation-panel">
          <div className="workstation-header">
            <div className="workstation-tags">
              <span className="live-dot" /> SCHEMATIC // R2-SERIES ASTROMECH COMPONENT MAP
            </div>
            <span className="workstation-serial">REV. 4.9.2 // INDUSTRIAL AUTOMATON</span>
          </div>

          {/* Droid Blueprint Graphic & Hotspots */}
          <div className={`droid-blueprint-stage ${isScanning ? "scanning-active" : ""}`}>
            <div className="blueprint-grid-overlay" />
            <div className="blueprint-scan-line" />

            {/* SVG Astromech Schematic */}
            <svg
              className="droid-schematic-svg"
              viewBox="0 0 400 480"
              fill="none"
              stroke="currentColor"
              aria-label="Astromech Droid Technical Schematic"
            >
              {/* Technical Calibration Lines */}
              <circle cx="200" cy="240" r="180" stroke="rgba(0, 229, 255, 0.1)" strokeDasharray="4 6" />
              <line x1="20" y1="240" x2="380" y2="240" stroke="rgba(0, 229, 255, 0.15)" strokeWidth="0.8" />
              <line x1="200" y1="20" x2="200" y2="460" stroke="rgba(0, 229, 255, 0.15)" strokeWidth="0.8" />

              {/* LAYER 1: Optical Dome & Head (Frontend) */}
              <g
                className={`blueprint-part part-dome ${
                  activeLayer === "FRONTEND" || activeLayer === "ALL" ? "highlighted" : "dimmed"
                }`}
                onClick={() => handleLayerSelect("FRONTEND")}
              >
                <path
                  d="M120 160 A80 80 0 0 1 280 160 Z"
                  stroke="#00e5ff"
                  strokeWidth="2.5"
                  fill="rgba(0, 229, 255, 0.08)"
                />
                {/* Optical Eye Projector */}
                <circle cx="200" cy="115" r="18" stroke="#00e5ff" strokeWidth="2" fill="rgba(0, 229, 255, 0.25)" />
                <circle cx="200" cy="115" r="8" fill="#00e5ff" />
                {/* Holo Projector Sensor */}
                <rect x="235" y="125" width="16" height="12" rx="2" stroke="#00e5ff" strokeWidth="1.5" />
                {/* Status Indicator */}
                <rect x="150" y="130" width="20" height="6" stroke="#00e5ff" strokeWidth="1" />
                <text x="290" y="115" fill="#00e5ff" fontSize="10" fontFamily="monospace">
                  01 // OPTICAL DOME [UI/UX]
                </text>
                <line x1="255" y1="115" x2="285" y2="115" stroke="#00e5ff" strokeWidth="1" strokeDasharray="2 2" />
              </g>

              {/* LAYER 2: Processing Chassis & Power Core (Backend) */}
              <g
                className={`blueprint-part part-chassis ${
                  activeLayer === "BACKEND" || activeLayer === "ALL" ? "highlighted" : "dimmed"
                }`}
                onClick={() => handleLayerSelect("BACKEND")}
              >
                {/* Main Torso */}
                <rect
                  x="120"
                  y="165"
                  width="160"
                  height="170"
                  rx="6"
                  stroke="#10b981"
                  strokeWidth="2.5"
                  fill="rgba(16, 185, 129, 0.06)"
                />
                {/* Internal Logic Processing Cores */}
                <rect x="140" y="185" width="120" height="40" rx="3" stroke="#10b981" strokeWidth="1.5" />
                <line x1="140" y1="205" x2="260" y2="205" stroke="#10b981" strokeWidth="1" strokeDasharray="3 3" />
                {/* Data Ports */}
                <circle cx="160" cy="255" r="10" stroke="#10b981" strokeWidth="1.5" />
                <circle cx="200" cy="255" r="10" stroke="#10b981" strokeWidth="1.5" />
                <circle cx="240" cy="255" r="10" stroke="#10b981" strokeWidth="1.5" />
                {/* Core Power Vent */}
                <rect x="155" y="285" width="90" height="30" stroke="#10b981" strokeWidth="1.5" />
                <line x1="175" y1="285" x2="175" y2="315" stroke="#10b981" strokeWidth="1" />
                <line x1="200" y1="285" x2="200" y2="315" stroke="#10b981" strokeWidth="1" />
                <line x1="225" y1="285" x2="225" y2="315" stroke="#10b981" strokeWidth="1" />
                <text x="295" y="225" fill="#10b981" fontSize="10" fontFamily="monospace">
                  02 // CORE CHASSIS [API/SERVER]
                </text>
                <line x1="265" y1="225" x2="290" y2="225" stroke="#10b981" strokeWidth="1" strokeDasharray="2 2" />
              </g>

              {/* LAYER 3: Comms & Protocol Bus (WebSockets / Networking) */}
              <g
                className={`blueprint-part part-comms ${
                  activeLayer === "PROTOCOLS" || activeLayer === "ALL" ? "highlighted" : "dimmed"
                }`}
                onClick={() => handleLayerSelect("PROTOCOLS")}
              >
                {/* Subspace Comms Antenna */}
                <line x1="150" y1="75" x2="150" y2="20" stroke="#8b5cf6" strokeWidth="2" />
                <circle cx="150" cy="18" r="4" fill="#8b5cf6" />
                {/* Data Protocol Link Cables */}
                <path d="M115 220 Q80 230 85 280 Q90 330 115 340" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="4 4" />
                <path d="M285 220 Q320 230 315 280 Q310 330 285 340" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="4 4" />
                {/* Tread Footing */}
                <path d="M90 350 L115 350 L115 410 L75 410 Z" stroke="#8b5cf6" strokeWidth="1.8" />
                <path d="M310 350 L285 350 L285 410 L325 410 Z" stroke="#8b5cf6" strokeWidth="1.8" />
                <rect x="165" y="350" width="70" height="60" stroke="#8b5cf6" strokeWidth="1.8" />
                <text x="15" y="45" fill="#8b5cf6" fontSize="10" fontFamily="monospace">
                  03 // COMMS TRANSCEIVER [REAL-TIME]
                </text>
                <line x1="140" y1="40" x2="115" y2="40" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="2 2" />
              </g>
            </svg>
          </div>

          {/* Droid Subsystem Layer Switcher */}
          <div className="droid-layer-tabs" role="tablist" aria-label="Droid Component Layers">
            <button
              type="button"
              className={`layer-btn ${activeLayer === "ALL" ? "active" : ""}`}
              onClick={() => handleLayerSelect("ALL")}
            >
              ALL SUBSYSTEMS ({discipline.technologies.length})
            </button>
            <button
              type="button"
              className={`layer-btn frontend ${activeLayer === "FRONTEND" ? "active" : ""}`}
              onClick={() => handleLayerSelect("FRONTEND")}
            >
              01 // OPTICAL DOME (UI)
            </button>
            <button
              type="button"
              className={`layer-btn backend ${activeLayer === "BACKEND" ? "active" : ""}`}
              onClick={() => handleLayerSelect("BACKEND")}
            >
              02 // POWER CHASSIS (API)
            </button>
            <button
              type="button"
              className={`layer-btn protocols ${activeLayer === "PROTOCOLS" ? "active" : ""}`}
              onClick={() => handleLayerSelect("PROTOCOLS")}
            >
              03 // COMMS ARRAY (NET)
            </button>
          </div>

          {/* Technology Cards Grid for Droid Subsystem */}
          <div className="droid-tech-chips-grid">
            {filteredTechs.map((tech) => {
              const isSelected = activeTech.id === tech.id;
              return (
                <button
                  key={tech.id}
                  type="button"
                  className={`droid-tech-chip ${isSelected ? "selected" : ""}`}
                  style={{ "--tech-accent": tech.color } as React.CSSProperties}
                  onClick={() => handleTechClick(tech)}
                  aria-label={`Select ${tech.name}`}
                >
                  <div className="chip-icon">{tech.icon(tech.color)}</div>
                  <div className="chip-info">
                    <span className="chip-name">{tech.name}</span>
                    <span className="chip-category">{tech.category}</span>
                  </div>
                  <span className="chip-status-mark">{isSelected ? "●" : "○"}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Detailed Technology Panel */}
        <div className="droid-engineering-detail-container">
          <TechnologyDetailPanel
            tech={activeTech}
            onNavigateToProjects={onNavigateToProjects}
          />
        </div>
      </div>
    </div>
  );
};
