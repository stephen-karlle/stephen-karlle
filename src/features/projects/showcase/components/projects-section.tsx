"use client";

import { useRef } from "react";

import { ArrowRightIcon, FolderOpenIcon } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Glow } from "@/components/ui/glow";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { getProjectHref, getProjectSlug, getProjectYear, ProjectLogo, PROJECTS } from "@/features/projects/shared";
import { useStepTour } from "@/hooks/useStepTour";
import { cn } from "@/lib/utils";

const OTHER_PROJECTS = PROJECTS.filter(({ name }) => name !== "Astral Payroll");
const PAUSE_MS = 4200;

export function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { step, pick } = useStepTour(ref, OTHER_PROJECTS.length, PAUSE_MS);

  return (
    <section id="projects" className="relative pt-44 nav:pt-55">
      <Glow className="top-15" />
      <div className="relative">
        <Badge icon={<FolderOpenIcon color="#ffa53a" />}>Client and personal work</Badge>
        <Heading className="mt-5.5">More things I have built</Heading>
      </div>
      <div ref={ref} className="relative mt-12 grid items-center gap-x-16 gap-y-10 nav:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <ol>
          {OTHER_PROJECTS.map((project, index) => {
            const isOpen = index === step;
            const slug = getProjectSlug(project.name);

            return (
              <Reveal as="li" key={slug} delay={index * 60} data-active={isOpen || undefined} className="relative pl-6">
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-y-1.5 left-0 w-0.5 origin-top rounded-full bg-linear-to-b from-brand-300 to-brand-600 transition duration-500 ease-smooth",
                    !isOpen && "scale-y-0",
                  )}
                />
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`project-${slug}`}
                  onClick={() => pick(index)}
                  className={cn(
                    "flex min-h-13 w-full items-center gap-3 text-left font-display text-[22px] leading-tight font-medium tracking-[-0.02em] transition-colors",
                    isOpen ? "text-white" : "text-dim hover:text-soft",
                  )}
                >
                  <ProjectLogo slug={slug} className="size-5" />
                  {project.name}
                  <span className="ml-auto font-sans text-[14px] font-normal tracking-normal text-quiet">{getProjectYear(project)}</span>
                </button>
                <div id={`project-${slug}`} inert={!isOpen} className="fold">
                  <div className="overflow-hidden">
                    <p className="max-w-[420px] text-body text-pretty">{project.summary}</p>
                    <Link
                      href={getProjectHref(project)}
                      aria-label={`Read about ${project.name}`}
                      className="group mb-3 flex min-h-11 w-fit items-center gap-2 text-[15px] font-medium text-soft hover:text-white"
                    >
                      {project.type}, read more
                      <ArrowRightIcon weight="bold" className="transition group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>
        <Reveal className="panel outlined relative overflow-hidden max-nav:order-first">
          <div className="light-below relative aspect-[16/11]">
            {OTHER_PROJECTS.map(({ name, images }, index) => (
              <div
                key={name}
                data-active={index === step || undefined}
                className="preview absolute inset-0 grid place-items-center p-[6%]"
              >
                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-secondary shadow-[0_24px_48px_-16px_rgb(0_0_0/0.6)]">
                  <Image
                    src={images[0]}
                    alt={index === step ? `${name} screen` : ""}
                    fill
                    sizes="(width < 832px) 90vw, 640px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
