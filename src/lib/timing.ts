import type { CSSProperties } from "react";

export const timing = (delay: number, length?: number) =>
  ({ "--delay": `${delay}s`, ...(length !== undefined && { "--length": `${length}s` }) }) as CSSProperties;
