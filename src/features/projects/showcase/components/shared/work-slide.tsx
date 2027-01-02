import { ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";

import type { Work } from "../../types/work.types";

import { WorkIcon } from "./work-icon";

export function WorkSlide({ work }: { work: Work }) {
  const { name, summary, role, kind, year, href, image } = work;
  const isExternal = href.startsWith("http");
  const Arrow = isExternal ? ArrowUpRightIcon : ArrowRightIcon;

  return (
    <Link
      href={href}
      {...(isExternal && { target: "_blank", rel: "noopener" })}
      className="panel group flex h-full flex-col overflow-hidden focus-visible:rounded-panel"
    >
      <div className="relative m-2 aspect-[16/9.2] overflow-hidden rounded-[20px] bg-secondary nav:m-2.5">
        <Image
          src={image}
          alt={`${name} on screen`}
          fill
          sizes="(width < 832px) 86vw, 900px"
          className="object-cover object-top transition duration-700 ease-smooth group-hover:scale-[1.025]"
        />
      </div>
      <div className="grid grow gap-x-10 gap-y-3 px-5 pt-3 pb-6 nav:grid-cols-[minmax(0,1fr)_auto] nav:px-7 nav:pb-7">
        <div>
          <h3 className="flex items-center gap-2.5 text-[26px] tracking-[-0.025em]">
            <WorkIcon work={work} />
            {name}
            <Arrow weight="bold" className="size-4 text-quiet transition group-hover:translate-x-1 group-hover:text-ink" />
          </h3>
          <p className="mt-1 max-w-[440px] text-body text-pretty">{summary}</p>
        </div>
        <p className="flex flex-wrap gap-x-2.5 self-end text-[15px] text-quiet nav:flex-col nav:text-right">
          <span className="text-soft">{role}</span>
          <span>{kind}</span>
          <span>{year}</span>
        </p>
      </div>
    </Link>
  );
}
