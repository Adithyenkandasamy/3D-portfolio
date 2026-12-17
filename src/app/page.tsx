import { PaperCard } from "@/components/scrapbook/PaperCard";
import { Polaroid } from "@/components/scrapbook/Polaroid";
import { ScrapbookNote } from "@/components/scrapbook/ScrapbookNote";
import { DecorativeArrow } from "@/components/scrapbook/DecorativeArrow";
import { Sticker } from "@/components/stickers/Sticker";
import { StickerCluster } from "@/components/stickers/StickerCluster";
import { EditorialLabel } from "@/components/typography/EditorialLabel";
import { SectionHeading } from "@/components/typography/SectionHeading";

const SWATCHES = [
  { name: "Warm Cream", hex: "#F5F0E8", border: true },
  { name: "Paper White", hex: "#FFFDF8", border: true },
  { name: "Charcoal", hex: "#202020", border: false },
  { name: "Cobalt", hex: "#4B69F0", border: false },
  { name: "Orange", hex: "#FFAD73", border: false },
  { name: "Yellow", hex: "#F5DB79", border: false },
  { name: "Pink", hex: "#EBAFC1", border: false },
  { name: "Coral", hex: "#ED665B", border: false },
  { name: "Sage", hex: "#A9B99A", border: false },
];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-[var(--container-max)] px-5 py-12 sm:px-8 lg:px-12 lg:py-20">
      {/* Phase 01 Foundation Header */}
      <header className="mb-16 flex flex-col gap-6 border-b border-[var(--border-hairline)] pb-12">
        <div className="flex flex-wrap items-center gap-3">
          <EditorialLabel accent="cobalt">Phase 01 Foundation</EditorialLabel>
          <EditorialLabel accent="sage">Design System Ready</EditorialLabel>
          <Sticker id="available-badge" width={128} rotation={-2} priority />
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="font-display text-5xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-7xl lg:text-8xl">
              ADITHYEN®
            </h1>
            <p className="font-handwritten mt-2 text-2xl text-[var(--text-secondary)] sm:text-3xl">
              The Digital Playground — Architecture, Tokens &amp; Scrapbook Kit
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Sticker id="hello-badge" width={112} rotation={-4} priority />
            <Sticker id="adithyen-stamp" width={132} rotation={3} priority />
          </div>
        </div>
      </header>

      {/* Design Tokens & Typography */}
      <section className="mb-16" aria-labelledby="tokens-heading">
        <SectionHeading
          label="01 / Design Tokens"
          labelAccent="yellow"
          title="Editorial Palette & Type"
          subtitle="Centralized CSS custom properties paired with Space Grotesk, Inter, and Caveat."
          withUnderline
        />

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9">
          {SWATCHES.map((swatch) => (
            <div
              key={swatch.name}
              className="flex flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-paper)] shadow-[var(--shadow-paper)]"
            >
              <div
                className="h-16 w-full"
                style={{
                  backgroundColor: swatch.hex,
                  borderBottom: swatch.border
                    ? "1px solid var(--border-hairline)"
                    : undefined,
                }}
              />
              <div className="p-2.5">
                <p className="text-xs font-semibold text-[var(--text-charcoal)]">
                  {swatch.name}
                </p>
                <p className="text-[11px] text-[var(--text-secondary)]">
                  {swatch.hex}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reusable Scrapbook & Sticker Components */}
      <section aria-labelledby="components-heading">
        <SectionHeading
          label="02 / Component Kit"
          labelAccent="orange"
          title="Reusable Scrapbook Primitives"
          subtitle="Modular components wired to the centralized 64-asset registry."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <PaperCard withTape rotation={-0.6}>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <EditorialLabel accent="neutral">StickerCluster</EditorialLabel>
                  <h3 className="font-display mt-3 text-xl font-semibold">
                    Technology &amp; Lifestyle Stickers
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    Interactive spring hover, controlled rotation, and reduced-motion support.
                  </p>
                </div>
                <DecorativeArrow variant="curved" width={72} rotation={-8} />
              </div>

              <StickerCluster
                className="mt-6"
                items={[
                  { id: "python", width: 72, rotation: -4 },
                  { id: "typescript", width: 72, rotation: 3 },
                  { id: "react", width: 72, rotation: -2 },
                  { id: "nextjs", width: 72, rotation: 4 },
                  { id: "docker", width: 78, rotation: -3 },
                  { id: "gemini", width: 72, rotation: 2 },
                  { id: "coffee-cup", width: 74, rotation: -5 },
                  { id: "laptop-code", width: 82, rotation: 3 },
                ]}
              />
            </PaperCard>

            <div className="grid gap-6 sm:grid-cols-2">
              <ScrapbookNote tone="yellow" rotation={-1.5}>
                <p className="font-handwritten text-xl font-bold">
                  ScrapbookNote (Yellow)
                </p>
                <p className="mt-1 text-sm leading-relaxed">
                  Used for pinned annotations, quick context callouts, and playful editorial marginalia.
                </p>
              </ScrapbookNote>

              <ScrapbookNote tone="pink" rotation={1.8}>
                <p className="font-handwritten text-xl font-bold">
                  ScrapbookNote (Pink)
                </p>
                <p className="mt-1 text-sm leading-relaxed">
                  Supports beige, yellow, pink, and blue tones with controlled tilt and hover lift.
                </p>
              </ScrapbookNote>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-6 lg:col-span-5">
            <Polaroid
              alt="Portrait placeholder — owner-supplied photograph to be placed in public/assets/photography/portraits/"
              caption="Owner portrait slot (Phase 02)"
              rotation={2.5}
              withTape
            />
          </div>
        </div>
      </section>
    </main>
  );
}
