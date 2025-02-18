import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a date string to a more readable format
 */
export function formatDate(dateString: string) {
  const date = new Date(dateString);
  return date
    .toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
    })
    .replace(/(\d+) (\w+) (\d+)/, (_, day, month, year) => `${day}${getOrdinalSuffix(day)} ${month} ${year}`);
}

/**
 * Get the ordinal suffix for a day
 */
function getOrdinalSuffix(day: number) {
  if (day > 3 && day < 21) return "th";
  switch (day % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}
