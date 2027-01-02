import type { ComponentProps } from "react";

import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function Panel({ className, ...props }: ComponentProps<typeof Reveal<"div">>) {
  return <Reveal className={cn("panel outlined", className)} {...props} />;
}
