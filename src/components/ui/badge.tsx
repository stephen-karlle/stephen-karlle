import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Badge({ icon, children, className }: { icon: ReactNode; children: ReactNode; className?: string }) {
  return (
    <p className={cn("-ml-[7px] inline-flex w-fit rounded-full bg-linear-to-r from-[#a78bfa]/16 to-transparent p-[7px]", className)}>
      <span className="badge inline-flex h-[34px] items-center gap-2 rounded-full pr-3.5 pl-3 text-[14px] leading-none font-medium text-soft [&_svg]:size-4">
        {icon}
        {children}
      </span>
    </p>
  );
}
