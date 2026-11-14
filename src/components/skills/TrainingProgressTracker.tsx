import React from "react";
import { disciplinesData } from "./skillsData";

interface TrainingProgressTrackerProps {
  exploredIds: string[];
  activeDisciplineId: string | null;
  onSelectDiscipline: (id: string) => void;
}

export const TrainingProgressTracker: React.FC<TrainingProgressTrackerProps> = ({
  exploredIds,
  activeDisciplineId,
  onSelectDiscipline,
}) => {
  const total = disciplinesData.length;
  const count = exploredIds.length;
  const percentage = Math.round((count / total) * 100);

  return (
    <div className="jt-progress-tracker" aria-label="Jedi Training Exploration Progress">
      <div className="jt-progress-header">
        <div className="jt-progress-info">
          <span className="jt-progress-tag">
            <span className="jt-progress-pulse" />
            CHAMBER TELEMETRY // EXPLORATION LOG
          </span>
          <div className="jt-progress-title-row">
            <h4 className="jt-progress-heading">
              DISCIPLINES LOGGED: <span className="jt-accent-text">{count} / {total}</span>
            </h4>
            <span className="jt-progress-percent">{percentage}% EXPLORED</span>
          </div>
        </div>
        <div className="jt-progress-badge">
          {count === total ? (
            <span className="jt-status-complete">
              ★ JEDI ARCHIVIST STATUS UNLOCKED
            </span>
          ) : (
            <span className="jt-status-active">
              ◈ {total - count} DISCIPLINE{total - count > 1 ? "S" : ""} REMAINING
            </span>
          )}
        </div>
      </div>

      <div className="jt-progress-bar-container" role="progressbar" aria-valuenow={count} aria-valuemin={0} aria-valuemax={total}>
        <div className="jt-progress-bar-fill" style={{ width: `${percentage}%` }} />
      </div>

      <div className="jt-progress-pills">
        {disciplinesData.map((d) => {
          const isExplored = exploredIds.includes(d.id);
          const isActive = activeDisciplineId === d.id;
          return (
            <button
              key={d.id}
              type="button"
              className={`jt-progress-pill ${isExplored ? "explored" : "unexplored"} ${
                isActive ? "current" : ""
              }`}
              onClick={() => onSelectDiscipline(d.id)}
              aria-label={`Jump to ${d.title}: ${d.subtitle}`}
              title={`${d.number} - ${d.title} (${isExplored ? "Explored" : "Not yet explored"})`}
            >
              <span className="jt-pill-num">{d.number}</span>
              <span className="jt-pill-name">{d.title}</span>
              <span className="jt-pill-status">{isExplored ? "✓" : "○"}</span>
            </button>
          );
        })}
      </div>

      <p className="jt-progress-disclaimer">
        * Exploration progress tracks your navigation through the training grounds. All technologies reflect verified engineering and research experience.
      </p>
    </div>
  );
};
