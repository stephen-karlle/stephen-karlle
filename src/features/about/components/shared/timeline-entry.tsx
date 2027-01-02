import { ArrowUpRightIcon, PlusIcon } from "@phosphor-icons/react/ssr";

import { Reveal } from "@/components/ui/reveal";

import type { Job, School } from "../../types/about.types";

type TimelineEntryProps = { entry: Job | School; note?: string; delay: number };

export function TimelineEntry({ entry, note, delay }: TimelineEntryProps) {
  const { date, title, organization, location, responsibilities } = entry;

  return (
    <Reveal as="li" delay={delay} className="border-b border-line">
      <details className="group">
        <summary className="grid cursor-pointer list-none gap-x-8 gap-y-1 py-6 pr-10 transition-colors nav:grid-cols-[190px_minmax(0,5fr)_minmax(0,6fr)] nav:items-baseline relative [&::-webkit-details-marker]:hidden">
          <span className="text-[15px] text-quiet">
            {date.start} to {date.end === "Present" ? "now" : date.end}
          </span>
          <span>
            <span className="block font-display text-[20px] leading-snug font-medium tracking-[-0.02em]">{organization.name}</span>
            <span className="block text-[15px] text-body">{title}</span>
          </span>
          {note && <span className="text-body text-pretty max-nav:mt-2">{note}</span>}
          <PlusIcon
            weight="bold"
            className="absolute top-7 right-1 size-4 text-quiet transition duration-300 group-open:rotate-45 group-hover:text-ink"
          />
        </summary>
        <div className="pb-8 nav:pl-[222px]">
          <p className="flex flex-wrap items-center gap-x-5 text-[15px] text-quiet">
            {location}
            <a
              href={organization.url}
              target="_blank"
              rel="noopener"
              className="flex min-h-11 items-center gap-1.5 font-medium text-soft hover:text-white"
            >
              Visit site
              <ArrowUpRightIcon weight="bold" />
            </a>
          </p>
          <ul className="mt-2 grid gap-x-10 gap-y-3 text-[15px] text-body nav:grid-cols-2">
            {responsibilities.map((responsibility) => (
              <li key={responsibility} className="relative pl-4 before:absolute before:top-[9px] before:left-0 before:size-1 before:rounded-full before:bg-brand-400">
                {responsibility}
              </li>
            ))}
          </ul>
        </div>
      </details>
    </Reveal>
  );
}
