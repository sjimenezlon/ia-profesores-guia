"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type IAData = {
  nombre: string;
  color: string;
  scores: number[]; // 0-100
};

const dimensions = [
  "Matemáticas",
  "Código",
  "Búsqueda",
  "Contexto",
  "Imágenes",
  "Escritura",
];

const ias: IAData[] = [
  {
    nombre: "Claude",
    color: "#d4a853",
    scores: [95, 92, 20, 90, 10, 93],
  },
  {
    nombre: "ChatGPT",
    color: "#5ce0d8",
    scores: [75, 78, 90, 60, 85, 75],
  },
  {
    nombre: "Copilot",
    color: "#7c8cf5",
    scores: [30, 88, 15, 70, 5, 25],
  },
  {
    nombre: "Gemini",
    color: "#e8758a",
    scores: [65, 65, 85, 95, 80, 65],
  },
];

export default function RadarChart() {
  const [activeIAs, setActiveIAs] = useState<Set<string>>(
    new Set(["Claude", "ChatGPT"])
  );
  const [hoveredIA, setHoveredIA] = useState<string | null>(null);

  const cx = 160;
  const cy = 140;
  const maxR = 110;
  const levels = 5;
  const n = dimensions.length;

  const angleStep = (Math.PI * 2) / n;
  const startAngle = -Math.PI / 2;

  const getPoint = (index: number, value: number) => {
    const angle = startAngle + index * angleStep;
    const r = (value / 100) * maxR;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  };

  const getPolygonPoints = (scores: number[]) =>
    scores.map((s, i) => getPoint(i, s)).map((p) => `${p.x},${p.y}`).join(" ");

  const toggleIA = (name: string) => {
    setActiveIAs((prev) => {
      const next = new Set(prev);
      if (next.has(name)) {
        if (next.size > 1) next.delete(name);
      } else {
        next.add(name);
      }
      return next;
    });
  };

  return (
    <div className="glass-card p-6 md:p-8">
      <h4 className="font-display text-lg font-semibold text-[#e8e4dc] mb-2">
        Comparación visual por capacidad
      </h4>
      <p className="text-xs text-[#5a574f] mb-4 font-mono">
        Selecciona las IAs para comparar — pasa el mouse sobre el gráfico para ver valores
      </p>

      {/* IA toggles */}
      <div className="flex flex-wrap gap-2 mb-6">
        {ias.map((ia) => (
          <button
            key={ia.nombre}
            onClick={() => toggleIA(ia.nombre)}
            onMouseEnter={() => setHoveredIA(ia.nombre)}
            onMouseLeave={() => setHoveredIA(null)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
              activeIAs.has(ia.nombre)
                ? "border-opacity-30 bg-opacity-10"
                : "border-white/[0.06] bg-white/[0.02] opacity-40"
            }`}
            style={{
              borderColor: activeIAs.has(ia.nombre)
                ? `${ia.color}40`
                : undefined,
              backgroundColor: activeIAs.has(ia.nombre)
                ? `${ia.color}15`
                : undefined,
              color: activeIAs.has(ia.nombre) ? ia.color : "#5a574f",
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: ia.color }}
            />
            {ia.nombre}
          </button>
        ))}
      </div>

      {/* Radar SVG */}
      <div className="flex justify-center">
        <svg
          viewBox={`0 0 ${cx * 2} ${cy * 2 + 20}`}
          className="w-full max-w-[400px]"
        >
          {/* Grid levels */}
          {Array.from({ length: levels }, (_, level) => {
            const r = ((level + 1) / levels) * maxR;
            const points = Array.from({ length: n }, (_, i) => {
              const angle = startAngle + i * angleStep;
              return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
            }).join(" ");
            return (
              <polygon
                key={level}
                points={points}
                fill="none"
                stroke="#ffffff"
                strokeWidth="0.3"
                opacity={0.06}
              />
            );
          })}

          {/* Axis lines */}
          {dimensions.map((_, i) => {
            const end = getPoint(i, 100);
            return (
              <line
                key={i}
                x1={cx}
                y1={cy}
                x2={end.x}
                y2={end.y}
                stroke="#ffffff"
                strokeWidth="0.3"
                opacity={0.08}
              />
            );
          })}

          {/* Data polygons */}
          {ias.map((ia) => {
            if (!activeIAs.has(ia.nombre)) return null;
            const isHovered = hoveredIA === ia.nombre;
            return (
              <motion.g key={ia.nombre}>
                <motion.polygon
                  points={getPolygonPoints(ia.scores)}
                  fill={ia.color}
                  fillOpacity={isHovered ? 0.15 : 0.08}
                  stroke={ia.color}
                  strokeWidth={isHovered ? 2 : 1}
                  strokeOpacity={isHovered ? 0.8 : 0.4}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: `${cx}px ${cy}px` }}
                />
                {/* Data points */}
                {ia.scores.map((score, i) => {
                  const p = getPoint(i, score);
                  return (
                    <motion.circle
                      key={i}
                      cx={p.x}
                      cy={p.y}
                      r={isHovered ? 4 : 3}
                      fill={ia.color}
                      opacity={isHovered ? 1 : 0.6}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        duration: 0.3,
                        delay: i * 0.05,
                      }}
                    />
                  );
                })}
              </motion.g>
            );
          })}

          {/* Dimension labels */}
          {dimensions.map((dim, i) => {
            const p = getPoint(i, 120);
            return (
              <text
                key={i}
                x={p.x}
                y={p.y}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#5a574f"
                fontSize="10"
                fontFamily="var(--font-mono)"
                className="select-none"
              >
                {dim}
              </text>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
