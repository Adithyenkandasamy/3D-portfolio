# DESIGN_SYSTEM.md — ADITHYEN® Visual Language

## 1. Colour Palette

Defined as CSS custom properties in `src/styles/tokens.css`:

| Token | Hex | Role |
|---|---|---|
| `--bg-cream` | `#F5F0E8` | Primary page canvas |
| `--bg-paper` | `#FFFDF8` | Elevated paper cards, Polaroids, badges |
| `--bg-cream-muted` | `#EBE4D8` | Image placeholders, muted surfaces |
| `--text-charcoal` | `#202020` | Primary headings and body copy |
| `--text-secondary` | `#77736D` | Captions, metadata, secondary copy |
| `--accent-cobalt` | `#4B69F0` | Primary interactive & technical accent |
| `--accent-orange` | `#FFAD73` | Warm highlight, badges |
| `--accent-yellow` | `#F5DB79` | Sticky notes, text selection, stars |
| `--accent-pink` | `#EBAFC1` | Playful scrapbook accents, pink notes |
| `--accent-coral` | `#ED665B` | Energetic callouts, stamps |
| `--accent-sage` | `#A9B99A` | Availability badges, calm accents |

## 2. Typography
- **Display (`--font-display`)**: `Space Grotesk` — tight tracking (`-0.025em`), bold editorial headlines.
- **Body (`--font-body`)**: `Inter` — clean, legible UI and long-form copy.
- **Handwritten (`--font-handwritten`)**: `Caveat` — restrained use for Polaroid captions, sticky-note titles, and marginalia.

## 3. Spacing & Layout
- Max container width: `1320px` (`--container-max`).
- Section vertical rhythm: `clamp(4rem, 8vw, 7.5rem)` (`--section-py`).
- Generous editorial whitespace around collage clusters.

## 4. Shadows & Borders
- Hairline borders: `1px solid rgba(32, 32, 32, 0.12)` (`--border-hairline`).
- Paper elevation (`--shadow-paper`): `0 4px 14px rgba(32, 32, 32, 0.06), 0 1px 3px rgba(32, 32, 32, 0.04)`.
- Sticker elevation (`--shadow-sticker`): `0 8px 20px rgba(32, 32, 32, 0.10), 0 2px 6px rgba(32, 32, 32, 0.06)`.
- Lifted hover (`--shadow-lifted`): `0 16px 32px rgba(32, 32, 32, 0.14), 0 4px 10px rgba(32, 32, 32, 0.08)`.

## 5. Sticker & Paper Treatment
- Stickers use extracted transparent RGBA PNGs with baked-in white die-cut borders and soft drop shadows.
- Controlled rotation range: `-6deg` to `+6deg`.
- Optional `adhesive-tape` or `paper-clip` accents for physical scrapbook mounting.

## 6. Animation Guidelines
- **Spring**: `stiffness: 320, damping: 22, mass: 0.8` (`SPRING_PLAYFUL`).
- **Editorial Ease**: `[0.22, 1, 0.36, 1]` (`EASE_EDITORIAL`).
- No constant infinite bobbing on every element; keep motion deliberate and hover/scroll-triggered.
- Always honor `prefers-reduced-motion: reduce`.

## 7. Responsive Breakpoints
- **Mobile**: `320px – 767px` (single column, simplified sticker placement)
- **Tablet**: `768px – 1023px` (2-column cards, moderate collage)
- **Laptop**: `1024px – 1439px` (full 12-column editorial grid)
- **Desktop**: `1440px+` (expansive scrapbook margins)
