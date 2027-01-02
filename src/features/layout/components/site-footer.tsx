import type { ReactNode } from "react";

import { ArrowUpIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";

import { LogoMark } from "@/components/ui/logo-mark";
import { Reveal } from "@/components/ui/reveal";
import { STUDIO_PRODUCTS } from "@/features/projects/showcase";
import { SITE } from "@/lib/site";

import { MENU_LINKS, SOCIAL_LINKS } from "../constants/links";

const LINK = "flex min-h-11 w-fit items-center transition-colors hover:text-ink nav:min-h-[38px]";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-2.5 text-[16px] text-ink">{title}</h2>
      <ul>{children}</ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative border-t border-line pt-18 text-[15px] text-quiet">
      <div className="grid grid-cols-2 gap-x-10 gap-y-12 nav:grid-cols-[minmax(0,5fr)_minmax(0,2fr)_minmax(0,2fr)_minmax(0,2fr)]">
        <div className="max-nav:col-span-2">
          <LogoMark className="h-9 w-11 text-brand-300" />
          <p className="mt-6 font-display text-[24px] leading-tight font-medium tracking-[-0.02em] text-ink">
            Developer and designer
          </p>
          <p className="mt-5 leading-relaxed">
            {SITE.place}
            <br />
            {SITE.latitude}, {SITE.longitude}
          </p>
        </div>
        <Column title="Products">
          {STUDIO_PRODUCTS.map(({ name, href }) => (
            <li key={name}>
              <Link href={href} className={LINK}>
                {name}
              </Link>
            </li>
          ))}
        </Column>
        <Column title="About me">
          {MENU_LINKS.map(({ name, section }) => (
            <li key={section}>
              <Link href={`/#${section}`} className={LINK}>
                {name}
              </Link>
            </li>
          ))}
        </Column>
        <Column title="Find me">
          {SOCIAL_LINKS.map(({ name, href }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noopener" className={LINK}>
                {name}
              </a>
            </li>
          ))}
        </Column>
      </div>
      <div className="mt-16 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-line py-5 text-[14px]">
        <p>
          © {new Date().getFullYear()} {SITE.name}
        </p>
        <a href="#top" className={`${LINK} gap-2`}>
          Back to top
          <ArrowUpIcon weight="bold" />
        </a>
      </div>
      <div aria-hidden className="mt-5 h-[clamp(46px,12.4vw,178px)] overflow-hidden">
        <Reveal
          kind="climb"
          className="bg-linear-to-b from-brand-200/80 from-8% via-brand-400/30 via-52% to-brand-500/0 to-92% bg-clip-text text-center font-display text-[clamp(40px,13.6vw,192px)] leading-none font-medium tracking-[-0.03em] whitespace-nowrap text-transparent"
        >
          {SITE.name}
        </Reveal>
      </div>
    </footer>
  );
}
