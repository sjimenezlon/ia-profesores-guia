"use client";

import { useEffect, useState } from "react";

const formulas = [
  "∇²u = f",
  "∫₀^∞",
  "∂f/∂x",
  "Σᵢ₌₁ⁿ",
  "∀ε > 0",
  "λ₁ ≥ λ₂",
  "P(A|B)",
  "min cᵀx",
  "‖x‖₂",
  "det(A)",
  "∈ ℝⁿ",
  "O(n log n)",
  "∃ δ > 0",
  "lim x→∞",
  "E[X] = μ",
  "dx/dt",
  "⊗",
  "∝",
  "≈",
  "∞",
];

type FloatItem = {
  id: number;
  text: string;
  x: number;
  y: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  rotation: number;
};

export default function FloatingFormulas() {
  const [items, setItems] = useState<FloatItem[]>([]);

  useEffect(() => {
    const generated: FloatItem[] = Array.from({ length: 16 }, (_, i) => ({
      id: i,
      text: formulas[i % formulas.length],
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 8 + 10,
      opacity: Math.random() * 0.06 + 0.02,
      duration: Math.random() * 30 + 40,
      delay: Math.random() * -40,
      rotation: Math.random() * 30 - 15,
    }));
    setItems(generated);
  }, []);

  if (items.length === 0) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {items.map((item) => (
        <span
          key={item.id}
          className="absolute font-mono text-[#d4a853] select-none"
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
            fontSize: `${item.size}px`,
            opacity: item.opacity,
            transform: `rotate(${item.rotation}deg)`,
            animation: `floatFormula ${item.duration}s ease-in-out ${item.delay}s infinite alternate`,
          }}
        >
          {item.text}
        </span>
      ))}
    </div>
  );
}
