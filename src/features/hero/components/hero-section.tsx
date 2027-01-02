import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { LiveDot } from "@/components/ui/live-dot";
import { CV_URL, SITE } from "@/lib/site";
import { timing } from "@/lib/timing";

import { HeroArt } from "./shared/hero-art";
import { HeroStage } from "./shared/hero-stage";
import { RotatingRole } from "./shared/rotating-role";

export function HeroSection() {
  return (
    <HeroStage>
      <div className="enter relative z-10 flex justify-center">
        <Badge icon={<LiveDot />} className="ml-0 from-transparent">
          <a href="https://radixsys.com/" target="_blank" rel="noopener" className="transition-colors hover:text-white">
            Frontend developer at Radix
          </a>
        </Badge>
      </div>
      <div className="relative -mt-[calc(var(--art)*0.06)] h-[calc(var(--art)*0.355)] max-nav:mt-2">
        <HeroArt />
      </div>
      <div className="relative mx-auto grid max-w-[1080px] gap-x-16 gap-y-6 nav:grid-cols-2 nav:items-end">
        <h1 style={timing(0.4)} className="enter min-w-0 text-[min(9.6vw,38px)] nav:text-[clamp(38px,4.6vw,62px)] leading-[1.08] tracking-[-0.03em] max-nav:text-center">
          <span className="sr-only">{SITE.name}, </span>
          <span className="block whitespace-nowrap text-brand-200">
            <RotatingRole />
          </span>
        </h1>
        <div style={timing(0.52)} className="enter max-nav:text-center">
          <p className="max-w-[440px] text-[18px] text-soft text-pretty max-nav:mx-auto">
            I design and build products people enjoy using, from the first sketch to the code that ships it.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 max-nav:justify-center">
            <ButtonLink href="/#projects">See my projects</ButtonLink>
            {CV_URL && (
              <ButtonLink href={CV_URL} target="_blank" rel="noopener" variant="glass">
                My CV
              </ButtonLink>
            )}
            <CopyEmailButton email={SITE.email} />
          </div>
        </div>
      </div>
    </HeroStage>
  );
}
