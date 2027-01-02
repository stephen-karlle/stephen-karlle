"use client";

import Link from "next/link";
import { useAtomValue } from "jotai";

import { ButtonLink } from "@/components/ui/button-link";
import { LogoMark } from "@/components/ui/logo-mark";
import { useActiveSection } from "@/hooks/useActiveSection";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { lightboxOpenAtom } from "@/stores/lightbox";

import { MENU_LINKS } from "../constants/links";

const SECTIONS = MENU_LINKS.map((link) => link.section);

export function SiteHeader() {
  const active = useActiveSection(SECTIONS);
  const isLightboxOpen = useAtomValue(lightboxOpenAtom);

  return (
    <header className={cn("fixed inset-x-0 top-[18px] z-20 flex justify-center px-3", isLightboxOpen && "invisible")}>
      <nav
        aria-label="Main"
        className="glass flex h-[60px] items-center rounded-full pr-2 pl-3.5 whitespace-nowrap nav:gap-6 nav:pl-5.5"
      >
        <Link
          href="/"
          aria-label={`${SITE.name}, home`}
          className="flex min-h-11 items-center gap-2.5 font-display text-[17px] font-medium max-nav:px-1.5"
        >
          <LogoMark className="text-brand-300" />
          <span className="max-nav:hidden">{SITE.name}</span>
        </Link>
        <div className="flex gap-0.5">
          {MENU_LINKS.map(({ name, section, isWideOnly }) => (
            <Link
              key={section}
              href={`/#${section}`}
              className={cn(
                "flex h-11 items-center rounded-full px-2.5 text-[14px] transition-colors hover:bg-white/10 hover:text-white min-[380px]:px-2.5 min-[380px]:text-[15px] nav:px-3",
                active === section ? "bg-white/12 text-white" : "text-gray-300",
                isWideOnly && "max-nav:hidden",
              )}
            >
              {name}
            </Link>
          ))}
        </div>
        <ButtonLink href="/#contact" size="sm" className="max-nav:ml-1 max-nav:px-4 max-[379px]:hidden">
          Contact
        </ButtonLink>
      </nav>
    </header>
  );
}
