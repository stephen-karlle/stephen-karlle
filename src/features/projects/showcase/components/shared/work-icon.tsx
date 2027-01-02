import Image from "next/image";

import { getProjectSlug, ProjectLogo } from "@/features/projects/shared";

import type { Work } from "../../types/work.types";

export function WorkIcon({ work: { name, icon } }: { work: Work }) {
  return icon ? <Image src={icon} alt="" className="size-6 rounded-md" /> : <ProjectLogo slug={getProjectSlug(name)} className="size-6" />;
}
