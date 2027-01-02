import { MARK_LEG, MARK_STEM } from "@/components/ui/logo-mark";
import { Stops } from "@/components/ui/stops";
import { cn } from "@/lib/utils";

const OUTLINE =
  "M4.68 121.5L117.47 2.34A3.4 3.4 0 0 0 115 -3.4H96A3.4 3.4 0 0 0 93.5 -2.3L16.9 80.79V41A3.4 3.4 0 0 0 13.5 37.6H0A3.4 3.4 0 0 0 -3.4 41V121.5";

export function GhostMark({ className }: { className?: string }) {
  return (
    <svg viewBox="-8 -8 166 129.5" fill="none" aria-hidden className={cn("pointer-events-none absolute", className)}>
      <defs>
        <linearGradient id="ghost-fade" x1="110" y1="0" x2="20" y2="122" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, "#fff"], [1, "#fff", 0.12]]} />
        </linearGradient>
        <mask id="ghost-mask" maskUnits="userSpaceOnUse" x="-10" y="-10" width="170" height="134">
          <rect x="-10" y="-10" width="170" height="134" fill="url(#ghost-fade)" />
        </mask>
        <pattern id="ghost-hatch" width="1.5" height="1.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="1.5" height="1.5" fill="white" fillOpacity="0.067" />
          <path d="M0 0V1.5" stroke="white" strokeOpacity="0.42" strokeWidth="0.44" />
        </pattern>
      </defs>
      <g mask="url(#ghost-mask)">
        <path d={MARK_STEM + MARK_LEG} fill="url(#ghost-hatch)" />
        <path d={OUTLINE} stroke="white" strokeOpacity="0.38" strokeWidth="0.25" />
      </g>
    </svg>
  );
}
