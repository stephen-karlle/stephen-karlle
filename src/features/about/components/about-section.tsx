import { BriefcaseIcon } from "@phosphor-icons/react/ssr";

import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";

import { JOBS, SCHOOLS } from "../constants/experience";

import { TimelineEntry } from "./shared/timeline-entry";

export function AboutSection() {
  return (
    <section id="experience" className="relative pt-44">
      <Badge icon={<BriefcaseIcon color="#ff8aa6" />}>Experience</Badge>
      <Reveal
        as="h2"
        kind="wipe"
        length={2600}
        className="mt-6 max-w-[1040px] text-[clamp(28px,3.5vw,46px)] leading-[1.18] tracking-[-0.03em] text-pretty!"
      >
        <span className="text-lilac">I am a developer who designs, based in San Fernando, Pampanga.</span>{" "}
        <span className="text-quiet">
          I build interfaces at Radix, and make my own products at Krale Labs. Before that I worked on an AI platform,
          internal tools and mobile screens.
        </span>
      </Reveal>
      <ul className="mt-16 border-t border-line">
        {JOBS.map((job, index) => (
          <TimelineEntry key={job.organization.name} entry={job} note={job.note} delay={index * 60} />
        ))}
      </ul>
      <h3 className="mt-16 mb-5 text-[24px] tracking-[-0.02em]">Education</h3>
      <ul className="border-t border-line">
        {SCHOOLS.map((school, index) => (
          <TimelineEntry key={school.organization.name} entry={school} delay={index * 60} />
        ))}
      </ul>
    </section>
  );
}
