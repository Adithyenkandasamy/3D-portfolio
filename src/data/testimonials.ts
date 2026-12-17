import type { StickerId } from "@/types/assets";
import type { LabelAccent } from "@/components/typography/EditorialLabel";

export interface Testimonial {
  id: string;
  reviewerName: string;
  designation: string;
  organization: string;
  relationship: string;
  quote: string;
  profileImage?: string;
  date: string;
  linkedInUrl?: string;
  isDemo: boolean;
  stickerId?: StickerId;
  accent?: LabelAccent;
  rotation?: number;
}

export const TESTIMONIALS_HEADER = {
  title: "KIND WORDS FROM GOOD PEOPLE.",
  subtitle:
    "Placeholder notes illustrating how mentor, teammate, and collaborator feedback will appear once verified reviews are added.",
  demoBadge: "DEMO REVIEW — REPLACE BEFORE PUBLISHING",
} as const;

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "demo-mentor-feedback",
    reviewerName: "Arjun Krishnan",
    designation: "Senior Engineering Mentor",
    organization: "Engineering Mentorship Circle",
    relationship: "Mentor Feedback",
    quote:
      "Adithyen approaches unfamiliar problems with genuine curiosity. Instead of stopping at tutorials, he builds working prototypes quickly, asks sharp architectural questions, and iterates until the system feels solid.",
    profileImage: undefined,
    date: "2026",
    linkedInUrl: undefined,
    isDemo: true,
    stickerId: "yellow-star",
    accent: "cobalt",
    rotation: -1.4,
  },
  {
    id: "demo-teammate-feedback",
    reviewerName: "Priya Darshini",
    designation: "Full-Stack Developer",
    organization: "Project Team",
    relationship: "Teammate Feedback",
    quote:
      "Working alongside Adithyen makes fast-paced builds feel calm and structured. He connects frontend interfaces with backend APIs cleanly and is always ready to debug tricky integration issues with the team.",
    profileImage: undefined,
    date: "2026",
    linkedInUrl: undefined,
    isDemo: true,
    stickerId: "paper-clip",
    accent: "orange",
    rotation: 1.2,
  },
  {
    id: "demo-internship-feedback",
    reviewerName: "Karthik Subramanian",
    designation: "Technical Lead",
    organization: "Software Engineering Team",
    relationship: "Internship Feedback",
    quote:
      "During his internship, Adithyen picked up our stack rapidly and contributed to real-world web and AI/OCR workflows. He communicates progress clearly, takes feedback well, and cares about clean implementation.",
    profileImage: undefined,
    date: "2026",
    linkedInUrl: undefined,
    isDemo: true,
    stickerId: "laptop-code",
    accent: "sage",
    rotation: -0.9,
  },
  {
    id: "demo-collaborator-feedback",
    reviewerName: "Meera Nair",
    designation: "Product & AI Collaborator",
    organization: "Hackathon & Prototype Lab",
    relationship: "Collaborator Feedback",
    quote:
      "Adithyen has a knack for turning rough ideas into interactive demos in record time. Whether experimenting with voice pipelines or developer tooling, he balances creative exploration with practical execution.",
    profileImage: undefined,
    date: "2025",
    linkedInUrl: undefined,
    isDemo: true,
    stickerId: "blue-sparkle",
    accent: "pink",
    rotation: 1.5,
  },
  {
    id: "demo-teaching-feedback",
    reviewerName: "Vikramaditya R.",
    designation: "Student Developer",
    organization: "Campus Tech Community",
    relationship: "Teaching Feedback",
    quote:
      "Adithyen explains complex topics like APIs and AI integrations in plain, approachable language. Learning through his hands-on walkthroughs helped me move from theory to shipping my own working projects.",
    profileImage: undefined,
    date: "2025",
    linkedInUrl: undefined,
    isDemo: true,
    stickerId: "smiley-face",
    accent: "yellow",
    rotation: -1.1,
  },
];
