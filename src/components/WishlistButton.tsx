import { motion } from "framer-motion";
import { useWishlist } from "../store/wishlist";
import { useToast } from "../store/toast";
import type { Product } from "../data/products";

export default function WishlistButton({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  const { has, toggle } = useWishlist();
  const { toast } = useToast();
  const saved = has(product.id);

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.85 }}
      transition={{ type: "spring", stiffness: 500, damping: 24 }}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${product.name} from saved items` : `Save ${product.name} for later`}
      onClick={(e) => {
        // Cards wrap these in a link — don't navigate on a save tap.
        e.preventDefault();
        e.stopPropagation();
        const nowSaved = toggle(product.id);
        toast(nowSaved ? `Saved ${product.name}` : `Removed ${product.name} from saved`, "info");
      }}
      className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-md backdrop-blur transition-colors ${
        saved ? "text-brand-red" : "text-neutral-400 hover:text-brand-black"
      } ${className}`}
    >
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill={saved ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          d="M12 20s-7-4.6-7-9.6A4.4 4.4 0 0 1 12 7.4 4.4 4.4 0 0 1 19 10.4c0 5-7 9.6-7 9.6Z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.button>
  );
}
