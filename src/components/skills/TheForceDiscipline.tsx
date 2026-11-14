import React, { useState } from "react";
import { Discipline, TechnologyItem } from "./skillsData";
import { TechnologyDetailPanel } from "./TechnologyDetailPanel";

interface TheForceDisciplineProps {
  discipline: Discipline;
  onSelectTechnology: (tech: TechnologyItem) => void;
  selectedTech: TechnologyItem | null;
  onNavigateToProjects?: (projectId: string) => void;
  playSound?: (type?: string) => void;
}

export const TheForceDiscipline: React.FC<TheForceDisciplineProps> = ({
  discipline,
  onSelectTechnology,
  selectedTech,
  onNavigateToProjects,
  playSound,
}) => {
  const [hoveredTechId, setHoveredTechId] = useState<string | null>(null);

  const activeTech = selectedTech || discipline.technologies[0];

  const handleSelect = (tech: TechnologyItem) => {
    onSelectTechnology(tech);
    if (playSound) playSound("lightsaber");
  };

  return (
    <div className="jt-discipline-chamber the-force-chamber">
      <div className="jt-chamber-headline">
        <span className="jt-chamber-code">{discipline.code}</span>
        <h3 className="jt-chamber-title">{discipline.title} // {discipline.subtitle}</h3>
        <p className="jt-chamber-desc">{discipline.description}</p>
        <span className="jt-chamber-lore-hint">
          ⚡ LIGHTSABER CALIBRATION MATRIX — SELECT A HILT TO IGNITE PLASMA BLADE
        </span>
      </div>

      <div className="the-force-grid">
        {/* Lightsaber Rack / Selector */}
        <div className="lightsaber-rack" role="tablist" aria-label="Programming Languages Lightsabers">
          {discipline.technologies.map((tech) => {
            const isSelected = activeTech.id === tech.id;
            const isHovered = hoveredTechId === tech.id;

            return (
              <div
                key={tech.id}
                className={`lightsaber-station ${isSelected ? "ignited" : ""} ${
                  isHovered ? "hovered" : ""
                }`}
                onMouseEnter={() => setHoveredTechId(tech.id)}
                onMouseLeave={() => setHoveredTechId(null)}
                onClick={() => handleSelect(tech)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    handleSelect(tech);
                  }
                }}
                aria-label={`Ignite ${tech.name} Lightsaber`}
              >
                {/* Tech Info Pill */}
                <div className="lightsaber-meta">
                  <div className="lightsaber-logo" style={{ color: tech.color }}>
                    {tech.icon(tech.color)}
                  </div>
                  <div className="lightsaber-text">
                    <span className="lightsaber-name">{tech.name}</span>
                    <span className="lightsaber-lore-tag" style={{ color: tech.color }}>
                      {tech.starWarsLore}
                    </span>
                  </div>
                  <span className="lightsaber-status-indicator" style={{ backgroundColor: tech.color }}>
                    {isSelected ? "IGNITED" : "STANDBY"}
                  </span>
                </div>

                {/* Lightsaber Weapon Assembly */}
                <div className="lightsaber-assembly">
                  {/* Hilt */}
                  <div className="lightsaber-hilt">
                    <div className="hilt-emitter" />
                    <div className="hilt-ring r1" />
                    <div className="hilt-body">
                      <div className="hilt-grip-ridges" />
                      <div
                        className="hilt-kyber-crystal"
                        style={{
                          backgroundColor: tech.color,
                          boxShadow: `0 0 10px ${tech.color}`,
                        }}
                      />
                    </div>
                    <div className="hilt-ring r2" />
                    <div className="hilt-pommel" />
                  </div>

                  {/* Plasma Blade */}
                  <div
                    className={`lightsaber-blade ${isSelected ? "blade-active" : ""}`}
                    style={
                      {
                        "--blade-color": tech.color,
                      } as React.CSSProperties
                    }
                  >
                    <div className="blade-core" />
                    <div className="blade-plasma-aura" />
                    <div className="blade-tip" />
                    {isSelected && (
                      <div className="blade-energy-particles">
                        <span className="spark s1" />
                        <span className="spark s2" />
                        <span className="spark s3" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Holographic Inspection View */}
        <div className="the-force-detail-container">
          <TechnologyDetailPanel
            tech={activeTech}
            onNavigateToProjects={onNavigateToProjects}
          />
        </div>
      </div>
    </div>
  );
};
