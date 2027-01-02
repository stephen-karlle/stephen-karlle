import { cn } from "@/lib/utils";

export const MARK_STEM = "M0 121.5V41H13.5V89.5L96 0H115Z";
export const MARK_LEG = "M130 121.5L73.5 65L82.5 56.5L147.5 121.5Z";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 148 122" fill="currentColor" aria-hidden className={cn("h-5 w-6", className)}>
      <path d={MARK_STEM} />
      <path d={MARK_LEG} />
    </svg>
  );
}
