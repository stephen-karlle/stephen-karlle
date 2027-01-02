import type { ReactNode } from "react";

import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function Heading({ children, length, className }: { children: ReactNode; length?: number; className?: string }) {
  return (
    <Reveal
      as="h2"
      kind="wipe"
      delay={80}
      length={length}
      className={cn("text-lilac text-[clamp(32px,3.9vw,52px)] leading-[1.08] tracking-[-0.03em]", className)}
    >
      {children}
    </Reveal>
  );
}
