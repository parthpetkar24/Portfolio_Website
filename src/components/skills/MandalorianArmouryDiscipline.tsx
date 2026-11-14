import React, { useState } from "react";
import { Discipline, TechnologyItem } from "./skillsData";
import { TechnologyDetailPanel } from "./TechnologyDetailPanel";

interface MandalorianArmouryDisciplineProps {
  discipline: Discipline;
  onSelectTechnology: (tech: TechnologyItem) => void;
  selectedTech: TechnologyItem | null;
  onNavigateToProjects?: (projectId: string) => void;
  playSound?: (type?: string) => void;
}

export const MandalorianArmouryDiscipline: React.FC<MandalorianArmouryDisciplineProps> = ({
  discipline,
  onSelectTechnology,
  selectedTech,
  onNavigateToProjects,
  playSound,
}) => {
  const [activeGearId, setActiveGearId] = useState<string>(
    selectedTech?.id || discipline.technologies[0].id
  );
  const [isScanning, setIsScanning] = useState(false);

  const activeTech = selectedTech || discipline.technologies[0];

  const handleGearSelect = (tech: TechnologyItem) => {
    setActiveGearId(tech.id);
    onSelectTechnology(tech);
    setIsScanning(true);
    setTimeout(() => setIsScanning(false), 800);
    if (playSound) playSound("armour");
  };

  return (
    <div className="jt-discipline-chamber mandalorian-armoury-chamber">
      <div className="jt-chamber-headline">
        <span className="jt-chamber-code">{discipline.code}</span>
        <h3 className="jt-chamber-title">{discipline.title} // {discipline.subtitle}</h3>
        <p className="jt-chamber-desc">{discipline.description}</p>
        <span className="jt-chamber-lore-hint">
          🛡 THE GREAT FORGE OF NEVARRO — SELECT BESKAR EQUIPMENT TO ENGAGE WEAPON WORKFLOW TELEMETRY
        </span>
      </div>

      <div className="mandalorian-armoury-grid">
        {/* Left Side: Beskar Equipment Vault Rack */}
        <div className="armoury-rack-vault">
          <div className="armoury-vault-header">
            <div className="vault-stamp">
              <span className="beskar-ingot-mark">BESKAR // 99.8% PURITY</span>
              <span className="vault-forge-tag">COVERT WEAPONRY // DEV SUITE</span>
            </div>
            <span className="vault-creed">"THIS IS THE WAY"</span>
          </div>

          {/* Interactive Metallic Scanner Beam */}
          <div className={`armoury-scan-stage ${isScanning ? "laser-scanning" : ""}`}>
            <div className="armoury-laser-beam" />
            <div className="armoury-rack-mesh" />

            {/* Equipment Racks */}
            <div className="equipment-slots-list" role="tablist" aria-label="Mandalorian Gear Slots">
              {discipline.technologies.map((tech, index) => {
                const isSelected = activeTech.id === tech.id;

                return (
                  <div
                    key={tech.id}
                    className={`gear-slot-card ${isSelected ? "slot-equipped" : ""}`}
                    onClick={() => handleGearSelect(tech)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        handleGearSelect(tech);
                      }
                    }}
                    aria-label={`Inspect ${tech.name} Beskar Gear`}
                  >
                    <div className="gear-slot-num">0{index + 1}</div>

                    <div className="gear-icon-well" style={{ borderColor: tech.color }}>
                      {tech.icon(tech.color)}
                    </div>

                    <div className="gear-info">
                      <div className="gear-name-row">
                        <h4 className="gear-name">{tech.name}</h4>
                        <span className="gear-tier-badge">{tech.category}</span>
                      </div>
                      <span className="gear-lore-designation" style={{ color: tech.color }}>
                        ✦ {tech.starWarsLore}
                      </span>
                    </div>

                    <div className="gear-selection-marker">
                      {isSelected ? (
                        <span className="marker-equipped">EQUIPPED</span>
                      ) : (
                        <span className="marker-standby">SLOT {index + 1}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Technology Detail Panel */}
        <div className="mandalorian-armoury-detail-container">
          <TechnologyDetailPanel
            tech={activeTech}
            onNavigateToProjects={onNavigateToProjects}
          />
        </div>
      </div>
    </div>
  );
};
