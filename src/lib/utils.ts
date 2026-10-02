import { clsx, type ClassValue } from "clsx";

/**
 * Merge class names
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
