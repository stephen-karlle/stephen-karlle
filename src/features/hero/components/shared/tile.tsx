import type { ReactNode } from "react";

import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";

import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

type TileProps = { children: ReactNode; href?: string; label?: string; isBright?: boolean; delay?: number; className?: string };

export function Tile({ children, href, label, isBright = false, delay, className }: TileProps) {
  return (
    <Reveal delay={delay} className={cn("group relative min-w-0 overflow-hidden", isBright ? "btn-lilac rounded-panel" : "panel", className)}>
      {children}
      {href && (
        <>
          <ArrowUpRightIcon
            weight="bold"
            className={cn(
              "absolute top-6 right-6 size-4.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 max-nav:top-5 max-nav:right-5",
              !isBright && "text-quiet group-hover:text-ink",
            )}
          />
          <Link href={href} className="absolute inset-0 rounded-panel -outline-offset-4! focus-visible:rounded-panel">
            <span className="sr-only">{label}</span>
          </Link>
        </>
      )}
    </Reveal>
  );
}
