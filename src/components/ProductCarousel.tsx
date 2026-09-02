import { useRef } from "react";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";
import type { Product } from "../data/products";

export default function ProductCarousel({ products }: { products: Product[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const amount = (first?.offsetWidth ?? 240) + 16;
    el.scrollBy({ left: amount * dir, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div
        ref={scrollerRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [-webkit-mask-image:linear-gradient(to_right,transparent,black_24px,black_calc(100%-24px),transparent)] [mask-image:linear-gradient(to_right,transparent,black_24px,black_calc(100%-24px),transparent)] sm:mx-auto sm:max-w-6xl sm:grid sm:snap-none sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 sm:overflow-visible sm:px-6 sm:pb-0 sm:[-webkit-mask-image:none] sm:[mask-image:none] lg:grid-cols-6"
      >
        {products.map((product, i) => (
          <Reveal key={product.id} delay={i * 0.06} className="w-[62%] shrink-0 snap-start sm:w-auto sm:shrink">
            <ProductCard product={product} />
          </Reveal>
        ))}
      </div>

      <div className="mt-5 flex justify-center gap-2 sm:hidden">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label="Scroll to previous"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-brand-black transition-colors hover:bg-neutral-50 active:scale-95"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label="Scroll to next"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-brand-black transition-colors hover:bg-neutral-50 active:scale-95"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
