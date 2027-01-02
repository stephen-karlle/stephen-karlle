"use client";

import type { ReactNode } from "react";

import { usePointerTilt } from "@/hooks/usePointerTilt";

export function HeroStage({ children }: { children: ReactNode }) {
  const follow = usePointerTilt();

  return (
    <section onPointerMove={follow} className="hero-stage relative pt-[340px] wide:h-[828px] wide:pt-[118px]">
      {children}
    </section>
  );
}
