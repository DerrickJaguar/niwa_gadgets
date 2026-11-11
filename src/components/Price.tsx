import { formatUGX } from "../lib/format";
import type { Product } from "../data/products";
import { savingsPercent } from "../data/products";

type Size = "sm" | "md" | "lg";

const priceSize: Record<Size, string> = {
  sm: "text-[15px]",
  md: "text-lg",
  lg: "text-[26px] sm:text-3xl",
};

const wasSize: Record<Size, string> = {
  sm: "text-[11px]",
  md: "text-xs",
  lg: "text-sm",
};

/** Price, optional strikethrough "was" price, and a savings chip. */
export default function Price({
  product,
  size = "sm",
  className = "",
}: {
  product: Product;
  size?: Size;
  className?: string;
}) {
  const off = savingsPercent(product);

  return (
    <div className={`flex flex-wrap items-baseline gap-x-2 gap-y-1 ${className}`}>
      <span className={`font-bold tracking-tight text-brand-black ${priceSize[size]}`}>
        {formatUGX(product.price)}
      </span>
      {product.compareAtPrice && (
        <span className={`text-neutral-400 line-through ${wasSize[size]}`}>
          {formatUGX(product.compareAtPrice)}
        </span>
      )}
      {off !== null && (
        <span
          className={`rounded-full bg-brand-red/10 px-2 py-0.5 font-bold text-brand-red ${wasSize[size]}`}
        >
          −{off}%
        </span>
      )}
    </div>
  );
}
