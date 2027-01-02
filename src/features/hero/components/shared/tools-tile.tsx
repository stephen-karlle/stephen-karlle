import { cn } from "@/lib/utils";

import { TOOL_ROWS } from "../../constants/tool-rows";

export function ToolsTile() {
  return (
    <div className="flex h-full flex-col justify-between gap-5 py-6 max-nav:py-5">
      <p className="px-6 font-display text-[20px] leading-snug font-medium tracking-[-0.02em] max-nav:px-5">My tools</p>
      <div aria-hidden className="grid gap-2.5 overflow-hidden mask-[linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        {TOOL_ROWS.map((row, index) => (
          <div key={row[0].name} className={cn("drift flex w-max gap-2.5", index === 1 && "[animation-direction:reverse]")}>
            {[...row, ...row].map(({ name, icon: Icon, color }, place) => (
              <span key={`${name}-${place}`} className="key grid size-12 place-items-center" style={{ color: color ?? "white" }}>
                <Icon className="size-5" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
