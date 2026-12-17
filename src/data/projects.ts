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
    featured: true,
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
    featured: true,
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
    featured: true,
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
