import { QuotesIcon } from "@phosphor-icons/react/ssr";

import { Badge } from "@/components/ui/badge";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { LINKEDIN_URL } from "@/lib/site";

import { TestimonialMarquee } from "./shared/testimonial-marquee";

export function TestimonialsSection() {
  return (
    <section id="reviews" className="relative mx-[calc(50%-50vw)] w-screen overflow-clip pt-40 text-center nav:pt-52">
      <Badge icon={<QuotesIcon weight="fill" color="#5ee0a0" />} className="ml-0 from-transparent">
        Reviews
      </Badge>
      <Heading className="mt-5 px-5">What people say</Heading>
      <Reveal as="p" kind="settle" className="mx-auto mt-4 mb-8 max-w-[460px] px-5 text-[18px] text-body text-balance">
        From people who shared a team with me. Read them in full on{" "}
        <a href={LINKEDIN_URL} target="_blank" rel="noopener" className="text-ink underline decoration-brand-400 underline-offset-4 hover:decoration-white">
          LinkedIn
        </a>
        .
      </Reveal>
      <TestimonialMarquee />
    </section>
  );
}
