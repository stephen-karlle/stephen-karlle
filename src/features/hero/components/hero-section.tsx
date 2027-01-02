import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { LiveDot } from "@/components/ui/live-dot";
import { SITE } from "@/lib/site";
import { timing } from "@/lib/timing";

import { HeroArt } from "./shared/hero-art";
import { HeroStage } from "./shared/hero-stage";

export function HeroSection() {
  return (
    <HeroStage>
      <HeroArt />
      <div className="relative wide:w-[460px]">
        <div className="enter">
          <Badge icon={<LiveDot />}>Frontend developer at Radix</Badge>
        </div>
        <h1
          style={timing(0.12)}
          className="enter text-lilac mt-6.5 text-[clamp(44px,5vw,72px)] leading-[1.02] tracking-[-0.035em]"
        >
          Hi, I&apos;m {SITE.name}
        </h1>
        <p style={timing(0.24)} className="enter mt-5 max-w-[400px] text-[18px] text-body text-pretty">
          I design and build products people enjoy using, from the first sketch to the code that ships it.
        </p>
        <div style={timing(0.36)} className="enter mt-8.5 flex flex-wrap gap-3">
          <ButtonLink href="/#contact">Get in touch</ButtonLink>
          <ButtonLink href="/#work" variant="glass">
            See my work
          </ButtonLink>
        </div>
      </div>
    </HeroStage>
  );
}
