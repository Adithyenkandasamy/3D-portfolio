import type { ProjectTechGroup } from "@/data/projects";
import { Sticker } from "@/components/stickers/Sticker";

export interface TechnologyListProps {
  groups: ProjectTechGroup[];
  grouped?: boolean;
  className?: string;
}

export function TechnologyList({
  groups,
  grouped = false,
  className = "",
}: TechnologyListProps) {
  if (!grouped) {
    const flat = groups.flatMap((g) => g.items);
    return (
      <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
        {flat.map((item) => (
          <li
            key={item.name}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-3 py-1 text-xs font-medium text-[var(--text-charcoal)] shadow-[var(--shadow-paper)]"
          >
            {item.stickerId && (
              <Sticker id={item.stickerId} width={18} decorative interactive={false} />
            )}
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className={`grid gap-5 sm:grid-cols-2 ${className}`}>
      {groups.map((group) => (
        <div
          key={group.group}
          className="rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-paper)] p-4 shadow-[var(--shadow-paper)]"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[var(--text-secondary)]">
            {group.group}
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li
                key={item.name}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-cream)] px-3 py-1 text-xs font-medium text-[var(--text-charcoal)]"
              >
                {item.stickerId && (
                  <Sticker id={item.stickerId} width={18} decorative interactive={false} />
                )}
                <span>{item.name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
