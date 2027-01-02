"use client";

import { type RefObject, useEffect, useState } from "react";

export function useStepTour(ref: RefObject<Element | null>, count: number, pause = 2600) {
  const [step, setStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isPicked, setIsPicked] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.35 });

    observer.observe(element);

    return () => observer.disconnect();
  }, [ref]);

  useEffect(() => {
    if (!isVisible || isPicked || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = setInterval(() => setStep((current) => (current + 1) % count), pause);

    return () => clearInterval(timer);
  }, [isVisible, isPicked, count, pause]);

  const pick = (next: number) => {
    setIsPicked(true);
    setStep(next);
  };

  return { step, pick };
}
