type StatusType = "success" | "error" | "warning" | "info";

interface StatusColors {
  bgClassName: string;
  valueClassName: string;
  descClassName: string;
}

export const getStatusColors = (isPositive: boolean, type: StatusType = "success"): StatusColors => {
  if (type === "error") {
    return {
      bgClassName: isPositive ? "bg-error/10" : "bg-success/10",
      valueClassName: isPositive ? "text-error" : "text-success",
      descClassName: isPositive ? "text-error/70" : "text-success/70",
    };
  }
  if (type === "warning") {
    return {
      bgClassName: isPositive ? "bg-warning/10" : "bg-success/10",
      valueClassName: isPositive ? "text-warning" : "text-success",
      descClassName: isPositive ? "text-warning/70" : "text-success/70",
    };
  }
  if (type === "info") {
    return {
      bgClassName: "bg-info/10",
      valueClassName: "text-info",
      descClassName: "text-info/70",
    };
  }
  return {
    bgClassName: "bg-success/10",
    valueClassName: "text-success",
    descClassName: "text-success/70",
  };
};

export const formatWeight = (weight: number): string => `${weight} kg`;
export const formatDifference = (diff: number): string => `${Math.abs(diff).toFixed(1)}kg`;
