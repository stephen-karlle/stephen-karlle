"use client";

import type { ReactNode } from "react";

import { usePointerTilt } from "@/hooks/usePointerTilt";

export function HeroStage({ children }: { children: ReactNode }) {
  const follow = usePointerTilt();

  return (
    <section onPointerMove={follow} className="hero-stage relative mx-[calc(50%-50vw)] w-screen overflow-clip px-5 pt-16 pb-24 nav:pt-[clamp(34px,5svh,60px)] nav:pb-32">
      {children}
    </section>
  );
}
