import { EditorialLabel, type LabelAccent } from "./EditorialLabel";
import { ScrollTextReveal } from "./ScrollTextReveal";
import { Sticker } from "@/components/stickers/Sticker";

export interface SectionHeadingProps {
  label?: string;
  labelAccent?: LabelAccent;
  title: string;
  subtitle?: string;
  withUnderline?: boolean;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  label,
  labelAccent = "neutral",
  title,
  subtitle,
  withUnderline = false,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <ScrollTextReveal>
      <header className={`flex flex-col gap-3 ${alignClass} ${className}`}>
        {label && (
          <div data-scroll-item>
            <EditorialLabel accent={labelAccent}>{label}</EditorialLabel>
          </div>
        )}
        <div className="relative inline-block" data-scroll-item>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-charcoal)] transition-[letter-spacing] duration-300 hover:tracking-[-0.015em] sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          {withUnderline && (
            <div className="pointer-events-none mt-1">
              <Sticker
                id="hand-drawn-underline"
                width={140}
                decorative
                interactive={false}
              />
            </div>
          )}
        </div>
        {subtitle && (
          <p
            data-scroll-item
            className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {subtitle}
          </p>
        )}
      </header>
    </ScrollTextReveal>
  );
}
