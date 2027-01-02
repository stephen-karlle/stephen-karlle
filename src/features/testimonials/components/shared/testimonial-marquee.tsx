import { Marquee } from "@/components/ui/marquee";

import { TESTIMONIALS } from "../../constants/testimonials";
import { TestimonialCard } from "../cards/testimonial-card";

const HALF = TESTIMONIALS.length / 2;
const ROWS = [
  { id: "top", testimonials: TESTIMONIALS },
  { id: "bottom", testimonials: [...TESTIMONIALS.slice(HALF), ...TESTIMONIALS.slice(0, HALF)] },
];

export function TestimonialMarquee() {
  return (
    <div className="relative w-full text-left mask-[linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <ul className="sr-only">
        {TESTIMONIALS.map(({ id, name, role, quote }) => (
          <li key={id}>
            {name}, {role}: {quote}
          </li>
        ))}
      </ul>

      <div aria-hidden className="flex flex-col">
        {ROWS.map(({ id, testimonials }) => (
          <Marquee key={id} pauseOnHover className="[--duration:70s] motion-reduce:overflow-x-auto py-3 [--gap:2.25rem] last:-ml-40">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </Marquee>
        ))}
      </div>
    </div>
  );
}
