import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import Sheet from "../components/Sheet";
import {
  brands,
  categories,
  conditions,
  products,
  type ProductCategory,
  type ProductCondition,
} from "../data/products";

type CategoryFilter = ProductCategory | "All";
type SortKey = "featured" | "price-asc" | "price-desc" | "name";

interface PriceBand {
  id: string;
  label: string;
  min: number;
  max: number;
}

const priceBands: PriceBand[] = [
  { id: "any", label: "Any price", min: 0, max: Infinity },
  { id: "under-100k", label: "Under UGX 100K", min: 0, max: 100_000 },
  { id: "100k-1m", label: "UGX 100K – 1M", min: 100_000, max: 1_000_000 },
  { id: "1m-3m", label: "UGX 1M – 3M", min: 1_000_000, max: 3_000_000 },
  { id: "over-3m", label: "Over UGX 3M", min: 3_000_000, max: Infinity },
];

const sortOptions: { id: SortKey; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "name", label: "Name A–Z" },
];

function isCategory(value: string | null): value is ProductCategory {
  return categories.includes(value as ProductCategory);
}

function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [category, setCategory] = useState<CategoryFilter>(
    isCategory(categoryParam) ? categoryParam : "All",
  );
  const [selectedConditions, setSelectedConditions] = useState<ProductCondition[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceBandId, setPriceBandId] = useState("any");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  // The URL is the source of truth for category, so deep links and the back
  // button both land on the right tab.
  useEffect(() => {
    setCategory(isCategory(categoryParam) ? categoryParam : "All");
  }, [categoryParam]);

  const selectCategory = (next: CategoryFilter) => {
    setCategory(next);
    const params = new URLSearchParams(searchParams);
    if (next === "All") params.delete("category");
    else params.set("category", next);
    setSearchParams(params, { replace: true });
  };

  const band = priceBands.find((b) => b.id === priceBandId) ?? priceBands[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matches = products.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (selectedConditions.length > 0 && !selectedConditions.includes(p.condition)) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
      if (p.price < band.min || p.price > band.max) return false;
      if (inStockOnly && p.stock === 0) return false;
      if (q) {
        const haystack = `${p.name} ${p.brand} ${p.category} ${p.spec}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...matches];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "name":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "featured":
        // Badged items first, then in-stock, then catalog order.
        sorted.sort((a, b) => {
          const rank = (x: typeof a) => (x.badge ? 0 : 1) + (x.stock === 0 ? 2 : 0);
          return rank(a) - rank(b);
        });
        break;
    }
    return sorted;
  }, [category, selectedConditions, selectedBrands, band, inStockOnly, query, sort]);

  const activeFilterCount =
    selectedConditions.length +
    selectedBrands.length +
    (priceBandId !== "any" ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  const clearAll = () => {
    setSelectedConditions([]);
    setSelectedBrands([]);
    setPriceBandId("any");
    setInStockOnly(false);
    setQuery("");
  };

  const filterPanel = (
    <div className="flex flex-col gap-7">
      <FilterGroup title="Condition">
        <div className="flex flex-col gap-2">
          {conditions.map((condition) => (
            <CheckRow
              key={condition}
              label={condition === "UK-Used" ? "Premium UK-Used" : condition}
              count={products.filter((p) => p.condition === condition).length}
              checked={selectedConditions.includes(condition)}
              onChange={() => setSelectedConditions((prev) => toggle(prev, condition))}
            />
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Price">
        <div className="flex flex-col gap-2">
          {priceBands.map((option) => (
            <label key={option.id} className="flex min-h-9 cursor-pointer items-center gap-3">
              <input
                type="radio"
                name="price-band"
                checked={priceBandId === option.id}
                onChange={() => setPriceBandId(option.id)}
                className="h-4 w-4 accent-brand-red"
              />
              <span className="text-[14px] text-brand-charcoal">{option.label}</span>
            </label>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Brand">
        <div className="flex flex-col gap-2">
          {brands.map((brand) => (
            <CheckRow
              key={brand}
              label={brand}
              count={products.filter((p) => p.brand === brand).length}
              checked={selectedBrands.includes(brand)}
              onChange={() => setSelectedBrands((prev) => toggle(prev, brand))}
            />
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Availability">
        <CheckRow
          label="In stock only"
          checked={inStockOnly}
          onChange={() => setInStockOnly((v) => !v)}
        />
      </FilterGroup>
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6 sm:pt-16">
      <Reveal>
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-brand-black sm:text-5xl">Shop</h1>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] text-neutral-500 sm:text-lg">
            Smartphones, laptops and accessories — brand new and hand-verified UK-used. Add to cart
            and we'll confirm stock and the final total with you on WhatsApp.
          </p>
        </div>
      </Reveal>

      {/* Category chips — horizontally scrollable on mobile */}
      <div className="mt-8 -mx-4 overflow-x-auto px-4 [-ms-overflow-style:none] [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
        <div className="inline-flex gap-1 rounded-full bg-neutral-100 p-1">
          {(["All", ...categories] as CategoryFilter[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => selectCategory(cat)}
              className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-[13px] font-semibold transition-colors sm:text-sm ${
                category === cat ? "text-white" : "text-neutral-600 hover:text-brand-black"
              }`}
            >
              {category === cat && (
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
      </div>

      {/* Search + sort + mobile filter trigger */}
      <div className="mt-4 flex gap-2.5">
        <div className="relative flex-1">
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search devices…"
            aria-label="Search devices"
            className="h-12 w-full rounded-full border border-black/10 pl-11 pr-4 text-[15px] outline-none transition-colors focus:border-brand-red"
          />
        </div>

        <button
          type="button"
          onClick={() => setFiltersOpen(true)}
          className="relative flex h-12 shrink-0 items-center gap-2 rounded-full border border-black/10 px-4 text-[14px] font-semibold text-brand-black transition-colors hover:border-brand-red lg:hidden"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h16M7 12h10M10 18h4" strokeLinecap="round" />
          </svg>
          Filters
          {activeFilterCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-red px-1 text-[11px] font-bold text-white">
              {activeFilterCount}
            </span>
          )}
        </button>

        <label className="hidden shrink-0 items-center lg:flex">
          <span className="sr-only">Sort products</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="h-12 cursor-pointer rounded-full border border-black/10 bg-white px-4 pr-9 text-[14px] font-medium text-brand-black outline-none transition-colors focus:border-brand-red"
          >
            {sortOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Mobile sort row */}
      <div className="mt-3 flex items-center justify-between gap-3 lg:hidden">
        <p className="text-[13px] text-neutral-500">
          {filtered.length} {filtered.length === 1 ? "device" : "devices"}
        </p>
        <label className="flex items-center gap-2">
          <span className="text-[13px] text-neutral-500">Sort</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="min-h-9 rounded-full border border-black/10 bg-white px-3 text-[13px] font-medium text-brand-black outline-none focus:border-brand-red"
          >
            {sortOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 grid gap-10 lg:grid-cols-[14rem_1fr] lg:gap-10">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-20">
            <div className="flex items-center justify-between">
              <h2 className="text-[14px] font-bold tracking-tight text-brand-black">Filters</h2>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="text-[12px] font-semibold text-brand-red underline-offset-4 hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>
            <div className="mt-5">{filterPanel}</div>
          </div>
        </aside>

        {/* Results */}
        <div>
          <p className="hidden text-[13px] text-neutral-500 lg:block">
            {filtered.length} {filtered.length === 1 ? "device" : "devices"}
            {activeFilterCount > 0 && " matching your filters"}
          </p>

          <AnimatePresence mode="wait">
            {filtered.length > 0 ? (
              <motion.div
                key={`${category}-${query}-${sort}-${priceBandId}-${selectedConditions.join()}-${selectedBrands.join()}-${inStockOnly}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="mt-4 grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-5 md:grid-cols-3 lg:mt-5 xl:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]"
              >
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-16 text-center"
              >
                <p className="text-[15px] font-semibold text-brand-black">No devices match</p>
                <p className="mx-auto mt-2 max-w-sm text-sm text-neutral-500">
                  Try widening your price range or clearing a filter — or ask us directly, we often
                  have more in the back.
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="mt-5 inline-flex min-h-11 items-center rounded-full border border-black/10 px-5 text-[14px] font-semibold text-brand-black transition-colors hover:border-brand-red hover:text-brand-red"
                >
                  Clear filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile filter sheet */}
      <Sheet
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        title="Filters"
        side="left"
        footer={
          <div className="flex gap-3">
            <button
              type="button"
              onClick={clearAll}
              className="flex min-h-12 flex-1 items-center justify-center rounded-full border border-black/10 text-[14px] font-semibold text-brand-black"
            >
              Clear all
            </button>
            <button
              type="button"
              onClick={() => setFiltersOpen(false)}
              className="flex min-h-12 flex-[1.4] items-center justify-center rounded-full bg-brand-red text-[14px] font-semibold text-white"
            >
              Show {filtered.length} {filtered.length === 1 ? "device" : "devices"}
            </button>
          </div>
        }
      >
        {filterPanel}
      </Sheet>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[12px] font-bold uppercase tracking-wide text-neutral-400">{title}</h3>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function CheckRow({
  label,
  count,
  checked,
  onChange,
}: {
  label: string;
  count?: number;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex min-h-9 cursor-pointer items-center gap-3">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 rounded accent-brand-red"
      />
      <span className="flex-1 text-[14px] text-brand-charcoal">{label}</span>
      {count !== undefined && <span className="text-[12px] text-neutral-400">{count}</span>}
    </label>
  );
}
