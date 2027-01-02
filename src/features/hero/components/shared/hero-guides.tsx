import { Stops } from "@/components/ui/stops";
import { timing } from "@/lib/timing";

import { ECHO, ECHO_LINES, GUIDES, LIGHTS, MARK_PLACE, OUTER_SHAPES, OUTLINE } from "../../constants/hero-art";

const SKY = { x: -80, y: -80, width: 330, height: 201.5 };

const dash = (length: number) => `${length} ${100 - length}`;

export function HeroGuides() {
  return (
    <g transform={MARK_PLACE}>
      <defs>
        <clipPath id="hero-echo">
          <path d={ECHO} />
        </clipPath>
        <linearGradient id="hero-echo-fade" x1="20" y1="121" x2="120" y2="-60" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, "#fff", 0.12], [0.6, "#fff", 0.9], [1, "#fff", 0.25]]} />
        </linearGradient>
        <linearGradient id="hero-sky-fade" x1="0" y1="-45" x2="0" y2="20" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, "#fff", 0], [1, "#fff"]]} />
        </linearGradient>
        <mask id="hero-echo-mask" maskUnits="userSpaceOnUse" {...SKY}>
          <rect {...SKY} fill="url(#hero-echo-fade)" />
        </mask>
        <mask id="hero-sky" maskUnits="userSpaceOnUse" {...SKY}>
          <rect {...SKY} fill="url(#hero-sky-fade)" />
        </mask>
      </defs>
      <g className="fade-in" style={timing(2.3, 1.6)} clipPath="url(#hero-echo)">
        <g mask="url(#hero-echo-mask)">
          <path d={ECHO_LINES} stroke="white" strokeOpacity="0.34" strokeWidth="0.16" />
        </g>
      </g>
      {OUTER_SHAPES.map(({ path, opacity, width, delay }) => (
        <path key={path} className="line trace" style={timing(delay)} pathLength={100} d={path} stroke="white" strokeOpacity={opacity} strokeWidth={width} />
      ))}
      <g mask="url(#hero-sky)">
        {GUIDES.map(({ path, opacity, delay }) => (
          <path key={path} className="line trace" style={timing(delay)} pathLength={100} d={path} stroke="white" strokeOpacity={opacity} strokeWidth="0.16" />
        ))}
        <path className="fade-in" style={timing(3)} d="M-40 0H210" stroke="white" strokeOpacity="0.14" strokeWidth="0.16" strokeDasharray="1 2" />
      </g>
      <path className="line trace" style={timing(1.1)} pathLength={100} d={OUTLINE} stroke="white" strokeOpacity="0.8" strokeWidth="0.3" />
      <g className="fade-in motion-reduce:hidden" style={timing(3)} mask="url(#hero-sky)">
        {LIGHTS.map(({ path, seconds, delay, length }) => (
          <g key={`${path}-${delay}`}>
            <path
              className="run"
              style={timing(delay, seconds)}
              pathLength={100}
              d={path}
              stroke="white"
              strokeOpacity="0.3"
              strokeWidth="0.5"
              strokeDasharray={dash(length)}
            />
            <path
              className="run"
              style={timing(delay - seconds * length * 0.006, seconds)}
              pathLength={100}
              d={path}
              stroke="white"
              strokeWidth="0.42"
              strokeDasharray={dash(length * 0.4)}
            />
          </g>
        ))}
      </g>
    </g>
  );
}
