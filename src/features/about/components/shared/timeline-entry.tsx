import { ArrowUpRightIcon, CaretDownIcon } from "@phosphor-icons/react";

import type { Job, School } from "../../types/about.types";

export function TimelineEntry({ entry }: { entry: Job | School }) {
  const { date, title, organization, location, responsibilities } = entry;
  const note = "note" in entry ? entry.note : undefined;

  return (
    <li className="grid gap-x-10 gap-y-2 py-8 nav:grid-cols-[170px_minmax(0,1fr)]">
      <p className="text-[15px] text-quiet nav:pt-2.5">
        {date.start} to {date.end === "Present" ? "now" : date.end}
      </p>
      <div>
        <h3 className="text-[clamp(26px,2.7vw,34px)] leading-[1.15] tracking-[-0.02em]">{organization.name}</h3>
        <p className="mt-1 text-brand-300">{title}</p>
        {note && <p className="mt-2.5 max-w-[580px] text-body text-pretty">{note}</p>}
        <details className="group mt-1">
          <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 text-[15px] font-medium text-soft hover:text-white [&::-webkit-details-marker]:hidden">
            {note ? "What I did there" : "What I learned there"}
            <CaretDownIcon weight="bold" className="transition duration-300 group-open:rotate-180" />
          </summary>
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
          <ul className="mt-2 grid max-w-[640px] gap-y-3 text-[15px] text-body">
            {responsibilities.map((responsibility) => (
              <li key={responsibility} className="relative pl-4 before:absolute before:top-[9px] before:left-0 before:size-1 before:rounded-full before:bg-brand-400">
                {responsibility}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </li>
  );
}
