export const SITE_CONFIG = {
  /**
   * Replace NEXT_PUBLIC_SITE_URL in production environment variables before launch.
   * Placeholder used when no production domain is configured.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://adithyen.example",
  name: "ADITHYEN® — THE DIGITAL PLAYGROUND",
  shortName: "ADITHYEN®",
  description:
    "Personal developer portfolio of Adithyen — software developer and creative builder exploring AI, full-stack engineering, and interactive web experiences.",
  ogImage: "/assets/branding/og-image.png",
  author: {
    name: "Adithyen",
    email: "adithyen1@gmail.com",
    github: "https://github.com/Adithyenkandasamy",
    linkedin: "https://www.linkedin.com/in/adithyen-k/",
    discord: "https://discord.com/users/1473954264283090944",
  },
} as const;
