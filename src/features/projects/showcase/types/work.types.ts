import type { StaticImageData } from "next/image";

export type Work = {
  name: string;
  summary: string;
  role: string;
  kind: string;
  year: string;
  href: string;
  image: StaticImageData | string;
  icon?: StaticImageData;
};
