import React, { useState } from "react";
import { internshipsData, InternshipItem } from "../../data/internshipsData";

interface InternshipRoadmapProps {
  playSound?: (type?: string) => void;
}

export const InternshipRoadmap: React.FC<InternshipRoadmapProps> = ({ playSound }) => {
  const [expandedId, setExpandedId] = useState<Record<string, boolean>>({
    "intern-01": false,
    "intern-02": false,
    "intern-03": false,
    "intern-04": false,
  });

  const toggleExpand = (id: string) => {
    if (playSound) playSound("click");
    setExpandedId((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const station1 = internshipsData[0];
  const station2 = internshipsData[1];
  const station3 = internshipsData[2];
  const station4 = internshipsData[3];

  const renderStationCard = (item: InternshipItem, flowNumber: number) => {
    const isExpanded = !!expandedId[item.id];
    const isCurrent = item.status === "CURRENT MISSION";

    return (
      <article
        key={item.id}
        className={`roadmap-card ${isCurrent ? "card-current" : "card-complete"} ${
          isExpanded ? "card-expanded" : ""
        }`}
        aria-label={`Internship station ${item.stationNumber}: ${item.role} at ${item.org}`}
      >
        {/* Top Beacon Header */}
        <div className="roadmap-card-header">
          <div className="station-beacon-badge">
            <span className="beacon-ring" />
            <span className="beacon-number">{item.stationNumber}</span>
          </div>

          <div className="roadmap-meta-block">
            <div className="roadmap-tag-row">
              <span className="roadmap-badge-text">{item.badge}</span>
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
                {item.details.map((detail, idx) => (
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
            {item.tech.slice(0, 4).map((tech) => (
              <span key={tech} className="roadmap-tech-tag">
                {tech}
              </span>
            ))}
            {item.tech.length > 4 && (
              <span className="roadmap-tech-tag extra">+{item.tech.length - 4}</span>
            )}
          </div>

          <button
            type="button"
            className="roadmap-expand-toggle"
            onClick={() => toggleExpand(item.id)}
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
          <b>03 ← 04</b>
        </div>
      </div>

      {/* Serpentine Roadmap Grid */}
      <div className="roadmap-serpentine-container">
        {/* ROW 1: Moves Left-to-Right (Station 01 -> Station 02) */}
        <div className="roadmap-row row-ltr">
          <div className="roadmap-slot slot-1">{renderStationCard(station1, 1)}</div>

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

          <div className="roadmap-slot slot-2">{renderStationCard(station2, 2)}</div>
        </div>

        {/* SERPENTINE S-TURN: Turns down at the right end of viewport */}
        <div className="roadmap-elbow-connector" aria-hidden="true">
          <div className="elbow-bracket-line">
            <div className="elbow-laser-glow" />
            <div className="elbow-pulse-beam" />
          </div>
          <div className="elbow-telemetry-stamp">
            <span className="elbow-code">WAYPOINT CORRIDOR 02 ⤵ 03</span>
            <span className="elbow-direction">REVERSE VECTOR LINK</span>
          </div>
        </div>

        {/* ROW 2: Reverses Right-to-Left (Station 03 <- Station 04) */}
        <div className="roadmap-row row-rtl">
          {/* Slot 4 on the Left */}
          <div className="roadmap-slot slot-4">{renderStationCard(station4, 4)}</div>

          {/* Horizontal Laser Conduit linking 03 <- 04 */}
          <div className="horizontal-laser-conduit conduit-left" aria-hidden="true">
            <div className="laser-track-line" />
            <div className="laser-traveling-pulse pulse-left" />
            <div className="conduit-arrow-indicator">
              <span>‹</span>
              <span>‹</span>
              <span>‹</span>
            </div>
            <span className="conduit-label">REVERSE HYPERLANE 03 ← 04</span>
          </div>

          {/* Slot 3 on the Right */}
          <div className="roadmap-slot slot-3">{renderStationCard(station3, 3)}</div>
        </div>
      </div>

      {/* Bottom Track Milestone */}
      <div className="roadmap-footer-telemetry">
        <span className="footer-status-mark">
          ◆ ALL 04 INTERNSHIP STATIONS VERIFIED ACROSS PRODUCTION & RESEARCH CODEBASES
        </span>
      </div>
    </div>
  );
};
