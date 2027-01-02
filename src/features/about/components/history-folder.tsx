"use client";

import { useState } from "react";

import { BriefcaseIcon, GraduationCapIcon } from "@phosphor-icons/react";

import { Panel } from "@/components/ui/panel";
import { useTabKeys } from "@/hooks/useTabKeys";
import { cn } from "@/lib/utils";

import { JOBS, SCHOOLS } from "../constants/experience";

import { TimelineEntry } from "./shared/timeline-entry";

const TABS = [
  { id: "experience", title: "Experience", icon: BriefcaseIcon },
  { id: "education", title: "Education", icon: GraduationCapIcon },
];

export function HistoryFolder() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { listRef, handleKeyDown } = useTabKeys<HTMLDivElement>(TABS.length, selectedIndex, setSelectedIndex);

  return (
    <Panel className="relative mt-14">
      <div className="light-below rounded-[27px] px-5 pt-5 pb-8 nav:px-12 nav:pt-10 nav:pb-14">
        <div ref={listRef} role="tablist" aria-label="My background" onKeyDown={handleKeyDown} className="glass flex w-fit gap-1 rounded-full p-1.5">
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
                "flex h-11 items-center gap-2 rounded-full px-4 text-[15px] font-medium transition-colors focus-visible:rounded-full nav:px-5",
                index === selectedIndex ? "btn-lilac" : "text-gray-300 hover:text-white",
              )}
            >
              <Icon className="size-5" />
              {title}
            </button>
          ))}
        </div>
        <div className="mt-6 nav:mt-8">
          {[JOBS, SCHOOLS].map((entries, index) => (
            <div
              key={TABS[index].id}
              id={`history-${TABS[index].id}`}
              role="tabpanel"
              aria-labelledby={`history-tab-${TABS[index].id}`}
              hidden={index !== selectedIndex}
            >
              <ol className="divide-y divide-line">
                {entries.map((entry) => (
                  <TimelineEntry key={entry.organization.name} entry={entry} />
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}
