import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";

import { cn } from "@/lib/utils";

import type { Job, School } from "../../types/about.types";
import { getSpan } from "../../utils/span";

export function TimelineEntry({ entry }: { entry: Job | School }) {
  const { date, title, organization, location, responsibilities } = entry;
  const isNow = date.end === "Present";
  const isJob = "note" in entry;

  return (
    <li>
      <details name="timeline" className="group">
        <summary className="grid cursor-pointer list-none gap-x-6 gap-y-2.5 rounded-2xl px-4 py-3.5 transition-colors group-open:bg-white/5 hover:bg-white/5 nav:grid-cols-[270px_minmax(0,1fr)] nav:items-center nav:px-5 [&::-webkit-details-marker]:hidden">
          <span>
            <span className="block font-display text-[17px] leading-snug font-medium tracking-[-0.015em]">{organization.name}</span>
            <span className="block text-[14px] text-quiet">{title}</span>
          </span>
          <span className="relative block h-7">
            <span
              style={getSpan(entry)}
              className={cn(
                "absolute inset-y-0 min-w-4 rounded-lg transition group-open:brightness-125",
                isJob ? "bar" : "bar-quiet",
                isNow && "rounded-r-none mask-[linear-gradient(90deg,black_70%,transparent)]",
              )}
            />
          </span>
        </summary>
        <div className="grid gap-x-6 gap-y-4 px-4 pt-4 pb-8 nav:grid-cols-[270px_minmax(0,1fr)] nav:px-5">
          <div className="text-[15px] text-quiet">
            <p className="text-soft">
              {date.start} to {isNow ? "now" : date.end}
            </p>
            <p className="mt-1 max-w-[230px]">{location}</p>
            <a
              href={organization.url}
              target="_blank"
              rel="noopener"
              className="flex min-h-11 w-fit items-center gap-1.5 font-medium text-soft hover:text-white"
            >
              Visit site
              <ArrowUpRightIcon weight="bold" />
            </a>
          </div>
          <div>
            {isJob && <p className="mb-5 max-w-[620px] text-[19px] leading-snug text-ink text-pretty">{entry.note}</p>}
            <ul className="grid gap-x-10 gap-y-3 text-[15px] text-body nav:grid-cols-2">
              {responsibilities.map((responsibility) => (
                <li
                  key={responsibility}
                  className="relative pl-4 before:absolute before:top-[9px] before:left-0 before:size-1 before:rounded-full before:bg-brand-400"
                >
                  {responsibility}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </details>
    </li>
  );
}
