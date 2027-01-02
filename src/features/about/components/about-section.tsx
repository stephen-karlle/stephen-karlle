import { BriefcaseIcon } from "@phosphor-icons/react/ssr";

import { Badge } from "@/components/ui/badge";
import { Glow } from "@/components/ui/glow";
import { Heading } from "@/components/ui/heading";

import { HistoryFolder } from "./history-folder";

export function AboutSection() {
  return (
    <section id="about" className="relative pt-40 nav:pt-52">
      <Glow className="-top-20" />
      <div className="relative">
        <Badge icon={<BriefcaseIcon color="#ff8aa6" />}>Behind the code</Badge>
        <Heading length={2400} className="mt-6 max-w-[980px] text-[clamp(30px,4.1vw,56px)] leading-[1.14] tracking-[-0.025em]">
          I am a developer who designs. I have worked on company systems, an AI platform, internal tools and mobile screens.
        </Heading>
        <HistoryFolder />
      </div>
    </section>
  );
}
