import React, { useState, useEffect } from "react";
import { 
  User, 
  Cpu, 
  FileText, 
  Terminal, 
  ExternalLink, 
  Briefcase, 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Copy, 
  Check, 
  CheckCircle, 
  Calendar, 
  BadgeCheck, 
  Award, 
  Sparkles, 
  Layers, 
  Clock, 
  Code2, 
  Laptop,
  Database,
  CheckCircle2,
  Bookmark
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import { PROFILE_INFO, SKILLS_LIST, PROJECTS_LIST, PORTFOLIO_TEXT_RAW, Project } from "./data";
import SnakeSimulator from "./components/SnakeSimulator";
import BankReconSimulator from "./components/BankReconSimulator";
import PromptPilotSimulator from "./components/PromptPilotSimulator";
import AITutorSimulator from "./components/AITutorSimulator";
import TipCalcSimulator from "./components/TipCalcSimulator";

export default function App() {
  const [activeProjectId, setActiveProjectId] = useState<string>("snake");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [cacheStatus, setCacheStatus] = useState<"not_stored" | "storing" | "saved">(() => {
    try {
      return localStorage.getItem("saad_portfolio_snapshot") ? "saved" : "not_stored";
    } catch {
      return "not_stored";
    }
  });
  const [cacheLogs, setCacheLogs] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<"about" | "skills" | "projects">("projects");

  const activeProject = PROJECTS_LIST.find((p) => p.id === activeProjectId) || PROJECTS_LIST[0];

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  const copyFullTextResume = () => {
    navigator.clipboard.writeText(PORTFOLIO_TEXT_RAW).then(() => {
      setIsCopied(true);
      triggerToast("Clipboard Synced: Professional text resume copied successfully.");
      setTimeout(() => setIsCopied(false), 2000);
    }).catch(() => {
      triggerToast("Clipboard Error: Please allow browser permissions.");
    });
  };

  const copyJSONResume = () => {
    const jsonResume = JSON.stringify({
      candidate: PROFILE_INFO.fullName,
      specialization: PROFILE_INFO.headline,
      attributes: PROFILE_INFO.aboutMe,
      expertise: SKILLS_LIST.map(s => ({ skill: s.name, depth: s.percentage, tags: s.tags })),
      projects: PROJECTS_LIST.map(p => ({ title: p.title, spec: p.specs })),
      contacts: PROFILE_INFO.contact
    }, null, 2);

    navigator.clipboard.writeText(jsonResume).then(() => {
      triggerToast("JSON Parsed: Structured recruiter payload copied.");
    });
  };

  const enablePersistentCacheMock = async () => {
    if (cacheStatus === "storing") return;
    setCacheStatus("storing");
    setCacheLogs([]);

    const logStatements = [
      "⚡ Establishing sandbox handshake with physical browser state...",
      "📦 Bundling PROFILE_INFO & SKILLS_MATRICES metadata objects...",
      "📦 Compression mapping active for Project Demos...",
      "💾 Executing LocalStorage.setItem('saad_portfolio_snapshot', RAW_SEEDS)...",
      "🔄 Synced static representations to offline memory blocks...",
      "🏁 Cache fully active: Applet state is now optimized for standalone execution!"
    ];

    for (let i = 0; i < logStatements.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 250));
      setCacheLogs((prev) => [...prev, logStatements[i]]);
    }

    try {
      localStorage.setItem("saad_portfolio_snapshot", PORTFOLIO_TEXT_RAW);
      setCacheStatus("saved");
      triggerToast("Snapshot Saved: Offline cache storage complete!");
    } catch {
      setCacheStatus("not_stored");
      triggerToast("Cache Error: Blocked by active browser sandboxing rules.");
    }
  };

  const clearPersistentCache = () => {
    try {
      localStorage.removeItem("saad_portfolio_snapshot");
      setCacheStatus("not_stored");
      setCacheLogs([]);
      triggerToast("Local Cache wiped out successfully.");
    } catch {
      triggerToast("Error wiping browser storage.");
    }
  };

  return (
    <div className="min-height-screen p-4 sm:p-6 md:p-8 flex items-center justify-center relative overflow-hidden" id="root-container">
      {/* Absolute ambient lights behind cards */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-cyan-500/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-500/10 blur-[150px] pointer-events-none" />

      {/* Main Container Card to match Elegant Dark layout */}
      <div className="w-full max-w-7xl bg-[#05060a] border-8 border-[#1e293b] rounded-[32px] overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 min-h-[820px] relative z-10" id="main-portfolio-card">
        
        {/* Left Column Section: Identity & Recruiter Command Center */}
        <div className="lg:col-span-4 bg-[#0a0f1d] border-b lg:border-b-0 lg:border-r border-slate-800 p-6 md:p-8 flex flex-col justify-between gap-6">
          
          {/* Identity Header */}
          <div className="space-y-6">
            <div>
              {/* Profile Monogram - Large stylized MS icon */}
              <div 
                className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-indigo-600 rounded-2xl flex items-center justify-center font-sans font-black text-white text-3xl shadow-lg shadow-cyan-500/20 mb-6 select-none"
                id="profile-monogram"
              >
                MS
              </div>
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="text-[10px] tracking-[0.25em] font-mono text-cyan-400 font-bold uppercase">AVAILABLE AT PO-101</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <h1 className="text-2xl font-display font-bold text-white tracking-tight leading-tight" id="profile-name">
                  {PROFILE_INFO.fullName}
                </h1>
                <p className="text-xs text-slate-400 font-medium italic mt-1">"{PROFILE_INFO.tagline}"</p>
              </div>
            </div>

            {/* Micro descriptor summary */}
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Strategic analyst specializing in AI-driven process optimization, real-time banking operations, and analytical data templates.
            </p>

            {/* Quick Badges list */}
            <div className="flex flex-wrap gap-1.5 pt-2">
              <span className="px-2.5 py-1 bg-slate-900 border border-slate-800 text-[9px] font-mono text-cyan-300 rounded-md font-semibold">
                📊 Data Analyst
              </span>
              <span className="px-2.5 py-1 bg-slate-900 border border-slate-800 text-[9px] font-mono text-indigo-300 rounded-md font-semibold">
                🤖 AI Architect
              </span>
              <span className="px-2.5 py-1 bg-slate-900 border border-slate-800 text-[9px] font-mono text-slate-300 rounded-md font-semibold">
                ⚙️ Operations Expert
              </span>
            </div>
          </div>

          {/* Quick Contact rows details */}
          <div className="space-y-2 border-t border-b border-white/5 py-4 my-2">
            <div className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500">
              Identity Matrix Paths
            </div>
            
            {/* Email contact */}
            <div 
              onClick={() => {
                navigator.clipboard.writeText(PROFILE_INFO.contact.email);
                triggerToast("Email copied to clipboard!");
              }}
              className="flex items-center justify-between p-2 rounded-lg bg-slate-900/30 hover:bg-slate-900/60 border border-white/5 transition cursor-pointer"
              id="contact-row-email"
              title="Copy Email"
            >
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-xs font-mono text-slate-300">{PROFILE_INFO.contact.email}</span>
              </div>
              <span className="text-[9px] uppercase font-mono text-slate-500 group-hover:text-cyan-400">COPY</span>
            </div>

            {/* Phone contact */}
            <div 
              onClick={() => {
                navigator.clipboard.writeText(PROFILE_INFO.contact.phone);
                triggerToast("Phone number copied to clipboard!");
              }}
              className="flex items-center justify-between p-2 rounded-lg bg-slate-900/30 hover:bg-slate-900/60 border border-white/5 transition cursor-pointer"
              id="contact-row-phone"
              title="Copy Phone"
            >
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-indigo-400" />
                <span className="text-xs font-mono text-slate-300">{PROFILE_INFO.contact.phone}</span>
              </div>
              <span className="text-[9px] uppercase font-mono text-slate-500">COPY</span>
            </div>

            {/* Location row */}
            <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/20 border border-transparent text-slate-400 text-xs font-mono">
              <MapPin className="w-3.5 h-3.5 text-sky-400" />
              <span>{PROFILE_INFO.contact.location}</span>
            </div>
          </div>

        </div>

        {/* Right Column Section: Content Panel & Sandbox */}
        <div className="lg:col-span-8 p-6 md:p-8 lg:p-10 flex flex-col justify-between gap-6 overflow-hidden">
          
          {/* Stunning Big-Tech High Contrast Header */}
          <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 border-b border-slate-800 pb-8">
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-white leading-none">
                MUHAMMAD<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600">
                  SAAD AHMED
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-400 font-light tracking-wide font-sans">
                {PROFILE_INFO.headline}
              </p>
            </div>
            <div className="text-left sm:text-right">
              <div className="text-3xl sm:text-[40px] font-mono font-bold text-slate-800 leading-none">2026</div>
              <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Portfolio Index</div>
            </div>
          </header>

          <div className="space-y-6">
            {/* Horizontal visual tab headers to balance negative space and structure */}
            <div className="flex justify-between items-center gap-4 border-b border-white/5 pb-2">
              <div className="flex gap-1">
                {(["projects", "skills", "about"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    id={`main-nav-tab-${tab}`}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer tracking-wider transition-all uppercase ${
                      activeTab === tab
                        ? "bg-slate-900 border border-white/10 text-cyan-400"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="text-xs text-slate-500 font-mono hidden sm:flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-cyan-400/80" /> GMT VERSIONED: JUN 2026
              </div>
            </div>

            {/* TAB CONTENT: About Me */}
            {activeTab === "about" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-4 h-[1px] bg-cyan-500"></span>
                  <h2 className="text-xs uppercase tracking-[0.2em] text-[#94a3b8] font-bold">Executive Profile</h2>
                </div>

                <div className="p-5 rounded-2xl bg-slate-900/20 border border-white/5 space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  <p>
                    I am an approachable, adaptive, and team-oriented professional who excels in cooperative, high-performance environments. I graduated from the <strong className="text-white font-semibold">University of Karachi</strong>, where I developed analytical stamina and statistical modeling patterns.
                  </p>
                  <p>
                    Presently, I am executing critical financial analysis and ledgers audits as a <strong className="text-white font-semibold">Data Analyst at FC Enterprises</strong>. Parallel to my professional duties, I continue reinforcing my architectural understanding as a student at <strong className="text-cyan-400 font-semibold font-mono">Panaversity (Course: PO-101)</strong>, deep-learning generative workflows and machine operations.
                  </p>
                  <div className="border-t border-white/5 pt-4 flex gap-4 text-xs font-mono">
                    <div>
                      <span className="block text-slate-500 text-[10px] uppercase font-bold">AFFILIATED</span>
                      <span className="text-slate-200">University of Karachi</span>
                    </div>
                    <div>
                      <span className="block text-slate-500 text-[10px] uppercase font-bold">STUDYING DIRECTIVE</span>
                      <span className="text-cyan-400 font-bold">Panaversity PO-101</span>
                    </div>
                    <div>
                      <span className="block text-slate-500 text-[10px] uppercase font-bold">TENURE WORKSPACE</span>
                      <span className="text-slate-200">FC Enterprises Ltd.</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                  <div className="p-4 bg-slate-900/10 border border-white/5 rounded-xl flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 flex-shrink-0 mt-0.5">
                      🤝
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-white">High Trust Collaboration</h4>
                      <p className="text-[11px] text-slate-400 mt-1">Direct team workflows, structured KPI synchronization, and clear procedural layouts.</p>
                    </div>
                  </div>
                  <div className="p-4 bg-slate-900/10 border border-white/5 rounded-xl flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 flex-shrink-0 mt-0.5">
                      🎯
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-white">Integrity Matrix Focus</h4>
                      <p className="text-[11px] text-slate-400 mt-1">Pragmatic, logical, and secure process layouts designed with a visible footprint.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB CONTENT: Skills Hub */}
            {activeTab === "skills" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-4 h-[1px] bg-cyan-500"></span>
                  <h2 className="text-xs uppercase tracking-[0.2em] text-[#94a3b8] font-bold">Core Stack & Competency Matrix</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {SKILLS_LIST.map((skill, index) => (
                    <div 
                      key={index} 
                      className="p-5 rounded-2xl bg-slate-900/30 border border-white/5 flex flex-col justify-between gap-3 hover:border-cyan-500/10 transition-all group"
                      id={`skill-card-${index}`}
                    >
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-xl">{skill.icon}</span>
                          <span className="text-xs font-mono font-bold text-cyan-400">{skill.percentage}%</span>
                        </div>
                        <h3 className="text-xs font-semibold text-white tracking-wide uppercase">{skill.name}</h3>
                        <p className="text-[11px] text-slate-400 leading-relaxed font-mono">{skill.description}</p>
                      </div>

                      {/* Bar Gauge Progress bar */}
                      <div className="space-y-2">
                        <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-white/5">
                          <div 
                            className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-full rounded-full transition-all duration-1000"
                            style={{ width: `${skill.percentage}%` }}
                          />
                        </div>
                        {/* Tags */}
                        <div className="flex flex-wrap gap-1 mt-1">
                          {skill.tags.map((tag, tIdx) => (
                            <span 
                              key={tIdx} 
                              className="text-[9px] font-mono bg-slate-900/60 text-slate-400 group-hover:text-cyan-300 group-hover:bg-cyan-500/5 px-2 py-0.5 rounded transition"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* TAB CONTENT: Projects (Main Focused Feature) */}
            {activeTab === "projects" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-5"
              >
                
                {/* Horizontal / Grid selector on the left (col-span-4) */}
                <div className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-2 pb-2 lg:pb-0 scrollbar-none">
                  {PROJECTS_LIST.map((proj) => (
                    <button
                      key={proj.id}
                      onClick={() => setActiveProjectId(proj.id)}
                      id={`project-selector-btn-${proj.id}`}
                      className={`flex items-center gap-3 p-3 rounded-xl lg:w-full border text-left cursor-pointer transition-all flex-shrink-0 ${
                        activeProjectId === proj.id
                          ? "bg-gradient-to-r from-slate-900 to-slate-950 border-cyan-400/30 shadow-md shadow-cyan-400/5"
                          : "bg-slate-950/20 border-white/5 opacity-70 hover:opacity-100 hover:border-white/10"
                      }`}
                    >
                      <span className="text-lg w-8 h-8 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center">
                        {proj.icon}
                      </span>
                      <div className="min-w-[124px]">
                        <h4 className="text-[11px] font-mono tracking-wide uppercase text-slate-400 font-bold leading-none">
                          {proj.title}
                        </h4>
                        <span className="text-[9px] text-slate-500 block truncate mt-1">
                          {proj.category}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Main active project sandbox (col-span-8) */}
                <div className="lg:col-span-8 space-y-4">
                  
                  {/* Project overview matrix fields */}
                  <div className="p-4 bg-slate-900/20 border border-white/5 rounded-2xl space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="w-4 h-[1px] bg-cyan-500"></span>
                          <span className="text-[9px] tracking-widest font-mono text-cyan-400 uppercase font-bold">FEATURED PROJECT SPECIFICATION</span>
                        </div>
                        <h3 className="text-[14px] font-display font-bold text-white uppercase mt-0.5">
                          {activeProject.title}
                        </h3>
                      </div>
                      <span className="text-[9px] font-mono bg-slate-900 px-2 py-0.5 rounded border border-white/10 text-slate-400">
                        ⏱️ {activeProject.duration}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed font-sans">
                      {activeProject.shortDesc}
                    </p>

                    {/* Tech stats chips */}
                    <div className="flex flex-wrap gap-1">
                      {activeProject.techStack.map((tech, idx) => (
                        <span 
                          key={idx} 
                          className="px-2 py-0.5 bg-slate-950 border border-white/5 text-[9px] font-mono text-indigo-300 rounded font-bold"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Business Value Metrics details block */}
                    <div className="border-t border-white/5 pt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="space-y-0.5">
                        <span className="text-[8px] uppercase tracking-wider font-mono text-slate-500 font-bold block">The Friction</span>
                        <span className="text-[10px] text-slate-400 block leading-tight font-sans">{activeProject.specs.problem}</span>
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[8px] uppercase tracking-wider font-mono text-cyan-400 font-bold block">The Solution</span>
                        <span className="text-[10px] text-slate-300 block leading-tight font-sans">{activeProject.specs.action}</span>
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[8px] uppercase tracking-wider font-mono text-indigo-400 font-bold block">Recruiter Value-Add</span>
                        <span className="text-[10px] text-emerald-300 block leading-tight font-sans font-medium">{activeProject.specs.impact}</span>
                      </div>
                    </div>
                  </div>

                  {/* ACTIVE LIVE DEMO SIMULATOR CONTAINER */}
                  <div className="space-y-2 border border-white/5 bg-slate-950/30 p-3 rounded-2xl relative">
                    <label className="text-[9px] font-mono text-slate-400 uppercase tracking-widest pl-1 font-bold flex items-center gap-1">
                      <Laptop className="w-3.5 h-3.5 text-cyan-400 animate-pulse" /> LIVE INTERACTIVE GRAPHIC SANDBOX
                    </label>

                    {/* Sandbox conditional logic */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeProjectId}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                      >
                        {activeProjectId === "snake" && <SnakeSimulator />}
                        {activeProjectId === "bank-recon" && <BankReconSimulator />}
                        {activeProjectId === "prompt-pilot" && <PromptPilotSimulator />}
                        {activeProjectId === "ai-tutor" && <AITutorSimulator />}
                        {activeProjectId === "tip-calc" && <TipCalcSimulator />}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                </div>

              </motion.div>
            )}

          </div>

          {/* RECRUITER FAST PASS PANEL - Repositioned to the footer of the right content column */}
          <div className="space-y-3 bg-[#0a0f1d] border border-slate-800 p-5 rounded-2xl relative mt-4">
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#94a3b8] font-bold flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" /> RECRUITER PASS-KEY MATRIX
              </span>
              <span className="text-[9px] uppercase font-mono text-slate-500">Workspace Fast-Action</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-6 space-y-1">
                <p className="text-xs text-slate-300 font-medium">Bypass ATS & Legacy Parsers</p>
                <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                  Instantly copy pre-segmented plaintext format or valid raw JSON. Or capture a synchronized offline state directly into the browser memory.
                </p>
              </div>

              <div className="md:col-span-6 flex flex-col gap-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={copyFullTextResume}
                    id="btn-copy-plain-resume"
                    className="py-2.5 px-3 bg-slate-900 hover:bg-slate-850 border border-white/10 hover:border-cyan-500/20 rounded-xl text-xs font-semibold text-slate-200 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    COPY TEXT
                  </button>

                  <button
                    onClick={copyJSONResume}
                    id="btn-copy-json"
                    className="py-2.5 px-3 bg-slate-900 hover:bg-slate-850 border border-white/10 hover:border-indigo-500/20 rounded-xl text-xs font-semibold text-slate-200 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Code2 className="w-3.5 h-3.5 text-indigo-400" />
                    COPY JSON
                  </button>
                </div>

                <div className="pt-2 border-t border-slate-850 flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono text-slate-400">Offline Snapstate:</span>
                    {cacheStatus === "saved" ? (
                      <span className="text-[9px] uppercase font-mono px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded-md border border-emerald-500/15 font-bold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" /> SYNCHRONIZED
                      </span>
                    ) : cacheStatus === "storing" ? (
                      <span className="text-[9px] uppercase font-mono text-amber-400 animate-pulse font-bold">
                        CACHING DATA...
                      </span>
                    ) : (
                      <span className="text-[9px] uppercase font-mono text-slate-500 font-bold">
                        NOT CONFIGURED
                      </span>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={enablePersistentCacheMock}
                      id="btn-enable-cache-offline"
                      className="flex-1 py-1.5 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold rounded-lg text-[10px] font-mono tracking-wider transition-all cursor-pointer text-center uppercase"
                    >
                      SAVE OFFLINE SNAPSHOT
                    </button>
                    {cacheStatus === "saved" && (
                      <button
                        onClick={clearPersistentCache}
                        id="btn-clear-cache"
                        className="px-2.5 bg-slate-900 border border-white/5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/5 rounded-lg text-xs transition cursor-pointer"
                        title="Clear Offline Cache"
                      >
                        ×
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Cache logger console simulator */}
            {cacheLogs.length > 0 && (
              <div className="bg-slate-950 border border-white/10 p-2 rounded-lg font-mono text-[9px] text-slate-300 max-h-[100px] overflow-y-auto mt-1">
                <div className="text-[8px] uppercase font-semibold text-slate-500 pb-1 border-b border-white/5 mb-1 flex justify-between">
                  <span>Cache System Sink logs</span>
                </div>
                <div className="space-y-0.5">
                  {cacheLogs.map((log, index) => (
                    <div
                      key={index}
                      className={
                        log.startsWith("✅") || log.startsWith("💾")
                          ? "text-emerald-400"
                          : log.startsWith("⚡") || log.startsWith("🏁")
                          ? "text-cyan-400"
                          : "text-slate-400"
                      }
                    >
                      {log}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer inside main card */}
          <div className="border-t border-white/5 pt-4 flex flex-wrap justify-between items-center text-[10px] font-mono text-slate-500 gap-2 mt-4">
            <div className="flex items-center gap-2">
              <BadgeCheck className="w-4 h-4 text-cyan-400" />
              <span>Verified student Panaversity PO-101 • Karachi, Pakistan</span>
            </div>
            <span>All rights reserved © 2026</span>
          </div>

        </div>

      </div>

      {/* TOAST SYSTEM */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            id="toast-alert"
            className="fixed bottom-6 left-1/2 p-3 px-6 bg-gradient-to-r from-cyan-500 to-indigo-600 rounded-2xl text-xs font-bold text-slate-950 flex items-center gap-2 shadow-xl shadow-cyan-500/20 z-50 border border-cyan-400/20"
          >
            <Sparkles className="w-4 h-4 fill-current text-slate-950 animate-pulse" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
