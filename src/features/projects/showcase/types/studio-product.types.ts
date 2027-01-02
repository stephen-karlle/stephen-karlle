import type { StaticImageData } from "next/image";

type Card = { image: StaticImageData; alt: string; isHalf?: boolean };

export type StudioProduct = {
  name: string;
  kind: string;
  icon: StaticImageData;
  problem: string;
  summary: string;
  href: string;
  columns: { width: number; cards: Card[] }[];
};
