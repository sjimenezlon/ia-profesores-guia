"use client";

export default function SectionHeader({
  titulo,
  subtitulo,
  gradiente,
  numero,
}: {
  titulo: string;
  subtitulo: string;
  gradiente: string;
  numero?: string;
}) {
  return (
    <div className="mb-10 md:mb-14">
      {numero && (
        <span className="font-mono text-[11px] text-[#d4a853]/40 tracking-[0.3em] uppercase mb-3 block">
          {numero}
        </span>
      )}
      <h2
        className={`font-display text-4xl md:text-5xl lg:text-6xl font-bold italic bg-clip-text text-transparent bg-gradient-to-r ${gradiente} mb-4 leading-[1.1]`}
      >
        {titulo}
      </h2>
      <div className="hero-line mb-5" />
      <p className="text-[#5a574f] text-lg md:text-xl max-w-3xl leading-relaxed font-light">
        {subtitulo}
      </p>
    </div>
  );
}
