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
    reviewerName: "Mentor Feedback",
    designation: "Mentor",
    organization: "Mentorship & Guidance",
    relationship: "Mentor",
    quote:
      "Adithyen shows genuine curiosity and enthusiasm when exploring new technologies. His willingness to learn, experiment, and turn ideas into practical implementations is something I appreciate.",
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
    reviewerName: "Teammate Feedback",
    designation: "Hackathon Teammate",
    organization: "Collaborative Build",
    relationship: "Hackathon Teammate",
    quote:
      "Working with Adithyen is an interesting experience. He enjoys exploring different approaches, discussing ideas, and finding practical ways to solve development challenges.",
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
    reviewerName: "Internship Feedback",
    designation: "Internship Colleague",
    organization: "Engineering Team",
    relationship: "Internship Colleague",
    quote:
      "Adithyen is enthusiastic about learning and working with modern technologies. He actively explores new tools and enjoys contributing to application development.",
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
    reviewerName: "Collaborator Feedback",
    designation: "Project Collaborator",
    organization: "Technical Project",
    relationship: "Project Collaborator",
    quote:
      "One thing I appreciate about working with Adithyen is his interest in turning concepts into working applications. He enjoys experimenting, discussing improvements, and building things together.",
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
    reviewerName: "Teaching Feedback",
    designation: "Teaching and Mentoring",
    organization: "Peer Learning",
    relationship: "Teaching and Mentoring",
    quote:
      "Adithyen enjoys sharing technical knowledge and explaining concepts through practical examples. His interest in helping others understand technology makes collaboration enjoyable.",
    profileImage: undefined,
    date: "2025",
    linkedInUrl: undefined,
    isDemo: true,
    stickerId: "smiley-face",
    accent: "yellow",
    rotation: -1.1,
  },
];
