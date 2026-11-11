import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { getProduct, relatedProducts } from "../data/products";
import { site, whatsappLink } from "../data/site";
import { formatUGX, pluralise } from "../lib/format";
import { productEnquiryMessage } from "../lib/order";
import { useCart } from "../store/cart";
import { useToast } from "../store/toast";
import Accordion from "../components/Accordion";
import AddToCartButton from "../components/AddToCartButton";
import ProductCard from "../components/ProductCard";
import ProductGallery from "../components/ProductGallery";
import QtyStepper from "../components/QtyStepper";
import Price from "../components/Price";
import Reveal from "../components/Reveal";
import WishlistButton from "../components/WishlistButton";
import { BatteryBadge, ConditionBadge, Rating, StockNote } from "../components/Badges";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = getProduct(id);
  const [qty, setQty] = useState(1);
  const { add, openCart, qtyOf } = useCart();
  const { toast } = useToast();

  if (!product) {
    return (
      <div className="mx-auto max-w-xl px-4 pb-24 pt-20 text-center sm:px-6">
        <h1 className="text-3xl font-bold tracking-tight text-brand-black">Device not found</h1>
        <p className="mt-3 text-neutral-500">
          That product may have sold out and been removed from the catalog.
        </p>
        <Link
          to="/shop"
          className="mt-7 inline-flex min-h-12 items-center rounded-full bg-brand-red px-7 text-[15px] font-semibold text-white transition-colors hover:bg-brand-red-dark"
        >
          Back to the shop
        </Link>
      </div>
    );
  }

  const soldOut = product.stock === 0;
  const inCart = qtyOf(product.id);
  const maxAddable = Math.max(1, product.stock - inCart);
  const related = relatedProducts(product);

  return (
    <div className="pb-32 lg:pb-24">
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-10">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[12px] text-neutral-400">
          <Link to="/" className="transition-colors hover:text-brand-black">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/shop" className="transition-colors hover:text-brand-black">
            Shop
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/shop?category=${encodeURIComponent(product.category)}`}
            className="transition-colors hover:text-brand-black"
          >
            {product.category}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-brand-charcoal">{product.name}</span>
        </nav>

        <div className="mt-5 grid gap-8 lg:grid-cols-2 lg:gap-14">
          {/* Gallery */}
          <div className="lg:sticky lg:top-20 lg:self-start">
            <ProductGallery images={product.images} alt={product.name}>
              <>
                {product.badge && (
                  <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-brand-black px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                    {product.badge}
                  </span>
                )}
                <ConditionBadge
                  condition={product.condition}
                  className="pointer-events-none absolute right-3 top-3 z-10"
                />
                <WishlistButton product={product} className="absolute right-3 bottom-3 z-10 h-10 w-10" />
              </>
            </ProductGallery>
          </div>

          {/* Buy box */}
          <div>
            <span className="text-[12px] font-semibold uppercase tracking-wide text-neutral-400">
              {product.brand}
            </span>
            <h1 className="mt-1.5 text-[26px] font-bold leading-tight tracking-tight text-brand-black sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <Rating value={product.rating} count={product.reviewCount} />
              <StockNote stock={product.stock} />
            </div>

            <Price product={product} size="lg" className="mt-5" />
            <p className="mt-1.5 text-[12px] text-neutral-400">
              Inclusive of all taxes · Delivery calculated at checkout
            </p>

            {product.batteryHealth && (
              <BatteryBadge health={product.batteryHealth} className="mt-4" />
            )}

            <p className="mt-5 text-[15px] leading-relaxed text-neutral-600">
              {product.description}
            </p>

            <ul className="mt-5 flex flex-col gap-2.5">
              {product.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2.5 text-[14px] text-brand-charcoal">
                  <span className="mt-0.5 shrink-0 text-whatsapp">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.75">
                      <path d="M4 12.5l5 5L20 6.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {highlight}
                </li>
              ))}
            </ul>

            {/* Quantity + actions (desktop; mobile uses the sticky bar) */}
            <div className="mt-7 hidden flex-col gap-3 lg:flex">
              {!soldOut && (
                <div className="flex items-center gap-4">
                  <span className="text-[13px] font-semibold text-brand-charcoal">Quantity</span>
                  <QtyStepper qty={qty} max={maxAddable} onChange={setQty} />
                  <span className="text-[12px] text-neutral-400">
                    {product.stock} {pluralise(product.stock, "unit")} available
                    {inCart > 0 && ` · ${inCart} already in cart`}
                  </span>
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <AddToCartButton
                  product={product}
                  qty={qty}
                  revealCart
                  className="min-w-[13rem] flex-1"
                />
                <a
                  href={whatsappLink(productEnquiryMessage(product.name, product.price))}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-whatsapp px-5 text-[15px] font-semibold text-white transition-colors hover:bg-whatsapp-dark"
                >
                  <svg viewBox="0 0 32 32" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.34.66 4.523 1.804 6.383L4 29l7.79-1.77A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm0 21.75c-1.99 0-3.85-.55-5.44-1.5l-.39-.23-4.62 1.05 1.08-4.5-.25-.4A9.72 9.72 0 0 1 5.25 15c0-5.93 4.82-10.75 10.75-10.75S26.75 9.07 26.75 15 21.93 24.75 16.004 24.75Z" />
                  </svg>
                  Ask on WhatsApp
                </a>
              </div>
            </div>

            {/* Trust strip */}
            <div className="mt-7 grid grid-cols-3 gap-3 rounded-2xl border border-black/5 bg-neutral-50/70 p-4">
              <TrustItem title="Tested" detail="Checked before sale" />
              <TrustItem title="Warranty" detail={product.warranty} />
              <TrustItem title="Collect free" detail="Pioneer Mall" />
            </div>

            {/* Specs & info */}
            <div className="mt-8">
              <Accordion title="Specifications" defaultOpen>
                <dl className="grid grid-cols-1 gap-x-8 gap-y-0 sm:grid-cols-2">
                  {product.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex justify-between gap-4 border-b border-black/5 py-2.5 last:border-0 sm:last:border-b"
                    >
                      <dt className="text-[13px] text-neutral-500">{spec.label}</dt>
                      <dd className="text-right text-[13px] font-medium text-brand-black">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Accordion>

              <Accordion title="Delivery & collection">
                <div className="flex flex-col gap-3 text-[14px] text-neutral-600">
                  <p>
                    <strong className="font-semibold text-brand-black">Collect free</strong> from{" "}
                    {site.address} — usually ready within the hour during opening hours.
                  </p>
                  <p>
                    <strong className="font-semibold text-brand-black">Kampala delivery</strong> from
                    UGX 10,000, same day when you order before 4:00 PM.
                  </p>
                  <p>
                    <strong className="font-semibold text-brand-black">Upcountry</strong> via bus
                    courier, 1–2 business days. Exact fee is shown at checkout.
                  </p>
                </div>
              </Accordion>

              <Accordion title="Warranty & returns">
                <div className="flex flex-col gap-3 text-[14px] text-neutral-600">
                  <p>
                    This device carries a{" "}
                    <strong className="font-semibold text-brand-black">{product.warranty}</strong>.
                  </p>
                  <p>
                    Test everything at handover. If a fault appears within the warranty period,
                    bring it back with your receipt and we'll repair or replace it.
                  </p>
                  <p className="text-neutral-500">
                    Physical and liquid damage are not covered. Opening hours: {site.hours}.
                  </p>
                </div>
              </Accordion>

              <Accordion title="Need help choosing?">
                <div className="flex flex-col gap-3 text-[14px] text-neutral-600">
                  <p>
                    Tell our sales desk what you use your phone or laptop for and we'll recommend
                    the right spec within your budget.
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={whatsappLink(
                        `Hi ${site.name}, I'm looking at the ${product.name}. Can you help me decide?`,
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-10 items-center rounded-full bg-whatsapp px-4 text-[13px] font-semibold text-white"
                    >
                      Chat with us
                    </a>
                    <a
                      href={`tel:${site.phones.primary.raw}`}
                      className="inline-flex min-h-10 items-center rounded-full border border-black/10 px-4 text-[13px] font-semibold text-brand-black"
                    >
                      Call {site.phones.primary.number}
                    </a>
                  </div>
                </div>
              </Accordion>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <Reveal className="mt-16 sm:mt-24">
            <h2 className="text-xl font-bold tracking-tight text-brand-black sm:text-2xl">
              You may also like
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-4 sm:gap-x-5">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </Reveal>
        )}
      </div>

      {/* Sticky mobile buy bar — the primary CTA stays in the thumb zone */}
      <div className="fixed inset-x-0 bottom-[calc(3.9rem+env(safe-area-inset-bottom))] z-30 border-t border-black/5 bg-white/95 px-4 py-2.5 backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-2.5">
          {!soldOut && (
            <QtyStepper qty={qty} max={maxAddable} size="sm" onChange={setQty} />
          )}
          <motion.button
            type="button"
            whileTap={soldOut ? undefined : { scale: 0.97 }}
            disabled={soldOut}
            onClick={() => {
              add(product.id, qty);
              toast(`${qty} × ${product.name} added to cart`);
              openCart();
            }}
            className="flex min-h-12 flex-1 flex-col items-center justify-center rounded-full bg-brand-red px-4 text-white transition-colors hover:bg-brand-red-dark disabled:bg-neutral-200 disabled:text-neutral-400"
          >
            <span className="text-[14px] font-semibold leading-tight">
              {soldOut ? "Sold out" : "Add to cart"}
            </span>
            {!soldOut && (
              <span className="text-[11px] leading-tight text-white/80">
                {formatUGX(product.price * qty)}
              </span>
            )}
          </motion.button>
          <a
            href={whatsappLink(productEnquiryMessage(product.name, product.price))}
            target="_blank"
            rel="noreferrer"
            aria-label="Ask about this device on WhatsApp"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-whatsapp text-white"
          >
            <svg viewBox="0 0 32 32" width="22" height="22" fill="currentColor" aria-hidden="true">
              <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.34.66 4.523 1.804 6.383L4 29l7.79-1.77A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm0 21.75c-1.99 0-3.85-.55-5.44-1.5l-.39-.23-4.62 1.05 1.08-4.5-.25-.4A9.72 9.72 0 0 1 5.25 15c0-5.93 4.82-10.75 10.75-10.75S26.75 9.07 26.75 15 21.93 24.75 16.004 24.75Z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}

function TrustItem({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="text-center">
      <p className="text-[12px] font-bold text-brand-black">{title}</p>
      <p className="mt-0.5 text-[11px] leading-snug text-neutral-500">{detail}</p>
    </div>
  );
}
