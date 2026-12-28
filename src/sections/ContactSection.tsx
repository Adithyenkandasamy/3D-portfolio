"use client";

import { useState } from "react";
import { Check, Copy, Download, ExternalLink, Film, GitBranch, Mail } from "lucide-react";
import { CONTACT_INFO } from "@/data/contact";
import { LETTERBOXD_PROFILE_URL, type LetterboxdFilm } from "@/lib/letterboxd";
import { CompactCinemaBox } from "@/components/contact/CompactCinemaBox";
import { DinoGame } from "@/components/contact/DinoGame";
import { SectionHeading } from "@/components/typography/SectionHeading";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { PaperCard } from "@/components/scrapbook/PaperCard";
import { ScrapbookNote } from "@/components/scrapbook/ScrapbookNote";
import { DecorativeArrow } from "@/components/scrapbook/DecorativeArrow";
import { Sticker } from "@/components/stickers/Sticker";
import { InteractiveSticker } from "@/components/stickers/InteractiveSticker";
import { FloatingSticker } from "@/components/stickers/FloatingSticker";
import { StickerMusicPlayer } from "@/components/music/StickerMusicPlayer";
import { GitHubIcon } from "@/components/ui/GitHubIcon";

function SocialGlyph({ id }: { id: "github" | "linkedin" | "discord" | "gitbuddy" }) {
  if (id === "github") {
    return <GitHubIcon className="h-4 w-4" />;
  }
  if (id === "gitbuddy") {
    return <GitBranch className="h-4 w-4" aria-hidden="true" />;
  }
  if (id === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

export interface ContactSectionProps {
  resumeHref?: string;
  recentFilms?: LetterboxdFilm[];
}

export function ContactSection({
  resumeHref,
  recentFilms = [],
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      data-section-mood="contact"
      aria-label="Contact and Resume"
      className="scroll-mt-20 overflow-x-clip py-[var(--section-py)]"
    >
      <div className="flex w-full flex-col gap-14 px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <SectionHeading
              label={CONTACT_INFO.sectionLabel}
              labelAccent="coral"
              title={CONTACT_INFO.heading}
              subtitle={CONTACT_INFO.supportingText}
              withUnderline
            />
          </div>

          <div className="flex items-center gap-3 self-start lg:self-end">
            <DecorativeArrow variant="curved" width={54} rotation={12} />
            <FloatingSticker
              id="available-badge"
              width={118}
              rotation={-4}
              floatY={4}
              decorative
            />
            <InteractiveSticker
              id="coffee-cup"
              width={62}
              rotation={6}
              hoverLabel="LET'S CHAT"
            />
          </div>
        </div>

        {/* Main Scrapbook Contact Spread */}
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Primary Email, Actions & Music Sticker */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <PaperCard variant="paper" rotation={-0.5} withTape className="flex flex-col gap-5 p-6 sm:p-8">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <EditorialLabel accent="cobalt">Direct Inbox</EditorialLabel>
                  <Sticker id="yellow-star" width={36} rotation={14} decorative interactive={false} />
                </div>

                <div>
                  <p className="font-handwritten text-2xl text-[var(--text-secondary)]">
                    drop me a line anytime
                  </p>
                  <a
                    href={CONTACT_INFO.mailto}
                    className="font-display mt-1 inline-block break-all text-2xl font-bold tracking-tight text-[var(--text-charcoal)] underline decoration-[var(--accent-yellow)] decoration-4 underline-offset-4 transition-colors hover:text-[var(--accent-cobalt)] sm:text-3xl"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>

                {/* Clear Recruiter / Hiring Snapshot */}
                <dl className="grid gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-cream)]/75 p-4 sm:grid-cols-2">
                  {CONTACT_INFO.hiringSummary.map((item) => (
                    <div key={item.label} className="space-y-0.5">
                      <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--accent-cobalt)]">
                        {item.label}
                      </dt>
                      <dd className="text-xs font-medium leading-snug text-[var(--text-charcoal)]">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={CONTACT_INFO.mailto}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--text-charcoal)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.09em] text-[var(--bg-paper)] shadow-[var(--shadow-paper)] transition-colors hover:bg-[var(--accent-cobalt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] sm:w-auto"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Let&apos;s Talk</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.09em] text-[var(--text-charcoal)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] sm:w-auto"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[var(--accent-cobalt)]" aria-hidden="true" />
                      <span>Copied Email!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                {resumeHref ? (
                  <a
                    href={resumeHref}
                    download
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-orange)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.09em] text-[var(--text-charcoal)] shadow-[var(--shadow-paper)] transition-colors hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] sm:w-auto"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                ) : (
                  <span
                    className="inline-flex items-center gap-2 rounded-full border border-dashed border-[var(--border-strong)] bg-[var(--bg-cream)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]"
                    title="Add your PDF to public/assets/resume/"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Resume PDF Pending</span>
                  </span>
                )}
              </div>
            </PaperCard>

            <div className="grid w-full grid-cols-1 gap-4 pt-1 sm:grid-cols-3 sm:items-stretch">
              <div className="min-w-0 w-full sm:aspect-square">
                <StickerMusicPlayer className="h-full w-full justify-between p-3" />
              </div>
              <div className="min-w-0 w-full sm:aspect-square">
                <CompactCinemaBox films={recentFilms} />
              </div>
              <div className="min-w-0 w-full sm:aspect-square">
                <PaperCard
                  variant="cream"
                  rotation={1.1}
                  withTape
                  className="flex h-full w-full flex-col justify-between gap-2 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <EditorialLabel accent="yellow">OFF CODE</EditorialLabel>
                    <Sticker
                      id="paper-clip"
                      width={26}
                      rotation={12}
                      decorative
                      interactive={false}
                    />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display text-sm font-bold leading-tight tracking-tight text-[var(--text-charcoal)]">
                      Cinema &amp; Curiosity
                    </h3>
                    <p className="text-[11px] leading-snug text-[var(--text-secondary)]">
                      Not just code — music, series, anime &amp; cinema keep the
                      mind fresh. Got my spark for coding &amp; AI from{" "}
                      <span className="font-semibold text-[var(--text-charcoal)]">
                        Avengers
                      </span>{" "}
                      😊
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-dashed border-[var(--border-strong)] pt-1.5">
                    <span className="font-handwritten text-sm text-[var(--accent-cobalt)]">
                      always inspired
                    </span>
                    <div className="flex items-center gap-1.5">
                      <Sticker id="camera" width={22} rotation={-8} decorative />
                      <Sticker id="headphones" width={22} rotation={8} decorative />
                      <Sticker id="yellow-star" width={20} rotation={14} decorative />
                    </div>
                  </div>
                </PaperCard>
              </div>
            </div>
          </div>

          {/* Right: Social Channels & Note */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <PaperCard variant="cream" rotation={0.6} className="flex flex-1 flex-col justify-between gap-5 p-6 sm:p-7">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <EditorialLabel accent="sage">Elsewhere</EditorialLabel>
                  <Sticker id="paper-clip" width={40} rotation={12} decorative interactive={false} />
                </div>
                <p className="pt-1 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                  Software builder. AI explorer. Cinema lover.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {CONTACT_INFO.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (opens in new tab)`}
                    className="group flex items-center justify-between gap-3 rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-4 py-3 text-sm font-semibold text-[var(--text-charcoal)] shadow-[var(--shadow-paper)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
                  >
                    <span className="flex items-center gap-3">
                      <SocialGlyph id={social.id} />
                      <span>{social.label}</span>
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] group-hover:text-[var(--text-charcoal)]">
                      <span>{social.handle}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </a>
                ))}

                <a
                  href={LETTERBOXD_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Letterboxd (opens in new tab)"
                  className="group flex items-center justify-between gap-3 rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-4 py-3 text-sm font-semibold text-[var(--text-charcoal)] shadow-[var(--shadow-paper)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--accent-yellow)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
                >
                  <span className="flex items-center gap-3">
                    <Film className="h-4 w-4" aria-hidden="true" />
                    <span>Letterboxd</span>
                  </span>
                  <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] group-hover:text-[var(--text-charcoal)]">
                    <span>i_adhii</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </PaperCard>

            <ScrapbookNote tone="pink" rotation={-1.2} className="p-5">
              <p className="font-handwritten text-2xl font-bold text-[var(--text-charcoal)]">
                always up for building something meaningful.
              </p>
            </ScrapbookNote>

            <DinoGame />
          </div>
        </div>

        {/* Final Cinema Closing Copy */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-[var(--border-hairline)] pt-8 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-2xl">
              LET&apos;S BUILD SOMETHING WORTH WATCHING.
            </h3>
            <p className="text-sm text-[var(--text-secondary)]">
              Open to thoughtful projects, useful systems, and new ideas.
            </p>
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
            Software builder · AI explorer · Cinema lover
          </p>
        </div>
      </div>
    </section>
  );
}
