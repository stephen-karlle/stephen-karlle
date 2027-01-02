"use client";

import { type ReactNode, useCallback, useRef, useState } from "react";
import { useInView } from "motion/react";

import { Panel } from "@/components/ui/panel";
import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

import { SKILL_FOLDERS } from "../constants/skill-folders";

import { SkillGlobe } from "./skill-globe";
import { SkillTabs } from "./skill-tabs";

const ADVANCE_MS = 24000;

export function SkillSpace({ children }: { children: ReactNode }) {
  const spaceRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(spaceRef);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hasChosen, setHasChosen] = useState(false);

  const advance = useCallback(() => setSelectedIndex((current) => (current + 1) % SKILL_FOLDERS.length), []);

  useAutoAdvance({
    isRunning: isInView && !isPaused && !hasChosen && !prefersReducedMotion,
    intervalMs: ADVANCE_MS,
    onAdvance: advance,
  });

  const selectFolder = (index: number) => {
    setHasChosen(true);
    setSelectedIndex(index);
  };

  return (
    <div
      ref={spaceRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative grid items-center gap-x-20 gap-y-12 nav:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
    >
      <Panel className="max-nav:order-last">
        <div className="light-below flex justify-center overflow-hidden rounded-[27px] py-10 nav:py-12">
          <SkillGlobe selectedIndex={selectedIndex} isRunning={isInView} />
        </div>
      </Panel>
      <div>
        {children}
        <SkillTabs selectedIndex={selectedIndex} onSelect={selectFolder} />
      </div>
    </div>
  );
}
