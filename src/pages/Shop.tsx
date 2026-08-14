import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import { categories, products, type ProductCategory } from "../data/products";

type Filter = ProductCategory | "All";

function isCategory(value: string | null): value is ProductCategory {
  return categories.includes(value as ProductCategory);
}

export default function Shop() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const [filter, setFilter] = useState<Filter>(isCategory(categoryParam) ? categoryParam : "All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = filter === "All" || p.category === filter;
      const matchesQuery = p.name.toLowerCase().includes(query.trim().toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [filter, query]);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-6 sm:pt-20">
      <Reveal>
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-brand-black sm:text-5xl">Shop</h1>
          <p className="mx-auto mt-4 max-w-2xl text-neutral-500 sm:text-lg">
            Smartphones, laptops, and accessories — brand new and hand-verified UK-used. Tap any
            device to confirm today's price and availability on WhatsApp.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-2xl rounded-2xl bg-brand-red/5 p-4 text-center text-sm text-brand-red">
          Our UK-used inventory moves exceptionally fast. Tap{" "}
          <strong className="font-semibold">“Check Availability”</strong> on any card to confirm
          color options and today's price with our sales desk.
        </div>
      </Reveal>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex flex-wrap gap-1 rounded-full bg-neutral-100 p-1">
          {(["All", ...categories] as Filter[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                filter === cat ? "text-white" : "text-neutral-600 hover:text-brand-black"
              }`}
            >
              {filter === cat && (
                <motion.span
                  layoutId="shop-filter-pill"
                  className="absolute inset-0 rounded-full bg-brand-red"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">{cat}</span>
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search devices…"
          className="w-full rounded-full border border-black/10 px-4 py-2.5 text-sm outline-none focus:border-brand-red sm:w-64"
        />
      </div>

      <AnimatePresence mode="wait">
        {filtered.length > 0 ? (
          <motion.div
            key={filter + query}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4"
          >
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        ) : (
          <p className="mt-16 text-center text-sm text-neutral-500">
            No devices match your search. Try a different term or category.
          </p>
        )}
      </AnimatePresence>
    </div>
  );
}
