# ARCHITECTURE.md — ADITHYEN®: The Digital Playground

## 1. Folder Structure

```text
src/
├── app/                    # Next.js App Router entrypoints (layout, page, /projects/[slug], /playground/[slug])
├── components/
│   ├── cursor/             # CustomStickerCursor (desktop paper pointer)
│   ├── hero/               # InteractiveName, AnimatedCharacter, BrandEmblem, HeroSticker
│   ├── layout/             # SmoothScrollProvider, SectionColorTransition, InitialLoader
│   ├── media/              # CinematicVideo (viewport-aware loop + poster fallback)
│   ├── music/              # MusicPlaybackController, VinylRecord, StickerMusicPlayer, FloatingMusicSticker
│   ├── navigation/         # Navbar
│   ├── projects/           # FeaturedProject, ProjectGallery, ProjectFilter, ProjectCaseStudy
│   ├── playground/         # StickerPlayground, FeaturedExperiment, ExperimentDetail
│   ├── scrapbook/          # PaperCard, Polaroid, ScrapbookNote, DecorativeArrow
│   ├── skills/             # TechnologyWall, TechnologyCategoryExplorer, DevelopmentWorkflow
│   ├── stickers/           # Sticker, StickerCluster, InteractiveSticker, FloatingSticker
│   ├── typography/         # SplitText, WordReveal, CharacterReveal, LineReveal, ScrollTextReveal
│   └── ui/                 # BrandMark, EditorialButton, GitHubIcon
├── data/                   # Typed content modules (about, journey, projects, skills, experiments, music, navigation)
├── hooks/                  # useReducedMotion, useSmoothScroll
├── lib/                    # assets.ts (centralized sticker registry), motion.ts
├── sections/               # HeroSection, AboutSection, JourneySection, ProjectsSection, SkillsSection, PlaygroundSection
├── styles/                 # tokens.css (CSS variables)
└── types/                  # assets.ts (StickerId, AssetCategory, AssetEntry)

public/
└── assets/
    ├── branding/           # adithyen-emblem.png, paper-cursor.png, pointer-hand.png
    ├── music/              # Owner-supplied .mp3 tracks + covers/ + README.md
    ├── photography/        # Owner-supplied photo slots + README.md
    ├── stickers/           # Extracted transparent PNGs across 8 categories
    ├── videos/             # Seamless looping MP4 clips + static PNG posters
    └── source/             # Original 4x4 sprite sheets, previews, extraction scripts
```

*(Future Phase 02+ directories such as `src/sections/`, `src/data/`, `src/components/hero/`, and `src/components/navigation/` will be added as sections are built.)*

## 2. Component Responsibilities
- **Asset Layer (`src/lib/assets.ts`)**: Single source of truth mapping all 64 `StickerId`s to file paths, intrinsic dimensions, categories, and default accessibility alt text.
- **Primitive Layer (`src/components/*`)**: Reusable, theme-token-driven UI building blocks with built-in Framer Motion support and `prefers-reduced-motion` guards.
- **App Layer (`src/app/*`)**: Server-rendered routes composing sections and passing typed data.

## 3. Data Organization (Planned Phase 02)
- Structured TypeScript modules in `src/data/` (`projects.ts`, `experience.ts`, `skills.ts`, `navigation.ts`) will hold typed portfolio content populated from verified owner details.

## 4. Rendering Strategy
- **Static / Server Components by default** for fast TTFB and minimal client JS bundle.
- **Client boundaries (`"use client"`)** isolated to interactive motion primitives, Lenis smooth scroll, and future interactive playground widgets.
- **Image Optimization**: Next.js `Image` with AVIF/WebP negotiation enabled in `next.config.ts`.

## 5. Future Admin / Dynamic Integration
- Next.js App Router Route Handlers (`src/app/api/...`) or Server Actions can be added cleanly later (e.g., for updating the `AVAILABLE` status badge or managing projects) without introducing a separate backend service prematurely.
