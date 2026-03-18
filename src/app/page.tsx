"use client";

import { useState } from "react";
import {
  Sparkles,
  TrendingUp,
  Grid3X3,
  Brain,
  Activity,
  Shield,
  Truck,
  GraduationCap,
  BookOpen,
  Code,
  ChevronDown,
  Zap,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Search,
  Filter,
  Copy,
  Check,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import PromptCard from "@/components/PromptCard";
import SectionHeader from "@/components/SectionHeader";
import {
  seccionesInvestigacion,
  seccionClases,
  seccionInvestigacion,
  seccionCodigo,
  tecnicasPrompting,
  comparativaIAs,
  flujosTrabajo,
  tipsAvanzados,
  erroresComunes,
} from "@/data/content";
import type { Seccion } from "@/data/content";

// Icon map
const iconMap: Record<string, React.ReactNode> = {
  TrendingUp: <TrendingUp className="w-5 h-5" />,
  Grid3x3: <Grid3X3 className="w-5 h-5" />,
  Brain: <Brain className="w-5 h-5" />,
  Activity: <Activity className="w-5 h-5" />,
  Shield: <Shield className="w-5 h-5" />,
  Truck: <Truck className="w-5 h-5" />,
  GraduationCap: <GraduationCap className="w-5 h-5" />,
  BookOpen: <BookOpen className="w-5 h-5" />,
  Code: <Code className="w-5 h-5" />,
};

// ============================================================
// HERO — Editorial/Magazine style
// ============================================================
function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center px-6 pt-20 pb-16 overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-[10%] w-[500px] h-[500px] rounded-full bg-[#d4a853]/[0.02] blur-[120px]" />
        <div className="absolute bottom-1/3 right-[15%] w-[400px] h-[400px] rounded-full bg-[#5ce0d8]/[0.015] blur-[100px]" />
        {/* Grid lines */}
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-white/[0.03] to-transparent" />
        <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-white/[0.02] to-transparent" />
      </div>

      <div className="max-w-5xl mx-auto text-center relative">
        {/* Overline */}
        <div className="animate-fade-in-up inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-[#d4a853]/15 bg-[#d4a853]/[0.04] mb-10">
          <Sparkles className="w-4 h-4 text-[#d4a853]" />
          <span className="text-[13px] text-[#d4a853]/80 font-medium tracking-wide">
            Guía interactiva para profesores universitarios — Marzo 2026
          </span>
        </div>

        {/* Main headline — editorial serif */}
        <h1 className="animate-fade-in-up delay-100 font-display text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.9] mb-8 tracking-tight">
          <span className="text-[#e8e4dc] block">Potencia tu</span>
          <span className="italic bg-clip-text text-transparent bg-gradient-to-r from-[#d4a853] via-[#e8b960] to-[#d4a853] animate-gradient block mt-2">
            investigación
          </span>
          <span className="text-[#e8e4dc] block mt-2">con IA</span>
        </h1>

        {/* Subheadline */}
        <p className="animate-fade-in-up delay-200 text-lg md:text-xl text-[#5a574f] max-w-2xl mx-auto mb-12 leading-relaxed font-light">
          Prompts avanzados, flujos de trabajo completos y técnicas de
          prompting para profesores de{" "}
          <span className="text-[#9b978f]">matemáticas</span>,{" "}
          <span className="text-[#9b978f]">computación</span> y{" "}
          <span className="text-[#9b978f]">analítica</span>. Con énfasis en{" "}
          <span className="text-[#d4a853] font-medium">Claude</span>.
        </p>

        {/* CTA buttons */}
        <div className="animate-fade-in-up delay-300 flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <button
            onClick={() =>
              document.getElementById("areas")?.scrollIntoView({ behavior: "smooth" })
            }
            className="group px-8 py-4 rounded-xl bg-gradient-to-r from-[#d4a853] to-[#a07d3a] text-[#06060b] font-semibold text-[15px] hover:from-[#e8b960] hover:to-[#d4a853] transition-all shadow-[0_0_40px_rgba(212,168,83,0.15)] hover:shadow-[0_0_60px_rgba(212,168,83,0.25)] flex items-center gap-2.5"
          >
            Explorar la guía
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() =>
              document.getElementById("tecnicas")?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-8 py-4 rounded-xl border border-white/[0.08] bg-white/[0.02] text-[#9b978f] font-medium text-[15px] hover:bg-white/[0.04] hover:border-white/[0.12] hover:text-[#e8e4dc] transition-all"
          >
            Técnicas de prompting
          </button>
        </div>

        {/* Stats grid */}
        <div className="animate-fade-in-up delay-400 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-3xl mx-auto">
          {[
            { num: "40+", label: "Prompts listos para copiar" },
            { num: "6", label: "Áreas de investigación" },
            { num: "9", label: "Técnicas de prompting" },
            { num: "4", label: "IAs comparadas" },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className={`glass-card p-5 text-center delay-${(i + 4) * 100}`}
            >
              <div className="font-display text-3xl md:text-4xl font-bold text-[#d4a853] mb-1">
                {stat.num}
              </div>
              <div className="text-[11px] text-[#5a574f] font-mono uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// ÁREAS DE INVESTIGACIÓN — Tabbed with search
// ============================================================
function AreasSection() {
  const [activeArea, setActiveArea] = useState(seccionesInvestigacion[0].id);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterNivel, setFilterNivel] = useState<string>("todos");

  const activeSeccion = seccionesInvestigacion.find((s) => s.id === activeArea)!;

  const filteredPrompts = activeSeccion.prompts.filter((p) => {
    const matchesSearch =
      searchTerm === "" ||
      p.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.descripcion.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesNivel = filterNivel === "todos" || p.nivel === filterNivel;
    return matchesSearch && matchesNivel;
  });

  return (
    <section id="areas" className="px-6 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          numero="01 — Investigación"
          titulo="Áreas de Investigación"
          subtitulo="Prompts de nivel experto diseñados para cada campo. Cada uno está calibrado para maximizar el potencial de la IA en tu especialidad."
          gradiente="from-emerald-400 to-teal-400"
        />

        {/* Area tabs — horizontal scrollable */}
        <div className="flex gap-2 mb-10 overflow-x-auto pb-2 -mx-2 px-2 scrollbar-hide">
          {seccionesInvestigacion.map((s) => (
            <button
              key={s.id}
              onClick={() => {
                setActiveArea(s.id);
                setSearchTerm("");
                setFilterNivel("todos");
              }}
              className={`flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-400 shrink-0 ${
                activeArea === s.id
                  ? `bg-gradient-to-r ${s.color} text-white shadow-lg shadow-emerald-500/10`
                  : "bg-white/[0.02] border border-white/[0.06] text-[#5a574f] hover:text-[#9b978f] hover:bg-white/[0.04]"
              }`}
            >
              {iconMap[s.icono]}
              <span className="hidden sm:inline">{s.titulo}</span>
            </button>
          ))}
        </div>

        {/* Active area intro */}
        <div className="glass-card p-6 md:p-8 mb-8 glow-gold">
          <h3
            className={`font-display text-2xl md:text-3xl font-semibold italic bg-clip-text text-transparent bg-gradient-to-r ${activeSeccion.color} mb-2`}
          >
            {activeSeccion.titulo}
          </h3>
          <p className="text-[13px] text-[#5a574f] font-mono mb-4 tracking-wide">
            {activeSeccion.subtitulo}
          </p>
          <p className="text-sm text-[#9b978f] leading-[1.8]">
            {activeSeccion.intro}
          </p>
        </div>

        {/* Search & filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5a574f]" />
            <input
              type="text"
              placeholder="Buscar prompts por título, descripción o tag..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/[0.02] border border-white/[0.06] text-sm text-[#e8e4dc] placeholder:text-[#5a574f]/60 focus:outline-none focus:border-[#d4a853]/30 focus:bg-white/[0.03] transition-all"
            />
          </div>
          <div className="flex items-center gap-1.5 bg-white/[0.02] border border-white/[0.06] rounded-xl px-2">
            <Filter className="w-3.5 h-3.5 text-[#5a574f] ml-1" />
            {["todos", "basico", "intermedio", "avanzado"].map((n) => (
              <button
                key={n}
                onClick={() => setFilterNivel(n)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  filterNivel === n
                    ? "bg-[#d4a853]/10 text-[#d4a853]"
                    : "text-[#5a574f] hover:text-[#9b978f]"
                }`}
              >
                {n === "todos"
                  ? "Todos"
                  : n.charAt(0).toUpperCase() + n.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Prompt cards */}
        <div className="space-y-4">
          {filteredPrompts.length > 0 ? (
            filteredPrompts.map((p) => <PromptCard key={p.id} prompt={p} />)
          ) : (
            <div className="text-center py-16 text-[#5a574f] font-display text-xl italic">
              No se encontraron prompts con esos filtros.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// GENERIC SECTION for Clases, Investigación, Código
// ============================================================
function GenericSection({
  seccion,
  numero,
}: {
  seccion: Seccion;
  numero: string;
}) {
  return (
    <section id={seccion.id} className="px-6 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          numero={numero}
          titulo={seccion.titulo}
          subtitulo={seccion.subtitulo}
          gradiente={seccion.color}
        />
        <div className="glass-card p-6 md:p-8 mb-8">
          <p className="text-sm text-[#9b978f] leading-[1.8]">{seccion.intro}</p>
        </div>
        <div className="space-y-4">
          {seccion.prompts.map((p) => (
            <PromptCard key={p.id} prompt={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// TÉCNICAS DE PROMPTING
// ============================================================
function TecnicasSection() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section id="tecnicas" className="px-6 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          numero="05 — Fundamentos"
          titulo="Técnicas de Prompting"
          subtitulo="Domina estas técnicas para obtener resultados un orden de magnitud mejores de cualquier IA."
          gradiente="from-[#d4a853] to-[#e8b960]"
        />

        <div className="grid md:grid-cols-2 gap-4">
          {tecnicasPrompting.map((t, i) => (
            <div
              key={i}
              className={`glass-card overflow-hidden cursor-pointer ${
                expanded === i
                  ? "border-[#d4a853]/20 shadow-[0_0_30px_rgba(212,168,83,0.05)]"
                  : ""
              }`}
              onClick={() => setExpanded(expanded === i ? null : i)}
            >
              <div className="p-5 md:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2.5 mb-2.5">
                      <div className="w-6 h-6 rounded-md bg-[#d4a853]/10 flex items-center justify-center">
                        <Zap className="w-3.5 h-3.5 text-[#d4a853]" />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-[#e8e4dc]">
                        {t.nombre}
                      </h3>
                    </div>
                    <p className="text-sm text-[#5a574f] leading-relaxed">
                      {t.descripcion}
                    </p>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#5a574f] shrink-0 transition-transform duration-400 ${
                      expanded === i ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </div>
              {expanded === i && (
                <div className="border-t border-white/[0.04] p-5 md:p-6 bg-black/20 space-y-4 animate-expand">
                  <div>
                    <span className="text-[10px] font-mono font-semibold text-[#d4a853]/60 uppercase tracking-widest">
                      Ejemplo
                    </span>
                    <p className="text-sm text-[#9b978f] mt-2 leading-relaxed font-mono text-[13px] whitespace-pre-wrap">
                      {t.ejemplo}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-semibold text-[#5ce0d8]/60 uppercase tracking-widest">
                      Cuándo usarla
                    </span>
                    <p className="text-sm text-[#5a574f] mt-2 leading-relaxed">
                      {t.cuando}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// COMPARATIVA DE IAs
// ============================================================
function ComparativaSection() {
  const [activeIA, setActiveIA] = useState(0);

  return (
    <section id="comparativa" className="px-6 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          numero="06 — Herramientas"
          titulo="Comparativa de IAs"
          subtitulo="Cada herramienta tiene fortalezas distintas. Usa la correcta para cada tarea — la estrategia multi-IA multiplica tu productividad."
          gradiente="from-[#5ce0d8] to-blue-400"
        />

        {/* IA selector tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {comparativaIAs.map((ia, i) => (
            <button
              key={i}
              onClick={() => setActiveIA(i)}
              className={`px-6 py-3 rounded-xl text-sm font-medium transition-all duration-400 ${
                activeIA === i
                  ? `bg-gradient-to-r ${ia.color} text-white shadow-lg`
                  : "bg-white/[0.02] border border-white/[0.06] text-[#5a574f] hover:text-[#9b978f] hover:bg-white/[0.04]"
              }`}
            >
              {ia.nombre}
            </button>
          ))}
        </div>

        {/* IA detail card */}
        {(() => {
          const ia = comparativaIAs[activeIA];
          return (
            <div className="glass-card p-8 md:p-10 animate-fade-in">
              <div className="mb-8">
                <h3
                  className={`font-display text-3xl md:text-4xl font-bold italic bg-clip-text text-transparent bg-gradient-to-r ${ia.color} mb-2`}
                >
                  {ia.nombre}
                </h3>
                <p className="text-xs font-mono text-[#5a574f] tracking-wide">
                  {ia.acceso}
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <div>
                  <h4 className="flex items-center gap-2 text-xs font-mono font-semibold text-emerald-400/70 uppercase tracking-widest mb-4">
                    <CheckCircle2 className="w-4 h-4" /> Fortalezas
                  </h4>
                  <ul className="space-y-3">
                    {ia.fortalezas.map((f, i) => (
                      <li
                        key={i}
                        className="text-sm text-[#9b978f] flex items-start gap-2.5 leading-relaxed"
                      >
                        <span className="text-emerald-500/40 mt-1.5 shrink-0">+</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-xs font-mono font-semibold text-[#e8758a]/70 uppercase tracking-widest mb-4">
                    <XCircle className="w-4 h-4" /> Limitaciones
                  </h4>
                  <ul className="space-y-3">
                    {ia.debilidades.map((d, i) => (
                      <li
                        key={i}
                        className="text-sm text-[#9b978f] flex items-start gap-2.5 leading-relaxed"
                      >
                        <span className="text-[#e8758a]/40 mt-1.5 shrink-0">-</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-xs font-mono font-semibold text-[#d4a853]/70 uppercase tracking-widest mb-4">
                    <Sparkles className="w-4 h-4" /> Mejor para
                  </h4>
                  <ul className="space-y-3">
                    {ia.mejorPara.map((m, i) => (
                      <li
                        key={i}
                        className="text-sm text-[#9b978f] flex items-start gap-2.5 leading-relaxed"
                      >
                        <span className="text-[#d4a853]/40 mt-1.5 shrink-0">*</span>
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </section>
  );
}

// ============================================================
// FLUJOS DE TRABAJO
// ============================================================
function FlujosSection() {
  const [activeFlujo, setActiveFlujo] = useState(0);
  const [copiedStep, setCopiedStep] = useState<number | null>(null);

  const flujo = flujosTrabajo[activeFlujo];

  const copyPrompt = async (text: string, stepIdx: number) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopiedStep(stepIdx);
    setTimeout(() => setCopiedStep(null), 2000);
  };

  return (
    <section id="flujos" className="px-6 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          numero="07 — Procesos"
          titulo="Flujos de Trabajo"
          subtitulo="Procesos paso a paso que combinan múltiples prompts y herramientas para lograr objetivos ambiciosos."
          gradiente="from-violet-400 to-purple-400"
        />

        <div className="flex flex-wrap gap-2 mb-10">
          {flujosTrabajo.map((f, i) => (
            <button
              key={f.id}
              onClick={() => {
                setActiveFlujo(i);
                setCopiedStep(null);
              }}
              className={`px-6 py-3 rounded-xl text-sm font-medium transition-all duration-400 ${
                activeFlujo === i
                  ? "bg-gradient-to-r from-violet-500 to-purple-500 text-white shadow-lg shadow-violet-500/10"
                  : "bg-white/[0.02] border border-white/[0.06] text-[#5a574f] hover:text-[#9b978f] hover:bg-white/[0.04]"
              }`}
            >
              {f.titulo}
            </button>
          ))}
        </div>

        <div className="glass-card p-6 md:p-8 mb-8">
          <p className="text-sm text-[#9b978f] leading-relaxed">
            {flujo.descripcion}
          </p>
        </div>

        {/* Steps — timeline style */}
        <div className="space-y-6">
          {flujo.pasos.map((paso, i) => (
            <div key={i} className="relative">
              {/* Timeline connector */}
              {i < flujo.pasos.length - 1 && (
                <div className="absolute left-[19px] top-[60px] w-px h-[calc(100%-40px)] bg-gradient-to-b from-violet-500/30 to-transparent" />
              )}

              <div className="glass-card overflow-hidden">
                <div className="p-6 flex items-start gap-5">
                  {/* Step number */}
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white shrink-0 shadow-lg shadow-violet-500/20">
                    {paso.numero}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-display text-xl font-semibold text-[#e8e4dc] mb-1">
                      {paso.titulo}
                    </h4>
                    <span className="text-xs font-mono text-violet-400/70 tracking-wide">
                      Herramienta: {paso.ia}
                    </span>
                  </div>
                </div>

                <div className="border-t border-white/[0.04]">
                  <div className="m-6 prompt-terminal p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-violet-500/50" />
                        <span className="w-2 h-2 rounded-full bg-purple-400/50" />
                        <span className="w-2 h-2 rounded-full bg-pink-400/50" />
                      </div>
                      <button
                        onClick={() => copyPrompt(paso.prompt, i)}
                        className="flex items-center gap-1.5 text-xs font-mono text-violet-400/70 hover:text-violet-300 transition-colors"
                      >
                        {copiedStep === i ? (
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
                    <pre className="text-[13px] text-[#c8c4bc] whitespace-pre-wrap font-mono leading-[1.7]">
                      {paso.prompt}
                    </pre>
                  </div>

                  <div className="mx-6 mb-6 flex items-start gap-3 p-4 rounded-lg bg-violet-500/[0.04] border border-violet-500/10">
                    <Zap className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-violet-300/60 leading-relaxed">
                      {paso.nota}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// TIPS AVANZADOS
// ============================================================
function TipsSection() {
  return (
    <section id="tips" className="px-6 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          numero="08 — Pro"
          titulo="Tips Avanzados"
          subtitulo="Funcionalidades que la mayoría de usuarios no conoce y que multiplican tu productividad investigativa."
          gradiente="from-[#d4a853] to-[#e8758a]"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tipsAvanzados.map((tip, i) => (
            <div
              key={i}
              className="glass-card p-6 md:p-7 group"
            >
              <h3 className="font-display text-lg font-semibold text-[#e8e4dc] mb-3 group-hover:text-[#d4a853] transition-colors">
                {tip.titulo}
              </h3>
              <p className="text-sm text-[#5a574f] mb-5 leading-relaxed">
                {tip.descripcion}
              </p>
              <div className="space-y-3">
                <div className="p-3.5 rounded-lg bg-[#d4a853]/[0.04] border border-[#d4a853]/10">
                  <span className="text-[9px] font-mono font-semibold text-[#d4a853]/60 uppercase tracking-[0.2em]">
                    Cómo
                  </span>
                  <p className="text-xs text-[#d4a853]/50 mt-1.5 leading-relaxed">
                    {tip.como}
                  </p>
                </div>
                <div className="p-3.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                  <span className="text-[9px] font-mono font-semibold text-[#5a574f] uppercase tracking-[0.2em]">
                    Ejemplo
                  </span>
                  <p className="text-xs text-[#5a574f] mt-1.5 leading-relaxed">
                    {tip.ejemplo}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// ERRORES COMUNES
// ============================================================
function ErroresSection() {
  return (
    <section id="errores" className="px-6 py-24 md:py-32 pb-40">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          numero="09 — Errores"
          titulo="Errores Comunes"
          subtitulo="Evita estos errores frecuentes para obtener resultados dramáticamente mejores."
          gradiente="from-[#e8758a] to-orange-400"
        />

        <div className="space-y-4">
          {erroresComunes.map((e, i) => (
            <div key={i} className="glass-card overflow-hidden">
              <div className="p-6 md:p-7">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-8 h-8 rounded-lg bg-[#e8758a]/10 flex items-center justify-center">
                    <AlertTriangle className="w-4 h-4 text-[#e8758a]" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#e8e4dc]">
                    {e.error}
                  </h3>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {/* Bad */}
                  <div className="p-5 rounded-xl bg-[#e8758a]/[0.04] border border-[#e8758a]/10">
                    <div className="flex items-center gap-2 mb-3">
                      <XCircle className="w-4 h-4 text-[#e8758a]/60" />
                      <span className="text-[10px] font-mono font-semibold text-[#e8758a]/60 uppercase tracking-widest">
                        Mal
                      </span>
                    </div>
                    <p className="text-sm text-[#e8758a]/40 italic leading-relaxed font-mono">
                      {e.ejemplo}
                    </p>
                  </div>
                  {/* Good */}
                  <div className="p-5 rounded-xl bg-emerald-500/[0.04] border border-emerald-500/10">
                    <div className="flex items-center gap-2 mb-3">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400/60" />
                      <span className="text-[10px] font-mono font-semibold text-emerald-400/60 uppercase tracking-widest">
                        Bien
                      </span>
                    </div>
                    <p className="text-sm text-emerald-300/40 leading-relaxed">
                      {e.correccion}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// MAIN PAGE
// ============================================================
export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <div className="section-divider" />
        <AreasSection />
        <div className="section-divider" />
        <GenericSection seccion={seccionClases} numero="02 — Docencia" />
        <div className="section-divider" />
        <GenericSection seccion={seccionInvestigacion} numero="03 — Papers" />
        <div className="section-divider" />
        <GenericSection seccion={seccionCodigo} numero="04 — Código" />
        <div className="section-divider" />
        <TecnicasSection />
        <div className="section-divider" />
        <ComparativaSection />
        <div className="section-divider" />
        <FlujosSection />
        <div className="section-divider" />
        <TipsSection />
        <div className="section-divider" />
        <ErroresSection />
      </main>

      {/* Footer */}
      <footer className="text-center py-12 border-t border-white/[0.04]">
        <p className="font-display text-lg italic text-[#d4a853]/30 mb-2">
          Codex IA
        </p>
        <p className="text-[11px] font-mono text-[#5a574f]/50 tracking-widest uppercase">
          Guía de IA para profesores universitarios — 2026
        </p>
      </footer>
    </>
  );
}
