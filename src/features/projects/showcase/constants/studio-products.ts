import { STUDIO } from "@/lib/site";

import arcaneBadges from "../images/arcane-card-badges.webp";
import arcaneCertificates from "../images/arcane-card-certificates.webp";
import arcaneTeams from "../images/arcane-card-teams.webp";
import arcaneTime from "../images/arcane-card-time.webp";
import arcaneIcon from "../images/arcane-icon.svg";
import astralHours from "../images/astral-card-hours.webp";
import astralPay from "../images/astral-card-pay.webp";
import astralYear from "../images/astral-card-year.webp";
import astralIcon from "../images/astral-icon.svg";
import chronoProgress from "../images/chrono-card-progress.webp";
import chronoTodo from "../images/chrono-card-todo.webp";
import chronoIcon from "../images/chrono-icon.svg";
import fluxLevels from "../images/flux-card-levels.webp";
import fluxSellers from "../images/flux-card-sellers.webp";
import fluxIcon from "../images/flux-icon.svg";
import type { StudioProduct } from "../types/studio-product.types";

export const STUDIO_PRODUCTS: StudioProduct[] = [
  {
    name: "Astral",
    kind: "Payroll",
    icon: astralIcon,
    problem: "Payday takes days to prepare.",
    summary: "Payroll for companies in the Philippines, from hours worked to payslips.",
    href: "/project/astral-payroll",
    columns: [
      { width: 56, cards: [{ image: astralYear, alt: "Astral pay totals for the year" }] },
      {
        width: 42,
        cards: [
          { image: astralHours, alt: "Astral step one, approve hours" },
          { image: astralPay, alt: "Astral step two, calculate pay" },
        ],
      },
    ],
  },
  {
    name: "Flux",
    kind: "Inventory",
    icon: fluxIcon,
    problem: "Nobody is sure what is in stock.",
    summary: "Products, orders and transfers across every warehouse and store.",
    href: `${STUDIO.url}/products/flux`,
    columns: [
      { width: 663, cards: [{ image: fluxLevels, alt: "Flux stock level card" }] },
      { width: 509, cards: [{ image: fluxSellers, alt: "Flux best sellers card" }] },
    ],
  },
  {
    name: "Chrono",
    kind: "Projects",
    icon: chronoIcon,
    problem: "Nobody knows who is doing what.",
    summary: "Issues, sprints and timelines on one board the whole team can read.",
    href: `${STUDIO.url}/products/chrono`,
    columns: [
      { width: 50, cards: [{ image: chronoTodo, alt: "Chrono to do column" }] },
      { width: 50, cards: [{ image: chronoProgress, alt: "Chrono in progress column" }] },
    ],
  },
  {
    name: "Arcane",
    kind: "Training",
    icon: arcaneIcon,
    problem: "Training is assigned, then forgotten.",
    summary: "Courses, deadlines and certificates in one place people return to.",
    href: `${STUDIO.url}/products/arcane`,
    columns: [
      { width: 54, cards: [{ image: arcaneTeams, alt: "Arcane chart of people who learn in each team" }] },
      {
        width: 44,
        cards: [
          { image: arcaneTime, alt: "Arcane learning time this week" },
          { image: arcaneBadges, alt: "2 badges", isHalf: true },
          { image: arcaneCertificates, alt: "4 certificates", isHalf: true },
        ],
      },
    ],
  },
];
