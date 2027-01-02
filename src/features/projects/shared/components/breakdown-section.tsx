import type { ReactNode } from "react";

import { BlurFade } from "@/components/animations/blur-fade";

type BreakdownSectionProps = {
  title: string;
  children: ReactNode;
};

export function BreakdownSection({ title, children }: BreakdownSectionProps) {
  return (
    <BlurFade inView className="w-full">
      <section className="flex w-full flex-col gap-6 border-t border-gray-900 pt-10">
        <h2 className="text-lilac w-fit text-[clamp(28px,3.4vw,40px)] leading-tight tracking-[-0.03em]">{title}</h2>
        {children}
      </section>
    </BlurFade>
  );
}
