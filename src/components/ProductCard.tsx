import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import type { Product } from "../data/products";
import { useCart } from "../store/cart";
import { useToast } from "../store/toast";
import Picture from "./Picture";
import Price from "./Price";
import WishlistButton from "./WishlistButton";
import { BatteryBadge, ConditionBadge, StockNote } from "./Badges";

export default function ProductCard({ product }: { product: Product }) {
  const [loaded, setLoaded] = useState(false);
  const { add, qtyOf } = useCart();
  const { toast } = useToast();

  const inCart = qtyOf(product.id);
  const soldOut = product.stock === 0;
  const atMax = inCart >= product.stock;

  return (
    <motion.div
      className="group flex flex-col"
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
    >
      <Link
        to={`/product/${product.id}`}
        aria-label={`View ${product.name}`}
        className="relative block aspect-square w-full overflow-hidden rounded-3xl bg-neutral-100"
      >
        {product.badge && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-brand-black px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
            {product.badge}
          </span>
        )}
        <ConditionBadge condition={product.condition} className="absolute right-3 top-3 z-10" />

        <Picture
          src={product.image}
          webpSrc={product.imageWebp}
          alt={product.name}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.06] ${
            loaded ? "scale-100 opacity-100" : "scale-105 opacity-0"
          }`}
        />

        {soldOut && (
          <span className="absolute inset-0 z-10 flex items-center justify-center bg-white/70 text-sm font-bold uppercase tracking-wide text-brand-black backdrop-blur-[1px]">
            Sold out
          </span>
        )}

        <WishlistButton product={product} className="absolute bottom-3 left-3 z-10" />
      </Link>

      <div className="mt-3.5 flex flex-1 flex-col gap-1.5 px-0.5">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-neutral-400">
          {product.brand}
        </span>
        <h3 className="text-[15px] font-semibold leading-snug tracking-tight text-brand-black sm:text-[17px]">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="text-[13px] text-neutral-500">{product.spec}</p>

        {product.batteryHealth && <BatteryBadge health={product.batteryHealth} className="mt-0.5" />}

        <Price product={product} className="mt-1" />
        <StockNote stock={product.stock} />

        <div className="mt-2.5 flex items-center gap-2">
          <motion.button
            type="button"
            whileTap={soldOut || atMax ? undefined : { scale: 0.96 }}
            disabled={soldOut || atMax}
            onClick={() => {
              add(product.id, 1);
              toast(`${product.name} added to cart`);
            }}
            className="flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-brand-black px-3 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-brand-charcoal disabled:bg-neutral-200 disabled:text-neutral-400"
          >
            {soldOut ? (
              "Sold out"
            ) : atMax ? (
              "Max in cart"
            ) : (
              <>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25">
                  <path d="M4 7h16l-1.2 11a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8L4 7Z" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M9 7V5.5a3 3 0 0 1 6 0V7" strokeLinecap="round" />
                </svg>
                Add
                {inCart > 0 && <span className="text-white/60">· {inCart}</span>}
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
