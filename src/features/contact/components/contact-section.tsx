import { LightFlare } from "@/components/effects/light-flare";
import { Meteors } from "@/components/effects/meteor";
import { ButtonLink } from "@/components/ui/button-link";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { LINKEDIN_URL, SITE } from "@/lib/site";

export function ContactSection() {
  return (
    <section id="contact" className="relative mx-[calc(50%-50vw)] flex w-screen flex-col items-center overflow-clip px-5 pt-24 pb-28 text-center nav:pt-28 nav:pb-36">
      <Meteors number={16} angle={90} />
      <LightFlare />
      <Heading className="relative text-[clamp(46px,8vw,112px)] leading-none">Ready to work together?</Heading>
      <Reveal as="p" kind="settle" className="relative mt-6 max-w-[460px] text-[18px] text-soft text-balance">
        I&apos;m open to full-time roles and freelance projects. Tell me what you are making.
      </Reveal>
      <div className="relative mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href={`mailto:${SITE.email}`}>Email me</ButtonLink>
        <ButtonLink href={LINKEDIN_URL} target="_blank" rel="noopener" variant="glass">
          LinkedIn
        </ButtonLink>
      </div>
      <div className="relative mt-4">
        <CopyEmailButton email={SITE.email} />
      </div>
    </section>
  );
}
