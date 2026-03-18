"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { navegacion } from "@/data/content";

export default function Navigation() {
  const [activeSection, setActiveSection] = useState("inicio");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });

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

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#06060b]/90 backdrop-blur-xl border-b border-white/[0.04] shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Desktop */}
        <div className="hidden lg:flex items-center justify-between h-16">
          <button
            onClick={() => scrollTo("inicio")}
            className="flex items-center gap-3 group"
          >
            <div className="w-7 h-7 rounded-md bg-gradient-to-br from-[#d4a853] to-[#a07d3a] flex items-center justify-center">
              <span className="text-[10px] font-bold text-[#06060b] font-display">
                IA
              </span>
            </div>
            <span className="font-display text-lg font-semibold text-[#d4a853] tracking-wide">
              Codex
            </span>
          </button>
          <div className="flex items-center gap-0.5">
            {navegacion.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`relative px-3.5 py-1.5 text-[13px] font-medium tracking-wide rounded-md transition-all duration-300 ${
                  activeSection === id
                    ? "text-[#d4a853]"
                    : "text-[#5a574f] hover:text-[#9b978f]"
                }`}
              >
                {label}
                {activeSection === id && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-[#d4a853] rounded-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile */}
        <div className="lg:hidden flex items-center justify-between h-14">
          <button onClick={() => scrollTo("inicio")} className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-[#d4a853] to-[#a07d3a] flex items-center justify-center">
              <span className="text-[8px] font-bold text-[#06060b] font-display">IA</span>
            </div>
            <span className="font-display text-base font-semibold text-[#d4a853]">
              Codex
            </span>
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-[#9b978f] hover:text-[#d4a853] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {mobileOpen && (
          <div className="lg:hidden pb-6 pt-2 animate-fade-in">
            <div className="grid grid-cols-2 gap-1">
              {navegacion.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className={`px-4 py-2.5 text-sm text-left rounded-lg transition-all ${
                    activeSection === id
                      ? "bg-[#d4a853]/10 text-[#d4a853] border border-[#d4a853]/20"
                      : "text-[#5a574f] hover:text-[#9b978f] hover:bg-white/[0.02]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
