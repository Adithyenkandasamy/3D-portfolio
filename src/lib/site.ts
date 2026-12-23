export const SITE_CONFIG = {
  /**
   * Production domain (override with NEXT_PUBLIC_SITE_URL in Vercel env if using a custom domain).
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://adhii-webpage.vercel.app",
  name: "ADITHYEN® — THE DIGITAL PLAYGROUND",
  shortName: "ADITHYEN®",
  description:
    "Personal developer portfolio of Adithyen K — Full-Stack Developer and AI/ML Engineer building reliable backend systems, Next.js web apps, and practical AI tools.",
  keywords: [
    "Adithyen K",
    "Adithyen",
    "Software Developer Portfolio",
    "Full-Stack Developer",
    "AI/ML Engineer",
    "FastAPI",
    "Next.js",
    "Python",
    "TypeScript",
    "System Design",
  ],
  ogImage: "/assets/branding/og-image.png",
  author: {
    name: "Adithyen K",
    email: "adithyen1@gmail.com",
    github: "https://github.com/Adithyenkandasamy",
    linkedin: "https://www.linkedin.com/in/adithyen-k/",
    discord: "https://discord.com/users/1473954264283090944",
    letterboxd: "https://letterboxd.com/i_adhii/",
  },
} as const;
