import type { ExperimentStatus } from "@/data/experiments";
import { EditorialLabel, type LabelAccent } from "@/components/typography/EditorialLabel";

const STATUS_ACCENT: Record<ExperimentStatus, LabelAccent> = {
  EXPERIMENTAL: "coral",
  PROTOTYPE: "cobalt",
  "IN PROGRESS": "yellow",
  COMPLETED: "sage",
  ARCHIVED: "neutral",
};

export function ExperimentStatusBadge({ status }: { status: ExperimentStatus }) {
  return <EditorialLabel accent={STATUS_ACCENT[status]}>{status}</EditorialLabel>;
}
