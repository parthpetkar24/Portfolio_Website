import React from "react";
import { TechnologyItem } from "./skillsData";

interface TechnologyDetailPanelProps {
  tech: TechnologyItem | null;
  onClose?: () => void;
  onNavigateToProjects?: (projectId: string) => void;
}

export const TechnologyDetailPanel: React.FC<TechnologyDetailPanelProps> = ({
  tech,
  onClose,
  onNavigateToProjects,
}) => {
  if (!tech) return null;

  return (
    <aside className="jt-detail-panel" aria-label={`Details for ${tech.name}`}>
      <div className="jt-detail-header">
        <div className="jt-detail-top-meta">
          <span className="jt-detail-discipline-tag">
            {tech.disciplineName} // {tech.category}
          </span>
          {onClose && (
            <button
              type="button"
              className="jt-detail-close-btn"
              onClick={onClose}
              aria-label="Close detail panel"
            >
              ✕
            </button>
          )}
        </div>

        <div className="jt-detail-title-card">
          <div className="jt-detail-logo-wrapper" style={{ borderColor: tech.color }}>
            {tech.icon(tech.color)}
          </div>
          <div className="jt-detail-title-text">
            <h3 className="jt-detail-name">{tech.name}</h3>
            <span className="jt-detail-category-badge">{tech.category}</span>
          </div>
        </div>
      </div>

      <div className="jt-detail-body">
        {/* Short Description */}
        <div className="jt-detail-section">
          <h5 className="jt-detail-section-title">TECHNICAL ARCHITECTURE</h5>
          <p className="jt-detail-description">{tech.description}</p>
        </div>

        {/* Practical Applications */}
        <div className="jt-detail-section">
          <h5 className="jt-detail-section-title">PRACTICAL APPLICATIONS</h5>
          <ul className="jt-detail-app-list">
            {tech.applications.map((app, idx) => (
              <li key={idx} className="jt-detail-app-item">
                <span className="jt-app-bullet" style={{ backgroundColor: tech.color }} />
                <span>{app}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Projects */}
        <div className="jt-detail-section">
          <h5 className="jt-detail-section-title">
            PROJECTS & IMPLEMENTATIONS ({tech.projects.length})
          </h5>
          <div className="jt-detail-projects-grid">
            {tech.projects.map((proj, idx) => (
              <p key={`${proj.name}-${idx}`} className="jt-detail-project-card">
                <strong className="jt-project-name">{proj.name}</strong>
                <span className="jt-project-summary"> — {proj.summary}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};
