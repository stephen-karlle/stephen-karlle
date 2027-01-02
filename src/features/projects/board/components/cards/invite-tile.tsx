import { ArrowIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

export function InviteTile({ hasEntered }: { hasEntered: boolean }) {
  return (
    <li className={cn("relative motion-reduce:animate-none", hasEntered ? "animate-lift-in" : "opacity-0 motion-reduce:opacity-100")}>
      <a
        href="#contact"
        className="group flex h-full min-h-28 flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-brand-400/45 p-3 text-center transition-colors hover:border-brand-300 hover:bg-brand-500/10 focus-visible:rounded-lg"
      >
        <span className="font-display text-[20px] leading-tight text-ink lg:text-[24px]">Your project here</span>
        <span className="flex items-center gap-1.5 text-[13px] text-body">
          Get in touch
          <ArrowIcon className="h-3.5 w-3.5 stroke-current stroke-2 transition group-hover:translate-x-1" />
        </span>
      </a>
    </li>
  );
}
