"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type WorkflowNode = {
  id: string;
  label: string;
  icon: string;
  x: number;
  y: number;
  color: string;
  description: string;
};

const nodes: WorkflowNode[] = [
  {
    id: "idea",
    label: "Idea",
    icon: "💡",
    x: 50,
    y: 30,
    color: "#d4a853",
    description: "Define tu pregunta de investigación o el problema que quieres resolver",
  },
  {
    id: "buscar",
    label: "Buscar",
    icon: "🔍",
    x: 170,
    y: 80,
    color: "#5ce0d8",
    description: "Usa Google Scholar, Scopus o ChatGPT para encontrar papers y contexto",
  },
  {
    id: "analizar",
    label: "Analizar",
    icon: "🧠",
    x: 310,
    y: 30,
    color: "#e8758a",
    description: "Sube los papers a Claude Projects para análisis profundo y síntesis",
  },
  {
    id: "codigo",
    label: "Código",
    icon: "⚡",
    x: 450,
    y: 80,
    color: "#d4a853",
    description: "Genera código científico con Claude o Copilot en tu IDE",
  },
  {
    id: "escribir",
    label: "Escribir",
    icon: "✍️",
    x: 590,
    y: 30,
    color: "#5ce0d8",
    description: "Redacta y revisa tu manuscrito con Claude como Reviewer #2",
  },
  {
    id: "publicar",
    label: "Publicar",
    icon: "🚀",
    x: 710,
    y: 80,
    color: "#e8758a",
    description: "Prepara submission, responde reviewers, y presenta resultados",
  },
];

const connections = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  // Feedback loops
  [4, 2],
  [3, 1],
];

export default function InteractiveWorkflow() {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const svgW = 800;
  const svgH = 140;
  const nodeR = 28;

  return (
    <div className="glass-card p-6 md:p-8 overflow-hidden">
      <h4 className="font-display text-lg font-semibold text-[#e8e4dc] mb-2">
        Flujo de investigación con IA
      </h4>
      <p className="text-xs text-[#5a574f] mb-6 font-mono">
        Haz clic en cada nodo para ver detalles — observa cómo las flechas muestran ciclos de retroalimentación
      </p>

      <div className="overflow-x-auto pb-2 -mx-2 px-2">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="w-full min-w-[600px]"
          style={{ maxHeight: "180px" }}
        >
          {/* Connections */}
          {connections.map(([from, to], i) => {
            const a = nodes[from];
            const b = nodes[to];
            const cx = (a.x + nodeR + b.x + nodeR) / 2;
            const cy = Math.min(a.y + nodeR, b.y + nodeR) - (to - from > 1 ? 30 : 10);
            const isFeedback = to < from || to - from > 1;
            const isActive =
              activeNode === a.id ||
              activeNode === b.id ||
              hoveredNode === a.id ||
              hoveredNode === b.id;

            return (
              <g key={i}>
                <path
                  d={`M${a.x + nodeR} ${a.y + nodeR} Q${cx} ${cy} ${b.x + nodeR} ${b.y + nodeR}`}
                  fill="none"
                  stroke={isActive ? "#d4a853" : isFeedback ? "#5a574f" : "#3a372f"}
                  strokeWidth={isActive ? 1.5 : 0.8}
                  strokeDasharray={isFeedback ? "4 4" : "none"}
                  opacity={isActive ? 0.8 : 0.3}
                  className="transition-all duration-500"
                />
                {/* Animated dot on connection */}
                {isActive && (
                  <circle r="2" fill="#d4a853" opacity="0.8">
                    <animateMotion
                      dur={isFeedback ? "3s" : "2s"}
                      repeatCount="indefinite"
                      path={`M${a.x + nodeR} ${a.y + nodeR} Q${cx} ${cy} ${b.x + nodeR} ${b.y + nodeR}`}
                    />
                  </circle>
                )}
                {/* Arrow tip */}
                <circle
                  cx={b.x + nodeR}
                  cy={b.y + nodeR}
                  r="3"
                  fill="none"
                  stroke={isActive ? "#d4a853" : "#3a372f"}
                  strokeWidth="0.5"
                  opacity={isActive ? 0.6 : 0.2}
                />
              </g>
            );
          })}

          {/* Nodes */}
          {nodes.map((node) => {
            const isActive = activeNode === node.id;
            const isHovered = hoveredNode === node.id;

            return (
              <g
                key={node.id}
                className="cursor-pointer"
                onClick={() =>
                  setActiveNode(activeNode === node.id ? null : node.id)
                }
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
              >
                {/* Glow */}
                {(isActive || isHovered) && (
                  <circle
                    cx={node.x + nodeR}
                    cy={node.y + nodeR}
                    r={nodeR + 8}
                    fill={node.color}
                    opacity={0.08}
                    className="transition-all duration-500"
                  >
                    <animate
                      attributeName="r"
                      values={`${nodeR + 6};${nodeR + 12};${nodeR + 6}`}
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </circle>
                )}
                {/* Circle */}
                <circle
                  cx={node.x + nodeR}
                  cy={node.y + nodeR}
                  r={nodeR}
                  fill={isActive ? node.color : "#0c0c14"}
                  stroke={isActive || isHovered ? node.color : "#2a2a35"}
                  strokeWidth={isActive ? 2 : 1}
                  className="transition-all duration-300"
                />
                {/* Icon */}
                <text
                  x={node.x + nodeR}
                  y={node.y + nodeR + 1}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="18"
                  className="select-none"
                >
                  {node.icon}
                </text>
                {/* Label */}
                <text
                  x={node.x + nodeR}
                  y={node.y + nodeR * 2 + 16}
                  textAnchor="middle"
                  fill={isActive ? node.color : "#5a574f"}
                  fontSize="11"
                  fontFamily="var(--font-mono)"
                  className="transition-all duration-300 select-none"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Active node description */}
      <AnimatePresence mode="wait">
        {activeNode && (
          <motion.div
            key={activeNode}
            initial={{ opacity: 0, y: 10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div
              className="mt-4 p-4 rounded-lg border"
              style={{
                borderColor: `${nodes.find((n) => n.id === activeNode)!.color}30`,
                backgroundColor: `${nodes.find((n) => n.id === activeNode)!.color}08`,
              }}
            >
              <p className="text-sm text-[#9b978f]">
                <span
                  className="font-semibold"
                  style={{
                    color: nodes.find((n) => n.id === activeNode)!.color,
                  }}
                >
                  {nodes.find((n) => n.id === activeNode)!.label}:
                </span>{" "}
                {nodes.find((n) => n.id === activeNode)!.description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
