# AGENTS.md — ADITHYEN®: The Digital Playground

## Project Purpose
**ADITHYEN® — The Digital Playground** is a personal developer portfolio built with a **Playful Editorial Scrapbook + Photography + 3D Stickers** aesthetic. It combines editorial magazine typography, tactile paper surfaces, authentic owner-supplied photography, and 64 custom die-cut 3D stickers.

## Technology Stack
- **Framework**: Next.js (App Router, React 19, TypeScript strict mode)
- **Styling**: Tailwind CSS v4 + CSS custom properties (`src/styles/tokens.css`)
- **Component Motion**: Framer Motion (`framer-motion`)
- **Scroll Choreography**: GSAP (`gsap`) + optional Lenis (`lenis`)
- **Icons**: Lucide React (`lucide-react`)

## Architecture & Conventions
- **Centralized Asset Registry**: Never hardcode `/assets/...` paths in components. Always import `Sticker` or `getAsset(id)` from `src/lib/assets.ts` using `StickerId` from `src/types/assets.ts`.
- **Server-First Components**: Keep pages and layout wrappers as React Server Components unless client interactivity (`"use client"`) is genuinely required (motion, scroll, state).
- **Type Safety**: Keep `tsconfig.json` strict. No `any` or `@ts-ignore`.
- **File Naming**: PascalCase for React components (`PaperCard.tsx`), camelCase for hooks/utilities (`useReducedMotion.ts`, `assets.ts`), kebab-case for asset PNGs (`coffee-cup.png`).

## Design Principles
- Follow `DESIGN_SYSTEM.md` strictly: Warm Cream (`#F5F0E8`), Paper White (`#FFFDF8`), Charcoal (`#202020`), Secondary (`#77736D`), and the 6 approved accents.
- Do not introduce random colors, neon gradients, glassmorphism, or generic corporate UI cards.
- Keep editorial whitespace generous so scrapbook layers breathe.

## Asset Usage Rules
- **Expanded Sticker Library**: All stickers, branding stamps, creative/object assets, and paper elements live in `public/assets/stickers/` and `public/assets/branding/` (registered in `src/lib/assets.ts`).
- **Music Assets**: Personal audio tracks (`.mp3`) and album covers go in `public/assets/music/` per `public/assets/music/README.md` and `src/data/music.ts`. No large music console or popup is permitted; keep the player as a compact collectible sticker.
- **Photography**: Owner-supplied photographs go in `public/assets/photography/` per `public/assets/photography/README.md`. **Never** generate or substitute AI people for the portfolio owner.

## Accessibility & Performance Requirements
- Decorative stickers (`decorative` prop or empty `defaultAlt`) MUST render with `alt=""` and `aria-hidden="true"`.
- Meaningful images MUST have descriptive `alt` text.
- All animations MUST respect `prefers-reduced-motion` (via `useReducedMotion` hook and CSS media query).
- Always use `next/image` with explicit `width`/`height` or `fill` + `sizes` to prevent Cumulative Layout Shift (CLS).
- Avoid horizontal overflow (`overflow-x: clip` on `html`/`body`) at all breakpoints (`320px` to `1440px+`).

## Protected Decisions (Do Not Change Without Approval)
1. **Visual Identity & Color Palette** in `src/styles/tokens.css`.
2. **Centralized Asset Registry** pattern in `src/lib/assets.ts`.
3. **No unrequested backend/database**: Do not add PostgreSQL, Redis, Docker, or external backend services unless explicitly requested.
4. **No fabricated personal data**: Never invent work experience, projects, metrics, or photographs.
5. **Archived code**: Do not modify or depend on `old-frontend/`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
