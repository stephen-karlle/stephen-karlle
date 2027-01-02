"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

const ROLES = ["Full-Stack Developer", "UI/UX Designer", "Software Engineer", "Graphic Designer"];
const SHOW_MS = 2800;

export function RotatingRole() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = setInterval(() => setIndex((current) => (current + 1) % ROLES.length), SHOW_MS);

    return () => clearInterval(timer);
  }, []);

  return (
    <span className="relative grid overflow-hidden pb-[0.18em]">
      <span className="sr-only">{ROLES.join(", ")}</span>
      {ROLES.map((role, order) => (
        <span
          key={role}
          aria-hidden
          className={cn(
            "col-start-1 row-start-1 transition duration-500 ease-smooth",
            order === index ? "opacity-100 delay-150" : "opacity-0",
            order !== index && (order === (index + ROLES.length - 1) % ROLES.length ? "translate-y-full" : "-translate-y-full"),
          )}
        >
          {role}
        </span>
      ))}
    </span>
  );
}
