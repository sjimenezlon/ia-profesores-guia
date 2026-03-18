"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { navegacion } from "@/data/content";

export default function Navigation() {
  const [activeSection, setActiveSection] = useState("inicio");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    navegacion.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 rounded-none">
      <div className="max-w-7xl mx-auto px-4">
        {/* Desktop */}
        <div className="hidden lg:flex items-center justify-between h-14">
          <span className="text-sm font-bold text-gradient">IA Profesores</span>
          <div className="flex items-center gap-1">
            {navegacion.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`px-3 py-1.5 text-xs rounded-lg transition-all ${
                  activeSection === id
                    ? "bg-amber-500/20 text-amber-300"
                    : "text-white/50 hover:text-white/80 hover:bg-white/5"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile */}
        <div className="lg:hidden flex items-center justify-between h-12">
          <span className="text-sm font-bold text-gradient">IA Profesores</span>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-white/60"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {mobileOpen && (
          <div className="lg:hidden pb-4 grid grid-cols-2 gap-1">
            {navegacion.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`px-3 py-2 text-xs rounded-lg text-left transition-all ${
                  activeSection === id
                    ? "bg-amber-500/20 text-amber-300"
                    : "text-white/50 hover:text-white/80 hover:bg-white/5"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
