import { EditorialLabel, type LabelAccent } from "./EditorialLabel";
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
    <header className={`flex flex-col gap-3 ${alignClass} ${className}`}>
      {label && <EditorialLabel accent={labelAccent}>{label}</EditorialLabel>}
      <div className="relative inline-block">
        <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-charcoal)] sm:text-4xl lg:text-5xl">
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
        <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {subtitle}
        </p>
      )}
    </header>
  );
}
