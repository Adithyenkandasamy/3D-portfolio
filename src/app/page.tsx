import fs from "fs";
import path from "path";
import { Navbar } from "@/components/navigation/Navbar";
import { HeroSection } from "@/sections/HeroSection";

function resolveOwnerPortrait(): string | undefined {
  const portraitsDir = path.join(
    process.cwd(),
    "public",
    "assets",
    "photography",
    "portraits"
  );
  try {
    const files = fs
      .readdirSync(portraitsDir)
      .filter((f) => /\.(png|jpe?g|webp|avif)$/i.test(f))
      .sort();
    const preferred =
      files.find((f) => f.startsWith("portrait-professional")) ?? files[0];
    return preferred ? `/assets/photography/portraits/${preferred}` : undefined;
  } catch {
    return undefined;
  }
}

const UPCOMING_SECTIONS = [
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "projects", label: "Projects" },
  { id: "playground", label: "Playground" },
  { id: "contact", label: "Contact" },
] as const;

export default function HomePage() {
  const portraitSrc = resolveOwnerPortrait();

  return (
    <div className="min-h-screen bg-[var(--bg-cream)] text-[var(--text-charcoal)]">
      <Navbar />

      <main>
        <HeroSection portraitSrc={portraitSrc} />

        {/* Anchor targets for Phase 02 navigation & CTA scroll verification (full sections in Phase 03+) */}
        <div className="mx-auto max-w-[var(--container-max)] px-5 pb-16 sm:px-8 lg:px-12">
          {UPCOMING_SECTIONS.map((sec) => (
            <section
              key={sec.id}
              id={sec.id}
              aria-label={sec.label}
              className="scroll-mt-20 border-b border-[var(--border-hairline)] py-8 last:border-b-0"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                {sec.label} — Coming in next phase
              </p>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
