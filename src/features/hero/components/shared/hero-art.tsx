import type { CSSProperties } from "react";

import { Stops } from "@/components/ui/stops";
import { timing } from "@/lib/timing";

import { DUST, LABELS, MARK_PLACE } from "../../constants/hero-art";

import { HeroFloor } from "./hero-floor";
import { HeroGuides } from "./hero-guides";
import { HeroMark } from "./hero-mark";

const depth = (amount: number) => ({ "--depth": amount }) as CSSProperties;

export function HeroArt() {
  return (
    <svg
      viewBox="0 0 1440 960"
      fill="none"
      aria-hidden
      className="absolute -top-10 left-1/2 -ml-[411px] h-[427px] w-[640px] max-w-none sm:max-wide:mask-[linear-gradient(90deg,transparent,black_18%,black_90%,transparent)] wide:-top-18 wide:-ml-[720px] wide:h-[960px] wide:w-[1440px]"
    >
      <defs>
        <radialGradient id="hero-halo">
          <Stops of={[[0, "#8b5cf6", 0.28], [1, "#8b5cf6", 0]]} />
        </radialGradient>
        <linearGradient id="hero-beam-high" x1="105" y1="0" x2="225" y2="-127" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, "#fff", 0.3], [1, "#fff", 0]]} />
        </linearGradient>
        <linearGradient id="hero-beam-low" x1="78" y1="60" x2="-20" y2="-38" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, "#fff", 0.15], [1, "#fff", 0]]} />
        </linearGradient>
        <linearGradient id="hero-horizon" x1="0" x2="1440" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, "#fff", 0], [0.62, "#fff", 0.8], [1, "#fff", 0]]} />
        </linearGradient>
      </defs>
      <g className="depth" style={depth(-26)}>
        <g className="fade-in" style={timing(2.3, 1.6)}>
          <ellipse className="breathe" cx="940" cy="430" rx="620" ry="460" fill="url(#hero-halo)" />
        </g>
      </g>
      <HeroFloor />
      <g className="depth" style={depth(-16)}>
        <g className="fade-in" style={timing(2.3, 1.6)} transform={MARK_PLACE}>
          <path className="breathe" d="M96 0H115L300 -195.5H281Z" fill="url(#hero-beam-high)" />
          <path className="breathe" style={timing(-4)} d="M73.5 65L82.5 56.5L-60 -86L-69 -77.5Z" fill="url(#hero-beam-low)" />
        </g>
      </g>
      <g className="depth" style={depth(9)}>
        <HeroGuides />
      </g>
      <g className="depth" style={depth(-16)}>
        <g className="fade-in" style={timing(3)}>
          {DUST.map(({ x, y, radius, opacity, seconds, delay }) => (
            <circle key={`${x}-${y}`} className="dust" cx={x} cy={y} r={radius} fill="white" opacity={opacity} style={timing(delay, seconds)} />
          ))}
        </g>
      </g>
      <HeroMark />
      <path className="fade-in" style={timing(0, 1)} d="M0 743.5H1440" stroke="url(#hero-horizon)" />
      <g className="depth max-wide:hidden" style={depth(16)}>
        <g className="fade-in" style={timing(3)}>
          {LABELS.map(({ x, y, text }) => (
            <text key={text} x={x} y={y} fill="#c8c1e2" fontSize="13">
              {text}
            </text>
          ))}
          <path d="M1152 166L1166 156" stroke="white" strokeOpacity="0.5" />
        </g>
      </g>
    </svg>
  );
}
