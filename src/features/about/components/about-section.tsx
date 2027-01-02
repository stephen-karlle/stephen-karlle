import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";

import { JOBS, SCHOOLS } from "../constants/experience";
import { YEARS } from "../utils/span";

import { TimelineEntry } from "./shared/timeline-entry";

export function AboutSection() {
  return (
    <section id="timeline" className="relative pt-28 nav:pt-40">
      <Heading>How I got here</Heading>
      <Reveal as="p" kind="settle" className="mt-4 max-w-[420px] text-body text-pretty">
        Every job and school since 2019. Pick one to see what I did there.
      </Reveal>
      <Reveal className="panel relative mt-8 overflow-hidden p-2 pt-16 nav:mt-10 nav:p-3 nav:pt-17">
        <div aria-hidden className="absolute inset-y-0 right-6 left-6 nav:right-8 nav:left-[326px]">
          {YEARS.map(({ year, left }) => (
            <span key={year} style={{ left: `${left}%` }} className="absolute inset-y-0 border-l border-white/7 pt-5 pl-2 text-[13px] text-quiet tabular-nums">
              <span className="max-nav:hidden">{year}</span>
              <span className="nav:hidden">&apos;{year % 100}</span>
            </span>
          ))}
        </div>
        <ul className="relative grid gap-0.5">
          {[...JOBS, ...SCHOOLS].map((entry) => (
            <TimelineEntry key={entry.organization.name} entry={entry} />
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
