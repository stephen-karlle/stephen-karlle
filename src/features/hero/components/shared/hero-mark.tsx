import type { CSSProperties } from "react";

import { MARK_LEG, MARK_STEM } from "@/components/ui/logo-mark";
import { Stops } from "@/components/ui/stops";
import { timing } from "@/lib/timing";

import { CORNERS, FACE_LINES, INNER_EDGE, MARK_PLACE, RULER } from "../../constants/hero-art";

const BELOW = { x: -80, y: 121.5, width: 320, height: 60 };
const BLUR_AREA = { filterUnits: "userSpaceOnUse", x: -40, y: 110, width: 240, height: 140 } as const;

function Face() {
  return (
    <>
      <path d={MARK_STEM} fill="url(#hero-stem)" />
      <path d={MARK_LEG} fill="url(#hero-leg)" />
    </>
  );
}

function Reflection({ range }: { range: "near" | "far" }) {
  return (
    <g mask={`url(#hero-reflect-${range})`}>
      <g filter={`url(#hero-reflect-blur-${range})`}>
        <g transform="translate(0 243) scale(1 -1)">
          <Face />
        </g>
      </g>
    </g>
  );
}

export function HeroMark() {
  return (
    <g transform={MARK_PLACE}>
      <defs>
        <linearGradient id="hero-stem" x1="105" y1="0" x2="4" y2="121" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, "#fff"], [0.3, "#c4b5fd"], [0.55, "#f5f3ff"], [0.8, "#8b6ff0"], [1, "#ddd6fe"]]} />
        </linearGradient>
        <linearGradient id="hero-leg" x1="78" y1="60" x2="140" y2="122" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, "#7556d6"], [0.4, "#cfc3fe"], [1, "#fff"]]} />
        </linearGradient>
        <linearGradient id="hero-edge" x1="110" y1="0" x2="10" y2="121" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, "#fff"], [1, "#fff", 0.55]]} />
        </linearGradient>
        <radialGradient id="hero-spot">
          <Stops of={[[0, "#fff", 0.95], [0.4, "#fff", 0.4], [1, "#fff", 0]]} />
        </radialGradient>
        <linearGradient id="hero-glint">
          <Stops of={[[0, "#fff", 0], [0.5, "#fff", 0.9], [1, "#fff", 0]]} />
        </linearGradient>
        <linearGradient id="hero-reflect-near-fade" x1="0" y1="121.5" x2="0" y2="160" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, "#fff", 0.2], [0.18, "#fff", 0.06], [0.32, "#fff", 0]]} />
        </linearGradient>
        <linearGradient id="hero-reflect-far-fade" x1="0" y1="121.5" x2="0" y2="160" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, "#fff", 0], [0.16, "#fff", 0.1], [0.45, "#fff", 0.06], [1, "#fff", 0]]} />
        </linearGradient>
        <mask id="hero-reflect-near" maskUnits="userSpaceOnUse" {...BELOW}>
          <rect {...BELOW} fill="url(#hero-reflect-near-fade)" />
        </mask>
        <mask id="hero-reflect-far" maskUnits="userSpaceOnUse" {...BELOW}>
          <rect {...BELOW} fill="url(#hero-reflect-far-fade)" />
        </mask>
        <filter id="hero-reflect-blur-near" colorInterpolationFilters="sRGB" {...BLUR_AREA}>
          <feGaussianBlur stdDeviation=".55 .9" />
        </filter>
        <filter id="hero-reflect-blur-far" colorInterpolationFilters="sRGB" {...BLUR_AREA}>
          <feGaussianBlur stdDeviation="3 5" />
        </filter>
        <clipPath id="hero-face">
          <path d={MARK_STEM + MARK_LEG} />
        </clipPath>
      </defs>
      <g className="fade-in" style={timing(2.3, 1.6)}>
        <Reflection range="near" />
        <Reflection range="far" />
      </g>
      <g className="fade-in" style={timing(1.7, 1.1)}>
        <Face />
        <g clipPath="url(#hero-face)">
          <path d={FACE_LINES} stroke="#3b2a86" strokeOpacity="0.17" strokeWidth="0.32" />
          <path d={INNER_EDGE} stroke="white" strokeOpacity="0.7" strokeWidth="0.28" />
          <ellipse className="depth" style={{ "--depth": 78 } as CSSProperties} cx="74" cy="60" rx="34" ry="34" fill="url(#hero-spot)" />
          <rect className="glint" x="-60" y="-10" width="34" height="140" fill="url(#hero-glint)" transform="skewX(-43)" />
        </g>
      </g>
      <g stroke="url(#hero-edge)" strokeWidth="0.5" strokeLinejoin="round">
        {[MARK_STEM, MARK_LEG].map((shape) => (
          <path key={shape} className="line trace" style={timing(0.4)} pathLength={100} d={shape} />
        ))}
      </g>
      <g className="fade-in" style={timing(3)}>
        <path d={RULER} stroke="white" strokeOpacity="0.4" strokeWidth="0.2" />
        <path d="M119 121.5A11 11 0 0 1 122.2 113.7" stroke="white" strokeOpacity="0.8" strokeWidth="0.25" />
        {CORNERS.map(([x, y], index) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <circle className="ping" style={timing(index * 0.7)} r="1.5" stroke="white" strokeOpacity="0.45" strokeWidth="0.2" />
            <circle r="0.5" fill="white" />
          </g>
        ))}
      </g>
    </g>
  );
}
