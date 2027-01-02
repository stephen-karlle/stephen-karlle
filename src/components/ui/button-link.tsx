import type { ComponentProps } from "react";

import Link from "next/link";

import { cn } from "@/lib/utils";

type Look = { variant?: "lilac" | "glass"; size?: "sm" | "md" };

const VARIANTS = { lilac: "btn-lilac", glass: "btn-glass" };

const SIZES = { sm: "h-11 px-5 text-[15px]", md: "h-[50px] px-6.5 text-[17px]" };

export function ButtonLink({ variant = "lilac", size = "md", className, ...props }: Look & ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-medium whitespace-nowrap transition active:scale-[0.98] focus-visible:rounded-full",
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      {...props}
    />
  );
}
