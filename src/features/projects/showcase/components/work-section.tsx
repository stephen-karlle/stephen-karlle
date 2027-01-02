"use client";

import { useRef } from "react";

import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";

import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

import { WORKS } from "../constants/works";
import { useRail } from "../hooks/ui/useRail";

import { WorkIcon } from "./shared/work-icon";
import { WorkSlide } from "./shared/work-slide";

const ROUND = "btn-glass grid size-12 place-items-center rounded-full transition disabled:opacity-35 focus-visible:rounded-full";

export function WorkSection() {
  const rail = useRef<HTMLUListElement>(null);
  const { current, goTo } = useRail(rail);

  return (
    <section id="work" className="relative pt-28 nav:pt-40">
      <div className="flex items-end justify-between gap-6">
        <Heading>Things I made</Heading>
        <div className="flex gap-2.5 max-nav:hidden">
          <button type="button" aria-label="Previous project" disabled={current === 0} onClick={() => goTo(current - 1)} className={ROUND}>
            <ArrowLeftIcon weight="bold" className="size-4.5" />
          </button>
          <button
            type="button"
            aria-label="Next project"
            disabled={current === WORKS.length - 1}
            onClick={() => goTo(current + 1)}
            className={ROUND}
          >
            <ArrowRightIcon weight="bold" className="size-4.5" />
          </button>
        </div>
      </div>
      <Reveal className="mt-8 nav:mt-10">
        <ul
          ref={rail}
          className="bleed scrollbar-hidden flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth py-1 motion-reduce:scroll-auto nav:gap-5"
        >
          {WORKS.map((work, index) => (
            <li
              key={work.name}
              className={cn(
                "w-[min(86vw,880px)] shrink-0 snap-start transition-opacity duration-500",
                index !== current && "nav:opacity-45 nav:hover:opacity-100 nav:focus-within:opacity-100",
              )}
            >
              <WorkSlide work={work} />
            </li>
          ))}
        </ul>
      </Reveal>
      <ul className="mt-6 flex flex-wrap gap-2 max-nav:grid max-nav:grid-cols-5">
        {WORKS.map((work, index) => (
          <li key={work.name}>
            <button
              type="button"
              aria-label={`Show ${work.name}`}
              aria-current={index === current}
              onClick={() => goTo(index)}
              className={cn("key grid h-12 w-full place-items-center nav:w-14", index === current && "key-lit")}
            >
              <WorkIcon work={work} />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
