import React, { useState, useRef, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutTemplate, FileText, Palette, Download, Printer, RotateCcw,
  Sparkles, Plus, Trash2, Check, Github, Linkedin, Twitter, Globe,
  Mail, Phone, MapPin, ChevronRight, Briefcase, FolderKanban, Wrench,
  Link2, GraduationCap, User, X
} from "lucide-react";

/* -------------------------------------------------------------------- */
/*  Helpers                                                              */
/* -------------------------------------------------------------------- */

const uid = () => Math.random().toString(36).slice(2, 10);

const PALETTES = {
  slate: "#475569",
  emerald: "#059669",
  indigo: "#4f46e5",
  amber: "#d97706",
  crimson: "#dc2626",
};

const FONTS = {
  serif: '"Iowan Old Style", Georgia, "Times New Roman", serif',
  sans: '-apple-system, "Inter", "Segoe UI", ui-sans-serif, sans-serif',
  mono: '"JetBrains Mono", "SFMono-Regular", ui-monospace, monospace',
};

const RADII = { sharp: 2, smooth: 12, round: 26 };
const SPACING = { compact: 0.75, comfortable: 1, spacious: 1.4 };

const SOCIAL_ICON = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  website: Globe,
};

const EMPTY_DATA = {
  profile: {
    name: "",
    title: "",
    tagline: "",
    bio: "",
    email: "",
    phone: "",
    location: "",
    initials: "",
  },
  experience: [],
  projects: [],
  skills: [],
  social: [],
  education: [],
};

const DUMMY_DATA = {
  profile: {
    name: "Maya Chen",
    title: "Senior Product Designer",
    tagline: "Designing calm, usable software for messy real-world problems.",
    bio: "I'm a product designer with eight years of experience turning ambiguous problems into clear, well-crafted interfaces. I've led design at two early-stage startups and shipped work used by millions of people. I care most about the gap between a good idea and a good experience — and closing it.",
    email: "maya.chen@example.com",
    phone: "+1 (415) 555-0182",
    location: "San Francisco, CA",
    initials: "MC",
  },
  experience: [
    { id: uid(), role: "Senior Product Designer", company: "Northwind Labs", start: "2022", end: "Present", description: "Lead designer for the core platform team. Rebuilt the onboarding flow, cutting time-to-first-value by 41%. Mentor two junior designers." },
    { id: uid(), role: "Product Designer", company: "Fernway", start: "2019", end: "2022", description: "Owned end-to-end design for the billing and subscriptions surface. Partnered with engineering to ship a design system used across 6 product teams." },
    { id: uid(), role: "UI/UX Designer", company: "Studio Basalt", start: "2017", end: "2019", description: "Designed marketing sites and product interfaces for early-stage startup clients across fintech and healthcare." },
  ],
  projects: [
    { id: uid(), name: "Ledger — Personal Finance App", description: "A calmer way to track spending, built around weekly reviews instead of daily anxiety. Designed and prototyped the full experience solo.", tech: "Figma, Framer, SwiftUI", link: "https://example.com/ledger" },
    { id: uid(), name: "Northwind Design System", description: "A token-based design system spanning web and mobile, adopted by six product teams and cutting design-to-ship time by a third.", tech: "Figma, Storybook, React", link: "https://example.com/northwind-ds" },
    { id: uid(), name: "Fieldnote — Research Repository", description: "An internal tool for organizing and searching user research, built to replace a sprawling folder of Google Docs.", tech: "Next.js, Postgres", link: "https://example.com/fieldnote" },
  ],
  skills: [
    { id: uid(), name: "Product Strategy", level: 5 },
    { id: uid(), name: "Interaction Design", level: 5 },
    { id: uid(), name: "Design Systems", level: 4 },
    { id: uid(), name: "Prototyping", level: 4 },
    { id: uid(), name: "User Research", level: 3 },
    { id: uid(), name: "Front-end (React)", level: 3 },
  ],
  social: [
    { id: uid(), platform: "linkedin", url: "linkedin.com/in/mayachen" },
    { id: uid(), platform: "github", url: "github.com/mayachen" },
    { id: uid(), platform: "twitter", url: "twitter.com/mayachendesigns" },
    { id: uid(), platform: "website", url: "mayachen.design" },
  ],
  education: [
    { id: uid(), school: "Rhode Island School of Design", degree: "BFA, Graphic Design", start: "2013", end: "2017" },
  ],
};

const DEFAULT_DESIGN = {
  paletteKey: "indigo",
  customColor: "",
  font: "sans",
  radiusKey: "smooth",
  spacingKey: "comfortable",
};

/* -------------------------------------------------------------------- */
/*  Template catalogue                                                   */
/* -------------------------------------------------------------------- */

const TEMPLATES = [
  // Simple & Minimal (8 templates)
  { id: "clean-slate", name: "Clean Slate", desc: "Ultra-minimal single column with elegant typography.", mock: "clean" },
  { id: "pure-focus", name: "Pure Focus", desc: "Distraction-free centered layout.", mock: "focus" },
  { id: "essential", name: "Essential", desc: "Only the essentials, beautifully presented.", mock: "essential" },
  { id: "zen-garden", name: "Zen Garden", desc: "Peaceful, spacious, serene layout.", mock: "zen" },
  { id: "blank-canvas", name: "Blank Canvas", desc: "Start fresh with this minimalist design.", mock: "blank" },
  { id: "simple-elegant", name: "Simple Elegant", desc: "Understated sophistication.", mock: "simple" },
  { id: "minimal-modern", name: "Minimal Modern", desc: "Contemporary minimal aesthetic.", mock: "modern" },
  { id: "clarity", name: "Clarity", desc: "Crystal clear, no-nonsense layout.", mock: "clarity" },
  // Decent & Professional (8 templates)
  { id: "professional-classic", name: "Professional Classic", desc: "Timeless business portfolio layout.", mock: "classic" },
  { id: "corporate-clean", name: "Corporate Clean", desc: "Polished corporate aesthetic.", mock: "corporate" },
  { id: "executive-suite", name: "Executive Suite", desc: "Senior-level professional design.", mock: "executive" },
  { id: "business-pro", name: "Business Pro", desc: "Industry-standard professional layout.", mock: "business" },
  { id: "career-builder", name: "Career Builder", desc: "Perfect for job seekers.", mock: "career" },
  { id: "consultant", name: "Consultant", desc: "Expert consultant portfolio.", mock: "consultant" },
  { id: "freelancer-pro", name: "Freelancer Pro", desc: "Professional freelancer showcase.", mock: "freelancer" },
  { id: "startup-founder", name: "Startup Founder", desc: "Entrepreneurial portfolio design.", mock: "startup" },
  // Exquisitely Professional (12 templates)
  { id: "luxury-executive", name: "Luxury Executive", desc: "Premium high-end executive portfolio.", mock: "luxury" },
  { id: "prestige", name: "Prestige", desc: "Distinguished professional presence.", mock: "prestige" },
  { id: "elite", name: "Elite", desc: "Top-tier professional design.", mock: "elite" },
  { id: "visionary", name: "Visionary", desc: "Forward-thinking leader portfolio.", mock: "visionary" },
  { id: "distinguished", name: "Distinguished", desc: "Award-winning aesthetic.", mock: "distinguished" },
  { id: "imperial", name: "Imperial", desc: "Commanding professional presence.", mock: "imperial" },
  { id: "royal", name: "Royal", desc: "Regal professional design.", mock: "royal" },
  { id: "magnate", name: "Magnate", desc: "Business mogul aesthetic.", mock: "magnate" },
  { id: "sovereign", name: "Sovereign", desc: "Authoritative professional layout.", mock: "sovereign" },
  { id: "summit", name: "Summit", desc: "Peak professional achievement design.", mock: "summit" },
  { id: "apex", name: "Apex", desc: "Top of the line professional portfolio.", mock: "apex" },
  { id: "zenith", name: "Zenith", desc: "Ultimate professional excellence.", mock: "zenith" },
];

/* -------------------------------------------------------------------- */
/*  Small mockup thumbnails for the template gallery                     */
/* -------------------------------------------------------------------- */

function MiniMock({ variant, color }) {
  const bar = (w, h = 6, extra = "") => (
    <div style={{ width: w, height: h, background: color, opacity: 0.85, borderRadius: 2 }} className={extra} />
  );
  const line = (w, h = 4, op = 0.25) => (
    <div style={{ width: w, height: h, background: "#94a3b8", opacity: op, borderRadius: 2 }} />
  );

  switch (variant) {
    case "clean":
      return (
        <div className="flex flex-col items-center gap-2 w-full px-6">
          {bar(50, 8)}
          {line(70)}
          <div className="w-full h-px bg-slate-200 my-2" />
          {line(80)} {line(60)}
        </div>
      );
    case "focus":
      return (
        <div className="flex flex-col items-center justify-center gap-2 w-full h-full px-4">
          {bar(40, 8)}
          {line(50)}
          {line(60)}
        </div>
      );
    case "essential":
      return (
        <div className="flex flex-col gap-2 w-full px-4">
          {bar(45, 7)}
          {line(65)}
          <div className="flex gap-2">{line(30)} {line(30)}</div>
        </div>
      );
    case "zen":
      return (
        <div className="flex flex-col items-center gap-3 w-full px-8 py-4">
          {bar(35, 6)}
          {line(50)}
          <div className="w-12 h-px bg-slate-300" />
        </div>
      );
    case "blank":
      return (
        <div className="flex flex-col items-center gap-2 w-full px-6">
          {bar(55, 8)}
          {line(75)}
          {line(85)}
        </div>
      );
    case "simple":
      return (
        <div className="flex flex-col gap-2 w-full px-5">
          {bar(48, 7)}
          {line(68)}
          <div className="grid grid-cols-2 gap-2">{line(40)} {line(40)}</div>
        </div>
      );
    case "modern":
      return (
        <div className="flex flex-col gap-2 w-full px-5">
          <div className="flex items-center gap-2">
            <div style={{ background: color }} className="w-8 h-8 rounded-full opacity-70" />
            {bar(50, 6)}
          </div>
          {line(70)}
          {line(60)}
        </div>
      );
    case "clarity":
      return (
        <div className="flex flex-col gap-2 w-full px-6">
          {bar(52, 7)}
          {line(72)}
          <div className="w-full h-px bg-slate-200" />
          {line(78)}
        </div>
      );
    case "classic":
      return (
        <div className="flex flex-col gap-2 w-full px-5">
          {bar(55, 8)}
          {line(75)}
          <div className="w-full h-px bg-slate-300 my-1" />
          {line(80)} {line(65)}
        </div>
      );
    case "corporate":
      return (
        <div className="flex flex-col gap-2 w-full px-5">
          <div className="flex items-center gap-2">
            <div style={{ background: color }} className="w-10 h-10 rounded opacity-80" />
            <div className="flex-1">{bar(60, 6)} {line(70)}</div>
          </div>
          {line(85)}
        </div>
      );
    case "executive":
      return (
        <div className="flex flex-col gap-2 w-full px-5">
          {bar(58, 9)}
          {line(78)}
          <div className="flex gap-2">{line(35)} {line(35)} {line(35)}</div>
        </div>
      );
    case "business":
      return (
        <div className="flex flex-col gap-2 w-full px-5">
          {bar(54, 8)}
          {line(74)}
          <div className="grid grid-cols-2 gap-2">{line(45)} {line(45)}</div>
        </div>
      );
    case "career":
      return (
        <div className="flex flex-col gap-2 w-full px-5">
          {bar(50, 7)}
          {line(70)}
          <div className="flex gap-1">{line(25)} {line(25)} {line(25)} {line(25)}</div>
        </div>
      );
    case "consultant":
      return (
        <div className="flex flex-col gap-2 w-full px-5">
          <div className="flex items-center gap-2">
            <div style={{ background: color }} className="w-9 h-9 rounded-full opacity-75" />
            {bar(55, 7)}
          </div>
          {line(75)}
          {line(65)}
        </div>
      );
    case "freelancer":
      return (
        <div className="flex flex-col gap-2 w-full px-5">
          {bar(52, 7)}
          {line(72)}
          <div className="flex gap-2">{line(40)} {line(40)}</div>
        </div>
      );
    case "startup":
      return (
        <div className="flex flex-col gap-2 w-full px-5">
          <div className="flex items-center gap-2">
            <div style={{ background: color }} className="w-8 h-8 rounded-lg opacity-70" />
            {bar(50, 6)}
          </div>
          {line(70)}
          {line(60)}
        </div>
      );
    case "luxury":
      return (
        <div className="flex flex-col items-center gap-3 w-full px-6 py-3">
          {bar(45, 10)}
          <div className="w-8 h-px" style={{ background: color, opacity: 0.5 }} />
          {line(65)}
          {line(55)}
        </div>
      );
    case "prestige":
      return (
        <div className="flex flex-col gap-2 w-full px-6">
          {bar(48, 9)}
          {line(68)}
          <div className="w-full h-px" style={{ background: color, opacity: 0.4 }} />
          {line(72)}
        </div>
      );
    case "elite":
      return (
        <div className="flex flex-col items-center gap-2 w-full px-6">
          {bar(50, 10)}
          <div className="w-10 h-px" style={{ background: color }} />
          {line(70)}
          {line(60)}
        </div>
      );
    case "visionary":
      return (
        <div className="flex flex-col gap-2 w-full px-5">
          <div className="flex items-center gap-2">
            <div style={{ background: color }} className="w-10 h-10 rounded-full opacity-80" />
            {bar(55, 8)}
          </div>
          {line(75)}
          <div className="flex gap-2">{line(35)} {line(35)} {line(35)}</div>
        </div>
      );
    case "distinguished":
      return (
        <div className="flex flex-col gap-2 w-full px-6">
          {bar(52, 9)}
          {line(72)}
          <div className="w-full h-px" style={{ background: color, opacity: 0.3 }} />
          {line(76)}
        </div>
      );
    case "imperial":
      return (
        <div className="flex flex-col items-center gap-3 w-full px-6 py-3">
          {bar(48, 10)}
          <div className="w-12 h-px" style={{ background: color, opacity: 0.6 }} />
          {line(68)}
          {line(58)}
        </div>
      );
    case "royal":
      return (
        <div className="flex flex-col gap-2 w-full px-6">
          {bar(50, 10)}
          {line(70)}
          <div className="w-full h-px" style={{ background: color, opacity: 0.5 }} />
          {line(74)}
        </div>
      );
    case "magnate":
      return (
        <div className="flex flex-col gap-2 w-full px-5">
          <div className="flex items-center gap-2">
            <div style={{ background: color }} className="w-11 h-11 rounded-full opacity-85" />
            {bar(58, 9)}
          </div>
          {line(78)}
          {line(68)}
        </div>
      );
    case "sovereign":
      return (
        <div className="flex flex-col gap-2 w-full px-6">
          {bar(54, 10)}
          {line(74)}
          <div className="w-full h-px" style={{ background: color, opacity: 0.4 }} />
          {line(78)}
        </div>
      );
    case "summit":
      return (
        <div className="flex flex-col items-center gap-3 w-full px-6 py-3">
          {bar(52, 10)}
          <div className="w-10 h-px" style={{ background: color, opacity: 0.7 }} />
          {line(72)}
          {line(62)}
        </div>
      );
    case "apex":
      return (
        <div className="flex flex-col gap-2 w-full px-6">
          {bar(55, 10)}
          {line(75)}
          <div className="w-full h-px" style={{ background: color, opacity: 0.5 }} />
          {line(80)}
        </div>
      );
    case "zenith":
      return (
        <div className="flex flex-col items-center gap-3 w-full px-6 py-3">
          {bar(58, 11)}
          <div className="w-12 h-px" style={{ background: color, opacity: 0.8 }} />
          {line(78)}
          {line(68)}
        </div>
      );
    default:
      return null;
  }
}

/* -------------------------------------------------------------------- */
/*  Field building blocks (used in the Content step)                     */
/* -------------------------------------------------------------------- */

function Field({ label, ...props }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-slate-500 mb-1 block">{label}</span>
      <input
        {...props}
        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-0 focus:border-transparent transition"
        style={{ boxShadow: "none" }}
        onFocus={(e) => (e.target.style.boxShadow = `0 0 0 2px var(--resume-primary)`)}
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
        onFocus={(e) => (e.target.style.boxShadow = `0 0 0 2px var(--resume-primary)`)}
        onBlur={(e) => (e.target.style.boxShadow = "none")}
      />
    </label>
  );
}

function SectionCard({ icon: Icon, title, children, onAdd, addLabel }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-slate-800 font-semibold text-sm">
          <Icon size={16} style={{ color: "var(--resume-primary)" }} />
          {title}
        </div>
        {onAdd && (
          <button
            onClick={onAdd}
            className="flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg text-white transition hover:opacity-90"
            style={{ background: "var(--resume-primary)" }}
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
      <button
        onClick={onRemove}
        className="absolute top-2 right-2 text-slate-400 hover:text-red-500 transition"
        aria-label="Remove entry"
      >
        <Trash2 size={14} />
      </button>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------- */
/*  Content Step form                                                    */
/* -------------------------------------------------------------------- */

const CONTENT_TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "experience", label: "Work Experience", icon: Briefcase },
  { id: "projects", label: "Projects", icon: FolderKanban },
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
              style={active ? { background: "var(--resume-primary)" } : {}}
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
              <Field label="Title / Role" value={data.profile.title} onChange={(e) => updateProfile("title", e.target.value)} placeholder="Product Designer" />
              <Field label="Email" value={data.profile.email} onChange={(e) => updateProfile("email", e.target.value)} placeholder="you@example.com" />
              <Field label="Phone" value={data.profile.phone} onChange={(e) => updateProfile("phone", e.target.value)} placeholder="+1 555 000 0000" />
              <Field label="Location" value={data.profile.location} onChange={(e) => updateProfile("location", e.target.value)} placeholder="Austin, TX" />
              <Field label="Initials (avatar)" value={data.profile.initials} onChange={(e) => updateProfile("initials", e.target.value.slice(0, 2).toUpperCase())} placeholder="JR" />
            </div>
            <div className="mt-3">
              <Field label="Tagline" value={data.profile.tagline} onChange={(e) => updateProfile("tagline", e.target.value)} placeholder="One line that sums up what you do" />
            </div>
            <div className="mt-3">
              <TextAreaField label="Bio" value={data.profile.bio} onChange={(e) => updateProfile("bio", e.target.value)} placeholder="A few sentences about your background..." rows={4} />
            </div>
          </SectionCard>
        )}

        {tab === "experience" && (
          <SectionCard
            icon={Briefcase}
            title="Work Experience"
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

        {tab === "projects" && (
          <SectionCard
            icon={FolderKanban}
            title="Projects"
            addLabel="Add project"
            onAdd={() => addRow("projects", { id: uid(), name: "", description: "", tech: "", link: "" })}
          >
            {data.projects.length === 0 && <EmptyHint text="No projects added yet." />}
            {data.projects.map((row) => (
              <EntryShell key={row.id} onRemove={() => removeRow("projects", row.id)}>
                <Field label="Project name" value={row.name} onChange={(e) => updateRow("projects", row.id, "name", e.target.value)} />
                <TextAreaField label="Description" value={row.description} onChange={(e) => updateRow("projects", row.id, "description", e.target.value)} rows={2} />
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Tech used" value={row.tech} onChange={(e) => updateRow("projects", row.id, "tech", e.target.value)} />
                  <Field label="Link" value={row.link} onChange={(e) => updateRow("projects", row.id, "link", e.target.value)} />
                </div>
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
                    <input
                      type="range" min={1} max={5} value={row.level}
                      onChange={(e) => updateRow("skills", row.id, "level", Number(e.target.value))}
                      className="w-full accent-slate-700"
                    />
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
                    <select
                      value={row.platform}
                      onChange={(e) => updateRow("social", row.id, "platform", e.target.value)}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800"
                    >
                      <option value="website">Website</option>
                      <option value="github">GitHub</option>
                      <option value="linkedin">LinkedIn</option>
                      <option value="twitter">Twitter / X</option>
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

function EmptyHint({ text }) {
  return <p className="text-xs text-slate-400 italic mb-2">{text}</p>;
}

/* -------------------------------------------------------------------- */
/*  Design Step controls                                                 */
/* -------------------------------------------------------------------- */

function DesignPanel({ design, setDesign }) {
  return (
    <div className="space-y-5">
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h3 className="text-sm font-semibold text-slate-800 mb-3 flex items-center gap-2">
          <Palette size={16} style={{ color: "var(--resume-primary)" }} /> Theme color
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
            <input
              type="color"
              value={design.customColor || "#000000"}
              onChange={(e) => setDesign((d) => ({ ...d, customColor: e.target.value }))}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
          </label>
        </div>
        {design.customColor && (
          <p className="text-xs text-slate-500">Custom: <span className="font-mono">{design.customColor}</span></p>
        )}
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
              style={{ ...(design.font === key ? { background: "var(--resume-primary)" } : {}), fontFamily: FONTS[key] }}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h3 className="text-sm font-semibold text-slate-800 mb-3">Corner rounding</h3>
        <div className="grid grid-cols-3 gap-2">
          {[
            { key: "sharp", label: "Sharp" },
            { key: "smooth", label: "Smooth" },
            { key: "round", label: "Extra round" },
          ].map((r) => (
            <button
              key={r.key}
              onClick={() => setDesign((d) => ({ ...d, radiusKey: r.key }))}
              className={`py-2 text-xs font-medium border transition ${
                design.radiusKey === r.key ? "text-white border-transparent" : "text-slate-600 border-slate-200 hover:bg-slate-50"
              }`}
              style={{
                borderRadius: RADII[r.key],
                ...(design.radiusKey === r.key ? { background: "var(--resume-primary)" } : {}),
              }}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h3 className="text-sm font-semibold text-slate-800 mb-3">Section spacing</h3>
        <input
          type="range"
          min={0}
          max={2}
          step={1}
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
/*  Template render components                                          */
/*  Each receives { data, primary, font, radius, sp }                    */
/* -------------------------------------------------------------------- */

function Avatar({ initials, primary, size = 56, dark }) {
  return (
    <div
      style={{ width: size, height: size, background: dark ? primary : primary, color: "#fff", fontSize: size * 0.36 }}
      className="rounded-full flex items-center justify-center font-semibold shrink-0"
    >
      {initials || "•"}
    </div>
  );
}

function SkillBar({ name, level, primary, dark }) {
  return (
    <div className="mb-2">
      <div className="flex justify-between text-xs mb-1" style={{ color: dark ? "#e2e8f0" : "#334155" }}>
        <span>{name}</span><span>{level}/5</span>
      </div>
      <div className="w-full h-1.5 rounded-full" style={{ background: dark ? "#334155" : "#e2e8f0" }}>
        <div className="h-1.5 rounded-full" style={{ width: `${(level / 5) * 100}%`, background: primary }} />
      </div>
    </div>
  );
}

function SocialRow({ social, primary, dark }) {
  if (!social.length) return null;
  return (
    <div className="flex gap-3 flex-wrap">
      {social.map((s) => {
        const Icon = SOCIAL_ICON[s.platform] || Globe;
        return (
          <span key={s.id} className="flex items-center gap-1.5 text-xs" style={{ color: dark ? "#cbd5e1" : "#475569" }}>
            <Icon size={13} style={{ color: primary }} /> {s.url || s.platform}
          </span>
        );
      })}
    </div>
  );
}

/* ---- Simple & Minimal Templates ---- */

/* 1. Clean Slate */
function TplCleanSlate({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 48 * sp }} className="bg-white text-slate-800 max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-medium mb-2" style={{ color: primary }}>{p.name || "Your Name"}</h1>
        <p className="text-slate-500">{p.title || "Your Title"}</p>
        <p className="text-sm text-slate-400 mt-2">{[p.email, p.phone, p.location].filter(Boolean).join(" · ")}</p>
      </div>
      <div className="w-full h-px bg-slate-200 mb-8" />
      {p.bio && <p className="text-center text-slate-600 leading-relaxed mb-8">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: primary }}>Experience</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-4">
              <div className="flex justify-between items-baseline">
                <h3 className="font-semibold">{e.role}{e.company && <span className="font-normal text-slate-500"> — {e.company}</span>}</h3>
                <span className="text-xs text-slate-400">{e.start} – {e.end}</span>
              </div>
              <p className="text-sm text-slate-600 mt-1">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: primary }}>Skills</h2>
          <p className="text-sm text-slate-600">{data.skills.map((s) => s.name).join(" · ")}</p>
        </div>
      )}
      <div className="mt-8 flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 2. Pure Focus */
function TplPureFocus({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 56 * sp }} className="bg-white text-slate-800 max-w-2xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-light mb-3" style={{ color: primary }}>{p.name || "Your Name"}</h1>
        <p className="text-slate-500 text-lg">{p.title || "Your Title"}</p>
      </div>
      {p.bio && <p className="text-center text-slate-600 leading-relaxed mb-10 text-lg">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-8">
          {data.experience.map((e) => (
            <div key={e.id} className="text-center mb-6">
              <h3 className="font-semibold text-lg">{e.role}</h3>
              <p className="text-slate-500">{e.company} · {e.start}–{e.end}</p>
              <p className="text-slate-600 mt-2">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="text-center mb-8">
          <p className="text-slate-600">{data.skills.map((s) => s.name).join(" · ")}</p>
        </div>
      )}
      <div className="flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 3. Essential */
function TplEssential({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 40 * sp }} className="bg-slate-50 text-slate-800 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold mb-1" style={{ color: primary }}>{p.name || "Your Name"}</h1>
        <p className="text-slate-500">{p.title}</p>
        <p className="text-sm text-slate-400 mt-2">{[p.email, p.location].filter(Boolean).join(" · ")}</p>
      </div>
      {p.bio && <p className="text-slate-600 mb-6">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xs font-semibold uppercase mb-3" style={{ color: primary }}>Experience</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-3 text-sm">
              <span className="font-semibold">{e.role}</span> · {e.company} · {e.start}–{e.end}
              <p className="text-slate-600 mt-1">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div>
          <h2 className="text-xs font-semibold uppercase mb-3" style={{ color: primary }}>Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((s) => (
              <span key={s.id} className="text-xs px-2 py-1 bg-white rounded border border-slate-200">{s.name}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* 4. Zen Garden */
function TplZenGarden({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 64 * sp }} className="bg-white text-slate-700 max-w-2xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-light mb-4" style={{ color: primary }}>{p.name || "Your Name"}</h1>
        <p className="text-slate-500">{p.title}</p>
      </div>
      {p.bio && <p className="text-center leading-loose mb-12 text-lg">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-10">
          {data.experience.map((e) => (
            <div key={e.id} className="text-center mb-8">
              <h3 className="font-medium text-lg">{e.role}</h3>
              <p className="text-slate-400 text-sm">{e.company} · {e.start}–{e.end}</p>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="text-center mb-10">
          <p className="text-slate-500">{data.skills.map((s) => s.name).join(" · ")}</p>
        </div>
      )}
      <div className="flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 5. Blank Canvas */
function TplBlankCanvas({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 44 * sp }} className="bg-white text-slate-800 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mb-2" style={{ color: primary }}>{p.name || "Your Name"}</h1>
        <p className="text-slate-500">{p.title}</p>
      </div>
      {p.bio && <p className="text-slate-600 mb-8">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold mb-4" style={{ color: primary }}>Experience</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-4">
              <div className="font-semibold">{e.role} <span className="text-slate-400 font-normal">· {e.company}</span></div>
              <div className="text-xs text-slate-400">{e.start}–{e.end}</div>
              <p className="text-sm text-slate-600 mt-1">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold mb-4" style={{ color: primary }}>Skills</h2>
          <p className="text-sm text-slate-600">{data.skills.map((s) => s.name).join(", ")}</p>
        </div>
      )}
      <div className="flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 6. Simple Elegant */
function TplSimpleElegant({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 52 * sp }} className="bg-white text-slate-800 max-w-2xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-medium mb-2" style={{ color: primary }}>{p.name || "Your Name"}</h1>
        <p className="text-slate-500">{p.title}</p>
      </div>
      {p.bio && <p className="text-center text-slate-600 mb-10 leading-relaxed">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-8">
          {data.experience.map((e) => (
            <div key={e.id} className="mb-5 text-center">
              <h3 className="font-semibold">{e.role}</h3>
              <p className="text-slate-400 text-sm">{e.company} · {e.start}–{e.end}</p>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="text-center mb-8">
          <p className="text-slate-600">{data.skills.map((s) => s.name).join(" · ")}</p>
        </div>
      )}
      <div className="flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 7. Minimal Modern */
function TplMinimalModern({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 40 * sp }} className="bg-slate-50 text-slate-800 max-w-3xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Avatar initials={p.initials} primary={primary} size={56} />
        <div>
          <h1 className="text-2xl font-semibold" style={{ color: primary }}>{p.name || "Your Name"}</h1>
          <p className="text-slate-500">{p.title}</p>
        </div>
      </div>
      {p.bio && <p className="text-slate-600 mb-8">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold mb-4" style={{ color: primary }}>Experience</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-4">
              <div className="font-semibold">{e.role} <span className="text-slate-400 font-normal">· {e.company}</span></div>
              <div className="text-xs text-slate-400">{e.start}–{e.end}</div>
              <p className="text-sm text-slate-600 mt-1">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold mb-4" style={{ color: primary }}>Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((s) => (
              <span key={s.id} className="text-xs px-2 py-1 bg-white rounded-full border border-slate-200">{s.name}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* 8. Clarity */
function TplClarity({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 48 * sp }} className="bg-white text-slate-800 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mb-2" style={{ color: primary }}>{p.name || "Your Name"}</h1>
        <p className="text-slate-500">{p.title}</p>
        <p className="text-sm text-slate-400 mt-2">{[p.email, p.location].filter(Boolean).join(" · ")}</p>
      </div>
      <div className="w-full h-px bg-slate-200 mb-8" />
      {p.bio && <p className="text-slate-600 mb-8">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold mb-4" style={{ color: primary }}>Experience</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-4">
              <div className="font-semibold">{e.role}</div>
              <div className="text-xs text-slate-400">{e.company} · {e.start}–{e.end}</div>
              <p className="text-sm text-slate-600 mt-1">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold mb-4" style={{ color: primary }}>Skills</h2>
          <p className="text-sm text-slate-600">{data.skills.map((s) => s.name).join(", ")}</p>
        </div>
      )}
      <div className="flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* ---- Decent & Professional Templates ---- */

/* 9. Professional Classic */
function TplProfessionalClassic({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 48 * sp }} className="bg-white text-slate-800 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-semibold mb-2" style={{ color: primary }}>{p.name || "Your Name"}</h1>
        <p className="text-xl text-slate-500">{p.title}</p>
        <p className="text-sm text-slate-400 mt-3">{[p.email, p.phone, p.location].filter(Boolean).join(" · ")}</p>
      </div>
      <div className="w-full h-px bg-slate-200 mb-8" />
      {p.bio && <p className="text-slate-600 mb-8 leading-relaxed">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-semibold tracking-widest uppercase mb-4" style={{ color: primary }}>Professional Experience</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-5">
              <div className="flex justify-between items-baseline">
                <h3 className="font-semibold text-lg">{e.role}{e.company && <span className="font-normal text-slate-500"> — {e.company}</span>}</h3>
                <span className="text-sm text-slate-400">{e.start} – {e.end}</span>
              </div>
              <p className="text-sm text-slate-600 mt-2">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.education.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-semibold tracking-widest uppercase mb-4" style={{ color: primary }}>Education</h2>
          {data.education.map((ed) => (
            <div key={ed.id} className="flex justify-between text-sm mb-2">
              <span>{ed.school}{ed.degree && ` — ${ed.degree}`}</span>
              <span className="text-slate-400">{ed.start} – {ed.end}</span>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-semibold tracking-widest uppercase mb-4" style={{ color: primary }}>Skills</h2>
          <p className="text-sm text-slate-600">{data.skills.map((s) => s.name).join(" · ")}</p>
        </div>
      )}
      <div className="mt-8 flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 10. Corporate Clean */
function TplCorporateClean({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 40 * sp }} className="bg-slate-50 text-slate-800 max-w-4xl mx-auto">
      <div className="bg-white rounded-lg p-6 mb-6 shadow-sm">
        <div className="flex items-center gap-4">
          <Avatar initials={p.initials} primary={primary} size={64} />
          <div>
            <h1 className="text-2xl font-semibold" style={{ color: primary }}>{p.name || "Your Name"}</h1>
            <p className="text-slate-500">{p.title}</p>
            <p className="text-sm text-slate-400 mt-1">{[p.email, p.location].filter(Boolean).join(" · ")}</p>
          </div>
        </div>
      </div>
      {p.bio && <p className="text-slate-600 mb-6">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold uppercase mb-4" style={{ color: primary }}>Work Experience</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="bg-white rounded-lg p-4 mb-3 shadow-sm">
              <div className="flex justify-between items-baseline">
                <h3 className="font-semibold">{e.role}{e.company && <span className="font-normal text-slate-500"> — {e.company}</span>}</h3>
                <span className="text-xs text-slate-400">{e.start} – {e.end}</span>
              </div>
              <p className="text-sm text-slate-600 mt-2">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold uppercase mb-4" style={{ color: primary }}>Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((s) => (
              <span key={s.id} className="text-xs px-3 py-1 bg-white rounded-full border border-slate-200">{s.name}</span>
            ))}
          </div>
        </div>
      )}
      <div className="flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 11. Executive Suite */
function TplExecutiveSuite({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 52 * sp }} className="bg-white text-slate-800 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-5xl font-semibold mb-3" style={{ color: primary }}>{p.name || "Your Name"}</h1>
        <p className="text-xl text-slate-500">{p.title}</p>
        <p className="text-sm text-slate-400 mt-3">{[p.email, p.phone, p.location].filter(Boolean).join(" · ")}</p>
      </div>
      <div className="w-full h-px bg-slate-200 mb-10" />
      {p.bio && <p className="text-center text-slate-600 mb-10 leading-relaxed text-lg">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-semibold tracking-widest uppercase mb-5 text-center" style={{ color: primary }}>Executive Experience</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-6">
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="font-semibold text-lg">{e.role}{e.company && <span className="font-normal text-slate-500"> — {e.company}</span>}</h3>
                <span className="text-sm text-slate-400">{e.start} – {e.end}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.education.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-semibold tracking-widest uppercase mb-4 text-center" style={{ color: primary }}>Education</h2>
          {data.education.map((ed) => (
            <div key={ed.id} className="text-center text-sm mb-2">
              <span>{ed.school}{ed.degree && ` — ${ed.degree}`}</span>
              <span className="text-slate-400 ml-2">{ed.start} – {ed.end}</span>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-semibold tracking-widest uppercase mb-4 text-center" style={{ color: primary }}>Core Competencies</h2>
          <p className="text-center text-sm text-slate-600">{data.skills.map((s) => s.name).join(" · ")}</p>
        </div>
      )}
      <div className="mt-10 flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 12. Business Pro */
function TplBusinessPro({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 44 * sp }} className="bg-white text-slate-800 max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <Avatar initials={p.initials} primary={primary} size={72} />
          <div>
            <h1 className="text-3xl font-semibold" style={{ color: primary }}>{p.name || "Your Name"}</h1>
            <p className="text-lg text-slate-500">{p.title}</p>
          </div>
        </div>
        <p className="text-sm text-slate-400">{[p.email, p.phone, p.location].filter(Boolean).join(" · ")}</p>
      </div>
      <div className="w-full h-px bg-slate-200 mb-8" />
      {p.bio && <p className="text-slate-600 mb-8 leading-relaxed">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-semibold tracking-widest uppercase mb-4" style={{ color: primary }}>Professional Experience</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-5">
              <div className="flex justify-between items-baseline">
                <h3 className="font-semibold">{e.role}{e.company && <span className="font-normal text-slate-500"> — {e.company}</span>}</h3>
                <span className="text-sm text-slate-400">{e.start} – {e.end}</span>
              </div>
              <p className="text-sm text-slate-600 mt-2">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-semibold tracking-widest uppercase mb-4" style={{ color: primary }}>Skills & Expertise</h2>
          <div className="grid grid-cols-2 gap-2">
            {data.skills.map((s) => (
              <div key={s.id} className="text-sm text-slate-600">• {s.name}</div>
            ))}
          </div>
        </div>
      )}
      <div className="flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 13. Career Builder */
function TplCareerBuilder({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 40 * sp }} className="bg-white text-slate-800 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mb-2" style={{ color: primary }}>{p.name || "Your Name"}</h1>
        <p className="text-lg text-slate-500">{p.title}</p>
        <p className="text-sm text-slate-400 mt-2">{[p.email, p.phone, p.location].filter(Boolean).join(" · ")}</p>
      </div>
      {p.bio && <p className="text-slate-600 mb-8">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold uppercase mb-4" style={{ color: primary }}>Work History</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-4 border-l-2 pl-4" style={{ borderColor: primary }}>
              <div className="font-semibold">{e.role}</div>
              <div className="text-sm text-slate-500">{e.company} · {e.start}–{e.end}</div>
              <p className="text-sm text-slate-600 mt-1">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold uppercase mb-4" style={{ color: primary }}>Education</h2>
          {data.education.map((ed) => (
            <div key={ed.id} className="text-sm mb-2">
              <span className="font-semibold">{ed.school}</span>
              {ed.degree && <span className="text-slate-500"> — {ed.degree}</span>}
              <span className="text-slate-400 ml-2">{ed.start}–{ed.end}</span>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold uppercase mb-4" style={{ color: primary }}>Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((s) => (
              <span key={s.id} className="text-xs px-2 py-1 bg-slate-100 rounded">{s.name}</span>
            ))}
          </div>
        </div>
      )}
      <div className="flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 14. Consultant */
function TplConsultant({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 48 * sp }} className="bg-white text-slate-800 max-w-4xl mx-auto">
      <div className="flex items-center gap-6 mb-8">
        <Avatar initials={p.initials} primary={primary} size={80} />
        <div>
          <h1 className="text-3xl font-semibold" style={{ color: primary }}>{p.name || "Your Name"}</h1>
          <p className="text-lg text-slate-500">{p.title}</p>
          <p className="text-sm text-slate-400 mt-2">{[p.email, p.phone, p.location].filter(Boolean).join(" · ")}</p>
        </div>
      </div>
      <div className="w-full h-px bg-slate-200 mb-8" />
      {p.bio && <p className="text-slate-600 mb-8 leading-relaxed">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-semibold tracking-widest uppercase mb-4" style={{ color: primary }}>Consulting Experience</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-5">
              <div className="flex justify-between items-baseline">
                <h3 className="font-semibold">{e.role}{e.company && <span className="font-normal text-slate-500"> — {e.company}</span>}</h3>
                <span className="text-sm text-slate-400">{e.start} – {e.end}</span>
              </div>
              <p className="text-sm text-slate-600 mt-2">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-semibold tracking-widest uppercase mb-4" style={{ color: primary }}>Areas of Expertise</h2>
          <div className="grid grid-cols-2 gap-3">
            {data.skills.map((s) => (
              <div key={s.id} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ background: primary }} />
                <span className="text-sm text-slate-600">{s.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 15. Freelancer Pro */
function TplFreelancerPro({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 44 * sp }} className="bg-slate-50 text-slate-800 max-w-4xl mx-auto">
      <div className="bg-white rounded-xl p-6 mb-6 shadow-sm">
        <div className="flex items-center gap-4">
          <Avatar initials={p.initials} primary={primary} size={64} />
          <div>
            <h1 className="text-2xl font-semibold" style={{ color: primary }}>{p.name || "Your Name"}</h1>
            <p className="text-slate-500">{p.title}</p>
            <p className="text-sm text-slate-400 mt-1">{[p.email, p.location].filter(Boolean).join(" · ")}</p>
          </div>
        </div>
      </div>
      {p.bio && <p className="text-slate-600 mb-6">{p.bio}</p>}
      {data.projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold uppercase mb-4" style={{ color: primary }}>Featured Projects</h2>
          <div className="grid grid-cols-2 gap-4">
            {data.projects.map((pr) => (
              <div key={pr.id} className="bg-white rounded-lg p-4 shadow-sm">
                <h3 className="font-semibold text-sm mb-1">{pr.name}</h3>
                <p className="text-xs text-slate-500">{pr.description}</p>
                {pr.tech && <p className="text-xs text-slate-400 mt-2">{pr.tech}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold uppercase mb-4" style={{ color: primary }}>Experience</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-3">
              <div className="font-semibold text-sm">{e.role} <span className="text-slate-400 font-normal">· {e.company}</span></div>
              <div className="text-xs text-slate-400">{e.start}–{e.end}</div>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold uppercase mb-4" style={{ color: primary }}>Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((s) => (
              <span key={s.id} className="text-xs px-3 py-1 bg-white rounded-full border border-slate-200">{s.name}</span>
            ))}
          </div>
        </div>
      )}
      <div className="mt-6 flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 16. Startup Founder */
function TplStartupFounder({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 48 * sp }} className="bg-white text-slate-800 max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div style={{ background: primary }} className="w-16 h-16 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
            {p.initials || "•"}
          </div>
          <div>
            <h1 className="text-3xl font-semibold" style={{ color: primary }}>{p.name || "Your Name"}</h1>
            <p className="text-lg text-slate-500">{p.title}</p>
          </div>
        </div>
        <p className="text-sm text-slate-400">{[p.email, p.location].filter(Boolean).join(" · ")}</p>
      </div>
      {p.bio && <p className="text-slate-600 mb-8 leading-relaxed">{p.bio}</p>}
      {data.projects.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-semibold uppercase mb-4" style={{ color: primary }}>Ventures & Projects</h2>
          {data.projects.map((pr) => (
            <div key={pr.id} className="mb-4 p-4 rounded-lg" style={{ background: `${primary}10` }}>
              <h3 className="font-semibold">{pr.name}</h3>
              <p className="text-sm text-slate-600 mt-1">{pr.description}</p>
              {pr.tech && <p className="text-xs text-slate-400 mt-2">{pr.tech}</p>}
            </div>
          ))}
        </div>
      )}
      {data.experience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-semibold uppercase mb-4" style={{ color: primary }}>Leadership Experience</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-4">
              <div className="font-semibold">{e.role} <span className="text-slate-400 font-normal">· {e.company}</span></div>
              <div className="text-sm text-slate-400">{e.start}–{e.end}</div>
              <p className="text-sm text-slate-600 mt-1">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-semibold uppercase mb-4" style={{ color: primary }}>Expertise</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((s) => (
              <span key={s.id} className="text-xs px-3 py-1 rounded-full" style={{ background: primary, color: "white" }}>{s.name}</span>
            ))}
          </div>
        </div>
      )}
      <div className="flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* ---- Exquisitely Professional Templates ---- */

/* 17. Luxury Executive */
function TplLuxuryExecutive({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 64 * sp, background: "#fafafa" }} className="text-slate-800 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-light mb-4" style={{ color: primary, letterSpacing: "0.02em" }}>{p.name || "Your Name"}</h1>
        <p className="text-xl text-slate-500 tracking-wide">{p.title}</p>
        <div className="w-16 h-px mx-auto mt-6" style={{ background: primary, opacity: 0.3 }} />
        <p className="text-sm text-slate-400 mt-4 tracking-wide">{[p.email, p.phone, p.location].filter(Boolean).join(" · ")}</p>
      </div>
      {p.bio && <p className="text-center text-slate-600 mb-12 leading-relaxed text-lg max-w-2xl mx-auto">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-[0.2em] uppercase mb-8 text-center" style={{ color: primary }}>Executive Experience</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-8 text-center">
              <h3 className="text-xl font-medium mb-2">{e.role}{e.company && <span className="text-slate-400 font-normal"> — {e.company}</span>}</h3>
              <p className="text-sm text-slate-400 mb-4 tracking-wide">{e.start} – {e.end}</p>
              <p className="text-slate-600 leading-relaxed max-w-2xl mx-auto">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.education.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-[0.2em] uppercase mb-6 text-center" style={{ color: primary }}>Education</h2>
          {data.education.map((ed) => (
            <div key={ed.id} className="text-center text-sm mb-3">
              <span className="font-medium">{ed.school}</span>
              {ed.degree && <span className="text-slate-400"> — {ed.degree}</span>}
              <span className="text-slate-400 ml-2">{ed.start} – {ed.end}</span>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-[0.2em] uppercase mb-6 text-center" style={{ color: primary }}>Leadership & Expertise</h2>
          <p className="text-center text-slate-600 tracking-wide">{data.skills.map((s) => s.name).join(" · ")}</p>
        </div>
      )}
      <div className="mt-12 flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 18. Prestige */
function TplPrestige({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 56 * sp }} className="bg-white text-slate-800 max-w-4xl mx-auto">
      <div className="mb-10">
        <h1 className="text-5xl font-semibold mb-4" style={{ color: primary }}>{p.name || "Your Name"}</h1>
        <p className="text-xl text-slate-500">{p.title}</p>
        <div className="w-20 h-px mt-6" style={{ background: primary, opacity: 0.4 }} />
      </div>
      {p.bio && <p className="text-slate-600 mb-10 leading-relaxed text-lg">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: primary }}>Distinguished Experience</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-6">
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="font-semibold text-lg">{e.role}{e.company && <span className="font-normal text-slate-500"> — {e.company}</span>}</h3>
                <span className="text-sm text-slate-400">{e.start} – {e.end}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.education.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: primary }}>Education</h2>
          {data.education.map((ed) => (
            <div key={ed.id} className="flex justify-between text-sm mb-2">
              <span>{ed.school}{ed.degree && ` — ${ed.degree}`}</span>
              <span className="text-slate-400">{ed.start} – {ed.end}</span>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: primary }}>Core Competencies</h2>
          <p className="text-sm text-slate-600">{data.skills.map((s) => s.name).join(" · ")}</p>
        </div>
      )}
      <div className="mt-10 flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 19. Elite */
function TplElite({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 60 * sp }} className="bg-slate-50 text-slate-800 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-semibold mb-4" style={{ color: primary }}>{p.name || "Your Name"}</h1>
        <p className="text-xl text-slate-500">{p.title}</p>
        <div className="w-24 h-px mx-auto mt-6" style={{ background: primary }} />
        <p className="text-sm text-slate-400 mt-4">{[p.email, p.phone, p.location].filter(Boolean).join(" · ")}</p>
      </div>
      {p.bio && <p className="text-center text-slate-600 mb-12 leading-relaxed text-lg">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-8 text-center" style={{ color: primary }}>Elite Experience</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-8 text-center">
              <h3 className="text-xl font-medium mb-2">{e.role}{e.company && <span className="text-slate-400 font-normal"> — {e.company}</span>}</h3>
              <p className="text-sm text-slate-400 mb-4">{e.start} – {e.end}</p>
              <p className="text-slate-600 leading-relaxed max-w-2xl mx-auto">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6 text-center" style={{ color: primary }}>Expertise</h2>
          <p className="text-center text-slate-600">{data.skills.map((s) => s.name).join(" · ")}</p>
        </div>
      )}
      <div className="mt-12 flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 20. Visionary */
function TplVisionary({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 52 * sp }} className="bg-white text-slate-800 max-w-5xl mx-auto">
      <div className="flex items-center gap-8 mb-12">
        <Avatar initials={p.initials} primary={primary} size={96} />
        <div>
          <h1 className="text-4xl font-semibold mb-3" style={{ color: primary }}>{p.name || "Your Name"}</h1>
          <p className="text-xl text-slate-500">{p.title}</p>
          <p className="text-sm text-slate-400 mt-3">{[p.email, p.phone, p.location].filter(Boolean).join(" · ")}</p>
        </div>
      </div>
      <div className="w-full h-px bg-slate-200 mb-12" />
      {p.bio && <p className="text-slate-600 mb-12 leading-relaxed text-lg">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: primary }}>Vision & Leadership</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-6">
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="font-semibold text-lg">{e.role}{e.company && <span className="font-normal text-slate-500"> — {e.company}</span>}</h3>
                <span className="text-sm text-slate-400">{e.start} – {e.end}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.projects.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: primary }}>Key Initiatives</h2>
          <div className="grid grid-cols-2 gap-4">
            {data.projects.map((pr) => (
              <div key={pr.id} className="p-4 rounded-lg border border-slate-200">
                <h3 className="font-semibold text-sm mb-1">{pr.name}</h3>
                <p className="text-xs text-slate-500">{pr.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: primary }}>Strategic Capabilities</h2>
          <div className="flex flex-wrap gap-3">
            {data.skills.map((s) => (
              <span key={s.id} className="text-sm px-4 py-2 rounded-full" style={{ background: `${primary}15`, color: primary }}>{s.name}</span>
            ))}
          </div>
        </div>
      )}
      <div className="flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 21. Distinguished */
function TplDistinguished({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 56 * sp }} className="bg-white text-slate-800 max-w-4xl mx-auto">
      <div className="mb-10">
        <h1 className="text-5xl font-semibold mb-4" style={{ color: primary }}>{p.name || "Your Name"}</h1>
        <p className="text-xl text-slate-500">{p.title}</p>
        <div className="w-20 h-px mt-6" style={{ background: primary, opacity: 0.3 }} />
      </div>
      {p.bio && <p className="text-slate-600 mb-10 leading-relaxed text-lg">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: primary }}>Distinguished Career</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-6">
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="font-semibold text-lg">{e.role}{e.company && <span className="font-normal text-slate-500"> — {e.company}</span>}</h3>
                <span className="text-sm text-slate-400">{e.start} – {e.end}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.education.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: primary }}>Education</h2>
          {data.education.map((ed) => (
            <div key={ed.id} className="flex justify-between text-sm mb-2">
              <span>{ed.school}{ed.degree && ` — ${ed.degree}`}</span>
              <span className="text-slate-400">{ed.start} – {ed.end}</span>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: primary }}>Areas of Distinction</h2>
          <p className="text-sm text-slate-600">{data.skills.map((s) => s.name).join(" · ")}</p>
        </div>
      )}
      <div className="mt-10 flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 22. Imperial */
function TplImperial({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 64 * sp, background: "#faf9f7" }} className="text-slate-800 max-w-5xl mx-auto">
      <div className="text-center mb-14">
        <h1 className="text-6xl font-light mb-5" style={{ color: primary, letterSpacing: "0.03em" }}>{p.name || "Your Name"}</h1>
        <p className="text-xl text-slate-500 tracking-wide">{p.title}</p>
        <div className="w-32 h-px mx-auto mt-8" style={{ background: primary, opacity: 0.5 }} />
        <p className="text-sm text-slate-400 mt-6 tracking-wide">{[p.email, p.phone, p.location].filter(Boolean).join(" · ")}</p>
      </div>
      {p.bio && <p className="text-center text-slate-600 mb-14 leading-relaxed text-lg max-w-2xl mx-auto">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-14">
          <h2 className="text-xs font-semibold tracking-[0.25em] uppercase mb-10 text-center" style={{ color: primary }}>Executive Leadership</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-10 text-center">
              <h3 className="text-2xl font-medium mb-3">{e.role}{e.company && <span className="text-slate-400 font-normal"> — {e.company}</span>}</h3>
              <p className="text-sm text-slate-400 mb-5 tracking-wide">{e.start} – {e.end}</p>
              <p className="text-slate-600 leading-relaxed max-w-2xl mx-auto">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.education.length > 0 && (
        <div className="mb-14">
          <h2 className="text-xs font-semibold tracking-[0.25em] uppercase mb-8 text-center" style={{ color: primary }}>Education</h2>
          {data.education.map((ed) => (
            <div key={ed.id} className="text-center text-sm mb-3">
              <span className="font-medium">{ed.school}</span>
              {ed.degree && <span className="text-slate-400"> — {ed.degree}</span>}
              <span className="text-slate-400 ml-2">{ed.start} – {ed.end}</span>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-14">
          <h2 className="text-xs font-semibold tracking-[0.25em] uppercase mb-8 text-center" style={{ color: primary }}>Command & Expertise</h2>
          <p className="text-center text-slate-600 tracking-wide">{data.skills.map((s) => s.name).join(" · ")}</p>
        </div>
      )}
      <div className="mt-14 flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 23. Royal */
function TplRoyal({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 60 * sp }} className="bg-white text-slate-800 max-w-4xl mx-auto">
      <div className="mb-12">
        <h1 className="text-5xl font-semibold mb-4" style={{ color: primary }}>{p.name || "Your Name"}</h1>
        <p className="text-xl text-slate-500">{p.title}</p>
        <div className="w-24 h-px mt-6" style={{ background: primary, opacity: 0.4 }} />
      </div>
      {p.bio && <p className="text-slate-600 mb-12 leading-relaxed text-lg">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: primary }}>Royal Service</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-6">
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="font-semibold text-lg">{e.role}{e.company && <span className="font-normal text-slate-500"> — {e.company}</span>}</h3>
                <span className="text-sm text-slate-400">{e.start} – {e.end}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.education.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: primary }}>Education</h2>
          {data.education.map((ed) => (
            <div key={ed.id} className="flex justify-between text-sm mb-2">
              <span>{ed.school}{ed.degree && ` — ${ed.degree}`}</span>
              <span className="text-slate-400">{ed.start} – {ed.end}</span>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: primary }}>Noble Expertise</h2>
          <p className="text-sm text-slate-600">{data.skills.map((s) => s.name).join(" · ")}</p>
        </div>
      )}
      <div className="mt-12 flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 24. Magnate */
function TplMagnate({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 56 * sp }} className="bg-slate-50 text-slate-800 max-w-5xl mx-auto">
      <div className="flex items-center gap-8 mb-12">
        <Avatar initials={p.initials} primary={primary} size={100} />
        <div>
          <h1 className="text-4xl font-semibold mb-3" style={{ color: primary }}>{p.name || "Your Name"}</h1>
          <p className="text-xl text-slate-500">{p.title}</p>
          <p className="text-sm text-slate-400 mt-3">{[p.email, p.phone, p.location].filter(Boolean).join(" · ")}</p>
        </div>
      </div>
      <div className="w-full h-px bg-slate-200 mb-12" />
      {p.bio && <p className="text-slate-600 mb-12 leading-relaxed text-lg">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: primary }}>Business Empire</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-6">
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="font-semibold text-lg">{e.role}{e.company && <span className="font-normal text-slate-500"> — {e.company}</span>}</h3>
                <span className="text-sm text-slate-400">{e.start} – {e.end}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.projects.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: primary }}>Major Undertakings</h2>
          <div className="grid grid-cols-2 gap-4">
            {data.projects.map((pr) => (
              <div key={pr.id} className="p-4 rounded-lg bg-white shadow-sm">
                <h3 className="font-semibold text-sm mb-1">{pr.name}</h3>
                <p className="text-xs text-slate-500">{pr.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: primary }}>Business Acumen</h2>
          <div className="flex flex-wrap gap-3">
            {data.skills.map((s) => (
              <span key={s.id} className="text-sm px-4 py-2 rounded-full bg-white shadow-sm">{s.name}</span>
            ))}
          </div>
        </div>
      )}
      <div className="flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 25. Sovereign */
function TplSovereign({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 60 * sp }} className="bg-white text-slate-800 max-w-4xl mx-auto">
      <div className="mb-12">
        <h1 className="text-5xl font-semibold mb-4" style={{ color: primary }}>{p.name || "Your Name"}</h1>
        <p className="text-xl text-slate-500">{p.title}</p>
        <div className="w-24 h-px mt-6" style={{ background: primary, opacity: 0.4 }} />
      </div>
      {p.bio && <p className="text-slate-600 mb-12 leading-relaxed text-lg">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: primary }}>Sovereign Leadership</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-6">
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="font-semibold text-lg">{e.role}{e.company && <span className="font-normal text-slate-500"> — {e.company}</span>}</h3>
                <span className="text-sm text-slate-400">{e.start} – {e.end}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.education.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: primary }}>Education</h2>
          {data.education.map((ed) => (
            <div key={ed.id} className="flex justify-between text-sm mb-2">
              <span>{ed.school}{ed.degree && ` — ${ed.degree}`}</span>
              <span className="text-slate-400">{ed.start} – {ed.end}</span>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: primary }}>Supreme Expertise</h2>
          <p className="text-sm text-slate-600">{data.skills.map((s) => s.name).join(" · ")}</p>
        </div>
      )}
      <div className="mt-12 flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 26. Summit */
function TplSummit({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 64 * sp, background: "#fafafa" }} className="text-slate-800 max-w-5xl mx-auto">
      <div className="text-center mb-14">
        <h1 className="text-6xl font-light mb-5" style={{ color: primary, letterSpacing: "0.02em" }}>{p.name || "Your Name"}</h1>
        <p className="text-xl text-slate-500 tracking-wide">{p.title}</p>
        <div className="w-32 h-px mx-auto mt-8" style={{ background: primary, opacity: 0.5 }} />
        <p className="text-sm text-slate-400 mt-6 tracking-wide">{[p.email, p.phone, p.location].filter(Boolean).join(" · ")}</p>
      </div>
      {p.bio && <p className="text-center text-slate-600 mb-14 leading-relaxed text-lg max-w-2xl mx-auto">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-14">
          <h2 className="text-xs font-semibold tracking-[0.2em] uppercase mb-10 text-center" style={{ color: primary }}>Peak Achievement</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-10 text-center">
              <h3 className="text-2xl font-medium mb-3">{e.role}{e.company && <span className="text-slate-400 font-normal"> — {e.company}</span>}</h3>
              <p className="text-sm text-slate-400 mb-5 tracking-wide">{e.start} – {e.end}</p>
              <p className="text-slate-600 leading-relaxed max-w-2xl mx-auto">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.education.length > 0 && (
        <div className="mb-14">
          <h2 className="text-xs font-semibold tracking-[0.2em] uppercase mb-8 text-center" style={{ color: primary }}>Education</h2>
          {data.education.map((ed) => (
            <div key={ed.id} className="text-center text-sm mb-3">
              <span className="font-medium">{ed.school}</span>
              {ed.degree && <span className="text-slate-400"> — {ed.degree}</span>}
              <span className="text-slate-400 ml-2">{ed.start} – {ed.end}</span>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-14">
          <h2 className="text-xs font-semibold tracking-[0.2em] uppercase mb-8 text-center" style={{ color: primary }}>Summit Expertise</h2>
          <p className="text-center text-slate-600 tracking-wide">{data.skills.map((s) => s.name).join(" · ")}</p>
        </div>
      )}
      <div className="mt-14 flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 27. Apex */
function TplApex({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 60 * sp }} className="bg-white text-slate-800 max-w-4xl mx-auto">
      <div className="mb-12">
        <h1 className="text-5xl font-semibold mb-4" style={{ color: primary }}>{p.name || "Your Name"}</h1>
        <p className="text-xl text-slate-500">{p.title}</p>
        <div className="w-24 h-px mt-6" style={{ background: primary, opacity: 0.4 }} />
      </div>
      {p.bio && <p className="text-slate-600 mb-12 leading-relaxed text-lg">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: primary }}>Apex Performance</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-6">
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="font-semibold text-lg">{e.role}{e.company && <span className="font-normal text-slate-500"> — {e.company}</span>}</h3>
                <span className="text-sm text-slate-400">{e.start} – {e.end}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.education.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: primary }}>Education</h2>
          {data.education.map((ed) => (
            <div key={ed.id} className="flex justify-between text-sm mb-2">
              <span>{ed.school}{ed.degree && ` — ${ed.degree}`}</span>
              <span className="text-slate-400">{ed.start} – {ed.end}</span>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: primary }}>Apex Capabilities</h2>
          <p className="text-sm text-slate-600">{data.skills.map((s) => s.name).join(" · ")}</p>
        </div>
      )}
      <div className="mt-12 flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

/* 28. Zenith */
function TplZenith({ data, primary, font, radius, sp }) {
  const p = data.profile;
  return (
    <div style={{ fontFamily: font, padding: 68 * sp, background: "#faf9f7" }} className="text-slate-800 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-6xl font-light mb-6" style={{ color: primary, letterSpacing: "0.04em" }}>{p.name || "Your Name"}</h1>
        <p className="text-2xl text-slate-500 tracking-wide">{p.title}</p>
        <div className="w-40 h-px mx-auto mt-10" style={{ background: primary, opacity: 0.6 }} />
        <p className="text-sm text-slate-400 mt-8 tracking-wide">{[p.email, p.phone, p.location].filter(Boolean).join(" · ")}</p>
      </div>
      {p.bio && <p className="text-center text-slate-600 mb-16 leading-relaxed text-xl max-w-2xl mx-auto">{p.bio}</p>}
      {data.experience.length > 0 && (
        <div className="mb-16">
          <h2 className="text-xs font-semibold tracking-[0.3em] uppercase mb-12 text-center" style={{ color: primary }}>Ultimate Excellence</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="mb-12 text-center">
              <h3 className="text-2xl font-medium mb-4">{e.role}{e.company && <span className="text-slate-400 font-normal"> — {e.company}</span>}</h3>
              <p className="text-sm text-slate-400 mb-6 tracking-wide">{e.start} – {e.end}</p>
              <p className="text-slate-600 leading-relaxed max-w-2xl mx-auto">{e.description}</p>
            </div>
          ))}
        </div>
      )}
      {data.education.length > 0 && (
        <div className="mb-16">
          <h2 className="text-xs font-semibold tracking-[0.3em] uppercase mb-10 text-center" style={{ color: primary }}>Education</h2>
          {data.education.map((ed) => (
            <div key={ed.id} className="text-center text-sm mb-4">
              <span className="font-medium">{ed.school}</span>
              {ed.degree && <span className="text-slate-400"> — {ed.degree}</span>}
              <span className="text-slate-400 ml-2">{ed.start} – {ed.end}</span>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div className="mb-16">
          <h2 className="text-xs font-semibold tracking-[0.3em] uppercase mb-10 text-center" style={{ color: primary }}>Zenith Mastery</h2>
          <p className="text-center text-slate-600 tracking-wide">{data.skills.map((s) => s.name).join(" · ")}</p>
        </div>
      )}
      <div className="mt-16 flex justify-center"><SocialRow social={data.social} primary={primary} /></div>
    </div>
  );
}

const TEMPLATE_COMPONENTS = {
  "clean-slate": TplCleanSlate,
  "pure-focus": TplPureFocus,
  "essential": TplEssential,
  "zen-garden": TplZenGarden,
  "blank-canvas": TplBlankCanvas,
  "simple-elegant": TplSimpleElegant,
  "minimal-modern": TplMinimalModern,
  "clarity": TplClarity,
  "professional-classic": TplProfessionalClassic,
  "corporate-clean": TplCorporateClean,
  "executive-suite": TplExecutiveSuite,
  "business-pro": TplBusinessPro,
  "career-builder": TplCareerBuilder,
  "consultant": TplConsultant,
  "freelancer-pro": TplFreelancerPro,
  "startup-founder": TplStartupFounder,
  "luxury-executive": TplLuxuryExecutive,
  "prestige": TplPrestige,
  "elite": TplElite,
  "visionary": TplVisionary,
  "distinguished": TplDistinguished,
  "imperial": TplImperial,
  "royal": TplRoyal,
  "magnate": TplMagnate,
  "sovereign": TplSovereign,
  "summit": TplSummit,
  "apex": TplApex,
  "zenith": TplZenith,
};

/* -------------------------------------------------------------------- */
/*  Live preview wrapper                                                 */
/* -------------------------------------------------------------------- */

const LivePreview = React.forwardRef(function LivePreview({ data, design, templateId }, ref) {
  const primary = design.customColor || PALETTES[design.paletteKey];
  const font = FONTS[design.font];
  const radius = RADII[design.radiusKey];
  const sp = SPACING[design.spacingKey];
  const Tpl = TEMPLATE_COMPONENTS[templateId] || TplCleanSlate;

  return (
    <div
      className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden bg-white"
      style={{ "--resume-primary": primary }}
    >
      <div className="flex items-center gap-1.5 px-4 py-2.5 bg-slate-100 border-b border-slate-200">
        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <span className="ml-2 text-[11px] text-slate-400">live-preview.resume</span>
      </div>
      <div id="resume-export-root" ref={ref} className="export-root overflow-y-auto" style={{ maxHeight: "70vh" }}>
        <Tpl data={data} primary={primary} font={font} radius={radius} sp={sp} />
      </div>
    </div>
  );
});

/* -------------------------------------------------------------------- */
/*  Top-level steps / action bar                                         */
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

export default function ResumeBuilder() {
  const [step, setStep] = useState("templates");
  const [templateId, setTemplateId] = useState("clean-slate");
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
    fireToast("Resume data cleared");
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
<title>${data.profile.name ? data.profile.name + " — Resume" : "Resume"}</title>
<script src="https://cdn.tailwindcss.com"><\/script>
<style>
  :root { --resume-primary: ${primary}; }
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
    a.download = `${(data.profile.name || "resume").toLowerCase().replace(/\s+/g, "-")}.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    fireToast("HTML package downloaded");
  };

  const currentIndex = STEPS.findIndex((s) => s.id === step);

  return (
    <div className="min-h-screen bg-slate-50" style={{ "--resume-primary": primary }}>
      {/* Top bar */}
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
            Resume<span style={{ color: primary }}>Builder</span>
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
                      layoutId="resume-step-pill"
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
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 text-xs font-semibold text-white px-3.5 py-2 rounded-lg transition-all hover:shadow-glow-lg hover:-translate-y-0.5"
              style={{ background: primary }}
            >
              <Download size={13} /> Download HTML
            </button>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-[1400px] mx-auto px-5 py-6">
        {step === "templates" && (
          <div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5"
            >
              <h1 className="text-xl font-bold text-slate-800">Choose a layout</h1>
              <p className="text-sm text-slate-500 mt-1">Pick a structural starting point — you can fine-tune colors, fonts and spacing in the Design step.</p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {TEMPLATES.map((t, idx) => {
                const active = templateId === t.id;
                return (
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, y: 14, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.4), ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -5 }}
                    className={`group relative rounded-xl overflow-hidden border-2 bg-white transition-shadow duration-300 ${active ? "shadow-glow" : "border-slate-200 hover:shadow-soft-lg"}`}
                    style={active ? { borderColor: primary } : {}}
                  >
                    <div className="h-32 bg-slate-100 flex items-center justify-center overflow-hidden transition-transform duration-500 group-hover:scale-[1.03]">
                      <MiniMock variant={t.mock} color={primary} />
                    </div>
                    <div className="p-3">
                      <h3 className="text-sm font-semibold text-slate-800">{t.name}</h3>
                      <p className="text-xs text-slate-500 mt-0.5 leading-snug">{t.desc}</p>
                    </div>
                    <button
                      onClick={() => { setTemplateId(t.id); fireToast(`${t.name} selected`); setStep("content"); }}
                      className={`absolute inset-0 flex items-center justify-center bg-slate-900/0 group-hover:bg-slate-900/40 transition-all ${active ? "opacity-100 bg-slate-900/30" : "opacity-0 group-hover:opacity-100"}`}
                    >
                      <span
                        className="text-white text-xs font-semibold px-4 py-2 rounded-full flex items-center gap-1.5 translate-y-2 scale-95 group-hover:translate-y-0 group-hover:scale-100 transition-all shadow-soft-lg"
                        style={{ background: primary }}
                      >
                        {active ? <><Check size={13} /> Selected</> : <>Choose layout <ChevronRight size={13} /></>}
                      </span>
                    </button>
                    {active && (
                      <motion.div
                        layoutId="resume-template-active-badge"
                        className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full text-white shadow-soft"
                        style={{ background: primary }}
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
