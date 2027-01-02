import { Stops } from "@/components/ui/stops";
import { timing } from "@/lib/timing";

import { FLOOR_GRID, SHADOW } from "../../constants/hero-art";

const FLOOR = { x: 0, y: 743, width: 1440, height: 217 };
const MASKS = ["far-grid", "pool", "near", "distance", "lit"];

export function HeroFloor() {
  return (
    <>
      <defs>
        <radialGradient id="hero-far-grid" cx="925" cy="743" r="560" gradientUnits="userSpaceOnUse" gradientTransform="translate(0 446) scale(1 .4)">
          <Stops of={[[0, "#fff", 0.5], [1, "#fff", 0]]} />
        </radialGradient>
        <radialGradient id="hero-pool" cx="940" cy="743" r="860" gradientUnits="userSpaceOnUse" gradientTransform="translate(0 548) scale(1 .262)">
          <Stops of={[[0, "#b7a4fc", 0.58], [0.35, "#8b5cf6", 0.3], [0.7, "#6d28d9", 0.1], [1, "#6d28d9", 0]]} />
        </radialGradient>
        <radialGradient id="hero-lit" cx="940" cy="743" r="860" gradientUnits="userSpaceOnUse" gradientTransform="translate(0 557) scale(1 .25)">
          <Stops of={[[0, "#fff"], [0.45, "#fff", 0.85], [0.92, "#fff", 0]]} />
        </radialGradient>
        <radialGradient id="hero-back" cx="940" cy="743" r="560" gradientUnits="userSpaceOnUse" gradientTransform="translate(0 290) scale(1 .61)">
          <Stops of={[[0, "#a78bfa", 0.34], [0.4, "#8b5cf6", 0.13], [1, "#8b5cf6", 0]]} />
        </radialGradient>
        <linearGradient id="hero-near" x1="0" y1="743" x2="0" y2="960" gradientUnits="userSpaceOnUse">
          <Stops of={[[0.12, "#fff"], [0.38, "#fff", 0]]} />
        </linearGradient>
        <linearGradient id="hero-distance" x1="0" y1="743" x2="0" y2="960" gradientUnits="userSpaceOnUse">
          <Stops of={[[0.12, "#fff", 0], [0.38, "#fff", 0.85], [1, "#fff", 0.45]]} />
        </linearGradient>
        {MASKS.map((name) => (
          <mask key={name} id={`hero-${name}-mask`} maskUnits="userSpaceOnUse" {...FLOOR}>
            <rect {...FLOOR} fill={`url(#hero-${name})`} />
          </mask>
        ))}
        <clipPath id="hero-ground">
          <rect {...FLOOR} y="743.5" />
        </clipPath>
        <filter id="hero-blur-near" colorInterpolationFilters="sRGB" x="-10%" y="-20%" width="120%" height="160%">
          <feGaussianBlur stdDeviation="5 4" />
        </filter>
        <filter id="hero-blur-far" colorInterpolationFilters="sRGB" x="-10%" y="-20%" width="120%" height="160%">
          <feGaussianBlur stdDeviation="16 11" />
        </filter>
      </defs>
      <g className="fade-in" style={timing(0, 1)} mask="url(#hero-far-grid-mask)">
        <path d={FLOOR_GRID} stroke="white" strokeOpacity="0.4" />
      </g>
      <g className="fade-in" style={timing(2.3, 1.6)}>
        <rect x="0" y="300" width="1440" height="443.5" fill="url(#hero-back)" />
        <g clipPath="url(#hero-ground)">
          <rect {...FLOOR} fill="url(#hero-pool)" />
          <g mask="url(#hero-pool-mask)">
            <path d={FLOOR_GRID} stroke="white" strokeOpacity="0.6" />
          </g>
          <g mask="url(#hero-lit-mask)">
            <g mask="url(#hero-near-mask)">
              <path d={SHADOW} fill="#09060f" fillOpacity="0.8" filter="url(#hero-blur-near)" />
            </g>
            <g mask="url(#hero-distance-mask)">
              <path d={SHADOW} fill="#09060f" fillOpacity="0.85" filter="url(#hero-blur-far)" />
            </g>
          </g>
        </g>
      </g>
    </>
  );
}
