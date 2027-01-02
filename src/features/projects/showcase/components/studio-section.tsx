import { SquaresFourIcon } from "@phosphor-icons/react/ssr";

import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Glow } from "@/components/ui/glow";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { STUDIO } from "@/lib/site";

import { STUDIO_PRODUCTS } from "../constants/studio-products";

import { ProductCard } from "./shared/product-card";

const WIDTHS = ["nav:col-span-7", "nav:col-span-5", "nav:col-span-5", "nav:col-span-7"];

export function StudioSection() {
  return (
    <section id="work" className="relative pt-36 nav:pt-44">
      <Glow className="top-[420px]" />
      <div className="relative grid items-end gap-x-8 gap-y-6 nav:grid-cols-2">
        <div>
          <Badge icon={<SquaresFourIcon color="#a78bfa" />}>{STUDIO.name}</Badge>
          <Heading className="mt-5.5 max-w-[520px]">Products from my own studio</Heading>
        </div>
        <Reveal kind="settle" className="nav:mb-1.5">
          <p className="max-w-[460px] text-body text-pretty">
            I started {STUDIO.name} in 2024 and I am its founder, designer and developer. These are the four products in
            development there.
          </p>
          <ButtonLink href={STUDIO.url} target="_blank" rel="noopener" variant="glass" size="sm" className="mt-5">
            Visit {STUDIO.name}
          </ButtonLink>
        </Reveal>
      </div>
      <ul className="relative mt-14 grid gap-9 nav:mt-16 nav:grid-cols-12 nav:gap-10">
        {STUDIO_PRODUCTS.map((product, index) => (
          <ProductCard key={product.name} product={product} delay={(index % 2) * 120} className={WIDTHS[index]} />
        ))}
      </ul>
    </section>
  );
}
