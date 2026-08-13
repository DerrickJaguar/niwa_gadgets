import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { categories, products, type ProductCategory } from "../data/products";

type Filter = ProductCategory | "All";

export default function Shop() {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = filter === "All" || p.category === filter;
      const matchesQuery = p.name.toLowerCase().includes(query.trim().toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [filter, query]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-brand-black sm:text-4xl">Shop / Catalog</h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-neutral-500 sm:text-base">
          Browse smartphones, laptops, and accessories — brand new and hand-verified UK-used.
          Tap any device to confirm today's price and availability on WhatsApp.
        </p>
      </div>

      <div className="mx-auto mt-6 max-w-2xl rounded-xl border border-brand-red/20 bg-brand-red/5 p-4 text-center text-sm text-brand-red">
        Note: Our UK-used inventory moves exceptionally fast due to high demand. Tap{" "}
        <strong>“Check Availability via WhatsApp”</strong> on any device card to instantly confirm
        color options and lock in current daily pricing with our sales desk.
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {(["All", ...categories] as Filter[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                filter === cat
                  ? "bg-brand-red text-white"
                  : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}
            >
              {cat}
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

      {filtered.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-center text-sm text-neutral-500">
          No devices match your search. Try a different term or category.
        </p>
      )}
    </div>
  );
}
