import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import { getProduct, type Product } from "../data/products";

const STORAGE_KEY = "niwa-cart-v1";

/** Persisted shape: just ids + quantities. Product details stay in the catalog. */
export interface CartLine {
  id: string;
  qty: number;
}

/** A line resolved against the live catalog, ready to render. */
export interface CartItem {
  product: Product;
  qty: number;
  lineTotal: number;
}

type CartAction =
  | { type: "add"; id: string; qty: number }
  | { type: "setQty"; id: string; qty: number }
  | { type: "remove"; id: string }
  | { type: "clear" };

function clampToStock(id: string, qty: number): number {
  const product = getProduct(id);
  const max = product ? product.stock : 0;
  return Math.max(0, Math.min(qty, max));
}

function reducer(state: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case "add": {
      const existing = state.find((line) => line.id === action.id);
      const nextQty = clampToStock(action.id, (existing?.qty ?? 0) + action.qty);
      if (nextQty === 0) return state.filter((line) => line.id !== action.id);
      if (existing) {
        return state.map((line) => (line.id === action.id ? { ...line, qty: nextQty } : line));
      }
      return [...state, { id: action.id, qty: nextQty }];
    }
    case "setQty": {
      const nextQty = clampToStock(action.id, action.qty);
      if (nextQty === 0) return state.filter((line) => line.id !== action.id);
      return state.map((line) => (line.id === action.id ? { ...line, qty: nextQty } : line));
    }
    case "remove":
      return state.filter((line) => line.id !== action.id);
    case "clear":
      return [];
  }
}

function readStoredCart(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (line): line is CartLine =>
          typeof line === "object" &&
          line !== null &&
          typeof (line as CartLine).id === "string" &&
          typeof (line as CartLine).qty === "number",
      )
      // Drop ids that have left the catalog and clamp stale quantities to stock.
      .map((line) => ({ id: line.id, qty: clampToStock(line.id, line.qty) }))
      .filter((line) => line.qty > 0);
  } catch {
    return [];
  }
}

interface CartContextValue {
  items: CartItem[];
  /** Total units across all lines — what the header badge shows. */
  count: number;
  subtotal: number;
  /** Total saved against compare-at prices, in UGX. */
  savings: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  qtyOf: (id: string) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, dispatch] = useReducer(reducer, undefined, readStoredCart);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Private browsing or a full quota — the cart just won't survive a reload.
    }
  }, [lines]);

  const items = useMemo<CartItem[]>(() => {
    return lines.flatMap((line) => {
      const product = getProduct(line.id);
      if (!product) return [];
      return [{ product, qty: line.qty, lineTotal: product.price * line.qty }];
    });
  }, [lines]);

  const count = useMemo(() => items.reduce((sum, item) => sum + item.qty, 0), [items]);
  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.lineTotal, 0), [items]);
  const savings = useMemo(
    () =>
      items.reduce((sum, item) => {
        const was = item.product.compareAtPrice;
        if (!was || was <= item.product.price) return sum;
        return sum + (was - item.product.price) * item.qty;
      }, 0),
    [items],
  );

  const add = useCallback((id: string, qty = 1) => dispatch({ type: "add", id, qty }), []);
  const setQty = useCallback((id: string, qty: number) => dispatch({ type: "setQty", id, qty }), []);
  const remove = useCallback((id: string) => dispatch({ type: "remove", id }), []);
  const clear = useCallback(() => dispatch({ type: "clear" }), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const qtyOf = useCallback(
    (id: string) => lines.find((line) => line.id === id)?.qty ?? 0,
    [lines],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count,
      subtotal,
      savings,
      isOpen,
      openCart,
      closeCart,
      add,
      setQty,
      remove,
      clear,
      qtyOf,
    }),
    [items, count, subtotal, savings, isOpen, openCart, closeCart, add, setQty, remove, clear, qtyOf],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside a CartProvider");
  return ctx;
}
