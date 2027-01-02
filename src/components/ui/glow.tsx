import { cn } from "@/lib/utils";

export function Glow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute left-1/2 h-[1400px] w-[1700px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(167_139_250/0.12),rgb(167_139_250/0.05)_45%,rgb(167_139_250/0.012)_75%,transparent)]",
        className,
      )}
    />
  );
}
