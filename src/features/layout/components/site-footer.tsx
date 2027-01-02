import { ArrowUpIcon } from "@phosphor-icons/react/ssr";

import { SITE } from "@/lib/site";

import { SOCIAL_LINKS } from "../constants/links";

const LINK = "flex min-h-11 items-center gap-2 transition-colors hover:text-ink";

export function SiteFooter() {
  return (
    <footer className="relative flex flex-wrap items-center justify-between gap-x-10 gap-y-1 border-t border-line py-6 text-[15px] text-quiet">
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
    </footer>
  );
}
