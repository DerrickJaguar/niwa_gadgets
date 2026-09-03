import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { products } from "../data/products";
import { whatsappLink } from "../data/site";
import Picture from "./Picture";

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex flex-col bg-white"
        >
          <div className="flex items-center gap-3 border-b border-black/5 px-4 py-3 sm:px-6">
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
              className="flex-1 border-none bg-transparent text-base text-brand-black outline-none placeholder:text-neutral-400"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-brand-black transition-colors hover:bg-neutral-100"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6">
            {query.trim() === "" ? (
              <p className="mt-10 text-center text-sm text-neutral-400">
                Start typing to search the catalog…
              </p>
            ) : results.length === 0 ? (
              <p className="mt-10 text-center text-sm text-neutral-400">
                No devices match &ldquo;{query}&rdquo;.
              </p>
            ) : (
              <ul className="mx-auto flex max-w-xl flex-col divide-y divide-black/5">
                {results.map((p) => (
                  <li key={p.id}>
                    <a
                      href={whatsappLink(
                        `Hi Niwa Gadgets, is the ${p.name} still available? What's the price today?`,
                      )}
                      target="_blank"
                      rel="noreferrer"
                      onClick={onClose}
                      className="flex items-center gap-4 rounded-xl py-3 transition-colors hover:bg-neutral-50"
                    >
                      <Picture
                        src={p.image}
                        webpSrc={p.imageWebp}
                        alt={p.name}
                        className="h-14 w-14 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-brand-black">{p.name}</p>
                        <p className="text-xs text-neutral-500">
                          {p.brand} · {p.condition}
                        </p>
                      </div>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        className="shrink-0 text-neutral-300"
                      >
                        <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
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
