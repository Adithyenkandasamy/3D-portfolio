# Personal Photography Assets — Guidelines & Placeholders

This directory is reserved for **authentic photographs supplied by the portfolio owner (Adithyen)**.
No AI-generated people or fabricated personal photographs are stored here.

## Directory Structure

```text
public/assets/photography/
├── README.md
├── portraits/
│   ├── portrait-professional.jpg   (or .webp / .png cutout)
│   ├── portrait-casual.jpg
│   └── portrait-closeup.jpg
├── workspace/
│   ├── working-at-laptop.jpg
│   └── desk-workspace.jpg
└── lifestyle/
    └── creative-lifestyle.jpg
```

## Required Photographs & Specifications

| Slot | Suggested Filename | Folder | Aspect Ratio | Recommended Min Dimensions | Preferred Format |
|---|---|---|---|---|---|
| Professional portrait | `portrait-professional.png` | `portraits/` | 3:4 or 4:5 | `1200 × 1500` px | PNG (transparent cutout) or WebP/JPEG |
| Casual portrait | `portrait-casual.webp` | `portraits/` | 3:4 or 4:5 | `1200 × 1500` px | WebP / JPEG |
| Close-up portrait | `portrait-closeup.webp` | `portraits/` | 1:1 | `1000 × 1000` px | WebP / JPEG |
| Working-at-laptop | `working-at-laptop.webp` | `workspace/` | 4:3 or 16:10 | `1600 × 1200` px | WebP / JPEG |
| Workspace overview | `desk-workspace.webp` | `workspace/` | 16:9 or 3:2 | `1800 × 1200` px | WebP / JPEG |
| Creative lifestyle | `creative-lifestyle.webp` | `lifestyle/` | 4:5 or 4:3 | `1400 × 1400` px | WebP / JPEG |

## Editorial Scrapbook Treatment

When integrating these photographs into the portfolio UI, apply the following treatments using the extracted editorial assets in `public/assets/stickers/editorial/` and `public/assets/stickers/decorative/`:

- **Background removal & cutouts**: Use a transparent PNG cutout for the hero `portrait-professional.png` so floating technology stickers, `hello-badge.png`, and `hand-drawn-arrow.png` can layer naturally behind and in front of the subject.
- **Polaroid & film framing**: Composite lifestyle/workspace photos inside `polaroid-frame.png`, `film-frame.png`, or `vintage-postage-stamp-frame.png`.
- **Tactile mounting**: Pin corners with `adhesive-tape.png` or `paper-clip.png`, and apply slight CSS rotations (`-3deg` to `+3deg`) with soft realistic drop shadows (`0 12px 28px rgba(32, 32, 32, 0.14)`).
- **Color & grain**: Warm neutral color grading with subtle paper grain overlay to harmonize with `#F5F0E8` (Warm Cream) and `#FFFDF8` (Paper White).
