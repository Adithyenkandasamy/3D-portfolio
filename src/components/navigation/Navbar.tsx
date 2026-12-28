"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { NavbarMusicSticker } from "@/components/music/NavbarMusicSticker";
import { AVAILABILITY_STATUS, NAV_LINKS, SOCIAL_LINKS } from "@/data/navigation";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_EDITORIAL } from "@/lib/motion";

const SECTION_IDS = [
  "home",
  "about",
  "journey",
  "projects",
  "playground",
  "contact",
] as const;

function SocialIcon({ label }: { label: "GitHub" | "LinkedIn" }) {
  if (label === "GitHub") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-3.5 w-3.5"
        aria-hidden="true"
      >
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-3.5 w-3.5"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const reducedMotion = useReducedMotion();

  const closeMenu = () => setMobileOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) {
      return;
    }

    const visibility = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibility.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0,
          );
        }

        let bestId: string | null = null;
        let bestRatio = 0;

        for (const id of SECTION_IDS) {
          const ratio = visibility.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: "-18% 0px -58% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-[rgba(32,32,32,0.09)] shadow-[0_4px_20px_rgba(32,32,32,0.06)] ${
          reducedMotion ? "" : "transition-[background-color,box-shadow] duration-300 ease-out"
        } ${
          scrolled
            ? "bg-[rgba(255,253,248,0.97)]"
            : "bg-[rgba(255,253,248,0.92)]"
        }`}
      >
      <div className="flex h-14 w-full items-center justify-between gap-2 px-3.5 sm:h-16 sm:gap-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Left: Brand + Availability */}
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <Link
            href="#home"
            aria-label="ADITHYEN Home"
            className="transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-cream)]"
          >
            <BrandMark size="sm" variant="dark" showWordmark />
          </Link>

          <span
            aria-hidden="true"
            className="hidden h-3.5 w-px bg-[var(--border-strong)] xl:inline-block"
          />

          <div className="hidden items-center gap-2 xl:inline-flex">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {!reducedMotion && AVAILABILITY_STATUS.isAvailable && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-sage)] opacity-75" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-sage)]" />
            </span>
            <span className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--text-secondary)]">
              {AVAILABILITY_STATUS.label}
            </span>
          </div>
        </div>

        {/* Center: Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-3.5 lg:gap-5 xl:gap-7">
            {NAV_LINKS.map((item) => {
              const sectionId = item.href.replace(/^\/?#/, "");
              const isActive = activeSection === sectionId;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`group relative py-1 text-xs font-medium uppercase tracking-[0.09em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-cream)] ${
                      isActive
                        ? "text-[var(--text-charcoal)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-charcoal)]"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 h-[1.5px] w-full origin-left bg-[var(--accent-cobalt)] ${
                        reducedMotion ? "" : "transition-transform duration-200"
                      } ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: Music Sticker + Socials + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <NavbarMusicSticker />
          <div className="hidden items-center gap-2 sm:flex">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} (opens in new tab)`}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-charcoal)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
              >
                <SocialIcon label={social.label} />
                <span className="hidden xl:inline">{social.label}</span>
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] text-[var(--text-charcoal)] transition-colors hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            initial={reducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.25, ease: EASE_EDITORIAL }
            }
            className="overflow-hidden border-t border-[rgba(32,32,32,0.09)] bg-[rgba(255,253,248,0.98)] md:hidden"
          >
            <div className="flex w-full flex-col gap-4 px-5 py-5">
              <div className="flex items-center gap-2">
                <span
                  className="inline-flex h-2 w-2 rounded-full bg-[var(--accent-sage)]"
                  aria-hidden="true"
                />
                <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                  {AVAILABILITY_STATUS.label}
                </span>
              </div>

              <ul className="flex flex-col divide-y divide-[rgba(32,32,32,0.09)]">
                {NAV_LINKS.map((item) => {
                  const sectionId = item.href.replace(/^\/?#/, "");
                  const isActive = activeSection === sectionId;

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        aria-current={isActive ? "location" : undefined}
                        className={`flex items-center justify-between py-3 text-sm font-semibold uppercase tracking-[0.08em] transition-colors ${
                          isActive
                            ? "text-[var(--accent-cobalt)]"
                            : "text-[var(--text-charcoal)] hover:text-[var(--accent-cobalt)]"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-cobalt)]"
                            />
                          )}
                          {item.label}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="flex items-center gap-3 pt-1">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(32,32,32,0.09)] bg-[rgba(255,253,248,0.85)] px-3.5 py-2 text-xs font-medium text-[var(--text-charcoal)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--accent-yellow)]"
                  >
                    <SocialIcon label={social.label} />
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      </header>
      <div aria-hidden="true" className="h-14 w-full sm:h-16" />
    </>
  );
}
