"use client";

import { useState } from "react";

import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

import { SKILL_FOLDERS } from "../constants/skill-folders";

const COLUMNS = 12;
const KEYS = SKILL_FOLDERS.flatMap(({ id, skills }) => skills.map((skill) => ({ ...skill, folder: id })));

export function SkillsSection() {
  const [picked, setPicked] = useState(SKILL_FOLDERS[0].id);

  return (
    <section id="skills" className="relative pt-28 nav:pt-40">
      <Heading>My keyboard</Heading>
      <Reveal className="mt-7 flex flex-wrap gap-2">
        {SKILL_FOLDERS.map(({ id, title }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === picked}
            onClick={() => setPicked(id)}
            className={cn(
              "h-11 rounded-full px-4.5 text-[15px] font-medium transition focus-visible:rounded-full",
              id === picked ? "btn-lilac" : "btn-glass",
            )}
          >
            {title}
          </button>
        ))}
      </Reveal>
      <Reveal className="panel mt-5 p-2.5 nav:p-4">
        <ul className="grid grid-cols-4 gap-2 min-[700px]:grid-cols-8 wide:grid-cols-12 wide:gap-2.5">
          {KEYS.map(({ name, icon: Icon, color, folder }) => {
            const isLit = folder === picked;

            return (
              <li
                key={name}
                className={cn(
                  "key flex h-[78px] flex-col items-center justify-center gap-1.5 px-1 text-center text-[12px] leading-tight transition duration-300 wide:h-[84px]",
                  isLit ? "key-lit" : "text-quiet max-nav:hidden",
                )}
              >
                <span style={{ color: isLit ? undefined : color }} className={cn("grid", !isLit && !color && "text-white")}>
                  <Icon className="size-5" />
                </span>
                {name}
              </li>
            );
          })}
          <li
            style={{ gridColumn: `span ${COLUMNS - (KEYS.length % COLUMNS)}` }}
            className="key hidden place-items-center text-[14px] text-quiet wide:grid"
          >
            and whatever the next project needs
          </li>
        </ul>
      </Reveal>
    </section>
  );
}
