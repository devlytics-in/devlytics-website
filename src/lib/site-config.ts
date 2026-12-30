export const SITE_CONFIG = {
  name: "Devlytics",
  wordmarkUpper: "DEVLYTICS",
  tagline: "BUILD • ANALYZE • INNOVATE",
  slogan: "We Build. We Analyze. We Innovate.",
  heroHeadline: "Beyond Technology.",
  heroHeadlineAccent: "Building Tomorrow.",
  heroSubtitle:
    "We transform ideas into powerful software, intelligent data solutions, and next-generation digital experiences.",
  positioning: "Premium Digital Technology & Innovation Company",
  email: "devlytics.in@gmail.com",
  // Replace with your verified WhatsApp number (country code + number, digits only, e.g., "919876543210")
  whatsappNumber: "",
  whatsappPrefill:
    "Hello Devlytics! I'd like to discuss a project. Let's connect.",
  domain: "devlytics.in",
  socials: {
    linkedin: "https://www.linkedin.com/in/deepakdk1744/",
    instagram: "",
    github: "https://github.com/devlytics-in",
  },
} as const;

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortTag: string;
  description: string;
  image: string;
  capabilities: string[];
  stack: string[];
  outcome: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "web-development",
    index: "01",
    title: "Web Development",
    shortTag: "Digital experiences.",
    description:
      "High-performance web applications, marketing platforms, and SaaS portals engineered for speed, accessibility, and global scale.",
    image: "/images/service-web.webp",
    capabilities: [
      "Next.js & React Web Apps",
      "Enterprise SaaS Portals",
      "Interactive 3D & Motion UI",
      "SEO & Core Web Vitals",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    outcome: "Resilient, lightning-fast web products built to convert and scale.",
  },
  {
    id: "software-development",
    index: "02",
    title: "Software Development",
    shortTag: "Smart software solutions.",
    description:
      "Custom multi-tenant systems, internal governance platforms, APIs, and workflow engines tailored to your exact operations.",
    image: "/images/service-software.webp",
    capabilities: [
      "Multi-Tenant SaaS Architecture",
      "REST & Realtime APIs",
      "RBAC & Audit-Ready Security",
      "Workflow & Approval Engines",
    ],
    stack: ["NestJS", "TypeScript", "Prisma", "Redis", "Docker"],
    outcome: "Maintainable software engineered for security, clarity, and longevity.",
  },
  {
    id: "ai-automation",
    index: "03",
    title: "AI & Automation",
    shortTag: "Intelligent automation.",
    description:
      "Practical AI copilots, document automation, intelligent assistants, and event-driven workflows that remove repetitive manual effort.",
    image: "/images/service-ai.webp",
    capabilities: [
      "AI Assistants & Copilots",
      "Workflow & Task Automation",
      "LLM API & RAG Integration",
      "Decision Support Pipelines",
    ],
    stack: ["Python", "OpenAI / Gemini APIs", "LangChain", "BullMQ", "Webhooks"],
    outcome: "Measured productivity gains from reliable, human-centered automation.",
  },
  {
    id: "data-analytics",
    index: "04",
    title: "Data Analytics",
    shortTag: "Data-driven decisions.",
    description:
      "Executive dashboards, clean data pipelines, and predictive analysis that turn raw operational records into clear business action.",
    image: "/images/service-analytics.webp",
    capabilities: [
      "Executive BI Dashboards",
      "Data Cleaning & Pipelines",
      "Financial & Market Analytics",
      "AI-Assisted Data Exploration",
    ],
    stack: ["Python", "PostgreSQL", "Recharts", "Power BI", "Pandas"],
    outcome: "Decision-ready visibility across revenue, operations, and growth.",
  },
  {
    id: "mobile-app-development",
    index: "05",
    title: "Mobile App Development",
    shortTag: "Apps that connect.",
    description:
      "Refined cross-platform mobile apps for iOS and Android featuring responsive interfaces, offline reliability, and seamless backend sync.",
    image: "/images/service-mobile.webp",
    capabilities: [
      "iOS & Android Cross-Platform",
      "Modern Gesture-Driven UI",
      "Realtime Push Notifications",
      "API & Auth Integration",
    ],
    stack: ["React Native", "Flutter", "TypeScript", "REST APIs", "Firebase"],
    outcome: "Smooth, trustworthy mobile experiences customers keep coming back to.",
  },
  {
    id: "digital-marketing",
    index: "06",
    title: "Digital Marketing",
    shortTag: "Digital growth strategies.",
    description:
      "Data-backed digital positioning, technical SEO, conversion optimization, and campaign systems aligned directly with measurable goals.",
    image: "/images/service-marketing.webp",
    capabilities: [
      "Technical & On-Page SEO",
      "Conversion Funnel Design",
      "Content & Brand Positioning",
      "Analytics & Attribution Setup",
    ],
    stack: ["GA4", "Search Console", "Meta / Google Ads", "CRM Funnels"],
    outcome: "Sustainable visibility and higher-intent enquiries for your brand.",
  },
];

export type ProjectCategory =
  | "All"
  | "Web & SaaS"
  | "AI & Automation"
  | "Data Analytics"
  | "3D & Interactive";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  stage: string;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  stack: string[];
  accentImage: string;
  visualType: "saas" | "arch3d" | "ai-data" | "market" | "aura" | "automation";
}

// Authentic Devlytics engineering builds & internal R&D projects (no fabricated clients or fake metrics)
export const PROJECTS: ProjectItem[] = [
  {
    id: "nexusone",
    title: "NexusOne",
    subtitle: "Enterprise Operations & Project Governance Platform",
    category: "Web & SaaS",
    stage: "Engineering Build",
    summary:
      "A multi-tenant SaaS operations and governance suite architected with Row-Level Security, multi-level approval workflows, and realtime event outbox delivery.",
    problem:
      "Growing teams juggle disconnected task boards, manual approvals, and weak audit trails across departments.",
    solution:
      "Built a modular monolith combining tenant-isolated PostgreSQL RLS, short-lived JWT + rotating refresh tokens, Kanban/list task dependencies, budget guards, and immutable audit logs.",
    highlights: [
      "Multi-tenant isolation with PostgreSQL Row-Level Security",
      "Configurable multi-level approval engine with self-approval guards",
      "Transactional outbox + BullMQ / Redis + Socket.IO notifications",
      "Executive dashboards, resource capacity checks & CSV exports",
    ],
    stack: ["React", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Redis", "Socket.IO"],
    accentImage: "/images/service-software.webp",
    visualType: "saas",
  },
  {
    id: "teak-jali-3d",
    title: "Teak & Jali House 3D",
    subtitle: "Interactive Architectural Visualization Experience",
    category: "3D & Interactive",
    stage: "Interactive Showcase",
    summary:
      "A browser-based 3D architectural visualization crafted to present spatial geometry, timber textures, and jali light patterns interactively.",
    problem:
      "Static floorplans and flat elevations fail to communicate depth, sunlight flow, and material craft before construction.",
    solution:
      "Engineered a smooth, interactive web-hosted 3D scene enabling clients to inspect form, proportion, and exterior ambiance directly in the browser.",
    highlights: [
      "Zero-install browser-native interactive 3D viewing",
      "Warm architectural material & jali lattice modeling",
      "Fast static deployment ready for client walkthroughs",
    ],
    stack: ["HTML5", "Interactive 3D", "Web Visualization", "Responsive UI"],
    accentImage: "/images/service-web.webp",
    visualType: "arch3d",
  },
  {
    id: "data-analyst-ai",
    title: "Data Analyst AI",
    subtitle: "Intelligent Data Exploration & Insight Assistant",
    category: "Data Analytics",
    stage: "R&D Build",
    summary:
      "An AI-assisted analytics workspace built to transform structured business datasets into readable summaries, visual trends, and decision prompts.",
    problem:
      "Business stakeholders wait hours or days on manual spreadsheet analysis for everyday operational questions.",
    solution:
      "Paired automated data profiling with guided AI querying so teams can inspect patterns, anomalies, and summaries faster.",
    highlights: [
      "Automated dataset inspection and trend summarization",
      "Structured visual breakdown of operational KPIs",
      "Built for clarity and non-technical decision makers",
    ],
    stack: ["Python", "AI APIs", "Data Analytics", "Visualization"],
    accentImage: "/images/service-analytics.webp",
    visualType: "ai-data",
  },
  {
    id: "sharemarket-analyst",
    title: "Sharemarket Analyst",
    subtitle: "Market Research & Technical Signal Workspace",
    category: "Data Analytics",
    stage: "R&D Build",
    summary:
      "A focused analytical interface designed for exploring market datasets, comparative indicators, and structured trend views.",
    problem:
      "Raw market feeds scatter signal across noisy tables and disconnected charts.",
    solution:
      "Consolidated indicator tracking, historical comparisons, and clean visual dashboards into a single analytical flow.",
    highlights: [
      "Clean visual hierarchy for complex time-series charts",
      "Modular indicator comparison framework",
      "Designed for fast scanning and research workflows",
    ],
    stack: ["Python", "TypeScript", "Charts", "Data Pipelines"],
    accentImage: "/images/service-analytics.webp",
    visualType: "market",
  },
  {
    id: "aura",
    title: "Aura",
    subtitle: "Next-Generation Intelligent Web Experience",
    category: "Web & SaaS",
    stage: "R&D Build",
    summary:
      "An exploration in calm, responsive AI-era web interface architecture prioritizing clarity, smooth micro-interactions, and high-trust typography.",
    problem:
      "Many modern AI web products feel visually cluttered, noisy, and exhausting to navigate.",
    solution:
      "Designed a crisp dark-surface interface system with deliberate motion, clear hierarchy, and responsive layout tokens.",
    highlights: [
      "Calm, executive-grade dark & glass design tokens",
      "Smooth GPU-accelerated motion choreography",
      "Reusable component primitives for rapid scaling",
    ],
    stack: ["React", "Next.js", "Framer Motion", "Tailwind CSS"],
    accentImage: "/images/service-web.webp",
    visualType: "aura",
  },
  {
    id: "model-secretary",
    title: "Model Secretary",
    subtitle: "Executive Workflow & Task Automation Engine",
    category: "AI & Automation",
    stage: "R&D Build",
    summary:
      "An automation concept streamlining routine scheduling, message triage, structured follow-ups, and executive briefs.",
    problem:
      "Founders and managers lose focus to repetitive coordination, reminders, and fragmented notes.",
    solution:
      "Modeled an intelligent automation layer that structures incoming requests, prioritizes actions, and surfaces clear daily digests.",
    highlights: [
      "Structured request intake & prioritization workflows",
      "Automated brief generation and follow-up tracking",
      "Extensible API-first automation architecture",
    ],
    stack: ["Python", "AI Automation", "REST APIs", "Workflows"],
    accentImage: "/images/service-ai.webp",
    visualType: "automation",
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    tagline: "Understand the real business goal.",
    description:
      "We align on your vision, users, constraints, and success criteria—removing ambiguity before a single pixel or line of code is created.",
    deliverables: ["Project Brief", "Stakeholder Alignment", "Risk & Scope Notes"],
  },
  {
    step: "02",
    title: "Plan",
    tagline: "Architect for reliability and scale.",
    description:
      "We map the technical stack, system architecture, security model, data flows, and realistic milestone roadmap.",
    deliverables: ["System Architecture", "Milestone Plan", "Tech Stack Spec"],
  },
  {
    step: "03",
    title: "Design",
    tagline: "Craft calm, luxury interfaces.",
    description:
      "High-clarity wireframes evolve into cohesive design systems, responsive layouts, and restrained motion that elevate your brand.",
    deliverables: ["UI/UX Direction", "Design System", "Interactive Prototype"],
  },
  {
    step: "04",
    title: "Develop",
    tagline: "Build clean, tested production code.",
    description:
      "Iterative engineering sprints with transparent progress check-ins, type-safe APIs, performance tuning, and security best practices.",
    deliverables: ["Clean Codebase", "QA & Testing", "Staging Previews"],
  },
  {
    step: "05",
    title: "Deliver",
    tagline: "Launch smoothly and support growth.",
    description:
      "Production deployment, analytics & SEO verification, documentation handover, and ongoing technical support as your product grows.",
    deliverables: ["Live Deployment", "Handover Docs", "Post-Launch Support"],
  },
];

export const FAQ_ITEMS = [
  {
    q: "How do we start a project with Devlytics?",
    a: "Share your idea through the Smart Project Enquiry form or the AI Project Assistant on this page. We review your brief, align on scope, and reply directly via email with a proposed roadmap and next steps.",
  },
  {
    q: "Which technologies do you specialize in?",
    a: "Our core stack includes Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Node.js / NestJS, Python, PostgreSQL, Prisma, Redis, and modern AI API integrations.",
  },
  {
    q: "Do you work with international clients across time zones?",
    a: "Yes. Every workflow is built around clear async documentation, milestone staging previews, and scheduled check-in calls coordinated across IST, Gulf, European, UK, US, and APAC time zones.",
  },
  {
    q: "How is project pricing structured?",
    a: "Pricing depends on scope, integrations, and timeline. After discovery, we provide a transparent milestone-based proposal—never surprise charges or hidden add-ons.",
  },
  {
    q: "How do you protect code quality and client confidentiality?",
    a: "We follow strict least-privilege access, encrypted environment configuration, version-controlled reviews, and NDA-ready collaboration practices. Client code and data remain strictly yours.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. After deployment and handover, we offer maintenance, feature iterations, performance audits, and analytics optimization tailored to your launch roadmap.",
  },
];

export const PRINCIPLES = [
  {
    index: "01",
    title: "Authentic Engineering",
    description:
      "We showcase only real builds and verified capabilities—never inflated metrics or fabricated stories.",
  },
  {
    index: "02",
    title: "Executive Restraint",
    description:
      "Thoughtful animation, crisp hierarchy, and intentional whitespace that inspire immediate trust.",
  },
  {
    index: "03",
    title: "Security by Default",
    description:
      "From tenant isolation and auth flows to clean deployment pipelines, security shapes architecture from day one.",
  },
  {
    index: "04",
    title: "Built to Evolve",
    description:
      "Modular, type-safe foundations that your team can extend confidently without costly rewrites.",
  },
];
