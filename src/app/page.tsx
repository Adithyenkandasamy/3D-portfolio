import fs from "fs";
import path from "path";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/navigation/Navbar";
import { HeroSection } from "@/sections/HeroSection";
import { AboutSection } from "@/sections/AboutSection";

const JourneySection = dynamic(() =>
  import("@/sections/JourneySection").then((m) => m.JourneySection)
);
const ProjectsSection = dynamic(() =>
  import("@/sections/ProjectsSection").then((m) => m.ProjectsSection)
);
const SkillsSection = dynamic(() =>
  import("@/sections/SkillsSection").then((m) => m.SkillsSection)
);
const PlaygroundSection = dynamic(() =>
  import("@/sections/PlaygroundSection").then((m) => m.PlaygroundSection)
);

function listPhotos(subfolder: "portraits" | "workspace" | "lifestyle"): string[] {
  const dir = path.join(process.cwd(), "public", "assets", "photography", subfolder);
  try {
    return fs
      .readdirSync(dir)
      .filter((f) => /\.(png|jpe?g|webp|avif)$/i.test(f))
      .sort()
      .map((f) => `/assets/photography/${subfolder}/${f}`);
  } catch {
    return [];
  }
}

const UPCOMING_SECTIONS = [
  { id: "contact", label: "Contact" },
] as const;

export default function HomePage() {
  const portraits = listPhotos("portraits");
  const workspacePhotos = listPhotos("workspace");
  const lifestylePhotos = listPhotos("lifestyle");

  const heroPortraitSrc =
    portraits.find((p) => p.includes("portrait-professional")) ?? portraits[0];
  const aboutPrimaryPhotoSrc =
    portraits.find((p) => p.includes("portrait-casual")) ?? portraits[1] ?? heroPortraitSrc;
  const aboutSecondaryPhotoSrc = workspacePhotos[0] ?? lifestylePhotos[0];

  return (
    <div className="min-h-screen bg-[var(--bg-cream)] text-[var(--text-charcoal)]">
      <Navbar />

      <main>
        <HeroSection portraitSrc={heroPortraitSrc} />

        <AboutSection
          primaryPhotoSrc={aboutPrimaryPhotoSrc}
          secondaryPhotoSrc={aboutSecondaryPhotoSrc}
        />

        <JourneySection />

        <ProjectsSection />

        <SkillsSection />

        <PlaygroundSection />

        {/* Anchor targets for upcoming phases (Phase 04+) */}
        <div className="mx-auto max-w-[var(--container-max)] px-5 pb-16 sm:px-8 lg:px-12">
          {UPCOMING_SECTIONS.map((sec) => (
            <section
              key={sec.id}
              id={sec.id}
              data-section-mood={sec.id}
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
