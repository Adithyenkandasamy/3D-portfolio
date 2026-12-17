"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { NAV_LINKS } from "@/data/navigation";
import { CONTACT_INFO, FOOTER_COPY } from "@/data/contact";
import { BrandMark } from "@/components/ui/BrandMark";
import { Sticker } from "@/components/stickers/Sticker";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Footer() {
  const reducedMotion = useReducedMotion();
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-paper)]/80 py-12">
      <div className="mx-auto flex max-w-[var(--container-max)] flex-col gap-10 px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          {/* Brand & Tagline */}
          <div className="space-y-3">
            <Link href="/#home" aria-label="ADITHYEN Home">
              <BrandMark size="md" variant="dark" showWordmark />
            </Link>
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--text-secondary)]">
              {FOOTER_COPY.tagline}
            </p>
            <p className="font-handwritten text-2xl text-[var(--text-charcoal)]">
              {FOOTER_COPY.closingNote}
            </p>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs font-semibold uppercase tracking-[0.09em] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-charcoal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Socials & Back to Top */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={CONTACT_INFO.mailto}
              aria-label="Send email to adithyen1@gmail.com"
              className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-cream)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
            >
              Email
            </a>
            {CONTACT_INFO.socials.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.label} (opens in new tab)`}
                className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-cream)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
              >
                {s.label}
              </a>
            ))}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-charcoal)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--bg-paper)] transition-colors hover:bg-[var(--accent-cobalt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--text-secondary)]">
          <span>© {year} ADITHYEN®. All rights reserved.</span>
          <div className="flex items-center gap-2">
            <Sticker id="adithyen-stamp" width={88} rotation={-2} decorative interactive={false} />
          </div>
        </div>
      </div>
    </footer>
  );
}
