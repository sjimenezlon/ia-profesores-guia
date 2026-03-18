"use client";

import { useState, useRef } from "react";
import { Copy, Check, ChevronDown, Lightbulb } from "lucide-react";
import type { PromptExample } from "@/data/content";

const nivelConfig = {
  basico: { label: "Básico", class: "badge-basico" },
  intermedio: { label: "Intermedio", class: "badge-intermedio" },
  avanzado: { label: "Avanzado", class: "badge-avanzado" },
};

const iaLabels: Record<string, string> = {
  claude: "Claude",
  chatgpt: "ChatGPT",
  copilot: "Copilot",
  cualquiera: "Cualquier IA",
};

export default function PromptCard({ prompt }: { prompt: PromptExample }) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleCopy = async (e?: React.MouseEvent) => {
    e?.stopPropagation();
    try {
      await navigator.clipboard.writeText(prompt.prompt);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = prompt.prompt;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`group relative overflow-hidden rounded-xl border transition-all duration-500 ${
        expanded
          ? "bg-white/[0.03] border-[#d4a853]/20 shadow-[0_0_40px_rgba(212,168,83,0.05)]"
          : "bg-white/[0.015] border-white/[0.04] hover:border-white/[0.08] hover:bg-white/[0.025]"
      }`}
    >
      {/* Collapsed header */}
      <div
        className="p-5 md:p-6 cursor-pointer flex items-start justify-between gap-4"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex-1 min-w-0">
          {/* Badges row */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span
              className={`text-[10px] font-medium px-2 py-0.5 rounded-md uppercase tracking-widest ${nivelConfig[prompt.nivel].class}`}
            >
              {nivelConfig[prompt.nivel].label}
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/[0.04] text-[#9b978f] border border-white/[0.06]">
              {iaLabels[prompt.ia] || "Cualquier IA"}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-display text-xl md:text-[22px] font-semibold text-[#e8e4dc] mb-1.5 leading-tight">
            {prompt.titulo}
          </h3>
          <p className="text-sm text-[#5a574f] leading-relaxed">
            {prompt.descripcion}
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0 mt-1">
          <button
            onClick={(e) => handleCopy(e)}
            className={`p-2.5 rounded-lg transition-all duration-300 ${
              copied
                ? "bg-emerald-500/10 border border-emerald-500/30"
                : "bg-white/[0.03] border border-white/[0.06] hover:bg-[#d4a853]/10 hover:border-[#d4a853]/20"
            }`}
            title="Copiar prompt"
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <Copy className="w-4 h-4 text-[#5a574f] group-hover:text-[#d4a853] transition-colors" />
            )}
          </button>
          <ChevronDown
            className={`w-5 h-5 text-[#5a574f] transition-transform duration-500 ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </div>
      </div>

      {/* Expanded content */}
      {expanded && (
        <div ref={contentRef} className="animate-expand">
          {/* Prompt terminal */}
          <div className="mx-5 md:mx-6 mb-5 prompt-terminal p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#d4a853]/50" />
                <span className="w-2 h-2 rounded-full bg-[#5ce0d8]/50" />
                <span className="w-2 h-2 rounded-full bg-[#e8758a]/50" />
              </div>
              <button
                onClick={(e) => handleCopy(e)}
                className="flex items-center gap-1.5 text-xs font-mono text-[#d4a853]/70 hover:text-[#d4a853] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> copiado
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> copiar
                  </>
                )}
              </button>
            </div>
            <pre className="text-[13px] md:text-sm text-[#c8c4bc] whitespace-pre-wrap font-mono leading-[1.7] selection:bg-[#d4a853]/20">
              {prompt.prompt}
            </pre>
          </div>

          {/* Why section */}
          <div className="mx-5 md:mx-6 mb-5 flex items-start gap-3 p-4 rounded-lg bg-[#d4a853]/[0.04] border border-[#d4a853]/10">
            <Lightbulb className="w-5 h-5 text-[#d4a853] shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] font-mono font-semibold text-[#d4a853]/70 uppercase tracking-widest">
                Por qué funciona
              </span>
              <p className="text-sm text-[#9b978f] mt-1.5 leading-relaxed">
                {prompt.porque}
              </p>
            </div>
          </div>

          {/* Tags */}
          <div className="px-5 md:px-6 pb-5 flex flex-wrap gap-1.5">
            {prompt.tags.map((tag) => (
              <span key={tag} className="tag-pill">
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
