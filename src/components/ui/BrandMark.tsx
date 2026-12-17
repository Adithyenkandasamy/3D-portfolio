import Image from "next/image";

export type BrandMarkSize = "sm" | "md" | "lg" | "xl";
export type BrandMarkVariant = "dark" | "light";

const SIZE_PX: Record<BrandMarkSize, number> = {
  sm: 32,
  md: 42,
  lg: 68,
  xl: 88,
};

export interface BrandMarkProps {
  size?: BrandMarkSize;
  variant?: BrandMarkVariant;
  showWordmark?: boolean;
  className?: string;
}

export function BrandMark({
  size = "sm",
  variant = "dark",
  showWordmark = false,
  className = "",
}: BrandMarkProps) {
  const px = SIZE_PX[size];

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <Image
        src="/assets/branding/adithyen-emblem.png"
        alt={showWordmark ? "" : "ADITHYEN® A emblem"}
        aria-hidden={showWordmark ? true : undefined}
        width={px}
        height={px}
        priority
        draggable={false}
        className={`shrink-0 object-contain ${
          variant === "light"
            ? "drop-shadow-[0_4px_10px_rgba(0,0,0,0.22)]"
            : "drop-shadow-[0_4px_10px_rgba(32,32,32,0.14)]"
        }`}
      />

      {showWordmark && (
        <span className="font-display text-sm font-bold tracking-[0.04em] text-[var(--text-charcoal)] sm:text-base">
          ADITHYEN<sup className="ml-0.5 text-[10px]">®</sup>
        </span>
      )}
    </span>
  );
}
