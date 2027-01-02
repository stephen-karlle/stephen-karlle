import { getProjectHref, getProjectYear, PROJECTS } from "@/features/projects/shared";
import { STUDIO } from "@/lib/site";

import arcaneHome from "../images/arcane-home.webp";
import arcaneIcon from "../images/arcane-icon.svg";
import chronoHome from "../images/chrono-home.webp";
import chronoIcon from "../images/chrono-icon.svg";
import fluxHome from "../images/flux-home.webp";
import fluxIcon from "../images/flux-icon.svg";
import type { BoardItem } from "../types/board.types";

const STUDIO_ITEMS: BoardItem[] = [
  {
    name: "Flux",
    href: `${STUDIO.url}/products/flux`,
    image: fluxHome,
    icon: fluxIcon,
    note: STUDIO.name,
    summary: "Products, orders and transfers across every warehouse and store.",
  },
  {
    name: "Chrono",
    href: `${STUDIO.url}/products/chrono`,
    image: chronoHome,
    icon: chronoIcon,
    note: STUDIO.name,
    summary: "Issues, sprints and timelines on one board the whole team can read.",
  },
  {
    name: "Arcane",
    href: `${STUDIO.url}/products/arcane`,
    image: arcaneHome,
    icon: arcaneIcon,
    note: STUDIO.name,
    summary: "Courses, deadlines and certificates in one place people return to.",
  },
];

const [astral, ...others] = PROJECTS.map(
  (project): BoardItem => ({
    name: project.name,
    href: getProjectHref(project),
    image: project.images[0],
    note: getProjectYear(project),
    summary: project.summary,
  }),
);

export const BOARD_ITEMS: BoardItem[] = [astral, ...STUDIO_ITEMS, ...others];
