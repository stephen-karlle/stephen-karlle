import { Marquee } from "@/components/ui/marquee";

import { TECHNOLOGIES } from "../../constants/technologies";

const HALF = TECHNOLOGIES.length / 2;
const ROWS = [
  { names: TECHNOLOGIES.slice(0, HALF), duration: "[--duration:48s]", look: "text-[26px] text-gray-400 nav:text-[32px]" },
  { names: TECHNOLOGIES.slice(HALF), duration: "[--duration:56s]", look: "text-[20px] text-gray-500 nav:text-[24px]", isReversed: true },
];

export function TechnologyStrip() {
  return (
    <div className="relative flex flex-col gap-1 mask-[linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
      <p className="sr-only">Technologies I use: {TECHNOLOGIES.join(", ")}</p>
      <div aria-hidden>
        {ROWS.map(({ names, duration, look, isReversed }) => (
          <Marquee key={names[0]} reverse={isReversed} className={duration}>
            {names.map((name) => (
              <span key={name} className={`px-5 font-display tracking-[-0.015em] whitespace-nowrap ${look}`}>
                {name}
              </span>
            ))}
          </Marquee>
        ))}
      </div>
    </div>
  );
}
