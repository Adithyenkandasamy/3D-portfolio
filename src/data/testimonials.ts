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
    "Notes from people I've worked, interned, and built alongside.",
  demoBadge: "FEEDBACK DRAFT — ADD VERIFIED QUOTE",
} as const;

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "feedback-dayanithi",
    reviewerName: "Dayanithi",
    designation: "Internship Friend",
    organization: "Internship Team",
    relationship: "Internship Friend",
    quote:
      "Placeholder feedback slot for Dayanithi — verified quote from our internship collaboration will be added here.",
    profileImage: undefined,
    date: "2026",
    linkedInUrl: undefined,
    isDemo: true,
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
      "Placeholder feedback slot for Gokulakrishnan — verified mentor review will be added here.",
    profileImage: undefined,
    date: "2026",
    linkedInUrl: undefined,
    isDemo: true,
    stickerId: "yellow-star",
    accent: "cobalt",
    rotation: 0.9,
  },
  {
    id: "feedback-aenok-antony",
    reviewerName: "Aenok Antony",
    designation: "Friend & Collaborator",
    organization: "Projects & Collaboration",
    relationship: "Friend",
    quote:
      "Placeholder feedback slot for Aenok Antony — verified feedback from our projects and collaboration will be added here.",
    profileImage: undefined,
    date: "2026",
    linkedInUrl: undefined,
    isDemo: true,
    stickerId: "paper-clip",
    accent: "orange",
    rotation: -0.8,
  },
];
