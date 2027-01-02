import { ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

import type { StudioProduct } from "../../types/studio-product.types";

type ProductCardProps = { product: StudioProduct; delay: number; className?: string };

export function ProductCard({ product, delay, className }: ProductCardProps) {
  const isExternal = product.href.startsWith("http");
  const Arrow = isExternal ? ArrowUpRightIcon : ArrowRightIcon;

  return (
    <Reveal as="li" delay={delay} className={cn("min-w-0", className)}>
      <Link
        href={product.href}
        {...(isExternal && { target: "_blank", rel: "noopener" })}
        className="panel outlined group flex h-full flex-col overflow-hidden focus-visible:rounded-panel"
      >
        <div className="px-6 pt-7 nav:px-9 nav:pt-9">
          <div className="flex items-center gap-2.5 text-[14px] font-medium">
            <Image src={product.icon} alt="" className="size-6 rounded-md" />
            {product.name}
            <span className="text-quiet">{product.kind}</span>
            <Arrow weight="bold" className="ml-auto size-4 text-body transition group-hover:translate-x-1 group-hover:text-ink" />
          </div>
          <h3 className="mt-5 text-[22px] leading-tight tracking-[-0.02em]">{product.problem}</h3>
          <p className="mt-1.5 max-w-[430px] text-body">{product.summary}</p>
        </div>
        <div className="light-below flex flex-1 items-center justify-center gap-3 px-4.5 pt-8 pb-7 nav:min-h-[360px] nav:px-10 nav:py-9">
          {product.columns.map((column) => (
            <div key={column.cards[0].alt} style={{ flexGrow: column.width }} className="grid max-w-[320px] min-w-0 basis-0 grid-cols-2 gap-3">
              {column.cards.map((card, index) => (
                <Reveal key={card.alt} kind="pop" delay={320 + index * 130} className={cn(!card.isHalf && "col-span-2")}>
                  <Image
                    src={card.image}
                    alt={card.alt}
                    sizes="(width < 832px) 50vw, 320px"
                    className="h-auto w-full rounded-xl shadow-[0_12px_20px_-8px_rgb(0_0_0/0.45)]"
                  />
                </Reveal>
              ))}
            </div>
          ))}
        </div>
      </Link>
    </Reveal>
  );
}
