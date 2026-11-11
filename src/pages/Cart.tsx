import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "../store/cart";
import { formatUGX, pluralise } from "../lib/format";
import Picture from "../components/Picture";
import QtyStepper from "../components/QtyStepper";
import ProductCard from "../components/ProductCard";
import { BatteryBadge } from "../components/Badges";
import { products } from "../data/products";
import { site } from "../data/site";

export default function Cart() {
  const { items, count, subtotal, savings, setQty, remove, clear } = useCart();

  const suggestions = products
    .filter((p) => p.stock > 0 && !items.some((item) => item.product.id === p.id))
    .slice(0, 4);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 pb-24 pt-16 text-center sm:px-6 sm:pt-20">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-neutral-100 text-neutral-300">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M4 7h16l-1.2 11a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8L4 7Z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M9 7V5.5a3 3 0 0 1 6 0V7" strokeLinecap="round" />
          </svg>
        </span>
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-brand-black sm:text-4xl">
          Your cart is empty
        </h1>
        <p className="mx-auto mt-3 max-w-md text-neutral-500">
          Add a device and we'll hold it for you. Everything is checked in-store before it ships.
        </p>
        <Link
          to="/shop"
          className="mt-7 inline-flex min-h-12 items-center rounded-full bg-brand-red px-7 text-[15px] font-semibold text-white transition-colors hover:bg-brand-red-dark"
        >
          Browse the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-32 pt-10 sm:px-6 sm:pt-16 lg:pb-24">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-black sm:text-4xl">
            Your cart
          </h1>
          <p className="mt-1.5 text-sm text-neutral-500">
            {count} {pluralise(count, "item")} · ready to confirm on WhatsApp
          </p>
        </div>
        <button
          type="button"
          onClick={clear}
          className="text-[13px] font-semibold text-neutral-400 underline-offset-4 transition-colors hover:text-brand-red hover:underline"
        >
          Clear cart
        </button>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_22rem] lg:items-start lg:gap-12">
        {/* Line items */}
        <ul className="flex flex-col divide-y divide-black/5 border-y border-black/5">
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <motion.li
                key={item.product.id}
                layout
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="flex gap-4 py-5">
                  <Link
                    to={`/product/${item.product.id}`}
                    className="shrink-0"
                    aria-label={`View ${item.product.name}`}
                  >
                    <Picture
                      src={item.product.image}
                      webpSrc={item.product.imageWebp}
                      alt={item.product.name}
                      className="h-24 w-24 rounded-2xl bg-neutral-100 object-cover sm:h-28 sm:w-28"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <span className="text-[11px] font-semibold uppercase tracking-wide text-neutral-400">
                          {item.product.brand}
                        </span>
                        <Link
                          to={`/product/${item.product.id}`}
                          className="mt-0.5 block text-[15px] font-semibold tracking-tight text-brand-black sm:text-[17px]"
                        >
                          {item.product.name}
                        </Link>
                        <p className="mt-0.5 text-[13px] text-neutral-500">
                          {item.product.condition} · {item.product.spec}
                        </p>
                        {item.product.batteryHealth && (
                          <BatteryBadge health={item.product.batteryHealth} className="mt-2" />
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(item.product.id)}
                        aria-label={`Remove ${item.product.name} from cart`}
                        className="-mr-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-brand-red"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                        </svg>
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <QtyStepper
                        qty={item.qty}
                        max={item.product.stock}
                        size="sm"
                        label={`Quantity of ${item.product.name}`}
                        onChange={(next) => setQty(item.product.id, next)}
                      />
                      <div className="text-right">
                        <p className="text-[15px] font-bold tabular-nums text-brand-black">
                          {formatUGX(item.lineTotal)}
                        </p>
                        {item.qty > 1 && (
                          <p className="text-[11px] text-neutral-400">
                            {formatUGX(item.product.price)} each
                          </p>
                        )}
                      </div>
                    </div>

                    {item.qty >= item.product.stock && (
                      <p className="mt-2 text-[12px] font-medium text-brand-red">
                        That's all {item.product.stock} we have in stock right now.
                      </p>
                    )}
                  </div>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {/* Summary — sticky on desktop, a fixed bar handles mobile */}
        <aside className="lg:sticky lg:top-20">
          <div className="rounded-3xl border border-black/5 bg-neutral-50/70 p-5 sm:p-6">
            <h2 className="text-[15px] font-bold tracking-tight text-brand-black">Order summary</h2>

            <dl className="mt-4 flex flex-col gap-2.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-neutral-500">
                  Subtotal ({count} {pluralise(count, "item")})
                </dt>
                <dd className="font-semibold tabular-nums text-brand-black">
                  {formatUGX(subtotal)}
                </dd>
              </div>
              {savings > 0 && (
                <div className="flex justify-between">
                  <dt className="text-neutral-500">Discounts</dt>
                  <dd className="font-semibold tabular-nums text-brand-red">
                    −{formatUGX(savings)}
                  </dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-neutral-500">Delivery</dt>
                <dd className="text-neutral-400">Chosen at checkout</dd>
              </div>
            </dl>

            <div className="mt-4 flex items-baseline justify-between border-t border-black/5 pt-4">
              <span className="text-sm font-semibold text-brand-black">Total so far</span>
              <span className="text-2xl font-bold tracking-tight tabular-nums text-brand-black">
                {formatUGX(subtotal)}
              </span>
            </div>

            <Link
              to="/checkout"
              className="mt-5 flex min-h-12 items-center justify-center rounded-full bg-brand-red px-5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-red-dark"
            >
              Proceed to checkout
            </Link>
            <Link
              to="/shop"
              className="mt-2.5 flex min-h-11 items-center justify-center rounded-full border border-black/10 bg-white px-5 text-[14px] font-semibold text-brand-black transition-colors hover:border-brand-red hover:text-brand-red"
            >
              Continue shopping
            </Link>

            <ul className="mt-5 flex flex-col gap-2 text-[12px] text-neutral-500">
              <li className="flex gap-2">
                <span className="text-whatsapp">✓</span> Free collection at {site.address.split(",")[0]}
              </li>
              <li className="flex gap-2">
                <span className="text-whatsapp">✓</span> Every device tested before it leaves the shop
              </li>
              <li className="flex gap-2">
                <span className="text-whatsapp">✓</span> Final price confirmed with you on WhatsApp
              </li>
            </ul>
          </div>
        </aside>
      </div>

      {suggestions.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-bold tracking-tight text-brand-black sm:text-2xl">
            You might also like
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-x-5">
            {suggestions.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Mobile checkout bar — always in the thumb zone */}
      <div className="fixed inset-x-0 bottom-[calc(3.9rem+env(safe-area-inset-bottom))] z-30 border-t border-black/5 bg-white/95 px-4 py-3 backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] text-neutral-500">
              Subtotal · {count} {pluralise(count, "item")}
            </p>
            <p className="truncate text-[17px] font-bold tabular-nums text-brand-black">
              {formatUGX(subtotal)}
            </p>
          </div>
          <Link
            to="/checkout"
            className="flex min-h-12 shrink-0 items-center justify-center rounded-full bg-brand-red px-6 text-[15px] font-semibold text-white"
          >
            Checkout
          </Link>
        </div>
      </div>

      <p className="mt-10 text-center text-[12px] text-neutral-400 lg:mt-14">
        Prices shown in Ugandan Shillings (UGX). Stock moves fast — we confirm availability with you
        before taking payment.
      </p>
    </div>
  );
}
