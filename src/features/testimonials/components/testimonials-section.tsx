import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";

import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";

import { TESTIMONIALS } from "../constants/testimonials";

const getInitials = (name: string) => {
  const words = name.split(" ");

  return `${words[0][0]}${words.at(-1)?.[0]}`;
};

export function TestimonialsSection() {
  return (
    <section id="reviews" className="relative pt-28 nav:pt-40">
      <Heading>What teammates say</Heading>
      <ul className="mt-8 gap-5 nav:mt-10 nav:columns-2">
        {TESTIMONIALS.map(({ id, name, role, linkedinUrl, quote }) => (
          <Reveal as="li" key={id} className="mb-8 break-inside-avoid">
            <figure>
              <blockquote className="panel rounded-bl-md! p-6 text-[17px] leading-relaxed text-soft text-pretty nav:p-7">{quote}</blockquote>
              <figcaption className="mt-3">
                <a href={linkedinUrl} target="_blank" rel="noopener" className="group flex min-h-12 w-fit items-center gap-3 text-[14px] text-quiet">
                  <span aria-hidden className="btn-glass grid size-11 shrink-0 place-items-center rounded-full font-medium text-brand-200">
                    {getInitials(name)}
                  </span>
                  <span>
                    <span className="flex items-center gap-1.5 text-[15px] font-medium text-ink">
                      {name}
                      <ArrowUpRightIcon weight="bold" className="text-quiet transition group-hover:text-ink" />
                    </span>
                    {role}
                  </span>
                </a>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
