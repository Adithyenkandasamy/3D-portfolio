import type { StickerId } from "@/types/assets";
import type { NoteTone } from "@/components/scrapbook/ScrapbookNote";
import type { LabelAccent } from "@/components/typography/EditorialLabel";

export interface PersonalInfoItem {
  label: string;
  value: string;
}

export interface BuilderArea {
  id: string;
  title: string;
  description: string;
  examples: string[];
  stickerId: StickerId;
  accent: LabelAccent;
  rotation: number;
}

export interface AboutJourneyMilestone {
  id: string;
  period: string;
  title: string;
  organization: string;
  category: "internship" | "education" | "activity";
  summary: string;
  tags: string[];
  stickerId: StickerId;
  accent: LabelAccent;
  rotation: number;
}

export interface PersonalityTrait {
  id: string;
  title: string;
  description: string;
  stickerId: StickerId;
  rotation: number;
  tone: "paper" | "cream";
  accent: LabelAccent;
}

export interface ExplorationTopic {
  id: string;
  label: string;
  description: string;
  stickerId: StickerId;
  accent: LabelAccent;
  rotation: number;
}

export interface FunFactNote {
  id: string;
  text: string;
  tone: NoteTone;
  rotation: number;
  stickerId?: StickerId;
}

export const ABOUT_INTRO = {
  sectionLabel: "A LITTLE ABOUT ME — 001",
  sectionTitle: "BEHIND THE CODE, THERE'S A BUILDER.",
  annotation: "not just a developer :)",
  annotations: [
    "ALWAYS EXPLORING",
    "IDEAS → IMPLEMENTATION",
    "BUILT WITH CURIOSITY",
    "JUST LISTEN TO THE SONG",
  ] as const,
  headline: "HEY, I'M ADITHYEN.",
  storyLabel: "THE STORY BEHIND THE BUILDER",
  paragraphs: [
    "I'm Adithyen K, a Computer Science and Engineering student at SNS College of Technology, Coimbatore — a full-stack developer and AI/ML engineer who enjoys turning ideas into working systems across backend APIs, practical AI, and cloud deployment.",
    "Across internships at SNS Square Hub and Magizh Technologies, I've built Next.js, FastAPI, and Flask applications integrating computer vision, OCR, NLP, and multimodal LLM workflows — and shipped hackathon builds like RESQ (Cryptora'26 Winner) and OneForAll AI.",
    "Alongside building products, I'm actively studying system design (HLD/LLD), distributed systems, Docker, and Kubernetes, and exploring open-source developer tools and AI infrastructure connected to the Azquare organization.",
  ],
  beyondCode: {
    title: "BEYOND THE CODE.",
    body: "Outside development, I'm drawn to gaming, cinema, creative design, and storytelling. I believe good software should work reliably, and also feel thoughtful and enjoyable to use.",
    closing: "THIS ISN'T THE FINISHED STORY. IT'S JUST THE BEGINNING.",
    signature: "— ADITHYEN®",
  },
  whatsNext: {
    title: "WHAT'S NEXT & PROFILES.",
    body: "I'm still building, experimenting, and strengthening my foundation in backend architecture, distributed systems, and practical AI — turning ambitious ideas into software people actually use.",
    profiles: [
      { label: "GitHub", href: "https://github.com/Adithyenkandasamy" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/adithyen-k" },
      { label: "LeetCode", href: "https://leetcode.com/u/Adhii_pro/" },
      { label: "CodeChef", href: "https://www.codechef.com/users/adhii_pro" },
      { label: "HackerRank", href: "https://www.hackerrank.com/profile/adithyen1" },
    ],
  },
  personalInfo: [
    { label: "Location", value: "Tamil Nadu, India" },
    { label: "Focus", value: "AI, Full-Stack & Systems" },
  ] satisfies PersonalInfoItem[],
  resumeHref: undefined as string | undefined,
} as const;

export const BUILDER_SECTION = {
  title: "I LIKE TURNING IDEAS INTO REALITY.",
  subtitle:
    "Seven core areas where curiosity turns into working software, APIs, and AI-powered tools.",
  annotation: "from concept to working build",
  areas: [
    {
      id: "full-stack",
      title: "Full-stack application development",
      description:
        "Designing end-to-end web experiences with Next.js, React, and Python backends that feel fast, clean, and practical.",
      examples: [
        "Real-Time Voice Chat Web App",
        "Quiz Application",
        "SNS Square Hub Web Apps",
      ],
      stickerId: "nextjs",
      accent: "cobalt",
      rotation: -1.3,
    },
    {
      id: "backend-apis",
      title: "Backend engineering and API development",
      description:
        "Building structured REST APIs, real-time WebSocket pipelines, and clean service boundaries with FastAPI and Python.",
      examples: [
        "Quiz Application (FastAPI)",
        "Python MCP Server",
        "Real-Time Voice Chat Web App",
      ],
      stickerId: "fastapi",
      accent: "sage",
      rotation: 1.1,
    },
    {
      id: "ai-ml",
      title: "AI and machine learning integrations",
      description:
        "Connecting trained models and local inference engines directly into real-world applications and automation workflows.",
      examples: [
        "Image Classification System",
        "Jarvis Mark 1 (Prototype)",
        "Magizh Technologies AI/ML Internship",
      ],
      stickerId: "python",
      accent: "orange",
      rotation: -0.9,
    },
    {
      id: "computer-vision-ocr",
      title: "Computer vision and OCR",
      description:
        "Working with OpenCV, OCR pipelines, and multimodal models for visual recognition and intelligent document processing.",
      examples: [
        "Hand Gesture Control System",
        "Document OCR & Multimodal Pipelines",
      ],
      stickerId: "computer-vision",
      accent: "yellow",
      rotation: 1.4,
    },
    {
      id: "generative-ai-llms",
      title: "Generative AI and LLM integrations",
      description:
        "Experimenting with local LLMs, speech-to-text, text-to-speech, prompt engineering, and tool-calling protocols.",
      examples: [
        "Real-Time Voice Chat Web App",
        "Python MCP Server (Claude Desktop)",
        "LinkedIn Post Automation",
      ],
      stickerId: "generative-ai",
      accent: "cobalt",
      rotation: -1.2,
    },
    {
      id: "mobile-dev",
      title: "Mobile application development",
      description:
        "Crafting cross-platform mobile interfaces focused on everyday utility, clarity, and smooth interaction.",
      examples: ["Subscription Manager (React Native)"],
      stickerId: "react-native",
      accent: "pink",
      rotation: 1.0,
    },
    {
      id: "system-design",
      title: "System design and scalable architecture exploration",
      description:
        "Thinking through latency, clean architecture, modular boundaries, and how individual components scale together.",
      examples: [
        "Sub-200ms Duplex Voice Pipeline",
        "Stdio Tooling Architecture (MCP)",
      ],
      stickerId: "isometric-cube",
      accent: "neutral",
      rotation: -0.7,
    },
  ] satisfies BuilderArea[],
} as const;

export const ABOUT_JOURNEY_SECTION = {
  title: "EVERY STEP BUILDS THE NEXT.",
  subtitle:
    "A quick snapshot of the internships, academic foundation, and hands-on experiments along the way.",
  milestones: [
    {
      id: "compact-sns-square-hub",
      period: "Feb 2026 – Apr 2026",
      title: "Software Intern",
      organization: "SNS Square Hub · Coimbatore",
      category: "internship",
      summary:
        "Built scalable Next.js & FastAPI applications and integrated AI, Computer Vision, OCR, and multimodal LLM workflows into production-ready systems.",
      tags: ["Next.js", "FastAPI", "OCR & CV", "LLMs"],
      stickerId: "laptop-code",
      accent: "cobalt",
      rotation: -1.0,
    },
    {
      id: "compact-magizh",
      period: "03 Jul 2025 – 22 Jul 2025",
      title: "AI/ML Engineering Intern",
      organization: "Magizh Technologies · Sathyamangalam",
      category: "internship",
      summary:
        "Developed and integrated Python AI/ML models with Flask and FastAPI, focusing on computer vision, NLP, and model performance.",
      tags: ["Python", "FastAPI", "Flask", "CV & NLP"],
      stickerId: "python",
      accent: "orange",
      rotation: 1.1,
    },
    {
      id: "compact-sns-college",
      period: "Academic Foundation",
      title: "Engineering & Computer Science",
      organization: "SNS College of Technology",
      category: "education",
      summary:
        "Built core foundations in software engineering, problem-solving, full-stack web development, and AI/ML exploration.",
      tags: ["Python", "JavaScript", "React", "Systems"],
      stickerId: "notebook-pen",
      accent: "sage",
      rotation: -0.8,
    },
    {
      id: "compact-experiments-mentoring",
      period: "Ongoing",
      title: "Technical Experiments & Mentoring",
      organization: "Personal Lab & Peer Community",
      category: "activity",
      summary:
        "Continuously prototyping AI tools, voice pipelines, and automation workflows while sharing concepts and helping peers learn by building.",
      tags: ["Prototyping", "MCP & Voice AI", "Teaching & Mentoring"],
      stickerId: "lightbulb",
      accent: "yellow",
      rotation: 1.2,
    },
  ] satisfies AboutJourneyMilestone[],
} as const;

export const PERSONALITY_SECTION = {
  title: "THINGS THAT MAKE ME, ME.",
  traits: [
    {
      id: "building-products",
      title: "BUILDING PRODUCTS",
      description: "Turning ideas into practical applications.",
      stickerId: "laptop-code",
      rotation: -1.4,
      tone: "paper",
      accent: "cobalt",
    },
    {
      id: "exploring-ai",
      title: "EXPLORING AI",
      description: "Experimenting with AI tools, models, and applications.",
      stickerId: "gemini",
      rotation: 1.2,
      tone: "cream",
      accent: "orange",
    },
    {
      id: "solving-problems",
      title: "SOLVING PROBLEMS",
      description: "Understanding problems and finding effective solutions.",
      stickerId: "python",
      rotation: -0.9,
      tone: "paper",
      accent: "yellow",
    },
    {
      id: "learning-by-building",
      title: "LEARNING BY BUILDING",
      description: "Learning new technologies through hands-on implementation.",
      stickerId: "react",
      rotation: 1.5,
      tone: "cream",
      accent: "sage",
    },
    {
      id: "creative-experiments",
      title: "CREATIVE EXPERIMENTS",
      description: "Exploring unusual ideas and building things differently.",
      stickerId: "coffee-cup",
      rotation: -1.2,
      tone: "paper",
      accent: "pink",
    },
  ] satisfies PersonalityTrait[],
} as const;

export const EXPLORATION_SECTION = {
  title: "THERE'S ALWAYS SOMETHING NEW.",
  subtitle:
    "Topics I'm actively digging into — click or hover any card to see what I'm exploring.",
  topics: [
    {
      id: "ai-engineering",
      label: "AI Engineering",
      description:
        "Designing reliable inference pipelines, evaluation loops, and practical AI features that hold up in real products.",
      stickerId: "gemini",
      accent: "cobalt",
      rotation: -1.5,
    },
    {
      id: "full-stack",
      label: "Full-Stack Development",
      description:
        "Connecting responsive React & Next.js interfaces with clean, type-safe backend services and thoughtful UX.",
      stickerId: "nextjs",
      accent: "orange",
      rotation: 1.2,
    },
    {
      id: "backend",
      label: "Backend Engineering",
      description:
        "Structuring FastAPI services, async I/O, WebSockets, and data flows for predictable, low-latency responses.",
      stickerId: "fastapi",
      accent: "sage",
      rotation: -0.8,
    },
    {
      id: "system-design",
      label: "System Design",
      description:
        "Studying how real-time pipelines, queues, caching, and service boundaries behave as workloads grow.",
      stickerId: "isometric-cube",
      accent: "yellow",
      rotation: 1.6,
    },
    {
      id: "generative-ai",
      label: "Generative AI",
      description:
        "Exploring local LLMs, multimodal OCR, speech synthesis, and tool-use protocols like MCP.",
      stickerId: "generative-ai",
      accent: "cobalt",
      rotation: -1.1,
    },
    {
      id: "mobile-dev",
      label: "Mobile Development",
      description:
        "Building cross-platform mobile apps with React Native focused on clean interactions and everyday utility.",
      stickerId: "react-native",
      accent: "pink",
      rotation: 1.3,
    },
    {
      id: "dev-tools",
      label: "Developer Tools",
      description:
        "Automating repetitive workflows, building CLI/MCP helpers, and crafting tools that speed up iteration.",
      stickerId: "terminal-prompt",
      accent: "neutral",
      rotation: -0.9,
    },
  ] satisfies ExplorationTopic[],
} as const;

export const FUN_FACTS_SECTION = {
  notes: [
    {
      id: "curious",
      text: "Always curious.",
      tone: "yellow",
      rotation: -2.2,
      stickerId: "yellow-star",
    },
    {
      id: "experimenting",
      text: "Likes experimenting with new technologies.",
      tone: "pink",
      rotation: 1.8,
      stickerId: "blue-sparkle",
    },
    {
      id: "building",
      text: "Enjoys building projects.",
      tone: "blue",
      rotation: -1.4,
      stickerId: "paper-clip",
    },
    {
      id: "implementation",
      text: "Believes in learning through implementation.",
      tone: "beige",
      rotation: 2.1,
      stickerId: "smiley-face",
    },
  ] satisfies FunFactNote[],
} as const;
