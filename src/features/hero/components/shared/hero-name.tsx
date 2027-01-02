import { Stops } from "@/components/ui/stops";
import { timing } from "@/lib/timing";

import { FIRST_NAME, HORIZON, NAME, VIEW } from "../../constants/hero-art";

const AREA = { x: 0, y: 0, width: VIEW.width, height: VIEW.height };

function LastName(props: React.ComponentProps<"text">) {
  return (
    <text x={NAME.x} y={HORIZON} fontSize={NAME.size} letterSpacing={NAME.tracking} textAnchor="middle" strokeLinejoin="round" {...props}>
      Karlle
    </text>
  );
}

export function HeroName() {
  return (
    <g className="font-display">
      <defs>
        <linearGradient id="hero-metal" x1="400" y1="130" x2="640" y2="450" gradientUnits="userSpaceOnUse" spreadMethod="reflect">
          <Stops of={[[0, "#ffffff"], [0.3, "#c9bcf7"], [0.55, "#f7f4ff"], [0.8, "#9a86e0"], [1, "#ded5ff"]]} />
        </linearGradient>
        <linearGradient id="hero-shade" x1="0" y1="160" x2="0" y2={HORIZON} gradientUnits="userSpaceOnUse">
          <Stops of={[[0, "#3b2a86", 0], [0.55, "#3b2a86", 0.06], [1, "#3b2a86", 0.42]]} />
        </linearGradient>
        <linearGradient id="hero-glint">
          <Stops of={[[0, "#fff", 0], [0.5, "#fff", 0.9], [1, "#fff", 0]]} />
        </linearGradient>
        <linearGradient id="hero-reflect-fade" x1="0" y1={HORIZON} x2="0" y2={HORIZON + 190} gradientUnits="userSpaceOnUse">
          <Stops of={[[0, "#fff", 0.42], [0.35, "#fff", 0.14], [1, "#fff", 0]]} />
        </linearGradient>
        <pattern id="hero-brush" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V4" stroke="#2e1f74" strokeOpacity="0.13" strokeWidth="1.4" />
        </pattern>
        <mask id="hero-reflect" maskUnits="userSpaceOnUse" {...AREA}>
          <rect {...AREA} y={HORIZON} fill="url(#hero-reflect-fade)" />
        </mask>
        <mask id="hero-outline" maskUnits="userSpaceOnUse" {...AREA} height={HORIZON}>
          <LastName fill="white" stroke="white" strokeWidth="29" />
          <LastName fill="black" stroke="black" strokeWidth="26" />
        </mask>
        <clipPath id="hero-letters">
          <LastName />
        </clipPath>
        <filter id="hero-soft" x="-5%" y="-10%" width="110%" height="120%">
          <feGaussianBlur stdDeviation="2 4" />
        </filter>
      </defs>
      <g className="fade-in" style={timing(1.1, 1.6)} mask="url(#hero-reflect)">
        <g filter="url(#hero-soft)">
          <LastName fill="url(#hero-metal)" transform={`translate(0 ${HORIZON * 2}) scale(1 -1)`} />
        </g>
      </g>
      <rect className="fade-in" style={timing(1.3, 1.4)} {...AREA} height={HORIZON} fill="white" fillOpacity="0.62" mask="url(#hero-outline)" />
      <g className="fade-in" style={timing(0.15, 1.1)}>
        <LastName fill="white" stroke="white" strokeWidth="2.6" />
        <LastName fill="url(#hero-metal)" />
        <LastName fill="url(#hero-brush)" />
        <LastName fill="url(#hero-shade)" />
        <g clipPath="url(#hero-letters)">
          <rect className="glint" x="40" y="60" width="130" height="440" fill="url(#hero-glint)" />
        </g>
        <text x={FIRST_NAME.x} y={FIRST_NAME.y} fontSize={FIRST_NAME.size} letterSpacing={FIRST_NAME.tracking} fill="#f3effb">
          Stephen
        </text>
      </g>
    </g>
  );
}
