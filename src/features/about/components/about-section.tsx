import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";

import { HistoryFolder } from "./history-folder";

export function AboutSection() {
  return (
    <section id="about" className="relative mx-auto max-w-[1040px] pt-28 nav:pt-36">
      <Heading>Behind the code</Heading>
      <Reveal as="p" kind="settle" className="mt-4 mb-12 max-w-[480px] text-[18px] text-body text-pretty">
        I am a developer who designs. I have worked on company systems, an AI platform, internal tools and mobile screens.
      </Reveal>
      <Reveal>
        <HistoryFolder />
      </Reveal>
    </section>
  );
}
