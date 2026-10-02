type StatusType = "success" | "error" | "warning" | "info";

// Class names must stay literal here: Tailwind scans source text, not runtime values.
const TONES: Record<StatusType, { bgClassName: string; valueClassName: string; descClassName: string }> = {
  success: { bgClassName: "bg-success/10", valueClassName: "text-success", descClassName: "text-success/70" },
  error: { bgClassName: "bg-error/10", valueClassName: "text-error", descClassName: "text-error/70" },
  warning: { bgClassName: "bg-warning/10", valueClassName: "text-warning", descClassName: "text-warning/70" },
  info: { bgClassName: "bg-info/10", valueClassName: "text-info", descClassName: "text-info/70" },
};

export const getStatusColors = (isPositive: boolean, type: StatusType = "success") => TONES[type === "info" || isPositive ? type : "success"];

export const formatWeight = (weight: number): string => `${weight} kg`;
export const formatDifference = (diff: number): string => `${Math.abs(diff).toFixed(1)}kg`;
