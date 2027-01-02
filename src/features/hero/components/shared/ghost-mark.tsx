"use client";

import { useRef } from "react";

import { MARK_LEG, MARK_STEM } from "@/components/ui/logo-mark";
import { Stops } from "@/components/ui/stops";
import { useSeen } from "@/hooks/useSeen";
import { cn } from "@/lib/utils";

import { GHOST_LINES, OUTLINE } from "../../constants/hero-art";

const AREA = { x: -10, y: -10, width: 170, height: 134 };

export function GhostMark({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useSeen(ref);

  return (
    <svg ref={ref} viewBox="-8 -8 166 129.5" fill="none" aria-hidden className={cn("ghost-mark pointer-events-none absolute", className)}>
      <defs>
        <clipPath id="ghost-shape">
          <path d={MARK_STEM + MARK_LEG} />
        </clipPath>
        <linearGradient id="ghost-fade" x1="110" y1="0" x2="20" y2="122" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, "#fff"], [1, "#fff", 0.12]]} />
        </linearGradient>
        <mask id="ghost-mask" maskUnits="userSpaceOnUse" {...AREA}>
          <rect {...AREA} fill="url(#ghost-fade)" />
        </mask>
      </defs>
      <g mask="url(#ghost-mask)">
        <g className="hatch" clipPath="url(#ghost-shape)">
          <rect {...AREA} fill="white" fillOpacity="0.067" />
          <path d={GHOST_LINES} stroke="white" strokeOpacity="0.42" strokeWidth="0.22" />
        </g>
        <path className="line" pathLength={100} d={OUTLINE} stroke="white" strokeOpacity="0.38" strokeWidth="0.25" />
      </g>
    </svg>
  );
}
