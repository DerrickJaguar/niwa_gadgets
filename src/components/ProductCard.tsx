import type { Product } from "../data/products";
import { whatsappLink } from "../data/site";

export default function ProductCard({ product }: { product: Product }) {
  const message = `Hi Niwa Gadgets, is the ${product.name} still available? What's the price today?`;

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="aspect-square w-full overflow-hidden bg-neutral-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span
          className={`w-fit rounded-full px-2.5 py-0.5 text-xs font-bold ${
            product.condition === "Brand New"
              ? "bg-brand-red/10 text-brand-red"
              : "bg-neutral-900/5 text-neutral-700"
          }`}
        >
          {product.condition}
        </span>
        <h3 className="text-base font-bold text-brand-black">{product.name}</h3>
        <p className="text-sm text-neutral-500">{product.spec}</p>
        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noreferrer"
          className="mt-auto flex items-center justify-center gap-2 rounded-full bg-whatsapp px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-whatsapp-dark"
        >
          Check Availability via WhatsApp
        </a>
      </div>
    </div>
  );
}
