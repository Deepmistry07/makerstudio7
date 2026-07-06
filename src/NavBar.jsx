import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FileText, LayoutTemplate, Menu, X } from "lucide-react";

const PAGES = [
  { id: "resume", label: "Resume Builder", icon: FileText },
  { id: "portfolio", label: "Portfolio Builder", icon: LayoutTemplate },
];

export default function NavBar({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-white/10 bg-ink-900/95 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)] backdrop-blur-lg"
          : "border-white/5 bg-ink-900/80 backdrop-blur-md"
      }`}
    >
      <div
        className={`mx-auto flex w-full max-w-[1400px] items-center gap-6 px-5 transition-all duration-300 ${
          scrolled ? "h-14" : "h-16"
        }`}
      >
        <button
          onClick={() => setPage("resume")}
          className="group flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-400/60"
          aria-label="MakerStudio home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] shadow-glow transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
            <svg width="16" height="16" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path
                d="M8 23V9.5L16 17l8-7.5V23"
                stroke="#7c8bff"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight text-white">
            Maker<span className="text-signal-400">Studio</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 rounded-full border border-white/5 bg-white/[0.02] p-1 sm:flex">
          {PAGES.map((p) => {
            const Icon = p.icon;
            const active = page === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setPage(p.id)}
                aria-current={active ? "page" : undefined}
                className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-400/60 ${
                  active ? "text-white" : "text-white/50 hover:text-white/80"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-signal-500 shadow-glow"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
                <Icon size={14} className="relative z-10" />
                <span className="relative z-10">{p.label}</span>
              </button>
            );
          })}
        </nav>

        <span className="ml-auto hidden shrink-0 items-center gap-1.5 text-xs text-white/30 md:flex">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          Autosaved
        </span>

        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="ml-auto flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-white/70 sm:hidden"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="border-t border-white/5 bg-ink-900/95 px-5 py-3 sm:hidden"
        >
          <div className="flex flex-col gap-1">
            {PAGES.map((p) => {
              const Icon = p.icon;
              const active = page === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    setPage(p.id);
                    setMobileOpen(false);
                  }}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active ? "bg-signal-500 text-white" : "text-white/60 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={15} />
                  {p.label}
                </button>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}
