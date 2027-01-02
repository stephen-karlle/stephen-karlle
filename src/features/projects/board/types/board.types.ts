import type { StaticImageData } from "next/image";

export type BoardItem = {
  name: string;
  href: string;
  image: string | StaticImageData;
  note: string;
  summary: string;
  icon?: StaticImageData;
};
