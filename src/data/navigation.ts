export interface NavLinkItem {
  label: string;
  href: string;
}

export interface SocialLinkItem {
  label: "GitHub" | "LinkedIn";
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Journey", href: "/#journey" },
  { label: "Projects", href: "/#projects" },
  { label: "Playground", href: "/#playground" },
  { label: "Contact", href: "/#contact" },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  { label: "GitHub", href: "https://github.com/Adithyenkandasamy" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/adithyen-k/" },
];

export const AVAILABILITY_STATUS = {
  label: "Available for projects",
  isAvailable: true,
};
