"use client";

import { type RefObject, useEffect, useState } from "react";

const getStep = (rail: HTMLElement) => (rail.children[1] as HTMLElement).offsetLeft - (rail.children[0] as HTMLElement).offsetLeft;

export function useRail(ref: RefObject<HTMLElement | null>) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const rail = ref.current;

    if (!rail) {
      return;
    }

    const follow = () => {
      const isAtEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;

      setCurrent(isAtEnd ? rail.children.length - 1 : Math.round(rail.scrollLeft / getStep(rail)));
    };

    rail.addEventListener("scroll", follow, { passive: true });

    return () => rail.removeEventListener("scroll", follow);
  }, [ref]);

  const goTo = (index: number) => {
    const rail = ref.current;

    rail?.scrollTo({ left: index * getStep(rail) });
  };

  return { current, goTo };
}
