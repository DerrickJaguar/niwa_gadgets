import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../store/cart";
import { formatUGX, pluralise } from "../lib/format";
import Picture from "./Picture";
import QtyStepper from "./QtyStepper";
import Sheet from "./Sheet";

export default function CartDrawer() {
  const { items, count, subtotal, savings, isOpen, closeCart, setQty, remove } = useCart();

  return (
    <Sheet
      open={isOpen}
      onClose={closeCart}
      title={count > 0 ? `Your cart (${count})` : "Your cart"}
      footer={
        items.length > 0 ? (
          <div className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-neutral-500">Subtotal</span>
              <span className="text-lg font-bold tracking-tight text-brand-black">
                {formatUGX(subtotal)}
              </span>
            </div>
            {savings > 0 && (
              <p className="-mt-1 text-right text-[12px] font-semibold text-brand-red">
                You're saving {formatUGX(savings)}
              </p>
            )}
            <p className="text-[12px] text-neutral-400">
              Delivery is added at checkout, or collect free from Pioneer Mall.
            </p>
            <Link
              to="/checkout"
              onClick={closeCart}
              className="flex min-h-12 items-center justify-center rounded-full bg-brand-red px-5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-red-dark"
            >
              Checkout · {formatUGX(subtotal)}
            </Link>
            <Link
              to="/cart"
              onClick={closeCart}
              className="flex min-h-11 items-center justify-center rounded-full border border-black/10 px-5 text-[14px] font-semibold text-brand-black transition-colors hover:border-brand-red hover:text-brand-red"
            >
              View full cart
            </Link>
          </div>
        ) : undefined
      }
    >
      {items.length === 0 ? (
        <div className="flex flex-col items-center py-14 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 text-neutral-300">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
              <path d="M4 7h16l-1.2 11a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8L4 7Z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9 7V5.5a3 3 0 0 1 6 0V7" strokeLinecap="round" />
            </svg>
          </span>
          <p className="mt-4 text-[15px] font-semibold text-brand-black">Your cart is empty</p>
          <p className="mt-1.5 max-w-[16rem] text-sm text-neutral-500">
            Browse smartphones, laptops and accessories — brand new and verified UK-used.
          </p>
          <Link
            to="/shop"
            onClick={closeCart}
            className="mt-5 inline-flex min-h-11 items-center rounded-full bg-brand-red px-6 text-[14px] font-semibold text-white transition-colors hover:bg-brand-red-dark"
          >
            Start shopping
          </Link>
        </div>
      ) : (
        <ul className="flex flex-col divide-y divide-black/5">
          {items.map((item) => (
            <motion.li key={item.product.id} layout className="flex gap-3.5 py-4 first:pt-0">
              <Link
                to={`/product/${item.product.id}`}
                onClick={closeCart}
                className="shrink-0"
                aria-label={`View ${item.product.name}`}
              >
                <Picture
                  src={item.product.image}
                  webpSrc={item.product.imageWebp}
                  alt={item.product.name}
                  className="h-20 w-20 rounded-2xl bg-neutral-100 object-cover"
                />
              </Link>

              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <Link
                      to={`/product/${item.product.id}`}
                      onClick={closeCart}
                      className="block truncate text-[14px] font-semibold text-brand-black"
                    >
                      {item.product.name}
                    </Link>
                    <p className="mt-0.5 text-[12px] text-neutral-500">
                      {item.product.condition} · {item.product.spec}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(item.product.id)}
                    aria-label={`Remove ${item.product.name} from cart`}
                    className="-mr-1 -mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-brand-red"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <QtyStepper
                    qty={item.qty}
                    max={item.product.stock}
                    size="sm"
                    label={`Quantity of ${item.product.name}`}
                    onChange={(next) => setQty(item.product.id, next)}
                  />
                  <span className="text-[14px] font-bold tabular-nums text-brand-black">
                    {formatUGX(item.lineTotal)}
                  </span>
                </div>

                {item.qty >= item.product.stock && (
                  <p className="mt-1.5 text-[11px] font-medium text-brand-red">
                    Only {item.product.stock} {pluralise(item.product.stock, "unit")} in stock
                  </p>
                )}
              </div>
            </motion.li>
          ))}
        </ul>
      )}
    </Sheet>
  );
}
