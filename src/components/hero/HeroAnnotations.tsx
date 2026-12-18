import { DecorativeArrow } from "@/components/scrapbook/DecorativeArrow";

export function HeroAnnotation({
  text,
  withArrow = false,
  arrowRotation = 0,
  arrowFlip = false,
  className = "",
}: {
  text: string;
  withArrow?: boolean;
  arrowRotation?: number;
  arrowFlip?: boolean;
  className?: string;
}) {
  return (
    <div className={`pointer-events-none select-none items-center gap-2 ${className}`}>
      <span className="font-handwritten text-lg leading-none text-[var(--text-secondary)] sm:text-xl">
        {text}
      </span>
      {withArrow && (
        <DecorativeArrow
          variant="curved"
          width={56}
          rotation={arrowRotation}
          flipX={arrowFlip}
        />
      )}
    </div>
  );
}
