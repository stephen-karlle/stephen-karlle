import Link from "next/link";

import { ArrowIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

type AllProjectsLinkProps = {
  section?: "work" | "projects";
  className?: string;
};

export function AllProjectsLink({ section = "projects", className }: AllProjectsLinkProps) {
  return (
    <Link href={`/#${section}`} className={cn("group flex items-center gap-1.5 text-[15px] font-medium transition-colors", className)}>
      <ArrowIcon className="w-4 h-4 stroke-2 stroke-current rotate-180 group-hover:-translate-x-0.5 transition-transform" />
      All projects
    </Link>
  );
}
