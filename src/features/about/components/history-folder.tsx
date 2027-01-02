"use client";

import { useState } from "react";

import { BriefcaseIcon, GraduationCapIcon } from "@phosphor-icons/react";

import { useTabKeys } from "@/hooks/useTabKeys";
import { cn } from "@/lib/utils";

import { JOBS, SCHOOLS } from "../constants/experience";

import { PanelGlow } from "./shared/panel-glow";
import { TimelineEntry } from "./shared/timeline-entry";

const TABS = [
  { id: "experience", title: "Experience", icon: BriefcaseIcon },
  { id: "education", title: "Education", icon: GraduationCapIcon },
];

export function HistoryFolder() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { listRef, handleKeyDown } = useTabKeys<HTMLDivElement>(TABS.length, selectedIndex, setSelectedIndex);

  return (
    <div className="relative">
      <div ref={listRef} role="tablist" aria-label="My background" onKeyDown={handleKeyDown} className="relative z-10 flex gap-1 pl-5 nav:pl-8">
        {TABS.map(({ id, title, icon: Icon }, index) => (
          <button
            key={id}
            id={`history-tab-${id}`}
            type="button"
            role="tab"
            aria-selected={index === selectedIndex}
            aria-controls={`history-${id}`}
            tabIndex={index === selectedIndex ? 0 : -1}
            onClick={() => setSelectedIndex(index)}
            className={cn(
              "-mb-px flex h-13 items-center gap-2.5 rounded-t-2xl border border-b-0 px-5 text-[16px] transition-colors focus-visible:rounded-t-2xl nav:px-7",
              index === selectedIndex ? "border-brand-300/25 bg-[#211c33] text-ink" : "border-transparent text-quiet hover:text-ink",
            )}
          >
            <Icon className="size-5" />
            {title}
          </button>
        ))}
      </div>
      <div className="relative rounded-3xl border border-brand-300/25 bg-linear-to-b from-[#211c33] to-[#171424] px-6 pt-10 pb-28 nav:px-14 nav:pt-14 nav:pb-36">
        <PanelGlow />
        {[JOBS, SCHOOLS].map((entries, index) => (
          <div
            key={TABS[index].id}
            id={`history-${TABS[index].id}`}
            role="tabpanel"
            aria-labelledby={`history-tab-${TABS[index].id}`}
            hidden={index !== selectedIndex}
            className="relative"
          >
            <ol className="grid gap-10 nav:gap-12">
              {entries.map((entry) => (
                <TimelineEntry key={entry.organization.name} entry={entry} />
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
