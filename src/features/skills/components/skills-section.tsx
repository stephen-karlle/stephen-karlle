import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";

import { SkillSpace } from "./skill-space";

export function SkillsSection() {
  return (
    <section id="skills" className="relative mx-[calc(50%-50vw)] flex w-screen flex-col items-center overflow-clip px-5 pt-28 pb-10 text-center nav:pt-36">
      <Heading>Built to ship</Heading>
      <Reveal as="p" kind="settle" className="mt-4 mb-7 max-w-[480px] text-[18px] text-body text-balance">
        The tools I use for interfaces, backends, data, cloud and AI. Drag the globe to look around.
      </Reveal>
      <SkillSpace />
    </section>
  );
}
