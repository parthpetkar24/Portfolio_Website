import React, { useState } from "react";
import { Discipline, TechnologyItem } from "./skillsData";
import { TechnologyDetailPanel } from "./TechnologyDetailPanel";

interface GalacticEngineeringDisciplineProps {
  discipline: Discipline;
  onSelectTechnology: (tech: TechnologyItem) => void;
  selectedTech: TechnologyItem | null;
  onNavigateToProjects?: (projectId: string) => void;
  playSound?: (type?: string) => void;
}

export const GalacticEngineeringDiscipline: React.FC<GalacticEngineeringDisciplineProps> = ({
  discipline,
  onSelectTechnology,
  selectedTech,
  onNavigateToProjects,
  playSound,
}) => {
  const [activeSystemId, setActiveSystemId] = useState<string>(
    selectedTech?.id || discipline.technologies[0].id
  );

  const activeTech = selectedTech || discipline.technologies[0];

  const handleSystemClick = (tech: TechnologyItem) => {
    setActiveSystemId(tech.id);
    onSelectTechnology(tech);
    if (playSound) playSound("command");
  };

  return (
    <div className="jt-discipline-chamber galactic-engineering-chamber">
      <div className="jt-chamber-headline">
        <span className="jt-chamber-code">{discipline.code}</span>
        <h3 className="jt-chamber-title">{discipline.title} // {discipline.subtitle}</h3>
        <p className="jt-chamber-desc">{discipline.description}</p>
        <span className="jt-chamber-lore-hint">
          🛸 STAR DESTROYER COMMAND BRIDGE — SELECT SHIP INFRASTRUCTURE MODULES TO ACCESS DATA VAULTS
        </span>
      </div>

      <div className="galactic-engineering-grid">
        {/* Left Side: Star Destroyer Command Bridge Console */}
        <div className="command-bridge-console">
          <div className="bridge-console-header">
            <div className="bridge-status-row">
              <span className="live-dot" />
              <span className="bridge-telemetry-tag">
                IMPERIAL STAR DESTROYER // SYSTEM TELEMETRY
              </span>
            </div>
            <div className="bridge-hull-integrity">
              <span>HULL INTEGRITY: 100%</span>
              <span className="bridge-bus-rate">DATA FLOW: 48.2 GB/S</span>
            </div>
          </div>

          {/* Animated Tactical Data Bus Header */}
          <div className="tactical-bus-bar" aria-hidden="true">
            <div className="bus-pulse-line p1" />
            <div className="bus-pulse-line p2" />
            <div className="bus-pulse-line p3" />
          </div>

          {/* Interactive Ship Systems Grid */}
          <div className="ship-systems-grid" role="tablist" aria-label="Ship Infrastructure Systems">
            {discipline.technologies.map((tech, index) => {
              const isSelected = activeTech.id === tech.id;

              return (
                <div
                  key={tech.id}
                  className={`ship-system-card ${isSelected ? "system-online" : ""}`}
                  style={{ "--sys-color": tech.color } as React.CSSProperties}
                  onClick={() => handleSystemClick(tech)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      handleSystemClick(tech);
                    }
                  }}
                  aria-label={`Select Ship System: ${tech.name}`}
                >
                  <div className="sys-header">
                    <span className="sys-subsystem-id">SYS // 0{index + 1}</span>
                    <span className="sys-status-badge">
                      <span className="sys-dot" /> ONLINE
                    </span>
                  </div>

                  <div className="sys-body">
                    <div className="sys-icon-container">{tech.icon(tech.color)}</div>
                    <div className="sys-info">
                      <h4 className="sys-name">{tech.name}</h4>
                      <span className="sys-lore-tag">{tech.starWarsLore}</span>
                      <p className="sys-category-label">{tech.category}</p>
                    </div>
                  </div>

                  {/* Telemetry Visualizer Bars */}
                  <div className="sys-telemetry-strip">
                    <div className="telemetry-bar-unit b1" />
                    <div className="telemetry-bar-unit b2" />
                    <div className="telemetry-bar-unit b3" />
                    <div className="telemetry-bar-unit b4" />
                    <div className="telemetry-bar-unit b5" />
                    <span className="telemetry-ping">{isSelected ? "ENGAGED" : "READY"}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Selected Technology Detail Panel */}
        <div className="galactic-engineering-detail-container">
          <TechnologyDetailPanel
            tech={activeTech}
            onNavigateToProjects={onNavigateToProjects}
          />
        </div>
      </div>
    </div>
  );
};
