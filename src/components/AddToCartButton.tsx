import { motion } from "framer-motion";
import { useCart } from "../store/cart";
import { useToast } from "../store/toast";
import { pluralise } from "../lib/format";
import type { Product } from "../data/products";

export default function AddToCartButton({
  product,
  qty = 1,
  /** Opens the cart drawer after adding — used on product pages. */
  revealCart = false,
  variant = "solid",
  className = "",
  label,
}: {
  product: Product;
  qty?: number;
  revealCart?: boolean;
  variant?: "solid" | "outline";
  className?: string;
  label?: string;
}) {
  const { add, openCart, qtyOf } = useCart();
  const { toast } = useToast();

  const inCart = qtyOf(product.id);
  const soldOut = product.stock === 0;
  const atMax = inCart >= product.stock;

  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[15px] font-semibold transition-colors disabled:cursor-not-allowed";
  const styles =
    variant === "solid"
      ? "bg-brand-red text-white hover:bg-brand-red-dark disabled:bg-neutral-200 disabled:text-neutral-400"
      : "border border-black/10 bg-white text-brand-black hover:border-brand-red hover:text-brand-red disabled:text-neutral-300";

  return (
    <motion.button
      type="button"
      whileTap={soldOut || atMax ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 420, damping: 26 }}
      disabled={soldOut || atMax}
      onClick={() => {
        add(product.id, qty);
        toast(`${qty} × ${product.name} added to cart`);
        if (revealCart) openCart();
      }}
      className={`${base} ${styles} ${className}`}
    >
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25">
        <path d="M4 7h16l-1.2 11a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8L4 7Z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 7V5.5a3 3 0 0 1 6 0V7" strokeLinecap="round" />
      </svg>
      {label ??
        (soldOut
          ? "Sold out"
          : atMax
            ? `All ${product.stock} ${pluralise(product.stock, "unit")} in cart`
            : "Add to cart")}
    </motion.button>
  );
}
