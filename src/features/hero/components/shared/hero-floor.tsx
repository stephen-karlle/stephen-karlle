import { Stops } from "@/components/ui/stops";
import { timing } from "@/lib/timing";

import { FLOOR_GRID, HORIZON, VIEW } from "../../constants/hero-art";

const FLOOR = { x: 0, y: HORIZON, width: VIEW.width, height: VIEW.height - HORIZON };
const squash = (amount: number) => `translate(0 ${HORIZON * (1 - amount)}) scale(1 ${amount})`;

export function HeroFloor() {
  return (
    <g className="fade-in" style={timing(0.5, 1.6)}>
      <defs>
        <radialGradient id="hero-pool" cx="720" cy={HORIZON} r="760" gradientUnits="userSpaceOnUse" gradientTransform={squash(0.38)}>
          <Stops of={[[0, "#cfc2ff", 0.6], [0.35, "#8b5cf6", 0.34], [0.7, "#6d4bd0", 0.1], [1, "#6d4bd0", 0]]} />
        </radialGradient>
        <radialGradient id="hero-back" cx="720" cy={HORIZON} r="640" gradientUnits="userSpaceOnUse" gradientTransform={squash(0.6)}>
          <Stops of={[[0, "#c4b5fd", 0.36], [0.4, "#8b5cf6", 0.13], [1, "#8b5cf6", 0]]} />
        </radialGradient>
        <mask id="hero-pool-mask" maskUnits="userSpaceOnUse" {...FLOOR}>
          <rect {...FLOOR} fill="url(#hero-pool)" />
        </mask>
        <linearGradient id="hero-horizon">
          <Stops of={[[0, "#fff", 0], [0.5, "#fff", 0.85], [1, "#fff", 0]]} />
        </linearGradient>
      </defs>
      <rect className="breathe" width={VIEW.width} height={HORIZON} fill="url(#hero-back)" />
      <rect {...FLOOR} fill="url(#hero-pool)" />
      <path d={FLOOR_GRID} stroke="white" strokeOpacity="0.75" mask="url(#hero-pool-mask)" />
      <rect y={HORIZON - 0.5} width={VIEW.width} height="1" fill="url(#hero-horizon)" />
    </g>
  );
}
