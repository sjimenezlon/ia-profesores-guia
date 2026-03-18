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
  ChevronUp,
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
  TrendingUp: <TrendingUp className="w-6 h-6" />,
  Grid3x3: <Grid3X3 className="w-6 h-6" />,
  Brain: <Brain className="w-6 h-6" />,
  Activity: <Activity className="w-6 h-6" />,
  Shield: <Shield className="w-6 h-6" />,
  Truck: <Truck className="w-6 h-6" />,
  GraduationCap: <GraduationCap className="w-6 h-6" />,
  BookOpen: <BookOpen className="w-6 h-6" />,
  Code: <Code className="w-6 h-6" />,
};

// ============================================================
// HERO
// ============================================================
function Hero() {
  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center justify-center px-4 pt-16 pb-12"
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span className="text-sm text-white/70">
            Guia interactiva para profesores universitarios
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="text-white">Potencia tu</span>
          <br />
          <span className="text-gradient">investigacion y docencia</span>
          <br />
          <span className="text-white">con IA</span>
        </h1>

        <p className="text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed">
          Prompts avanzados, flujos de trabajo y tecnicas para profesores de
          matematicas, computacion y analitica. Con enfasis en{" "}
          <span className="text-amber-400 font-medium">Claude</span> y las
          mejores practicas de cada herramienta.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={() =>
              document.getElementById("areas")?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold hover:from-amber-400 hover:to-orange-400 transition-all shadow-lg shadow-amber-500/20 flex items-center gap-2"
          >
            Explorar la guia <ArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={() =>
              document.getElementById("tecnicas")?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-8 py-3.5 rounded-xl glass glass-hover text-white/80 font-medium flex items-center gap-2"
          >
            Tecnicas de prompting
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { num: "30+", label: "Prompts listos para usar" },
            { num: "6", label: "Areas de investigacion" },
            { num: "8", label: "Tecnicas de prompting" },
            { num: "4", label: "IAs comparadas" },
          ].map((stat) => (
            <div key={stat.label} className="glass-card p-4">
              <div className="text-2xl font-bold text-gradient">{stat.num}</div>
              <div className="text-xs text-white/40 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// AREA SECTION (tabs for research areas)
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
    <section id="areas" className="px-4 py-20">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          titulo="Areas de Investigacion"
          subtitulo="Prompts especializados por area de conocimiento. Cada uno esta diseñado para maximizar el potencial de la IA en tu campo especifico."
          gradiente="from-emerald-400 to-cyan-400"
        />

        {/* Area tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {seccionesInvestigacion.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveArea(s.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm transition-all ${
                activeArea === s.id
                  ? `bg-gradient-to-r ${s.color} text-white shadow-lg`
                  : "glass glass-hover text-white/60"
              }`}
            >
              {iconMap[s.icono]}
              <span className="hidden sm:inline">{s.titulo}</span>
            </button>
          ))}
        </div>

        {/* Area header */}
        <div className="glass-card p-6 mb-6">
          <h3
            className={`text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${activeSeccion.color} mb-1`}
          >
            {activeSeccion.titulo}
          </h3>
          <p className="text-sm text-white/40 mb-3">{activeSeccion.subtitulo}</p>
          <p className="text-sm text-white/60 leading-relaxed">
            {activeSeccion.intro}
          </p>
        </div>

        {/* Search & filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder="Buscar prompts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl glass text-sm text-white/80 placeholder:text-white/30 focus:outline-none focus:border-white/20"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-white/30" />
            {["todos", "basico", "intermedio", "avanzado"].map((n) => (
              <button
                key={n}
                onClick={() => setFilterNivel(n)}
                className={`px-3 py-1.5 rounded-lg text-xs transition-all ${
                  filterNivel === n
                    ? "bg-amber-500/20 text-amber-300"
                    : "text-white/40 hover:text-white/60 hover:bg-white/5"
                }`}
              >
                {n === "todos" ? "Todos" : n.charAt(0).toUpperCase() + n.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Prompt cards */}
        <div className="space-y-3">
          {filteredPrompts.length > 0 ? (
            filteredPrompts.map((p) => <PromptCard key={p.id} prompt={p} />)
          ) : (
            <div className="text-center py-12 text-white/30">
              No se encontraron prompts con esos filtros.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// GENERIC PROMPT SECTION
// ============================================================
function GenericSection({ seccion }: { seccion: Seccion }) {
  return (
    <section id={seccion.id} className="px-4 py-20">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          titulo={seccion.titulo}
          subtitulo={seccion.subtitulo}
          gradiente={seccion.color}
        />
        <div className="glass-card p-6 mb-6">
          <p className="text-sm text-white/60 leading-relaxed">{seccion.intro}</p>
        </div>
        <div className="space-y-3">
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
    <section id="tecnicas" className="px-4 py-20">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          titulo="Tecnicas de Prompting"
          subtitulo="Domina estas tecnicas para obtener resultados 10x mejores de cualquier IA."
          gradiente="from-amber-400 to-orange-400"
        />

        <div className="grid md:grid-cols-2 gap-4">
          {tecnicasPrompting.map((t, i) => (
            <div
              key={i}
              className="glass-card overflow-hidden cursor-pointer hover:border-white/15 transition-all"
              onClick={() => setExpanded(expanded === i ? null : i)}
            >
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="w-4 h-4 text-amber-400" />
                      <h3 className="font-semibold text-white/90">{t.nombre}</h3>
                    </div>
                    <p className="text-sm text-white/50">{t.descripcion}</p>
                  </div>
                  {expanded === i ? (
                    <ChevronUp className="w-5 h-5 text-white/30 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-white/30 shrink-0" />
                  )}
                </div>
              </div>
              {expanded === i && (
                <div className="border-t border-white/5 p-5 bg-black/20 space-y-4">
                  <div>
                    <span className="text-xs font-medium text-amber-400/70 uppercase tracking-wider">
                      Ejemplo
                    </span>
                    <p className="text-sm text-white/70 mt-1 italic">
                      {t.ejemplo}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-medium text-cyan-400/70 uppercase tracking-wider">
                      Cuando usarla
                    </span>
                    <p className="text-sm text-white/60 mt-1">{t.cuando}</p>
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
    <section id="comparativa" className="px-4 py-20">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          titulo="Comparativa de IAs"
          subtitulo="Cada IA tiene fortalezas distintas. Usa la herramienta correcta para cada tarea."
          gradiente="from-cyan-400 to-blue-400"
        />

        <div className="flex flex-wrap gap-2 mb-8">
          {comparativaIAs.map((ia, i) => (
            <button
              key={i}
              onClick={() => setActiveIA(i)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeIA === i
                  ? `bg-gradient-to-r ${ia.color} text-white shadow-lg`
                  : "glass glass-hover text-white/60"
              }`}
            >
              {ia.nombre}
            </button>
          ))}
        </div>

        {(() => {
          const ia = comparativaIAs[activeIA];
          return (
            <div className="glass-card p-8">
              <h3
                className={`text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${ia.color} mb-1`}
              >
                {ia.nombre}
              </h3>
              <p className="text-xs text-white/40 mb-6">{ia.acceso}</p>

              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-green-400 mb-3">
                    <CheckCircle2 className="w-4 h-4" /> Fortalezas
                  </h4>
                  <ul className="space-y-2">
                    {ia.fortalezas.map((f, i) => (
                      <li
                        key={i}
                        className="text-sm text-white/60 flex items-start gap-2"
                      >
                        <span className="text-green-400/50 mt-1">+</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-red-400 mb-3">
                    <XCircle className="w-4 h-4" /> Limitaciones
                  </h4>
                  <ul className="space-y-2">
                    {ia.debilidades.map((d, i) => (
                      <li
                        key={i}
                        className="text-sm text-white/60 flex items-start gap-2"
                      >
                        <span className="text-red-400/50 mt-1">-</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-amber-400 mb-3">
                    <Sparkles className="w-4 h-4" /> Mejor para
                  </h4>
                  <ul className="space-y-2">
                    {ia.mejorPara.map((m, i) => (
                      <li
                        key={i}
                        className="text-sm text-white/60 flex items-start gap-2"
                      >
                        <span className="text-amber-400/50 mt-1">*</span>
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
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopiedStep(stepIdx);
    setTimeout(() => setCopiedStep(null), 2000);
  };

  return (
    <section id="flujos" className="px-4 py-20">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          titulo="Flujos de Trabajo Completos"
          subtitulo="Procesos paso a paso que combinan multiples prompts para lograr objetivos ambiciosos."
          gradiente="from-violet-400 to-purple-400"
        />

        <div className="flex flex-wrap gap-2 mb-8">
          {flujosTrabajo.map((f, i) => (
            <button
              key={f.id}
              onClick={() => {
                setActiveFlujo(i);
                setCopiedStep(null);
              }}
              className={`px-5 py-2.5 rounded-xl text-sm transition-all ${
                activeFlujo === i
                  ? "bg-gradient-to-r from-violet-500 to-purple-500 text-white shadow-lg"
                  : "glass glass-hover text-white/60"
              }`}
            >
              {f.titulo}
            </button>
          ))}
        </div>

        <div className="glass-card p-6 mb-6">
          <p className="text-sm text-white/50">{flujo.descripcion}</p>
        </div>

        <div className="space-y-4">
          {flujo.pasos.map((paso, i) => (
            <div key={i} className="glass-card overflow-hidden">
              <div className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-violet-500 to-purple-500 flex items-center justify-center text-sm font-bold text-white shrink-0">
                    {paso.numero}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white/90">{paso.titulo}</h4>
                    <span className="text-xs text-purple-400">
                      Herramienta: {paso.ia}
                    </span>
                  </div>
                </div>
              </div>
              <div className="border-t border-white/5 p-5 bg-black/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-white/30 uppercase tracking-wider">
                    Prompt
                  </span>
                  <button
                    onClick={() => copyPrompt(paso.prompt, i)}
                    className="flex items-center gap-1.5 text-xs text-violet-400 hover:text-violet-300 transition-colors"
                  >
                    {copiedStep === i ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copiar
                      </>
                    )}
                  </button>
                </div>
                <pre className="text-sm text-white/70 whitespace-pre-wrap font-[family-name:var(--font-geist-mono)] leading-relaxed mb-4">
                  {paso.prompt}
                </pre>
                <div className="flex items-start gap-2 p-3 rounded-lg bg-violet-500/10 border border-violet-500/20">
                  <Zap className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-violet-300/80">{paso.nota}</p>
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
    <section id="tips" className="px-4 py-20">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          titulo="Tips Avanzados de Claude"
          subtitulo="Funcionalidades que la mayoria de usuarios no conoce y que multiplican tu productividad."
          gradiente="from-amber-400 to-rose-400"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tipsAvanzados.map((tip, i) => (
            <div key={i} className="glass-card p-6 hover:border-white/15 transition-all">
              <h3 className="font-semibold text-white/90 mb-2">{tip.titulo}</h3>
              <p className="text-sm text-white/50 mb-4">{tip.descripcion}</p>
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/15">
                  <span className="text-xs font-medium text-amber-400/70 uppercase tracking-wider">
                    Como
                  </span>
                  <p className="text-xs text-amber-200/60 mt-1">{tip.como}</p>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                  <span className="text-xs font-medium text-white/40 uppercase tracking-wider">
                    Ejemplo
                  </span>
                  <p className="text-xs text-white/50 mt-1">{tip.ejemplo}</p>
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
    <section id="errores" className="px-4 py-20 pb-32">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          titulo="Errores Comunes"
          subtitulo="Evita estos errores frecuentes para obtener mucho mejores resultados."
          gradiente="from-red-400 to-orange-400"
        />

        <div className="space-y-4">
          {erroresComunes.map((e, i) => (
            <div key={i} className="glass-card overflow-hidden">
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                  <h3 className="font-semibold text-white/90">{e.error}</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                    <div className="flex items-center gap-1.5 mb-2">
                      <XCircle className="w-3.5 h-3.5 text-red-400" />
                      <span className="text-xs font-medium text-red-400 uppercase tracking-wider">
                        Mal
                      </span>
                    </div>
                    <p className="text-sm text-red-200/60 italic">{e.ejemplo}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                    <div className="flex items-center gap-1.5 mb-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
                      <span className="text-xs font-medium text-green-400 uppercase tracking-wider">
                        Bien
                      </span>
                    </div>
                    <p className="text-sm text-green-200/60">{e.correccion}</p>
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
        <AreasSection />
        <GenericSection seccion={seccionClases} />
        <GenericSection seccion={seccionInvestigacion} />
        <GenericSection seccion={seccionCodigo} />
        <TecnicasSection />
        <ComparativaSection />
        <FlujosSection />
        <TipsSection />
        <ErroresSection />
      </main>

      {/* Footer */}
      <footer className="text-center py-8 text-white/20 text-xs border-t border-white/5">
        Guia de IA para Profesores Universitarios — 2026
      </footer>
    </>
  );
}
