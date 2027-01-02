"use client";

import { PaperPlaneTiltIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useAtomValue } from "jotai";

import { LogoMark } from "@/components/ui/logo-mark";
import { useActiveSection } from "@/hooks/useActiveSection";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { lightboxOpenAtom } from "@/stores/lightbox";

import { MENU_LINKS } from "../constants/menu";

const SECTIONS = MENU_LINKS.map((link) => link.section);

export function SiteHeader() {
  const active = useActiveSection(SECTIONS);
  const isLightboxOpen = useAtomValue(lightboxOpenAtom);

  return (
    <header className={cn("fixed inset-x-0 bottom-4 z-20 flex justify-center px-3 nav:bottom-5", isLightboxOpen && "invisible")}>
      <nav aria-label="Main" className="glass flex h-[62px] items-center gap-1 rounded-[22px] px-2 whitespace-nowrap">
        <Link href="/" aria-label={`${SITE.name}, home`} className="grid size-[46px] place-items-center rounded-2xl hover:bg-white/10">
          <LogoMark className="text-brand-300" />
        </Link>
        {MENU_LINKS.map(({ name, section, icon: Icon }) => (
          <Link
            key={section}
            href={`/#${section}`}
            className={cn(
              "flex h-[46px] items-center gap-2 rounded-2xl px-2.5 text-[15px] transition-colors min-[380px]:px-3 hover:bg-white/10 hover:text-white nav:px-3.5",
              active === section ? "bg-white/12 text-white" : "text-gray-300",
            )}
          >
            <Icon weight={active === section ? "fill" : "regular"} className="size-5.5" />
            <span className={cn(active === section ? "max-[379px]:sr-only" : "max-nav:sr-only")}>{name}</span>
          </Link>
        ))}
        <Link
          href="/#contact"
          className="btn-lilac flex h-[46px] items-center gap-2 rounded-2xl px-3 text-[15px] font-medium transition nav:px-4"
        >
          <PaperPlaneTiltIcon weight="fill" className="size-5" />
          <span className="max-nav:sr-only">Say hi</span>
        </Link>
      </nav>
    </header>
  );
}
