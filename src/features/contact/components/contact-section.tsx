import { ButtonLink } from "@/components/ui/button-link";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { CV_URL, LINKEDIN_URL, SITE } from "@/lib/site";

import { CopyEmailButton } from "./shared/copy-email-button";
import { NameCard } from "./shared/name-card";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative grid items-center gap-x-16 gap-y-10 pt-28 pb-20 nav:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] nav:pt-44 nav:pb-32"
    >
      <Reveal>
        <NameCard />
      </Reveal>
      <div>
        <Heading>Here&apos;s my card</Heading>
        <Reveal as="p" kind="settle" className="mt-4 max-w-[380px] text-[18px] text-body text-pretty">
          I&apos;m open to full-time roles and freelance projects. Tell me what you are making.
        </Reveal>
        <div className="mt-7 flex flex-wrap gap-3">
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
        <div className="mt-3">
          <CopyEmailButton email={SITE.email} />
        </div>
      </div>
    </section>
  );
}
