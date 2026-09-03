import { motion } from "framer-motion";
import { useState } from "react";
import type { Product } from "../data/products";
import { whatsappLink } from "../data/site";
import Picture from "./Picture";

export default function ProductCard({ product }: { product: Product }) {
  const [loaded, setLoaded] = useState(false);
  const message = `Hi Niwa Gadgets, is the ${product.name} still available? What's the price today?`;

  return (
    <motion.a
      href={whatsappLink(message)}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat with Niwa Gadgets about the ${product.name} on WhatsApp`}
      className="group flex flex-col"
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-neutral-100">
        {product.badge && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-brand-black px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
            {product.badge}
          </span>
        )}
        <span
          className={`absolute right-3 top-3 z-10 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide shadow-sm ${
            product.condition === "Brand New"
              ? "bg-gradient-to-r from-amber-300 to-yellow-500 text-amber-950"
              : "bg-gradient-to-r from-slate-200 to-slate-400 text-slate-800"
          }`}
        >
          {product.condition}
        </span>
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
        <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-whatsapp shadow-md backdrop-blur transition-transform duration-300 ease-out group-hover:scale-110">
          <svg viewBox="0 0 32 32" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.34.66 4.523 1.804 6.383L4 29l7.79-1.77A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm0 21.75c-1.99 0-3.85-.55-5.44-1.5l-.39-.23-4.62 1.05 1.08-4.5-.25-.4A9.72 9.72 0 0 1 5.25 15c0-5.93 4.82-10.75 10.75-10.75S26.75 9.07 26.75 15 21.93 24.75 16.004 24.75Zm5.95-8.14c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.22.32-.84 1.05-1.03 1.26-.19.22-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.6-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.56.16-.19.21-.32.32-.54.11-.22.05-.4-.03-.56-.08-.16-.73-1.77-1-2.42-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.7 0 1.6 1.16 3.14 1.32 3.36.16.22 2.29 3.5 5.55 4.9.78.34 1.38.54 1.85.69.78.25 1.48.21 2.04.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37Z" />
          </svg>
        </span>
      </div>
      <div className="mt-4 flex flex-1 flex-col gap-1.5 px-0.5">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-neutral-400">{product.brand}</span>
        <h3 className="text-[17px] font-semibold tracking-tight text-brand-black">{product.name}</h3>
        <p className="text-sm text-neutral-500">{product.spec}</p>
        {product.batteryHealth && (
          <span className="mt-0.5 inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="2" y="7" width="18" height="10" rx="2" />
              <path d="M22 10v4" strokeLinecap="round" />
              <path d="M6 12h8" strokeLinecap="round" />
            </svg>
            {product.batteryHealth}% Battery Health
          </span>
        )}
        <span className="mt-1 inline-flex items-center gap-1 text-[13px] font-semibold text-brand-red">
          Chat for price
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className="transition-transform duration-300 ease-out group-hover:translate-x-0.5"
          >
            <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </motion.a>
  );
}
