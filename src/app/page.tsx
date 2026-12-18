import fs from "fs";
import path from "path";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/sections/HeroSection";
import { AboutSection } from "@/sections/AboutSection";
import { Testimonials } from "@/components/about/Testimonials";
import { getRecentLetterboxdFilms } from "@/lib/letterboxd";

const JourneySection = dynamic(() =>
  import("@/sections/JourneySection").then((m) => m.JourneySection)
);
const ProjectsSection = dynamic(() =>
  import("@/sections/ProjectsSection").then((m) => m.ProjectsSection)
);
const PlaygroundSection = dynamic(() =>
  import("@/sections/PlaygroundSection").then((m) => m.PlaygroundSection)
);
const CinemaSection = dynamic(() =>
  import("@/sections/CinemaSection").then((m) => m.CinemaSection)
);
const ContactSection = dynamic(() =>
  import("@/sections/ContactSection").then((m) => m.ContactSection)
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

function listMyImages(): string[] {
  const dir = path.join(process.cwd(), "public", "assets", "myimages");
  try {
    return fs
      .readdirSync(dir)
      .filter((f) => /\.(png|jpe?g|webp|avif)$/i.test(f))
      .sort()
      .map((f) => encodeURI(`/assets/myimages/${f}`));
  } catch {
    return [];
  }
}

function resolveResumePdf(): string | undefined {
  const resumeDir = path.join(process.cwd(), "public", "assets", "resume");
  try {
    const pdfs = fs
      .readdirSync(resumeDir)
      .filter((f) => /\.pdf$/i.test(f))
      .sort();
    return pdfs[0] ? `/assets/resume/${pdfs[0]}` : undefined;
  } catch {
    return undefined;
  }
}

export default async function HomePage() {
  const portraits = listPhotos("portraits");
  const workspacePhotos = listPhotos("workspace");
  const lifestylePhotos = listPhotos("lifestyle");
  const myImages = listMyImages();
  const resumeHref = resolveResumePdf();
  const recentFilms = await getRecentLetterboxdFilms(6);

  const findMyImage = (keyword: string) =>
    myImages.find((p) => p.toLowerCase().includes(keyword));

  const heroPortraitSrc =
    portraits.find((p) => p.includes("portrait-professional")) ??
    portraits[0] ??
    findMyImage("guitar") ??
    myImages[0];
  const aboutPrimaryPhotoSrc =
    portraits.find((p) => p.includes("portrait-casual")) ??
    portraits[1] ??
    findMyImage("boat") ??
    myImages[1] ??
    heroPortraitSrc;
  const aboutSecondaryPhotoSrc =
    workspacePhotos[0] ??
    lifestylePhotos[0] ??
    findMyImage("mountain") ??
    myImages[2];
  const aboutTertiaryPhotoSrc =
    lifestylePhotos[1] ?? findMyImage("gym") ?? myImages[3];

  return (
    <div className="min-h-screen bg-[var(--page-bg,var(--bg-cream))] text-[var(--text-charcoal)] transition-colors duration-700">
      <Navbar />

      <main id="main-content">
        <HeroSection portraitSrc={heroPortraitSrc} />

        <AboutSection
          primaryPhotoSrc={aboutPrimaryPhotoSrc}
          secondaryPhotoSrc={aboutSecondaryPhotoSrc}
          tertiaryPhotoSrc={aboutTertiaryPhotoSrc}
          resumeHref={resumeHref}
        />

        <JourneySection />

        <ProjectsSection />

        <PlaygroundSection />

        <section
          id="testimonials"
          aria-label="Testimonials"
          className="scroll-mt-20 overflow-x-clip border-b border-[var(--border-hairline)] py-[var(--section-py)]"
        >
          <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
            <Testimonials />
          </div>
        </section>

        <CinemaSection films={recentFilms} />

        <ContactSection resumeHref={resumeHref} recentFilms={recentFilms} />
      </main>

      <Footer />
    </div>
  );
}
