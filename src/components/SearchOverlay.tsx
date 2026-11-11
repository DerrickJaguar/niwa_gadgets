import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { categories, products } from "../data/products";
import { formatUGX } from "../lib/format";
import { useCart } from "../store/cart";
import { useToast } from "../store/toast";
import Picture from "./Picture";
import { StockNote } from "./Badges";

const quickSearches = ["iPhone", "MacBook", "Samsung", "Earbuds", "UK-Used"];

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { add } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter((p) =>
        `${p.name} ${p.brand} ${p.category} ${p.condition} ${p.spec}`.toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [query]);

  const goToProduct = (id: string) => {
    onClose();
    navigate(`/product/${id}`);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label="Search products"
          className="fixed inset-0 z-[60] flex flex-col bg-white"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (results.length > 0) goToProduct(results[0].id);
            }}
            className="flex items-center gap-3 border-b border-black/5 px-4 py-3 sm:px-6"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="shrink-0 text-neutral-400"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
            </svg>
            <input
              autoFocus
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search iPhone, Galaxy, MacBook…"
              className="h-11 flex-1 border-none bg-transparent text-base text-brand-black outline-none placeholder:text-neutral-400"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-brand-black transition-colors hover:bg-neutral-100"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </form>

          <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
            {query.trim() === "" ? (
              <div className="mx-auto max-w-xl">
                <h3 className="text-[12px] font-bold uppercase tracking-wide text-neutral-400">
                  Popular searches
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {quickSearches.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="min-h-10 rounded-full border border-black/10 px-4 text-[14px] font-medium text-brand-charcoal transition-colors hover:border-brand-red hover:text-brand-red"
                    >
                      {term}
                    </button>
                  ))}
                </div>

                <h3 className="mt-8 text-[12px] font-bold uppercase tracking-wide text-neutral-400">
                  Browse categories
                </h3>
                <div className="mt-3 flex flex-col gap-2">
                  {categories.map((category) => (
                    <Link
                      key={category}
                      to={`/shop?category=${encodeURIComponent(category)}`}
                      onClick={onClose}
                      className="flex min-h-12 items-center justify-between rounded-2xl border border-black/5 px-4 text-[15px] font-medium text-brand-black transition-colors hover:border-brand-red/40 hover:bg-neutral-50"
                    >
                      {category}
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-neutral-300">
                        <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  ))}
                </div>
              </div>
            ) : results.length === 0 ? (
              <div className="mx-auto mt-10 max-w-sm text-center">
                <p className="text-[15px] font-semibold text-brand-black">
                  No devices match &ldquo;{query}&rdquo;
                </p>
                <p className="mt-2 text-sm text-neutral-500">
                  We often have more stock than we list. Ask our desk on WhatsApp.
                </p>
                <Link
                  to="/shop"
                  onClick={onClose}
                  className="mt-5 inline-flex min-h-11 items-center rounded-full border border-black/10 px-5 text-[14px] font-semibold text-brand-black"
                >
                  Browse everything
                </Link>
              </div>
            ) : (
              <ul className="mx-auto flex max-w-xl flex-col divide-y divide-black/5">
                {results.map((p) => (
                  <li key={p.id} className="flex items-center gap-3.5 py-3">
                    <button
                      type="button"
                      onClick={() => goToProduct(p.id)}
                      className="flex min-w-0 flex-1 items-center gap-3.5 text-left"
                    >
                      <Picture
                        src={p.image}
                        webpSrc={p.imageWebp}
                        alt={p.name}
                        className="h-16 w-16 shrink-0 rounded-xl bg-neutral-100 object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[14px] font-semibold text-brand-black">
                          {p.name}
                        </p>
                        <p className="text-[12px] text-neutral-500">
                          {p.brand} · {p.condition}
                        </p>
                        <p className="mt-0.5 text-[13px] font-bold text-brand-black">
                          {formatUGX(p.price)}
                        </p>
                        <StockNote stock={p.stock} className="mt-0.5" />
                      </div>
                    </button>
                    <button
                      type="button"
                      disabled={p.stock === 0}
                      onClick={() => {
                        add(p.id, 1);
                        toast(`${p.name} added to cart`);
                      }}
                      aria-label={`Add ${p.name} to cart`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-black text-white transition-colors hover:bg-brand-charcoal disabled:bg-neutral-200 disabled:text-neutral-400"
                    >
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25">
                        <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
