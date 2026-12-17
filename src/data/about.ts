import type { StickerId } from "@/types/assets";
import type { NoteTone } from "@/components/scrapbook/ScrapbookNote";
import type { LabelAccent } from "@/components/typography/EditorialLabel";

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
  sectionTitle: "THE PERSON BEHIND THE CODE.",
  annotation: "not just a developer :)",
  headline: "HEY, I'M ADITHYEN.",
  paragraphs: [
    "I'm a software developer who enjoys turning ideas into working products. I love exploring technology, experimenting with AI, building applications, and understanding how things work behind the scenes.",
    "For me, development is more than writing code. It's about solving problems, creating useful experiences, and constantly learning something new.",
  ],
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
  title: "CURRENTLY DOWN THE RABBIT HOLE...",
  topics: [
    { id: "ai-engineering", label: "AI Engineering", accent: "cobalt", rotation: -1.5 },
    { id: "full-stack", label: "Full-Stack Development", accent: "orange", rotation: 1.2 },
    { id: "backend", label: "Backend Engineering", accent: "sage", rotation: -0.8 },
    { id: "system-design", label: "System Design", accent: "yellow", rotation: 1.6 },
    { id: "mobile-dev", label: "Mobile Development", accent: "pink", rotation: -1.2 },
    { id: "dev-tools", label: "Developer Tools", accent: "neutral", rotation: 0.9 },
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
