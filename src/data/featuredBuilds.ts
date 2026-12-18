import type { StickerId } from "@/types/assets";
import type { LabelAccent } from "@/components/typography/EditorialLabel";

export interface FeaturedBuildItem {
  id: string;
  number: string;
  name: string;
  category: string;
  statusLabel: string;
  purpose: string;
  contribution: string;
  processNodes: string[];
  accent: LabelAccent;
  bgTint: string;
  stickerId: StickerId;
  annotation: string;
  isPrivate?: boolean;
  privateNotice?: string;
  githubUrl?: string;
  caseStudyHref?: string;
  liveUrl?: string;
}

export const FEATURED_BUILDS_HEADER = {
  sectionLabel: "HOW I BUILD — 004",
  sectionTitle: "FEATURED BUILDS.",
  subtitle:
    "A curated look at the systems, architectures, and AI workflows I've built or am actively designing — focused on how data and decisions move end to end.",
  annotation: "systems & process",
} as const;

export const FEATURED_BUILDS: FeaturedBuildItem[] = [
  {
    id: "resq",
    number: "01",
    name: "RESQ — Emergency Response Coordination System",
    category: "Hackathon-Winning Platform",
    statusLabel: "PRIVATE PROJECT — DETAILS AVAILABLE ON REQUEST",
    purpose:
      "Connects emergency response crews, hospitals, and dispatchers through real-time coordination, hospital matching, and concurrency-safe bed reservations.",
    contribution:
      "Built the FastAPI + PostgreSQL concurrency-safe bed reservation backend, Socket.IO real-time coordination and live tracking flows, and Groq AI-assisted clinical handovers.",
    processNodes: [
      "Emergency Request",
      "Crew Coordination",
      "Hospital Matching",
      "Bed Reservation",
      "AI Clinical Handover",
      "Live Tracking",
    ],
    accent: "coral",
    bgTint: "rgba(237, 102, 91, 0.06)",
    stickerId: "red-lightning-bolt",
    annotation: "Cryptora’26 Winner",
    isPrivate: true,
    privateNotice: "PRIVATE PROJECT — DETAILS AVAILABLE ON REQUEST",
    caseStudyHref: "/projects/resq-emergency-coordination",
  },
  {
    id: "coffee-cup-ai",
    number: "02",
    name: "Coffee Cup AI",
    category: "Open-Source Linux AI Panel (A-Zquare)",
    statusLabel: "OPEN-SOURCE CONTRIBUTION NEEDED · MIT",
    purpose:
      "Opening a browser tab while coding breaks your flow — Coffee AI fixes that with a memory-optimized Linux desktop panel (Ctrl+Alt+C) powered by free-tier BYOK models, long-term SQLite memory, and built-in MCP tools.",
    contribution:
      "Built under the A-Zquare organization with Python 3.10+, GTK4/Libadwaita, GNOME 42–47 extension + tray support, SQLite WAL + FTS5 memory, File Manager & Web Search MCP tools, and secret masking. Open-source contributors are welcome!",
    processNodes: [
      "Ctrl+Alt+C Shortcut",
      "GTK4 / Libadwaita Panel",
      "Application Services",
      "Groq / Gemini / NIM + MCP",
      "SQLite WAL + FTS5 Memory",
    ],
    accent: "orange",
    bgTint: "rgba(255, 173, 115, 0.08)",
    stickerId: "coffee-cup",
    annotation: "contributions welcome ☕",
    githubUrl: "https://github.com/A-Zquare/Coffee_Cup_Ai",
  },
  {
    id: "new-chatting-app-hld",
    number: "03",
    name: "Chatting App — HLD Project",
    category: "System Design Study",
    statusLabel: "HLD / SYSTEM DESIGN EXPLORATION",
    purpose:
      "High-level system-design repository exploring how real-time messaging architecture separates authentication, conversation routing, delivery, persistence, and notifications.",
    contribution:
      "Repository created as an active HLD study mapping service boundaries and real-time messaging flow (README currently in early stage).",
    processNodes: [
      "User",
      "Authentication",
      "Conversation Service",
      "Message Delivery",
      "Persistence",
      "Notifications",
    ],
    accent: "yellow",
    bgTint: "rgba(245, 219, 121, 0.08)",
    stickerId: "speech-bubble",
    annotation: "HLD exploration",
    githubUrl: "https://github.com/Adithyenkandasamy/Chatting_APP_HLD",
  },
  {
    id: "url-shortener-hld",
    number: "04",
    name: "URL Shortener — Scalable Distributed Backend",
    category: "Distributed Backend",
    statusLabel: "COMPLETED",
    purpose:
      "Asynchronous, horizontally scalable URL shortener engineered with Clean Architecture, SOLID principles, Redis caching, and Kubernetes HPA manifests.",
    contribution:
      "Built the FastAPI + SQLAlchemy Async service with PostgreSQL 16, Redis 7 cache-aside & negative caching, rate limiting, a separate Redis Streams analytics worker, Docker Compose, Nginx, GitHub Actions, Swagger docs, and load testing.",
    processNodes: [
      "Client",
      "Nginx Load Balancer",
      "FastAPI API",
      "Redis/PostgreSQL",
      "Analytics Worker",
    ],
    accent: "cobalt",
    bgTint: "rgba(75, 105, 240, 0.06)",
    stickerId: "redis",
    annotation: "cache-aside + streams",
    githubUrl: "https://github.com/Adithyenkandasamy/Url_Shortner_HLD",
    caseStudyHref: "/projects/url-shortener-hld",
  },
  {
    id: "social-media-platform-hld",
    number: "05",
    name: "Social Media Platform HLD",
    category: "Modular-Monolith Architecture",
    statusLabel: "ARCHITECTURE & BACKEND SYSTEM",
    purpose:
      "Developer-focused social networking platform structured as a modular monolith across API, service, repository, domain, and infrastructure layers.",
    contribution:
      "Architected the FastAPI + Next.js TypeScript + Tailwind system with PostgreSQL, Redis, Docker Compose, refresh-token rotation, CSRF protection, rate limiting, developer profiles, posts, showcases, and media storage.",
    processNodes: [
      "Client",
      "Next.js Frontend",
      "FastAPI API",
      "Services",
      "PostgreSQL/Redis",
    ],
    accent: "sage",
    bgTint: "rgba(169, 185, 154, 0.09)",
    stickerId: "nextjs",
    annotation: "modular monolith",
    githubUrl: "https://github.com/Adithyenkandasamy/Social_Media_Platform_HLD",
    caseStudyHref: "/projects/social-media-platform-hld",
  },
];
