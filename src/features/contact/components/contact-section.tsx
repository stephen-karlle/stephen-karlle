import { ChatCircleIcon } from "@phosphor-icons/react/ssr";

import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { GhostMark } from "@/components/ui/ghost-mark";
import { Glow } from "@/components/ui/glow";
import { Heading } from "@/components/ui/heading";
import { Panel } from "@/components/ui/panel";
import { Reveal } from "@/components/ui/reveal";
import { LINKEDIN_URL, SITE } from "@/lib/site";

export function ContactSection() {
  return (
    <section id="contact" className="relative pt-40 pb-28 nav:pt-52">
      <Glow className="-top-5 h-[1100px]" />
      <Panel className="relative">
        <div className="light-below relative flex min-h-[520px] flex-col items-center justify-center overflow-hidden rounded-[27px] px-6 py-18 text-center">
          <GhostMark className="bottom-0 left-1/2 w-[620px] max-w-none -translate-x-1/2 opacity-50 nav:w-[760px]" />
          <Badge icon={<ChatCircleIcon color="#7db6ff" />} className="relative ml-0 from-transparent">
            Contact
          </Badge>
          <Heading className="relative mt-5 max-w-[820px] text-[clamp(44px,7vw,96px)] leading-none">Ready to work together?</Heading>
          <Reveal as="p" kind="settle" className="relative mt-5 max-w-[440px] text-[18px] text-soft text-balance">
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
        </div>
      </Panel>
    </section>
  );
}
