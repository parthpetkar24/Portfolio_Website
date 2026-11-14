import React, { useEffect, useRef, useCallback } from "react";
import { Discipline, TechnologyItem } from "./skillsData";
import { TechnologyDetailPanel } from "./TechnologyDetailPanel";

interface ForceMasteryDisciplineProps {
  discipline: Discipline;
  onSelectTechnology: (tech: TechnologyItem) => void;
  selectedTech: TechnologyItem | null;
  onNavigateToProjects?: (projectId: string) => void;
  playSound?: (type?: string) => void;
}

interface NodePosition {
  tech: TechnologyItem;
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  radius: number;
  connections: number[];
}

export const ForceMasteryDiscipline: React.FC<ForceMasteryDisciplineProps> = ({
  discipline,
  onSelectTechnology,
  selectedTech,
  onNavigateToProjects,
  playSound,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const activeTech = selectedTech || discipline.technologies[0];
  const activeTechRef = useRef<TechnologyItem>(activeTech);
  activeTechRef.current = activeTech;

  const hoveredIndexRef = useRef<number | null>(null);
  const mousePos = useRef({ x: -1000, y: -1000 });
  const rafId = useRef<number | null>(null);
  const nodesRef = useRef<NodePosition[]>([]);
  const pulsesRef = useRef<{ from: number; to: number; progress: number; speed: number }[]>([]);

  // Initialize network nodes with relative layout
  useEffect(() => {
    const techs = discipline.technologies;
    const layout = [
      { rx: 0.22, ry: 0.28 }, // 0: PyTorch (Deep Learning Core)
      { rx: 0.24, ry: 0.72 }, // 1: Scikit-learn (Classical ML)
      { rx: 0.52, ry: 0.20 }, // 2: Computer Vision
      { rx: 0.50, ry: 0.50 }, // 3: NLP & LLMs (Central Nexus)
      { rx: 0.54, ry: 0.80 }, // 4: Graph Neural Networks
      { rx: 0.82, ry: 0.50 }, // 5: Evaluation & Metrics
    ];

    const connectionsMap = [
      [2, 3],          // PyTorch -> CV, NLP
      [3, 4, 5],       // Scikit-learn -> NLP, GNN, Eval
      [0, 3, 5],       // CV -> PyTorch, NLP, Eval
      [0, 1, 2, 4, 5], // NLP -> All
      [1, 3, 5],       // GNN -> Scikit-learn, NLP, Eval
      [0, 1, 2, 3, 4], // Eval connects to all
    ];

    nodesRef.current = techs.map((tech, i) => {
      const pos = layout[i] || { rx: 0.3 + (i % 3) * 0.25, ry: 0.3 + Math.floor(i / 3) * 0.35 };
      return {
        tech,
        x: 0,
        y: 0,
        baseX: pos.rx,
        baseY: pos.ry,
        radius: 36,
        connections: connectionsMap[i] || [],
      };
    });

    pulsesRef.current = [
      { from: 0, to: 2, progress: 0.1, speed: 0.008 },
      { from: 0, to: 3, progress: 0.5, speed: 0.006 },
      { from: 1, to: 4, progress: 0.2, speed: 0.007 },
      { from: 3, to: 5, progress: 0.7, speed: 0.009 },
      { from: 2, to: 5, progress: 0.4, speed: 0.008 },
    ];
  }, [discipline.technologies]);

  // Main canvas animation loop - runs continuously without teardown on hover
  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    const height = 420; // Fixed canvas stage height - prevents workspace height shifting

    const handleResize = () => {
      if (!stage || !canvas) return;
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      // Re-project node positions
      nodesRef.current.forEach((node) => {
        node.x = node.baseX * width;
        node.y = node.baseY * height;
      });
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    let frameCount = 0;

    const render = () => {
      frameCount++;
      ctx.clearRect(0, 0, width, height);

      // Subtle background grid
      ctx.strokeStyle = "rgba(56, 189, 248, 0.04)";
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const nodes = nodesRef.current;
      const currentActive = activeTechRef.current;
      const currentHover = hoveredIndexRef.current;

      // Update node positions with gentle floating & mouse interaction
      nodes.forEach((node, i) => {
        node.x += Math.sin(frameCount * 0.02 + i) * 0.35;
        node.y += Math.cos(frameCount * 0.025 + i * 1.5) * 0.35;

        // Mouse repulsion
        const dx = node.x - mousePos.current.x;
        const dy = node.y - mousePos.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120 && dist > 0) {
          const force = (120 - dist) / 120;
          node.x += (dx / dist) * force * 3;
          node.y += (dy / dist) * force * 3;
        }

        // Return towards base position
        const targetX = node.baseX * width;
        const targetY = node.baseY * height;
        node.x += (targetX - node.x) * 0.03;
        node.y += (targetY - node.y) * 0.03;
      });

      // Draw Synaptic Connection Lines
      nodes.forEach((node, i) => {
        node.connections.forEach((connIdx) => {
          if (connIdx <= i) return;
          const targetNode = nodes[connIdx];
          if (!targetNode) return;

          const isNodeActive =
            currentActive.id === node.tech.id || currentActive.id === targetNode.tech.id;
          const isNodeHovered = currentHover === i || currentHover === connIdx;

          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(targetNode.x, targetNode.y);

          if (isNodeActive) {
            ctx.strokeStyle = "rgba(56, 189, 248, 0.75)";
            ctx.lineWidth = 2.5;
            ctx.shadowColor = "#38bdf8";
            ctx.shadowBlur = 12;
          } else if (isNodeHovered) {
            ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
            ctx.lineWidth = 1.8;
            ctx.shadowColor = "#38bdf8";
            ctx.shadowBlur = 6;
          } else {
            ctx.strokeStyle = "rgba(56, 189, 248, 0.15)";
            ctx.lineWidth = 1;
            ctx.shadowBlur = 0;
          }
          ctx.stroke();
          ctx.shadowBlur = 0;
        });
      });

      // Update and draw neural energy pulses
      pulsesRef.current.forEach((pulse) => {
        pulse.progress += pulse.speed;
        if (pulse.progress >= 1) {
          pulse.progress = 0;
          const fromNode = nodes[pulse.from];
          if (fromNode && fromNode.connections.length > 0) {
            pulse.to = fromNode.connections[Math.floor(Math.random() * fromNode.connections.length)];
          }
        }

        const nodeA = nodes[pulse.from];
        const nodeB = nodes[pulse.to];
        if (nodeA && nodeB) {
          const px = nodeA.x + (nodeB.x - nodeA.x) * pulse.progress;
          const py = nodeA.y + (nodeB.y - nodeA.y) * pulse.progress;

          ctx.beginPath();
          ctx.arc(px, py, 3.5, 0, Math.PI * 2);
          ctx.fillStyle = "#ffffff";
          ctx.shadowColor = "#38bdf8";
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // Draw Nodes
      nodes.forEach((node, i) => {
        const isSelected = currentActive.id === node.tech.id;
        const isHovered = currentHover === i;

        // Outer Aura Ring
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius + (isSelected ? 10 : 4), 0, Math.PI * 2);
        ctx.strokeStyle = isSelected
          ? node.tech.color
          : isHovered
          ? "rgba(56, 189, 248, 0.6)"
          : "rgba(56, 189, 248, 0.25)";
        ctx.lineWidth = isSelected ? 2.5 : 1.2;
        if (isSelected) {
          ctx.shadowColor = node.tech.color;
          ctx.shadowBlur = 16;
        }
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Inner glowing body
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = isSelected
          ? "rgba(10, 30, 48, 0.95)"
          : isHovered
          ? "rgba(8, 24, 38, 0.9)"
          : "rgba(4, 16, 26, 0.85)";
        ctx.fill();

        ctx.strokeStyle = isSelected ? "#ffffff" : node.tech.color;
        ctx.lineWidth = isSelected ? 2 : 1;
        ctx.stroke();

        // Node Short Label
        ctx.font = `bold ${isSelected ? "13px" : "11px"} monospace`;
        ctx.fillStyle = isSelected ? "#ffffff" : node.tech.color;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(node.tech.shortName, node.x, node.y - 4);

        // Subtext / Indicator
        ctx.font = "8px monospace";
        ctx.fillStyle = isSelected ? "#38bdf8" : "rgba(255, 255, 255, 0.5)";
        ctx.fillText(isSelected ? "ACTIVE" : "NODE", node.x, node.y + 11);
      });

      rafId.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  // Pointer interactions with direct refs - zero React re-render overhead on move
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mousePos.current = { x, y };

    let foundIndex: number | null = null;
    nodesRef.current.forEach((node, i) => {
      const dx = node.x - x;
      const dy = node.y - y;
      if (Math.sqrt(dx * dx + dy * dy) <= node.radius + 6) {
        foundIndex = i;
      }
    });

    hoveredIndexRef.current = foundIndex;
    canvas.style.cursor = foundIndex !== null ? "pointer" : "crosshair";
  }, []);

  const handleCanvasClick = useCallback(() => {
    if (hoveredIndexRef.current !== null && nodesRef.current[hoveredIndexRef.current]) {
      const clickedTech = nodesRef.current[hoveredIndexRef.current].tech;
      onSelectTechnology(clickedTech);
      if (playSound) playSound("neural");
    }
  }, [onSelectTechnology, playSound]);

  const handleMouseLeave = useCallback(() => {
    mousePos.current = { x: -1000, y: -1000 };
    hoveredIndexRef.current = null;
    if (canvasRef.current) {
      canvasRef.current.style.cursor = "default";
    }
  }, []);

  return (
    <div className="jt-discipline-chamber force-mastery-chamber">
      <div className="jt-chamber-headline">
        <span className="jt-chamber-code">{discipline.code}</span>
        <h3 className="jt-chamber-title">{discipline.title} // {discipline.subtitle}</h3>
        <p className="jt-chamber-desc">{discipline.description}</p>
        <span className="jt-chamber-lore-hint">
          ✦ HOLOGRAPHIC SYNAPTIC MATRIX — INTERACT WITH NODES TO EXPLORE NEURAL WEIGHTS
        </span>
      </div>

      <div className="force-mastery-grid">
        {/* Interactive Neural Canvas Visualizer */}
        <div className="neural-canvas-container">
          <div className="neural-overlay-badge">
            <span className="live-dot" /> LIVE NEURAL TOPOLOGY // 6 ACTIVE LAYERS
          </div>

          <div className="neural-canvas-stage" ref={stageRef}>
            <canvas
              ref={canvasRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onClick={handleCanvasClick}
              aria-label="Interactive Holographic Neural Network"
            />
          </div>

          {/* Quick Node Pills for Touch & Accessibility */}
          <div className="neural-quick-pills" role="tablist" aria-label="Neural Network Technologies">
            {discipline.technologies.map((tech) => {
              const isSelected = activeTech.id === tech.id;
              return (
                <button
                  key={tech.id}
                  type="button"
                  className={`neural-pill ${isSelected ? "active" : ""}`}
                  style={{ "--pill-color": tech.color } as React.CSSProperties}
                  onClick={() => {
                    onSelectTechnology(tech);
                    if (playSound) playSound("neural");
                  }}
                >
                  <span className="pill-dot" />
                  <span className="pill-name">{tech.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Technology Details */}
        <div className="force-mastery-detail-container">
          <TechnologyDetailPanel
            tech={activeTech}
            onNavigateToProjects={onNavigateToProjects}
          />
        </div>
      </div>
    </div>
  );
};
