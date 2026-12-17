# SKILLS.md — Reusable Development Patterns

## 1. Editorial Scrapbook UI Development
- Layer surfaces intentionally: Warm Cream (`#F5F0E8`) canvas -> Paper White (`#FFFDF8`) `PaperCard` or `Polaroid` -> `adhesive-tape` / `paper-clip` -> `Sticker` accents.
- Use subtle controlled rotations (`-4deg` to `+4deg`) and realistic multi-layered shadows (`--shadow-paper`, `--shadow-sticker`).

## 2. Sticker Asset Integration
- Reference stickers exclusively by `StickerId` via `<Sticker id="python" width={72} rotation={-3} />` or `<StickerCluster items={[...]} />`.
- Preserve aspect ratios automatically by passing only `width` (height is computed from `ASSET_REGISTRY`).
- Mark purely ornamental stickers (`yellow-star`, `hand-drawn-arrow`, `adhesive-tape`) with `decorative` so screen readers skip them.

## 3. Responsive Collage Layouts
- Design for Mobile (`320–767px`), Tablet (`768–1023px`), Laptop (`1024–1439px`), and Desktop (`1440px+`).
- On mobile, avoid overlapping text with floating absolute stickers; stack or hide secondary decorative stickers cleanly and keep tap targets unobstructed.
- Use `overflow-x: clip` rather than `hidden` on `html`/`body` so sticky elements still work while rotated stickers never cause horizontal scrollbars.

## 4. GSAP Scroll Animation Patterns
- Register `ScrollTrigger` inside a `useEffect` / `gsap.context()` cleanup block in client section wrappers.
- Guard all scroll-triggered tweens with `window.matchMedia("(prefers-reduced-motion: reduce)")`.
- Animate only GPU-composited properties (`transform`, `opacity`).

## 5. Framer Motion Interactions
- Import shared presets from `src/lib/motion.ts` (`SPRING_PLAYFUL`, `EASE_EDITORIAL`, `EDITORIAL_REVEAL`, `STICKER_ENTRANCE`).
- Use `viewport={{ once: true, amount: 0.2 }}` for below-the-fold reveals so elements do not re-trigger erratically.

## 6. Accessibility & Reduced-Motion Support
- Use `useReducedMotion()` from `src/hooks/useReducedMotion.ts` to disable Lenis smooth scrolling, spring hover tilts, and entrance transforms when reduced motion is preferred.
- Maintain WCAG AA contrast (`#202020` on `#F5F0E8` / `#FFFDF8` / `#F5DB79`).

## 7. Next.js Performance Optimization
- Set `priority` only on above-the-fold hero stickers and primary portrait; all other `Sticker` images lazy-load with responsive `sizes`.
- Keep `src/app/layout.tsx` and `src/app/page.tsx` as Server Components, pushing `"use client"` down to leaf interactive components and code-splitting below-the-fold sections with `next/dynamic`.
- Pause off-screen infinite float loops (`useInView`) and off-screen `CinematicVideo` playback (`IntersectionObserver`), and serve static poster images on `< 768px` mobile viewports.

## 8. Component Architecture
- `src/components/stickers/` — Sticker primitives (`Sticker`, `StickerCluster`, `InteractiveSticker`, `FloatingSticker`)
- `src/components/scrapbook/` — Tactile paper surfaces (`PaperCard`, `Polaroid`, `ScrapbookNote`, `DecorativeArrow`)
- `src/components/typography/` — Editorial headings, tags, and text reveal primitives (`SplitText`, `TextReveal`, `WordReveal`, `CharacterReveal`, `LineReveal`, `ScrollTextReveal`)
- `src/components/hero/` — Interactive brand typography (`InteractiveName`, `AnimatedCharacter`, `NameAnimationController`, `BrandEmblem`)
- `src/components/music/` — Persistent sticker music player (`MusicPlaybackController`, `VinylRecord`, `StickerMusicPlayer`, `FloatingMusicSticker`)
- `src/components/cursor/` — Desktop paper-sticker cursor (`CustomStickerCursor`)
- `src/components/media/` — Viewport-aware looping video (`CinematicVideo`)
- `src/components/layout/` — Providers, color transitions, and structural shells (`SmoothScrollProvider`, `SectionColorTransition`, `InitialLoader`)
