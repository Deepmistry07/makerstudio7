import React, { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutTemplate, FileText, Palette, Download, Printer, RotateCcw,
  Sparkles, Plus, Trash2, Check, Github, Linkedin, Twitter, Globe,
  Instagram, Dribbble, ChevronRight, ArrowRight,
  Briefcase, FolderKanban, Wrench, Link2, GraduationCap, User, ExternalLink,
} from "lucide-react";

/* -------------------------------------------------------------------- */
/*  Shared tokens                                                       */
/* -------------------------------------------------------------------- */

const uid = () => Math.random().toString(36).slice(2, 10);

const PALETTES = {
  indigo: "#4f46e5",
  emerald: "#059669",
  rose: "#e11d48",
  amber: "#d97706",
  cyan: "#0891b2",
  violet: "#7c3aed",
};

const FONTS = {
  sans: '-apple-system, "Inter", "Segoe UI", ui-sans-serif, sans-serif',
  serif: '"Iowan Old Style", Georgia, "Times New Roman", serif',
  mono: '"JetBrains Mono", "SFMono-Regular", ui-monospace, monospace',
};

const RADII = { sharp: 4, smooth: 14, round: 28 };
const SPACING = { compact: 0.8, comfortable: 1, spacious: 1.35 };

const SOCIAL_ICON = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  website: Globe,
  instagram: Instagram,
  dribbble: Dribbble,
};

const DEFAULT_DESIGN = {
  paletteKey: "indigo",
  customColor: "",
  font: "sans",
  radiusKey: "smooth",
  spacingKey: "comfortable",
};

/* -------------------------------------------------------------------- */
/*  Data model                                                          */
/* -------------------------------------------------------------------- */

const EMPTY_DATA = {
  profile: {
    name: "", role: "", tagline: "", bio: "", email: "", phone: "",
    location: "", initials: "", availability: "",
  },
  experience: [],
  projects: [],
  skills: [],
  social: [],
  education: [],
};

const DUMMY_DATA = {
  profile: {
    name: "Ava Bennett",
    role: "Visual Designer & Front-End Developer",
    tagline: "I design and build digital products that feel obvious in hindsight.",
    bio: "I'm a designer-developer hybrid based in Portland, working with startups and studios to turn rough ideas into polished, usable products. Ten years in, I still get the most excited about the first sketch on a napkin.",
    email: "hello@avabennett.design",
    phone: "+1 (503) 555-0147",
    location: "Portland, OR",
    initials: "AB",
    availability: "Open for freelance work",
  },
  experience: [
    { id: uid(), role: "Lead Product Designer", company: "Fernway Studio", start: "2022", end: "Present", description: "Leading design for client engagements across fintech and health-tech. Built and maintain the studio's internal design system." },
    { id: uid(), role: "Front-End Developer", company: "Nested", start: "2020", end: "2022", description: "Translated Figma files into pixel-accurate, accessible React components used across the marketing site and app." },
    { id: uid(), role: "Freelance Designer", company: "Self-employed", start: "2017", end: "2020", description: "Designed brand identities, websites and pitch decks for 20+ early-stage founders." },
  ],
  projects: [
    { id: uid(), name: "Ledger — Finance App", description: "A calmer personal finance app built around weekly reviews instead of daily anxiety. Full product design and front-end build.", tech: "Figma, React, Tailwind", link: "https://example.com/ledger", tag: "Product Design" },
    { id: uid(), name: "Northwind Design System", description: "A token-based, cross-platform design system adopted by six product teams, cutting design-to-ship time by a third.", tech: "Figma, Storybook", link: "https://example.com/northwind", tag: "Design Systems" },
    { id: uid(), name: "Fieldnote", description: "An internal research repository built to replace a sprawling folder of docs. Designed and shipped solo in six weeks.", tech: "Next.js, Postgres", link: "https://example.com/fieldnote", tag: "Web App" },
    { id: uid(), name: "Marrow Coffee — Brand & Site", description: "Full brand identity and e-commerce site for a specialty coffee roaster, from logo to launch.", tech: "Illustrator, Webflow", link: "https://example.com/marrow", tag: "Branding" },
    { id: uid(), name: "Trailhead — Hiking Companion", description: "A weekend project: an offline-first hiking app with downloadable trail maps and a minimalist UI.", tech: "React Native", link: "https://example.com/trailhead", tag: "Mobile" },
    { id: uid(), name: "Studio Basalt Rebrand", description: "Repositioned a boutique agency's visual identity ahead of their ten-year anniversary.", tech: "Figma, After Effects", link: "https://example.com/basalt", tag: "Branding" },
  ],
  skills: [
    { id: uid(), name: "Product Design", level: 5 },
    { id: uid(), name: "React / Front-End", level: 4 },
    { id: uid(), name: "Design Systems", level: 5 },
    { id: uid(), name: "Brand Identity", level: 3 },
    { id: uid(), name: "Prototyping", level: 4 },
    { id: uid(), name: "User Research", level: 3 },
  ],
  social: [
    { id: uid(), platform: "linkedin", url: "linkedin.com/in/avabennett" },
    { id: uid(), platform: "github", url: "github.com/avabennett" },
    { id: uid(), platform: "dribbble", url: "dribbble.com/avabennett" },
    { id: uid(), platform: "instagram", url: "instagram.com/ava.designs" },
  ],
  education: [
    { id: uid(), school: "Rhode Island School of Design", degree: "BFA, Graphic Design", start: "2013", end: "2017" },
  ],
};

/* -------------------------------------------------------------------- */
/*  Layout archetypes — one entry per template, each a genuinely        */
/*  distinct combination of nav chrome, hero, project layout, skills    */
/*  display and experience treatment. No two templates below share a   */
/*  full combination, so no template is just a recolor of another.      */
/* -------------------------------------------------------------------- */

const ARCHETYPES = {
  monochrome:       { nav: "solid",    hero: "center",         projects: "grid3",     skills: "pills",     exp: "timeline" },
  aurora:           { nav: "pill",     hero: "fullbleed-soft", projects: "grid3",     skills: "pills",     exp: "timeline" },
  nightfall:        { nav: "transparent", hero: "fullbleed",   projects: "grid3",     skills: "bars",      exp: "timeline" },
  "split-story":    { nav: "solid",    hero: "split",          projects: "grid2",     skills: "bars",      exp: "list" },
  canvas:           { nav: "pill",     hero: "split",          projects: "grid2",     skills: "pills",     exp: "timeline" },
  nomad:            { nav: "transparent", hero: "split",       projects: "rows",      skills: "inline",    exp: "compact" },
  signal:           { nav: "pill",     hero: "center",         projects: "grid3",     skills: "grid",      exp: "compact" },
  horizon:          { nav: "transparent", hero: "fullbleed-soft", projects: "grid2",  skills: "grid",      exp: "timeline" },
  blueprint:        { nav: "solid",    hero: "left",           projects: "grid2",     skills: "inline",    exp: "list" },
  gazette:          { nav: "masthead", hero: "magazine",       projects: "numbered",  skills: "underline", exp: "magtime" },
  "gazette-noir":   { nav: "masthead", hero: "magazine",       projects: "numbered",  skills: "underline", exp: "brutallist" },
  atelier:          { nav: "solid",    hero: "left",           projects: "rows",      skills: "underline", exp: "list" },
  fieldnotes:       { nav: "transparent", hero: "left",        projects: "numbered",  skills: "inline",    exp: "timeline" },
  console:          { nav: "console",  hero: "terminal",       projects: "termlist",  skills: "tagmono",   exp: "log" },
  "console-stats":  { nav: "console",  hero: "terminal",       projects: "termlist",  skills: "meter",     exp: "cardlist" },
  concrete:         { nav: "brutal",   hero: "brutalsplit",    projects: "brutalgrid", skills: "brutaltags", exp: "brutallist" },
  "concrete-dark":  { nav: "brutal",   hero: "brutalsplit",    projects: "brutalgrid", skills: "brutaltags", exp: "log" },
  "brutal-hybrid":  { nav: "brutal",   hero: "center",         projects: "grid3",     skills: "bars",      exp: "brutallist" },
  summit:           { nav: "floating", hero: "cardstat",       projects: "carddeck",  skills: "meter",     exp: "cardlist" },
  "summit-dark":    { nav: "floating", hero: "cardstat",       projects: "carddeck",  skills: "meter",     exp: "timeline" },
  "summit-editorial": { nav: "floating", hero: "cardstat",     projects: "rows",      skills: "underline", exp: "magtime" },
  "sidebar-studio": { nav: "sidebar",  hero: "center",         projects: "rows",      skills: "grid",      exp: "list" },
  loft:             { nav: "sidebar",  hero: "center-small",   projects: "grid2",     skills: "pills",     exp: "compact" },
  "pixel-grid":     { nav: "sidebar",  hero: "left",           projects: "grid3",     skills: "inline",    exp: "list" },
  "studio-cards":   { nav: "sidebar",  hero: "cardstat",       projects: "carddeck",  skills: "bars",      exp: "timeline" },
};

/* -------------------------------------------------------------------- */
/*  Template catalogue — 25 unique portfolio-website templates. Each    */
/*  id maps 1:1 to an ARCHETYPES entry above, so every template has     */
/*  its own layout — nothing here is a palette-only recolor.            */
/* -------------------------------------------------------------------- */

const TEMPLATES = [
  { id: "monochrome",   name: "Monochrome Minimal", desc: "Black & white, ultra-clean, typography-first single column.", arch: "monochrome", dark: false, shapes: false, palette: "indigo" },
  { id: "aurora",       name: "Aurora Gradient",    desc: "Soft gradient hero glow with playful accent shapes.", arch: "aurora", dark: false, shapes: true, palette: "violet" },
  { id: "nightfall",    name: "Nightfall Dark",     desc: "Moody full-bleed dark hero with skill progress bars.", arch: "nightfall", dark: true, shapes: true, palette: "cyan" },
  { id: "split-story",  name: "Split Story",        desc: "Two-column hero pairing text with a profile block, work in a simple list.", arch: "split-story", dark: false, shapes: false, palette: "indigo" },
  { id: "canvas",       name: "Canvas Creative",    desc: "Rounded, colorful split-hero for creative studios.", arch: "canvas", dark: false, shapes: true, palette: "rose" },
  { id: "nomad",        name: "Nomad Split Dark",   desc: "Dark split-hero with a calm, editorial row-based work list.", arch: "nomad", dark: true, shapes: false, palette: "cyan" },
  { id: "signal",       name: "Signal Bold",        desc: "Bright accent shapes on a light centered hero, grid-first skills.", arch: "signal", dark: false, shapes: true, palette: "rose" },
  { id: "horizon",      name: "Horizon Pastel",     desc: "Pastel gradient hero, warm and approachable.", arch: "horizon", dark: false, shapes: true, palette: "amber" },
  { id: "blueprint",    name: "Blueprint Tech",     desc: "Sharp, no-nonsense left-aligned hero built for developers.", arch: "blueprint", dark: false, shapes: false, palette: "cyan" },
  { id: "gazette",      name: "Gazette Editorial",  desc: "Oversized masthead type and a numbered work list, like a print magazine.", arch: "gazette", dark: false, shapes: false, palette: "amber" },
  { id: "gazette-noir", name: "Gazette Noir",       desc: "The Gazette masthead in ink-black, with bordered experience cards.", arch: "gazette-noir", dark: true, shapes: false, palette: "rose" },
  { id: "atelier",      name: "Atelier Elegant",    desc: "Elegant left-aligned serif skills for makers and craftspeople.", arch: "atelier", dark: false, shapes: false, palette: "violet" },
  { id: "fieldnotes",   name: "Fieldnotes Journal", desc: "Warm, journal-style portfolio with a numbered project list.", arch: "fieldnotes", dark: false, shapes: false, palette: "emerald" },
  { id: "console",      name: "Console",            desc: "Terminal-window hero and file-listing projects for developers.", arch: "console", dark: true, shapes: false, palette: "emerald" },
  { id: "console-stats", name: "Console Stats",     desc: "Developer terminal hero paired with circular skill meters and stat cards.", arch: "console-stats", dark: true, shapes: false, palette: "cyan" },
  { id: "concrete",     name: "Concrete Brutalist", desc: "Thick borders and hard offset shadows — raw, confident, architectural.", arch: "concrete", dark: false, shapes: false, palette: "amber" },
  { id: "concrete-dark", name: "Concrete Noir",     desc: "Brutalist blocks on black paired with a terminal-style work log.", arch: "concrete-dark", dark: true, shapes: false, palette: "cyan" },
  { id: "brutal-hybrid", name: "Brutal Hybrid",     desc: "Brutalist chrome softened with a centered hero and rounded project cards.", arch: "brutal-hybrid", dark: false, shapes: true, palette: "rose" },
  { id: "summit",       name: "Summit Stats",       desc: "Floating pill nav and a stat-driven hero card for consultants.", arch: "summit", dark: false, shapes: true, palette: "indigo" },
  { id: "summit-dark",  name: "Summit Midnight",    desc: "The Summit stat-card layout in a deep midnight theme with a role timeline.", arch: "summit-dark", dark: true, shapes: true, palette: "violet" },
  { id: "summit-editorial", name: "Summit Editorial", desc: "Stat-driven hero card paired with an editorial, serif-led work list.", arch: "summit-editorial", dark: false, shapes: false, palette: "emerald" },
  { id: "sidebar-studio", name: "Sidebar Studio",   desc: "Persistent sidebar nav, content scrolls beside it, work in a simple list.", arch: "sidebar-studio", dark: false, shapes: false, palette: "emerald" },
  { id: "loft",          name: "Loft Dark Sidebar", desc: "Dark sidebar layout with a compact, gallery-like hero.", arch: "loft", dark: true, shapes: false, palette: "amber" },
  { id: "pixel-grid",    name: "Pixel Grid",        desc: "Persistent sidebar with a dense, high-volume project grid.", arch: "pixel-grid", dark: false, shapes: false, palette: "emerald" },
  { id: "studio-cards",  name: "Studio Cards",      desc: "Sidebar navigation paired with a stat-driven card hero for consultants.", arch: "studio-cards", dark: false, shapes: true, palette: "rose" },
];

/* -------------------------------------------------------------------- */
/*  Mini thumbnail for the template gallery — generic, driven by        */
/*  archetype + dark/shapes flags rather than one-off per template.     */
/* -------------------------------------------------------------------- */

function MiniMock({ nav, hero, projects, dark, shapes, color }) {
  const bg = dark ? "#1e293b" : "#ffffff";
  const surface = dark ? "#334155" : "#e2e8f0";
  const bar = (w, h, op = 0.9) => <div style={{ width: w, height: h, background: color, opacity: op, borderRadius: 2 }} />;
  const line = (w, h = 4, op = 0.5) => <div style={{ width: w, height: h, background: surface, opacity: op, borderRadius: 2 }} />;

  const showTopNav = nav !== "sidebar" && hero !== "terminal";

  return (
    <div style={{ width: "100%", height: "100%", background: bg }} className="flex flex-col p-3 gap-2 relative overflow-hidden">
      {shapes && (
        <div
          className="absolute rounded-full opacity-20"
          style={{ width: 60, height: 60, background: color, top: -20, right: -10 }}
        />
      )}
      {/* nav row */}
      {showTopNav && (
        <div className="flex items-center justify-between z-10">
          <div className="flex items-center gap-1">
            <div
              style={{ width: 10, height: 10, background: color, borderRadius: nav === "brutal" ? 0 : 3, border: nav === "brutal" ? `1.5px solid ${dark ? "#f1f5f9" : "#0f172a"}` : "none" }}
            />
            {line(20, 4)}
          </div>
          {nav === "floating" ? (
            <div className="flex gap-1 px-1.5 py-0.5" style={{ background: surface, borderRadius: 999 }}>{line(8, 3)}{line(8, 3)}</div>
          ) : <div className="flex gap-1">{line(10)}{line(10)}{line(10)}</div>}
        </div>
      )}

      {nav === "sidebar" ? (
        <div className="flex gap-2 flex-1 z-10">
          <div className="flex flex-col gap-1.5 items-center w-6 py-1" style={{ background: surface, borderRadius: 4 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: color }} />
            {line(8, 3)}{line(8, 3)}
          </div>
          <div className="flex-1 flex flex-col gap-1.5">
            {bar(38, 6)}
            {line(46)}
            <div className="grid grid-cols-2 gap-1 mt-1">
              <div style={{ background: surface, borderRadius: 3, height: 14 }} />
              <div style={{ background: surface, borderRadius: 3, height: 14 }} />
            </div>
          </div>
        </div>
      ) : hero === "terminal" ? (
        <div className="flex-1 flex flex-col gap-1.5 z-10 font-mono">
          <div className="flex gap-1">
            <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#f87171" }} />
            <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#fbbf24" }} />
            <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#4ade80" }} />
          </div>
          <div className="flex items-center gap-1"><span style={{ color, fontSize: 8 }}>$</span>{line(40)}</div>
          {line(30)}{line(34)}
          <div className="mt-1 space-y-1">
            <div className="flex items-center gap-1"><span style={{ color, fontSize: 7 }}>&gt;</span>{line(24, 3)}</div>
            <div className="flex items-center gap-1"><span style={{ color, fontSize: 7 }}>&gt;</span>{line(20, 3)}</div>
          </div>
        </div>
      ) : hero === "magazine" ? (
        <div className="flex-1 flex flex-col z-10">
          <div style={{ fontSize: 20, fontWeight: 800, color, lineHeight: 0.9 }}>Aa</div>
          {line(50, 3)}
          <div className="w-full h-px mt-1.5" style={{ background: surface }} />
          <div className="flex items-baseline gap-1.5 mt-1.5"><span style={{ fontSize: 9, fontWeight: 800, color }}>01</span>{line(30, 3)}</div>
          <div className="flex items-baseline gap-1.5 mt-1"><span style={{ fontSize: 9, fontWeight: 800, color }}>02</span>{line(24, 3)}</div>
        </div>
      ) : hero === "brutalsplit" ? (
        <div className="flex-1 flex flex-col gap-1.5 z-10">
          <div style={{ border: `2px solid ${dark ? "#f1f5f9" : "#0f172a"}`, padding: 4, boxShadow: `3px 3px 0 ${color}` }} className="flex flex-col gap-1">
            {bar(30, 7)}{line(38, 3)}
          </div>
          <div className="grid grid-cols-2 gap-1 mt-1">
            {[0, 1].map((i) => (
              <div key={i} style={{ border: `1.5px solid ${dark ? "#f1f5f9" : "#0f172a"}`, height: 14 }} />
            ))}
          </div>
        </div>
      ) : hero === "cardstat" ? (
        <div className="flex-1 flex flex-col gap-1.5 z-10">
          <div style={{ borderRadius: 10, background: color, opacity: 0.15 }} className="flex-1 flex items-center justify-center relative">
            <div style={{ borderRadius: 8, background: bg, width: "70%", padding: 5 }} className="flex flex-col gap-1 shadow-sm">
              {bar(24, 6)}{line(30, 3)}
              <div className="flex gap-1 mt-0.5">
                <div style={{ width: 12, height: 8, borderRadius: 3, background: surface }} />
                <div style={{ width: 12, height: 8, borderRadius: 3, background: surface }} />
              </div>
            </div>
          </div>
        </div>
      ) : hero === "split" || hero === "sidebar-hero" ? (
        <div className="flex gap-2 items-center flex-1 z-10">
          <div className="flex-1 flex flex-col gap-1.5">
            {bar(34, 7)}
            {line(40)}
            {line(30)}
          </div>
          <div style={{ width: 26, height: 26, borderRadius: shapes ? 8 : "50%", background: color, opacity: 0.75 }} />
        </div>
      ) : hero === "left" ? (
        <div className="flex flex-col gap-1.5 flex-1 z-10">
          {bar(50, 9)}
          {line(60)}
          <div className="w-full h-px" style={{ background: surface }} />
          <div className="flex justify-between">{line(30)}{line(14)}</div>
          <div className="flex justify-between">{line(26)}{line(14)}</div>
        </div>
      ) : hero === "center-small" ? (
        <div className="flex flex-col items-center gap-1 flex-1 justify-center z-10">
          <div style={{ width: 18, height: 18, borderRadius: shapes ? 6 : "50%", background: color, opacity: 0.8 }} />
          {bar(28, 6)}
          {line(40, 3)}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-1.5 flex-1 justify-center z-10">
          {bar(36, 8)}
          {line(50)}
          <div className={`grid gap-1 mt-1 ${projects === "grid3" || projects === "grid3lg" || projects === "masonry" ? "grid-cols-3" : "grid-cols-2"} w-full`}>
            {Array.from({ length: projects === "grid3" || projects === "grid3lg" || projects === "masonry" ? 3 : 4 }).map((_, i) => (
              <div key={i} style={{ background: surface, borderRadius: shapes ? 6 : 3, height: 12 }} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------- */
/*  Site preview building blocks — these render the actual portfolio    */
/*  website preview (nav, hero, sections) based on archetype config.    */
/* -------------------------------------------------------------------- */

function tone(dark) {
  return {
    bg: dark ? "#0f172a" : "#ffffff",
    bgAlt: dark ? "#1e293b" : "#f8fafc",
    text: dark ? "#f1f5f9" : "#1e293b",
    sub: dark ? "#94a3b8" : "#64748b",
    border: dark ? "#334155" : "#e2e8f0",
  };
}

function SiteNav({ p, primary, cfg, dark, radius }) {
  const t = tone(dark);
  const links = ["About", "Work", "Skills", "Contact"];
  if (cfg.nav === "sidebar") return null;

  if (cfg.nav === "console") {
    return (
      <div className="sticky top-0 z-10 px-5 py-3 flex items-center justify-between" style={{ background: "#0b1220", borderBottom: "1px solid #1e293b" }}>
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#f87171" }} />
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#fbbf24" }} />
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#4ade80" }} />
          </div>
          <span className="text-xs" style={{ color: "#64748b", fontFamily: FONTS.mono }}>
            {(p.name || "guest").toLowerCase().replace(/\s+/g, "-")}@portfolio:~
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-xs" style={{ fontFamily: FONTS.mono }}>
          {links.map((l) => (
            <span key={l} style={{ color: primary }}>./{l.toLowerCase()}</span>
          ))}
        </div>
      </div>
    );
  }

  if (cfg.nav === "masthead") {
    return (
      <div className="sticky top-0 z-10 px-8 pt-6 pb-4" style={{ background: t.bg }}>
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold tracking-[0.3em] uppercase" style={{ color: t.sub }}>Portfolio Edition</span>
          <div className="hidden sm:flex items-center gap-5 text-[11px] font-semibold tracking-wide uppercase" style={{ color: t.sub }}>
            {links.map((l) => <span key={l}>{l}</span>)}
          </div>
        </div>
        <div className="w-full h-[3px] mt-3" style={{ background: primary }} />
      </div>
    );
  }

  if (cfg.nav === "brutal") {
    return (
      <div
        className="flex items-center justify-between px-6 py-4 sticky top-0 z-10"
        style={{ background: t.bg, borderBottom: `3px solid ${dark ? "#f1f5f9" : "#0f172a"}` }}
      >
        <div className="flex items-center gap-2 font-extrabold uppercase tracking-tight" style={{ color: t.text }}>
          <div
            style={{ width: 26, height: 26, background: primary, border: `2px solid ${dark ? "#f1f5f9" : "#0f172a"}`, color: dark ? "#0f172a" : "#fff" }}
            className="flex items-center justify-center text-[11px] font-bold"
          >
            {p.initials || "•"}
          </div>
          {p.name || "Your Name"}
        </div>
        <button
          className="text-xs font-bold uppercase px-3.5 py-2 tracking-wide"
          style={{ background: primary, color: dark ? "#0f172a" : "#fff", border: `2px solid ${dark ? "#f1f5f9" : "#0f172a"}`, boxShadow: `3px 3px 0 ${dark ? "#f1f5f9" : "#0f172a"}` }}
        >
          Contact
        </button>
      </div>
    );
  }

  if (cfg.nav === "floating") {
    return (
      <div className="sticky top-3 z-10 px-4">
        <div
          className="mx-auto max-w-fit flex items-center gap-5 px-5 py-2.5 text-xs font-medium"
          style={{ background: dark ? "rgba(30,41,59,0.85)" : "rgba(255,255,255,0.9)", borderRadius: 999, boxShadow: "0 4px 20px rgba(0,0,0,0.08)", border: `1px solid ${t.border}`, backdropFilter: "blur(6px)" }}
        >
          <span className="font-semibold" style={{ color: t.text }}>{p.initials || "•"}</span>
          {links.map((l) => <span key={l} style={{ color: t.sub }}>{l}</span>)}
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: primary }} />
        </div>
      </div>
    );
  }

  const transparent = cfg.nav === "transparent";
  return (
    <div
      className="flex items-center justify-between px-6 py-4 sticky top-0 z-10"
      style={{
        background: transparent ? "transparent" : t.bg,
        borderBottom: transparent ? "none" : `1px solid ${t.border}`,
      }}
    >
      <div className="flex items-center gap-2 font-semibold" style={{ color: t.text }}>
        <div
          style={{ width: 28, height: 28, background: primary, borderRadius: radius > 18 ? 999 : radius * 0.5, color: "#fff" }}
          className="flex items-center justify-center text-[11px] font-bold"
        >
          {p.initials || "•"}
        </div>
        {p.name || "Your Name"}
      </div>
      <div className={`hidden sm:flex items-center gap-5 text-sm ${cfg.nav === "pill" ? "px-4 py-1.5 rounded-full" : ""}`}
        style={cfg.nav === "pill" ? { background: t.bgAlt } : {}}
      >
        {links.map((l) => (
          <span key={l} style={{ color: t.sub }}>{l}</span>
        ))}
      </div>
      <button
        className="text-xs font-semibold px-3.5 py-2 rounded-full text-white"
        style={{ background: primary, borderRadius: radius }}
      >
        Contact
      </button>
    </div>
  );
}

function Hero({ p, primary, font, dark, cfg, shapes, radius, sp }) {
  const t = tone(dark);
  const pad = 56 * sp;
  const commonBtns = (
    <div className="flex items-center gap-3 mt-6 flex-wrap">
      <button className="text-sm font-semibold text-white px-5 py-2.5 flex items-center gap-1.5" style={{ background: primary, borderRadius: radius }}>
        View Work <ArrowRight size={14} />
      </button>
      <button className="text-sm font-semibold px-5 py-2.5 border" style={{ borderColor: t.border, color: t.text, borderRadius: radius }}>
        Contact Me
      </button>
    </div>
  );
  const avatar = (size) => (
    <div
      style={{ width: size, height: size, background: primary, color: "#fff", borderRadius: shapes ? radius * 1.4 : 999 }}
      className="flex items-center justify-center font-bold shrink-0 relative"
    >
      <span style={{ fontSize: size * 0.32 }}>{p.initials || "•"}</span>
      {shapes && (
        <div
          className="absolute rounded-full opacity-30"
          style={{ width: size * 0.5, height: size * 0.5, background: primary, top: -size * 0.18, right: -size * 0.18 }}
        />
      )}
    </div>
  );

  if (cfg.hero === "terminal") {
    const lines = [
      { k: "whoami", v: p.name || "Your Name" },
      { k: "role", v: p.role || "Your Role" },
      { k: "status", v: p.availability || "available" },
    ];
    return (
      <div style={{ background: "#0b1220", padding: pad, fontFamily: FONTS.mono }}>
        <div className="max-w-xl mx-auto rounded-lg overflow-hidden border" style={{ borderColor: "#1e293b" }}>
          <div className="flex items-center gap-1.5 px-4 py-2.5" style={{ background: "#111a2e" }}>
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#f87171" }} />
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#fbbf24" }} />
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#4ade80" }} />
            <span className="ml-2 text-[10px]" style={{ color: "#475569" }}>intro.sh</span>
          </div>
          <div className="p-5 text-sm space-y-1.5">
            {lines.map((l) => (
              <div key={l.k}>
                <span style={{ color: "#475569" }}>$ </span>
                <span style={{ color: "#94a3b8" }}>{l.k} </span>
                <span style={{ color: primary }}>{"->"} </span>
                <span style={{ color: "#e2e8f0" }}>{l.v}</span>
              </div>
            ))}
            <p className="pt-2 leading-relaxed" style={{ color: "#94a3b8" }}>
              <span style={{ color: "#475569" }}>$ </span>cat tagline.txt<br />
              <span style={{ color: "#e2e8f0" }}>{p.tagline || "A short, compelling tagline about what you do."}</span>
            </p>
            <p className="pt-2"><span style={{ color: primary }}>$</span> <span className="animate-pulse" style={{ color: "#e2e8f0" }}>_</span></p>
          </div>
        </div>
        <div className="flex items-center justify-center gap-3 mt-6 flex-wrap">
          <button className="text-sm font-semibold px-5 py-2.5 rounded" style={{ background: primary, color: "#0b1220" }}>./view-work</button>
          <button className="text-sm font-semibold px-5 py-2.5 rounded border" style={{ borderColor: "#334155", color: "#e2e8f0" }}>./contact</button>
        </div>
      </div>
    );
  }

  if (cfg.hero === "magazine") {
    return (
      <div style={{ background: t.bg, padding: pad, fontFamily: FONTS.serif }} className="relative">
        <div className="max-w-3xl">
          {p.availability && (
            <span className="inline-block text-[10px] font-semibold tracking-[0.25em] uppercase mb-4" style={{ color: primary }}>
              {p.availability}
            </span>
          )}
          <h1
            className="font-black tracking-tight"
            style={{ color: t.text, fontSize: "clamp(2.5rem, 6vw, 4.5rem)", lineHeight: 0.98 }}
          >
            {p.name || "Your Name"}
          </h1>
          <div className="flex items-center gap-4 mt-5 flex-wrap">
            <span className="text-lg italic" style={{ color: primary }}>{p.role || "Your Role"}</span>
            <span className="h-px flex-1 min-w-[40px]" style={{ background: t.border }} />
          </div>
          <p style={{ color: t.sub, fontFamily: font }} className="leading-relaxed max-w-lg mt-4 text-[15px]">
            {p.tagline || "A short, compelling tagline about what you do."}
          </p>
          <div style={{ fontFamily: font }}>{commonBtns}</div>
        </div>
      </div>
    );
  }

  if (cfg.hero === "brutalsplit") {
    const ink = dark ? "#f1f5f9" : "#0f172a";
    return (
      <div style={{ background: t.bg, padding: pad, fontFamily: font }} className="grid sm:grid-cols-[1.2fr,1fr] gap-6 items-stretch">
        <div className="p-6" style={{ border: `3px solid ${ink}`, boxShadow: `6px 6px 0 ${primary}` }}>
          {p.availability && (
            <span className="inline-block text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 mb-4" style={{ background: primary, color: dark ? "#0f172a" : "#fff" }}>
              {p.availability}
            </span>
          )}
          <h1 className="text-3xl sm:text-4xl font-black uppercase leading-[1.02]" style={{ color: t.text }}>{p.name || "Your Name"}</h1>
          <p className="text-base font-bold mt-3 uppercase tracking-wide" style={{ color: primary }}>{p.role || "Your Role"}</p>
          <p style={{ color: t.sub }} className="leading-relaxed mt-3">{p.tagline || "A short, compelling tagline about what you do."}</p>
          <div className="flex items-center gap-3 mt-6 flex-wrap">
            <button className="text-sm font-bold uppercase px-5 py-2.5" style={{ background: primary, color: dark ? "#0f172a" : "#fff", border: `2px solid ${ink}`, boxShadow: `3px 3px 0 ${ink}` }}>
              View Work
            </button>
            <button className="text-sm font-bold uppercase px-5 py-2.5" style={{ background: t.bg, color: t.text, border: `2px solid ${ink}` }}>
              Contact
            </button>
          </div>
        </div>
        <div className="flex items-center justify-center" style={{ background: `${primary}22`, border: `3px solid ${ink}` }}>
          <span className="text-5xl font-black" style={{ color: primary }}>{p.initials || "•"}</span>
        </div>
      </div>
    );
  }

  if (cfg.hero === "cardstat") {
    const stats = [
      { label: "Experience", value: "10+ yrs" },
      { label: "Projects", value: "40+" },
      { label: "Focus", value: p.role ? p.role.split(" ")[0] : "Design" },
    ];
    return (
      <div style={{ background: t.bgAlt, padding: pad, fontFamily: font }} className="relative overflow-hidden">
        {shapes && (
          <div className="absolute rounded-full opacity-15" style={{ width: 220, height: 220, background: primary, top: -80, right: -60 }} />
        )}
        <div
          className="relative max-w-2xl mx-auto p-8"
          style={{ background: t.bg, borderRadius: radius * 1.3, boxShadow: "0 10px 40px rgba(0,0,0,0.08)", border: `1px solid ${t.border}` }}
        >
          <div className="flex items-center gap-4">
            <div style={{ width: 64, height: 64, background: primary, borderRadius: radius, color: "#fff" }} className="flex items-center justify-center font-bold text-xl shrink-0">
              {p.initials || "•"}
            </div>
            <div>
              <h1 className="text-2xl font-bold" style={{ color: t.text }}>{p.name || "Your Name"}</h1>
              <p className="text-sm" style={{ color: primary }}>{p.role || "Your Role"}</p>
            </div>
          </div>
          <p style={{ color: t.sub }} className="leading-relaxed mt-4 text-sm">{p.tagline || "A short, compelling tagline about what you do."}</p>
          <div className="grid grid-cols-3 gap-3 mt-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center py-3" style={{ background: t.bgAlt, borderRadius: radius * 0.7 }}>
                <div className="text-sm font-bold" style={{ color: t.text }}>{s.value}</div>
                <div className="text-[10px] uppercase tracking-wide mt-0.5" style={{ color: t.sub }}>{s.label}</div>
              </div>
            ))}
          </div>
          {commonBtns}
        </div>
      </div>
    );
  }

  if (cfg.hero === "split" || cfg.hero === "sidebar-hero") {
    return (
      <div style={{ background: t.bg, padding: pad, fontFamily: font }} className="grid sm:grid-cols-[1.3fr,1fr] gap-8 items-center">
        <div>
          {p.availability && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full mb-4" style={{ background: `${primary}22`, color: primary }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: primary }} /> {p.availability}
            </span>
          )}
          <h1 className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: t.text }}>{p.name || "Your Name"}</h1>
          <p className="text-lg mb-3" style={{ color: primary }}>{p.role || "Your Role"}</p>
          <p style={{ color: t.sub }} className="leading-relaxed max-w-md">{p.tagline || "A short, compelling tagline about what you do."}</p>
          {commonBtns}
        </div>
        <div className="flex justify-center sm:justify-end">{avatar(140)}</div>
      </div>
    );
  }

  if (cfg.hero === "fullbleed" || cfg.hero === "fullbleed-soft") {
    const gradientBg = cfg.hero === "fullbleed-soft"
      ? `linear-gradient(135deg, ${primary}25, ${t.bg} 60%)`
      : dark ? `radial-gradient(circle at 20% 20%, ${primary}33, ${t.bg} 55%)` : t.bg;
    return (
      <div style={{ background: gradientBg, padding: pad, fontFamily: font }} className="text-center relative overflow-hidden">
        {shapes && (
          <>
            <div className="absolute rounded-full opacity-20" style={{ width: 180, height: 180, background: primary, top: -60, left: -60 }} />
            <div className="absolute rounded-full opacity-10" style={{ width: 240, height: 240, background: primary, bottom: -100, right: -80 }} />
          </>
        )}
        <div className="relative flex flex-col items-center">
          {p.availability && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full mb-5" style={{ background: `${primary}22`, color: primary }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: primary }} /> {p.availability}
            </span>
          )}
          <h1 className="text-4xl sm:text-5xl font-bold mb-3" style={{ color: t.text }}>{p.name || "Your Name"}</h1>
          <p className="text-lg mb-4" style={{ color: primary }}>{p.role || "Your Role"}</p>
          <p style={{ color: t.sub }} className="leading-relaxed max-w-lg mx-auto">{p.tagline || "A short, compelling tagline about what you do."}</p>
          {commonBtns}
        </div>
      </div>
    );
  }

  if (cfg.hero === "left") {
    return (
      <div style={{ background: t.bg, padding: pad, fontFamily: font }}>
        {p.availability && (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full mb-4" style={{ background: `${primary}22`, color: primary }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: primary }} /> {p.availability}
          </span>
        )}
        <h1 className="text-3xl sm:text-4xl font-semibold mb-2" style={{ color: t.text, fontFamily: font }}>{p.name || "Your Name"}</h1>
        <p className="text-lg mb-3" style={{ color: primary }}>{p.role || "Your Role"}</p>
        <p style={{ color: t.sub }} className="leading-relaxed max-w-xl">{p.tagline || "A short, compelling tagline about what you do."}</p>
        {commonBtns}
      </div>
    );
  }

  if (cfg.hero === "center-small") {
    return (
      <div style={{ background: t.bg, padding: pad * 0.7, fontFamily: font }} className="text-center">
        <div className="flex justify-center mb-4">{avatar(64)}</div>
        <h1 className="text-2xl font-bold mb-1" style={{ color: t.text }}>{p.name || "Your Name"}</h1>
        <p style={{ color: primary }} className="mb-2">{p.role || "Your Role"}</p>
        <p style={{ color: t.sub }} className="max-w-md mx-auto text-sm">{p.tagline}</p>
      </div>
    );
  }

  // centered (default)
  return (
    <div style={{ background: t.bg, padding: pad, fontFamily: font }} className="text-center relative overflow-hidden">
      {shapes && (
        <div className="absolute rounded-full opacity-15" style={{ width: 200, height: 200, background: primary, top: -80, right: -60 }} />
      )}
      <div className="relative flex flex-col items-center">
        <div className="mb-5">{avatar(88)}</div>
        {p.availability && (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full mb-4" style={{ background: `${primary}22`, color: primary }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: primary }} /> {p.availability}
          </span>
        )}
        <h1 className="text-3xl sm:text-4xl font-bold mb-2" style={{ color: t.text }}>{p.name || "Your Name"}</h1>
        <p className="text-lg mb-4" style={{ color: primary }}>{p.role || "Your Role"}</p>
        <p style={{ color: t.sub }} className="leading-relaxed max-w-lg mx-auto">{p.tagline || "A short, compelling tagline about what you do."}</p>
        {commonBtns}
      </div>
    </div>
  );
}

function AboutSection({ p, dark, sp }) {
  const t = tone(dark);
  if (!p.bio) return null;
  return (
    <div style={{ background: t.bgAlt, padding: `${40 * sp}px 48px` }}>
      <h2 className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: t.sub }}>About</h2>
      <p style={{ color: t.text }} className="leading-relaxed max-w-2xl">{p.bio}</p>
    </div>
  );
}

function ProjectCard({ proj, primary, dark, radius, index }) {
  const t = tone(dark);
  return (
    <div className="overflow-hidden border" style={{ borderColor: t.border, borderRadius: radius, background: t.bg }}>
      <div
        className="h-24 flex items-center justify-center text-white font-semibold text-sm"
        style={{ background: `linear-gradient(135deg, ${primary}, ${primary}99)` }}
      >
        {proj.tag || "Project"}
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-1.5">
          <h3 className="font-semibold text-sm" style={{ color: t.text }}>{proj.name || `Project ${index + 1}`}</h3>
          {proj.link && <ExternalLink size={13} style={{ color: primary }} />}
        </div>
        <p className="text-xs leading-relaxed mb-2" style={{ color: t.sub }}>{proj.description}</p>
        {proj.tech && <p className="text-[11px] font-mono" style={{ color: primary }}>{proj.tech}</p>}
      </div>
    </div>
  );
}

function ProjectRow({ proj, primary, dark, index }) {
  const t = tone(dark);
  return (
    <div className="flex items-center justify-between gap-4 py-4 border-b" style={{ borderColor: t.border }}>
      <div>
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-sm" style={{ color: t.text }}>{proj.name || `Project ${index + 1}`}</h3>
          {proj.tag && <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: `${primary}22`, color: primary }}>{proj.tag}</span>}
        </div>
        <p className="text-xs mt-1 max-w-lg" style={{ color: t.sub }}>{proj.description}</p>
      </div>
      {proj.link && <ExternalLink size={15} style={{ color: primary }} className="shrink-0" />}
    </div>
  );
}

function ProjectTermRow({ proj, primary, index }) {
  return (
    <div className="py-2.5 border-b" style={{ borderColor: "#1e293b", fontFamily: FONTS.mono }}>
      <div className="flex items-center gap-2 flex-wrap">
        <span style={{ color: "#475569" }}>{String(index + 1).padStart(2, "0")}</span>
        <span style={{ color: "#e2e8f0" }} className="font-semibold text-sm">{proj.name || `project-${index + 1}`}</span>
        {proj.tag && <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: "#1e293b", color: primary }}>{proj.tag}</span>}
        {proj.link && <ExternalLink size={12} style={{ color: "#475569" }} />}
      </div>
      <p className="text-xs mt-1 ml-6" style={{ color: "#64748b" }}>{proj.description}</p>
      {proj.tech && <p className="text-[11px] mt-0.5 ml-6" style={{ color: "#334155" }}>// {proj.tech}</p>}
    </div>
  );
}

function ProjectNumberedRow({ proj, primary, dark, index }) {
  const t = tone(dark);
  return (
    <div className="flex items-start gap-5 py-6 border-b" style={{ borderColor: t.border }}>
      <span className="text-3xl font-black shrink-0" style={{ color: primary, fontFamily: FONTS.serif }}>
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="font-bold text-lg" style={{ color: t.text, fontFamily: FONTS.serif }}>{proj.name || `Project ${index + 1}`}</h3>
          {proj.link && <ExternalLink size={13} style={{ color: primary }} />}
        </div>
        <p className="text-sm mt-1 max-w-lg" style={{ color: t.sub }}>{proj.description}</p>
        {proj.tech && <p className="text-xs italic mt-1" style={{ color: primary }}>{proj.tech}</p>}
      </div>
      {proj.tag && <span className="text-[10px] font-semibold uppercase tracking-wide shrink-0" style={{ color: t.sub }}>{proj.tag}</span>}
    </div>
  );
}

function ProjectBrutalCard({ proj, primary, dark, index }) {
  const ink = dark ? "#f1f5f9" : "#0f172a";
  const t = tone(dark);
  return (
    <div className="p-4" style={{ background: t.bg, border: `2.5px solid ${ink}`, boxShadow: `4px 4px 0 ${primary}` }}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-extrabold uppercase text-sm" style={{ color: t.text }}>{proj.name || `Project ${index + 1}`}</h3>
        {proj.link && <ExternalLink size={13} style={{ color: primary }} />}
      </div>
      <p className="text-xs leading-relaxed mb-2" style={{ color: t.sub }}>{proj.description}</p>
      {proj.tag && <span className="text-[10px] font-bold uppercase px-2 py-0.5 inline-block" style={{ background: primary, color: dark ? "#0f172a" : "#fff" }}>{proj.tag}</span>}
    </div>
  );
}

function ProjectDeckCard({ proj, primary, dark, radius, index }) {
  const t = tone(dark);
  return (
    <div
      className="p-5 flex flex-col gap-2"
      style={{ background: t.bg, borderRadius: radius * 1.1, boxShadow: "0 6px 24px rgba(0,0,0,0.07)", border: `1px solid ${t.border}` }}
    >
      <div style={{ width: 36, height: 36, background: `${primary}1f`, borderRadius: radius * 0.6, color: primary }} className="flex items-center justify-center text-xs font-bold">
        {String(index + 1).padStart(2, "0")}
      </div>
      <h3 className="font-semibold text-sm mt-1" style={{ color: t.text }}>{proj.name || `Project ${index + 1}`}</h3>
      <p className="text-xs leading-relaxed" style={{ color: t.sub }}>{proj.description}</p>
      <div className="flex items-center justify-between mt-1">
        {proj.tag && <span className="text-[10px] font-medium px-2 py-1 rounded-full" style={{ background: t.bgAlt, color: t.sub }}>{proj.tag}</span>}
        {proj.link && <ExternalLink size={13} style={{ color: primary }} />}
      </div>
    </div>
  );
}

function ProjectsSection({ projects, primary, dark, cfg, radius, sp }) {
  const t = tone(dark);
  if (!projects.length) return null;
  const wrap = { padding: `${48 * sp}px 48px`, background: t.bg };

  if (cfg.projects === "termlist") {
    return (
      <div style={{ padding: `${48 * sp}px 48px`, background: "#0b1220", fontFamily: FONTS.mono }}>
        <h2 className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: "#475569" }}>ls ./selected-work</h2>
        <div>{projects.map((p, i) => <ProjectTermRow key={p.id} proj={p} primary={primary} index={i} />)}</div>
      </div>
    );
  }
  if (cfg.projects === "numbered") {
    return (
      <div style={wrap}>
        <h2 className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: t.sub }}>Selected Work</h2>
        <div>{projects.map((p, i) => <ProjectNumberedRow key={p.id} proj={p} primary={primary} dark={dark} index={i} />)}</div>
      </div>
    );
  }
  if (cfg.projects === "brutalgrid") {
    return (
      <div style={wrap}>
        <h2 className="text-xs font-black tracking-widest uppercase mb-6" style={{ color: t.text }}>// Selected Work</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {projects.map((p, i) => <ProjectBrutalCard key={p.id} proj={p} primary={primary} dark={dark} index={i} />)}
        </div>
      </div>
    );
  }
  if (cfg.projects === "carddeck") {
    return (
      <div style={{ ...wrap, background: t.bgAlt }}>
        <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: t.sub }}>Selected Work</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {projects.map((p, i) => <ProjectDeckCard key={p.id} proj={p} primary={primary} dark={dark} radius={radius} index={i} />)}
        </div>
      </div>
    );
  }

  const heading = (
    <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: t.sub }}>Selected Work</h2>
  );
  if (cfg.projects === "rows" || cfg.projects === "list") {
    return (
      <div style={wrap}>
        {heading}
        <div>{projects.map((p, i) => <ProjectRow key={p.id} proj={p} primary={primary} dark={dark} index={i} />)}</div>
      </div>
    );
  }
  const cols =
    cfg.projects === "grid3" || cfg.projects === "grid3lg" ? "sm:grid-cols-3" :
    cfg.projects === "masonry" ? "sm:grid-cols-3" : "sm:grid-cols-2";
  return (
    <div style={wrap}>
      {heading}
      <div className={`grid grid-cols-1 ${cols} gap-4`}>
        {projects.map((p, i) => <ProjectCard key={p.id} proj={p} primary={primary} dark={dark} radius={radius} index={i} />)}
      </div>
    </div>
  );
}

function SkillsSection({ skills, primary, dark, cfg, sp }) {
  const t = tone(dark);
  if (!skills.length) return null;

  if (cfg.skills === "tagmono") {
    return (
      <div style={{ padding: `${40 * sp}px 48px`, background: "#0b1220", fontFamily: FONTS.mono }}>
        <h2 className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "#475569" }}>skills.json</h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((s) => (
            <span key={s.id} className="text-xs px-2.5 py-1 rounded" style={{ background: "#111a2e", color: primary, border: "1px solid #1e293b" }}>
              "{s.name}"
            </span>
          ))}
        </div>
      </div>
    );
  }
  if (cfg.skills === "underline") {
    return (
      <div style={{ padding: `${40 * sp}px 48px`, background: t.bgAlt, fontFamily: FONTS.serif }}>
        <h2 className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: t.sub }}>Skills</h2>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xl font-bold" style={{ color: t.text }}>
          {skills.map((s, i) => (
            <React.Fragment key={s.id}>
              <span style={{ borderBottom: `3px solid ${primary}` }}>{s.name}</span>
              {i < skills.length - 1 && <span style={{ color: t.sub }} className="text-base font-normal">/</span>}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }
  if (cfg.skills === "brutaltags") {
    const ink = dark ? "#f1f5f9" : "#0f172a";
    return (
      <div style={{ padding: `${40 * sp}px 48px`, background: t.bgAlt }}>
        <h2 className="text-xs font-black tracking-widest uppercase mb-4" style={{ color: t.text }}>// Skills</h2>
        <div className="flex flex-wrap gap-2.5">
          {skills.map((s) => (
            <span key={s.id} className="text-xs font-bold uppercase px-3 py-1.5" style={{ background: t.bg, color: t.text, border: `2px solid ${ink}` }}>{s.name}</span>
          ))}
        </div>
      </div>
    );
  }
  if (cfg.skills === "meter") {
    return (
      <div style={{ padding: `${40 * sp}px 48px`, background: t.bgAlt }}>
        <h2 className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: t.sub }}>Skills</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {skills.map((s) => (
            <div key={s.id} className="p-3 flex items-center gap-3" style={{ background: t.bg, borderRadius: 14, border: `1px solid ${t.border}` }}>
              <svg width="34" height="34" viewBox="0 0 36 36" className="shrink-0">
                <circle cx="18" cy="18" r="15.5" fill="none" stroke={t.border} strokeWidth="3" />
                <circle
                  cx="18" cy="18" r="15.5" fill="none" stroke={primary} strokeWidth="3"
                  strokeDasharray={`${(s.level / 5) * 97.4} 97.4`} strokeLinecap="round"
                  transform="rotate(-90 18 18)"
                />
              </svg>
              <span className="text-xs font-medium" style={{ color: t.text }}>{s.name}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: `${40 * sp}px 48px`, background: t.bgAlt }}>
      <h2 className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: t.sub }}>Skills</h2>
      {cfg.skills === "bars" ? (
        <div className="max-w-md space-y-3">
          {skills.map((s) => (
            <div key={s.id}>
              <div className="flex justify-between text-xs mb-1" style={{ color: t.text }}><span>{s.name}</span><span>{s.level}/5</span></div>
              <div className="w-full h-1.5 rounded-full" style={{ background: t.border }}>
                <div className="h-1.5 rounded-full" style={{ width: `${(s.level / 5) * 100}%`, background: primary }} />
              </div>
            </div>
          ))}
        </div>
      ) : cfg.skills === "grid" ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {skills.map((s) => (
            <div key={s.id} className="text-sm px-3 py-2 rounded-lg border text-center" style={{ borderColor: t.border, color: t.text }}>{s.name}</div>
          ))}
        </div>
      ) : cfg.skills === "inline" ? (
        <p style={{ color: t.text }}>{skills.map((s) => s.name).join("  ·  ")}</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {skills.map((s) => (
            <span key={s.id} className="text-xs font-medium px-3 py-1.5 rounded-full" style={{ background: `${primary}22`, color: primary }}>{s.name}</span>
          ))}
        </div>
      )}
    </div>
  );
}

function ExperienceSection({ experience, primary, dark, cfg, sp }) {
  const t = tone(dark);
  if (!experience.length) return null;

  if (cfg.exp === "log") {
    return (
      <div style={{ padding: `${40 * sp}px 48px`, background: "#0b1220", fontFamily: FONTS.mono }}>
        <h2 className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: "#475569" }}>git log --experience</h2>
        <div className="space-y-4">
          {experience.map((e) => (
            <div key={e.id} className="text-xs">
              <div className="flex items-center gap-2">
                <span style={{ color: "#fbbf24" }}>commit {e.id.slice(0, 7)}</span>
                <span style={{ color: "#475569" }}>({e.start} – {e.end})</span>
              </div>
              <div className="mt-1" style={{ color: "#e2e8f0" }}>
                <span style={{ color: primary }}>{e.role}</span>{e.company && <span style={{ color: "#64748b" }}> @ {e.company}</span>}
              </div>
              <p className="mt-1 pl-4" style={{ color: "#64748b", borderLeft: "2px solid #1e293b" }}>{e.description}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (cfg.exp === "magtime") {
    return (
      <div style={{ padding: `${40 * sp}px 48px`, background: t.bg, fontFamily: FONTS.serif }}>
        <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: t.sub }}>Experience</h2>
        <div className="space-y-6">
          {experience.map((e) => (
            <div key={e.id} className="grid sm:grid-cols-[110px,1fr] gap-3 sm:gap-6 items-baseline border-t pt-4" style={{ borderColor: t.border }}>
              <span className="text-lg font-black" style={{ color: primary }}>{e.start}–{e.end}</span>
              <div>
                <h3 className="font-bold text-base" style={{ color: t.text }}>{e.role}{e.company && <span className="font-normal italic" style={{ color: t.sub }}> — {e.company}</span>}</h3>
                <p className="text-sm mt-1 max-w-xl" style={{ color: t.sub, fontFamily: FONTS.sans }}>{e.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (cfg.exp === "brutallist") {
    const ink = dark ? "#f1f5f9" : "#0f172a";
    return (
      <div style={{ padding: `${40 * sp}px 48px`, background: t.bg }}>
        <h2 className="text-xs font-black tracking-widest uppercase mb-6" style={{ color: t.text }}>// Experience</h2>
        <div className="space-y-3">
          {experience.map((e) => (
            <div key={e.id} className="flex items-baseline justify-between gap-3 flex-wrap p-3" style={{ border: `2px solid ${ink}` }}>
              <div>
                <h3 className="font-extrabold uppercase text-sm" style={{ color: t.text }}>{e.role}{e.company && <span className="font-medium normal-case" style={{ color: t.sub }}> — {e.company}</span>}</h3>
                <p className="text-xs mt-1 max-w-xl" style={{ color: t.sub }}>{e.description}</p>
              </div>
              <span className="text-xs font-bold shrink-0" style={{ color: primary }}>{e.start} – {e.end}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (cfg.exp === "cardlist") {
    return (
      <div style={{ padding: `${40 * sp}px 48px`, background: t.bg }}>
        <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: t.sub }}>Experience</h2>
        <div className="space-y-3">
          {experience.map((e) => (
            <div key={e.id} className="flex items-center justify-between gap-3 flex-wrap p-4" style={{ background: t.bgAlt, borderRadius: 14 }}>
              <div className="flex items-center gap-3">
                <div style={{ width: 8, height: 8, borderRadius: 999, background: primary }} className="shrink-0" />
                <div>
                  <h3 className="font-semibold text-sm" style={{ color: t.text }}>{e.role}</h3>
                  <p className="text-xs" style={{ color: t.sub }}>{e.company}</p>
                </div>
              </div>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full shrink-0" style={{ background: t.bg, color: t.sub }}>{e.start} – {e.end}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: `${40 * sp}px 48px`, background: t.bg }}>
      <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: t.sub }}>Experience</h2>
      <div className={cfg.exp === "timeline" ? "relative pl-5 space-y-6" : "space-y-4"}>
        {cfg.exp === "timeline" && (
          <div className="absolute left-[3px] top-1 bottom-1 w-px" style={{ background: t.border }} />
        )}
        {experience.map((e) => (
          <div key={e.id} className={cfg.exp === "timeline" ? "relative" : "flex items-baseline justify-between gap-3 flex-wrap border-b pb-3"} style={cfg.exp !== "timeline" ? { borderColor: t.border } : {}}>
            {cfg.exp === "timeline" && (
              <div className="absolute -left-5 top-1.5 w-2 h-2 rounded-full" style={{ background: primary }} />
            )}
            <div>
              <h3 className="font-semibold text-sm" style={{ color: t.text }}>{e.role}{e.company && <span className="font-normal" style={{ color: t.sub }}> — {e.company}</span>}</h3>
              {cfg.exp !== "compact" && <p className="text-xs mt-1 max-w-xl" style={{ color: t.sub }}>{e.description}</p>}
            </div>
            <span className="text-xs shrink-0" style={{ color: t.sub }}>{e.start} – {e.end}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactFooter({ p, social, primary, dark, radius, sp }) {
  const t = tone(dark);
  return (
    <div style={{ padding: `${48 * sp}px 48px`, background: primary, color: "#fff" }} className="text-center">
      <h2 className="text-2xl font-bold mb-2">Let's work together</h2>
      <p className="opacity-90 mb-5 max-w-md mx-auto text-sm">
        {[p.email, p.phone, p.location].filter(Boolean).join("  ·  ") || "Add your contact details in the Content step."}
      </p>
      {social.length > 0 && (
        <div className="flex justify-center gap-4 mb-2">
          {social.map((s) => {
            const Icon = SOCIAL_ICON[s.platform] || Globe;
            return (
              <span key={s.id} className="flex items-center gap-1.5 text-xs opacity-90">
                <Icon size={14} /> {s.url || s.platform}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Sidebar({ p, social, primary, dark, radius }) {
  const t = tone(dark);
  return (
    <div className="w-full sm:w-56 shrink-0 flex sm:flex-col items-center sm:items-start gap-4 p-6" style={{ background: t.bgAlt, borderRight: `1px solid ${t.border}` }}>
      <div style={{ width: 56, height: 56, background: primary, color: "#fff", borderRadius: radius }} className="flex items-center justify-center font-bold text-lg shrink-0">
        {p.initials || "•"}
      </div>
      <div>
        <h3 className="font-semibold text-sm" style={{ color: t.text }}>{p.name || "Your Name"}</h3>
        <p className="text-xs" style={{ color: primary }}>{p.role}</p>
      </div>
      <div className="hidden sm:flex flex-col gap-2 mt-2 text-xs w-full" style={{ color: t.sub }}>
        {["About", "Work", "Skills", "Contact"].map((l) => <span key={l}>{l}</span>)}
      </div>
      {social.length > 0 && (
        <div className="hidden sm:flex gap-3 mt-auto pt-4">
          {social.slice(0, 4).map((s) => {
            const Icon = SOCIAL_ICON[s.platform] || Globe;
            return <Icon key={s.id} size={15} style={{ color: t.sub }} />;
          })}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------- */
/*  Composer — assembles a full portfolio site preview from a template  */
/* -------------------------------------------------------------------- */

function PortfolioSite({ data, tpl, primary, font, radius, sp }) {
  const cfg = ARCHETYPES[tpl.arch];
  const dark = tpl.dark;
  const shapes = tpl.shapes;
  const t = tone(dark);
  const p = data.profile;

  const body = (
    <>
      <Hero p={p} primary={primary} font={font} dark={dark} cfg={cfg} shapes={shapes} radius={radius} sp={sp} />
      <AboutSection p={p} dark={dark} sp={sp} />
      <ProjectsSection projects={data.projects} primary={primary} dark={dark} cfg={cfg} radius={radius} sp={sp} />
      <SkillsSection skills={data.skills} primary={primary} dark={dark} cfg={cfg} sp={sp} />
      <ExperienceSection experience={data.experience} primary={primary} dark={dark} cfg={cfg} sp={sp} />
      <ContactFooter p={p} social={data.social} primary={primary} dark={dark} radius={radius} sp={sp} />
    </>
  );

  if (cfg.nav === "sidebar") {
    return (
      <div style={{ fontFamily: font, background: t.bg }} className="flex flex-col sm:flex-row">
        <Sidebar p={p} social={data.social} primary={primary} dark={dark} radius={radius} />
        <div className="flex-1 min-w-0">{body}</div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: font, background: t.bg }}>
      <SiteNav p={p} primary={primary} cfg={cfg} dark={dark} radius={radius} />
      {body}
    </div>
  );
}

/* -------------------------------------------------------------------- */
/*  Form building blocks (Content step)                                 */
/* -------------------------------------------------------------------- */

function Field({ label, ...props }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-slate-500 mb-1 block">{label}</span>
      <input
        {...props}
        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none transition"
        style={{ boxShadow: "none" }}
        onFocus={(e) => (e.target.style.boxShadow = `0 0 0 2px var(--portfolio-primary)`)}
        onBlur={(e) => (e.target.style.boxShadow = "none")}
      />
    </label>
  );
}

function TextAreaField({ label, ...props }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-slate-500 mb-1 block">{label}</span>
      <textarea
        {...props}
        rows={props.rows || 3}
        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none transition resize-none"
        onFocus={(e) => (e.target.style.boxShadow = `0 0 0 2px var(--portfolio-primary)`)}
        onBlur={(e) => (e.target.style.boxShadow = "none")}
      />
    </label>
  );
}

function SectionCard({ icon: Icon, title, children, onAdd, addLabel }) {
  return (
    <div className="bg-white/5
backdrop-blur-xl
border border-white/10
shadow-2xl
shadow-black/20">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-slate-800 font-semibold text-sm">
          <Icon size={16} style={{ color: "var(--portfolio-primary)" }} />
          {title}
        </div>
        {onAdd && (
          <button
            onClick={onAdd}
            className="flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg text-white transition hover:opacity-90"
            style={{ background: "var(--portfolio-primary)" }}
          >
            <Plus size={13} /> {addLabel}
          </button>
        )}
      </div>
      {children}
    </div>
  );
}

function EntryShell({ onRemove, children }) {
  return (
    <div className="relative border border-slate-100 bg-slate-50/60 rounded-lg p-3 mb-2.5 space-y-2">
      <button onClick={onRemove} className="absolute top-2 right-2 text-slate-400 hover:text-red-500 transition" aria-label="Remove entry">
        <Trash2 size={14} />
      </button>
      {children}
    </div>
  );
}

function EmptyHint({ text }) {
  return <p className="text-xs text-slate-400 italic mb-2">{text}</p>;
}

const CONTENT_TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "social", label: "Social Links", icon: Link2 },
  { id: "education", label: "Education", icon: GraduationCap },
];

function ContentForm({ data, setData }) {
  const [tab, setTab] = useState("profile");

  const updateProfile = (k, v) => setData((d) => ({ ...d, profile: { ...d.profile, [k]: v } }));
  const addRow = (key, row) => setData((d) => ({ ...d, [key]: [...d[key], row] }));
  const removeRow = (key, id) => setData((d) => ({ ...d, [key]: d[key].filter((r) => r.id !== id) }));
  const updateRow = (key, id, field, value) =>
    setData((d) => ({ ...d, [key]: d[key].map((r) => (r.id === id ? { ...r, [field]: value } : r)) }));

  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-wrap gap-1.5 mb-4">
        {CONTENT_TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg transition ${
                active ? "text-white" : "text-slate-600 bg-white border border-slate-200 hover:bg-slate-50"
              }`}
              style={active ? { background: "var(--portfolio-primary)" } : {}}
            >
              <Icon size={13} /> {t.label}
            </button>
          );
        })}
      </div>

      <div className="flex-1 overflow-y-auto pr-1">
        {tab === "profile" && (
          <SectionCard icon={User} title="Profile">
            <div className="grid grid-cols-2 gap-3">
              <Field label="Full name" value={data.profile.name} onChange={(e) => updateProfile("name", e.target.value)} placeholder="Jordan Rivera" />
              <Field label="Role / Title" value={data.profile.role} onChange={(e) => updateProfile("role", e.target.value)} placeholder="Product Designer" />
              <Field label="Email" value={data.profile.email} onChange={(e) => updateProfile("email", e.target.value)} placeholder="you@example.com" />
              <Field label="Phone" value={data.profile.phone} onChange={(e) => updateProfile("phone", e.target.value)} placeholder="+1 555 000 0000" />
              <Field label="Location" value={data.profile.location} onChange={(e) => updateProfile("location", e.target.value)} placeholder="Austin, TX" />
              <Field label="Initials (avatar)" value={data.profile.initials} onChange={(e) => updateProfile("initials", e.target.value.slice(0, 2).toUpperCase())} placeholder="JR" />
            </div>
            <div className="mt-3">
              <Field label="Availability badge" value={data.profile.availability} onChange={(e) => updateProfile("availability", e.target.value)} placeholder="Open for freelance work" />
            </div>
            <div className="mt-3">
              <Field label="Tagline" value={data.profile.tagline} onChange={(e) => updateProfile("tagline", e.target.value)} placeholder="One line that sums up what you do" />
            </div>
            <div className="mt-3">
              <TextAreaField label="About / Bio" value={data.profile.bio} onChange={(e) => updateProfile("bio", e.target.value)} placeholder="A few sentences about your background..." rows={4} />
            </div>
          </SectionCard>
        )}

        {tab === "projects" && (
          <SectionCard
            icon={FolderKanban}
            title="Projects"
            addLabel="Add project"
            onAdd={() => addRow("projects", { id: uid(), name: "", description: "", tech: "", link: "", tag: "" })}
          >
            {data.projects.length === 0 && <EmptyHint text="No projects added yet." />}
            {data.projects.map((row) => (
              <EntryShell key={row.id} onRemove={() => removeRow("projects", row.id)}>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Project name" value={row.name} onChange={(e) => updateRow("projects", row.id, "name", e.target.value)} />
                  <Field label="Category tag" value={row.tag} onChange={(e) => updateRow("projects", row.id, "tag", e.target.value)} placeholder="Branding, Web App…" />
                </div>
                <TextAreaField label="Description" value={row.description} onChange={(e) => updateRow("projects", row.id, "description", e.target.value)} rows={2} />
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Tech / tools used" value={row.tech} onChange={(e) => updateRow("projects", row.id, "tech", e.target.value)} />
                  <Field label="Link" value={row.link} onChange={(e) => updateRow("projects", row.id, "link", e.target.value)} />
                </div>
              </EntryShell>
            ))}
          </SectionCard>
        )}

        {tab === "experience" && (
          <SectionCard
            icon={Briefcase}
            title="Experience"
            addLabel="Add role"
            onAdd={() => addRow("experience", { id: uid(), role: "", company: "", start: "", end: "", description: "" })}
          >
            {data.experience.length === 0 && <EmptyHint text="No experience added yet." />}
            {data.experience.map((row) => (
              <EntryShell key={row.id} onRemove={() => removeRow("experience", row.id)}>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Role" value={row.role} onChange={(e) => updateRow("experience", row.id, "role", e.target.value)} />
                  <Field label="Company" value={row.company} onChange={(e) => updateRow("experience", row.id, "company", e.target.value)} />
                  <Field label="Start" value={row.start} onChange={(e) => updateRow("experience", row.id, "start", e.target.value)} />
                  <Field label="End" value={row.end} onChange={(e) => updateRow("experience", row.id, "end", e.target.value)} />
                </div>
                <TextAreaField label="Description" value={row.description} onChange={(e) => updateRow("experience", row.id, "description", e.target.value)} rows={2} />
              </EntryShell>
            ))}
          </SectionCard>
        )}

        {tab === "skills" && (
          <SectionCard
            icon={Wrench}
            title="Skills"
            addLabel="Add skill"
            onAdd={() => addRow("skills", { id: uid(), name: "", level: 3 })}
          >
            {data.skills.length === 0 && <EmptyHint text="No skills added yet." />}
            {data.skills.map((row) => (
              <EntryShell key={row.id} onRemove={() => removeRow("skills", row.id)}>
                <div className="flex gap-2 items-end">
                  <div className="flex-1">
                    <Field label="Skill" value={row.name} onChange={(e) => updateRow("skills", row.id, "name", e.target.value)} />
                  </div>
                  <label className="block w-28">
                    <span className="text-xs font-medium text-slate-500 mb-1 block">Level ({row.level}/5)</span>
                    <input type="range" min={1} max={5} value={row.level} onChange={(e) => updateRow("skills", row.id, "level", Number(e.target.value))} className="w-full accent-slate-700" />
                  </label>
                </div>
              </EntryShell>
            ))}
          </SectionCard>
        )}

        {tab === "social" && (
          <SectionCard
            icon={Link2}
            title="Social Links"
            addLabel="Add link"
            onAdd={() => addRow("social", { id: uid(), platform: "website", url: "" })}
          >
            {data.social.length === 0 && <EmptyHint text="No links added yet." />}
            {data.social.map((row) => (
              <EntryShell key={row.id} onRemove={() => removeRow("social", row.id)}>
                <div className="grid grid-cols-2 gap-2">
                  <label className="block">
                    <span className="text-xs font-medium text-slate-500 mb-1 block">Platform</span>
                    <select value={row.platform} onChange={(e) => updateRow("social", row.id, "platform", e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800">
                      <option value="website">Website</option>
                      <option value="github">GitHub</option>
                      <option value="linkedin">LinkedIn</option>
                      <option value="twitter">Twitter / X</option>
                      <option value="instagram">Instagram</option>
                      <option value="dribbble">Dribbble</option>
                    </select>
                  </label>
                  <Field label="URL" value={row.url} onChange={(e) => updateRow("social", row.id, "url", e.target.value)} placeholder="yoursite.com" />
                </div>
              </EntryShell>
            ))}
          </SectionCard>
        )}

        {tab === "education" && (
          <SectionCard
            icon={GraduationCap}
            title="Education"
            addLabel="Add school"
            onAdd={() => addRow("education", { id: uid(), school: "", degree: "", start: "", end: "" })}
          >
            {data.education.length === 0 && <EmptyHint text="No education added yet." />}
            {data.education.map((row) => (
              <EntryShell key={row.id} onRemove={() => removeRow("education", row.id)}>
                <Field label="School" value={row.school} onChange={(e) => updateRow("education", row.id, "school", e.target.value)} />
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-1">
                    <Field label="Degree" value={row.degree} onChange={(e) => updateRow("education", row.id, "degree", e.target.value)} />
                  </div>
                  <Field label="Start" value={row.start} onChange={(e) => updateRow("education", row.id, "start", e.target.value)} />
                  <Field label="End" value={row.end} onChange={(e) => updateRow("education", row.id, "end", e.target.value)} />
                </div>
              </EntryShell>
            ))}
          </SectionCard>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------- */
/*  Design Step controls                                                */
/* -------------------------------------------------------------------- */

function DesignPanel({ design, setDesign }) {
  return (
    <div className="space-y-5">
      <div className="bg-white rounded-3xl
transition-all duration-300
hover:-translate-y-2
hover:shadow-2xl
hover:shadow-indigo-500/20">
        <h3 className="text-sm font-semibold text-slate-800 mb-3 flex items-center gap-2">
          <Palette size={16} style={{ color: "var(--portfolio-primary)" }} /> Theme color
        </h3>
        <div className="flex flex-wrap gap-2 mb-3">
          {Object.entries(PALETTES).map(([key, hex]) => (
            <button
              key={key}
              onClick={() => setDesign((d) => ({ ...d, paletteKey: key, customColor: "" }))}
              className="w-9 h-9 rounded-full border-2 flex items-center justify-center transition"
              style={{ background: hex, borderColor: design.paletteKey === key && !design.customColor ? "#0f172a" : "transparent" }}
              title={key}
            >
              {design.paletteKey === key && !design.customColor && <Check size={15} className="text-white" />}
            </button>
          ))}
          <label className="w-9 h-9 rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center cursor-pointer overflow-hidden relative">
            <span className="text-[9px] text-slate-400">HEX</span>
            <input type="color" value={design.customColor || "#000000"} onChange={(e) => setDesign((d) => ({ ...d, customColor: e.target.value }))} className="absolute inset-0 opacity-0 cursor-pointer" />
          </label>
        </div>
        {design.customColor && <p className="text-xs text-slate-500">Custom: <span className="font-mono">{design.customColor}</span></p>}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h3 className="text-sm font-semibold text-slate-800 mb-3">Typography</h3>
        <div className="grid grid-cols-3 gap-2">
          {Object.keys(FONTS).map((key) => (
            <button
              key={key}
              onClick={() => setDesign((d) => ({ ...d, font: key }))}
              className={`py-2 rounded-lg text-xs font-medium border transition capitalize ${
                design.font === key ? "text-white border-transparent" : "text-slate-600 border-slate-200 hover:bg-slate-50"
              }`}
              style={{ ...(design.font === key ? { background: "var(--portfolio-primary)" } : {}), fontFamily: FONTS[key] }}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h3 className="text-sm font-semibold text-slate-800 mb-3">Corner rounding</h3>
        <div className="grid grid-cols-3 gap-2">
          {[{ key: "sharp", label: "Sharp" }, { key: "smooth", label: "Smooth" }, { key: "round", label: "Extra round" }].map((r) => (
            <button
              key={r.key}
              onClick={() => setDesign((d) => ({ ...d, radiusKey: r.key }))}
              className={`py-2 text-xs font-medium border transition ${
                design.radiusKey === r.key ? "text-white border-transparent" : "text-slate-600 border-slate-200 hover:bg-slate-50"
              }`}
              style={{ borderRadius: RADII[r.key], ...(design.radiusKey === r.key ? { background: "var(--portfolio-primary)" } : {}) }}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h3 className="text-sm font-semibold text-slate-800 mb-3">Section spacing</h3>
        <input
          type="range" min={0} max={2} step={1}
          value={Object.keys(SPACING).indexOf(design.spacingKey)}
          onChange={(e) => setDesign((d) => ({ ...d, spacingKey: Object.keys(SPACING)[Number(e.target.value)] }))}
          className="w-full accent-slate-700"
        />
        <div className="flex justify-between text-[11px] text-slate-400 mt-1 capitalize">
          {Object.keys(SPACING).map((k) => <span key={k}>{k}</span>)}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------- */
/*  Live preview wrapper                                                */
/* -------------------------------------------------------------------- */

const LivePreview = React.forwardRef(function LivePreview({ data, design, templateId }, ref) {
  const primary = design.customColor || PALETTES[design.paletteKey];
  const font = FONTS[design.font];
  const radius = RADII[design.radiusKey];
  const sp = SPACING[design.spacingKey];
  const tpl = TEMPLATES.find((t) => t.id === templateId) || TEMPLATES[0];

  return (
    <div className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden bg-white" style={{ "--portfolio-primary": primary }}>
      <div className="flex items-center gap-1.5 px-4 py-2.5 bg-slate-100 border-b border-slate-200">
        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <span className="ml-2 text-[11px] text-slate-400">live-preview.portfolio</span>
      </div>
      <div id="portfolio-export-root" ref={ref} className="export-root overflow-y-auto" style={{ maxHeight: "70vh" }}>
        <PortfolioSite data={data} tpl={tpl} primary={primary} font={font} radius={radius} sp={sp} />
      </div>
    </div>
  );
});

/* -------------------------------------------------------------------- */
/*  Top-level steps / action bar                                        */
/* -------------------------------------------------------------------- */

const STEPS = [
  { id: "templates", label: "Templates", icon: LayoutTemplate },
  { id: "content", label: "Content", icon: FileText },
  { id: "design", label: "Design", icon: Palette },
];

function Toast({ message, show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 420, damping: 32 }}
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm text-white shadow-soft-lg"
        >
          <Check size={14} className="text-emerald-400" />
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function PortfolioBuilder() {
  const [step, setStep] = useState("templates");
  const [templateId, setTemplateId] = useState("monochrome");
  const [data, setData] = useState(DUMMY_DATA);
  const [design, setDesign] = useState(DEFAULT_DESIGN);
  const [toast, setToast] = useState({ show: false, message: "" });
  const previewRef = useRef(null);

  const primary = design.customColor || PALETTES[design.paletteKey];

  const fireToast = useCallback((message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast((t) => ({ ...t, show: false })), 2200);
  }, []);

  const handleReset = () => {
    setData(EMPTY_DATA);
    fireToast("Portfolio data cleared");
  };
  const handleDummy = () => {
    setData(JSON.parse(JSON.stringify(DUMMY_DATA)));
    fireToast("Sample showcase data loaded");
  };
  const handlePrint = () => {
    fireToast("Opening print dialog…");
    setTimeout(() => window.print(), 250);
  };

  const handleDownload = () => {
    const node = previewRef.current;
    if (!node) return;
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${data.profile.name ? data.profile.name + " — Portfolio" : "Portfolio"}</title>
<script src="https://cdn.tailwindcss.com"><\/script>
<style>
  :root { --portfolio-primary: ${primary}; }
  body { margin: 0; font-family: ${FONTS[design.font]}; }
  * { box-sizing: border-box; }
</style>
</head>
<body>
${node.innerHTML}
</body>
</html>`;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(data.profile.name || "portfolio").toLowerCase().replace(/\s+/g, "-")}-portfolio.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    fireToast("HTML site downloaded");
  };

  const currentIndex = STEPS.findIndex((s) => s.id === step);

  return (
    <div className="min-h-screen bg-slate-50" style={{ "--portfolio-primary": primary }}>
      <div className="sticky top-14 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-5 py-3 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2 font-bold text-slate-800 text-lg mr-4">
            <motion.span
              animate={{ rotate: [0, 12, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex"
            >
              <Sparkles size={20} style={{ color: primary }} />
            </motion.span>
            Portfolio<span style={{ color: primary }}>Builder</span>
          </div>

          <div className="flex items-center gap-1 bg-slate-100 rounded-full p-1">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              const active = step === s.id;
              const done = i < currentIndex;
              return (
                <button
                  key={s.id}
                  onClick={() => setStep(s.id)}
                  className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    active ? "text-white" : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="portfolio-step-pill"
                      className="absolute inset-0 rounded-full shadow-soft"
                      style={{ background: primary }}
                      transition={{ type: "spring", stiffness: 500, damping: 35 }}
                    />
                  )}
                  <span
                    className={`relative z-10 w-4 h-4 rounded-full flex items-center justify-center text-[10px] transition-colors ${
                      active ? "bg-white/25" : done ? "text-white" : "bg-slate-300 text-white"
                    }`}
                    style={done && !active ? { background: primary } : {}}
                  >
                    {done ? <Check size={10} /> : i + 1}
                  </span>
                  <Icon size={14} className="relative z-10 hidden sm:inline" />
                  <span className="relative z-10">{s.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 ml-auto flex-wrap">
            <button onClick={handleReset} className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 hover:border-slate-300 hover:bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 transition">
              <RotateCcw size={13} /> Reset
            </button>
            <button onClick={handleDummy} className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 hover:border-slate-300 hover:bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 transition">
              <Sparkles size={13} /> Fill dummy data
            </button>
            <button onClick={handlePrint} className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 hover:border-slate-300 hover:bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 transition">
              <Printer size={13} /> Print / PDF
            </button>
            <button onClick={handleDownload} className="flex items-center gap-1.5 text-xs font-semibold text-white px-3.5 py-2 rounded-lg transition-all hover:shadow-glow-lg hover:-translate-y-0.5" style={{ background: primary }}>
              <Download size={13} /> Download Website
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-5 py-6">
        {step === "templates" && (
          <div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5"
            >
              <h1 className="text-xl font-bold text-slate-800">Choose a portfolio website template</h1>
              <p className="text-sm text-slate-500 mt-1">25 unique layouts spanning minimal, editorial, terminal, brutalist, stat-card and sidebar styles — fine-tune colors, fonts and spacing in the Design step.</p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {TEMPLATES.map((t, idx) => {
                const active = templateId === t.id;
                const swatch = PALETTES[t.palette] || primary;
                return (
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, y: 14, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.025, 0.4), ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -5 }}
                    className={`group relative rounded-xl overflow-hidden border-2 bg-white transition-shadow duration-300 ${active ? "shadow-glow" : "border-slate-200 hover:shadow-soft-lg"}`}
                    style={active ? { borderColor: primary } : {}}
                  >
                    <div className="h-32 overflow-hidden transition-transform duration-500 group-hover:scale-[1.03]">
                      <MiniMock nav={ARCHETYPES[t.arch].nav} hero={ARCHETYPES[t.arch].hero} projects={ARCHETYPES[t.arch].projects} dark={t.dark} shapes={t.shapes} color={swatch} />
                    </div>
                    <div className="p-3">
                      <h3 className="text-sm font-semibold text-slate-800">{t.name}</h3>
                      <p className="text-xs text-slate-500 mt-0.5 leading-snug">{t.desc}</p>
                    </div>
                    <button
                      onClick={() => { setTemplateId(t.id); setDesign((d) => ({ ...d, paletteKey: t.palette })); fireToast(`${t.name} selected`); setStep("content"); }}
                      className={`absolute inset-0 flex items-center justify-center bg-slate-900/0 group-hover:bg-slate-900/40 transition-all ${active ? "opacity-100 bg-slate-900/30" : "opacity-0 group-hover:opacity-100"}`}
                    >
                      <span className="text-white text-xs font-semibold px-4 py-2 rounded-full flex items-center gap-1.5 translate-y-2 scale-95 group-hover:translate-y-0 group-hover:scale-100 transition-all shadow-soft-lg" style={{ background: swatch }}>
                        {active ? <><Check size={13} /> Selected</> : <>Choose layout <ChevronRight size={13} /></>}
                      </span>
                    </button>
                    {active && (
                      <motion.div
                        layoutId="portfolio-template-active-badge"
                        className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full text-white shadow-soft"
                        style={{ background: swatch }}
                      >
                        <Check size={12} />
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {step === "content" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start"
          >
            <div className="bg-slate-50 rounded-xl" style={{ maxHeight: "78vh" }}>
              <ContentForm data={data} setData={setData} />
            </div>
            <div className="lg:sticky lg:top-36">
              <LivePreview ref={previewRef} data={data} design={design} templateId={templateId} />
            </div>
          </motion.div>
        )}

        {step === "design" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start"
          >
            <DesignPanel design={design} setDesign={setDesign} />
            <div className="lg:sticky lg:top-36">
              <LivePreview ref={previewRef} data={data} design={design} templateId={templateId} />
            </div>
          </motion.div>
        )}
      </div>

      <Toast show={toast.show} message={toast.message} />
    </div>
  );
}
