export interface Skill {
  name: string;
  category: "core" | "technical" | "analytics";
  percentage: number;
  icon: string;
  description: string;
  tags: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  icon: string;
  techStack: string[];
  specs: {
    problem: string;
    action: string;
    impact: string;
  };
  duration: string;
}

export const PROFILE_INFO = {
  fullName: "Muhammad Saad Ahmed",
  headline: "Data Analyst & AI Systems Developer",
  tagline: "Bridging the gap between raw financial intelligence and cognitive software orchestration",
  aboutMe: {
    short: "A friendly and team-oriented professional passionate about data integrity, automated process layouts, and systems design.",
    graduation: "University of Karachi (Graduated)",
    currentRole: "Data Analyst at FC Enterprises",
    studyCourse: "Panaversity PO-101 Student",
    philosophy: "I design data structures that speak clearly, and construct cognitive automation workflows that run reliably. My goal is to build software with a direct, positive business footprint."
  },
  contact: {
    email: "msaad.tcs@gmail.com",
    phone: "+92 331 2678700",
    location: "Karachi, Pakistan",
    githubSim: "https://github.com/msaad-ahmed",
    linkedinSim: "https://linkedin.com/in/muhammad-saad-ahmed"
  }
};

export const SKILLS_LIST: Skill[] = [
  {
    name: "Microsoft Office Expert",
    category: "analytics",
    percentage: 95,
    icon: "📊",
    description: "Expert level financial modeling, advanced VLOOKUP/XLOOKUP/Index-Match formulas, automated pivot reporting, and visual dashboards.",
    tags: ["Excel Advanced", "Power Query", "Pivot Analytics", "VBA Macros", "Financial Reports"]
  },
  {
    name: "AI App Developer",
    category: "technical",
    percentage: 90,
    icon: "🤖",
    description: "Engineering robust LLM orchestration states, precise multi-shot prompt layouts, functional API proxies, and agentic workflows.",
    tags: ["Gemini SDK", "Prompt Engineering", "TypeScript / React", "Node.js", "AI Agent Workflows"]
  },
  {
    name: "Sales Operations Designer",
    category: "core",
    percentage: 88,
    icon: "⚙️",
    description: "Structuring lead distribution pipelines, daily transactional audits, secure banking reconciliation tools, and optimizing workflows.",
    tags: ["CRM Integration", "Lead Pipelines", "Process Automation", "KPI Tracking", "Audit Workflows"]
  }
];

export const PROJECTS_LIST: Project[] = [
  {
    id: "snake",
    title: "Snake Game",
    category: "Game Design & Physics",
    shortDesc: "A sleek, retro-modern arcade simulator designed with canvas physics, smooth tracking loops, stateful scoreboards, and instant restarts.",
    icon: "🎮",
    techStack: ["React 19", "HTML5 Canvas", "Tailwind CSS", "Local Storage", "Key Listeners"],
    specs: {
      problem: "Retro games often lack polished screen layouts, fine collision accuracy, and modern visual themes.",
      action: "Constructed an immersive terminal-themed canvas grid with localized high-score cache matrices and fluid key polling.",
      impact: "Creates a memorable recruiter visual hook, keeping users structurally engaged on the page for longer periods while testing gameplay."
    },
    duration: "1 week"
  },
  {
    id: "bank-recon",
    title: "Bank Reconciliation App",
    category: "Financial Technology",
    shortDesc: "An interactive transactional verification suite designed to ingestion-audit multiple CSV matrices with instantaneous matching logs.",
    icon: "🏦",
    techStack: ["Tailwind v4", "CSV Parser Module", "Data Index Matrix", "Report Builder"],
    specs: {
      problem: "FC Enterprises needed to clear hours of redundant bank record discrepancy tracing daily.",
      action: "Built an advanced auto-matching hashing algorithm that maps internal system records against actual ledger logs by transaction date and currency.",
      impact: "Reduces audit time from 4+ hours down to 18 seconds, identifying ledger discrepancies with absolute pinpoint accuracy."
    },
    duration: "2 weeks"
  },
  {
    id: "prompt-pilot",
    title: "PromptPilot",
    category: "Cognitive AI Orchestration",
    shortDesc: "An advanced system instruction forge that converts loose user specifications into professional-grade custom templates.",
    icon: "✈️",
    techStack: ["TypeScript", "Structured XML Wrappers", "Gemini Core Instructions", "Clipboard SDK"],
    specs: {
      problem: "Recruiters and managers face 'blank canvas syndrome' when interacting with AI systems, yielding inconsistent outputs.",
      action: "Created a structured pipeline mapping user inputs into multi-shot XML blocks containing clear rules, bounds, and output formats.",
      impact: "Elevated output compliance by 85%, ensuring AI applications adhere strictly to strict runtime system instructions."
    },
    duration: "2 weeks"
  },
  {
    id: "ai-tutor",
    title: "AI Tutor App",
    category: "Educational Sandboxes",
    shortDesc: "A customized educational prompt engine that simulates personalized cognitive tutoring across various technical vectors.",
    icon: "🎓",
    techStack: ["React Context Hooks", "Prompt Engineering", "Adaptive Speech Loops", "Stateful Chats"],
    specs: {
      problem: "Self-leaning students get overwhelmed with complex jargon when exploring dense technical courses like PO-101.",
      action: "Programmed an interactive conversational layout enforcing progressive disclosure—explaining complex terms using real-world analogies first.",
      impact: "Aids comprehension by breaking down analytical methodologies, helping students master core curriculum modules securely."
    },
    duration: "1 week"
  },
  {
    id: "tip-calc",
    title: "Tip Calculator App",
    category: "Micro-Utilities",
    shortDesc: "A user-focused billing distributor featuring high-precision decimal calculations, split divisions, and custom percentage adjustments.",
    icon: "🧮",
    techStack: ["React State Hooks", "Floating Point Normalizers", "Responsive Input Guards"],
    specs: {
      problem: "Standard calculators are slow for quick, split-second restaurant receipt calculations with arbitrary splits.",
      action: "Compiled an optimized micro-utility that computes absolute custom division proportions, ensuring tip percentages apply cleanly.",
      impact: "Provides immediate math evaluation, demonstrating fluid state synchronization and elegant layout feedback."
    },
    duration: "3 days"
  }
];

export const PORTFOLIO_TEXT_RAW = `==================================================
PORTFOLIO: MUHAMMAD SAAD AHMED
==================================================
Current Status: Data Analyst at FC Enterprises
Education: University of Karachi / Panaversity PO-101

EXPERTISE:
- Microsoft Office Expert
- AI App Developer
- Sales Operations System Designer

PROJECTS COMPLETED:
- Snake Game
- Bank Reconciliation App
- PromptPilot
- AI Tutor App
- Tip Calculator App

CONTACT CHANNELS:
- Email: msaad.tcs@gmail.com
- Contact: +923312678700
- City: Karachi, Pakistan
==================================================`;
