// ─────────────────────────────────────────────────────────────────────────────
// Single source of truth for the portfolio pipeline.
// Both Fun and Boring modes render from this file.
// ─────────────────────────────────────────────────────────────────────────────

export type Tech = { name: string; why: string };

export type SkillGroup = { category: string; items: string[] };

export type Stage = {
  id: string;
  type: "init" | "education" | "job" | "project" | "skills" | "cleanup";
  segment: "pre" | "parallel" | "post"; // graph position
  label: string; // node title
  sublabel?: string; // role / one-line context
  stageTag: string; // pipeline verb, e.g. "deploy v1"
  years?: string; // short range shown on the node, e.g. "2018–25"
  dates?: string; // full range for the log header
  location?: string;
  status: "success" | "live" | "in-progress";
  summary: string; // concise, scannable (boring logs)
  about: string; // fuller text (kept for SEO / reference)
  tech?: Tech[]; // stack + why
  highlights?: string[]; // recruiter-scannable wins — impact first, quantified
  skillGroups?: SkillGroup[]; // only for the skills stage
  links?: { label: string; url: string }[];
  fun: {
    script: string; // playful blurb + audio script
    audioUrl: string; // /audio/xxx.mp3
    transcript: string; // == script (a11y)
  };
};

export const profile = {
  name: "Sravan Ravula",
  title: "Senior Software Engineer · Distributed Systems · Cloud · Production AI",
  location: "Fort Lauderdale, FL",
  experience: "10+ yrs",
  phone: "908-420-0323",
  email: "kumar.ravulaa@gmail.com",
  headshot: "/headshot.jpg",
  greeting:
    "Hi, I'm Sravan — a senior software engineer who ships distributed systems, cloud platforms, and production AI. 10+ years in, two live apps of my own, and a co-founder along the way.",
  links: {
    linkedin: "https://linkedin.com/in/sravanravula",
    github: "https://github.com/sravan4262",
  },
  summary:
    "Senior software engineer with 10+ years building distributed systems, cloud platforms, and production AI. Built an AI agent that triages 20K+ vulnerabilities for 10 teams, and an AI-powered vector search over 50M+ records that cut latency 98%. Owns systems end to end, from design review to production, in regulated environments (FedRAMP High, healthcare). Turns manual processes into code, cutting $84K/year in cloud spend and making policy updates 30x faster. Also ships independent AI products: Byte AI (iOS and web, 100+ daily users), Infinity Finances (FIRE planning), and TrueSpend (co-founded rewards app).",
  resumeUrl: "/resume.pdf",

  // recruiter snapshot
  openTo:
    "Senior Software Engineer roles — distributed systems, cloud platforms, and production AI — remote, or on-site in Fort Lauderdale, FL.",
  coreStack: [
    "C# / .NET",
    "Microservices",
    "AI Agents · RAG",
    "React · Next.js",
    "Azure · Kubernetes · Terraform",
    "SQL Server · PostgreSQL",
  ],
  metrics: [
    { value: "10+ yrs", label: "shipping production software" },
    { value: "20K+ vulns", label: "triaged by an AI agent I built" },
    { value: "98% faster", label: "vector search over 50M+ records" },
    { value: "$84K/yr", label: "cloud spend cut at Citrix" },
    { value: "30x faster", label: "Azure Policy updates, as code" },
    { value: "2 live apps", label: "solo-built · +1 co-founded" },
  ],
};

const fun = (s: string) => ({ script: s, transcript: s });

export const stages: Stage[] = [
  // ⓪ init
  {
    id: "init",
    type: "init",
    segment: "pre",
    label: "init",
    sublabel: "checkout & setup",
    stageTag: "checkout",
    status: "success",
    summary:
      "Senior software engineer, 10+ years in, based in Fort Lauderdale, FL. Two live apps of my own, one co-founded. Here's the whole run.",
    about:
      "Pipeline initialization — spinning up the runner and checking out the candidate before the build stages run.",
    fun: {
      ...fun(
        "Runner's up. Nine years of experience, two live apps, and the audacity to deploy on a Friday. Let's go."
      ),
      audioUrl: "/audio/init.m4a",
    },
  },

  // ① Education
  {
    id: "education",
    type: "education",
    segment: "pre",
    label: "Education",
    sublabel: "M.S. Electrical Eng · B.S. Electronics",
    stageTag: "build / compile",
    years: "2011–16",
    dates: "2011 – 2016",
    location: "UMKC · KL University",
    status: "success",
    summary:
      "Started in electrical engineering, ended up in software — the systems-and-math foundation stuck around.",
    highlights: [
      "M.S. Electrical Engineering — University of Missouri–Kansas City",
      "B.S. Electronics — KL University",
      "Hardware-to-software jump that still shapes how I debug systems",
    ],
    about:
      "Started in electrical/electronics engineering, then moved into software — a systems and math foundation that carried into cloud and backend work. M.S. EE, University of Missouri–Kansas City (2015–16); B.S. Electronics, KL University (2011–15).",
    tech: [
      { name: "EE / Electronics", why: "Systems thinking + math foundation" },
      { name: "Signals & Computation", why: "Bridge from hardware into software" },
    ],
    fun: {
      ...fun(
        "I studied in electrical engineering — until I realized you can't Ctrl-Z a soldering iron. So I switched to software."
      ),
      audioUrl: "/audio/education.m4a",
    },
  },

  // ② Accenture
  {
    id: "accenture",
    type: "job",
    segment: "pre",
    label: "Accenture",
    sublabel: "Software Engineer · gov healthcare claims",
    stageTag: "deploy v1",
    years: "2017",
    dates: "Jan 2017 – Dec 2017",
    location: "Washington, DC",
    status: "success",
    summary:
      "Cut my teeth on federal healthcare claims — distributed services, internal desktop tooling, and a database I made a lot faster.",
    highlights: [
      "Tuned SQL Server stored procedures — 75% faster",
      "Shipped distributed WCF/SOAP services for HMS medical-claims review",
      "Let analysts edit claim rules live via InRule — zero redeploys",
    ],
    about:
      "Built distributed services and internal desktop tools for government healthcare claims processing (HMS medical-claims review); optimized SQL Server stored procedures by 75%.",
    tech: [
      { name: "C# / .NET", why: "Enterprise standard" },
      { name: "WCF / SOAP", why: "Contract-based reliable service comms" },
      { name: "WPF + MVVM", why: "Clean internal desktop apps" },
      { name: "SQL Server", why: "Relational data + stored-proc tuning" },
      { name: "InRule", why: "Analysts change claim rules without redeploys" },
    ],
    fun: {
      ...fun(
        "First real job: government healthcare claims — enough XML to gift-wrap the whole planet. Made the database faster anyway."
      ),
      audioUrl: "/audio/accenture.m4a",
    },
  },

  // ③ UPMC
  {
    id: "upmc",
    type: "job",
    segment: "pre",
    label: "UPMC Health Plan",
    sublabel: "Senior Software Engineer · member platform",
    stageTag: "deploy v2",
    years: "2018–25",
    dates: "Jan 2018 – Sep 2025 · Senior SWE from Jan 2021",
    location: "Pittsburgh, PA",
    status: "success",
    summary:
      "Seven-plus years on a healthcare member platform — Software Engineer, then Senior — owning the APIs, front-ends, and the search rebuild everyone felt.",
    highlights: [
      "Migrated on-prem wildcard search to Azure AI Search with vector embeddings + Azure OpenAI NLP — 50M+ records, latency cut 98% to sub-second",
      "Owned 10 microservices, 25 worker services & 8 DBs end to end (.NET 8, RabbitMQ, SQL Server, Cosmos DB, Redis)",
      "Built distributed multi-client SaaS apps; led the Solr Cloud migrations",
      "Zero-downtime releases: blue-green deploys, feature-flagged rollouts, one-click rollback",
      "Built Angular & React front-ends; mentored engineers and set coding, code-review & CI/CD standards",
    ],
    about:
      "Seven-plus years (Software Engineer 2018–20, Senior Software Engineer 2021–25) building scalable .NET APIs and front-ends for a healthcare member platform — owning 10 microservices, 25 worker services, and 8 databases end to end. Migrated a slow on-prem wildcard search to Azure AI Search with vector embeddings and Azure OpenAI natural-language queries, moving 50M+ records with a custom tool and cutting latency 98% to sub-second. Built multi-client SaaS applications, led Solr Cloud migrations, and shipped zero-downtime blue-green releases.",
    tech: [
      { name: ".NET 8 / ASP.NET Core", why: "High-performance APIs" },
      { name: "Azure AI Search + vectors", why: "50M+ records; latency cut 98% to sub-second" },
      { name: "Solr Cloud", why: "Distributed search for SaaS clients" },
      { name: "Azure OpenAI", why: "Natural-language search queries" },
      { name: "Angular / React / Redux", why: "Rich member UIs, predictable state" },
      { name: "Redis", why: "Cache hot data" },
      { name: "NServiceBus / RabbitMQ", why: "Reliable async messaging" },
      { name: "SQL Server / Cosmos DB", why: "Relational + distributed data" },
      { name: "Azure DevOps CI/CD", why: "Blue-green, feature flags, one-click rollback" },
    ],
    fun: {
      ...fun(
        "Seven years here at UPMC. Found a search so slow it qualified as a coffee break — if you know what I mean. Rebuilt it on Azure, double the speed."
      ),
      audioUrl: "/audio/upmc.m4a",
    },
  },

  // ④ Citrix
  {
    id: "citrix",
    type: "job",
    segment: "pre",
    label: "Citrix",
    sublabel: "Senior Software Engineer · FedRAMP High",
    stageTag: "running in prod",
    years: "2025–now",
    dates: "Oct 2025 – Present",
    location: "Fort Lauderdale, FL",
    status: "live",
    summary:
      "Where I am now — FedRAMP High multi-cloud infrastructure, an AI agent that does the security busywork, and turning manual ops into code.",
    highlights: [
      "Built an Azure OpenAI agent that triages 20K+ vulnerability records across 10 teams — classifies, routes, and opens Jira tickets, with human-in-the-loop review",
      "Cut cloud spend $50K/yr moving Windows VMs → lightweight Linux Kubernetes pods",
      "Automated orphaned Azure image cleanup — image spend down 97% ($34K/yr)",
      "Azure Policy updates 60 min → under 2 (30x faster) with policy as code; Splunk alerts & dashboards as code",
      "Automated a 14K-resource FedRAMP inventory; hardened Azure, AWS & GCP to FedRAMP High production readiness",
      "Claude Code + MCP workflows (Jira, Confluence, Slack, GitHub, Azure); built a Slack digest skill adopted by 50+ devs & managers",
    ],
    about:
      "Multi-cloud (Azure / AWS / GCP) infrastructure hardened to FedRAMP High production readiness. Built an Azure OpenAI agent that triages 20K+ vulnerability records across 10 teams — classifying each finding, routing it to the owning team, and opening Jira tickets, with human-in-the-loop review for low-confidence cases — replacing a weekly manual review. Cut $84K/yr in cloud spend: $50K/yr by moving Windows VMs to lightweight Linux Kubernetes pods and $34K/yr (97%) by automating cleanup of orphaned Azure images. Made Azure Policy updates 30x faster (60 min → under 2) with policy as code, moved Splunk alerts and dashboards to code, and automated a 14K-resource FedRAMP inventory. Streamlined daily development with Claude Code and MCP integrations, and built a scheduled Slack digest skill adopted by 50+ developers and managers.",
    tech: [
      { name: "Azure OpenAI", why: "Vuln-triage agent → auto-Jira, human-in-the-loop" },
      { name: "Azure / AWS / GCP", why: "Multi-cloud, FedRAMP High" },
      { name: "Kubernetes", why: "Linux pods over Windows VMs — $50K/yr saved" },
      { name: "Terraform", why: "Auditable infra for FedRAMP" },
      { name: "Policy as code", why: "Azure Policy updates 30x faster" },
      { name: "Claude Code + MCP", why: "Jira, Confluence, Slack, GitHub, Azure workflows" },
      { name: "Splunk", why: "Alerts & dashboards as code" },
    ],
    fun: {
      ...fun(
        "Right now: three clouds, FedRAMP High, security on hard mode. I taught an AI to file the Jira tickets, so I don't have to."
      ),
      audioUrl: "/audio/citrix.m4a",
    },
  },

  // ⑤ Byte AI — parallel
  {
    id: "byteai",
    type: "project",
    segment: "parallel",
    label: "Byte AI",
    sublabel: "Solo · dev social platform",
    stageTag: "parallel deploy",
    years: "live · 100+ DAU",
    location: "iOS + Web",
    status: "live",
    summary:
      "My indie app — a noise-free social platform for tech professionals, built end to end by one person (me) and live with 100+ daily users.",
    highlights: [
      "Solo-built the whole stack: .NET 9 API, Next.js web, native SwiftUI iOS — 100+ daily active users",
      "Hybrid search + RAG: self-hosted ONNX embeddings (pgvector) fused with Postgres full-text via RRF, powering Gemini answers with cited sources",
      "Personalized 'For You' feed ranked by per-user interest embeddings, kept fresh by 28 event-driven async handlers",
      "AI moderation: rule-based checks + an LLM pass across 11 risk categories, failing closed for private chat",
      "Azure Container Apps via Terraform, blue-green releases, GitHub Actions",
    ],
    about:
      "A noise-free social platform for tech professionals — post bytes (short tech insights) and interview experiences, filterable by tech stack and company, with likes, comments, follows, and real-time notifications and messaging. Built end to end (.NET 9 API, Next.js web, SwiftUI iOS on Supabase) with hybrid search and RAG, a personalized embedding-ranked feed, and layered AI moderation. 100+ daily active users.",
    tech: [
      { name: ".NET 9", why: "Core strength; 28 async event handlers" },
      { name: "Next.js / SwiftUI", why: "Web + native iOS" },
      { name: "Supabase / pgvector", why: "Auth, DB, and vectors in one" },
      { name: "ONNX embeddings", why: "Self-hosted, ~free at scale" },
      { name: "Reciprocal Rank Fusion", why: "Blend full-text + semantic search" },
      { name: "Gemini RAG", why: "Answers with cited sources; moderation" },
      { name: "Azure Container Apps + Terraform", why: "Blue-green releases" },
    ],
    links: [
      { label: "byteaiofficial.com", url: "https://www.byteaiofficial.com" },
      { label: "App Store", url: "https://apps.apple.com/us/app/byteaiofficial/id6764432542" },
    ],
    fun: {
      ...fun(
        "First indie app — a social app for devs. Backend, web, iPhone app, everything, all Solo. Fueled entirely by coffee and beer."
      ),
      audioUrl: "/audio/byteai.m4a",
    },
  },

  // ⑥ Infinity Finances — parallel
  {
    id: "infinity",
    type: "project",
    segment: "parallel",
    label: "Infinity Finances",
    sublabel: "Solo · FIRE planning",
    stageTag: "parallel deploy",
    years: "live",
    location: "Web",
    status: "live",
    summary:
      "A financial-independence planner that answers one scary question: when can you actually stop working?",
    highlights: [
      "Month-by-month Monte-Carlo simulation with tax-optimized withdrawals",
      "AI assistant turns plain-English input into structured financial data",
      "Live in production (Next.js + Hono + Supabase)",
    ],
    about:
      "A financial-independence / retirement (FIRE) planning platform with a month-by-month portfolio simulation engine (Monte Carlo, tax-optimized withdrawals) and an AI assistant for data entry.",
    tech: [
      { name: "Next.js / React", why: "Interactive calculators" },
      { name: "Hono API", why: "Ultra-light TS backend" },
      { name: "Supabase", why: "Persistence / auth" },
      { name: "Gemini", why: "Plain-English → structured inputs" },
    ],
    links: [{ label: "firecalculator-app.vercel.app", url: "https://firecalculator-app.vercel.app" }],
    fun: {
      ...fun(
        "Did you ever feel like you're going broke but not knowing when? Well, feed this app with your data, so I know if you're broke or not — and so do you."
      ),
      audioUrl: "/audio/infinity.m4a",
    },
  },

  // ⑦ TrueSpend — parallel
  {
    id: "truespend",
    type: "project",
    segment: "parallel",
    label: "TrueSpend",
    sublabel: "Co-founder · rewards optimizer",
    stageTag: "parallel deploy",
    years: "in dev · TestFlight",
    location: "iOS + Android",
    status: "in-progress",
    summary:
      "Co-founded startup — a geo-aware app that tells you which card to swipe the moment you walk into a store.",
    highlights: [
      "Co-founder — product + engineering, iOS & Android on one Expo codebase",
      "Recommends the best rewards card on arrival at a merchant via background geolocation",
      "Plaid + Stripe (3-tier billing); nightly Azure OpenAI reward insights",
      ".NET 9 backend on Azure Container Apps with Terraform — in TestFlight beta",
    ],
    about:
      "A geo-aware app that recommends the best rewards credit card the moment you arrive at a store. Co-founded; in development on iOS TestFlight.",
    tech: [
      { name: "React Native + Expo", why: "One codebase, iOS + Android" },
      { name: ".NET 9", why: "Backend strength" },
      { name: "Geofencing", why: "Battery-efficient arrival detection" },
      { name: "Plaid / Stripe", why: "Real transactions + 3-tier billing" },
      { name: "Azure Container Apps + Terraform", why: "Reproducible deploys" },
      { name: "Azure OpenAI (nightly)", why: "Insights without realtime cost" },
    ],
    links: [{ label: "truespend.org", url: "https://www.truespend.org" }],
    fun: {
      ...fun(
        "TrueSpend — I co-founded this. You walk into a store and your phone snitches on your wallet. And also, iOS sometimes kills the battery, as you know. So, does my app."
      ),
      audioUrl: "/audio/truespend.m4a",
    },
  },

  // ⑧ Skills — post
  {
    id: "skills",
    type: "skills",
    segment: "post",
    label: "Skills",
    sublabel: "the full toolbox",
    stageTag: "publish artifacts",
    status: "success",
    summary: "Complete technical skill set, grouped by category.",
    about: "Full technical skill set across languages, frontend, cloud/devops, AI, data, and practices.",
    skillGroups: [
      {
        category: "Languages & Frameworks",
        items: [
          "C#",
          "Python",
          ".NET 8 / 9",
          "ASP.NET Core",
          "Web API",
          "Entity Framework",
          "MediatR",
          "WCF",
          "WPF / MVVM",
          "TypeScript",
          "Node.js",
          "Swift",
        ],
      },
      {
        category: "Frontend & Mobile",
        items: [
          "React",
          "Next.js",
          "Angular",
          "Redux",
          "Tailwind CSS",
          "React Native",
          "Expo",
          "SwiftUI",
          "Zustand",
          "React Query",
        ],
      },
      {
        category: "Cloud & DevOps",
        items: [
          "Azure (App Service, Functions, Service Bus, Key Vault)",
          "AWS",
          "GCP",
          "Docker",
          "Kubernetes / AKS",
          "OpenShift",
          "Terraform",
          "GitHub Actions",
          "Jenkins",
          "Azure DevOps CI/CD",
          "PowerShell",
          "FedRAMP High",
          "SRE / observability",
        ],
      },
      {
        category: "AI & Search",
        items: [
          "Generative AI",
          "AI agents",
          "human-in-the-loop",
          "RAG",
          "Azure OpenAI",
          "Claude Code",
          "MCP",
          "Gemini",
          "prompt engineering",
          "embeddings",
          "vector search (pgvector)",
          "hybrid search",
          "ONNX",
          "Azure AI Search",
          "Solr",
        ],
      },
      {
        category: "Data & Messaging",
        items: [
          "SQL Server",
          "PostgreSQL",
          "Supabase",
          "Cosmos DB",
          "Redis",
          "NServiceBus",
          "RabbitMQ",
          "Splunk",
          "Application Insights",
          "AppDynamics",
          "Grafana",
          "HL7",
        ],
      },
      {
        category: "Integrations & Practices",
        items: [
          "Plaid",
          "Stripe",
          "SignalR",
          "REST / SOAP",
          "OAuth / OIDC",
          "Microservices",
          "Blue-green deployments",
          "Feature flags",
          "Policy as code",
          "xUnit / Vitest / Playwright",
          "TDD",
          "SDLC",
          "Agile / Scrum / SAFe",
        ],
      },
    ],
    fun: {
      ...fun(
        "The whole toolbox — languages, frameworks, cloud, AI, databases, blah blah blah. I'm pretty good at everything. At least I like to think so."
      ),
      audioUrl: "/audio/skills.m4a",
    },
  },

  // ⑨ cleanup — post
  {
    id: "cleanup",
    type: "cleanup",
    segment: "post",
    label: "cleanup",
    sublabel: "let's talk",
    stageTag: "the wrap",
    status: "success",
    summary:
      "That's the whole run — nothing broke, nobody got paged. I'm open to senior cloud, full-stack, and GenAI roles.",
    about:
      "Pipeline complete. Artifacts cached, status green. Open to senior cloud, full-stack, and generative-AI roles — let's talk.",
    links: [
      { label: "Email", url: "mailto:kumar.ravulaa@gmail.com" },
      { label: "GitHub", url: "https://github.com/sravan4262" },
      { label: "LinkedIn", url: "https://linkedin.com/in/sravanravula" },
    ],
    fun: {
      ...fun(
        "Thanks for wasting your time on my pipeline run — there's nothing better you could do, right? Hey, at least everything's green, zero rollbacks, nobody got paged. If you liked the build, just hire me."
      ),
      audioUrl: "/audio/cleanup.m4a",
    },
  },
];

export const preStages = stages.filter((s) => s.segment === "pre");
export const parallelStages = stages.filter((s) => s.segment === "parallel");
export const postStages = stages.filter((s) => s.segment === "post");
