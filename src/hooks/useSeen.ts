"use client";

import { type RefObject, useEffect } from "react";

type Options = { threshold?: number; margin?: string; isOnce?: boolean; name?: "shown" | "seen" };

export function useSeen(ref: RefObject<Element | null>, { threshold = 0.12, margin = "0px 0px -40px 0px", isOnce = true, name = "seen" }: Options = {}) {
  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        element.toggleAttribute(`data-${name}`, entry.isIntersecting);

        if (entry.isIntersecting && isOnce) {
          observer.disconnect();
        }
      },
      { threshold, rootMargin: margin },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [ref, threshold, margin, isOnce, name]);
}
