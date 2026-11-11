import { useCallback, useRef, useState } from "react";
import Picture from "./Picture";
import type { ProductImage } from "../data/products";

/**
 * Native scroll-snap gallery — hardware-accelerated swiping on mobile, with a
 * thumbnail strip on larger screens. No JS carousel, so it stays smooth on 3G.
 */
export default function ProductGallery({
  images,
  alt,
  children,
}: {
  images: ProductImage[];
  alt: string;
  /** Overlay slot for badges pinned above the image. */
  children?: React.ReactNode;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const index = Math.round(el.scrollLeft / el.clientWidth);
    setActive(Math.max(0, Math.min(index, images.length - 1)));
  }, [images.length]);

  const scrollTo = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: index * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div>
      <div className="relative">
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-3xl bg-neutral-100 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((image, i) => (
            <div key={image.src + i} className="aspect-square w-full shrink-0 snap-center">
              <Picture
                src={image.src}
                webpSrc={image.webp}
                alt={images.length > 1 ? `${alt} — view ${i + 1} of ${images.length}` : alt}
                loading={i === 0 ? "eager" : "lazy"}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        {children}

        {images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/35 px-2.5 py-1.5 backdrop-blur-sm sm:hidden">
            {images.map((image, i) => (
              <button
                key={`dot-${image.src}-${i}`}
                type="button"
                onClick={() => scrollTo(i)}
                aria-label={`Go to image ${i + 1}`}
                aria-current={i === active}
                className={`h-1.5 rounded-full transition-all ${
                  i === active ? "w-4 bg-white" : "w-1.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-3 hidden gap-3 sm:flex">
          {images.map((image, i) => (
            <button
              key={`thumb-${image.src}-${i}`}
              type="button"
              onClick={() => scrollTo(i)}
              aria-label={`View image ${i + 1}`}
              className={`h-20 w-20 overflow-hidden rounded-2xl border-2 bg-neutral-100 transition-colors ${
                i === active ? "border-brand-red" : "border-transparent hover:border-black/10"
              }`}
            >
              <Picture
                src={image.src}
                webpSrc={image.webp}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
