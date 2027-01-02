"use client";

import { type ComponentProps, type CSSProperties, useRef } from "react";

import { useSeen } from "@/hooks/useSeen";

type Tag = "div" | "li" | "p" | "h2" | "section" | "span";

type Motion = { kind?: "rise" | "settle" | "pop" | "climb" | "wipe"; delay?: number; length?: number };

export function Reveal<As extends Tag = "div">({ as, kind = "rise", delay, length, style, ...props }: { as?: As } & Motion & ComponentProps<As>) {
  const ref = useRef<HTMLElement>(null);
  const Element = (as ?? "div") as "div";
  const timing = {
    ...(delay !== undefined && { "--delay": `${delay}ms` }),
    ...(length !== undefined && { "--length": `${length}ms` }),
  };

  useSeen(ref, { name: "shown" });

  return (
    <Element
      {...(props as ComponentProps<"div">)}
      ref={ref as React.RefObject<HTMLDivElement | null>}
      data-reveal={kind}
      style={{ ...timing, ...style } as CSSProperties}
    />
  );
}
