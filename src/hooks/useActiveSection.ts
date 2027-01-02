"use client";

import { useEffect, useState } from "react";

import { usePathname } from "next/navigation";

export function useActiveSection(ids: string[]): string | null {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);
  const list = ids.join(" ");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          setActive((current) => {
            if (isIntersecting) {
              return target.id;
            }

            return current === target.id ? null : current;
          });
        });
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );

    list.split(" ").forEach((id) => {
      const section = document.getElementById(id);

      if (section) {
        observer.observe(section);
      }
    });

    return () => {
      observer.disconnect();
      setActive(null);
    };
  }, [list, pathname]);

  return active;
}
