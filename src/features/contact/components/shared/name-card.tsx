"use client";

import { DotMark } from "@/components/ui/dot-mark";
import { usePointerTilt } from "@/hooks/usePointerTilt";
import { SITE } from "@/lib/site";

export function NameCard() {
  const follow = usePointerTilt();

  return (
    <div onPointerMove={follow} className="tilt-stage perspective-[1100px]">
      <div className="tilt panel light-corner relative flex aspect-[1.62] w-full flex-col justify-between overflow-hidden p-6 shadow-[0_40px_90px_-20px_rgb(0_0_0/0.7)] nav:p-9">
        <DotMark className="absolute -top-2 -right-3 w-[52%]" />
        <p className="relative text-[15px] text-body">Developer and designer</p>
        <div className="relative">
          <p className="font-display text-[clamp(26px,3.2vw,42px)] leading-none font-medium tracking-[-0.035em]">{SITE.name}</p>
          <p className="mt-3 text-[15px] text-body">{SITE.place}</p>
        </div>
      </div>
    </div>
  );
}
