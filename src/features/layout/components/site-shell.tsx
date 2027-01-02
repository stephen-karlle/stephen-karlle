import type { ReactNode } from "react";

import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div id="top" className="page-light overflow-x-clip">
      <SiteHeader />
      <div className="mx-auto max-w-[1280px] px-5 pt-18">
        <main className="[&_section]:scroll-mt-4">{children}</main>
        <SiteFooter />
      </div>
    </div>
  );
}
