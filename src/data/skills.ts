import type { StickerId } from "@/types/assets";
import type { LabelAccent } from "@/components/typography/EditorialLabel";

export type TechnologyCategoryId =
  | "languages"
  | "frontend"
  | "backend"
  | "databases"
  | "ai-ml"
  | "devops"
  | "mobile";

export type TechnologyUsage = "used" | "learning" | "exploring";

export interface TechnologyCategory {
  id: TechnologyCategoryId;
  label: string;
  description: string;
  accent: LabelAccent;
}

export interface Technology {
  id: string;
  name: string;
  category: TechnologyCategoryId;
  stickerId?: StickerId;
  iconKey?: string;
  description: string;
  usage: TechnologyUsage;
  projectRefs?: string[];
  docsUrl?: string;
  wallFeatured?: boolean;
  wallRotation?: number;
}

export interface LearningTopic {
  id: string;
  title: string;
  note: string;
  stickerId: StickerId;
  accent: LabelAccent;
  rotation: number;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  accent: LabelAccent;
  stickerId: StickerId;
}

export interface TechnologyConnection {
  id: string;
  from: string;
  fromSticker?: StickerId;
  to: string;
  context: string;
}

export const SKILLS_HEADER = {
  sectionLabel: "MY TOOLBOX — 004",
  sectionTitle: "TECHNOLOGIES I SPEAK.",
  subtitle:
    "A growing collection of tools, languages, and technologies I use to turn ideas into working products.",
  annotation: "tools of the craft",
} as const;

export const TECHNOLOGY_CATEGORIES: TechnologyCategory[] = [
  {
    id: "languages",
    label: "Languages",
    description: "Core programming languages used across web, backend, and AI projects.",
    accent: "cobalt",
  },
  {
    id: "frontend",
    label: "Frontend",
    description: "UI frameworks and styling systems for responsive, interactive interfaces.",
    accent: "orange",
  },
  {
    id: "backend",
    label: "Backend",
    description: "Server runtimes and API frameworks powering application logic.",
    accent: "sage",
  },
  {
    id: "databases",
    label: "Databases",
    description: "Relational, document, and in-memory data stores.",
    accent: "yellow",
  },
  {
    id: "ai-ml",
    label: "AI / ML",
    description: "Applied machine learning, computer vision, OCR, and LLM integrations.",
    accent: "pink",
  },
  {
    id: "devops",
    label: "DevOps",
    description: "Version control, containers, and Linux environments.",
    accent: "neutral",
  },
  {
    id: "mobile",
    label: "Mobile",
    description: "Cross-platform mobile app development and exploration.",
    accent: "coral",
  },
];

export const TECHNOLOGIES: Technology[] = [
  // Languages
  {
    id: "python",
    name: "Python",
    category: "languages",
    stickerId: "python",
    description: "Primary language for AI/ML pipelines, FastAPI/Flask services, and MCP tooling.",
    usage: "used",
    projectRefs: ["MCP Server", "Real-Time Voice Chat Web App", "Magizh Technologies"],
    docsUrl: "https://docs.python.org/3/",
    wallFeatured: true,
    wallRotation: -4,
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "languages",
    stickerId: "javascript",
    description: "Core web language for interactive interfaces and React Native mobile apps.",
    usage: "used",
    projectRefs: ["Subscription Manager"],
    docsUrl: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    wallFeatured: true,
    wallRotation: 3,
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "languages",
    stickerId: "typescript",
    description: "Typed JavaScript used for maintainable Next.js applications and component APIs.",
    usage: "used",
    projectRefs: ["ADITHYEN® Portfolio"],
    docsUrl: "https://www.typescriptlang.org/docs/",
    wallFeatured: true,
    wallRotation: -2,
  },

  // Frontend
  {
    id: "react",
    name: "React",
    category: "frontend",
    stickerId: "react",
    description: "Component-driven UI library for interactive web interfaces.",
    usage: "used",
    projectRefs: ["ADITHYEN® Portfolio"],
    docsUrl: "https://react.dev/",
    wallFeatured: true,
    wallRotation: 4,
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "frontend",
    stickerId: "nextjs",
    description: "App Router framework used at SNS Square Hub and for this portfolio.",
    usage: "used",
    projectRefs: ["SNS Square Hub", "ADITHYEN® Portfolio"],
    docsUrl: "https://nextjs.org/docs",
    wallFeatured: true,
    wallRotation: -3,
  },
  {
    id: "html",
    name: "HTML",
    category: "frontend",
    stickerId: "html",
    description: "Semantic markup and accessible document structure.",
    usage: "used",
  },
  {
    id: "css",
    name: "CSS",
    category: "frontend",
    stickerId: "css",
    description: "Responsive layouts, custom properties, and editorial styling.",
    usage: "used",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "frontend",
    stickerId: "tailwind",
    description: "Utility-first styling paired with design system tokens.",
    usage: "used",
    projectRefs: ["ADITHYEN® Portfolio"],
    docsUrl: "https://tailwindcss.com/docs",
  },

  // Backend
  {
    id: "fastapi",
    name: "FastAPI",
    category: "backend",
    stickerId: "fastapi",
    description: "High-performance Python API framework used across internships and quiz backend.",
    usage: "used",
    projectRefs: ["SNS Square Hub", "Magizh Technologies", "Quiz Application"],
    docsUrl: "https://fastapi.tiangolo.com/",
    wallFeatured: true,
    wallRotation: 3,
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "backend",
    stickerId: "nodejs",
    description: "JavaScript server runtime for backend services and tooling.",
    usage: "used",
    docsUrl: "https://nodejs.org/en/docs",
    wallFeatured: true,
    wallRotation: -4,
  },
  {
    id: "rest-apis",
    name: "REST APIs",
    category: "backend",
    stickerId: "rest-apis",
    description: "Designing clean HTTP endpoints, auth flows, and backend integrations.",
    usage: "used",
    projectRefs: ["Quiz Application", "SNS Square Hub"],
  },

  // Databases
  {
    id: "sql",
    name: "SQL",
    category: "databases",
    stickerId: "sql",
    description: "Relational data modeling and structured querying.",
    usage: "used",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "databases",
    stickerId: "mongodb",
    description: "Document database for flexible JSON-oriented application data.",
    usage: "used",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "databases",
    stickerId: "postgresql",
    description: "Exploring relational schema design, indexing, and transactional workloads.",
    usage: "exploring",
    docsUrl: "https://www.postgresql.org/docs/",
    wallFeatured: true,
    wallRotation: 2,
  },
  {
    id: "redis",
    name: "Redis",
    category: "databases",
    stickerId: "redis",
    description: "Exploring in-memory caching and fast key-value state patterns.",
    usage: "exploring",
    docsUrl: "https://redis.io/docs/",
    wallFeatured: true,
    wallRotation: -3,
  },

  // AI / ML
  {
    id: "ai-ml",
    name: "AI / ML",
    category: "ai-ml",
    stickerId: "gemini",
    description: "Applied machine learning models with TensorFlow and Python.",
    usage: "used",
    projectRefs: ["Image Classification System", "Magizh Technologies"],
    wallFeatured: true,
    wallRotation: 4,
  },
  {
    id: "generative-ai",
    name: "Generative AI",
    category: "ai-ml",
    stickerId: "generative-ai",
    description: "Building voice, assistant, and multimodal AI prototypes (Ollama, Gemini).",
    usage: "used",
    projectRefs: ["Real-Time Voice Chat Web App", "JARVIS-MARK_1"],
  },
  {
    id: "computer-vision",
    name: "Computer Vision",
    category: "ai-ml",
    stickerId: "computer-vision",
    description: "Real-time gesture recognition with OpenCV and vision pipelines.",
    usage: "used",
    projectRefs: ["Hand Gesture Control System", "SNS Square Hub"],
  },
  {
    id: "ocr",
    name: "OCR",
    category: "ai-ml",
    stickerId: "ocr",
    description: "Intelligent document processing and text extraction explored at SNS Square Hub.",
    usage: "used",
    projectRefs: ["SNS Square Hub"],
  },
  {
    id: "llm-integration",
    name: "LLM Integration",
    category: "ai-ml",
    stickerId: "llm-integration",
    description: "Prompt engineering, tokenization, and MCP tool integration for LLMs.",
    usage: "used",
    projectRefs: ["MCP Server", "SNS Square Hub"],
  },

  // DevOps & Tools
  {
    id: "git",
    name: "Git",
    category: "devops",
    stickerId: "git",
    description: "Branching, version history, and collaborative workflows.",
    usage: "used",
  },
  {
    id: "github",
    name: "GitHub",
    category: "devops",
    stickerId: "github",
    description: "Source hosting, repositories, and project collaboration.",
    usage: "used",
    wallFeatured: true,
    wallRotation: -2,
  },
  {
    id: "docker",
    name: "Docker",
    category: "devops",
    stickerId: "docker",
    description: "Containerizing applications for consistent local and deployment environments.",
    usage: "used",
    docsUrl: "https://docs.docker.com/",
    wallFeatured: true,
    wallRotation: 3,
  },
  {
    id: "linux",
    name: "Linux",
    category: "devops",
    stickerId: "linux",
    description: "Command-line workflows, shell tooling, and server environments.",
    usage: "used",
    wallFeatured: true,
    wallRotation: -4,
  },
  {
    id: "kubernetes",
    name: "Kubernetes",
    category: "devops",
    stickerId: "kubernetes",
    description: "Exploring container orchestration and scalable cluster concepts.",
    usage: "exploring",
    wallFeatured: true,
    wallRotation: 2,
  },

  // Mobile
  {
    id: "react-native",
    name: "React Native",
    category: "mobile",
    stickerId: "react-native",
    description: "Cross-platform mobile development used in Subscription Manager.",
    usage: "used",
    projectRefs: ["Subscription Manager"],
    docsUrl: "https://reactnative.dev/",
    wallFeatured: true,
    wallRotation: -3,
  },
  {
    id: "android-dev",
    name: "Android Development",
    category: "mobile",
    stickerId: "android",
    description: "Actively learning native Android patterns alongside React Native.",
    usage: "learning",
  },
];

export const LEARNING_TOPICS: LearningTopic[] = [
  {
    id: "learn-react-native",
    title: "React Native",
    note: "Building smoother mobile interactions and native device workflows.",
    stickerId: "react-native",
    accent: "cobalt",
    rotation: -1.5,
  },
  {
    id: "learn-android",
    title: "Android Development",
    note: "Exploring Android architecture and mobile fundamentals.",
    stickerId: "smartphone",
    accent: "sage",
    rotation: 1.2,
  },
  {
    id: "learn-system-design",
    title: "System Design",
    note: "Studying scalable architecture, caching, and reliable service boundaries.",
    stickerId: "grid-paper",
    accent: "yellow",
    rotation: -1.0,
  },
  {
    id: "learn-backend",
    title: "Advanced Backend Engineering",
    note: "Deepening API design, concurrency, and data persistence patterns.",
    stickerId: "fastapi",
    accent: "orange",
    rotation: 1.6,
  },
  {
    id: "learn-ai-eng",
    title: "AI Engineering",
    note: "Connecting LLMs, OCR, and tool protocols into practical software.",
    stickerId: "gemini",
    accent: "pink",
    rotation: -1.2,
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    title: "EXPLORE",
    description: "Understand the problem and research possible approaches.",
    accent: "yellow",
    stickerId: "notebook-pen",
  },
  {
    step: "02",
    title: "DESIGN",
    description: "Plan the architecture and user experience.",
    accent: "pink",
    stickerId: "grid-paper",
  },
  {
    step: "03",
    title: "BUILD",
    description: "Implement the application and integrate the required technologies.",
    accent: "cobalt",
    stickerId: "laptop-code",
  },
  {
    step: "04",
    title: "TEST",
    description: "Validate functionality and improve reliability.",
    accent: "orange",
    stickerId: "desktop-monitor",
  },
  {
    step: "05",
    title: "IMPROVE",
    description: "Refine the implementation based on feedback and testing.",
    accent: "sage",
    stickerId: "rocket",
  },
];

export const TECHNOLOGY_CONNECTIONS: TechnologyConnection[] = [
  {
    id: "conn-frontend",
    from: "React / Next.js",
    fromSticker: "nextjs",
    to: "Frontend & Editorial UI",
    context: "Used at SNS Square Hub and for this portfolio.",
  },
  {
    id: "conn-backend",
    from: "FastAPI / Python",
    fromSticker: "fastapi",
    to: "Backend APIs & AI Services",
    context: "Used at Magizh Technologies, SNS Square Hub, and Quiz Application.",
  },
  {
    id: "conn-ai",
    from: "OpenCV / Ollama / LLMs",
    fromSticker: "gemini",
    to: "Vision, OCR & Voice Pipelines",
    context: "Used in Voice Chat, Hand Gesture Control, and MCP Server.",
  },
  {
    id: "conn-mobile",
    from: "React Native",
    fromSticker: "react-native",
    to: "Cross-Platform Mobile",
    context: "Used in Subscription Manager.",
  },
  {
    id: "conn-devops",
    from: "GitHub / Docker / Linux",
    fromSticker: "docker",
    to: "Version Control & Environments",
    context: "Used across projects for source control and reproducible runs.",
  },
];
