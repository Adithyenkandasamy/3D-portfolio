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
    "Reflections from mentors, internship colleagues, and friends I've built and learned alongside.",
  demoBadge: "FEEDBACK DRAFT — ADD VERIFIED QUOTE",
} as const;

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "feedback-dayanithi",
    reviewerName: "Dayanithi",
    designation: "Internship Colleague & Friend",
    organization: "Internship Team",
    relationship: "Internship Colleague",
    quote:
      "Adithyen was a great colleague during our internship — always ready to help with project development and patiently teach concepts whenever anyone needed a hand.",
    profileImage: undefined,
    date: "2026",
    linkedInUrl: undefined,
    isDemo: false,
    stickerId: "laptop-code",
    accent: "sage",
    rotation: -1.1,
  },
  {
    id: "feedback-gokulakrishnan",
    reviewerName: "Gokulakrishnan",
    designation: "Mentor",
    organization: "Mentorship & Guidance",
    relationship: "Mentor",
    quote:
      "More than just an intern, Adithyen is like a brother. He learns and understands things quickly, stays genuinely curious about new technologies, and always tries them out hands-on.",
    profileImage: undefined,
    date: "2026",
    linkedInUrl: undefined,
    isDemo: false,
    stickerId: "yellow-star",
    accent: "cobalt",
    rotation: 0.9,
  },
  {
    id: "feedback-aenok-antony",
    reviewerName: "Aenok Antony",
    designation: "Friend & Collaborator",
    organization: "Peer Learning",
    relationship: "Friend",
    quote:
      "Adithyen is a great guy who breaks down new AI and coding concepts in a way that feels even easier to learn than from a teacher.",
    profileImage: undefined,
    date: "2026",
    linkedInUrl: undefined,
    isDemo: false,
    stickerId: "paper-clip",
    accent: "orange",
    rotation: -0.8,
  },
  {
    id: "feedback-ashwadha-c",
    reviewerName: "Ashwadha C",
    designation: "Friend & Internship Colleague",
    organization: "Internship Team",
    relationship: "Friend & Intern Colleague",
    quote:
      "Adithyen feels like a mentor — he picks up new things fast, makes them much easier to understand, and is a genuinely good teacher.",
    profileImage: undefined,
    date: "2026",
    linkedInUrl: undefined,
    isDemo: false,
    stickerId: "blue-sparkle",
    accent: "pink",
    rotation: 1.0,
  },
];
