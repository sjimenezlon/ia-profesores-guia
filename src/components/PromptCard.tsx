"use client";

import { useState } from "react";
import { Copy, Check, ChevronDown, ChevronUp, Lightbulb } from "lucide-react";
import type { PromptExample } from "@/data/content";

const nivelColors = {
  basico: "bg-green-500/20 text-green-300 border-green-500/30",
  intermedio: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  avanzado: "bg-red-500/20 text-red-300 border-red-500/30",
};

const nivelLabels = {
  basico: "Basico",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
};

const iaColors: Record<string, string> = {
  claude: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  cualquiera: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  chatgpt: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  copilot: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
};

export default function PromptCard({ prompt }: { prompt: PromptExample }) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const textarea = document.createElement("textarea");
      textarea.value = prompt.prompt;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="glass-card overflow-hidden group hover:border-white/15 transition-all duration-300">
      {/* Header */}
      <div
        className="p-5 cursor-pointer flex items-start justify-between gap-4"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span
              className={`text-xs px-2 py-0.5 rounded-full border ${nivelColors[prompt.nivel]}`}
            >
              {nivelLabels[prompt.nivel]}
            </span>
            <span
              className={`text-xs px-2 py-0.5 rounded-full border ${iaColors[prompt.ia] || iaColors.cualquiera}`}
            >
              {prompt.ia === "claude"
                ? "Claude"
                : prompt.ia === "chatgpt"
                  ? "ChatGPT"
                  : prompt.ia === "copilot"
                    ? "Copilot"
                    : "Cualquier IA"}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-white/90 mb-1">
            {prompt.titulo}
          </h3>
          <p className="text-sm text-white/50">{prompt.descripcion}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0 mt-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleCopy();
            }}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/15 transition-colors"
            title="Copiar prompt"
          >
            {copied ? (
              <Check className="w-4 h-4 text-green-400" />
            ) : (
              <Copy className="w-4 h-4 text-white/60" />
            )}
          </button>
          {expanded ? (
            <ChevronUp className="w-5 h-5 text-white/40" />
          ) : (
            <ChevronDown className="w-5 h-5 text-white/40" />
          )}
        </div>
      </div>

      {/* Expanded content */}
      {expanded && (
        <div className="border-t border-white/5">
          {/* Prompt text */}
          <div className="p-5 bg-black/20">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-white/40 uppercase tracking-wider">
                Prompt
              </span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 text-xs text-amber-400/80 hover:text-amber-300 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> Copiado
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copiar prompt
                  </>
                )}
              </button>
            </div>
            <pre className="text-sm text-white/80 whitespace-pre-wrap font-[family-name:var(--font-geist-mono)] leading-relaxed">
              {prompt.prompt}
            </pre>
          </div>

          {/* Why section */}
          <div className="p-5 flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-medium text-amber-400/80 uppercase tracking-wider">
                Por que funciona
              </span>
              <p className="text-sm text-white/60 mt-1">{prompt.porque}</p>
            </div>
          </div>

          {/* Tags */}
          <div className="px-5 pb-4 flex flex-wrap gap-1.5">
            {prompt.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded bg-white/5 text-white/40"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
