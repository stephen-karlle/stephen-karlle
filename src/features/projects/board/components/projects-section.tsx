import { SquaresFourIcon } from "@phosphor-icons/react/ssr";

import { Badge } from "@/components/ui/badge";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { STUDIO } from "@/lib/site";

import { ProjectBoard } from "./project-board";

export function ProjectsSection() {
  return (
    <section id="projects" className="relative mx-[calc(50%-50vw)] w-screen overflow-clip pt-32 pb-16 nav:pt-44 lg:pb-32">
      <div className="relative z-10 px-5 text-center">
        <Badge icon={<SquaresFourIcon color="#b9a3ff" />} className="ml-0 from-transparent">
          My work
        </Badge>
        <Heading className="mt-5">Selected projects</Heading>
        <Reveal as="p" kind="settle" className="mx-auto mt-4 max-w-[560px] text-[18px] text-body text-pretty">
          Client work, personal work, and the products I make at my own studio,{" "}
          <a href={STUDIO.url} target="_blank" rel="noopener" className="text-ink underline decoration-brand-400 underline-offset-4 hover:decoration-white">
            {STUDIO.name}
          </a>
          .
        </Reveal>
      </div>
      <ProjectBoard />
    </section>
  );
}
