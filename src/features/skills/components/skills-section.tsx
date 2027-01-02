import { StackIcon } from "@phosphor-icons/react/ssr";

import { Badge } from "@/components/ui/badge";
import { Glow } from "@/components/ui/glow";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

import { SKILL_FOLDERS } from "../constants/skill-folders";

export function SkillsSection() {
  return (
    <section id="skills" className="relative pt-44 text-center nav:pt-55">
      <Glow className="top-25" />
      <div className="relative">
        <Badge icon={<StackIcon color="#4cc9e6" />} className="mx-auto">
          Skills
        </Badge>
        <Heading className="mx-auto mt-5.5 max-w-[720px] text-[clamp(34px,4.7vw,64px)] leading-[1.05] tracking-[-0.035em]">
          The tools I build with
        </Heading>
        <Reveal as="p" kind="settle" className="mx-auto mt-4.5 max-w-[460px] text-[18px] text-balance text-body">
          Enough to take a product from a blank page to people using it.
        </Reveal>
        <ul className="mt-16 grid gap-9 text-left nav:grid-cols-2 wide:grid-cols-3">
          {SKILL_FOLDERS.map(({ id, title, description, skills }, index) => (
            <Reveal as="li" key={id} delay={(index % 3) * 100} className="panel outlined flex min-w-0 flex-col px-6 py-7 nav:px-7">
              <h3 className="text-[22px] leading-tight tracking-[-0.02em]">{title}</h3>
              <p className="mt-1.5 text-[15px] text-body">{description}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {skills.map(({ name, icon: Icon, color }) => (
                  <li
                    key={name}
                    className="flex h-9 items-center gap-2 rounded-full bg-white/6 px-3 text-[14px] text-soft ring-1 ring-white/8 ring-inset"
                  >
                    <span style={{ color }} className={cn("grid", !color && "text-white")}>
                      <Icon className="size-4" />
                    </span>
                    {name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
