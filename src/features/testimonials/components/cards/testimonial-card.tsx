import Link from "next/link";

import type { Testimonial } from "../../types/testimonial.types";
import { getInitials } from "../../utils/get-initials";

type TestimonialCardProps = {
  testimonial: Testimonial;
};

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const { name, role, quote, linkedinUrl, relationship } = testimonial;

  return (
    <Link
      href={linkedinUrl}
      target="_blank"
      rel="noopener noreferrer"
      title={relationship}
      tabIndex={-1}
      className="flex w-72 flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-linear-to-b from-brand-300/10 to-brand-300/3 p-6 transition-colors duration-300 hover:border-brand-400/40 sm:w-[27rem]"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-xs font-medium text-brand-200 ring-1 ring-brand-400/25">
          {getInitials(name)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-gray-100">{name}</p>
          <p className="truncate text-xs text-gray-400">{role}</p>
        </div>
      </div>
      <p className="order-first line-clamp-5 font-display text-[19px] leading-[1.42] text-soft sm:text-[21px]">{quote}</p>
    </Link>
  );
}
