import type { CSSProperties } from "react";

import { timing } from "@/lib/timing";

import { CORNERS, GUIDES, LABELS, RULER, VIEW } from "../../constants/hero-art";
import { HeroFloor } from "./hero-floor";
import { HeroName } from "./hero-name";

const depth = (amount: number) => ({ "--depth": amount }) as CSSProperties;

export function HeroArt() {
  return (
    <svg
      viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
      fill="none"
      aria-hidden
      className="absolute top-0 left-1/2 w-(--art) max-w-none -translate-x-1/2 overflow-visible"
    >
      <HeroFloor />
      <g className="depth" style={depth(14)}>
        {GUIDES.map(({ path, opacity, delay }) => (
          <path key={path} className="line trace" style={timing(delay)} pathLength={100} d={path} stroke="white" strokeOpacity={opacity} />
        ))}
        <g className="fade-in" style={timing(2)}>
          {CORNERS.map(([x, y], index) => (
            <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
              <circle className="ping" style={timing(index * 0.7)} r="7" stroke="white" strokeOpacity="0.45" />
              <circle r="2.4" fill="white" />
            </g>
          ))}
          {LABELS.map(({ x, y, text }) => (
            <text key={text} x={x} y={y} fill="#cfc7e0" fontSize="13" className="max-wide:hidden">
              {text}
            </text>
          ))}
        </g>
      </g>
      <path className="fade-in" style={timing(1.6)} d={RULER} stroke="white" strokeOpacity="0.35" />
      <HeroName />
    </svg>
  );
}
