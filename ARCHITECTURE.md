# ARCHITECTURE.md — ADITHYEN®: The Digital Playground

## 1. Folder Structure

```text
src/
├── app/                    # Next.js App Router entrypoints (layout, page, globals.css)
├── components/
│   ├── layout/             # SmoothScrollProvider and structural wrappers
│   ├── scrapbook/          # PaperCard, Polaroid, ScrapbookNote, DecorativeArrow
│   ├── stickers/           # Sticker, StickerCluster
│   └── typography/         # EditorialLabel, SectionHeading
├── hooks/                  # useReducedMotion, useSmoothScroll
├── lib/                    # assets.ts (64-asset registry), motion.ts (shared presets)
├── styles/                 # tokens.css (CSS variables)
└── types/                  # assets.ts (StickerId, AssetCategory, AssetEntry)

public/
└── assets/
    ├── stickers/           # 64 extracted transparent PNGs in 6 categories
    ├── photography/        # Owner-supplied photo slots + README.md
    ├── backgrounds/        # Paper/texture/pattern slots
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
