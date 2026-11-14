import React, { useState, useEffect, useCallback } from "react";
import { disciplinesData, Discipline, TechnologyItem } from "./skillsData";
import { TrainingProgressTracker } from "./TrainingProgressTracker";
import { TheForceDiscipline } from "./TheForceDiscipline";
import { ForceMasteryDiscipline } from "./ForceMasteryDiscipline";
import { DroidEngineeringDiscipline } from "./DroidEngineeringDiscipline";
import { GalacticEngineeringDiscipline } from "./GalacticEngineeringDiscipline";
import { MandalorianArmouryDiscipline } from "./MandalorianArmouryDiscipline";

interface JediTrainingGroundsProps {
  onNavigateToProjects?: (projectId: string) => void;
  soundOn?: boolean;
}

export const JediTrainingGrounds: React.FC<JediTrainingGroundsProps> = ({
  onNavigateToProjects,
  soundOn = false,
}) => {
  const [activeDisciplineId, setActiveDisciplineId] = useState<string | null>(null);
  const [selectedTech, setSelectedTech] = useState<TechnologyItem | null>(null);
  const [exploredIds, setExploredIds] = useState<string[]>([]);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  // Play synthetic interface tones
  const playSound = useCallback(
    (type: string = "tone") => {
      if (!soundOn) return;
      const AudioCtx =
        window.AudioContext ||
        (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      try {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        if (type === "lightsaber") {
          // Ignition swoosh + hum
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(220, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(580, ctx.currentTime + 0.15);
          osc.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 0.35);
          gain.gain.setValueAtTime(0.04, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.35);
        } else if (type === "neural") {
          // Synaptic chirp
          osc.type = "sine";
          osc.frequency.setValueAtTime(620, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(980, ctx.currentTime + 0.08);
          gain.gain.setValueAtTime(0.03, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.1);
        } else {
          // Standard tactile feedback
          osc.type = "triangle";
          osc.frequency.setValueAtTime(440, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(660, ctx.currentTime + 0.06);
          gain.gain.setValueAtTime(0.025, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.08);
        }
      } catch {
        // Silently handle any audio policy limits
      }
    },
    [soundOn]
  );

  // Enter a training discipline
  const handleSelectDiscipline = (id: string) => {
    setIsTransitioning(true);
    playSound("portal");

    setTimeout(() => {
      setActiveDisciplineId(id);
      const disc = disciplinesData.find((d) => d.id === id);
      if (disc && disc.technologies.length > 0) {
        setSelectedTech(disc.technologies[0]);
      }
      // Add to explored set
      setExploredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
      setIsTransitioning(false);
    }, 280);
  };

  // Return back to initial Jedi Training Grounds overview
  const handleBackToChamber = () => {
    setIsTransitioning(true);
    playSound("return");
    setTimeout(() => {
      setActiveDisciplineId(null);
      setSelectedTech(null);
      setIsTransitioning(false);
    }, 250);
  };

  const currentDiscipline = disciplinesData.find((d) => d.id === activeDisciplineId);

  return (
    <div className="jedi-training-grounds-wrapper">
      {/* Exploration Progress Tracker */}
      <TrainingProgressTracker
        exploredIds={exploredIds}
        activeDisciplineId={activeDisciplineId}
        onSelectDiscipline={handleSelectDiscipline}
      />

      {/* Main View Transition Container */}
      <div
        className={`jt-view-container ${isTransitioning ? "view-transitioning" : "view-ready"}`}
      >
        {activeDisciplineId === null || !currentDiscipline ? (
          /* ========================================================= */
          /* 1. MAIN INTERFACE – CINEMATIC JEDI TRAINING CHAMBER       */
          /* ========================================================= */
          <div className="jt-chamber-overview">
            <div className="jt-overview-header">
              <div className="jt-overview-holo-marker">
                <span className="holo-reticle-ring" />
                <span className="holo-reticle-dot" />
              </div>
              <h3 className="jt-overview-title">ENTER A TRAINING DISCIPLINE</h3>
              <p className="jt-overview-subtitle">
                Select one of the five holographic sanctums below to ignite technical environments,
                inspect neural topologies, astromech blueprints, and battle-tested engineering systems.
              </p>
            </div>

            {/* Five Interactive Holographic Portals */}
            <div className="jt-portals-grid" role="region" aria-label="Five Training Discipline Portals">
              {disciplinesData.map((discipline, idx) => {
                const isExplored = exploredIds.includes(discipline.id);

                return (
                  <div
                    key={discipline.id}
                    className={`jt-portal-card portal-${discipline.id} ${
                      isExplored ? "portal-visited" : ""
                    }`}
                    style={{ "--portal-accent": discipline.accentColor } as React.CSSProperties}
                    onClick={() => handleSelectDiscipline(discipline.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        handleSelectDiscipline(discipline.id);
                      }
                    }}
                    aria-label={`Enter Discipline ${discipline.number}: ${discipline.title} - ${discipline.subtitle}`}
                  >
                    {/* Portal Outer Frame Glow */}
                    <div className="portal-frame">
                      <div className="portal-corner c-tl" />
                      <div className="portal-corner c-tr" />
                      <div className="portal-corner c-bl" />
                      <div className="portal-corner c-br" />
                    </div>

                    <div className="portal-header">
                      <span className="portal-num">DISCIPLINE {discipline.number}</span>
                      <span className="portal-status-badge">
                        {isExplored ? "LOGGED ✓" : "UNEXPLORED ○"}
                      </span>
                    </div>

                    <div className="portal-visual-stage">
                      <div className="portal-holo-aura" />
                      {/* Discipline Specific Iconic Hologram Preview */}
                      <div className="portal-holo-icon-stage">
                        {discipline.id === "the-force" && (
                          <div className="portal-preview-lightsaber">
                            <div className="mini-saber-hilt" />
                            <div className="mini-saber-blade" />
                          </div>
                        )}
                        {discipline.id === "force-mastery" && (
                          <div className="portal-preview-neural">
                            <span className="neural-node n1" />
                            <span className="neural-node n2" />
                            <span className="neural-node n3" />
                            <span className="neural-node n4" />
                            <div className="neural-conn-svg" />
                          </div>
                        )}
                        {discipline.id === "droid-engineering" && (
                          <div className="portal-preview-droid">
                            <div className="mini-droid-dome" />
                            <div className="mini-droid-torso" />
                            <div className="mini-droid-scanner" />
                          </div>
                        )}
                        {discipline.id === "galactic-engineering" && (
                          <div className="portal-preview-bridge">
                            <div className="mini-destroyer-hull" />
                            <div className="mini-destroyer-bridge" />
                            <div className="mini-data-beam" />
                          </div>
                        )}
                        {discipline.id === "mandalorian-armoury" && (
                          <div className="portal-preview-armour">
                            <div className="mini-beskar-plate" />
                            <div className="mini-scan-laser" />
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="portal-content">
                      <span className="portal-code">{discipline.code}</span>
                      <h4 className="portal-title">{discipline.title}</h4>
                      <strong className="portal-subtitle">{discipline.subtitle}</strong>
                      <p className="portal-lore-sub">{discipline.loreSubtitle}</p>
                      <p className="portal-desc">{discipline.description}</p>
                    </div>

                    <div className="portal-footer">
                      <span className="portal-tech-count">
                        {discipline.technologies.length} TECHNOLOGIES
                      </span>
                      <span className="portal-enter-action">
                        ACCESS ENVIRONMENT →
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* ========================================================= */
          /* 2. DEDICATED DISCIPLINE ENVIRONMENT VIEW                  */
          /* ========================================================= */
          <div className="jt-active-discipline-view">
            {/* Top Navigation Bar: Back Button & Quick Switcher */}
            <div className="jt-discipline-nav-bar">
              <button
                type="button"
                className="jt-back-button"
                onClick={handleBackToChamber}
                aria-label="Return to Training Grounds Overview"
              >
                ‹ BACK TO TRAINING GROUNDS
              </button>

              <div className="jt-discipline-quick-switch" role="tablist" aria-label="Discipline Selector">
                {disciplinesData.map((d) => {
                  const isActive = d.id === currentDiscipline.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      className={`jt-quick-tab ${isActive ? "active" : ""}`}
                      onClick={() => handleSelectDiscipline(d.id)}
                      aria-selected={isActive}
                    >
                      <span className="quick-num">{d.number}</span>
                      <span className="quick-title">{d.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Training Chamber */}
            <div className="jt-active-chamber-content">
              {currentDiscipline.id === "the-force" && (
                <TheForceDiscipline
                  discipline={currentDiscipline}
                  selectedTech={selectedTech}
                  onSelectTechnology={setSelectedTech}
                  onNavigateToProjects={onNavigateToProjects}
                  playSound={playSound}
                />
              )}

              {currentDiscipline.id === "force-mastery" && (
                <ForceMasteryDiscipline
                  discipline={currentDiscipline}
                  selectedTech={selectedTech}
                  onSelectTechnology={setSelectedTech}
                  onNavigateToProjects={onNavigateToProjects}
                  playSound={playSound}
                />
              )}

              {currentDiscipline.id === "droid-engineering" && (
                <DroidEngineeringDiscipline
                  discipline={currentDiscipline}
                  selectedTech={selectedTech}
                  onSelectTechnology={setSelectedTech}
                  onNavigateToProjects={onNavigateToProjects}
                  playSound={playSound}
                />
              )}

              {currentDiscipline.id === "galactic-engineering" && (
                <GalacticEngineeringDiscipline
                  discipline={currentDiscipline}
                  selectedTech={selectedTech}
                  onSelectTechnology={setSelectedTech}
                  onNavigateToProjects={onNavigateToProjects}
                  playSound={playSound}
                />
              )}

              {currentDiscipline.id === "mandalorian-armoury" && (
                <MandalorianArmouryDiscipline
                  discipline={currentDiscipline}
                  selectedTech={selectedTech}
                  onSelectTechnology={setSelectedTech}
                  onNavigateToProjects={onNavigateToProjects}
                  playSound={playSound}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
