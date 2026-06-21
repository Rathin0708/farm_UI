import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes with conflict resolution */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Split text into lines for staggered reveal animations */
export function splitLines(text: string): string[] {
  return text.split("\n").filter(Boolean);
}

/** Format large numbers for statistics display */
export function formatStat(value: number, suffix = ""): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M${suffix}`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(0)}K${suffix}`;
  return `${value}${suffix}`;
}
