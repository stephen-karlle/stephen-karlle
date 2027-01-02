import { motion } from "motion/react";

import { useTabKeys } from "@/hooks/useTabKeys";
import { cn } from "@/lib/utils";

import { SKILL_FOLDERS } from "../constants/skill-folders";

type SkillTabsProps = {
  selectedIndex: number;
  onSelect: (index: number) => void;
};

export function SkillTabs({ selectedIndex, onSelect }: SkillTabsProps) {
  const { listRef, handleKeyDown } = useTabKeys<HTMLDivElement>(SKILL_FOLDERS.length, selectedIndex, onSelect);

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label="Skill groups"
      onKeyDown={handleKeyDown}
      className="grid grid-cols-2 gap-x-4 border-line nav:grid-cols-1 nav:border-l"
    >
      {SKILL_FOLDERS.map(({ id, title }, index) => {
        const isSelected = index === selectedIndex;
        return (
          <button
            key={id}
            id={`skill-tab-${id}`}
            type="button"
            role="tab"
            aria-selected={isSelected}
            aria-controls="skill-logos"
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onSelect(index)}
            className={cn(
              "relative flex h-12 items-center px-3 font-display text-[19px] tracking-[-0.015em] transition-colors duration-200 nav:h-14 nav:px-6 nav:text-[28px]",
              isSelected ? "text-ink" : "text-gray-500 hover:text-gray-200",
            )}
          >
            {isSelected && (
              <motion.span
                layoutId="skill-tab-background"
                className="absolute inset-y-2 -left-px w-0.5 rounded-full bg-linear-to-b from-white to-brand-400"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative truncate">{title}</span>
          </button>
        );
      })}
    </div>
  );
}
