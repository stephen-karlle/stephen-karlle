import { ArrowUpRightIcon, QuotesIcon } from "@phosphor-icons/react/ssr";

import { Badge } from "@/components/ui/badge";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";

import { TESTIMONIALS } from "../constants/testimonials";

export function TestimonialsSection() {
  return (
    <section id="reviews" className="relative grid gap-x-16 gap-y-12 pt-44 nav:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] nav:pt-55">
      <div className="h-fit nav:sticky nav:top-28">
        <Badge icon={<QuotesIcon weight="fill" color="#5ee0a0" />}>Reviews</Badge>
        <Heading className="mt-5.5">What it is like to work with me</Heading>
        <Reveal as="p" kind="settle" className="mt-4 max-w-[340px] text-body text-pretty">
          From people who shared a team with me. Each one is on my LinkedIn.
        </Reveal>
      </div>
      <ul className="border-t border-line">
        {TESTIMONIALS.map(({ id, name, role, linkedinUrl, quote }) => (
          <Reveal as="li" key={id} className="border-b border-line py-9">
            <figure>
              <blockquote className="text-[18px] leading-relaxed text-soft text-pretty">{quote}</blockquote>
              <figcaption className="mt-5">
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener"
                  className="group flex min-h-11 w-fit flex-wrap items-center gap-x-2.5 text-[15px] text-quiet"
                >
                  <span className="flex items-center gap-1.5 font-medium text-ink">
                    {name}
                    <ArrowUpRightIcon weight="bold" className="text-quiet transition group-hover:text-ink" />
                  </span>
                  {role}
                </a>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
