import { ArrowUpIcon } from "@phosphor-icons/react/ssr";

import { Reveal } from "@/components/ui/reveal";
import { SITE } from "@/lib/site";

import { SOCIAL_LINKS } from "../constants/links";

const LINK = "flex min-h-11 items-center gap-2 transition-colors hover:text-ink";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-line text-[15px] text-quiet">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-1 py-6">
        <p>
          © {new Date().getFullYear()} {SITE.name}, {SITE.place}
        </p>
        <ul className="flex flex-wrap gap-x-7">
          {SOCIAL_LINKS.map(({ name, href }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noopener" className={LINK}>
                {name}
              </a>
            </li>
          ))}
          <li>
            <a href="#top" className={LINK}>
              Back to top
              <ArrowUpIcon weight="bold" />
            </a>
          </li>
        </ul>
      </div>
      <div aria-hidden className="mt-8 h-[clamp(46px,12.6vw,180px)] overflow-hidden">
        <Reveal
          kind="climb"
          className="bg-linear-to-b from-brand-200/80 from-8% via-brand-400/30 via-52% to-brand-500/0 to-92% bg-clip-text text-center font-display text-[clamp(40px,14.4vw,200px)] leading-none tracking-[-0.035em] whitespace-nowrap text-transparent"
        >
          {SITE.name}
        </Reveal>
      </div>
    </footer>
  );
}
