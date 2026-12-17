import type { StickerId } from "@/types/assets";
import type { LabelAccent } from "@/components/typography/EditorialLabel";

export type ExperimentCategory =
  | "AI EXPERIMENTS"
  | "CREATIVE CODING"
  | "MINI TOOLS"
  | "IDEAS IN PROGRESS";

export type ExperimentStatus =
  | "EXPERIMENTAL"
  | "PROTOTYPE"
  | "IN PROGRESS"
  | "COMPLETED"
  | "ARCHIVED";

export interface Experiment {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ExperimentCategory;
  status: ExperimentStatus;
  technologies: { name: string; stickerId?: StickerId }[];
  stickerId: StickerId;
  accentColor: LabelAccent;
  thumbnail?: string;
  screenshots?: { src?: string; alt: string; caption: string }[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  published: boolean;
  whyIBuiltIt?: string;
  whatItDoes?: string;
  implementationNotes?: string[];
}

export const PLAYGROUND_HEADER = {
  sectionLabel: "EXPERIMENTS & CURIOSITIES — 005",
  sectionTitle: "WELCOME TO MY PLAYGROUND.",
  subtitle:
    "Not everything starts with a plan. Some things start with curiosity, a random idea, and a little too much coffee.",
  annotation: "WARNING: CURIOSITY INSIDE.",
} as const;

export const EXPERIMENTS: Experiment[] = [
  {
    id: "exp-jarvis-mark-1",
    slug: "jarvis-mark-1-assistant",
    name: "JARVIS-MARK_1",
    tagline: "Personal AI assistant prototype with voice commands & task execution.",
    description:
      "Personal AI assistant prototype showcasing automation and AI integrations — voice commands, task execution, and smart responses.",
    category: "AI EXPERIMENTS",
    status: "PROTOTYPE",
    technologies: [
      { name: "Python", stickerId: "python" },
      { name: "AI Automation", stickerId: "gemini" },
    ],
    stickerId: "retro-computer",
    accentColor: "cobalt",
    githubUrl: "https://github.com/Adithyenkandasamy",
    featured: true,
    published: true,
    whyIBuiltIt:
      "Wanted to explore how spoken commands, local task runners, and AI responses could come together in a single personal assistant loop.",
    whatItDoes:
      "Listens for voice commands, maps intent to local automation tasks, and generates smart conversational responses.",
    implementationNotes: [
      "Built as an experimental prototype in Python.",
      "Focused on modular command handlers and quick iteration.",
    ],
  },
  {
    id: "exp-hand-gesture",
    slug: "hand-gesture-computer-vision",
    name: "Hand Gesture Control",
    tagline: "Touchless computer vision experiment classifying 10+ gestures.",
    description:
      "Computer vision experiment using OpenCV and ML for touchless human-computer interaction via gesture recognition (10+ gestures at 92% accuracy).",
    category: "AI EXPERIMENTS",
    status: "EXPERIMENTAL",
    technologies: [
      { name: "Python", stickerId: "python" },
      { name: "OpenCV" },
      { name: "Machine Learning" },
    ],
    stickerId: "camera",
    accentColor: "coral",
    githubUrl: "https://github.com/Adithyenkandasamy",
    featured: true,
    published: true,
    whyIBuiltIt:
      "Curious whether a standard webcam and lightweight ML model could replace mouse/keyboard shortcuts for quick desktop gestures.",
    whatItDoes:
      "Captures webcam frames via OpenCV, extracts hand landmarks, and classifies 10+ gestures in real time.",
    implementationNotes: [
      "Evaluated across 10+ gesture classes with 92% reported accuracy.",
      "Uses OpenCV for real-time frame preprocessing.",
    ],
  },
  {
    id: "exp-sticker-canvas",
    slug: "interactive-sticker-canvas",
    name: "Scrapbook Sticker Canvas",
    tagline: "Draggable, rotatable 3D sticker playground right in the browser.",
    description:
      "An interactive editorial scrapbook canvas built with Framer Motion where visitors can drag, rotate, rearrange, and keyboard-nudge 3D die-cut stickers.",
    category: "CREATIVE CODING",
    status: "EXPERIMENTAL",
    technologies: [
      { name: "React", stickerId: "react" },
      { name: "TypeScript", stickerId: "typescript" },
      { name: "Framer Motion" },
    ],
    stickerId: "gaming-controller",
    accentColor: "yellow",
    liveUrl: "/#playground",
    featured: false,
    published: true,
    whyIBuiltIt:
      "Wanted the portfolio itself to feel like a physical desk covered in collectible stickers you can actually move around.",
    whatItDoes:
      "Lets visitors drag stickers with pointer/touch, rotate selected stickers, nudge them via keyboard arrows, and reset the layout anytime.",
    implementationNotes: [
      "Built with Framer Motion drag constraints and full keyboard focus/arrow controls.",
      "Honors prefers-reduced-motion by disabling spring inertia.",
    ],
  },
  {
    id: "exp-linkedin-automation",
    slug: "linkedin-post-automation-workflow",
    name: "LinkedIn Post Automation",
    tagline: "Automated social content scheduling pipeline via n8n & Make.com.",
    description:
      "Automated content scheduling workflow using n8n and Make.com for streamlined social media management.",
    category: "MINI TOOLS",
    status: "COMPLETED",
    technologies: [
      { name: "n8n" },
      { name: "Make.com" },
    ],
    stickerId: "rocket",
    accentColor: "sage",
    githubUrl: "https://github.com/Adithyenkandasamy",
    featured: false,
    published: true,
    whyIBuiltIt:
      "Built to remove repetitive manual steps from drafting and scheduling technical updates.",
    whatItDoes:
      "Connects trigger events to formatting and scheduled publishing steps using n8n and Make.com.",
  },

  // --- UNPUBLISHED DRAFT (awaiting verified implementation & assets) ---
  {
    id: "draft-coffee-cup-ai",
    slug: "coffee-cup-ai",
    name: "Coffee Cup AI",
    tagline: "Draft — awaiting verified repository implementation and assets.",
    description:
      "Unpublished draft entry for Coffee Cup AI. Will be published once implementation details, technologies, and screenshots are verified.",
    category: "AI EXPERIMENTS",
    status: "IN PROGRESS",
    technologies: [{ name: "AI / ML", stickerId: "gemini" }],
    stickerId: "coffee-cup",
    accentColor: "orange",
    featured: false,
    published: false,
  },
];

export function getPublishedExperiments(): Experiment[] {
  return EXPERIMENTS.filter((e) => e.published);
}

export function getFeaturedExperiments(): Experiment[] {
  return getPublishedExperiments().filter((e) => e.featured);
}

export function getExperimentBySlug(slug: string): Experiment | undefined {
  return getPublishedExperiments().find((e) => e.slug === slug);
}

export function getExperimentCategories(): ExperimentCategory[] {
  const seen = new Set<ExperimentCategory>();
  for (const exp of getPublishedExperiments()) {
    seen.add(exp.category);
  }
  return Array.from(seen);
}

export function getAdjacentExperiments(slug: string): {
  prev: Experiment | null;
  next: Experiment | null;
} {
  const list = getPublishedExperiments();
  const idx = list.findIndex((e) => e.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? list[idx - 1] : null,
    next: idx < list.length - 1 ? list[idx + 1] : null,
  };
}
