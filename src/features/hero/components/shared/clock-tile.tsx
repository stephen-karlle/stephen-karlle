"use client";

import { useNow } from "@/hooks/useNow";
import { cn } from "@/lib/utils";

const TIME_ZONE = "Asia/Manila";
const OFFSET_HOURS = 8;

const TIME = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: TIME_ZONE });

const TICKS = Array.from({ length: 60 }, (_, index) => index);

function getTurns(now: Date) {
  const seconds = Math.floor(now.getTime() / 1000) + OFFSET_HOURS * 3600;

  return [
    { degrees: ((seconds % 43200) / 43200) * 360, end: -24, width: 3.4, color: "#f5f3ff" },
    { degrees: ((seconds % 3600) / 3600) * 360, end: -35, width: 2.2, color: "#f5f3ff" },
    { degrees: (seconds % 60) * 6, end: -38, width: 1, color: "#a78bfa" },
  ];
}

export function ClockTile() {
  const now = useNow();

  return (
    <div className="flex h-full items-center justify-between gap-4 p-6 max-nav:flex-col-reverse max-nav:items-start max-nav:p-5">
      <div>
        <p className="text-[14px] text-quiet">My time</p>
        <p className="mt-1 min-h-8 font-display text-[22px] font-medium tracking-[-0.02em] tabular-nums">{now && TIME.format(now)}</p>
        <p className="text-[15px] text-body">Pampanga, PH</p>
      </div>
      <svg viewBox="-50 -50 100 100" aria-hidden className="w-[112px] max-nav:w-[92px]">
        {TICKS.map((tick) => (
          <path
            key={tick}
            d={tick % 5 ? "M0 -48V-45" : "M0 -48V-42"}
            transform={`rotate(${tick * 6})`}
            stroke="#c4b5fd"
            strokeWidth="1.2"
            strokeOpacity={tick % 5 ? 0.35 : 0.95}
          />
        ))}
        {now &&
          getTurns(now).map(({ degrees, end, width, color }) => (
            <path key={end} d={`M0 6V${end}`} transform={`rotate(${degrees})`} stroke={color} strokeWidth={width} strokeLinecap="round" />
          ))}
        <circle r="2.6" fill="#a78bfa" className={cn(!now && "opacity-0")} />
      </svg>
    </div>
  );
}
