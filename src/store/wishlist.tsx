import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getProduct, type Product } from "../data/products";

const STORAGE_KEY = "niwa-wishlist-v1";

function readStored(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === "string" && Boolean(getProduct(id)));
  } catch {
    return [];
  }
}

interface WishlistContextValue {
  ids: string[];
  products: Product[];
  count: number;
  has: (id: string) => boolean;
  /** Adds or removes; returns true when the item ended up saved. */
  toggle: (id: string) => boolean;
  remove: (id: string) => void;
  clear: () => void;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(readStored);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // Storage unavailable — saved items just won't persist.
    }
  }, [ids]);

  const has = useCallback((id: string) => ids.includes(id), [ids]);

  const toggle = useCallback((id: string) => {
    let saved = false;
    setIds((prev) => {
      if (prev.includes(id)) return prev.filter((existing) => existing !== id);
      saved = true;
      return [...prev, id];
    });
    // setIds' updater runs synchronously here, so `saved` is settled.
    return saved;
  }, []);

  const remove = useCallback(
    (id: string) => setIds((prev) => prev.filter((existing) => existing !== id)),
    [],
  );
  const clear = useCallback(() => setIds([]), []);

  const products = useMemo(
    () => ids.flatMap((id) => { const p = getProduct(id); return p ? [p] : []; }),
    [ids],
  );

  const value = useMemo<WishlistContextValue>(
    () => ({ ids, products, count: ids.length, has, toggle, remove, clear }),
    [ids, products, has, toggle, remove, clear],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used inside a WishlistProvider");
  return ctx;
}
