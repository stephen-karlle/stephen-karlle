import { ChatCircleIcon } from "@phosphor-icons/react/ssr";

import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Glow } from "@/components/ui/glow";
import { Heading } from "@/components/ui/heading";
import { Panel } from "@/components/ui/panel";
import { Reveal } from "@/components/ui/reveal";
import { GhostMark } from "@/features/hero";
import { CV_URL, LINKEDIN_URL, SITE } from "@/lib/site";

import { CopyEmailButton } from "./shared/copy-email-button";

export function ContactSection() {
  return (
    <section id="contact" className="relative pt-44 pb-28">
      <Glow className="-top-5 h-[1100px]" />
      <Panel className="relative overflow-hidden">
        <div className="relative min-h-[500px] bg-[radial-gradient(60%_90%_at_74%_110%,rgb(139_92_246/0.42),rgb(139_92_246/0.1)_65%,transparent)] px-6 pt-11 pb-18 nav:px-16 nav:py-18">
          <GhostMark className="-right-[90px] -bottom-[30px] w-[420px] max-w-none nav:-right-[60px] nav:-bottom-[60px] nav:w-[640px]" />
          <div className="relative max-w-[580px]">
            <Badge icon={<ChatCircleIcon color="#7db6ff" />}>Contact</Badge>
            <Heading className="mt-6 text-[clamp(38px,5vw,68px)] leading-[1.04]">Ready to work together?</Heading>
            <Reveal as="p" kind="settle" className="mt-5 max-w-[460px] text-[18px] text-soft">
              I&apos;m open to full-time roles and freelance projects. Tell me what you are making.
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`mailto:${SITE.email}`}>Email me</ButtonLink>
              <ButtonLink href={LINKEDIN_URL} target="_blank" rel="noopener" variant="glass">
                LinkedIn
              </ButtonLink>
              {CV_URL && (
                <ButtonLink href={CV_URL} target="_blank" rel="noopener" variant="glass">
                  See my CV
                </ButtonLink>
              )}
            </div>
            <div className="mt-5">
              <CopyEmailButton email={SITE.email} />
            </div>
          </div>
        </div>
      </Panel>
    </section>
  );
}
