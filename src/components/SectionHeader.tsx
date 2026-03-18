"use client";

export default function SectionHeader({
  titulo,
  subtitulo,
  gradiente,
}: {
  titulo: string;
  subtitulo: string;
  gradiente: string;
}) {
  return (
    <div className="mb-8">
      <h2
        className={`text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${gradiente} mb-3`}
      >
        {titulo}
      </h2>
      <p className="text-white/50 text-lg max-w-2xl">{subtitulo}</p>
    </div>
  );
}
