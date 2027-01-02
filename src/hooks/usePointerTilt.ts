"use client";

import type { PointerEvent } from "react";

const from = (position: number, start: number, size: number) => ((position - start) / size - 0.5).toFixed(3);

export function usePointerTilt() {
  return (event: PointerEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const stage = event.currentTarget;
    const box = stage.getBoundingClientRect();

    stage.style.setProperty("--x", from(event.clientX, box.left, box.width));
    stage.style.setProperty("--y", from(event.clientY, box.top, box.height));
  };
}
