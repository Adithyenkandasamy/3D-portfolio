import {
  Bot,
  Code2,
  Database,
  Eye,
  GitBranch,
  Layers,
  Palette,
  ScanText,
  Server,
  Smartphone,
  Sparkles,
  Wind,
} from "lucide-react";
import { Sticker } from "@/components/stickers/Sticker";
import type { StickerId } from "@/types/assets";

export function TechIcon({
  stickerId,
  iconKey,
  size = 36,
}: {
  stickerId?: StickerId;
  iconKey?: string;
  size?: number;
}) {
  if (stickerId) {
    return <Sticker id={stickerId} width={size} decorative interactive={false} />;
  }

  const iconClass = "h-5 w-5 text-[var(--text-charcoal)]";
  switch (iconKey) {
    case "code":
      return <Code2 className={iconClass} aria-hidden="true" />;
    case "palette":
      return <Palette className={iconClass} aria-hidden="true" />;
    case "wind":
      return <Wind className={iconClass} aria-hidden="true" />;
    case "server":
      return <Server className={iconClass} aria-hidden="true" />;
    case "database":
      return <Database className={iconClass} aria-hidden="true" />;
    case "layers":
      return <Layers className={iconClass} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case "eye":
      return <Eye className={iconClass} aria-hidden="true" />;
    case "scan":
      return <ScanText className={iconClass} aria-hidden="true" />;
    case "bot":
      return <Bot className={iconClass} aria-hidden="true" />;
    case "git-branch":
      return <GitBranch className={iconClass} aria-hidden="true" />;
    case "smartphone":
      return <Smartphone className={iconClass} aria-hidden="true" />;
    default:
      return <Code2 className={iconClass} aria-hidden="true" />;
  }
}
