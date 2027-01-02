import { getProjectHref, getProjectYear, PROJECTS } from "@/features/projects/shared";
import { STUDIO } from "@/lib/site";

import arcaneHome from "../images/arcane-home.webp";
import arcaneIcon from "../images/arcane-icon.svg";
import chronoHome from "../images/chrono-home.webp";
import chronoIcon from "../images/chrono-icon.svg";
import fluxHome from "../images/flux-home.webp";
import fluxIcon from "../images/flux-icon.svg";
import type { Work } from "../types/work.types";

const STUDIO_WORK = { role: "Full-Stack Developer", kind: `Product at ${STUDIO.name}`, year: "In development" };

const STUDIO_WORKS: Work[] = [
  {
    ...STUDIO_WORK,
    name: "Flux",
    summary: "Products, orders and transfers across every warehouse and store.",
    href: `${STUDIO.url}/products/flux`,
    image: fluxHome,
    icon: fluxIcon,
  },
  {
    ...STUDIO_WORK,
    name: "Chrono",
    summary: "Issues, sprints and timelines on one board the whole team can read.",
    href: `${STUDIO.url}/products/chrono`,
    image: chronoHome,
    icon: chronoIcon,
  },
  {
    ...STUDIO_WORK,
    name: "Arcane",
    summary: "Courses, deadlines and certificates in one place people return to.",
    href: `${STUDIO.url}/products/arcane`,
    image: arcaneHome,
    icon: arcaneIcon,
  },
];

const [astral, swayed, ...others] = PROJECTS.map(
  (project): Work => ({
    name: project.name,
    summary: project.summary,
    role: project.role,
    kind: project.type,
    year: getProjectYear(project),
    href: getProjectHref(project),
    image: project.images[0],
  }),
);

export const WORKS: Work[] = [astral, swayed, ...STUDIO_WORKS, ...others];
