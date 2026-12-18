import type { StickerId } from "@/types/assets";
import type { LabelAccent } from "@/components/typography/EditorialLabel";

export type JourneyCategory =
  | "internship"
  | "education"
  | "hackathon"
  | "activity";

export interface Experience {
  id: string;
  organization: string;
  location: string;
  role: string;
  /** Verified against old-frontend/src/constants/index.js — confirm if role title should be updated */
  needsReviewNote?: string;
  category: "internship";
  dateRange: string;
  sortDate: string; // ISO YYYY-MM for chronological sorting
  summary: string;
  responsibilities: string[];
  technologies: { label: string; stickerId?: StickerId }[];
  accent: LabelAccent;
  rotation: number;
  stickerId: StickerId;
  photoSrc?: string;
  externalUrl?: string;
}

export interface Hackathon {
  id: string;
  eventName: string;
  organizer: string;
  date: string;
  sortDate: string;
  location?: string;
  projectName: string;
  teamMembers?: string[];
  result?: string;
  description: string;
  technologies: string[];
  certificateSrc?: string;
  photoSrc?: string;
  externalUrl?: string;
}

export interface TechnicalActivity {
  id: string;
  category:
    | "Teaching & Mentoring"
    | "Workshop"
    | "Hackathon"
    | "Research & Experimentation"
    | "Community"
    | "Collaborative Project";
  title: string;
  period: string;
  sortDate: string;
  description: string;
  stickerId: StickerId;
  externalUrl?: string;
}

export interface JourneyMilestone {
  id: string;
  yearLabel: string;
  dateRange: string;
  sortDate: string;
  category: JourneyCategory;
  title: string;
  organization: string;
  summary: string;
  details: string[];
  technologies: string[];
  stickerId: StickerId;
  accent: LabelAccent;
  side: "left" | "right";
  certificateUrl?: string;
  teamPhotoSrc?: string;
}

export const JOURNEY_HEADER = {
  sectionLabel: "THE JOURNEY SO FAR — 002",
  sectionTitle: "EVERY STEP BUILDS THE NEXT.",
  subtitle:
    "A collection of experiences, experiments, challenges, and lessons that shaped my journey as a developer.",
  annotation: "milestones & lessons",
} as const;

export const EXPERIENCES: Experience[] = [
  {
    id: "sns-square-hub",
    organization: "SNS Square Hub",
    location: "Coimbatore",
    role: "Software Intern",
    category: "internship",
    dateRange: "Feb 2026 – Apr 2026 (3 months)",
    sortDate: "2026-02",
    summary:
      "Built scalable full-stack web applications and integrated AI, Computer Vision, OCR, and multimodal models into production-ready software systems.",
    responsibilities: [
      "Developed scalable web applications using Next.js and FastAPI, focusing on clean architecture, API design, and performance optimization.",
      "Worked with AI, Computer Vision, OCR, and multimodal models, integrating intelligent document processing and automation solutions into real-world applications.",
      "Gained hands-on experience with LLM concepts, tokenization, prompt engineering, and AI model integration while contributing to production-ready software systems.",
    ],
    technologies: [
      { label: "Next.js", stickerId: "nextjs" },
      { label: "FastAPI", stickerId: "fastapi" },
      { label: "Python", stickerId: "python" },
      { label: "AI & OCR", stickerId: "gemini" },
    ],
    accent: "cobalt",
    rotation: -1.1,
    stickerId: "laptop-code",
    photoSrc: "/assets/snsinterhsipgroupimage.jpeg",
  },
  {
    id: "magizh-technologies",
    organization: "Magizh Technologies",
    location: "Sathyamangalam",
    role: "AI/ML Engineering Intern",
    needsReviewNote:
      "Repo source lists 'AI/ML Engineering Intern' (03/07/2025 – 22/07/2025); confirm if 'Python Development Intern' is preferred.",
    category: "internship",
    dateRange: "03 Jul 2025 – 22 Jul 2025",
    sortDate: "2025-07",
    summary:
      "Developed and integrated AI/ML models into Python web applications using Flask and FastAPI, with a focus on computer vision, NLP, and model optimization.",
    responsibilities: [
      "Developed and integrated AI/ML models into Python web applications using Flask and FastAPI.",
      "Implemented computer vision and NLP solutions for real-world business applications.",
      "Deployed scalable AI solutions with focus on model optimization and performance.",
    ],
    technologies: [
      { label: "Python", stickerId: "python" },
      { label: "FastAPI", stickerId: "fastapi" },
      { label: "Flask" },
      { label: "CV & NLP", stickerId: "gemini" },
    ],
    accent: "orange",
    rotation: 1.2,
    stickerId: "python",
  },
];

/**
 * TODO: Add verified hackathon entries here when event details, dates, and outcomes are confirmed.
 * Example shape:
 * {
 *   id: "hackathon-id",
 *   eventName: "Event Name",
 *   organizer: "Organizer",
 *   date: "Month Year",
 *   sortDate: "YYYY-MM",
 *   location: "City",
 *   projectName: "Project Name",
 *   result: "Participant / Finalist",
 *   description: "Short project description.",
 *   technologies: ["Next.js", "Python"],
 * }
 */
export const HACKATHONS: Hackathon[] = [
  {
    id: "cryptora-26",
    eventName: "CRYPTORA’26 – 24 Hours Hackathon",
    organizer: "Sasurie College of Engineering",
    date: "09 & 10 Oct 2026",
    sortDate: "2026-10",
    location: "Vijayamangalam, Tiruppur",
    projectName: "RESQ",
    result: "Winner (1st Place)",
    description:
      "Won first place with RESQ, an emergency coordination platform featuring real-time hospital matching, concurrency-safe bed reservations, emergency coordination, and AI-assisted handovers.",
    technologies: ["FastAPI", "React", "PostgreSQL", "Socket.IO", "Groq AI"],
    certificateSrc: "/assets/hackathons/Cryptoracetificate image.jpeg",
    photoSrc: "/assets/hackathons/Cryptora hackathon group photo.jpeg",
  },
  {
    id: "code-cubicle-5",
    eventName: "Code Cubicle 5.0 Hackathon",
    organizer: "Geek Room",
    date: "27 Sept 2025",
    sortDate: "2025-09",
    location: "Microsoft Office, Bangalore",
    projectName: "Real-Time Streaming Pipeline",
    result: "Finalist (Offline Final Round)",
    description:
      "Selected for the offline final round at Microsoft Office, Bangalore. Built a real-time streaming pipeline using Pathway.",
    technologies: ["Python", "Pathway", "Streaming Pipelines"],
    certificateSrc: "/assets/hackathons/CodeCubical.jpeg",
    photoSrc: "/assets/hackathons/codecubical group image.jpeg",
  },
  {
    id: "dev-jams-26",
    eventName: "DevJams’26 (graVITas ’26)",
    organizer: "VIT Vellore",
    date: "Sept 2026",
    sortDate: "2026-09",
    location: "VIT Vellore",
    projectName: "Satellite Thermal Analysis Tool",
    result: "Participant",
    description:
      "Participated in DevJams’26 during graVITas 2026 and built a satellite thermal analysis tool using NASA open APIs to identify thermal anomalies.",
    technologies: ["Python", "NASA Open APIs", "Thermal Analysis"],
    certificateSrc: "/assets/hackathons/Dev jams hackathon certificate image.png",
    photoSrc: "/assets/hackathons/devjamsgroup image.jpeg",
  },
  {
    id: "visa-iit-madras",
    eventName: "VISA 24Hrs AI Hackathon",
    organizer: "Shaastra, IIT Madras",
    date: "04 Jan 2026",
    sortDate: "2026-01",
    location: "IIT Madras, Chennai",
    projectName: "AI/ML Insurance Inspection System",
    result: "Participant",
    description:
      "Presented an AI/ML insurance inspection system for automated vehicle damage assessment.",
    technologies: ["Python", "Computer Vision", "AI / ML"],
    certificateSrc: "/assets/hackathons/visahackathoncertificateimage.png",
    photoSrc: "/assets/hackathons/visahackathongroupimage.jpeg",
  },
  {
    id: "bit-hackathon",
    eventName: "LUNARA’26 Hackathon (BIT)",
    organizer: "Bannari Amman Institute of Technology",
    date: "10 Apr 2026",
    sortDate: "2026-04",
    projectName: "Learning Agent (VS Code Extension)",
    result: "Participant",
    description:
      "Built an AI developer learning agent as a VS Code extension using context chunking to support developer learning workflows.",
    technologies: ["TypeScript", "VS Code Extension", "Context Chunking", "AI"],
    certificateSrc: "/assets/hackathons/bit-lunara26-certificate.jpg",
    photoSrc: "/assets/hackathons/bithackathongroup image.jpeg",
  },
];

/**
 * TODO: Add verified workshops, mentoring, or community activities here as they are confirmed.
 */
export const TECHNICAL_ACTIVITIES: TechnicalActivity[] = [];

const RAW_MILESTONES: JourneyMilestone[] = [
  {
    id: "milestone-sns-college",
    yearLabel: "FOUNDATION",
    dateRange: "Academic Foundation",
    sortDate: "2024-01",
    category: "education",
    title: "Engineering & Computer Science",
    organization: "SNS College of Technology",
    summary:
      "Built core foundations in software engineering, problem-solving, and AI/ML exploration.",
    details: [
      "Focused on Python, full-stack web development, and understanding how systems work behind the scenes.",
      "Started turning ideas into hands-on projects across AI, computer vision, and web applications.",
    ],
    technologies: ["Python", "JavaScript", "React", "System Foundations"],
    stickerId: "notebook-pen",
    accent: "sage",
    side: "left",
  },
  {
    id: "milestone-magizh",
    yearLabel: "JUL 2025",
    dateRange: "03 Jul 2025 – 22 Jul 2025",
    sortDate: "2025-07",
    category: "internship",
    title: "AI/ML Engineering Intern",
    organization: "Magizh Technologies · Sathyamangalam",
    summary:
      "First industry internship integrating AI/ML, computer vision, and NLP into Python web apps.",
    details: [
      "Developed and integrated AI/ML models into Python web applications using Flask and FastAPI.",
      "Implemented computer vision and NLP solutions for real-world business applications.",
      "Focused on model optimization and deployment performance.",
    ],
    technologies: ["Python", "FastAPI", "Flask", "Computer Vision", "NLP"],
    stickerId: "python",
    accent: "orange",
    side: "right",
    certificateUrl: "/assets/magizhintership1.jpeg",
  },
  {
    id: "milestone-sns-hub",
    yearLabel: "2026",
    dateRange: "Feb 2026 – Apr 2026",
    sortDate: "2026-02",
    category: "internship",
    title: "Software Intern",
    organization: "SNS Square Hub · Coimbatore",
    summary:
      "Three-month internship building scalable Next.js & FastAPI apps with OCR, CV, and LLMs.",
    details: [
      "Developed scalable web applications using Next.js and FastAPI with clean architecture and API design.",
      "Worked with AI, Computer Vision, OCR, and multimodal models for intelligent document processing.",
      "Applied LLM concepts, tokenization, and prompt engineering in production-ready systems.",
    ],
    technologies: ["Next.js", "FastAPI", "Computer Vision", "OCR", "LLMs"],
    stickerId: "nextjs",
    accent: "cobalt",
    side: "left",
    certificateUrl: "/assets/snsinternshp.jpeg",
    teamPhotoSrc: "/assets/snsinterhsipgroupimage.jpeg",
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [...RAW_MILESTONES].sort(
  (a, b) => a.sortDate.localeCompare(b.sortDate)
);
