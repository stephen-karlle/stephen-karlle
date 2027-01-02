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
    <header className={cn("fixed inset-x-0 top-2.5 z-20 px-3", isLightboxOpen && "invisible")}>
      <nav
        aria-label="Main"
        className="mx-auto flex h-[60px] max-w-[1040px] items-center justify-between rounded-2xl border border-brand-300/15 bg-page/65 pr-2 pl-4 whitespace-nowrap backdrop-blur-xl nav:pl-5"
      >
        <Link href="/" aria-label={`${SITE.name}, home`} className="flex min-h-11 items-center">
          <LogoMark className="text-brand-300" />
        </Link>
        <div className="flex items-center">
          {MENU_LINKS.map(({ name, section, isWideOnly }) => (
            <Link
              key={section}
              href={`/#${section}`}
              className={cn(
                "flex h-11 items-center px-1.5 text-[14px] transition-colors hover:text-white min-[380px]:px-2.5 min-[380px]:text-[15px] nav:px-4",
                active === section ? "text-white" : "text-gray-400",
                isWideOnly && "max-nav:hidden",
              )}
            >
              {name}
            </Link>
          ))}
          <ButtonLink href="/#contact" size="sm" className="ml-1.5 max-[379px]:px-3.5 max-[379px]:text-[14px] rounded-[10px] focus-visible:rounded-[10px] nav:ml-3">
            Contact
          </ButtonLink>
        </div>
      </nav>
    </header>
  );
}
