import { SpinningBorder } from "@/components/animations/spinning-border";
import { Particles } from "@/components/effects/particles";
import { ButtonLink } from "@/components/ui/button-link";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { LiveDot } from "@/components/ui/live-dot";
import { CV_URL, LINKEDIN_URL, SITE } from "@/lib/site";
import { timing } from "@/lib/timing";

import { Compass } from "./shared/compass";
import { RotatingRole } from "./shared/rotating-role";

export function HeroSection() {
  return (
    <section className="relative mx-[calc(50%-50vw)] w-screen overflow-clip px-5 pt-20 pb-[250px] text-center nav:pt-[clamp(40px,9svh,92px)] nav:pb-[300px]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-10 h-[380px] bg-[radial-gradient(46%_58%_at_50%_58%,rgb(139_92_246/0.5),rgb(109_40_217/0.16)_60%,transparent)]"
      />
      <Compass />
      <Particles className="absolute inset-0" quantity={50} size={0.4} color="#c4b5fd" staticity={80} ease={80} />
      <div className="relative">
        <p className="enter mx-auto w-fit">
          <span className="relative inline-flex overflow-hidden rounded-full p-px">
            <SpinningBorder />
            <a
              href="https://radixsys.com/"
              target="_blank"
              rel="noopener"
              className="relative flex h-10 items-center gap-2.5 rounded-full bg-[#272239] px-4 text-[14px] text-soft transition-colors hover:bg-[#302b47]"
            >
              <LiveDot />
              Frontend developer at Radix
            </a>
          </span>
        </p>
        <h1 style={timing(0.12)} className="enter mt-7 tracking-[-0.035em] text-balance">
          <span className="text-lilac block text-[min(calc((100vw-40px)/6.3),148px)] leading-[1.02] whitespace-nowrap">{SITE.name}</span>
          <span className="mt-1 block text-[min(8.2vw,64px)] leading-[1.15] tracking-[-0.025em] text-brand-300">
            <RotatingRole />
          </span>
        </h1>
        <p style={timing(0.24)} className="enter mx-auto mt-3 max-w-[460px] text-[18px] text-body text-balance">
          I design and build products people enjoy using, from the first sketch to the code that ships it.
        </p>
        <div style={timing(0.36)} className="enter mt-7 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/#projects">See my projects</ButtonLink>
          {CV_URL && (
            <ButtonLink href={CV_URL} target="_blank" rel="noopener" variant="glass">
              My CV
            </ButtonLink>
          )}
          <ButtonLink href={LINKEDIN_URL} target="_blank" rel="noopener" variant="glass">
            LinkedIn
          </ButtonLink>
        </div>
        <div style={timing(0.48)} className="enter mt-4 flex justify-center">
          <CopyEmailButton email={SITE.email} />
        </div>
      </div>
    </section>
  );
}
