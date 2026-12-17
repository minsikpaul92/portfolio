import type { AccentKey } from "@/components/AccentProvider";
import type { ProjectStageTheme } from "@/lib/stageTheme";
import type { CapabilityLens, ProjectCategory } from "./lenses";

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: "client" | "api" | "ai" | "data";
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label: string;
}

export interface EngineeringDecision {
  title: string;
  context: string;
  choice: string;
  tradeOff: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  year: string;
  subtitle: string;
  tagline: string;
  period: string;
  role: string;
  teamContext: string;
  statusNote: string;
  accentKey: AccentKey;
  brandName: string;
  brandHexLight: string;
  brandHexDark: string;
  theme: ProjectStageTheme;
  featured: boolean;
  category: Exclude<ProjectCategory, "all">;
  eventLabel?: string;
  hasInteractiveWidget?: boolean;
  capabilities: Exclude<CapabilityLens, "all">[];
  lensOrder: Record<Exclude<CapabilityLens, "all">, number>;
  lensLine: Record<CapabilityLens, string>;
  stack: string[];
  links: {
    live?: string;
    github?: string;
    video?: string;
  };
  coverImage: string;
  hoverVideo?: string;
  gallery?: { src: string; caption: string }[];
  problem: string;
  highlights: string[];
  architecture?: {
    summary: string;
    nodes: ArchitectureNode[];
    edges: ArchitectureEdge[];
  };
  decisions?: EngineeringDecision[];
  verification: string[];
}

export const ALL_PROJECTS: ProjectItem[] = [
  {
    slug: "goldito",
    title: "Goldito",
    year: "2026",
    subtitle: "AI Pet-Care Platform for Owners & Sitters",
    tagline:
      "Multi-model NVIDIA Nemotron agent where the server owns every fact and a human approves every message.",
    period: "Sep 2026 - Oct 2026",
    role: "Full-Stack Lead & AI Backend",
    teamContext: "4-person team (Nebius x NVIDIA Global AI Hackathon)",
    statusNote: "Live web app | Hackathon submission (results pending ~Jan 2027)",
    accentKey: "goldito",
    brandName: "Forest Mint",
    brandHexLight: "#2D6A4F",
    brandHexDark: "#52B788",
    theme: {
      pageBg: "#F8F0DC",
      pageSurface: "#EFE4CA",
      pageSurfaceSubtle: "#E5D7B8",
      pageInk: "#172B21",
      pageInkSecondary: "#3B5246",
      pageInkMuted: "#5B7065",
      pageBorder: "#DFD3B6",
      pageBorderStrong: "#C8B894",
      pageAccent: "#1B4332",
      pageAccentSoft: "#E7F0E2",
      pageAccentBorder: "#B9D4BE",
      pageAccentOn: "#FFFFFF",
      pageGlow: "rgba(27, 67, 50, 0.14)",
      isDark: false,
    },
    featured: true,
    category: "hackathon",
    eventLabel: "Nebius x NVIDIA Global AI Hackathon",
    hasInteractiveWidget: true,
    capabilities: ["ai", "collab", "systems", "interactive"],
    lensOrder: { ai: 1, civic: 4, collab: 1, systems: 2, interactive: 3 },
    lensLine: {
      all: "Pet-care app that drafts sitter updates from real visit records, while a human approves every message.",
      ai: "Matches four specialized AI models to each task and double-checks pet allergies against safety rules.",
      civic: "Protects pet safety with strict allergen checks and time-locked home access rules.",
      collab: "Led a four-person hackathon build across the app, AI backend, and shared pet records.",
      systems: "Locks home door codes until two hours before a visit and runs automated safety checks.",
      interactive: "Side-by-side owner and sitter demo with live walk tracking on screen.",
    },
    stack: [
      "Expo (React Native for Web)",
      "FastAPI",
      "Supabase (PostgreSQL + pgvector)",
      "NVIDIA Nemotron 3",
      "Nebius Token Factory",
      "Qwen3 Embedding",
      "Tavily API",
      "Cloudinary",
    ],
    links: {
      live: "https://goldito-petcare.vercel.app",
      github: "https://github.com/minsikpaul92/Goldito",
      video: "https://youtu.be/xYXCgrPbBbU",
    },
    coverImage: "/media/goldito/00-cover.png",
    gallery: [
      {
        src: "/media/goldito/01-chat-chips.png",
        caption: "Approval-gated AI chat drafts and server-grounded reply chips.",
      },
      {
        src: "/media/goldito/03-treat-check.png",
        caption: "Treat Safety Check: vision label read, allergen rule table, Tavily FDA lookup.",
      },
      {
        src: "/media/goldito/04-care-room.png",
        caption: "Active care room with scheduled check-ins and entry-code access control.",
      },
      {
        src: "/media/goldito/05-diary-page.png",
        caption: "AI-drafted daily care notes compiled into a searchable pet Life Record.",
      },
      {
        src: "/media/goldito/06-live-trip.png",
        caption: "Live walk tracking powered by Supabase Realtime.",
      },
      {
        src: "/media/goldito/mumu_lake_walk.jpg",
        caption: "Pet care moment feed shared between sitter and owner.",
      },
    ],
    problem:
      "Pet sitters spend an estimated 40 minutes per day (team estimate) copying photos and updates across chat threads, while owners worry about missed allergies, leaked door codes, and generic AI text.",
    highlights: [
      "Authored 207 of 305 team PRs as Full-Stack Lead & AI Backend on a 4-person team.",
      "Built the FastAPI AI backend on NVIDIA Nemotron 3 (Nano, Super, Ultra, 3.5 Super VL) via Nebius Token Factory, swapping models by config alone.",
      "Grounded every chat draft in server-side truth (quotes, dates, door codes) plus Qwen3 Embedding RAG over the pet's Life Record; nothing sends until a human taps Send.",
      "Implemented Treat Safety Check combining vision label parsing, deterministic species-toxin rule tables, Tavily FDA search, and Nemotron 3 Ultra reasoning.",
      "Designed Supabase PostgreSQL schema with Row-Level Security, time-gated entry-code RPCs (unlocking 2 hours before a visit), and Realtime trip tracking.",
    ],
    architecture: {
      summary:
        "Expo Web client communicates with a FastAPI backend that separates deterministic database facts from Nebius Token Factory LLM calls and Supabase RLS storage.",
      nodes: [
        { id: "expo", label: "Expo Web Client", sublabel: "Owner, Sitter & Judge Views", layer: "client" },
        { id: "fastapi", label: "FastAPI Backend", sublabel: "Fact Guardrails & Rule Tables", layer: "api" },
        { id: "nemotron", label: "Nemotron 3 Suite", sublabel: "Nano / Super / Ultra / VL", layer: "ai" },
        { id: "supabase", label: "Supabase", sublabel: "Postgres, pgvector, RLS, Realtime", layer: "data" },
      ],
      edges: [
        { from: "expo", to: "fastapi", label: "REST + approval actions" },
        { from: "fastapi", to: "nemotron", label: "Role-routed prompts" },
        { from: "fastapi", to: "supabase", label: "RLS queries & RPCs" },
      ],
    },
    decisions: [
      {
        title: "Config-Driven Model Routing (Nano vs. Super vs. Ultra)",
        context:
          "Simulated 20- and 50-message chat runs showed Nemotron 3 Nano repeated itself on multi-turn sitter drafts.",
        choice:
          "Assigned each task a model by role via configuration (Nano for extraction, Super for chat/notes, Ultra for safety, 3.5 Super VL for images).",
        tradeOff:
          "Higher latency on Ultra safety checks is isolated cleanly so fast extraction paths stay responsive.",
      },
      {
        title: "Deterministic Safety Floor + Human Send Gate",
        context:
          "Wrong prices, leaked door codes, or softened allergen warnings are unacceptable in real pet care.",
        choice:
          "Injected dates, prices, and codes only from server RPCs, locked a rule-table floor Nemotron Ultra cannot soften, and blocked auto-sending.",
        tradeOff:
          "Requires an explicit sitter tap before delivery (cutting daily admin from 40 to ~13 min by team estimate).",
      },
    ],
    verification: [
      "Submitted to Nebius x NVIDIA Global AI Hackathon (Best Apps and Agents track, Oct 30, 2026); results pending (~Jan 2027).",
      "CI runs ~690 pytest tests, 640+ Playwright E2E tests, and 88 SQL migrations with RLS smoke tests on every push (test suite generated with AI tools, paired with manual QA).",
      "Expo web app is live; native iOS and Android release is in progress.",
    ],
  },
  {
    slug: "pairpocket",
    title: "PairPocket",
    year: "2026",
    subtitle: "Dual-Currency Shared Household Ledger PWA",
    tagline:
      "Private personal ledgers synced with a shared KRW/CAD household book and benchmarked two-pass receipt scanning.",
    period: "Jul 2026 - Present (~5 months daily use)",
    role: "Solo Creator & Full-Stack Engineer",
    teamContext: "Solo project (212 PRs merged, 44 bug-fix PRs)",
    statusNote: "Live daily personal production | app.pairpocket.me",
    accentKey: "pairpocket",
    brandName: "System Blue",
    brandHexLight: "#2563EB",
    brandHexDark: "#60A5FA",
    theme: {
      pageBg: "#E6EFFB",
      pageSurface: "#D7E5F8",
      pageSurfaceSubtle: "#C7DAF5",
      pageInk: "#10203A",
      pageInkSecondary: "#364D70",
      pageInkMuted: "#556D91",
      pageBorder: "#C5D8F2",
      pageBorderStrong: "#A5C1E8",
      pageAccent: "#2563EB",
      pageAccentSoft: "#D5E5FD",
      pageAccentBorder: "#A9C8FA",
      pageAccentOn: "#FFFFFF",
      pageGlow: "rgba(37, 99, 235, 0.14)",
      isDark: false,
    },
    featured: true,
    category: "project",
    hasInteractiveWidget: true,
    capabilities: ["ai", "systems", "interactive"],
    lensOrder: { systems: 1, ai: 2, civic: 7, interactive: 2, collab: 6 },
    lensLine: {
      all: "Shared Korea-Canada household budget app I use every day, with smart receipt scanning.",
      ai: "Tested four AI vision models and leaves unclear receipt numbers blank instead of guessing.",
      civic: "Keeps shared household finances transparent across two currencies.",
      collab: "Refined over five months of daily shared household tracking across Korea and Canada.",
      systems: "Runs live on global edge hosting with private personal ledgers synced to a shared book.",
      interactive: "Switches smoothly between Liquid Glass and Classic themes in English and Korean.",
    },
    stack: [
      "Next.js 16",
      "TypeScript",
      "Cloudflare Workers",
      "FastAPI",
      "Heroku",
      "MongoDB",
      "GLM-5.3-Flash (Nebius Token Factory)",
    ],
    links: {
      live: "https://pairpocket.me",
      github: "https://github.com/minsikpaul92/pair-pocket",
    },
    coverImage: "/media/pairpocket/ai-scan-poster.webp",
    hoverVideo: "/media/pairpocket/ai-scan.mp4",
    gallery: [
      {
        src: "/media/pairpocket/scan-filled.webp",
        caption: "Parsed transaction review screen ready for personal or shared ledger assignment.",
      },
      {
        src: "/media/pairpocket/settlement-poster.webp",
        caption: "Shared settlement view balancing KRW and CAD household expenses.",
      },
      {
        src: "/media/pairpocket/stocks-poster.webp",
        caption: "Unified subscription and stock holdings tracking alongside daily cashflow.",
      },
      {
        src: "/media/pairpocket/og-en.png",
        caption: "Bilingual landing page at pairpocket.me deployed on Cloudflare Workers.",
      },
    ],
    problem:
      "Couples managing finances across Korea (KRW) and Canada (CAD) hit a persistent gap: apps either merge private accounts into one feed or fail on bilingual receipts and multi-currency holdings.",
    highlights: [
      "Built the full stack solo: Next.js 16 on Cloudflare Workers, FastAPI on Heroku, MongoDB database, and Google OAuth.",
      "Used daily with real household data for ~5 months since July 2026 across 212 merged PRs (44 bug-fix PRs).",
      "Benchmarked 4 vision models across 5 receipts (100 runs each), then low/medium/high effort (100 runs each) before picking GLM-5.3-Flash on Nebius Token Factory at low effort.",
      "Added a two-pass receipt verification rule (original + enhanced copy) that leaves disagreeing fields blank rather than guessing.",
    ],
    architecture: {
      summary:
        "Next.js 16 edge frontend on Cloudflare Workers calls a FastAPI backend on Heroku backed by MongoDB group-scoped collections and Nebius Token Factory vision inference.",
      nodes: [
        { id: "cf", label: "Next.js 16 PWA", sublabel: "Cloudflare Workers + Liquid Glass", layer: "client" },
        { id: "api", label: "FastAPI Server", sublabel: "Heroku + Dual-Read Validator", layer: "api" },
        { id: "vision", label: "GLM-5.3-Flash", sublabel: "Nebius Token Factory (low effort)", layer: "ai" },
        { id: "mongo", label: "MongoDB", sublabel: "Personal & Shared Scoped Ledgers", layer: "data" },
      ],
      edges: [
        { from: "cf", to: "api", label: "Google OAuth + REST" },
        { from: "api", to: "vision", label: "2-pass image scan" },
        { from: "api", to: "mongo", label: "Scoped ledger writes" },
      ],
    },
    decisions: [
      {
        title: "4-Model x 100-Run Vision Benchmark & Effort Tuning",
        context:
          "Running receipt scanning server-side (up to 100/day per user) made accuracy, speed, and token cost critical.",
        choice:
          "Benchmarked 4 vision models x 5 receipts x 100 runs, chose GLM-5.3-Flash, and tested low/medium/high effort (100 runs each) before locking `low` effort.",
        tradeOff:
          "Low effort matched high effort on photo accuracy while cutting latency significantly.",
      },
      {
        title: "Blank Over Wrong (Two-Pass Guard)",
        context:
          "Single-pass vision calls often invent plausible digits on crumpled thermal receipts.",
        choice:
          "Scan both original and enhanced copies; any field where the two reads disagree is cleared instead of guessed.",
        tradeOff:
          "Doubles scan inference calls in exchange for trustworthy ledger totals.",
      },
    ],
    verification: [
      "~5 months of continuous real household use (started July 2026); 212 PRs merged solo (44 fixes).",
      "Live at pairpocket.me (bilingual landing with Playwright-recorded clips) and app.pairpocket.me.",
    ],
  },
  {
    slug: "leadmanager",
    title: "LeadManager CA",
    year: "2026",
    subtitle: "Agentic AI Software Developer Co-op (14 Weeks)",
    tagline:
      "Hardened a live B2B dealer CRM in May, then built the Primed AI assistant backend from an empty repo to Cloud Run.",
    period: "May 4 - Aug 7, 2026 (14 weeks, Remote Canada)",
    role: "Agentic AI Software Developer (Co-op)",
    teamContext: "4-person startup team (Founder + 2 Engineers + Minsik)",
    statusNote: "14-week co-op | ~130 merged PRs across 3 repos | 702-test CI",
    accentKey: "leadmanager",
    brandName: "Production Teal",
    brandHexLight: "#0F766E",
    brandHexDark: "#2DD4BF",
    theme: {
      pageBg: "#E3ECEC",
      pageSurface: "#D3E1E1",
      pageSurfaceSubtle: "#C3D6D6",
      pageInk: "#102626",
      pageInkSecondary: "#365252",
      pageInkMuted: "#536E6E",
      pageBorder: "#BED2D2",
      pageBorderStrong: "#9DBABA",
      pageAccent: "#0F766E",
      pageAccentSoft: "#CFE8E5",
      pageAccentBorder: "#A3D6D0",
      pageAccentOn: "#FFFFFF",
      pageGlow: "rgba(15, 118, 110, 0.14)",
      isDark: false,
    },
    featured: true,
    category: "work",
    capabilities: ["ai", "collab", "systems"],
    lensOrder: { ai: 1, civic: 5, systems: 1, collab: 2, interactive: 5 },
    lensLine: {
      all: "Built a live AI car-buying assistant from scratch during a 4-month co-op, from architecture to cloud launch.",
      ai: "Grounded the chatbot in real car catalogs and recalls, cutting wrong answers from ~30% to under 5% in testing.",
      civic: "Surfaces verified vehicle safety recalls and grounded data during car shopping.",
      collab: "Mapped the full system architecture and shipped features across three connected apps in a 4-person startup.",
      systems: "Built automated quality checks against real databases and resolved a major multi-part launch outage.",
      interactive: "Streamlined dealer Bill of Sale PDFs and tappable car recommendation cards for buyers.",
    },
    stack: [
      "Python FastAPI",
      "SQLAlchemy + Alembic",
      "PostgreSQL (Cloud SQL + pgvector)",
      "Redis",
      "Gemini API",
      "Google Cloud Run",
      "Flutter / Dart",
      "React Native / Expo",
      "Firebase Auth",
      "GitHub Actions CI",
    ],
    links: {},
    coverImage: "/media/leadmanager/cover.jpg",
    problem:
      "A lean automotive SaaS startup needed to stabilize its production B2B dealer CRM while launching Primed, a new B2C AI car-buying assistant built from an empty repository.",
    highlights: [
      "Phase 1 (May, B2B Dealer CRM in Flutter/Dart + Firebase): Fixed Safari Google Sign-In loops, owned Bill of Sale PDF generation (9 PRs/week), migrated polling to webhooks + watchdog, and ran a 21-finding security audit (10 fixed, 0 Critical open).",
      "Phase 2 (Jun-Jul, Primed Backend from empty repo): Built 10+ PostgreSQL/pgvector tables, 3-caller auth, and streaming RAG over manufacturer catalogs + recalls (`gemini-embedding-001`), reducing hallucinations from ~30% to <5% in internal testing.",
      "Prompt Observability: Instrumented 12 LLM call sites, fixed a broken retry loop, and analyzed 62 validator verdicts to fix a contradicting prompt instruction.",
      "Mid-Term Pivot & Cross-Repo (Jul-Aug): Re-plumbed dealer routing to proximity + round-robin within days after inventory scoring was dropped; shipped 3-repo balance alerts in one day.",
      "CI & Deploys: Built GitHub Actions CI running a 702-test suite (grown from 0 with AI-assisted development) against real Postgres/Redis, and fixed a 3-cause outage with digest-pinned Cloud Run deploys.",
    ],
    architecture: {
      summary:
        "Primed connects an Expo/React Native client and Firebase Auth to a FastAPI backend on Cloud Run backed by Redis caching/rate limiting and Cloud SQL PostgreSQL + pgvector.",
      nodes: [
        { id: "rn", label: "Primed & B2B CRM", sublabel: "React Native/Expo & Flutter", layer: "client" },
        { id: "fast", label: "FastAPI Service", sublabel: "Cloud Run + Migrations Job", layer: "api" },
        { id: "gem", label: "Gemini Chat + Embed", sublabel: "12 Instrumented Call Sites", layer: "ai" },
        { id: "pg", label: "Cloud SQL + Redis", sublabel: "pgvector Catalog & Hot State", layer: "data" },
      ],
      edges: [
        { from: "rn", to: "fast", label: "Firebase Auth + Stream" },
        { from: "fast", to: "gem", label: "Prompt validator + fallback" },
        { from: "fast", to: "pg", label: "24h cached RAG + rate limit" },
      ],
    },
    decisions: [
      {
        title: "Parallelizing Classification Calls Instead of Merging Prompts",
        context:
          "Merging two AI classification calls was proposed to lower latency.",
        choice:
          "Found in git history that merging had already been reverted because identical inputs flipped answers; parallelized the two calls instead.",
        tradeOff:
          "Keeps two API calls per turn while preserving classification consistency.",
      },
      {
        title: "Digest-Pinned Deploys & Blocking Migration Jobs",
        context:
          "A 3-day outage came from auth rejecting web requests, innermost CORS hiding error headers, and a deploy script serving a stale image on a drifted DB.",
        choice:
          "Enforced blocking Cloud Run migration jobs before service updates, digest-pinned deploys, and schema-drift readiness checks.",
        tradeOff:
          "Adds ~1 minute to deployment verification while eliminating silent schema drift.",
      },
    ],
    verification: [
      "Verified co-op log metrics (14 weeks, May 4 - Aug 7, 2026): ~130 merged PRs across 3 repos, ~120 authored issues, Miro C4 diagrams (1 context, 5 container, 20+ component).",
      "702-test suite grown from 0 with AI-assisted development (Claude); Minsik built the GitHub Actions CI pipeline running against real PostgreSQL and Redis.",
      "Hallucination reduction (~30% to <5%) and temperature tuning (~20 revisions) reflect internal testing (no production accuracy numbers); feedback ML schema was designed (not implemented).",
      "Deployed to production on Google Cloud Run (Seneca Works Mid-Term Review: 5/5 Excellent across all 4 categories).",
    ],
  },
  {
    slug: "rollto",
    title: "RollTO",
    year: "2026",
    subtitle: "Wheelchair-First Navigation for Toronto",
    tagline:
      "Frontend and turn-by-turn routing UX built in 9 days for Toronto Open Data, proving the shortest path is not always accessible.",
    period: "Nov 2026 - Dec 2026 (9-day sprint)",
    role: "Frontend Developer & Repo Owner",
    teamContext: "3-person team (City of Toronto 2026 Open Data Awards entry)",
    statusNote: "Live web app | City of Toronto Open Data Awards entry (results pending)",
    accentKey: "rollto",
    brandName: "Accessibility Indigo",
    brandHexLight: "#5654C4",
    brandHexDark: "#8E8CF2",
    theme: {
      pageBg: "#EAE9F7",
      pageSurface: "#DCD9F2",
      pageSurfaceSubtle: "#CECAEC",
      pageInk: "#181736",
      pageInkSecondary: "#43416B",
      pageInkMuted: "#605E8A",
      pageBorder: "#CAC6EA",
      pageBorderStrong: "#AFA9DE",
      pageAccent: "#5654C4",
      pageAccentSoft: "#DCD9F7",
      pageAccentBorder: "#BCB8EE",
      pageAccentOn: "#FFFFFF",
      pageGlow: "rgba(86, 84, 196, 0.14)",
      isDark: false,
    },
    featured: true,
    category: "hackathon",
    eventLabel: "City of Toronto 2026 Open Data Awards",
    hasInteractiveWidget: true,
    capabilities: ["civic", "collab", "systems", "interactive"],
    lensOrder: { civic: 1, interactive: 1, collab: 3, systems: 3, ai: 7 },
    lensLine: {
      all: "Wheelchair-friendly Toronto map built in nine days to avoid steep hills, stairs, and blocked sidewalks.",
      ai: "Ranks nearby places by real accessibility details while keeping map API costs strictly capped.",
      civic: "Helps wheelchair users navigate Toronto safely around steep slopes, stairs, and sidewalk closures.",
      collab: "Built the web interface from team designs and connected it to my teammate's hill-aware router.",
      systems: "Pulls live City of Toronto road construction alerts so routes steer clear of closed sidewalks.",
      interactive: "Live turn-by-turn rerouting, four-stop trips, and color-blind friendly hill steepness cues.",
    },
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Google Maps Platform",
      "Supabase (PostGIS)",
      "City of Toronto Open Data",
    ],
    links: {
      live: "https://roll-to.vercel.app",
      github: "https://github.com/minsikpaul92/levelto",
    },
    coverImage: "/media/rollto/cover.png",
    problem:
      "Standard walking maps send wheelchair users down steep grades, stairs, or active sidewalk closures because distance alone ignores slope and street barriers.",
    highlights: [
      "Built the desktop and mobile Next.js + TypeScript frontend directly from the team's Figma design system.",
      "Connected user mobility preferences (avoid stairs, uphill/downhill grade limits, sidewalk preference) to teammate Younghoon Jeong's slope-aware A* router.",
      "Matched City of Toronto Road Restrictions feeds to street segments to route around sidewalk construction.",
      "Implemented live turn-by-turn navigation (route projection, off-route alerts, reroutes) and multi-stop trips up to 4 stops.",
      "Added server-side Google Places proxies with daily free-tier quota caps and accessibility-aware venue ranking.",
    ],
    architecture: {
      summary:
        "3-person split: Minsik owned the Next.js/TS frontend, live navigation state, Places proxy, and road-work matching, connecting to teammate Younghoon Jeong's A* router and PostGIS pipeline.",
      nodes: [
        { id: "ui", label: "Next.js + TS Frontend", sublabel: "Minsik: Figma UI, Nav & Multi-Stop", layer: "client" },
        { id: "proxy", label: "API Proxies & Feeds", sublabel: "Minsik: Places Quota + Road Work", layer: "api" },
        { id: "router", label: "Slope-Aware A* Router", sublabel: "Teammate: DTM Slope & TTC GTFS", layer: "ai" },
        { id: "postgis", label: "Supabase PostGIS", sublabel: "City Open Data & OSM Graph", layer: "data" },
      ],
      edges: [
        { from: "ui", to: "proxy", label: "Search & closure alerts" },
        { from: "ui", to: "router", label: "Grade limits & 4-stop legs" },
        { from: "router", to: "postgis", label: "Slope & stair segments" },
      ],
    },
    decisions: [
      {
        title: "WCAG 2.1 AA Slope Cues Beyond Color Alone",
        context:
          "Encoding grade severity solely with purple/amber/red lines fails color-vision deficiency.",
        choice:
          "Paired polyline colors with chevron density, dashed blocked segments, explicit percentage labels, and screen-reader suffixes.",
        tradeOff:
          "Required tighter SVG marker logic inside a 9-day sprint while keeping mobile legibility high.",
      },
    ],
    verification: [
      "Submitted to the municipal City of Toronto 2026 Open Data Awards (Dec 4, 2026); results pending (~early 2027).",
      "Clear attribution: Geospatial data pipeline, A* router, and TTC GTFS elevator feeds were built by teammate Younghoon Jeong; Figma system by team designer.",
    ],
  },
  {
    slug: "starlight",
    title: "Starlight",
    year: "2026",
    subtitle: "QR Event Check-In & Live 3D Stage Show",
    tagline:
      "Solo-built multi-tenant party engine where phone QR check-ins light up a real-time Three.js LED stage display.",
    period: "Dec 2026 - Present",
    role: "Solo Creator & Engineer",
    teamContext: "Solo build | Scheduled for 60-guest year-end event on Dec 18, 2026",
    statusNote: "Live deployment | First event scheduled Dec 18, 2026",
    accentKey: "starlight",
    brandName: "Stage Gold",
    brandHexLight: "#B57C00",
    brandHexDark: "#F5D380",
    theme: {
      pageBg: "#10342F",
      pageSurface: "#18453F",
      pageSurfaceSubtle: "#215750",
      pageInk: "#FFFDF7",
      pageInkSecondary: "#CBE0DA",
      pageInkMuted: "#96BAB1",
      pageBorder: "#255C54",
      pageBorderStrong: "#35786E",
      pageAccent: "#F5D380",
      pageAccentSoft: "#1B4A43",
      pageAccentBorder: "#3A756A",
      pageAccentOn: "#10241F",
      pageGlow: "rgba(245, 211, 128, 0.18)",
      isDark: true,
    },
    featured: true,
    category: "project",
    hasInteractiveWidget: true,
    capabilities: ["systems", "interactive"],
    lensOrder: { interactive: 2, systems: 4, civic: 9, collab: 7, ai: 8 },
    lensLine: {
      all: "Event check-in where every guest's phone QR scan lights up a live 3D stage screen.",
      ai: "Pairs AI-generated stage sound effects with timed countdowns and grand finale moments.",
      civic: "Helps community hosts run organized, privacy-isolated check-ins for live gatherings.",
      collab: "Host dashboard for importing guest lists, checking in walk-ins, and printing venue QR posters.",
      systems: "Separates each event into private rooms with automated security checks before launch.",
      interactive: "Turns live check-ins into a 3D Milky Way, holiday tree, drone text, and synced prize draws.",
    },
    stack: [
      "React",
      "TypeScript",
      "Three.js",
      "Firebase Auth & Firestore",
      "Cloudflare Workers",
      "ElevenLabs Audio",
    ],
    links: {
      live: "https://starlight-checkin.minsikpaul92.workers.dev/",
      github: "https://github.com/minsikpaul92/starlight-checkin",
    },
    coverImage: "/media/starlight/og-image.png",
    gallery: [
      {
        src: "/media/starlight/tree-hotel-gala-hd.webp",
        caption: "Stage tree backdrop synced with live guest check-in ornaments.",
      },
      {
        src: "/media/starlight/bg-glass-conservatory.jpg",
        caption: "Glass conservatory venue atmosphere theme for live LED projections.",
      },
    ],
    problem:
      "Event check-in tools stop at a spreadsheet: guests scan a QR code at the door and nothing happens in the room.",
    highlights: [
      "Built solo: guests scan tokenized QR links on phones, lighting up real-time stars on a Three.js stage display (Milky Way, Christmas tree, drone text morph, raffle).",
      "Scheduled to power check-in and the live stage show for a 60-guest year-end event on December 18, 2026.",
      "Isolated each event behind room codes, tokenized links, host PIN, Google admin login, guest caps, and expiry.",
      "Tested Firestore security rules in CI against the Firebase emulator.",
      "Built host console with CSV/Excel import/export, walk-in check-in, printable QR posters, and synced multi-screen prize draws.",
    ],
    verification: [
      "Scheduled (upcoming): chosen for a 60-guest year-end event on Dec 18, 2026.",
      "Admin room management (caps, expiry, close/delete) is in place as groundwork; Stripe billing is not yet implemented.",
    ],
  },
  {
    slug: "codexperts",
    title: "codeXperts Platform",
    year: "2026",
    subtitle: "Official Coding Club Portal (200+ Members)",
    tagline:
      "Led a 6-person, 6-week Agile sprint for Seneca & York's coding club with Monaco editor, Judge0 runner, and 4-tier Supabase RLS.",
    period: "2026 - Present",
    role: "PM & Full-Stack Developer",
    teamContext: "6-person student team (200+ club members)",
    statusNote: "Live at codexperts.ca | Gemini AI code review in progress",
    accentKey: "codexperts",
    brandName: "Club Crimson",
    brandHexLight: "#B80F0A",
    brandHexDark: "#F87171",
    theme: {
      pageBg: "#F5E9E8",
      pageSurface: "#EBD8D6",
      pageSurfaceSubtle: "#E0C7C4",
      pageInk: "#261212",
      pageInkSecondary: "#5C3838",
      pageInkMuted: "#7A5555",
      pageBorder: "#DFC5C3",
      pageBorderStrong: "#CAA4A1",
      pageAccent: "#B80F0A",
      pageAccentSoft: "#F3D9D7",
      pageAccentBorder: "#E5B4B0",
      pageAccentOn: "#FFFFFF",
      pageGlow: "rgba(184, 15, 10, 0.13)",
      isDark: false,
    },
    featured: false,
    category: "project",
    capabilities: ["collab", "systems", "interactive"],
    lensOrder: { collab: 1, systems: 5, civic: 8, interactive: 4, ai: 6 },
    lensLine: {
      all: "Online coding hub for 200+ college students to write, run, and share solutions together.",
      ai: "Adding AI code feedback that only unlocks after a student's code passes starter tests (in progress).",
      civic: "Built an accessible peer learning hub serving 200+ Seneca and York students.",
      collab: "Managed a six-person student team across a six-week sprint from design mockup to live launch.",
      systems: "Separates public visitors, members, executives, and admins with strict database permissions.",
      interactive: "In-browser code editor that runs six programming languages right on the page.",
    },
    stack: ["Next.js", "Supabase (RLS)", "FastAPI", "Monaco Editor", "Judge0", "Figma"],
    links: {
      live: "https://codexperts.ca",
      github: "https://github.com/codexperts2024/codexperts-web",
    },
    coverImage: "/media/codexperts/hero.jpg",
    gallery: [
      {
        src: "/media/codexperts/demo_w3.gif",
        caption: "Interactive code workspace and problem portal walkthrough.",
      },
      {
        src: "/media/codexperts/demo_w5.gif",
        caption: "Community problem submissions and member workflow.",
      },
    ],
    problem:
      "Students in the 200+ member codeXperts club practiced algorithms alone without a shared campus hub to post solutions, run code, and review peers.",
    highlights: [
      "Led a 6-person, 6-week Agile sprint as PM and full-stack developer across Next.js, Supabase, and FastAPI.",
      "Integrated Monaco editor and Judge0 code execution across 6 programming languages.",
      "Designed a 4-tier RBAC model enforced via Supabase Row-Level Security.",
      "Started a Gemini AI code review flow gated behind passing sample test cases (currently in progress).",
    ],
    verification: [
      "Live at codexperts.ca; Gemini AI code review feature is still in progress (not listed as completed).",
    ],
  },
  {
    slug: "jd-classifier",
    title: "JD Validity Classifier",
    year: "2025",
    subtitle: "1st Place, Seneca SEC 2025 Hackathon",
    tagline:
      "NLP + rule-based classifier detecting invalid job postings under Ontario's 2026 pay-transparency rules (~78% Random Forest accuracy).",
    period: "Nov 2025",
    role: "Team Lead & ML Engineer",
    teamContext: "3-person team (1st Place Winner)",
    statusNote: "1st Place Winner | Seneca Software Engineering Competition 2025",
    accentKey: "jd-classifier",
    brandName: "Winner Emerald",
    brandHexLight: "#047857",
    brandHexDark: "#34D399",
    theme: {
      pageBg: "#E4EFE9",
      pageSurface: "#D3E4DB",
      pageSurfaceSubtle: "#C2D8CC",
      pageInk: "#11291E",
      pageInkSecondary: "#375447",
      pageInkMuted: "#527063",
      pageBorder: "#BDD5C8",
      pageBorderStrong: "#9CC0AD",
      pageAccent: "#096446",
      pageAccentSoft: "#CEE6DA",
      pageAccentBorder: "#A3D1BA",
      pageAccentOn: "#FFFFFF",
      pageGlow: "rgba(9, 100, 70, 0.14)",
      isDark: false,
    },
    featured: false,
    category: "hackathon",
    eventLabel: "Seneca SEC 2025 · 1st Place",
    capabilities: ["ai", "collab"],
    lensOrder: { ai: 3, civic: 3, collab: 4, systems: 6, interactive: 8 },
    lensLine: {
      all: "1st-place hackathon tool that spots misleading Ontario job ads before applicants waste time.",
      ai: "Combines legal rule checks with machine learning to score job-post honesty (~78% test accuracy).",
      civic: "Helps Ontario job seekers spot misleading or non-compliant job postings early.",
      collab: "Led a three-person team connecting the automated scoring engine to a simple web checker.",
      systems: "Flags illegal $50K salary ranges and missing AI-hiring disclosures in real time.",
      interactive: "Paste any job posting for an instant compliance verdict and transparency score.",
    },
    stack: ["Python", "scikit-learn", "TF-IDF", "FastAPI", "Regex"],
    links: {
      github: "https://github.com/minsikpaul92/SEC2025-1st-JobPostingValidityChecker",
    },
    coverImage: "/media/jd-classifier/cover.jpg",
    problem:
      "Ontario's 2026 pay-transparency rules prohibit misleading salary bands (> $50K spread), missing AI-use disclosures, and 'Canadian experience' barriers in job ads.",
    highlights: [
      "Won 1st Place leading a 3-person team at Seneca Software Engineering Competition (Nov 2025).",
      "Extracted regex rule features (pay spread >$50K, AI disclosure, employment type, Canadian experience) for a scikit-learn Logistic Regression classifier.",
      "Co-built a Random Forest transparency-scoring model on TF-IDF + numeric features (~78% held-out test accuracy) served via FastAPI.",
    ],
    verification: [
      "1st Place confirmed at Seneca SEC Hackathon (Nov 2025); ~78% accuracy measured on held-out test set.",
    ],
  },
  {
    slug: "openphotocleaner",
    title: "OpenPhotoCleaner",
    year: "2026",
    subtitle: "Native Apple Photo Triage (iPhone, iPad, Mac)",
    tagline:
      "Zero-dependency SwiftUI & PhotoKit app: swipe on iPhone or triage by arrow keys on Mac, 100% on-device.",
    period: "Nov 2026",
    role: "Solo Creator & Apple Developer",
    teamContext: "Solo build",
    statusNote: "Pre-launch (awaiting Apple Developer iCloud sync & App Store release)",
    accentKey: "openphotocleaner",
    brandName: "PhotoKit Sky",
    brandHexLight: "#0284C7",
    brandHexDark: "#38BDF8",
    theme: {
      pageBg: "#E5E9EC",
      pageSurface: "#D7DDE2",
      pageSurfaceSubtle: "#C9D1D8",
      pageInk: "#141D26",
      pageInkSecondary: "#414E5C",
      pageInkMuted: "#5F6E7D",
      pageBorder: "#C6CFD7",
      pageBorderStrong: "#A8B5C1",
      pageAccent: "#0284C7",
      pageAccentSoft: "#D5E6F2",
      pageAccentBorder: "#A8CEE6",
      pageAccentOn: "#FFFFFF",
      pageGlow: "rgba(2, 132, 199, 0.14)",
      isDark: false,
    },
    featured: false,
    category: "project",
    capabilities: ["systems", "interactive"],
    lensOrder: { interactive: 5, systems: 7, civic: 10, collab: 10, ai: 11 },
    lensLine: {
      all: "Clean photo organizer for iPhone, iPad, and Mac with zero ads, subscriptions, or cloud uploads.",
      ai: "Runs 100% on your own Apple device so private photos never leave your phone or Mac.",
      civic: "Built for full accessibility with VoiceOver actions, large touch targets, and Reduce Motion.",
      collab: "Built for everyone with VoiceOver screen-reader actions, Reduce Motion, and English/Korean support.",
      systems: "Sends deleted shots safely to Apple Recently Deleted with multi-step undo.",
      interactive: "Swipe through photos on iPhone or sort hands-free with arrow keys on Mac.",
    },
    stack: ["Swift", "SwiftUI", "PhotoKit", "iOS / iPadOS / macOS"],
    links: {
      github: "https://github.com/minsikpaul92/OpenPhotoCleaner",
    },
    coverImage: "/media/openphotocleaner/cover-macbook.jpg",
    problem:
      "Cleaning thousands of cluttered photos on phone and Mac is slow, and most cleaner apps demand subscriptions or cloud permissions.",
    highlights: [
      "Built natively in SwiftUI and PhotoKit for iPhone, iPad, and Mac with zero third-party dependencies, ads, or analytics.",
      "Runs Mac photo sorting completely from keyboard arrow keys (delete, keep, or file into album) and swipe gestures on iPhone.",
      "Completed VoiceOver actions, 44pt targets, Reduce Motion, haptics, EN/KO localization, and unit tests.",
    ],
    verification: [
      "Pre-launch: source open on GitHub; App Store publish and iCloud sync await Apple Developer enrollment.",
    ],
  },
  {
    slug: "figureout",
    title: "FigureOut",
    year: "2026",
    subtitle: "Mobile Action Puzzle Game (Endless Mode & Audio)",
    tagline:
      "Owned Endless mode difficulty curve, fixed double-tick timer bugs, and produced adaptive ElevenLabs audio in a 40-member team.",
    period: "Sep 2025 - Present",
    role: "Gameplay & Audio Engineer",
    teamContext: "Sunny Innovation Lab (40-member community)",
    statusNote: "Pre-launch final polish (stage QA in progress)",
    accentKey: "figureout",
    brandName: "Arcade Amber",
    brandHexLight: "#D97706",
    brandHexDark: "#FBBF24",
    theme: {
      pageBg: "#E4E0D3",
      pageSurface: "#D8D2C2",
      pageSurfaceSubtle: "#CBC4B0",
      pageInk: "#231D16",
      pageInkSecondary: "#544A3D",
      pageInkMuted: "#706556",
      pageBorder: "#C7C0AE",
      pageBorderStrong: "#AFA690",
      pageAccent: "#C94624",
      pageAccentSoft: "#EEDBD1",
      pageAccentBorder: "#DEBAA8",
      pageAccentOn: "#FFFFFF",
      pageGlow: "rgba(237, 97, 61, 0.16)",
      isDark: false,
    },
    featured: false,
    category: "project",
    capabilities: ["collab", "interactive"],
    lensOrder: { interactive: 6, collab: 5, civic: 12, ai: 5, systems: 8 },
    lensLine: {
      all: "Fast-paced mobile puzzle game where I designed Endless mode pacing and reactive sound.",
      ai: "Created shape sound effects and tempo-matching background tracks with ElevenLabs audio.",
      civic: "Respects device silent-mode preferences cleanly during mobile gameplay.",
      collab: "Shipped gameplay updates alongside designers and engineers in a 40-member game studio community.",
      systems: "Tracked down a double-speed timer bug and documented clean iPhone release build steps.",
      interactive: "Speeds up rounds and unlocks new twists earlier so Endless runs stay exciting.",
    },
    stack: ["Flutter", "Dart", "Flame Engine", "ElevenLabs", "Figma"],
    links: {
      github: "https://github.com/minsikpaul92/Figurepout-ShapeRush",
    },
    coverImage: "/media/figureout/cover.jpg",
    problem:
      "Endless mode felt flat and suffered from a timer bug that drained twice per second while lacking responsive audio feedback.",
    highlights: [
      "Owned Endless mode: tuned dynamic difficulty curves with shortening attack timers and earlier gimmick unlocks, and fixed a 2x/sec timer drain bug.",
      "Produced shape SFX and stage/endless music with ElevenLabs, respecting iOS/Android silent modes and pausing during ads.",
      "Synced HUD, menus, and popups with Figma and documented iOS release build-number rules for the team.",
    ],
    verification: [
      "Pre-launch: currently in final stage authoring and QA polish (not yet published to app stores).",
    ],
  },
  {
    slug: "quietly",
    title: "Quietly",
    year: "2026",
    subtitle: "Agentic AI Friend Matching (McGill Hackathon)",
    tagline:
      "Adaptive Gemini conversation agent synthesizing dialogue into structured compatibility personas inside a 24-hour sprint.",
    period: "Feb 2026",
    role: "AI & Full-Stack Developer",
    teamContext: "McWiCS 2026 Hackathon Team",
    statusNote: "Shipped in 24h sprint | McGill McWiCS 2026",
    accentKey: "quietly",
    brandName: "Persona Violet",
    brandHexLight: "#6D28D9",
    brandHexDark: "#A78BFA",
    theme: {
      pageBg: "#EFEBF8",
      pageSurface: "#E2DBF3",
      pageSurfaceSubtle: "#D4CAEC",
      pageInk: "#1F1636",
      pageInkSecondary: "#4D3F70",
      pageInkMuted: "#6B5C8E",
      pageBorder: "#D0C5EB",
      pageBorderStrong: "#B6A6DF",
      pageAccent: "#6D28D9",
      pageAccentSoft: "#E3D9F9",
      pageAccentBorder: "#C6B4F2",
      pageAccentOn: "#FFFFFF",
      pageGlow: "rgba(109, 40, 217, 0.14)",
      isDark: false,
    },
    featured: false,
    category: "hackathon",
    eventLabel: "McGill McWiCS 2026",
    capabilities: ["ai", "collab", "interactive"],
    lensOrder: { ai: 4, interactive: 7, civic: 6, collab: 8, systems: 9 },
    lensLine: {
      all: "24-hour McGill hackathon app that matches friends through natural AI chat instead of boring quizzes.",
      ai: "Generates follow-up questions live from each reply instead of reading from a fixed script.",
      civic: "Tackles campus isolation by helping quieter students connect naturally.",
      collab: "Built and launched the full app with teammates from idea to working demo in 24 hours.",
      systems: "Saves each person's chat-built personality profile cleanly in a cloud database.",
      interactive: "Feels like a real conversation that quietly builds your friend match profile.",
    },
    stack: ["TypeScript", "React", "Gemini API", "MongoDB", "Vercel"],
    links: {
      live: "https://mc-wi-cs-2026-teamcode-x.vercel.app",
      github: "https://github.com/minsikpaul92/McGill-WiCS2026-Quietly",
    },
    coverImage: "/media/quietly/cover.jpg",
    problem:
      "Static friend-matching quizzes feel mechanical and fail to capture nuance in how people actually talk.",
    highlights: [
      "Architected an adaptive Gemini dialogue pipeline where follow-up questions branch dynamically from user replies.",
      "Synthesized conversation history into structured MongoDB persona profiles for compatibility matching inside a 24-hour sprint.",
    ],
    verification: [
      "Built and shipped during McGill McWiCS 2026 24-hour hackathon.",
    ],
  },
  {
    slug: "safespot",
    title: "SafeSpot Toronto",
    year: "2026",
    subtitle: "Urban Heat Risk Map (Seneca Hackathon Finalist)",
    tagline:
      "Leaflet + ArcGIS heat-island polygon map combining GPS checks with live Raspberry Pi sensors to guide users to cooling centers.",
    period: "May 2026",
    role: "Frontend Developer & Repo Owner",
    teamContext: "5-person team (Hackathon Finalist)",
    statusNote: "Hackathon Finalist | Live on Vercel",
    accentKey: "safespot",
    brandName: "Heat Terracotta",
    brandHexLight: "#C2410C",
    brandHexDark: "#FB923C",
    theme: {
      pageBg: "#23120D",
      pageSurface: "#331B14",
      pageSurfaceSubtle: "#44251C",
      pageInk: "#FFF7F2",
      pageInkSecondary: "#E2C2B5",
      pageInkMuted: "#BA9586",
      pageBorder: "#4D2B20",
      pageBorderStrong: "#6D3E2F",
      pageAccent: "#FB923C",
      pageAccentSoft: "#3A1F15",
      pageAccentBorder: "#6B3826",
      pageAccentOn: "#1E0E09",
      pageGlow: "rgba(251, 146, 60, 0.18)",
      isDark: true,
    },
    featured: false,
    category: "hackathon",
    eventLabel: "Seneca Hackathon 2026 · Finalist",
    capabilities: ["civic", "collab", "interactive"],
    lensOrder: { civic: 2, interactive: 8, collab: 9, systems: 10, ai: 9 },
    lensLine: {
      all: "Hackathon finalist heat-safety map guiding Toronto residents to the nearest public cooling center.",
      ai: "Checks your live location against hot-zone map layers and real-time temperature sensors.",
      civic: "Guides Toronto residents out of dangerous urban heat zones to the nearest public cooling center.",
      collab: "Built the interactive city map and reviewed teammates' code across a five-person team.",
      systems: "Combines city heat maps, public cooling center data, and live Raspberry Pi sensor readings.",
      interactive: "Color-coded heat alerts with quick directions to the closest cool indoor space.",
    },
    stack: ["Next.js", "Leaflet.js", "ArcGIS REST API", "City of Toronto Open Data", "Raspberry Pi"],
    links: {
      live: "https://safe-spot-seneca-hackathon.vercel.app",
      github: "https://github.com/minsikpaul92/SenecaHackathon2026-SafeSpot",
    },
    coverImage: "/media/safespot/cover.png",
    problem:
      "During extreme urban heatwaves, residents often do not know if their block is a severe heat island or where the nearest public cooling center sits.",
    highlights: [
      "Built the Next.js + Leaflet.js map and merged teammates' pull requests as repo owner on a 5-person team.",
      "Loaded ArcGIS surface-temperature polygons and City of Toronto Open Data cooling centers as GeoJSON.",
      "Combined user GPS checks with live Raspberry Pi sensor telemetry to show tiered alerts and nearest safe space directions.",
    ],
    verification: [
      "Finalist at Seneca Polytechnic Hackathon 2026 (Theme 3: Community Energy, Equity and Sustainability).",
    ],
  },
  {
    slug: "venusta",
    title: "Venusta Studio Platform",
    year: "2026",
    subtitle: "Reusable Astro + Cloudflare Local Web Builder",
    tagline:
      "Template-driven Astro and Cloudflare Workers build pipeline with automated SEO and answer-engine optimization (AEO) schema.",
    period: "Nov 2026 - Present",
    role: "Creator & Systems Builder",
    teamContext: "Personal engineering platform",
    statusNote: "Active web platform | Reusable Astro + Workers recipes",
    accentKey: "venusta",
    brandName: "Editorial Slate",
    brandHexLight: "#334155",
    brandHexDark: "#94A3B8",
    theme: {
      pageBg: "#141312",
      pageSurface: "#211F1D",
      pageSurfaceSubtle: "#2E2B28",
      pageInk: "#FFFAF0",
      pageInkSecondary: "#D4CDC2",
      pageInkMuted: "#A39B8F",
      pageBorder: "#34312E",
      pageBorderStrong: "#4E4944",
      pageAccent: "#E5A93C",
      pageAccentSoft: "#292318",
      pageAccentBorder: "#594827",
      pageAccentOn: "#1A1408",
      pageGlow: "rgba(229, 169, 60, 0.18)",
      isDark: true,
    },
    featured: false,
    category: "project",
    capabilities: ["systems", "interactive"],
    lensOrder: { systems: 11, interactive: 9, civic: 11, ai: 10, collab: 11 },
    lensLine: {
      all: "Reusable web-building engine for launching fast, search-friendly local business websites.",
      ai: "Automatically structures site data so Google and AI assistants read business info accurately.",
      civic: "Helps neighborhood small businesses stay discoverable online without bloated agency retainers.",
      collab: "Uses a repeatable template library and multi-screen quality checks for consistent launches.",
      systems: "Modular static templates hosted on Cloudflare's global network for near-instant load times.",
      interactive: "Crisp, lightweight pages built for smooth browsing on phones and desktops.",
    },
    stack: ["Astro", "Cloudflare Workers", "TypeScript", "SEO / JSON-LD", "Tailwind CSS"],
    links: {
      live: "https://venustastudio.ca",
    },
    coverImage: "/media/venusta/cover.png",
    gallery: [],
    problem:
      "Standardizing fast, search-visible websites requires a repeatable build system instead of starting every template from scratch.",
    highlights: [
      "Built the studio platform in Astro and Cloudflare Workers with a reusable recipe/template structure.",
      "Implemented structured SEO and answer-engine optimization (AEO) JSON-LD pipelines with multi-viewport QA checks.",
    ],
    verification: [
      "Platform site live on Cloudflare Workers; framed strictly around the engineering template system.",
    ],
  },
];

export const ALL_PROJECTS_MAP: Record<string, ProjectItem> = Object.fromEntries(
  ALL_PROJECTS.map((p) => [p.slug, p])
);
