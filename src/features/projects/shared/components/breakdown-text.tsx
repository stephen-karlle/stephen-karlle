import type { ReactNode } from "react";

export function BreakdownText({ children }: { children: ReactNode }) {
  return <p className="max-w-2xl text-[17px] leading-7 text-gray-400">{children}</p>;
}
