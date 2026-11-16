import React, { useState } from "react";
import { internshipsData, InternshipItem } from "../../data/internshipsData";

interface InternshipRoadmapProps {
  playSound?: (type?: string) => void;
}

export const InternshipRoadmap: React.FC<InternshipRoadmapProps> = ({ playSound }) => {
  const [expandedId, setExpandedId] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    if (playSound) playSound("click");
    setExpandedId((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const station1 = internshipsData[0];
  const station2 = internshipsData[1];
  const station3 = internshipsData[2];
  const station4 = internshipsData[3];

  const getBadgeText = (item: InternshipItem) => {
    if (item.badge) return item.badge;
    const badgeMap: Record<string, string> = {
      "01": "EXPEDITION // ML SYSTEMS",
      "02": "EXPEDITION // DUAL-MODAL AI",
      "03": "EXPEDITION // INTELLIGENCE GRAPH",
      "04": "EXPEDITION // AUTONOMOUS ARCHITECTURE",
    };
    return badgeMap[item.stationNumber] || `EXPEDITION // STATION ${item.stationNumber}`;
  };

  const renderStationCard = (item: InternshipItem, fallbackNum: string) => {
    const itemId = item.id || `intern-${item.stationNumber || fallbackNum}`;
    const isExpanded = !!expandedId[itemId];
    const isCurrent = item.status === "ACTIVE" || item.status === "CURRENT MISSION";
    const badgeText = getBadgeText(item);
    const techList = item.tech || [];
    const detailsList = item.details || [];

    return (
      <article
        key={itemId}
        className={`roadmap-card ${isCurrent ? "card-current" : "card-complete"} ${
          isExpanded ? "card-expanded" : ""
        }`}
        aria-label={`Internship station ${item.stationNumber || fallbackNum}: ${item.role} at ${item.org}`}
      >
        {/* Top Beacon Header */}
        <div className="roadmap-card-header">
          <div className="station-beacon-badge">
            <span className="beacon-ring" />
            <span className="beacon-number">{item.stationNumber || fallbackNum}</span>
          </div>

          <div className="roadmap-meta-block">
            <div className="roadmap-tag-row">
              <span className="roadmap-badge-text">{badgeText}</span>
              <span
                className={`roadmap-status-pill ${
                  isCurrent ? "status-current" : "status-done"
                }`}
              >
                <i className="status-dot" />
                {item.status}
              </span>
            </div>
            <span className="roadmap-period-pill">{item.period}</span>
          </div>
        </div>

        {/* Role & Org */}
        <div className="roadmap-card-body">
          <h3 className="roadmap-role-title">{item.role}</h3>
          <div className="roadmap-org-row">
            <strong className="roadmap-org-name">{item.org}</strong>
            <span className="roadmap-separator">·</span>
            <span className="roadmap-location">{item.location}</span>
          </div>

          <p className="roadmap-summary">{item.summary}</p>

          {/* Expandable Mission Achievements Log */}
          <div className={`roadmap-logs-drawer ${isExpanded ? "open" : ""}`}>
            <div className="roadmap-logs-inner">
              <span className="roadmap-logs-label">MISSION LOGS // FIELD DIRECTIVES</span>
              <ul className="roadmap-bullets-list">
                {detailsList.map((detail, idx) => (
                  <li key={idx}>
                    <span className="bullet-laser-arrow">›</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Footer: Tech chips & Expand button */}
        <div className="roadmap-card-footer">
          <div className="roadmap-tech-chips">
            {techList.slice(0, 4).map((tech) => (
              <span key={tech} className="roadmap-tech-tag">
                {tech}
              </span>
            ))}
            {techList.length > 4 && (
              <span className="roadmap-tech-tag extra">+{techList.length - 4}</span>
            )}
          </div>

          <button
            type="button"
            className="roadmap-expand-toggle"
            onClick={() => toggleExpand(itemId)}
            aria-expanded={isExpanded}
            aria-label={`${isExpanded ? "Collapse" : "Expand"} mission log for ${item.role}`}
          >
            <span>{isExpanded ? "COLLAPSE" : "DIRECTIVES"}</span>
            <i className={`toggle-chevron ${isExpanded ? "up" : "down"}`}>▾</i>
          </button>
        </div>
      </article>
    );
  };

  const renderStandbyCard = () => {
    return (
      <article
        key="intern-standby"
        className="roadmap-card card-standby"
        aria-label="Waypoint 04 standby for next engineering campaign"
      >
        <div className="roadmap-card-header">
          <div className="station-beacon-badge standby-beacon">
            <span className="beacon-ring standby-ring" />
            <span className="beacon-number">04</span>
          </div>

          <div className="roadmap-meta-block">
            <div className="roadmap-tag-row">
              <span className="roadmap-badge-text standby-badge">
                NEXT EXPEDITION // TRANSMISSION STANDBY
              </span>
              <span className="roadmap-status-pill status-standby">
                <i className="status-dot standby-dot" />
                AWAITING DISPATCH
              </span>
            </div>
            <span className="roadmap-period-pill">SECTOR 04 // UPCOMING CAMPAIGN</span>
          </div>
        </div>

        <div className="roadmap-card-body">
          <h3 className="roadmap-role-title standby-title">Next Engineering Frontier</h3>
          <div className="roadmap-org-row">
            <strong className="roadmap-org-name standby-org">Target Coordinates</strong>
            <span className="roadmap-separator">·</span>
            <span className="roadmap-location">Full-Time / Research Vector</span>
          </div>

          <p className="roadmap-summary standby-summary">
            Actively seeking software engineering, machine learning, and AI research opportunities. Ready to deploy production ML pipelines, multi-modal systems, and autonomous architectures.
          </p>
        </div>

        <div className="roadmap-card-footer">
          <div className="roadmap-tech-chips">
            <span className="roadmap-tech-tag standby-tag">Open for Roles</span>
            <span className="roadmap-tech-tag standby-tag">AI / ML Systems</span>
            <span className="roadmap-tech-tag standby-tag">Full-Stack AI</span>
          </div>
          <span className="standby-status-indicator">TRANSMISSION ACTIVE</span>
        </div>
      </article>
    );
  };

  return (
    <div className="internship-roadmap-wrapper">
      {/* Telemetry Status Bar */}
      <div className="roadmap-telemetry-header">
        <div className="telemetry-info-group">
          <span className="telemetry-radar-dot" />
          <span className="telemetry-label">
            HYPERLANE ROADMAP // EXPEDITIONS & APPLIED RESEARCH
          </span>
        </div>
        <div className="telemetry-vector-track">
          <span>VECTOR:</span>
          <b>01 → 02</b>
          <span className="turn-glyph">⤵ S-TURN</span>
          <b>03 ← {station4 ? "04" : "04 (STANDBY)"}</b>
        </div>
      </div>

      {/* Serpentine Roadmap Grid */}
      <div className="roadmap-serpentine-container">
        {/* ROW 1: Moves Left-to-Right (Station 01 -> Station 02) */}
        <div className="roadmap-row row-ltr">
          <div className="roadmap-slot slot-1">
            {station1 && renderStationCard(station1, "01")}
          </div>

          {/* Horizontal Laser Conduit linking 01 -> 02 */}
          <div className="horizontal-laser-conduit conduit-right" aria-hidden="true">
            <div className="laser-track-line" />
            <div className="laser-traveling-pulse pulse-right" />
            <div className="conduit-arrow-indicator">
              <span>›</span>
              <span>›</span>
              <span>›</span>
            </div>
            <span className="conduit-label">HYPERLANE 01 → 02</span>
          </div>

          <div className="roadmap-slot slot-2">
            {station2 && renderStationCard(station2, "02")}
          </div>
        </div>

        {/* SERPENTINE S-TURN: Clean laser line directly connecting Station 02 down to Station 03 */}
        <div className="roadmap-turn-corridor" aria-hidden="true">
          <div className="turn-corridor-slot-left" />
          <div className="turn-corridor-slot-mid" />
          <div className="turn-corridor-slot-right">
            <div className="vertical-laser-conduit">
              <div className="laser-vertical-line" />
              <div className="laser-traveling-pulse-down" />
            </div>
          </div>
        </div>

        {/* ROW 2: Reverses Right-to-Left (Station 03 <- Station 04 / Standby) */}
        <div className="roadmap-row row-rtl">
          {/* Slot 4 on the Left (Station 4 if available, or Standby Card) */}
          <div className="roadmap-slot slot-4">
            {station4 ? renderStationCard(station4, "04") : renderStandbyCard()}
          </div>

          {/* Horizontal Laser Conduit linking 03 <- 04 (Reverse Hyperlane) */}
          <div className="horizontal-laser-conduit conduit-left" aria-hidden="true">
            <div className="laser-track-line" />
            <div className="laser-traveling-pulse pulse-left" />
            <div className="conduit-arrow-indicator">
              <span>‹</span>
              <span>‹</span>
              <span>‹</span>
            </div>
            <span className="conduit-label">
              REVERSE HYPERLANE 03 ← {station4 ? "04" : "04"}
            </span>
          </div>

          {/* Slot 3 on the Right (Station 03 directly under Station 02) */}
          <div className="roadmap-slot slot-3">
            {station3 && renderStationCard(station3, "03")}
          </div>
        </div>
      </div>

      {/* Bottom Track Milestone */}
      <div className="roadmap-footer-telemetry">
        <span className="footer-status-mark">
          ◆ ALL {internshipsData.length} ACTIVE INTERNSHIP EXPEDITIONS VERIFIED ACROSS RESEARCH & PRODUCTION CODEBASES
        </span>
      </div>
    </div>
  );
};
