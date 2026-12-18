import type { StickerId } from "@/types/assets";
import type { LabelAccent } from "@/components/typography/EditorialLabel";

export type ProjectCategory =
  | "Full Stack"
  | "AI / ML"
  | "Backend"
  | "Developer Tools"
  | "Experimental";

export type ProjectStatus = "Completed" | "Prototype" | "In Progress" | "Draft";

export interface ProjectScreenshot {
  src?: string;
  alt: string;
  caption: string;
  device?: "browser" | "mobile" | "terminal";
}

export interface ProjectArchitecture {
  summary: string;
  layers: { label: string; detail: string }[];
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectTechGroup {
  group: string;
  items: { name: string; stickerId?: StickerId }[];
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  contributions: string[];
  category: ProjectCategory;
  technologies: ProjectTechGroup[];
  status: ProjectStatus;
  featured: boolean;
  published: boolean;
  accentColor: LabelAccent;
  mockupDevice: "browser" | "mobile" | "terminal";
  stickerId: StickerId;
  thumbnail?: string;
  screenshots: ProjectScreenshot[];
  architecture?: ProjectArchitecture;
  features: ProjectFeature[];
  learnings?: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export const PROJECTS_HEADER = {
  sectionLabel: "SELECTED WORKS — 003",
  sectionTitle: "IDEAS MADE REAL.",
  subtitle:
    "A collection of things I've built, problems I've explored, and ideas I've turned into working products.",
  annotation: "A FEW THINGS I'VE BEEN BUILDING →",
} as const;

export const PROJECTS: Project[] = [
  {
    id: "resq-emergency-coordination",
    slug: "resq-emergency-coordination",
    name: "RESQ — Emergency Response Coordination System",
    tagline: "Real-time coordination linking response crews, hospitals, and dispatchers.",
    description:
      "Hackathon-winning emergency coordination platform connecting response crews, hospitals, and dispatchers with live tracking, hospital matching, concurrency-safe bed reservations, and AI-assisted clinical handovers.",
    problem:
      "Emergency response teams and hospital dispatchers often rely on fragmented phone updates, causing delays in hospital matching and uncertainty around live bed availability.",
    solution:
      "Built a full-stack real-time coordination platform with Socket.IO live tracking, PostgreSQL-backed concurrency-safe bed reservations, hospital matching, and Groq AI-assisted clinical handovers.",
    contributions: [
      "Built the FastAPI backend with concurrency-safe PostgreSQL bed reservation flows.",
      "Implemented real-time dispatcher, crew, and hospital synchronization over Socket.IO.",
      "Integrated Groq AI for structured clinical handover summaries.",
    ],
    category: "Full Stack",
    technologies: [
      {
        group: "Backend & Realtime",
        items: [
          { name: "FastAPI", stickerId: "fastapi" },
          { name: "PostgreSQL", stickerId: "postgresql" },
          { name: "Socket.IO" },
        ],
      },
      {
        group: "Frontend & AI",
        items: [
          { name: "React", stickerId: "react" },
          { name: "Groq AI", stickerId: "gemini" },
        ],
      },
    ],
    status: "Completed",
    featured: false,
    published: true,
    accentColor: "coral",
    mockupDevice: "browser",
    stickerId: "red-lightning-bolt",
    screenshots: [
      {
        alt: "RESQ Emergency Response Coordination dashboard preview",
        caption: "Hospital matching & live coordination view (screenshot slot)",
        device: "browser",
      },
    ],
    architecture: {
      summary:
        "Real-time emergency dispatch pipeline connecting field crews, hospital capacity state, and AI clinical handover generation.",
      layers: [
        { label: "Field & Dispatch", detail: "React crew and dispatcher coordination views" },
        { label: "Live Sync", detail: "Socket.IO real-time tracking & status events" },
        { label: "Reservations", detail: "FastAPI + PostgreSQL concurrency-safe bed locking" },
        { label: "AI Handover", detail: "Groq AI clinical handover summarization" },
      ],
    },
    features: [
      {
        title: "Concurrency-Safe Bed Reservations",
        description: "Prevents double-booking hospital beds during simultaneous emergency dispatches.",
      },
      {
        title: "AI-Assisted Clinical Handovers",
        description: "Generates structured patient handover context using Groq AI.",
      },
    ],
  },
  {
    id: "url-shortener-hld",
    slug: "url-shortener-hld",
    name: "URL Shortener",
    tagline: "Asynchronous, horizontally scalable URL shortener with Redis & Kubernetes.",
    description:
      "Asynchronous, horizontally scalable URL shortener built with FastAPI, PostgreSQL 16, SQLAlchemy Async, Redis 7, Docker, Kubernetes, and Nginx following Clean Architecture and SOLID principles.",
    problem:
      "High-read URL redirection workloads require low-latency caching, protection against repeated missing-key lookups, rate limiting, and decoupled click analytics.",
    solution:
      "Implemented Clean Architecture with Redis cache-aside lookups, negative caching, rate limiting, Redis Streams analytics with a separate analytics worker, Kubernetes HPA manifests, and Docker Compose.",
    contributions: [
      "Designed the Clean Architecture FastAPI + SQLAlchemy Async service with PostgreSQL 16.",
      "Implemented Redis 7 cache-aside, negative caching, rate limiting, and Redis Streams analytics worker.",
      "Added Kubernetes HPA manifests, health probes, Nginx config, Docker Compose, GitHub Actions, and load tests.",
    ],
    category: "Backend",
    technologies: [
      {
        group: "Backend & Data",
        items: [
          { name: "FastAPI", stickerId: "fastapi" },
          { name: "PostgreSQL 16", stickerId: "postgresql" },
          { name: "Redis 7", stickerId: "redis" },
          { name: "SQLAlchemy Async" },
        ],
      },
      {
        group: "Infra & DevOps",
        items: [
          { name: "Docker", stickerId: "docker" },
          { name: "Kubernetes", stickerId: "kubernetes" },
          { name: "Nginx" },
        ],
      },
    ],
    status: "Completed",
    featured: true,
    published: true,
    accentColor: "cobalt",
    mockupDevice: "terminal",
    stickerId: "redis",
    screenshots: [
      {
        alt: "URL Shortener HLD architecture and API preview",
        caption: "Clean Architecture + Redis Streams worker (screenshot slot)",
        device: "terminal",
      },
    ],
    architecture: {
      summary:
        "Nginx-fronted async FastAPI service backed by Redis 7 cache-aside/rate-limiting, PostgreSQL 16, and a decoupled Redis Streams analytics worker.",
      layers: [
        { label: "Edge & Scaling", detail: "Nginx reverse proxy + Kubernetes HPA manifests" },
        { label: "API Service", detail: "FastAPI + SQLAlchemy Async (Clean Architecture)" },
        { label: "Cache & Limits", detail: "Redis 7 cache-aside, negative caching & rate limiting" },
        { label: "Analytics", detail: "Redis Streams + separate analytics worker + PostgreSQL 16" },
      ],
    },
    features: [
      {
        title: "Cache-Aside & Negative Caching",
        description: "Reduces database reads for both hot short links and missing keys using Redis 7.",
      },
      {
        title: "Decoupled Streams Analytics",
        description: "Publishes click events to Redis Streams processed by a separate worker.",
      },
    ],
    githubUrl: "https://github.com/Adithyenkandasamy/Url_Shortner_HLD",
  },
  {
    id: "social-media-platform-hld",
    slug: "social-media-platform-hld",
    name: "Social Media Platform HLD",
    tagline: "Modular-monolith developer social platform with FastAPI, Next.js & Redis.",
    description:
      "Developer-focused social networking platform built with FastAPI, Next.js, TypeScript, Tailwind, PostgreSQL, Redis, and Docker Compose using a modular-monolith architecture.",
    problem:
      "Building a structured developer social platform requires clean domain boundaries, secure token rotation, CSRF protection, and media/profile management.",
    solution:
      "Architected a modular monolith across API, service, repository, domain, and infrastructure layers with refresh-token rotation, CSRF protection, rate limiting, profiles, posts, and media storage.",
    contributions: [
      "Structured the FastAPI modular-monolith backend (API, service, repository, domain, infrastructure layers).",
      "Implemented authentication flows with refresh-token rotation, CSRF protection, and Redis rate limiting.",
      "Built Next.js + TypeScript + Tailwind views for developer profiles, skills, experience, posts, and project showcases.",
    ],
    category: "Full Stack",
    technologies: [
      {
        group: "Backend & Data",
        items: [
          { name: "FastAPI", stickerId: "fastapi" },
          { name: "PostgreSQL", stickerId: "postgresql" },
          { name: "Redis", stickerId: "redis" },
          { name: "Docker", stickerId: "docker" },
        ],
      },
      {
        group: "Frontend",
        items: [
          { name: "Next.js", stickerId: "nextjs" },
          { name: "TypeScript", stickerId: "typescript" },
          { name: "Tailwind CSS" },
        ],
      },
    ],
    status: "Prototype",
    featured: true,
    published: true,
    accentColor: "orange",
    mockupDevice: "browser",
    stickerId: "nextjs",
    screenshots: [
      {
        alt: "Social Media Platform HLD architecture preview",
        caption: "Modular-monolith developer platform (screenshot slot)",
        device: "browser",
      },
    ],
    architecture: {
      summary:
        "Modular-monolith FastAPI backend and Next.js TypeScript frontend containerized with Docker Compose, PostgreSQL, and Redis.",
      layers: [
        { label: "Frontend", detail: "Next.js + TypeScript + Tailwind CSS UI" },
        { label: "Security", detail: "Refresh-token rotation, CSRF protection & rate limiting" },
        { label: "Modular Monolith", detail: "API, service, repository, domain & infrastructure layers" },
        { label: "Data & Media", detail: "PostgreSQL, Redis & media storage" },
      ],
    },
    features: [
      {
        title: "Layered Modular Monolith",
        description: "Separates API, service, repository, domain, and infrastructure responsibilities.",
      },
      {
        title: "Auth Hardening & Profiles",
        description: "Refresh-token rotation, CSRF protection, developer profiles, posts, and showcases.",
      },
    ],
    githubUrl: "https://github.com/Adithyenkandasamy/Social_Media_Platform_HLD",
  },
  {
    id: "oneforall-ai",
    slug: "oneforall-ai-inventory-intelligence",
    name: "OneForAll AI — Inventory Intelligence Service",
    tagline: "AI backend turning Google Sheets into a multi-tenant inventory assistant.",
    description:
      "AI backend that turns Google Sheets into an intelligent inventory assistant with natural-language queries, stock-risk detection, procurement insights, Supabase authentication, audit logs, and analysis history.",
    problem:
      "Teams managing inventory in spreadsheets lack fast natural-language querying, automated stock-risk detection, and multi-tenant auditability.",
    solution:
      "Built a FastAPI service connecting Google Sheets via MCP with Groq (Llama 3.3 70B), Supabase JWT authentication, audit logs, and persisted analysis history.",
    contributions: [
      "Engineered the FastAPI backend and Google Sheets MCP tool integration.",
      "Connected Groq Llama 3.3 70B for natural-language inventory queries and stock-risk insights.",
      "Implemented multi-tenant Supabase JWT authentication, audit logs, and analysis history.",
    ],
    category: "AI / ML",
    technologies: [
      {
        group: "AI & Protocol",
        items: [
          { name: "Groq", stickerId: "gemini" },
          { name: "Llama 3.3 70B" },
          { name: "Google Sheets MCP" },
        ],
      },
      {
        group: "Backend & Auth",
        items: [
          { name: "FastAPI", stickerId: "fastapi" },
          { name: "Python", stickerId: "python" },
          { name: "Supabase" },
          { name: "JWT" },
        ],
      },
    ],
    status: "Completed",
    featured: false,
    published: true,
    accentColor: "cobalt",
    mockupDevice: "terminal",
    stickerId: "fastapi",
    screenshots: [
      {
        alt: "OneForAll AI inventory query pipeline preview",
        caption: "Natural-language inventory & stock-risk analysis (screenshot slot)",
        device: "terminal",
      },
    ],
    architecture: {
      summary:
        "Multi-tenant FastAPI + MCP intelligence layer querying Google Sheets and persisting audited insights in Supabase.",
      layers: [
        { label: "Auth & Tenants", detail: "Supabase JWT verification & audit logging" },
        { label: "API Layer", detail: "FastAPI query & analysis endpoints" },
        { label: "Sheet Bridge", detail: "Google Sheets MCP data connector" },
        { label: "Intelligence", detail: "Groq Llama 3.3 70B risk & procurement analysis" },
      ],
    },
    features: [
      {
        title: "Natural-Language Inventory Queries",
        description: "Query live spreadsheet inventory and surface stock risks conversationally.",
      },
      {
        title: "Multi-Tenant Audit & History",
        description: "Supabase authentication with per-tenant audit logs and analysis history.",
      },
    ],
  },
  {
    id: "magizhcode-dsa",
    slug: "magizhcode-dsa-platform",
    name: "MagizhCode — DSA Learning Platform",
    tagline: "Interactive DSA roadmaps, progress tracking, and Python execution tracing.",
    description:
      "DSA learning platform with structured roadmaps, progress tracking, and interactive code visualization powered by a Python execution engine using AST validation and sys.settrace.",
    problem:
      "Learners studying data structures and algorithms often struggle to visualize how Python code executes step by step inside memory.",
    solution:
      "Built a full-stack learning platform with FastAPI, React, TypeScript, and SQLAlchemy featuring a Python execution tracer built on AST validation and sys.settrace.",
    contributions: [
      "Built the Python execution tracing engine using AST validation and sys.settrace.",
      "Designed FastAPI endpoints and SQLAlchemy models for roadmaps and progress tracking.",
      "Developed interactive React + TypeScript visualization views.",
    ],
    category: "Developer Tools",
    technologies: [
      {
        group: "Backend & Engine",
        items: [
          { name: "FastAPI", stickerId: "fastapi" },
          { name: "Python", stickerId: "python" },
          { name: "SQLAlchemy" },
        ],
      },
      {
        group: "Frontend",
        items: [
          { name: "React", stickerId: "react" },
          { name: "TypeScript", stickerId: "typescript" },
        ],
      },
    ],
    status: "Completed",
    featured: false,
    published: true,
    accentColor: "orange",
    mockupDevice: "browser",
    stickerId: "python",
    screenshots: [
      {
        alt: "MagizhCode DSA execution visualizer preview",
        caption: "AST validation & sys.settrace step visualizer (screenshot slot)",
        device: "browser",
      },
    ],
    architecture: {
      summary:
        "Safe Python AST validation and sys.settrace execution tracer paired with React + TypeScript step-by-step visualization.",
      layers: [
        { label: "UI & Roadmaps", detail: "React + TypeScript interactive code visualizer" },
        { label: "API & Progress", detail: "FastAPI + SQLAlchemy roadmap tracking" },
        { label: "Safety Check", detail: "Python AST static validation before execution" },
        { label: "Dynamic Tracer", detail: "sys.settrace step-by-step state capture" },
      ],
    },
    features: [
      {
        title: "Dynamic Execution Tracing",
        description: "Captures line-by-line variable and call-stack state via sys.settrace.",
      },
      {
        title: "Roadmaps & Progress Tracking",
        description: "Structured DSA tracks backed by SQLAlchemy persistence.",
      },
    ],
  },
  {
    id: "medicare-ai",
    slug: "medicare-ai-mediguide",
    name: "MediCareAI / MediGuide AI",
    tagline: "AI medical assistant prototype with Redis rate limiting & Calendar integration.",
    description:
      "AI medical assistant prototype featuring conversational analysis powered by Gemini, MongoDB storage, Redis rate limiting, and Google Calendar integration.",
    problem:
      "Exploring how conversational AI prototypes can organize health-related queries and appointment scheduling while enforcing API rate limits.",
    solution:
      "Prototyped a FastAPI and React assistant integrating Gemini for conversational analysis, MongoDB for persistence, Redis for rate limiting, and Google Calendar.",
    contributions: [
      "Built the FastAPI backend integrating Gemini conversational analysis and MongoDB.",
      "Added Redis-backed rate limiting and Google Calendar scheduling integration.",
    ],
    category: "AI / ML",
    technologies: [
      {
        group: "Backend & Data",
        items: [
          { name: "FastAPI", stickerId: "fastapi" },
          { name: "MongoDB", stickerId: "mongodb" },
          { name: "Redis", stickerId: "redis" },
        ],
      },
      {
        group: "Frontend & AI",
        items: [
          { name: "React", stickerId: "react" },
          { name: "Gemini", stickerId: "gemini" },
        ],
      },
    ],
    status: "Prototype",
    featured: false,
    published: true,
    accentColor: "sage",
    mockupDevice: "browser",
    stickerId: "gemini",
    screenshots: [
      {
        alt: "MediCareAI conversational assistant prototype preview",
        caption: "Conversational analysis & scheduling prototype (screenshot slot)",
        device: "browser",
      },
    ],
    architecture: {
      summary:
        "FastAPI + Gemini conversational assistant prototype protected by Redis rate limiting with MongoDB and Google Calendar.",
      layers: [
        { label: "Interface", detail: "React conversational UI" },
        { label: "Rate Limiter", detail: "Redis request throttling" },
        { label: "AI & Storage", detail: "Gemini analysis + MongoDB persistence" },
        { label: "Scheduling", detail: "Google Calendar API integration" },
      ],
    },
    features: [
      {
        title: "Conversational Analysis Prototype",
        description: "Explores structured medical query analysis via Gemini.",
      },
      {
        title: "Redis Rate Limiting & Calendar",
        description: "Protects endpoints with Redis and connects to Google Calendar.",
      },
    ],
  },
  {
    id: "realtime-voice-chat",
    slug: "realtime-voice-chat-web-app",
    name: "Real-Time Voice Chat Web App",
    tagline: "Low-latency local AI voice pipeline over WebSockets.",
    description:
      "AI-powered voice chat application combining Ollama, FasterWhisper, and Kokoro over WebSockets, achieving under 200ms latency with 95% transcription accuracy.",
    problem:
      "Conventional cloud voice assistants introduce noticeable round-trip latency and depend on external APIs for speech recognition, reasoning, and synthesis.",
    solution:
      "Chained local speech-to-text (FasterWhisper), LLM inference (Ollama), and text-to-speech (Kokoro) over a persistent WebSocket stream for responsive conversational turns.",
    contributions: [
      "Engineered the end-to-end streaming audio pipeline over WebSockets.",
      "Integrated FasterWhisper for fast speech transcription and Kokoro for voice synthesis.",
      "Connected local Ollama LLM inference for conversational responses.",
    ],
    category: "AI / ML",
    technologies: [
      {
        group: "AI & Speech",
        items: [
          { name: "Ollama", stickerId: "gemini" },
          { name: "FasterWhisper" },
          { name: "Kokoro TTS" },
        ],
      },
      {
        group: "Backend & Realtime",
        items: [
          { name: "Python", stickerId: "python" },
          { name: "WebSockets" },
        ],
      },
    ],
    status: "Completed",
    featured: false,
    published: true,
    accentColor: "cobalt",
    mockupDevice: "browser",
    stickerId: "gemini",
    screenshots: [
      {
        alt: "Real-Time Voice Chat Web App interface preview placeholder",
        caption: "Live voice conversation stream (screenshot slot)",
        device: "browser",
      },
      {
        alt: "Real-Time Voice Chat WebSocket pipeline view placeholder",
        caption: "Audio chunking & inference latency monitor (screenshot slot)",
        device: "terminal",
      },
    ],
    architecture: {
      summary: "Streaming duplex WebSocket pipeline connecting browser audio capture to local STT, LLM, and TTS stages.",
      layers: [
        { label: "Transport", detail: "Full-duplex WebSocket audio & response streaming" },
        { label: "Speech-to-Text", detail: "FasterWhisper transcription stage" },
        { label: "Inference", detail: "Local Ollama model execution" },
        { label: "Speech Synthesis", detail: "Kokoro TTS audio playback" },
      ],
    },
    features: [
      {
        title: "Sub-200ms Streaming Pipeline",
        description: "End-to-end WebSocket streaming engineered for responsive conversational turns.",
      },
      {
        title: "High-Accuracy Transcription",
        description: "FasterWhisper speech recognition achieving 95% reported accuracy.",
      },
    ],
    githubUrl: "https://github.com/Adithyenkandasamy",
  },
  {
    id: "mcp-server",
    slug: "python-mcp-server",
    name: "MCP Server",
    tagline: "Stdio-based Model Context Protocol server for Claude Desktop.",
    description:
      "Implemented a stdio-based MCP server in Python exposing custom tools for LLMs through Claude Desktop.",
    problem:
      "LLMs running in desktop clients cannot natively invoke custom local developer tools or structured workflows without a standardized protocol bridge.",
    solution:
      "Built a lightweight Python MCP server communicating over stdio to expose typed, callable tools directly to Claude Desktop.",
    contributions: [
      "Implemented the Model Context Protocol stdio transport in Python.",
      "Defined and exposed custom tool schemas consumable by Claude Desktop.",
    ],
    category: "Developer Tools",
    technologies: [
      {
        group: "Core",
        items: [
          { name: "Python", stickerId: "python" },
          { name: "MCP (stdio)" },
          { name: "Claude Desktop", stickerId: "gemini" },
        ],
      },
    ],
    status: "Completed",
    featured: false,
    published: true,
    accentColor: "orange",
    mockupDevice: "terminal",
    stickerId: "python",
    screenshots: [
      {
        alt: "MCP Server stdio tool registration terminal placeholder",
        caption: "Stdio tool registration & schema output (screenshot slot)",
        device: "terminal",
      },
      {
        alt: "Claude Desktop custom tool invocation placeholder",
        caption: "Claude Desktop tool execution view (screenshot slot)",
        device: "browser",
      },
    ],
    architecture: {
      summary: "Process-level stdio JSON-RPC bridge between Claude Desktop host and Python tool handlers.",
      layers: [
        { label: "Host Client", detail: "Claude Desktop MCP client" },
        { label: "Transport", detail: "Standard input/output (stdio) stream" },
        { label: "Tool Runtime", detail: "Python tool handlers & schema validation" },
      ],
    },
    features: [
      {
        title: "Stdio Protocol Bridge",
        description: "Direct local process communication without external network overhead.",
      },
      {
        title: "Custom LLM Tooling",
        description: "Exposes structured Python functions to Claude Desktop.",
      },
    ],
    githubUrl: "https://github.com/Adithyenkandasamy",
  },
  {
    id: "subscription-manager",
    slug: "subscription-manager-react-native",
    name: "Subscription Manager",
    tagline: "Mobile recurring expense & reminder tracker in React Native.",
    description:
      "React Native application for tracking and managing recurring subscriptions with automated reminders and expense monitoring.",
    problem:
      "Recurring digital subscriptions are easy to forget, leading to unexpected renewals and poor visibility into monthly spending.",
    solution:
      "Designed a mobile-first React Native app to organize active subscriptions, surface upcoming renewal reminders, and summarize recurring expenses.",
    contributions: [
      "Built the cross-platform mobile UI and state flows in React Native.",
      "Implemented recurring expense calculations and renewal reminder tracking.",
    ],
    category: "Full Stack",
    technologies: [
      {
        group: "Mobile",
        items: [
          { name: "React Native", stickerId: "react-native" },
          { name: "React", stickerId: "react" },
          { name: "JavaScript", stickerId: "javascript" },
        ],
      },
    ],
    status: "Completed",
    featured: false,
    published: true,
    accentColor: "sage",
    mockupDevice: "mobile",
    stickerId: "react-native",
    screenshots: [
      {
        alt: "Subscription Manager mobile dashboard placeholder",
        caption: "Monthly recurring spend overview (screenshot slot)",
        device: "mobile",
      },
      {
        alt: "Subscription renewal reminder view placeholder",
        caption: "Automated renewal reminders list (screenshot slot)",
        device: "mobile",
      },
    ],
    features: [
      {
        title: "Subscription Tracking",
        description: "Centralized view of active recurring services and billing cycles.",
      },
      {
        title: "Automated Reminders",
        description: "Timely alerts ahead of upcoming subscription renewals.",
      },
    ],
    githubUrl: "https://github.com/Adithyenkandasamy",
  },
  {
    id: "quiz-application",
    slug: "fastapi-quiz-application",
    name: "Quiz Application",
    tagline: "Full-stack adaptive scoring quiz platform powered by FastAPI.",
    description:
      "Full-stack quiz application with a FastAPI backend, user authentication, and an adaptive scoring system supporting concurrent users.",
    problem:
      "Static quiz tools lack adaptive difficulty progression and struggle to maintain consistent state across concurrent user sessions.",
    solution:
      "Built a FastAPI-backed web application with user authentication and adaptive scoring logic designed for concurrent participants.",
    contributions: [
      "Implemented REST APIs and authentication flows using FastAPI.",
      "Designed the adaptive scoring system and concurrent session handling.",
    ],
    category: "Backend",
    technologies: [
      {
        group: "Backend",
        items: [
          { name: "FastAPI", stickerId: "fastapi" },
          { name: "Python", stickerId: "python" },
        ],
      },
    ],
    status: "Completed",
    featured: false,
    published: true,
    accentColor: "yellow",
    mockupDevice: "browser",
    stickerId: "fastapi",
    screenshots: [
      {
        alt: "Quiz Application interface placeholder",
        caption: "Adaptive quiz session view (screenshot slot)",
        device: "browser",
      },
    ],
    features: [
      {
        title: "User Authentication",
        description: "Authenticated quiz sessions persisted per participant.",
      },
      {
        title: "Adaptive Scoring",
        description: "Dynamic scoring mechanism adjusting to user responses.",
      },
    ],
    githubUrl: "https://github.com/Adithyenkandasamy",
  },
  {
    id: "hand-gesture-control",
    slug: "hand-gesture-control-system",
    name: "Hand Gesture Control System",
    tagline: "Touchless computer vision interaction recognizing 10+ gestures.",
    description:
      "Computer vision system using OpenCV and machine learning for touchless human-computer interaction via gesture recognition, recognizing 10+ gestures with 92% accuracy.",
    problem:
      "Standard desktop workflows rely entirely on physical peripherals even when touchless camera-based control is more practical.",
    solution:
      "Trained and integrated a gesture recognition pipeline with OpenCV to classify 10+ hand gestures in real time at 92% accuracy.",
    contributions: [
      "Built the real-time OpenCV video capture and landmark preprocessing pipeline.",
      "Trained and evaluated the gesture classification model across 10+ gestures.",
    ],
    category: "AI / ML",
    technologies: [
      {
        group: "Vision & ML",
        items: [
          { name: "Python", stickerId: "python" },
          { name: "OpenCV" },
          { name: "Machine Learning" },
        ],
      },
    ],
    status: "Completed",
    featured: false,
    published: true,
    accentColor: "coral",
    mockupDevice: "browser",
    stickerId: "camera",
    screenshots: [
      {
        alt: "Hand Gesture Control System webcam overlay placeholder",
        caption: "Real-time gesture classification overlay (screenshot slot)",
        device: "browser",
      },
    ],
    features: [
      {
        title: "10+ Recognized Gestures",
        description: "Multi-class gesture recognition achieving 92% accuracy.",
      },
      {
        title: "Touchless Interaction",
        description: "Maps classified hand gestures directly to system controls.",
      },
    ],
    githubUrl: "https://github.com/Adithyenkandasamy",
  },
  {
    id: "image-classification",
    slug: "image-classification-system",
    name: "Image Classification System",
    tagline: "TensorFlow model training & Flask web deployment.",
    description:
      "Web application combining TensorFlow model training and Flask deployment for real-time image recognition.",
    problem:
      "Trained image classification models often remain trapped in notebooks without an accessible web interface for real-time inference.",
    solution:
      "Trained a TensorFlow classification model and wrapped inference inside a Flask web application for immediate browser-based image recognition.",
    contributions: [
      "Trained the TensorFlow image recognition model.",
      "Built the Flask backend and upload inference route.",
    ],
    category: "AI / ML",
    technologies: [
      {
        group: "ML & Web",
        items: [
          { name: "Python", stickerId: "python" },
          { name: "TensorFlow" },
          { name: "Flask" },
        ],
      },
    ],
    status: "Completed",
    featured: false,
    published: true,
    accentColor: "pink",
    mockupDevice: "browser",
    stickerId: "desktop-monitor",
    screenshots: [
      {
        alt: "Image Classification System web interface placeholder",
        caption: "Image upload & prediction result view (screenshot slot)",
        device: "browser",
      },
    ],
    features: [
      {
        title: "Real-Time Recognition",
        description: "Instant class prediction served via Flask.",
      },
    ],
    githubUrl: "https://github.com/Adithyenkandasamy",
  },
  {
    id: "linkedin-post-automation",
    slug: "linkedin-post-automation",
    name: "LinkedIn Post Automation",
    tagline: "Workflow-driven content scheduling via n8n and Make.com.",
    description:
      "Automated content scheduling workflow built with n8n and Make.com for streamlined social media management.",
    problem:
      "Consistent technical publishing requires repetitive manual formatting and scheduling across tools.",
    solution:
      "Orchestrated automated scheduling and publishing pipelines using n8n and Make.com.",
    contributions: [
      "Designed and connected multi-step automation workflows in n8n and Make.com.",
    ],
    category: "Developer Tools",
    technologies: [
      {
        group: "Automation",
        items: [{ name: "n8n" }, { name: "Make.com" }],
      },
    ],
    status: "Completed",
    featured: false,
    published: true,
    accentColor: "sage",
    mockupDevice: "browser",
    stickerId: "rocket",
    screenshots: [
      {
        alt: "LinkedIn Post Automation workflow canvas placeholder",
        caption: "n8n & Make.com scheduling workflow (screenshot slot)",
        device: "browser",
      },
    ],
    features: [
      {
        title: "Automated Scheduling",
        description: "Hands-free content queue and publishing triggers.",
      },
    ],
    githubUrl: "https://github.com/Adithyenkandasamy",
  },
  {
    id: "jarvis-mark-1",
    slug: "jarvis-mark-1",
    name: "JARVIS-MARK_1",
    tagline: "Personal AI assistant prototype with voice commands & task execution.",
    description:
      "Personal AI assistant prototype showcasing automation and AI integrations — voice commands, task execution, and smart responses.",
    problem:
      "Exploring how voice commands, local automation scripts, and AI responses can unify into a single personal assistant.",
    solution:
      "Prototyped a modular Python assistant capable of listening to voice commands, executing local tasks, and returning smart responses.",
    contributions: [
      "Built the voice command parsing and task execution loop.",
      "Integrated AI response generation for conversational utility.",
    ],
    category: "Experimental",
    technologies: [
      {
        group: "Assistant",
        items: [
          { name: "Python", stickerId: "python" },
          { name: "AI Automation", stickerId: "gemini" },
        ],
      },
    ],
    status: "Prototype",
    featured: false,
    published: true,
    accentColor: "cobalt",
    mockupDevice: "terminal",
    stickerId: "retro-computer",
    screenshots: [
      {
        alt: "JARVIS-MARK_1 command prototype placeholder",
        caption: "Voice command & task runner console (screenshot slot)",
        device: "terminal",
      },
    ],
    features: [
      {
        title: "Voice Command Execution",
        description: "Triggers local automation tasks from spoken prompts.",
      },
    ],
    githubUrl: "https://github.com/Adithyenkandasamy",
  },

  // --- UNPUBLISHED DRAFTS (awaiting verified repo docs, stack & links) ---
  {
    id: "draft-messmate",
    slug: "messmate",
    name: "MessMate",
    tagline: "Draft — awaiting verified implementation details.",
    description: "Unpublished draft entry pending verified repository documentation.",
    problem: "Pending verification.",
    solution: "Pending verification.",
    contributions: [],
    category: "Full Stack",
    technologies: [],
    status: "Draft",
    featured: false,
    published: false,
    accentColor: "orange",
    mockupDevice: "browser",
    stickerId: "laptop-code",
    screenshots: [],
    features: [],
  },
  {
    id: "draft-resq",
    slug: "resq",
    name: "RESQ",
    tagline: "Draft — awaiting verified implementation details.",
    description: "Unpublished draft entry pending verified repository documentation.",
    problem: "Pending verification.",
    solution: "Pending verification.",
    contributions: [],
    category: "Full Stack",
    technologies: [],
    status: "Draft",
    featured: false,
    published: false,
    accentColor: "coral",
    mockupDevice: "mobile",
    stickerId: "smartphone",
    screenshots: [],
    features: [],
  },
  {
    id: "draft-url-shortener",
    slug: "url-shortener",
    name: "URL Shortener Platform",
    tagline: "Draft — awaiting verified implementation details.",
    description: "Unpublished draft entry pending verified repository documentation.",
    problem: "Pending verification.",
    solution: "Pending verification.",
    contributions: [],
    category: "Backend",
    technologies: [],
    status: "Draft",
    featured: false,
    published: false,
    accentColor: "cobalt",
    mockupDevice: "terminal",
    stickerId: "redis",
    screenshots: [],
    features: [],
  },
  {
    id: "draft-magizh-innovation",
    slug: "magizh-innovation-platform",
    name: "Magizh Innovation Platform",
    tagline: "Draft — awaiting verified implementation details.",
    description: "Unpublished draft entry pending verified repository documentation.",
    problem: "Pending verification.",
    solution: "Pending verification.",
    contributions: [],
    category: "Full Stack",
    technologies: [],
    status: "Draft",
    featured: false,
    published: false,
    accentColor: "yellow",
    mockupDevice: "browser",
    stickerId: "nextjs",
    screenshots: [],
    features: [],
  },
  {
    id: "draft-magizhcode-dsa",
    slug: "magizhcode-dsa-visualizer",
    name: "MagizhCode DSA Visualizer",
    tagline: "Draft — awaiting verified implementation details.",
    description: "Unpublished draft entry pending verified repository documentation.",
    problem: "Pending verification.",
    solution: "Pending verification.",
    contributions: [],
    category: "Developer Tools",
    technologies: [],
    status: "Draft",
    featured: false,
    published: false,
    accentColor: "sage",
    mockupDevice: "browser",
    stickerId: "react",
    screenshots: [],
    features: [],
  },
  {
    id: "draft-thermasense",
    slug: "thermasense",
    name: "Thermasense",
    tagline: "Draft — awaiting verified implementation details.",
    description: "Unpublished draft entry pending verified repository documentation.",
    problem: "Pending verification.",
    solution: "Pending verification.",
    contributions: [],
    category: "Experimental",
    technologies: [],
    status: "Draft",
    featured: false,
    published: false,
    accentColor: "pink",
    mockupDevice: "browser",
    stickerId: "usb-drive",
    screenshots: [],
    features: [],
  },
  {
    id: "draft-social-media-platform",
    slug: "social-media-platform",
    name: "Social Media Platform",
    tagline: "Draft — awaiting verified implementation details.",
    description: "Unpublished draft entry pending verified repository documentation.",
    problem: "Pending verification.",
    solution: "Pending verification.",
    contributions: [],
    category: "Full Stack",
    technologies: [],
    status: "Draft",
    featured: false,
    published: false,
    accentColor: "cobalt",
    mockupDevice: "browser",
    stickerId: "nodejs",
    screenshots: [],
    features: [],
  },
];

export function getPublishedProjects(): Project[] {
  return PROJECTS.filter((p) => p.published);
}

export function getFeaturedProjects(): Project[] {
  return getPublishedProjects().filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getPublishedProjects().find((p) => p.slug === slug);
}

export function getProjectCategories(): ProjectCategory[] {
  const seen = new Set<ProjectCategory>();
  for (const p of getPublishedProjects()) {
    seen.add(p.category);
  }
  return Array.from(seen);
}

export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const list = getPublishedProjects();
  const idx = list.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? list[idx - 1] : null,
    next: idx < list.length - 1 ? list[idx + 1] : null,
  };
}
