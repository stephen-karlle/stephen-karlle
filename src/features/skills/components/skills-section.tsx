import { StackIcon } from "@phosphor-icons/react/ssr";

import { Badge } from "@/components/ui/badge";
import { Glow } from "@/components/ui/glow";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";

import { SkillSpace } from "./skill-space";

export function SkillsSection() {
  return (
    <section id="skills" className="relative pt-32 nav:pt-44">
      <Glow className="-top-20" />
      <SkillSpace>
        <Badge icon={<StackIcon color="#4cc9e6" />}>Skills</Badge>
        <Heading className="mt-5">Built to ship</Heading>
        <Reveal as="p" kind="settle" className="mt-3 mb-8 max-w-[400px] text-[18px] text-body text-pretty">
          The tools I use for interfaces, backends, data, cloud and AI. Drag the globe to look around.
        </Reveal>
      </SkillSpace>
    </section>
  );
}
