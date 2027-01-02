import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { DotMark } from "@/components/ui/dot-mark";
import { LiveDot } from "@/components/ui/live-dot";
import { SITE } from "@/lib/site";

import astralScreen from "../images/astral-screen.webp";

import { ClockTile } from "./shared/clock-tile";
import { Tile } from "./shared/tile";
import { ToolsTile } from "./shared/tools-tile";

const TITLE = "font-display text-[20px] leading-snug font-medium tracking-[-0.02em]";

export function HeroSection() {
  return (
    <section className="grid grid-cols-2 gap-3 pt-5 nav:auto-rows-[minmax(246px,26vh)] nav:gap-4 nav:pt-6 wide:grid-cols-4">
      <Tile className="light-corner col-span-2 flex flex-col justify-between gap-9 p-6 nav:row-span-2 nav:p-10">
        <p className="flex items-center gap-2 text-[15px] text-soft">
          <LiveDot />
          Open to full-time and freelance
        </p>
        <div>
          <h1 className="text-lilac text-[clamp(46px,6.1vw,88px)] leading-[0.96] tracking-[-0.045em]">{SITE.name}</h1>
          <p className="mt-5 max-w-[430px] text-[18px] text-body text-pretty">
            A developer who designs. I make products people enjoy using, from the first sketch to the code that ships it.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/#work">See my work</ButtonLink>
            <ButtonLink href="/#contact" variant="glass">
              Say hi
            </ButtonLink>
          </div>
        </div>
      </Tile>
      <Tile delay={80} className="grid row-span-2 place-items-center p-3 nav:p-5">
        <DotMark className="w-full" />
      </Tile>
      <Tile delay={140}>
        <ClockTile />
      </Tile>
      <Tile delay={200} href="/#timeline" label="See my timeline">
        <div className="flex h-full flex-col justify-between gap-6 p-6 max-nav:p-5">
          <p className="text-[14px] text-quiet">Day job</p>
          <div>
            <p className={TITLE}>Radix Systems</p>
            <p className="text-[15px] text-body">Frontend developer</p>
          </div>
        </div>
      </Tile>
      <Tile delay={120} href="/project/astral-payroll" label="See Astral Payroll" className="light-corner col-span-2 max-nav:h-[330px]">
        <div className="relative z-1 flex h-full flex-col p-6 nav:w-[42%] nav:justify-between max-nav:p-5">
          <p className="text-[14px] text-quiet">Latest project</p>
          <div>
            <p className={TITLE}>Astral Payroll</p>
            <p className="text-[15px] text-body">Payroll for companies in the Philippines</p>
          </div>
        </div>
        <Image
          src={astralScreen}
          alt="Astral Payroll on screen"
          sizes="620px"
          className="absolute top-[118px] left-5 w-[560px] max-w-none rounded-tl-xl shadow-[0_0_50px_rgb(0_0_0/0.5)] transition duration-700 ease-smooth group-hover:-translate-x-2 group-hover:-translate-y-2 nav:top-14 nav:left-[44%]"
        />
      </Tile>
      <Tile delay={180} href="/#skills" label="See my skills">
        <ToolsTile />
      </Tile>
      <Tile delay={240} href={`mailto:${SITE.email}`} label="Email me" isBright>
        <div className="flex h-full flex-col justify-between gap-6 p-6 max-nav:p-5">
          <p className="text-[14px]">Got an idea?</p>
          <p className="font-display text-[clamp(22px,2.4vw,32px)] leading-[1.05] font-medium tracking-[-0.03em]">Let&apos;s build it</p>
        </div>
      </Tile>
    </section>
  );
}
