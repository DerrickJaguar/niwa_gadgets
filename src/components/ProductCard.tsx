import { motion } from "framer-motion";
import type { Product } from "../data/products";
import { whatsappLink } from "../data/site";

export default function ProductCard({ product }: { product: Product }) {
  const message = `Hi Niwa Gadgets, is the ${product.name} still available? What's the price today?`;

  return (
    <motion.div
      className="group flex flex-col"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-neutral-100">
        {product.badge && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-brand-black px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
            {product.badge}
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-4 flex flex-1 flex-col gap-1.5 px-0.5">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-neutral-400">{product.brand}</span>
          <span className="h-1 w-1 rounded-full bg-neutral-300" />
          <span
            className={`text-[11px] font-semibold uppercase tracking-wide ${
              product.condition === "Brand New" ? "text-brand-red" : "text-neutral-400"
            }`}
          >
            {product.condition}
          </span>
        </div>
        <h3 className="text-[17px] font-semibold tracking-tight text-brand-black">{product.name}</h3>
        <p className="text-sm text-neutral-500">{product.spec}</p>
        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noreferrer"
          className="mt-3 flex items-center justify-center gap-1.5 rounded-full bg-whatsapp py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-whatsapp-dark"
        >
          Check Availability
        </a>
      </div>
    </motion.div>
  );
}
