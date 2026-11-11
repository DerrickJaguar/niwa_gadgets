import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useWishlist } from "../store/wishlist";
import { useCart } from "../store/cart";
import { useToast } from "../store/toast";
import { pluralise } from "../lib/format";
import ProductCard from "../components/ProductCard";

export default function Wishlist() {
  const { products: saved, count, clear } = useWishlist();
  const { add } = useCart();
  const { toast } = useToast();

  const inStock = saved.filter((p) => p.stock > 0);

  if (count === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 pb-24 pt-16 text-center sm:px-6 sm:pt-20">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-neutral-100 text-neutral-300">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path
              d="M12 20s-7-4.6-7-9.6A4.4 4.4 0 0 1 12 7.4 4.4 4.4 0 0 1 19 10.4c0 5-7 9.6-7 9.6Z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-brand-black sm:text-4xl">
          Nothing saved yet
        </h1>
        <p className="mx-auto mt-3 max-w-md text-neutral-500">
          Tap the heart on any device to keep it here while you decide.
        </p>
        <Link
          to="/shop"
          className="mt-7 inline-flex min-h-12 items-center rounded-full bg-brand-red px-7 text-[15px] font-semibold text-white transition-colors hover:bg-brand-red-dark"
        >
          Browse the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6 sm:pt-16">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-black sm:text-4xl">
            Saved items
          </h1>
          <p className="mt-1.5 text-sm text-neutral-500">
            {count} {pluralise(count, "device")} saved on this device
          </p>
        </div>
        <button
          type="button"
          onClick={clear}
          className="text-[13px] font-semibold text-neutral-400 underline-offset-4 transition-colors hover:text-brand-red hover:underline"
        >
          Clear all
        </button>
      </div>

      {inStock.length > 1 && (
        <button
          type="button"
          onClick={() => {
            inStock.forEach((p) => add(p.id, 1));
            toast(`Added ${inStock.length} saved ${pluralise(inStock.length, "item")} to cart`);
          }}
          className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-black px-5 text-[14px] font-semibold text-white transition-colors hover:bg-brand-charcoal"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25">
            <path d="M4 7h16l-1.2 11a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8L4 7Z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M9 7V5.5a3 3 0 0 1 6 0V7" strokeLinecap="round" />
          </svg>
          Add all {inStock.length} in-stock items to cart
        </button>
      )}

      <motion.div
        layout
        className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4"
      >
        <AnimatePresence initial={false}>
          {saved.map((product) => (
            <motion.div
              key={product.id}
              layout
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
